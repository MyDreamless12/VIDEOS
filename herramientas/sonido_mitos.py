"""Mezcla común de los videos de mitos e historias de la Doctora Ania: diálogo + música de marimba + efectos.

Cada video tiene su <video>/comun/sonido.py, que define sus efectos y llama a mezclar():

    from sonido_mitos import S, pon, mezclar
    def efectos(fx, T, inicio, larga): ...
    mezclar(__file__, {'redes': 52.8, 'sala': 111.5}, efectos, bajita=[('lupita', 'consejo')])

Lee <video>/<versión>/audio/locucion-dialogo-v1.wav y tiempos-dialogo-v1.json, y escribe efectos-v1.wav y mezcla-v1.wav.
La música va más bajita en el sketch inicial (hasta el gancho) y en los tramos de `bajita` (pares de escenas: desde, hasta).
Reutiliza los efectos sintetizados y la música original de genericos/comun/sonido.py.
"""
import importlib.util, json, os, re, sys, unicodedata, wave
import numpy as np

_AQUI = os.path.dirname(os.path.abspath(__file__))
_spec = importlib.util.spec_from_file_location('sonido_genericos', os.path.join(os.path.dirname(_AQUI), 'genericos', 'comun', 'sonido.py'))
S = importlib.util.module_from_spec(_spec); _spec.loader.exec_module(S)
SR, pon = S.SR, S.pon


def tiempos(raiz, v):
    D = json.load(open(os.path.join(raiz, v, 'audio', 'tiempos-dialogo-v1.json')))
    norm = lambda w: re.sub(r'[^a-z0-9]', '', ''.join(c for c in unicodedata.normalize('NFD', w.lower()) if unicodedata.category(c) != 'Mn'))
    def T(esc, w, n=1):
        k, c = norm(w), 0
        for p in D['palabras']:
            if p['escena'] == esc and norm(p['w']).startswith(k):
                c += 1
                if c == n: return p['t0']
        raise KeyError((esc, w))
    inicio = lambda esc: next(p['t0'] for p in D['palabras'] if p['escena'] == esc)
    return T, inicio


def mezclar(archivo, DUR, efectos, bajita=()):
    raiz = os.path.dirname(os.path.dirname(os.path.abspath(archivo)))
    v = sys.argv[1]; A = os.path.join(raiz, v, 'audio')
    T, inicio = tiempos(raiz, v)
    voz = S.carga(os.path.join(A, 'locucion-dialogo-v1.wav')); voz = voz / (np.abs(voz).max() + 1e-9) * .89
    fx = np.zeros(int(DUR[v] * SR), np.float32)
    efectos(fx, T, inicio, v == 'sala')
    mus = S.musica(DUR[v]); k = int(1.2 * SR); mus[-k:] *= np.linspace(1, 0, k)
    mus[:int(inicio('gancho') * SR)] *= .55
    for a, b in bajita:
        try: i, j = int((inicio(a) - .3) * SR), int((inicio(b) - .3) * SR); mus[i:j] *= .55
        except StopIteration: pass
    vz = np.pad(voz, (0, max(0, len(fx) - len(voz))))[:len(fx)]
    env = np.sqrt(np.convolve(vz ** 2, np.ones(int(.12 * SR)) / int(.12 * SR), 'same')); env = env / (env.max() + 1e-9)
    duck = 10 ** (-10 * np.clip(env * 4, 0, 1) / 20); k = int(.15 * SR); duck = np.convolve(duck, np.ones(k) / k, 'same')
    mez = vz + fx + mus * duck * .4
    mez = mez / max(1.0, np.abs(mez).max() / .95)
    for nombre, x in (('efectos-v1.wav', fx + mus * .4), ('mezcla-v1.wav', mez)):
        with wave.open(os.path.join(A, nombre), 'wb') as w:
            w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes())
    print('listo', v, round(len(mez) / SR, 2), 's')
