"""Sonido del video «¡Se me bajó la presión!»: diálogo (Ania, doña Lupita, el señor Rodrigo) + música + efectos.

Uso: python3 presion/comun/sonido.py redes|sala
Lee presion/<versión>/audio/locucion-dialogo-v1.wav y tiempos-dialogo-v1.json (los mismos tiempos que usa la animación,
comun/anuncio.js) y escribe presion/<versión>/audio/efectos-v1.wav y mezcla-v1.wav.
Reutiliza los efectos sintetizados y la música original de marimba de genericos/comun/sonido.py.
"""
import importlib.util, json, os, re, sys, unicodedata, wave
import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.dirname(AQUI)
_spec = importlib.util.spec_from_file_location('sonido_genericos', os.path.join(os.path.dirname(RAIZ), 'genericos', 'comun', 'sonido.py'))
S = importlib.util.module_from_spec(_spec); _spec.loader.exec_module(S)
SR, pon = S.SR, S.pon
DUR = {'redes': 50.8, 'sala': 139.0}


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
    # la sala: el señor Rodrigo mareado (el cuarto da vueltas) y doña Lupita con la charola
    pon(fx, S.boing(.7, 220), .05, -14)
    for i in range(3): pon(fx, S.silbato(.7), .4 + i * 1.3, -24)
    pon(fx, S.pop(900), T('lupita', 'refresco') - .4, -12); pon(fx, S.clic(), T('lupita', 'refresco') - .1, -16)
    # gancho: ¡ALTO! y el monitor con «¿?»
    g = inicio('gancho'); pon(fx, S.whoosh(.5), g - .35, -12)
    a = T('gancho', 'alto'); pon(fx, S.golpe(80, .25), a - .1, -8); pon(fx, S.silbato(.5), a - .1, -14)
    b = T('gancho', 'baja'); pon(fx, S.pop(800), b - .6, -13); pon(fx, S.bip(440, .15), b - .4, -16); pon(fx, S.boing(.4, 300), b - .2, -14)
    # el mareo puede ser muchas cosas
    m = inicio('mareo'); pon(fx, S.whoosh(.5), m - .3, -13)
    for i, w in enumerate(['baja', 'alta', 'azucar', 'agua'] + (['oido'] if larga else [])): pon(fx, S.pop(800 + 100 * i), T('mareo', w) - .25, -13)
    # la sal y el refresco: tache
    s = inicio('sal'); pon(fx, S.whoosh(.5), s - .3, -13); pon(fx, S.pop(700), T('sal', 'sal') - .3, -13); pon(fx, S.pop(900), T('sal', 'refresco') - .3, -13)
    al = T('sal', 'alta'); pon(fx, S.golpe(70, .25), al - .5, -9); pon(fx, S.bip(330, .2), al - .5, -14)
    pon(fx, S.pop(1000), al - .2, -14); pon(fx, S.pop(1100), T('sal', 'diabetes') - .2, -14)
    # casi nunca avisa: la campana que no suena y «no lo saben»
    si = inicio('silencio'); pon(fx, S.whoosh(.5), si - .3, -13); pon(fx, S.clic(), T('silencio', 'avisa') - .2, -14)
    pon(fx, S.pop(900), T('silencio', 'mexico') - .3, -14); pon(fx, S.ding((84, 88)), T('silencio', 'mitad') - .3, -12)
    # de vuelta en la sala: el monitor sube hasta 150/95 y se acaba la sal
    l2 = inicio('lupita2'); pon(fx, S.whoosh(.5), l2 - .35, -13); pon(fx, S.servo(.8, 260), l2, -17)
    n = T('lupita2', '150'); pon(fx, S.bip(880, .25), n - .1, -11); pon(fx, S.golpe(60, .3), n - .05, -9); pon(fx, S.boing(.45, 380), n, -12)
    pon(fx, S.sello(), T('lupita2', 'acabo') - .3, -10)
    # la sucursal: la toma de presión de día y de noche
    f = inicio('farmacia'); pon(fx, S.whoosh(.5), f - .3, -13)
    pon(fx, S.ding((86, 91)), T('farmacia', '20') - .35, -11); pon(fx, S.ding((79, 84)), T('farmacia', 'nocturno') - .35, -11)
    c = inicio('cierre'); pon(fx, S.brillo(), c - .2, -11); pon(fx, S.ding((79, 84, 88, 91), .1), T('cierre', 'estamos') - .1, -10)


