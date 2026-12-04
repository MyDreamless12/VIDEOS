"""Sonido del video «¿Tronarte los dedos da artritis?»: diálogo (Ania, doña Lupita, el señor Rodrigo) + música + efectos.

Uso: python3 truenos/comun/sonido.py redes|sala
Lee truenos/<versión>/audio/locucion-dialogo-v1.wav y tiempos-dialogo-v1.json (los mismos tiempos que usa la animación,
comun/anuncio.js) y escribe truenos/<versión>/audio/efectos-v1.wav y mezcla-v1.wav.
Reutiliza los efectos sintetizados y la música original de marimba de genericos/comun/sonido.py; el «¡crack!» de los
dedos también se sintetiza aquí (la biblioteca de Fish Audio no tiene uno).
"""
import importlib.util, json, os, re, sys, unicodedata, wave
import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.dirname(AQUI)
_spec = importlib.util.spec_from_file_location('sonido_genericos', os.path.join(os.path.dirname(RAIZ), 'genericos', 'comun', 'sonido.py'))
S = importlib.util.module_from_spec(_spec); _spec.loader.exec_module(S)
SR, pon, T_ = S.SR, S.pon, S.T_
rng = np.random.default_rng(31)


def tronido(n=3, sep=.09):
    """Varios nudillos que truenan: chasquidos secos con un golpecito grave."""
    out = np.zeros(int((n * sep + .2) * SR))
    for k in range(n):
        d = .03; t = T_(d); ruido = rng.standard_normal(len(t))
        a = np.zeros_like(ruido); c = 0.0
        for i in range(len(ruido)): c += (ruido[i] - c) * .55; a[i] = ruido[i] - c          # paso alto: chasquido brillante
        s = a * np.exp(-t * 260) * 1.4 + np.sin(2 * np.pi * (240 + 60 * k) * t) * np.exp(-t * 90) * .5
        i0 = int((k * sep + rng.uniform(0, .02)) * SR); out[i0:i0 + len(s)] += s * rng.uniform(.75, 1)
    return out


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


def comunes(fx, T, inicio, larga):
    cracks = [.12, T('lupita', 'tronarte') - .1, T('lupita', 'artritis') + .6]
    if larga: cracks += [T('rodrigo', 'cuento') + .55, T('tranquilo', 'lupita') + .2, T('tranquilo', 'tranquilo') - .1, T('tranquilo', 'tranquilo') + .5]
    for c in cracks: pon(fx, tronido(3 + int(rng.integers(0, 2))), c - .04, -4)
    pon(fx, S.pop(700), T('lupita', 'rodrigo') - .05, -14)
    g = inicio('gancho'); pon(fx, S.whoosh(.5), g - .35, -12); pon(fx, S.boing(.4, 420), g - .1, -16)
    trono = T('unger' if larga else 'gancho', 'trono')
    for i in range(12): pon(fx, tronido(1), trono + .2 + i * .35, -20)
    a60, anos = T('unger' if larga else 'gancho', '60'), T('unger' if larga else 'gancho', 'anos')
    for i in range(10): pon(fx, S.pop(1500 + 40 * i, .04), a60 - .9 + i * (anos + .2 - a60 + .9) / 10, -22)
    pon(fx, S.ding((84, 91)), anos + .2, -12)
    r = inicio('resultado'); pon(fx, S.whoosh(.5), r - .3, -13); pon(fx, S.servo(1.0, 260), r, -22)
    art = T('resultado', 'artritis'); pon(fx, S.ding((84, 88)), art - .2, -10); pon(fx, S.ding((88, 91)), art - .05, -13)
    v20 = T('veinte', '20')
    for i in range(14): pon(fx, S.bip(2200, .02), inicio('veinte') + i * .22, -21)
    pon(fx, S.ding((86,)), v20 + .9, -14)
    o = inicio('ojo'); pon(fx, S.whoosh(.5), o - .3, -13)
    pon(fx, S.bip(520, .18), T('ojo', 'dolor' if larga else 'duele') - .2, -14); pon(fx, S.bip(520, .18), T('ojo', 'hincha') - .2, -14)
    f = inicio('farmacia'); pon(fx, S.whoosh(.5), f - .3, -13); pon(fx, S.campanita() if hasattr(S, 'campanita') else S.ding((84, 88, 91)), T('farmacia', 'medico') - .2, -12)
    pon(fx, S.ding((86, 90)), T('farmacia', 'cualquier') - .2, -12)
    c = inicio('cierre'); pon(fx, S.brillo(), c - .2, -11); pon(fx, S.ding((79, 84, 88, 91), .1), T('cierre', 'estamos') - .1, -10)


