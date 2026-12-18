"""Edita la locución de un video de la serie sin volver a grabarla: corta palabras, cambia el orden de las escenas y
empalma frases grabadas aparte (paquete «ViralLab» del 18 dic 2026: cierres más cortos, CTAs nuevos, gancho de V01).

Uso (desde la raíz del repo): python3 cm-nutrition/serie-creatina/comun/editar_voz.py [vNN-… ...]   (sin argumentos: todos los de RECETAS)

Lee siempre la grabación original (audio/locucion-original.mp3 + audio/tiempos-original.json; la primera vez las crea
copiando locucion-esqueleto.mp3 y tiempos-esqueleto.json) y escribe de nuevo audio/locucion-esqueleto.mp3 y
audio/tiempos-esqueleto.json. Así se puede volver a correr sin acumular cortes.

Cada receta es la lista de piezas en el orden nuevo:
  ('esc', 'gancho')              todas las palabras de la escena
  ('esc', 'producto', 0, 4)      las palabras [0:4) de la escena (como en Python)
  ('frase', 'frase-cierre', 'cierre')   audio/frase-cierre.mp3 + audio/frase-cierre.json (tiempos por palabra), como escena «cierre»
Las palabras seguidas de la grabación original conservan sus pausas; entre piezas que no eran vecinas se deja PAUSA.
Las frases nuevas se igualan en volumen a la voz original.
"""
import json, os, shutil, subprocess, sys
import numpy as np

SERIE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SR = 44100
MARGEN = 0.22      # aire máximo que se conserva antes y después de un corte
PAUSA = 0.30       # silencio extra entre piezas que no eran vecinas
FUNDIDO = 0.012    # fundido en cada empalme, para que no truene

# producto corto: «Creatina monohidratada CM Nutrition» (los datos ya están en pantalla) y cierre al final
CORTO = [('esc', 'producto', 0, 4), ('esc', 'cierre')]
RECETAS = {
    'v01-mira-esto-primero': [('frase', 'frase-gancho', 'gancho'), ('esc', 'uno'), ('esc', 'dos'), ('esc', 'tres'), ('esc', 'cuatro'),
                              ('esc', 'producto', 0, 9), ('frase', 'frase-cierre', 'cierre')],
    'v02-cerebro-semana-a-semana': ['resto', *CORTO],
    'v03-ya-la-tienes-dentro': ['resto', ('esc', 'producto', 0, 6), ('esc', 'cierre')],
    'v04-musculo-vs-cerebro': [('esc', 'energia'), ('esc', 'gancho'), ('esc', 'barrera'), ('esc', 'memoria'), ('esc', 'gasolina'), ('esc', 'uso'),
                               ('esc', 'producto', 0, 4), ('frase', 'frase-cierre', 'cierre')],
    'v07-sin-gym': [('esc', 'gancho'), ('esc', 'bateria'), ('esc', 'serie'), ('esc', 'sin'), ('esc', 'cerebro'), ('esc', 'resumen'),
                    ('esc', 'producto', 0, 3), ('esc', 'cierre')],
    'v09-4-errores': ['resto', ('esc', 'producto', 0, 5), ('esc', 'cierre')],
    'v10-la-necesitas': ['resto', ('esc', 'producto', 0, 11), ('frase', 'frase-cierre', 'cierre')],
    'v14-minuto-a-minuto': ['resto', ('esc', 'producto'), ('frase', 'frase-cierre', 'cierre')],
    'v15-mujeres': ['resto', *CORTO],
    'v16-vegetarianos': ['resto', *CORTO],
    'v17-no-solo-pesas': ['resto', *CORTO],
    'v18-despues-de-los-40': ['resto', ('esc', 'producto', 0, 4), ('frase', 'frase-cierre', 'cierre')],
}


def leer(mp3):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', mp3, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], check=True, capture_output=True).stdout
    return np.frombuffer(raw, dtype=np.float32).copy()


