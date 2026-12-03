"""Mezcla de la prueba de interacción: el diálogo + música alegre suave + efectos (empujón, risas, bolsa que vuela, gol).
Uso: python3 interaccion/audio/mezclar.py → escribe interaccion/audio/mezcla-v1.wav. Usa los sintetizadores de nocturno/comun/sonido.py
y los tiempos de tiempos-dialogo-v1.json.
"""
import json, os, sys, wave
import numpy as np
AQUI = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(AQUI, '..', '..', 'nocturno', 'comun'))
from sonido import SR, carga, pon, pop, boing, whoosh, golpe, brillo, musica, frenon
DUR = 48.2
P = json.load(open(os.path.join(AQUI, 'tiempos-dialogo-v1.json')))['palabras']
def T(esc, w):
    import re, unicodedata
    n = lambda s: re.sub(r'[^a-z0-9]', '', ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if unicodedata.category(c) != 'Mn'))
    return next(p['t0'] for p in P if p['escena'] == esc and n(p['w']).startswith(n(w)))
voz = carga(os.path.join(AQUI, 'locucion-dialogo-v1.wav')); voz = voz / (np.abs(voz).max() + 1e-9) * .89
fx = np.zeros(int(DUR * SR), np.float32); mus = np.zeros_like(fx)
pon(mus, musica(DUR, .42, True), 0, -6, ent=.4, sal=1.5)
for k in range(6): pon(fx, frenon(.25), .2 + k * .42, -20)            # pies que resbalan mientras lo empuja
pon(fx, golpe(120, .2), 2.7, -12)
pon(fx, pop(1200), T('l3', 'gata') - .05, -14); pon(fx, boing(.4, 420), T('l3', 'pero') + .3, -16)
pon(fx, whoosh(.9), T('l3', 'respire') + .7, -14); pon(fx, whoosh(.7, False), T('l4', 'muy') - 1.0, -14)   # inhala y exhala
pon(fx, whoosh(.5), T('l5', 'bolsita') - .25, -12); pon(fx, pop(900), T('l5', 'bolsita') + .5, -12)
for k in range(3): pon(fx, boing(.35, 300 + 40 * k), T('l7', 'ahora') + k * .35, -15)
pon(fx, brillo(), T('l8', 'estamos') + .2, -12)
vz = np.pad(voz, (0, max(0, len(fx) - len(voz))))[:len(fx)]
env = np.sqrt(np.convolve(vz ** 2, np.ones(int(.12 * SR)) / int(.12 * SR), 'same')); env /= env.max() + 1e-9
duck = 10 ** (-10 * np.clip(env * 4, 0, 1) / 20); k = int(.15 * SR); duck = np.convolve(duck, np.ones(k) / k, 'same')
mez = vz + fx + mus * duck * .38; mez /= max(1.0, np.abs(mez).max() / .95)
with wave.open(os.path.join(AQUI, 'mezcla-v1.wav'), 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(mez, -1, 1) * 32767).astype(np.int16).tobytes())
print('listo', round(len(mez) / SR, 2), 's')