def redes(fx, T, inicio):
    comunes(fx, T, inicio, False)
    pon(fx, S.pop(900), T('gancho', 'doctor') - .2, -14); pon(fx, S.sello(), T('gancho', 'no') - .15, -9)
    c = inicio('crack'); pon(fx, S.whoosh(.5), c - .3, -13)
    pon(fx, S.servo(.8, 140), T('crack', 'estirar') - .1, -18); pon(fx, S.pop(600), T('crack', 'burbuja') - .1, -10)
    pon(fx, tronido(1), T('crack', 'pop') - .05, -3); pon(fx, S.golpe(90, .25), T('crack', 'pop') - .05, -10)
    pon(fx, S.servo(.6, 140), T('veinte', 'volver') - .2, -19); pon(fx, S.golpe(70, .2), T('veinte', 'volver') + .3, -18)
    pon(fx, S.pop(1000), T('ojo', 'medico') - .2, -12)


def sala(fx, T, inicio):
    comunes(fx, T, inicio, True)
    pon(fx, S.whoosh(.4, False), T('rodrigo', 'vieja') - .3, -18)
    pon(fx, S.pop(900), T('gancho', 'donald') - .2, -12); pon(fx, S.pop(800), T('unger', 'mama') - .15, -13)
    pon(fx, S.pop(1100), T('unger', 'izquierda') - .1, -14); pon(fx, S.pop(700), T('unger', 'derecha') - .1, -14)
    pon(fx, S.pop(1200), T('resultado', 'diferencia') - .1, -13)
    p = inicio('premio'); pon(fx, S.whoosh(.5), p - .3, -13); pon(fx, S.brillo(1.4), T('premio', 'ig') - .2, -10)
    for i in range(8): pon(fx, S.pop(1300 + 90 * i, .05), T('premio', 'ig') + i * .12, -20)
    pon(fx, S.boing(.5, 400), T('premio', 'reir') - .2, -14); pon(fx, S.pop(600), T('premio', 'pensar') - .2, -14)
    e = inicio('estudio'); pon(fx, S.whoosh(.5), e - .3, -13)
    for i in range(20): pon(fx, S.pop(900 + 25 * i, .04), T('estudio', 'radiografias') - .3 + i * .05, -24)
    pon(fx, S.ding((84, 91)), T('estudio', 'tampoco') - .1, -11)
    a = inicio('articulacion'); pon(fx, S.whoosh(.6), a - .3, -13); pon(fx, S.burbujas(2.0), T('articulacion', 'sinovial') - .2, -18)
    b = inicio('burbuja'); pon(fx, S.servo(1.4, 140), T('burbuja', 'jalas') - .1, -18); pon(fx, S.silbato(.8), T('burbuja', 'presion'), -20)
    pon(fx, S.pop(600), T('burbuja', 'burbuja') - .1, -10); pon(fx, tronido(1), T('burbuja', 'crack') - .05, -3); pon(fx, S.golpe(90, .25), T('burbuja', 'crack') - .05, -10)
    rm = inicio('resonancia'); pon(fx, S.whoosh(.5), rm - .3, -13)
    for i in range(10): pon(fx, S.bip(1000 if i % 2 else 800, .08), rm + .3 + i * .3, -22)
    pon(fx, S.whoosh(.5), inicio('veinte') - .3, -13); pon(fx, S.servo(.8, 140), T('veinte', 'no') - .2, -19); pon(fx, S.golpe(70, .2), T('veinte', 'no') + .4, -18)
    pon(fx, S.whoosh(.5), inicio('tranquilo') - .3, -13); pon(fx, S.boing(.5, 300), T('mesa', 'mesa') + .1, -12)
    for w in ('roja', 'traba'): pon(fx, S.bip(520, .18), T('ojo', w) - .2, -14)
    pon(fx, S.sello(), T('ojo', 'normal') - .2, -10)
    pon(fx, S.whoosh(.5), inicio('cuello') - .3, -14); pon(fx, S.bip(440, .3), T('cuello', 'jalones') - .2, -13); pon(fx, S.pop(1000), T('cuello', 'consulta') - .2, -12)
    pon(fx, S.whoosh(.8), T('farmacia', 'noche') - .5, -16)


def main():
    v = sys.argv[1]; A = os.path.join(RAIZ, v, 'audio')
    T, inicio = tiempos(v)
    voz = S.carga(os.path.join(A, 'locucion-dialogo-v1.wav')); voz = voz / (np.abs(voz).max() + 1e-9) * .89
    DUR = {'redes': 37.3, 'sala': 119.8}[v]
    fx = np.zeros(int(DUR * SR), np.float32)
    {'redes': redes, 'sala': sala}[v](fx, T, inicio)
    mus = S.musica(DUR); k = int(1.2 * SR); mus[-k:] *= np.linspace(1, 0, k)
    k0 = int(inicio('gancho') * SR); mus[:k0] *= .55                                   # en el sketch, la música más bajita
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
