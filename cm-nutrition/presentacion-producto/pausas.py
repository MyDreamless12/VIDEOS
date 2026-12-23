"""Agrega silencios entre las escenas de la locución para que la presentación respire, y escribe los tiempos y datos.js.

Uso (desde la raíz del repo): python3 cm-nutrition/presentacion-producto/pausas.py [larga]
Empalma las tomas de Fish Audio con sus tiempos por palabra (Whisper + alinear_locucion.py); todas tienen el mismo
nivel (−17.7 a −17.9 dB de promedio):
  audio/locucion-esqueleto.mp3 + tiempos-esqueleto.json: todo el guion;
  audio/locucion-spray.mp3 + tiempos-spray.json: reemplaza a «sanitizado» (el desinfectante en spray, 3 minutos);
  audio/locucion-coa.mp3 + tiempos-coa.json: solo con «larga», reemplaza al párrafo corto del certificado («coa»).
Escribe audio/locucion-pausas.wav, audio/tiempos-pausas.json y animacion/datos.js (window.TIEMPOS).

La voz se lee de corrido; en una junta conviene un respiro entre secciones. Cada corte se hace en el punto más callado
entre la última palabra de una escena y la primera de la siguiente (no se corta ninguna palabra), y ahí se mete silencio.
"""
import json, os, subprocess, sys
import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__)); A = os.path.join(AQUI, 'audio')
SR = 44100
# segundos de silencio que se agregan ANTES de cada escena
PAUSAS = {'producto': 0.7, 'recepcion': 0.9, 'lavado': 0.6, 'sanitizado': 0.6, 'llenado': 0.7, 'medidor': 0.5, 'sellado': 2.6,   # antes del sello: el medidor cae y se acomoda en el polvo
         
          'etiquetas': 0.7, 'qr': 0.9, 'ficha': 0.5, 'grande': 0.4, 'lote': 0.4, 'coa': 0.6,
          'identidad': 0.9, 'pureza': 0.8, 'agua': 0.8, 'impurezas': 0.8, 'metales': 0.8, 'micro': 0.8, 'disuelve': 0.8,
          'respaldo': 0.9, 'cierre': 1.2}
LARGA = 'larga' in sys.argv[1:]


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


def tiempos(nombre): return json.load(open(os.path.join(A, nombre)))['palabras']


# empalme: la toma 1 completa, con las escenas de «cambios» reemplazadas por su toma nueva
v1, P1 = leer('locucion-esqueleto.mp3'), tiempos('tiempos-esqueleto.json')
cambios = {'sanitizado': ('locucion-spray.mp3', 'tiempos-spray.json')}
if LARGA: cambios['coa'] = ('locucion-coa.mp3', 'tiempos-coa.json')
e1 = energia(v1)
trozos, P, ini, k_sig, largo = [], [], 0.0, 0, 0.0       # ini y k_sig: desde qué segundo y palabra sigue la toma 1; largo: segundos ya empalmados


def agrega(v, pal, a, b):                       # agrega v[a:b] con sus palabras
    global largo
    trozos.append(v[int(a * SR):int(b * SR)])
    P.extend(dict(p, t0=round(max(p['t0'], a) - a + largo, 3), t1=round(min(p['t1'], b) - a + largo, 3)) for p in pal)
    largo += len(trozos[-1]) / SR


for esc, (mp3, js) in cambios.items():
    k0 = min(i for i, p in enumerate(P1) if p['escena'] == esc); k1 = max(i for i, p in enumerate(P1) if p['escena'] == esc)
    c0 = callado(e1, P1[k0 - 1]['t1'] - 0.12, P1[k0]['t0'] + 0.35); c1 = callado(e1, P1[k1]['t1'] - 0.12, P1[k1 + 1]['t0'] + 0.35)
    agrega(v1, P1[k_sig:k0], ini, c0)
    v2 = leer(mp3); agrega(v2, tiempos(js), 0.0, len(v2) / SR)
    print(f'empalme: «{esc}» de la toma 1 ({c0:.2f}–{c1:.2f} s) por {mp3} ({len(v2) / SR:.2f} s)')
    ini, k_sig = c1, k1 + 1
agrega(v1, P1[k_sig:], ini, len(v1) / SR)
voz = np.concatenate(trozos)
T = {'duracion': round(len(voz) / SR, 3)}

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
