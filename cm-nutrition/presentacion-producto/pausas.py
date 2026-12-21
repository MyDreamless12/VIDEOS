"""Agrega silencios entre las escenas de la locución para que la presentación respire, y escribe los tiempos y datos.js.

Uso (desde la raíz del repo): python3 cm-nutrition/presentacion-producto/pausas.py
Lee las dos tomas de Fish Audio con sus tiempos por palabra (Whisper + alinear_locucion.py):
  audio/locucion-esqueleto.mp3 + tiempos-esqueleto.json: todo el guion, con el párrafo corto del certificado;
  audio/locucion-coa.mp3 + tiempos-coa.json: el certificado ampliado, pregunta por pregunta (escenas coa … respaldo).
Empalma la primera toma hasta la trazabilidad («lote»), la segunda completa y el cierre de la primera (el párrafo
corto del certificado de la primera toma se quita). Las dos tomas tienen el mismo nivel (−17.9 dB de promedio).
Escribe audio/locucion-pausas.wav, audio/tiempos-pausas.json y animacion/datos.js (window.TIEMPOS).

La voz se lee de corrido; en una junta conviene un respiro entre secciones. Cada corte se hace en el punto más callado
entre la última palabra de una escena y la primera de la siguiente (no se corta ninguna palabra), y ahí se mete silencio.
"""
import json, os, subprocess
import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__)); A = os.path.join(AQUI, 'audio')
SR = 44100
# segundos de silencio que se agregan ANTES de cada escena
PAUSAS = {'producto': 0.7, 'recepcion': 0.9, 'lavado': 0.6, 'sanitizado': 0.6, 'llenado': 0.6, 'medidor': 0.4, 'sellado': 0.5,
          'etiquetas': 0.7, 'qr': 0.9, 'ficha': 0.5, 'grande': 0.4, 'lote': 0.4, 'coa': 0.6,
          'identidad': 0.9, 'pureza': 0.8, 'agua': 0.8, 'impurezas': 0.8, 'metales': 0.8, 'micro': 0.8, 'disuelve': 0.8,
          'respaldo': 0.9, 'cierre': 1.2}
TOMA2 = ('coa', 'identidad', 'pureza', 'agua', 'impurezas', 'metales', 'micro', 'disuelve', 'respaldo')


def leer(nombre):
    crudo = subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(A, nombre), '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'],
                           capture_output=True, check=True).stdout
    return np.frombuffer(crudo, dtype=np.float32).copy()


def energia(v):                 # en ventanas de 10 ms
    win = int(SR * 0.01); n = len(v) // win
    return np.sqrt((v[:n * win].reshape(n, win) ** 2).mean(1))


def callado(ener, a, b):        # segundo más callado entre a y b (media móvil de 50 ms)
    ia, ib = int(a / 0.01), max(int(a / 0.01) + 1, int(b / 0.01))
    return (ia + int(np.argmin(np.convolve(ener[ia:ib], np.ones(5) / 5, mode='same')))) * 0.01


# empalme: toma 1 hasta «lote» · toma 2 completa · «cierre» de la toma 1
v1, v2 = leer('locucion-esqueleto.mp3'), leer('locucion-coa.mp3')
P1 = json.load(open(os.path.join(A, 'tiempos-esqueleto.json')))['palabras']
P2 = json.load(open(os.path.join(A, 'tiempos-coa.json')))['palabras']
e1 = energia(v1)
ult = max(i for i, p in enumerate(P1) if p['escena'] == 'lote'); pri = min(i for i, p in enumerate(P1) if p['escena'] == 'cierre')
c1 = callado(e1, P1[ult]['t1'] - 0.12, P1[ult + 1]['t0'] + 0.35)          # fin de la trazabilidad
c2 = callado(e1, P1[pri - 1]['t1'] - 0.12, P1[pri]['t0'] + 0.35)          # inicio del cierre
n1, n2 = int(c1 * SR), len(v2)
voz = np.concatenate([v1[:n1], v2, v1[int(c2 * SR):]])
d2, d3 = c1, c1 + n2 / SR - c2                                              # desplazamiento de la toma 2 y del cierre
P = ([p for p in P1 if p['t1'] <= c1 + 0.05 and p['escena'] not in TOMA2 + ('cierre',)] +
     [dict(p, t0=round(p['t0'] + d2, 3), t1=round(p['t1'] + d2, 3)) for p in P2] +
     [dict(p, t0=round(max(p['t0'], c2) + d3, 3), t1=round(p['t1'] + d3, 3)) for p in P1 if p['escena'] == 'cierre'])
T = {'duracion': round(len(voz) / SR, 3)}
print(f'empalme: toma 1 hasta {c1:.2f} s, toma 2 ({n2 / SR:.2f} s), cierre de la toma 1 desde {c2:.2f} s')

ener = energia(voz)

cortes = []                     # (segundo del corte en la toma original, silencio que se agrega)
for i in range(1, len(P)):
    e = P[i]['escena']
    if e == P[i - 1]['escena'] or e not in PAUSAS: continue
    a, b = P[i - 1]['t1'] - 0.12, P[i]['t0'] + 0.35          # Whisper suele pegar el inicio al final anterior: se busca un poco después
    ia, ib = int(a / 0.01), max(int(a / 0.01) + 1, int(b / 0.01))
    k = ia + int(np.argmin(np.convolve(ener[ia:ib], np.ones(5) / 5, mode='same')))
    cortes.append((k * 0.01, PAUSAS[e], e))

partes, prev, extra, desp = [], 0, 0.0, []
for t, s, e in cortes:
    j = int(t * SR); partes += [voz[prev:j], np.zeros(int(s * SR), np.float32)]; prev = j
    extra += s; desp.append((t, extra))
    print(f'{e:11s} corte en {t:7.2f} s  +{s:.1f} s')
partes.append(voz[prev:])
salida = np.concatenate(partes)

def mover(x):
    d = 0.0
    for t, acum in desp:
        if x >= t - 1e-6: d = acum
    return round(x + d, 3)

inicio = {e: mover(t) for t, s, e in cortes}       # dónde termina cada silencio nuevo (la voz de esa escena empieza ahí o después)
nuevo, vista = [], set()
for p in P:
    q = dict(p); q['t0'] = mover(p['t0']); q['t1'] = mover(p['t1'])
    # Whisper suele pegar el inicio de la primera palabra de una escena al final de la anterior: si quedó antes del
    # corte, no se movió; se recorre al final del silencio
    if q['escena'] in inicio and q['escena'] not in vista:
        q['t0'] = max(q['t0'], inicio[q['escena']] + 0.02); q['t1'] = max(q['t1'], q['t0'] + 0.1)
    vista.add(q['escena'])
    nuevo.append(q)
dur = round(len(salida) / SR, 3)
pcm = (np.clip(salida, -1, 1) * 32767).astype('<i2').tobytes()
import wave
with wave.open(os.path.join(A, 'locucion-pausas.wav'), 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm)
json.dump({'duracion': dur, 'palabras': nuevo}, open(os.path.join(A, 'tiempos-pausas.json'), 'w'), ensure_ascii=False, indent=0)
os.makedirs(os.path.join(AQUI, 'animacion'), exist_ok=True)
pal = ','.join(json.dumps(p, ensure_ascii=False, separators=(',', ':')) for p in nuevo)
open(os.path.join(AQUI, 'animacion', 'datos.js'), 'w').write(f'window.TIEMPOS={{"duracion":{dur},"palabras":[{pal}]}};\n')
print(f'{T["duracion"]:.2f} s → {dur:.2f} s; {len(nuevo)} palabras')
