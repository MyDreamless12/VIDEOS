"""Sonido del video «Tu salud no es tianguis» (tomas de banqueta): diálogo (Ania, doña Lupita, el señor Rodrigo) + música + efectos.

Uso: python3 banqueta/comun/sonido.py redes|sala
Lee banqueta/<versión>/audio/locucion-dialogo-v1.wav y tiempos-dialogo-v1.json (los mismos tiempos que usa la animación,
comun/anuncio.js) y escribe banqueta/<versión>/audio/efectos-v1.wav y mezcla-v1.wav.
Reutiliza los efectos sintetizados y la música original de marimba de genericos/comun/sonido.py.
"""
import importlib.util, json, os, re, sys, unicodedata, wave
import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.dirname(AQUI)
_spec = importlib.util.spec_from_file_location('sonido_genericos', os.path.join(os.path.dirname(RAIZ), 'genericos', 'comun', 'sonido.py'))
S = importlib.util.module_from_spec(_spec); _spec.loader.exec_module(S)
SR, pon = S.SR, S.pon
DUR = {'redes': 71.2, 'sala': 125.2}


def tiempos(v):
    D = json.load(open(os.path.join(RAIZ, v, 'audio', 'tiempos-dialogo-v1.json')))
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


def claxon(fx, t, db=-11):
    for i in range(2): pon(fx, S.bip(370, .22), t + i * .28, db); pon(fx, S.bip(466, .22), t + i * .28, db - 3)


def todo(fx, T, inicio, larga):
    # la sala: la moneda de 5 pesos «ahorrados» y el señor Rodrigo apenado
    pon(fx, S.pop(1100), T('rodrigo', '15') - .3, -13); pon(fx, S.ding((84, 88, 91)), T('rodrigo', 'ahorre') - .1, -12)
    pon(fx, S.boing(.45, 300), inicio('rodrigo2') - .1, -13)
    # gancho: ¡Felicidades! (confeti), el sello de «¿CÉDULA?» y el banquito
    g = inicio('gancho'); pon(fx, S.whoosh(.5), g - .35, -12); pon(fx, S.pop(800), g, -14)
    f = T('gancho', 'felicidades')
    for i in range(6): pon(fx, S.pop(1300 + 120 * i, .05), f + i * .07, -17)
    pon(fx, S.ding((79, 84, 88, 91), .08), f - .1, -13); pon(fx, S.sello(), T('gancho', 'cedula') - .1, -8); pon(fx, S.boing(.45, 260), T('gancho', 'banquito') - .3, -12)
    # la calle: cada regla que no se cumple se tacha; el microbús pita
    r = inicio('reglas'); pon(fx, S.whoosh(.5), r - .3, -13)
    pares = [('cafe', 'cafecito'), ('espalda', 'respaldo'), ('pies', 'orilla'), ('brazo', 'colgando'), ('brazalete', 'ropa'), ('hablar', 'microbus')] if larga else [('espalda', 'respaldo'), ('pies', 'orilla'), ('hablar', 'microbus')]
    for a, b in pares: pon(fx, S.pop(900), T('reglas', a) - .3, -14); pon(fx, S.bip(330, .2), T('reglas', b) - .1, -13)
    m = T('reglas', 'microbus'); pon(fx, S.whoosh(1.4, False), m - 1, -14); claxon(fx, m - .05)
    if larga: pon(fx, S.pop(700), T('reglas', 'tamales') - .4, -14)
    # nomás es un número
    n = inicio('numero'); pon(fx, S.whoosh(.5), n - .3, -13)
    for i in range(6): pon(fx, S.bip(600 + 90 * i, .06), n + .2 + i * .3, -21)
    if larga: pon(fx, S.golpe(70, .25), T('numero', 'sale') - .3, -10); pon(fx, S.boing(.4, 300), T('numero', 'banquito') - .4, -13)
    # la glucosa: lanceta, en ayunas ≠ tacos
    gl = inicio('glucosa'); pon(fx, S.whoosh(.5), gl - .3, -13)
    if larga: pon(fx, S.pop(1000), T('glucosa', 'lanceta') - .3, -14); pon(fx, S.pop(700), T('glucosa', 'usada') - .4, -14)
    pon(fx, S.pop(900), T('glucosa', 'comido') - .4, -14); pon(fx, S.pop(800), T('glucosa', 'ayunas') - .3, -14); pon(fx, S.golpe(90, .2), T('glucosa', 'tacos') - .5, -11); pon(fx, S.pop(1100), T('glucosa', 'tacos') - .3, -14)
    # de vuelta en la sala: se le cae la moneda
    pon(fx, S.whoosh(.5), inicio('lupita2') - .35, -13); c = T('lupita2', 'cuanto'); pon(fx, S.silbato(.6), c, -18); pon(fx, S.golpe(120, .15), c + .6, -12)
    for i in range(3): pon(fx, S.clic(), c + .7 + i * .12, -16)
    # tu salud no es tianguis
    ti = inicio('tianguis'); pon(fx, S.whoosh(.5), ti - .3, -12); pon(fx, S.golpe(70, .25), T('tianguis', 'tianguis') - .2, -9); pon(fx, S.bip(330, .2), T('tianguis', 'tianguis') - .2, -14)
    # el consultorio y los precios
    fa = inicio('farmacia'); pon(fx, S.whoosh(.5), fa - .3, -13); pon(fx, S.pop(900), T('farmacia', 'consultorio') - .3, -14); pon(fx, S.pop(1000), T('farmacia', 'medico') - .2, -14)
    if larga:
        for w in ('sentado', 'lanceta', 'alto'): pon(fx, S.pop(1100), T('farmacia', w) - .2, -15)
    pon(fx, S.ding((86, 91)), T('farmacia', 'presion') - .35, -11); pon(fx, S.ding((79, 84)), T('farmacia', 'glucosa', 1) - .35, -11); pon(fx, S.brillo(.8), T('farmacia', 'sucursales') - .4, -14)
    ci = inicio('cierre'); pon(fx, S.brillo(), ci - .2, -11); pon(fx, S.ding((79, 84, 88, 91), .1), T('cierre', 'estamos') - .1, -10)