def redes(fx, T, inicio):
    comunes(fx, T, inicio, False)
    # no adivines: el monitor parpadea y ¡MÍDELA!
    md = inicio('mide'); pon(fx, S.whoosh(.5), md - .3, -13)
    for i in range(4): pon(fx, S.bip(600 + 140 * i, .08), md + .3 + i * .35, -20)
    pon(fx, S.golpe(90, .2), T('mide', 'midela') - .1, -10); pon(fx, S.brillo(.8), T('mide', 'midela'), -12)


def sala(fx, T, inicio):
    comunes(fx, T, inicio, True)
    pon(fx, S.pop(1000), T('gancho', 'sabe') - .5, -14)
    # qué es la presión: la sangre que empuja y los latidos
    q = inicio('que'); pon(fx, S.whoosh(.5), q - .3, -13); pon(fx, S.burbujas(1.6), q + .2, -20)
    pon(fx, S.pop(900), T('que', 'fuerza') - .2, -14); pon(fx, S.pop(800), T('que', 'dos') - .3, -13)
    lt = T('que', 'late')
    for i in range(3): pon(fx, S.golpe(55, .2), lt - .2 + i * .45, -10 - i)
    pon(fx, S.pop(700), T('que', 'descansa') - .3, -15)
    # las cifras: tres luces
    c = inicio('cifras'); pon(fx, S.whoosh(.5), c - .3, -13)
    for f0, w in ((1320, T('cifras', '120')), (660, T('cifras', '140')), (990, T('cifras', 'menos', 2))): pon(fx, S.bip(f0, .14), w - .4, -13)
    pon(fx, S.pop(1000), T('mareo', 'pararte') - .3, -15)
    # qué hacer si te mareas y las señales de alarma
    h = inicio('hacer'); pon(fx, S.whoosh(.5), h - .3, -13)
    for i, w in enumerate(('sientate', 'piernas', 'agua', 'mide')): pon(fx, S.pop(800 + 100 * i), T('hacer', w) - .3, -13)
    al = inicio('alarma'); pon(fx, S.whoosh(.5), al - .3, -13)
    for i, w in enumerate(('pecho', 'aire', 'desmayas', 'cara', 'brazo', 'hablas')): pon(fx, S.bip(520, .1), T('alarma', w) - .25, -16)
    n = T('alarma', '911'); pon(fx, S.golpe(70, .25), n - .3, -9); pon(fx, S.ding((84, 88, 91)), n - .2, -11)
    # 3 de cada 10 y los órganos
    pon(fx, S.bip(520, .15), T('silencio', '3') - .1, -14)
    for i, w in enumerate(('corazon', 'cerebro', 'rinones', 'vista')): pon(fx, S.pop(900 + 100 * i), T('silencio', w) - .3, -13)
    # para medirla bien
    me = inicio('medir'); pon(fx, S.whoosh(.5), me - .3, -13)
    for w in ('cafe', 'fumes'): pon(fx, S.bip(330, .12), T('medir', w) - .25, -15)
    for i, w in enumerate(('espalda', 'pies', 'brazo', 'hables')): pon(fx, S.pop(1000 + 100 * i), T('medir', w) - .25, -13)
    # los tacos de canasta y el médico
    pon(fx, S.boing(.45, 300), T('rodrigo2', 'tacos') - .5, -12)
    mi = inicio('medico'); pon(fx, S.whoosh(.5), mi - .3, -13); pon(fx, S.pop(900), T('medico', 'medico') - .4, -13)
    pon(fx, S.pop(1000), T('farmacia', 'medico') - .2, -13)


def main():
    v = sys.argv[1]; A = os.path.join(RAIZ, v, 'audio')
    T, inicio = tiempos(v)
    voz = S.carga(os.path.join(A, 'locucion-dialogo-v1.wav')); voz = voz / (np.abs(voz).max() + 1e-9) * .89
    fx = np.zeros(int(DUR[v] * SR), np.float32)
    {'redes': redes, 'sala': sala}[v](fx, T, inicio)
    mus = S.musica(DUR[v]); k = int(1.2 * SR); mus[-k:] *= np.linspace(1, 0, k)
    k0 = int(inicio('gancho') * SR); mus[:k0] *= .55                                   # en el sketch, la música más bajita
    fin2 = inicio('medico' if v == 'sala' else 'farmacia')
    a, b = int((inicio('lupita2') - .3) * SR), int((fin2 - .3) * SR); mus[a:b] *= .55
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
