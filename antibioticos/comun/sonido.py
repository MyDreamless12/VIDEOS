"""Sonido del video «¿Antibiótico para la gripa?»: diálogo (Ania, doña Lupita, el señor Rodrigo) + música + efectos.

Uso: python3 antibioticos/comun/sonido.py redes|sala
Lee antibioticos/<versión>/audio/locucion-dialogo-v1.wav y tiempos-dialogo-v1.json (los mismos tiempos que usa la animación,
comun/anuncio.js) y escribe antibioticos/<versión>/audio/efectos-v1.wav y mezcla-v1.wav.
Reutiliza los efectos sintetizados y la música original de marimba de genericos/comun/sonido.py.
El estornudo («¡Achú!») viene en la voz del señor Rodrigo.
"""
import importlib.util, json, os, re, sys, unicodedata, wave
import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.dirname(AQUI)
_spec = importlib.util.spec_from_file_location('sonido_genericos', os.path.join(os.path.dirname(RAIZ), 'genericos', 'comun', 'sonido.py'))
S = importlib.util.module_from_spec(_spec); _spec.loader.exec_module(S)
SR, pon = S.SR, S.pon
DUR = {'redes': 64.6, 'sala': 154.6}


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
    # la sala: el estornudo, la caja del compadre y doña Lupita que aplaude
    a = T('rodrigo', 'vieja') - 1.05; pon(fx, S.whoosh(.35), a - .05, -16); pon(fx, S.golpe(90, .15), a, -14)
    pon(fx, S.pop(900), T('rodrigo', 'pastillas') - .3, -12); pon(fx, S.brillo(.8), T('rodrigo', 'pastillas') - .1, -15)
    for i in range(4): pon(fx, S.clic(), T('lupita', 'andale') + .1 + i * .18, -15)
    # gancho: ¡ALTO! y el tache
    g = inicio('gancho'); pon(fx, S.whoosh(.5), g - .35, -12)
    al = T('gancho', 'alto'); pon(fx, S.golpe(80, .25), al - .1, -8); pon(fx, S.silbato(.5), al - .1, -14)
    pon(fx, S.pop(800), T('gancho', 'gripa') - .5, -13)
    no = T('gancho', 'sirve'); pon(fx, S.golpe(70, .25), no - .1, -9); pon(fx, S.bip(330, .2), no - .1, -14)
    # el insecticida y el ratón que se ríe
    ins = T('pared' if larga else 'raton', 'insecticida'); pon(fx, S.pop(700), ins - .4, -13)
    for i in range(3): pon(fx, S.whoosh(.25, False), ins + .2 + i * .3, -20)
    co = T('pared' if larga else 'raton', 'cosquillas'); pon(fx, S.boing(.4, 420), co - .2, -13)
    for i in range(3): pon(fx, S.pop(1600 + 100 * i, .05), co + .2 + i * .14, -17)
    # superbacterias: los antibióticos caen, dos bacterias se mueren, la otra se hace fuerte y el antibiótico rebota
    r = inicio('resiste'); pon(fx, S.whoosh(.5), r - .3, -13)
    tA = T('resiste', 'sobreviven' if larga else 'necesidad')
    for i in range(3): pon(fx, S.pop(1100 - 150 * i, .06), tA + .3 + i * .05, -15)
    tB = T('resiste', 'resistirlo' if larga else 'resistirlos'); pon(fx, S.servo(.5, 300), tB - .1, -17); pon(fx, S.brillo(.8), tB, -15)
    tC = T('resiste', 'servir') - .6; pon(fx, S.boing(.5, 260), tC, -10); pon(fx, S.bip(330, .2), tC + .5, -14)
    # de vuelta en la sala: el caldito
    pon(fx, S.whoosh(.5), inicio('lupita2') - .35, -13); pon(fx, S.ding((84, 88)), T('lupita2', 'caldito') - .2, -14)
    # la farmacia: el sello de la receta y el médico
    f = inicio('farmacia'); pon(fx, S.whoosh(.5), f - .3, -13)
    rc = T('farmacia', 'receta'); pon(fx, S.pop(900), rc - .5, -13); pon(fx, S.sello(), rc, -10)
    pon(fx, S.ding((86, 91)), T('farmacia', 'medico') - .2, -12)
    c = inicio('cierre'); pon(fx, S.brillo(), c - .2, -11); pon(fx, S.ding((79, 84, 88, 91), .1), T('cierre', 'estamos') - .1, -10)


