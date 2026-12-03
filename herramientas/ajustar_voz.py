"""Ajusta el ritmo de una locución: acorta las pausas largas y, si se pide, acelera sin cambiar el tono.

Uso: python3 herramientas/ajustar_voz.py <entrada.mp3|wav> <salida.mp3|wav> [--pausa 0.35] [--tempo 1.0] [--umbral -40]
  --pausa   duración máxima de cada silencio entre frases, en segundos (los más cortos no se tocan)
  --tempo   factor de velocidad (1.06 = 6 % más rápido); usa el filtro atempo de ffmpeg, que conserva el tono
  --umbral  dB respecto al pico por debajo de los cuales se considera silencio
Solo necesita numpy y ffmpeg. Deja 0.15 s de silencio al principio y al final, y une los cortes con un fundido de 10 ms.
"""
import argparse, os, subprocess, tempfile, wave
import numpy as np


def leer(ruta, sr=48000):
    with tempfile.TemporaryDirectory() as d:
        w = os.path.join(d, 'a.wav')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', ruta, '-ac', '1', '-ar', str(sr), w], check=True)
        f = wave.open(w); x = np.frombuffer(f.readframes(f.getnframes()), np.int16).astype(np.float32) / 32768
    return x, sr


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('entrada'); ap.add_argument('salida')
    ap.add_argument('--pausa', type=float, default=.35); ap.add_argument('--tempo', type=float, default=1.0); ap.add_argument('--umbral', type=float, default=-40)
    a = ap.parse_args()
    x, sr = leer(a.entrada)
    hop = sr // 100; n = len(x) // hop
    db = 20 * np.log10(np.array([np.sqrt(np.mean(x[i * hop:(i + 1) * hop] ** 2)) for i in range(n)]) + 1e-9)
    voz = db > db.max() + a.umbral
    idx = np.nonzero(voz)[0]; ini, fin = idx[0], idx[-1] + 1
    # tramos de silencio dentro de la locución
    trozos, i, quitado, cortes = [], ini, 0.0, 0
    k = ini
    while k < fin:
        if voz[k]: k += 1; continue
        j = k
        while j < fin and not voz[j]: j += 1
        largo = (j - k) / 100
        if largo > a.pausa:
            q = int(round((largo - a.pausa) * 100)); m0 = k + (j - k - q) // 2
            trozos.append((i, m0)); i = m0 + q; quitado += q / 100; cortes += 1
        k = j
    trozos.append((i, fin))
    f = int(.01 * sr); rampa = np.linspace(0, 1, f, dtype=np.float32)
    pad = np.zeros(int(.15 * sr), np.float32); out = [pad]
    for t0, t1 in trozos:
        s = x[t0 * hop:t1 * hop].copy()
        if len(s) > 2 * f: s[:f] *= rampa; s[-f:] *= rampa[::-1]
        out.append(s)
    out.append(pad); y = np.concatenate(out)
    with tempfile.TemporaryDirectory() as d:
        w = os.path.join(d, 'b.wav')
        with wave.open(w, 'wb') as g:
            g.setnchannels(1); g.setsampwidth(2); g.setframerate(sr); g.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes())
        cmd = ['ffmpeg', '-v', 'error', '-y', '-i', w]
        if abs(a.tempo - 1) > 1e-3: cmd += ['-af', f'atempo={a.tempo}']
        if a.salida.endswith('.mp3'): cmd += ['-b:a', '192k']
        subprocess.run(cmd + [a.salida], check=True)
    print(f'{a.entrada}: {len(x) / sr:.2f} s → {len(y) / sr / a.tempo:.2f} s ({cortes} pausas acortadas, {quitado:.2f} s menos; tempo {a.tempo})')


if __name__ == '__main__':
    main()
