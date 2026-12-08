"""Sonido del video «Las zanahorias y la vista»: diálogo (Ania, doña Lupita, el señor Rodrigo) + música + efectos.

Uso: python3 zanahorias/comun/sonido.py redes|sala
Lee zanahorias/<versión>/audio/locucion-dialogo-<v>.wav y tiempos-dialogo-<v>.json (v3 en la corta, v1 en la larga) (los mismos tiempos que usa la
animación, comun/anuncio.js) y escribe zanahorias/<versión>/audio/efectos-<v>.wav y mezcla-<v>.wav.
Reutiliza los efectos y la música original de marimba de genericos/comun/sonido.py. La sirena antiaérea, el motor de
los aviones y el crujido de las zanahorias se sintetizan aquí. En los últimos 30 s (el calendario) solo queda la música.
"""
import importlib.util, json, os, re, sys, unicodedata, wave
import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.dirname(AQUI)
_spec = importlib.util.spec_from_file_location('sonido_genericos', os.path.join(os.path.dirname(RAIZ), 'genericos', 'comun', 'sonido.py'))
S = importlib.util.module_from_spec(_spec); _spec.loader.exec_module(S)
SR, pon, T_ = S.SR, S.pon, S.T_
rng = np.random.default_rng(41)
DUR = {'redes': 88.4, 'sala': 155.1}
VER = {'redes': 'v3', 'sala': 'v1'}          # la corta v3 tiene el gancho nuevo («¡Tu abuelita cayó en un engaño de guerra!»)
PAGINAS = 3          # el calendario, desde el 8 de diciembre de 2026: 23 sucursales en 3 páginas de 10 s (igual que en anuncio.js)


def sirena(d=3.0, f0=420, f1=720, per=2.2):
    """Sirena antiaérea: sube y baja de tono despacio."""
    t = T_(d); f = f0 + (f1 - f0) * (.5 - .5 * np.cos(2 * np.pi * t / per))
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) + .3 * np.sin(4 * np.pi * np.cumsum(f) / SR)
    return s * np.minimum(1, t / .3) * np.minimum(1, (d - t) / .8) * .35


def motor(d=3.0, f=70):
    """Zumbido de avión de hélice que pasa (sube y baja de volumen)."""
    t = T_(d); n = rng.standard_normal(len(t)); n = np.convolve(n, np.ones(40) / 40, 'same')
    s = (np.sin(2 * np.pi * f * t) * .6 + np.sin(2 * np.pi * f * 2.02 * t) * .3 + n * 1.5) * (.6 + .4 * np.sin(2 * np.pi * 18 * t))
    return s * np.sin(np.pi * t / d) ** 1.5 * .35


def crujido(n=3, sep=.16):
    """Mordidas de zanahoria: ruido seco y brillante."""
    out = np.zeros(int((n * sep + .2) * SR))
    for k in range(n):
        d = .09; t = T_(d); r = rng.standard_normal(len(t)); r = r - np.convolve(r, np.ones(6) / 6, 'same')
        s = r * np.exp(-t * 45) * (.6 + .4 * (rng.random(len(t)) > .7))
        i = int((k * sep + rng.uniform(0, .03)) * SR); out[i:i + len(s)] += s * .7
    return out


def explosion(d=1.0):
    t = T_(d); n = rng.standard_normal(len(t)); n = np.convolve(n, np.ones(25) / 25, 'same')
    return (n * 3 * np.exp(-t * 4) + S.golpe(45, d)[:len(t)] * .8) * .7


def tiempos(v):
    D = json.load(open(os.path.join(RAIZ, v, 'audio', f'tiempos-dialogo-{VER[v]}.json')))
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


