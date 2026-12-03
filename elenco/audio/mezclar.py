"""Mezcla de la presentación del elenco: las voces + música alegre suave + «pops» de los letreros.
Uso: python3 elenco/audio/mezclar.py  → escribe elenco/audio/mezcla-v1.wav. Reutiliza los sintetizadores de nocturno/comun/sonido.py.
"""
import os, sys, wave
import numpy as np
AQUI = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(AQUI, '..', '..', 'nocturno', 'comun'))
from sonido import SR, carga, pon, pop, brillo, musica
DUR = 77.4
TURNOS = {'ania1': .3, 'rodrigo': 9.27, 'lupita': 23.22, 'beto': 35.41, 'marisol': 46.63, 'chema': 57.41, 'ania2': 68.33}
voz = carga(os.path.join(AQUI, 'locucion-elenco-v1.wav')); voz = voz / (np.abs(voz).max() + 1e-9) * .89
fx = np.zeros(int(DUR * SR), np.float32); mus = np.zeros_like(fx)
pon(mus, musica(DUR, .42, True), 0, -6, ent=.4, sal=1.5)
for k, t in TURNOS.items():
    if k.startswith('ania'): continue
    pon(fx, pop(900), t - .2, -11)
pon(fx, brillo(), TURNOS['ania2'] + .2, -10)
vz = np.pad(voz, (0, max(0, len(fx) - len(voz))))[:len(fx)]
env = np.sqrt(np.convolve(vz ** 2, np.ones(int(.12 * SR)) / int(.12 * SR), 'same')); env /= env.max() + 1e-9
duck = 10 ** (-10 * np.clip(env * 4, 0, 1) / 20); k = int(.15 * SR); duck = np.convolve(duck, np.ones(k) / k, 'same')
mez = vz + fx + mus * duck * .4; mez /= max(1.0, np.abs(mez).max() / .95)
with wave.open(os.path.join(AQUI, 'mezcla-v1.wav'), 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(mez, -1, 1) * 32767).astype(np.int16).tobytes())
print('listo', round(len(mez) / SR, 2), 's')
