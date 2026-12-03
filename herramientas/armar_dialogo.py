"""Arma un diálogo de varias voces: iguala el volumen de cada toma, recorta silencios, las une con pausas y anota los turnos.

Uso: python3 herramientas/armar_dialogo.py <dialogo.json>
dialogo.json:
  {"salida": "audio/locucion-dialogo-v1.wav",          (relativa a la carpeta del json)
   "turnos_js": "animacion/turnos.js",
   "inicio": 0.4, "pausa": 0.35,                        (silencio al inicio y entre turnos, en segundos)
   "pausa_interna": 0.4,                                 (opcional: acorta los silencios dentro de cada toma a este máximo)
   "turnos": [["lupita", "audio/tomas/01-lupita.mp3"], ["rodrigo", "audio/tomas/02-rodrigo.mp3", 0.6], ...]}
  El tercer valor opcional de un turno es la pausa ANTES de ese turno (para dejar tiempo a un gag).
Escribe la locución (WAV mono 44.1 kHz, cada toma normalizada a −18 LUFS) y turnos.js con
  window.TURNOS = [["lupita", t0, t1], ...]   (segundos de cada turno, para mover la boca de quien habla).
Necesita ffmpeg y numpy.
"""
import json, os, subprocess, sys, tempfile, wave
import numpy as np

SR = 44100


def cargar_normalizado(ruta, pausa_interna=None):
    """Lee la toma, la normaliza a −18 LUFS y quita el silencio del principio y del final."""
    with tempfile.TemporaryDirectory() as d:
        w = os.path.join(d, 'a.wav')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', ruta, '-af', 'loudnorm=I=-18:TP=-2:LRA=11', '-ar', str(SR), '-ac', '1', w], check=True)
        f = wave.open(w); x = np.frombuffer(f.readframes(f.getnframes()), np.int16).astype(np.float32) / 32768
    hop = SR // 100; db = 20 * np.log10(np.array([np.sqrt(np.mean(x[i:i + hop] ** 2)) + 1e-9 for i in range(0, len(x) - hop, hop)]))
    voz = np.nonzero(db > db.max() - 40)[0]
    a, b = max(0, voz[0] * hop - int(.03 * SR)), min(len(x), (voz[-1] + 1) * hop + int(.06 * SR))
    if pausa_interna:   # acorta los silencios largos dentro de la toma (deja la mitad a cada lado del corte)
        hablando = db > db.max() - 40; trozos, i0, k = [], a // hop, a // hop
        while k < b // hop:
            if hablando[k]: k += 1; continue
            j = k
            while j < b // hop and not hablando[j]: j += 1
            if (j - k) / 100 > pausa_interna:
                q = int(((j - k) / 100 - pausa_interna) * 100); m0 = k + (j - k - q) // 2
                trozos.append(x[i0 * hop:m0 * hop]); i0 = m0 + q
            k = j
        trozos.append(x[i0 * hop:b]); f = int(.01 * SR); r = np.linspace(0, 1, f, dtype=np.float32)
        for tz in trozos:
            if len(tz) > 2 * f: tz[:f] *= r; tz[-f:] *= r[::-1]
        return np.concatenate(trozos)
    return x[a:b]


def main():
    cfg_ruta = sys.argv[1]; base = os.path.dirname(os.path.abspath(cfg_ruta)); cfg = json.load(open(cfg_ruta))
    pausa = cfg.get('pausa', .35); t = cfg.get('inicio', .4); partes = [np.zeros(int(t * SR), np.float32)]; turnos = []
    for i, tr in enumerate(cfg['turnos']):
        quien, archivo = tr[0], tr[1]
        if i:
            p = tr[2] if len(tr) > 2 else pausa
            partes.append(np.zeros(int(p * SR), np.float32)); t += p
        x = cargar_normalizado(os.path.join(base, archivo), cfg.get('pausa_interna')); partes.append(x)
        turnos.append([quien, round(t, 3), round(t + len(x) / SR, 3)]); t += len(x) / SR
    partes.append(np.zeros(int(.6 * SR), np.float32))
    y = np.concatenate(partes); y = y / max(1.0, np.abs(y).max() / .95)
    with wave.open(os.path.join(base, cfg['salida']), 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y * 32767).astype(np.int16).tobytes())
    if cfg.get('turnos_js'):
        os.makedirs(os.path.dirname(os.path.join(base, cfg['turnos_js'])), exist_ok=True)
        open(os.path.join(base, cfg['turnos_js']), 'w').write('// Turnos del diálogo (segundos), generados por herramientas/armar_dialogo.py\nwindow.TURNOS = ' + json.dumps(turnos) + ';\n')
    for q, a, b in turnos: print(f'{q:10s} {a:6.2f} – {b:6.2f}')
    print('duración', round(len(y) / SR, 2), 's')


if __name__ == '__main__':
    main()