def comunes(fx, T, inicio, larga, dur):
    # gancho: sirena y avión desde el primer cuadro; sello de «¿MENTIRA?»
    pon(fx, sirena(4.5), 0.0, -12); pon(fx, motor(4.0), .4, -16)
    pon(fx, S.sello(), T('gancho', 'mentira' if larga else 'engano'), -8); pon(fx, S.ding((84, 88)), T('gancho' if larga else 'abuelita', '80') - .2, -14)
    if not larga: pon(fx, S.sello(), 0.0, -7); pon(fx, S.sello(), T('abuelita', 'secreto') - .1, -8); pon(fx, S.whoosh(.5), inicio('abuelita') - .3, -14)
    # la sala: el plato de zanahorias; después, las mordidas y el «×10»
    pon(fx, S.whoosh(.5), inicio('lupita') - .3, -14); pon(fx, S.pop(800), T('lupita', 'zanahorias') - .1, -14)
    r = inicio('rodrigo'); pon(fx, S.whoosh(.5), r - .3, -14); pon(fx, crujido(4), r - .9, -10); pon(fx, S.boing(.45, 380), T('rodrigo', '10') - .2, -13)
    pon(fx, S.bip(330, .2), T('rodrigo', 'letras') - .2, -15)
    # la guerra: sirena lejana, aviones, el derribo
    g = inicio('guerra'); pon(fx, S.whoosh(.5), g - .3, -13); pon(fx, sirena(5.0, 380, 640), g, -20)
    for i in range(3): pon(fx, motor(3.5, 60 + 8 * i), g + .2 + i * .6, -18)
    cae = T('guerra', 'derribarlos' if larga else 'derribaban'); pon(fx, S.silbato(1.0), cae - .2, -16); pon(fx, explosion(1.2), cae + .1, -8)
    # la mentira: el periódico y la zanahoria que brilla
    m = inicio('mentira'); pon(fx, S.whoosh(.5), m - .3, -13); pon(fx, S.pop(700), T('mentira', 'periodicos' if larga else 'dijeron') - .3, -12)
    pon(fx, S.brillo(1.0), T('mentira', 'zanahorias') - .3, -11)
    # la verdad: vitamina A, el ojo, la poca luz
    v = inicio('verdad'); pon(fx, S.whoosh(.5), v - .3, -13); pon(fx, S.pop(900), T('verdad', 'vitamina') - .2, -12)
    pon(fx, S.whoosh(.8, False), T('verdad', 'luz') - .5, -16); pon(fx, S.ding((79, 86)), T('verdad', 'luz') - .2, -15)
    # no se arregla con zanahorias: el tache y la cartilla
    a = inicio('arregla'); pon(fx, S.whoosh(.5), a - .3, -13); pon(fx, S.golpe(80, .25), a + .5, -9); pon(fx, S.bip(330, .2), a + .5, -14); pon(fx, S.pop(1000), a + .7, -13)
    # campaña visual y cierre
    c = inicio('campana'); pon(fx, S.whoosh(.5), c - .3, -13); pon(fx, S.ding((84, 88, 91)), T('campana', 'campana') - .3, -11)
    pon(fx, S.pop(900), T('campana', 'revisa', 1 if larga else 2) - .3, -12)
    ci = inicio('cierre'); pon(fx, S.brillo(), ci - .2, -11); pon(fx, S.ding((79, 84, 88, 91), .1), T('cierre', 'estamos') - .1, -10)
    # el calendario: un «whoosh» suave en cada página
    cal0 = dur - 30.4
    for i in range(PAGINAS): pon(fx, S.whoosh(.5), cal0 + i * 30 / PAGINAS - .1, -17)


def redes(fx, T, inicio, dur):
    comunes(fx, T, inicio, False, dur)
    sec = T('guerra', 'secreto')
    for i in range(10): pon(fx, S.bip(1250, .07), sec + .1 + i * .5, -21)
    pon(fx, S.sello(), T('guerra', 'radar') + .4, -9)
    sv = T('verdad', 'supervista'); pon(fx, S.golpe(80, .25), sv + .2, -9); pon(fx, S.bip(330, .2), sv + .2, -14)


