"""Versión DULA PRO del teaser T01: ajusta el ritmo de la toma y recalcula los tiempos de cada palabra.

Uso (desde la raíz del repo): python3 cm-nutrition/serie-creatina/t01-proximamente-f24h-dula/ajustar.py

Hace lo mismo que herramientas/ajustar_voz.py (acorta los silencios de más de PAUSA segundos y acelera con atempo,
sin cambiar el tono), pero además lleva los tiempos por palabra que dio Fish Audio a la toma ajustada, porque aquí no hay
Whisper para volver a alinear. Escribe audio/locucion-dulapro.mp3, audio/tiempos-dulapro.json y animacion/datos.js.
"""
import json, os, subprocess, tempfile, wave
import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__))
PAUSA, TEMPO, UMBRAL, SR = 0.35, 1.06, -40, 48000
TOMA = os.path.join(AQUI, 'audio', 'toma-dulapro-drama3.mp3')
# tiempos por palabra de Fish Audio (drama-3, timestamps=true, tarea 98f9ba65cb204944bea8a55343c842b3)
FISH = [("Este", 0.08, 0.24), ("lugar", 0.4, 0.72), ("en", 0.72, 0.88), ("Farmacias", 0.88, 1.44), ("veinticuatro", 1.44, 2.24), ("Horas", 2.24, 2.48),
        ("ya", 2.8, 3.12), ("tiene", 3.12, 3.44), ("dueño", 3.44, 3.92),
        ("Creatina", 4.8, 5.36), ("monohidratada", 5.36, 6.4), ("CM", 6.72, 7.12), ("Nutrition", 7.2, 7.84), ("sesenta", 8.24, 8.88), ("porciones", 8.88, 9.52),
        ("por", 9.84, 10.08), ("doscientos", 10.08, 10.4), ("cincuenta", 10.72, 11.36), ("pesos", 11.36, 11.84),
        ("Espérala", 12.48, 13.12), ("muy", 13.12, 13.28), ("pronto", 13.52, 13.92), ("en", 13.92, 14.08), ("Farmacias", 14.08, 14.48),
        ("veinticuatro", 14.72, 15.52), ("Horas", 15.52, 15.84),
        ("Guárdalo", 16.56, 17.2), ("para", 17.2, 17.44), ("cuando", 17.44, 17.76), ("llegue", 17.76, 18.32)]
MAPA = {"24": 1, "$250.": 3}      # palabra en pantalla → cuántas palabras dichas abarca


def leer(ruta):
    with tempfile.TemporaryDirectory() as d:
        w = os.path.join(d, 'a.wav')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', ruta, '-ac', '1', '-ar', str(SR), w], check=True)
        f = wave.open(w); return np.frombuffer(f.readframes(f.getnframes()), np.int16).astype(np.float32) / 32768


x = leer(TOMA)
hop = SR // 100; n = len(x) // hop
db = 20 * np.log10(np.array([np.sqrt(np.mean(x[i * hop:(i + 1) * hop] ** 2)) for i in range(n)]) + 1e-9)
voz = db > db.max() + UMBRAL
idx = np.nonzero(voz)[0]; ini, fin = int(idx[0]), int(idx[-1] + 1)
trozos, quitados, i, k = [], [], ini, ini
while k < fin:
    if voz[k]: k += 1; continue
    j = k
    while j < fin and not voz[j]: j += 1
    if (j - k) / 100 > PAUSA:
        q = int(round(((j - k) / 100 - PAUSA) * 100)); m0 = k + (j - k - q) // 2
        trozos.append((i, m0)); quitados.append((m0, m0 + q)); i = m0 + q
    k = j
trozos.append((i, fin))

def nuevo(t):
    """Tiempo en la toma original → tiempo en la locución ajustada."""
    p = min(max(t * 100, ini), fin)
    menos = sum(min(max(p - a, 0), b - a) for a, b in quitados)
    return round((0.15 + (p - ini - menos) / 100) / TEMPO, 3)

f = int(.01 * SR); rampa = np.linspace(0, 1, f, dtype=np.float32); pad = np.zeros(int(.15 * SR), np.float32); out = [pad]
for a, b in trozos:
    s = x[a * hop:b * hop].copy()
    if len(s) > 2 * f: s[:f] *= rampa; s[-f:] *= rampa[::-1]
    out.append(s)
out.append(pad); y = np.concatenate(out)
sal = os.path.join(AQUI, 'audio', 'locucion-dulapro.mp3')
with tempfile.TemporaryDirectory() as d:
    w = os.path.join(d, 'b.wav')
    with wave.open(w, 'wb') as g:
        g.setnchannels(1); g.setsampwidth(2); g.setframerate(SR); g.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes())
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', w, '-af', f'atempo={TEMPO}', '-b:a', '192k', sal], check=True)
dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'default=nw=1:nk=1', sal], capture_output=True, text=True).stdout)

escenas = json.load(open(os.path.join(AQUI, 'guion.json')))['escenas']
pal, i = [], 0
for esc, txt in escenas:
    for tok in txt.replace('…', '… ').split():
        nn = MAPA.get(tok, 1); seg = FISH[i:i + nn]; i += nn
        pal.append(dict(w=tok, escena=esc, t0=nuevo(seg[0][1]), t1=nuevo(seg[-1][2])))
assert i == len(FISH)
json.dump({'duracion': round(dur, 3), 'palabras': pal}, open(os.path.join(AQUI, 'audio', 'tiempos-dulapro.json'), 'w'), ensure_ascii=False, indent=0)
js = ','.join(json.dumps(p, ensure_ascii=False, separators=(',', ':')) for p in pal)
open(os.path.join(AQUI, 'animacion', 'datos.js'), 'w').write(f'window.TIEMPOS={{"duracion":{round(dur, 3)},"palabras":[{js}]}};\n')
print(f'{len(x) / SR:.2f} s → {dur:.2f} s ({len(quitados)} pausas acortadas, tempo {TEMPO})')
for p in pal: print(f"  {p['escena']:9s} {p['w']:15s} {p['t0']:6.2f} {p['t1']:6.2f}")