def rms_voz(a):
    """volumen de la voz: RMS de las ventanas de 50 ms que tienen habla (las más fuertes)"""
    n = int(0.05 * SR); w = a[: len(a) // n * n].reshape(-1, n)
    e = np.sqrt((w ** 2).mean(1)); e = e[e > e.max() * 0.1]
    return float(np.sqrt((e ** 2).mean())) if len(e) else 1.0


def editar(v):
    d = os.path.join(SERIE, v, 'audio')
    om, ot = os.path.join(d, 'locucion-original.mp3'), os.path.join(d, 'tiempos-original.json')
    if not os.path.exists(om):
        shutil.copy(os.path.join(d, 'locucion-esqueleto.mp3'), om); shutil.copy(os.path.join(d, 'tiempos-esqueleto.json'), ot)
    editar_archivos(om, ot, RECETAS[v], d, os.path.join(d, 'locucion-esqueleto.mp3'), os.path.join(d, 'tiempos-esqueleto.json'), v)


def editar_archivos(om, ot, receta, d, sal_mp3, sal_json, nombre=''):
    """om/ot: grabación y tiempos de origen; d: carpeta de las frases; escribe sal_mp3 y sal_json. Sirve también para
    otros anuncios (p. ej. creatina-redes/). En receta, ('sin', 'escena', …) = todas las escenas en su orden menos esas."""
    voz = leer(om); T = json.load(open(ot)); P = T['palabras']; dur0 = T['duracion']
    for i, p in enumerate(P): p['i'] = i
    orden = list(dict.fromkeys(p['escena'] for p in P))
    if receta[0][0] == 'sin': receta = [('esc', e) for e in orden if e not in receta[0][1:]]
    if receta[0] == 'resto':      # todas las escenas antes de las que nombra la receta, tal cual
        nombradas = {x[1] for x in receta[1:] if x[0] == 'esc'} | {x[2] for x in receta[1:] if x[0] == 'frase'}
        receta = [('esc', e) for e in orden if e not in nombradas] + receta[1:]
    nivel = rms_voz(voz)

    # 1. piezas: tramos de audio con sus palabras (tiempos relativos al inicio del tramo)
    piezas = []
    for x in receta:
        if x[0] == 'esc':
            ws = [p for p in P if p['escena'] == x[1]]
            if len(x) > 2: ws = ws[x[2]:x[3]]
            assert ws, (v, x)
            # junta con la pieza anterior si son palabras seguidas de la grabación original
            if piezas and piezas[-1]['src'] == 'orig' and piezas[-1]['ws'][-1]['i'] + 1 == ws[0]['i']:
                piezas[-1]['ws'] += ws
            else:
                piezas.append({'src': 'orig', 'ws': list(ws)})
        else:
            a = leer(os.path.join(d, x[1] + '.mp3')); a = a * (nivel / rms_voz(a))
            F = json.load(open(os.path.join(d, x[1] + '.json')))
            ws = [{**p, 'escena': x[2]} for p in F['palabras']]
            piezas.append({'src': 'frase', 'a': a, 'ws': ws, 'dur': len(a) / SR})
    for k, pz in enumerate(piezas):
        ws = pz['ws']
        if pz['src'] == 'orig':
            i0, i1 = ws[0]['i'], ws[-1]['i']
            a0 = max(ws[0]['t0'] - MARGEN, (P[i0 - 1]['t1'] + ws[0]['t0']) / 2 if i0 > 0 else 0.0)
            a1 = min(ws[-1]['t1'] + MARGEN, (ws[-1]['t1'] + P[i1 + 1]['t0']) / 2 if i1 + 1 < len(P) else dur0)
            pz['a'] = voz[int(a0 * SR): int(a1 * SR)].copy(); pz['off'] = a0
        else:
            a1 = min(pz['dur'], ws[-1]['t1'] + MARGEN)
            pz['a'] = pz['a'][: int(a1 * SR)]; pz['off'] = 0.0
        f = int(FUNDIDO * SR); pz['a'][:f] *= np.linspace(0, 1, f); pz['a'][-f:] *= np.linspace(1, 0, f)

    # 2. une las piezas y recalcula los tiempos
    out, pal, t = [], [], 0.0
    for k, pz in enumerate(piezas):
        if k: out.append(np.zeros(int(PAUSA * SR), np.float32)); t += PAUSA
        for p in pz['ws']:
            q = {kk: vv for kk, vv in p.items() if kk != 'i'}
            q['t0'] = round(t + p['t0'] - pz['off'], 3); q['t1'] = round(t + p['t1'] - pz['off'], 3)
            pal.append(q)
        out.append(pz['a']); t += len(pz['a']) / SR
    # la última palabra de una escena cortada a media frase termina en punto, no en dos puntos ni coma
    for j, q in enumerate(pal):
        if (j + 1 == len(pal) or pal[j + 1]['escena'] != q['escena']) and q['w'][-1:] in ':,;':
            q['w'] = q['w'][:-1] + '.'
    a = np.concatenate(out)
    wav = sal_mp3[:-4] + '-editada.wav'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', wav], input=a.astype(np.float32).tobytes(), check=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', wav, '-c:a', 'libmp3lame', '-b:a', '192k', sal_mp3], check=True)
    os.remove(wav)
    json.dump({'duracion': round(len(a) / SR, 3), 'palabras': pal}, open(sal_json, 'w'), ensure_ascii=False, indent=1)
    print(f'{nombre}: {dur0:.2f} s → {len(a) / SR:.2f} s, {len(pal)} palabras, escenas: {" ".join(dict.fromkeys(q["escena"] for q in pal))}')


if __name__ == '__main__':
    for v in (sys.argv[1:] or RECETAS):
        editar(v.rstrip('/').split('/')[-1])
