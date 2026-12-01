"""Mezcla la locución de DULA con la multitud del estadio y efectos cómicos.

Uso: python3 mezclar.py  (desde cualquier carpeta). Escribe efectos-v1.wav y mezcla-v1.wav junto a este archivo.
Los efectos sintetizados (patada, boing, silbatazo, crac, claxon, timbre) se generan aquí mismo.
"""
import os, subprocess, wave
import numpy as np

D = os.path.dirname(os.path.abspath(__file__)); SR = 44100; DUR = 43.0
rng = np.random.default_rng(7)


def carga(nombre, desde=0.0, dur=None):
    cmd = ['ffmpeg', '-v', 'error', '-ss', str(desde), '-i', os.path.join(D, nombre)] + (['-t', str(dur)] if dur else []) + ['-ac', '1', '-ar', str(SR), '-f', 's16le', '-']
    return np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.int16).astype(np.float32) / 32768


def pon(pista, clip, t, db=0.0, ent=0.0, sal=0.0):
    clip = clip.copy() * 10 ** (db / 20); n = len(clip)
    if ent: k = int(ent * SR); clip[:k] *= np.linspace(0, 1, k)
    if sal: k = int(sal * SR); clip[-k:] *= np.linspace(1, 0, k)
    i = int(t * SR); j = min(len(pista), i + n); pista[i:j] += clip[:j - i]


T = lambda d: np.arange(int(d * SR)) / SR
def golpe(f0=95, d=.28): t = T(d); return np.sin(2 * np.pi * np.cumsum(f0 * (1 - .55 * t / d)) / SR) * np.exp(-t * 14)
def silbido(d=.45): t = T(d); n = rng.standard_normal(len(t)); n = np.convolve(n, np.ones(12) / 12, 'same'); return n * np.sin(np.pi * t / d) * .9
def boing(d=.7): t = T(d); f = 190 + 150 * np.sin(2 * np.pi * 11 * t) * np.exp(-3.5 * t) + 60 * t; return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-3 * t) * .8
def silbatazo():
    out = []
    for d in (.17, .32):
        t = T(d); s = np.sin(2 * np.pi * 2950 * t) * (.65 + .35 * np.sin(2 * np.pi * 28 * t)) + .08 * rng.standard_normal(len(t))
        s *= np.minimum(1, np.minimum(t / .015, (d - t) / .03)); out += [s * .5, np.zeros(int(.07 * SR))]
    return np.concatenate(out)
def crac():
    out = np.zeros(int(.35 * SR))
    for k, (t0, a) in enumerate([(0, 1), (.07, .6), (.15, .35)]):
        n = rng.standard_normal(int(.05 * SR)); n = np.diff(n, prepend=0) * np.exp(-np.arange(len(n)) / SR * 60) * a
        i = int(t0 * SR); out[i:i + len(n)] += n * .5
    return out
def claxon():
    out = []
    for d in (.12, .16):
        t = T(d); s = np.sin(2 * np.pi * 880 * t) + .35 * np.sin(2 * np.pi * 2640 * t) + .2 * np.sin(2 * np.pi * 1320 * t)
        out += [s * .35 * np.minimum(1, np.minimum(t / .01, (d - t) / .01)), np.zeros(int(.07 * SR))]
    return np.concatenate(out)
def timbre():
    out = np.zeros(int(1.9 * SR))
    for t0, f, d in ((0, 659.3, .9), (.42, 523.3, 1.4)):
        t = T(d); s = (np.sin(2 * np.pi * f * t) + .3 * np.sin(2 * np.pi * 2 * f * t) + .12 * np.sin(2 * np.pi * 3 * f * t)) * np.exp(-t * 3.2) * .45
        i = int(t0 * SR); out[i:i + len(s)] += s
    return out


voz = carga('locucion-dula-v1.wav'); voz = voz / (np.abs(voz).max() + 1e-9) * .89
fx = np.zeros(int(DUR * SR), np.float32)
pon(fx, carga('efectos/estadio-canticos.mp3', 4.0, 12.2), 0.0, -14, ent=.2, sal=.9)          # ambiente del estadio
pon(fx, carga('efectos/estadio-ovacion.mp3', 12.8, 3.0), 5.88, -5, ent=.05, sal=.6)            # ¡gol!
pon(fx, silbido(), 5.30, -12); pon(fx, golpe(70, .3), 5.32, -6)                                # chilena
pon(fx, carga('efectos/golpe-suave.mp3'), 8.58, 2); pon(fx, golpe(60, .4), 8.62, -2)            # caída
pon(fx, boing(), 8.70, -8)
pon(fx, carga('efectos/estadio-uuuy.wav'), 8.72, -4, sal=1.2)                                   # «uuuy»
pon(fx, silbatazo(), 9.28, -14)                                                                 # silbatazo del árbitro
pon(fx, crac(), 19.05, -6); pon(fx, boing(.6), 19.55, -10)                                      # la espalda y el sillón
pon(fx, claxon(), 23.0, -10)                                                                    # la moto de Ania
pon(fx, golpe(80, .25), 26.30, -10)                                                             # sello «sin costo extra»
pon(fx, timbre(), 31.75, -9)                                                                    # timbre
mez = voz[:len(fx)] + fx[:len(voz)] if len(voz) >= len(fx) else np.pad(voz, (0, len(fx) - len(voz))) + fx
mez = mez / max(1.0, np.abs(mez).max() / .95)
for nombre, x in (('efectos-v1.wav', fx), ('mezcla-v1.wav', mez)):
    with wave.open(os.path.join(D, nombre), 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes())
print('listo', len(mez) / SR)