def main():
    v = sys.argv[1]; A = os.path.join(RAIZ, v, 'audio')
    T, inicio = tiempos(v)
    voz = S.carga(os.path.join(A, 'locucion-dialogo-v1.wav')); voz = voz / (np.abs(voz).max() + 1e-9) * .89
    fx = np.zeros(int(DUR[v] * SR), np.float32)
    todo(fx, T, inicio, v == 'sala')
    mus = S.musica(DUR[v]); k = int(1.2 * SR); mus[-k:] *= np.linspace(1, 0, k)
    k0 = int(inicio('gancho') * SR); mus[:k0] *= .55                                   # en el sketch, la música más bajita
    a, b = int((inicio('lupita2') - .3) * SR), int((inicio('tianguis') - .3) * SR); mus[a:b] *= .55
    vz = np.pad(voz, (0, max(0, len(fx) - len(voz))))[:len(fx)]
    env = np.sqrt(np.convolve(vz ** 2, np.ones(int(.12 * SR)) / int(.12 * SR), 'same')); env = env / (env.max() + 1e-9)
    duck = 10 ** (-10 * np.clip(env * 4, 0, 1) / 20); k = int(.15 * SR); duck = np.convolve(duck, np.ones(k) / k, 'same')
    mez = vz + fx + mus * duck * .4
    mez = mez / max(1.0, np.abs(mez).max() / .95)
    for nombre, x in (('efectos-v1.wav', fx + mus * .4), ('mezcla-v1.wav', mez)):
        with wave.open(os.path.join(A, nombre), 'wb') as w:
            w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes())
    print('listo', v, round(len(mez) / SR, 2), 's')


if __name__ == '__main__':
    main()