def sala(fx, T, inicio, dur):
    comunes(fx, T, inicio, True, dur)
    pon(fx, S.golpe(60, .5), T('guerra', '1940') - .2, -10); pon(fx, S.pop(800), T('guerra', 'londres') - .2, -14)
    cu = inicio('cunningham'); pon(fx, S.whoosh(.5), cu - .3, -13); pon(fx, S.pop(900), T('cunningham', 'john') - .2, -13)
    pon(fx, S.brillo(.8), T('cunningham', 'ojos') - .3, -12); pon(fx, S.boing(.45, 420), T('cunningham', 'como') - .1, -12)
    r = inicio('radar'); pon(fx, S.whoosh(.5), r - .3, -13)
    for i in range(10): pon(fx, S.bip(1250, .07), T('radar', 'radar') + i * .5, -21)
    pon(fx, S.sello(), T('radar', 'militar') - .2, -8)
    rc = inicio('racion'); pon(fx, S.whoosh(.5), rc - .3, -13); pon(fx, S.bip(330, .2), T('racion', 'faltaba') - .2, -15)
    for i in range(8): pon(fx, S.pop(1200 + 60 * i, .05), T('racion', 'sobraba') - .3 + i * .06, -20)
    for w in ('recetas', 'carteles'): pon(fx, S.pop(900), T('racion', w) - .3, -13)
    pon(fx, S.ding((84, 88, 91)), T('racion', 'doctor') - .3, -12)
    pon(fx, S.pop(900), T('verdad', 'betacaroteno') - .2, -13); pon(fx, S.bip(330, .25), T('verdad', 'ceguera') - .2, -15)
    p = inicio('pero'); pon(fx, S.whoosh(.5), p - .3, -13); sv = T('pero', 'supervista'); pon(fx, S.golpe(80, .25), sv + .2, -9); pon(fx, S.bip(330, .2), sv + .2, -14)
    pon(fx, crujido(5), T('pero', 'demasiadas') - .5, -13); pon(fx, S.boing(.5, 300), T('pero', 'anaranjada') - .4, -12); pon(fx, S.ding((84, 88)), T('pero', 'peligroso') - .3, -14)
    s = inicio('senales'); pon(fx, S.whoosh(.5), s - .3, -13)
    for i, w in enumerate(('borroso', 'celular', 'duelen', 'noche')): pon(fx, S.pop(800 + 120 * i), T('senales', w) - .25, -13)
    pon(fx, S.pop(1000), T('campana', '10') - .3, -14)


def main():
    v = sys.argv[1]; A = os.path.join(RAIZ, v, 'audio'); dur = DUR[v]
    T, inicio = tiempos(v)
    voz = S.carga(os.path.join(A, f'locucion-dialogo-{VER[v]}.wav')); voz = voz / (np.abs(voz).max() + 1e-9) * .89
    fx = np.zeros(int(dur * SR), np.float32)
    {'redes': redes, 'sala': sala}[v](fx, T, inicio, dur)
    mus = S.musica(dur); k = int(2.5 * SR); mus[-k:] *= np.linspace(1, 0, k)
    for a, b in ((inicio('lupita') - .3, inicio('guerra' if v == 'sala' else 'abuelita') - .3), (inicio('rodrigo') - .3, inicio('arregla') - .3)):
        mus[int(a * SR):int(b * SR)] *= .55                                                     # en la sala, la música más bajita
    k0 = int(4.5 * SR); mus[:k0] *= np.linspace(.35, 1, k0)                                    # entra debajo de la sirena
    vz = np.pad(voz, (0, max(0, len(fx) - len(voz))))[:len(fx)]
    env = np.sqrt(np.convolve(vz ** 2, np.ones(int(.12 * SR)) / int(.12 * SR), 'same')); env = env / (env.max() + 1e-9)
    duck = 10 ** (-10 * np.clip(env * 4, 0, 1) / 20); k = int(.15 * SR); duck = np.convolve(duck, np.ones(k) / k, 'same')
    mez = vz + fx + mus * duck * .4
    mez = mez / max(1.0, np.abs(mez).max() / .95)
    for nombre, x in ((f'efectos-{VER[v]}.wav', fx + mus * .4), (f'mezcla-{VER[v]}.wav', mez)):
        with wave.open(os.path.join(A, nombre), 'wb') as w:
            w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes())
    print('listo', v, round(len(mez) / SR, 2), 's')


if __name__ == '__main__':
    main()
