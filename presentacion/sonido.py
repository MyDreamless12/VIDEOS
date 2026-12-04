"""Sonido del video de presentación: voz de DULA PRO + música de marimba + efectos.

Uso: python3 presentacion/sonido.py
Reutiliza los efectos y la música original de genericos/comun/sonido.py. Versión 2 (con Ecatepec de Morelos): lee locucion-dulapro-v2.mp3 y tiempos-dulapro-v2.json y escribe audio/efectos-v2.wav y audio/mezcla-v2.wav.
"""
import importlib.util, json, os, re, unicodedata, wave
import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__)); A = os.path.join(AQUI, 'audio')
_spec = importlib.util.spec_from_file_location('sg', os.path.join(os.path.dirname(AQUI), 'genericos', 'comun', 'sonido.py'))
S = importlib.util.module_from_spec(_spec); _spec.loader.exec_module(S)
SR, pon, T_ = S.SR, S.pon, S.T_


def motoneta(d=2.0):
    """Motor que pasa de izquierda a derecha: zumbido que sube de tono (efecto Doppler) y se apaga."""
    t = T_(d); f = 95 + 40 * np.tanh((t - d / 2) * 3) * -1 + 20 * t
    s = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * .25 + np.sin(2 * np.pi * np.cumsum(f * 2) / SR) * .2
    return s * np.sin(np.pi * t / d) ** 1.2 * .8


def main():
    D = json.load(open(os.path.join(A, 'tiempos-dulapro-v2.json')))
    norm = lambda w: re.sub(r'[^a-z0-9]', '', ''.join(c for c in unicodedata.normalize('NFD', w.lower()) if unicodedata.category(c) != 'Mn'))
    T = lambda esc, w: next(p['t0'] for p in D['palabras'] if p['escena'] == esc and norm(p['w']).startswith(norm(w)))
    ini = lambda esc: next(p['t0'] for p in D['palabras'] if p['escena'] == esc)
    DUR = 25.0; fx = np.zeros(int(DUR * SR), np.float32)
    pon(fx, S.pop(800), 0, -12); pon(fx, S.boing(.4, 420), T('gancho', 'gata'), -16)
    for i in range(3): pon(fx, S.pop(900 + 150 * i), T('gancho', 'gata') + i * .18, -14)
    pon(fx, S.whoosh(.35), T('gancho', 'doctora') - .2, -14); pon(fx, S.golpe(120, .2), T('gancho', 'doctora') - .05, -10)
    pon(fx, S.brillo(1.2), T('gancho', 'asi') - .1, -8); pon(fx, S.ding((84, 88, 91)), T('gancho', 'asi') - .05, -10)
    pon(fx, S.whoosh(.5), ini('nombre') - .2, -13); pon(fx, S.pop(1000), ini('nombre'), -12)
    pon(fx, S.whoosh(.4), T('ubicacion', 'sucursales') - .3, -13); pon(fx, S.ding((84, 88)), T('ubicacion', 'ecatepec') - .1, -12)
    pon(fx, S.whoosh(.3), T('intro', 'rapidito') - .15, -14)
    for esc in ('consulta', 'laboratorio', 'domicilio'): pon(fx, S.whoosh(.35), ini(esc) - .25, -13); pon(fx, S.ding((86, 91)), ini(esc) + .1, -14)
    m0 = ini('domicilio') - .1; pon(fx, motoneta(ini('cierre') - .25 - m0 + .3), m0, -12)
    pon(fx, S.bip(880, .09), m0 + .5, -14); pon(fx, S.bip(880, .09), m0 + .65, -14)
    pon(fx, S.brillo(), ini('cierre') - .1, -11); pon(fx, S.pop(900), T('cierre', 'sigueme') - .1, -12); pon(fx, S.ding((79, 84, 88, 91), .1), T('cierre', 'estamos') - .1, -10)
    voz = S.carga(os.path.join(A, 'locucion-dulapro-v2.mp3')); voz = voz / (np.abs(voz).max() + 1e-9) * .89
    mus = S.musica(DUR); k = int(1.0 * SR); mus[-k:] *= np.linspace(1, 0, k)
    vz = np.pad(voz, (0, max(0, len(fx) - len(voz))))[:len(fx)]
    env = np.sqrt(np.convolve(vz ** 2, np.ones(int(.12 * SR)) / int(.12 * SR), 'same')); env = env / (env.max() + 1e-9)
    duck = 10 ** (-10 * np.clip(env * 4, 0, 1) / 20); k = int(.15 * SR); duck = np.convolve(duck, np.ones(k) / k, 'same')
    mez = vz + fx + mus * duck * .42; mez = mez / max(1.0, np.abs(mez).max() / .95)
    for nombre, x in (('efectos-v2.wav', fx + mus * .42), ('mezcla-v2.wav', mez)):
        with wave.open(os.path.join(A, nombre), 'wb') as w:
            w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes())
    print('listo', round(len(mez) / SR, 2), 's')


if __name__ == '__main__':
    main()