def redes(fx, T, inicio):
    comunes(fx, T, inicio, False)
    # virus contra bacteria: el antibiótico vuela y le pega a la bacteria
    v = inicio('virus'); pon(fx, S.whoosh(.5), v - .3, -13); pon(fx, S.pop(800), v + .1, -14)
    pon(fx, S.pop(1000), T('virus', 'antibioticos') - .5, -14); pon(fx, S.whoosh(.4, False), T('virus', 'antibioticos'), -16); pon(fx, S.golpe(90, .2), T('virus', 'matan') + .1, -9)
    pon(fx, S.whoosh(.5), inicio('raton') - .3, -13)
    # ¡eso sí!: descanso, líquidos y la caja que vuela de regreso al compadre
    cd = inicio('caldo'); pon(fx, S.whoosh(.5), cd - .3, -13); pon(fx, S.ding((84, 88, 91)), cd, -12)
    for w in ('descanso', 'liquido'): pon(fx, S.pop(900), T('caldo', w) - .3, -13)
    pon(fx, S.whoosh(.8, False), T('caldo', 'regresa') - .1, -12)
    m = inicio('medico'); pon(fx, S.whoosh(.5), m - .3, -13); pon(fx, S.pop(900), T('medico', 'medico') - .5, -13); pon(fx, S.boing(.4, 340), T('medico', 'sabe') - .1, -14)


def sala(fx, T, inicio):
    comunes(fx, T, inicio, True)
    for i in range(3): pon(fx, S.pop(800 + 120 * i, .08), T('gancho', 'mucha') - .4 + i * .1, -16)
    # dos microbios: la bacteria, el virus, la célula y los virus que se multiplican
    mi = inicio('microbios'); pon(fx, S.whoosh(.5), mi - .3, -13); pon(fx, S.pop(900), T('microbios', 'bacterias') - .3, -13); pon(fx, S.pop(1400, .06), T('microbios', 'virus') - .3, -14)
    me = T('microbios', 'meten'); pon(fx, S.whoosh(.4, False), me - .3, -16)
    for i in range(6): pon(fx, S.pop(1200 + 80 * i, .05), me + .4 + i * .15, -18)
    # la pared de la bacteria
    p = inicio('pared'); pon(fx, S.whoosh(.5), p - .3, -13); pon(fx, S.golpe(90, .2), T('pared', 'pared') + .1, -9); pon(fx, S.whoosh(.6, False), T('pared', 'virus') + .4, -15)
    pon(fx, S.whoosh(.5), T('pared', 'es') - .3, -13)
    # daños
    d = inicio('danos'); pon(fx, S.whoosh(.5), d - .3, -13); pon(fx, S.bip(440, .15), T('danos', 'gratis') - .3, -15)
    for i, w in enumerate(('rapido', 'diarrea', 'alergia', 'buenas')): pon(fx, S.pop(800 + 100 * i), T('danos', w) - .3, -13)
    # Fleming y el mundo
    fl = inicio('fleming'); pon(fx, S.whoosh(.5), fl - .3, -13); pon(fx, S.ding((84, 88)), T('fleming', '1945') - .3, -12); pon(fx, S.golpe(60, .4), T('fleming', 'millon') - .3, -11)
    # la ley: las cajas sin receta y el sello
    l = inicio('ley'); pon(fx, S.whoosh(.5), l - .3, -13)
    for i in range(10): pon(fx, S.pop(1000 + 40 * i, .05), T('ley', '2010') + i * .06, -19)
    pon(fx, S.bip(330, .2), T('ley', '4') - .1, -14); pon(fx, S.whoosh(.5), T('ley', 'cambio') - .3, -13); pon(fx, S.sello(), T('ley', 'sella') - .1, -9)
    # reglas, cuidados y señales de alarma
    for esc, ws in (('reglas', ('horas', 'terminar', 'nunca')), ('cuidate', ('descanso', 'liquido', 'medico', 'semana')), ('alarma', ('aire', 'fiebre', '10', 'empeoras'))):
        pon(fx, S.whoosh(.5), inicio(esc) - .3, -13)
        for i, w in enumerate(ws): pon(fx, S.pop(800 + 100 * i), T(esc, w) - .3, -13)
    # las pastillas del compadre se van de regreso
    pon(fx, S.boing(.45, 300), T('rodrigo2', 'pastillas') - .3, -13); pon(fx, S.whoosh(.8, False), T('regresa', 'regresa'), -12)


def main():
    v = sys.argv[1]; A = os.path.join(RAIZ, v, 'audio')
    T, inicio = tiempos(v)
    voz = S.carga(os.path.join(A, 'locucion-dialogo-v1.wav')); voz = voz / (np.abs(voz).max() + 1e-9) * .89
    fx = np.zeros(int(DUR[v] * SR), np.float32)
    {'redes': redes, 'sala': sala}[v](fx, T, inicio)
    mus = S.musica(DUR[v]); k = int(1.2 * SR); mus[-k:] *= np.linspace(1, 0, k)
    k0 = int(inicio('gancho') * SR); mus[:k0] *= .55                                   # en el sketch, la música más bajita
    fin2 = inicio('farmacia' if v == 'sala' else 'caldo')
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
