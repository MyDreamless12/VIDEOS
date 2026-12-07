"""Sonido del video «¿Un susto te puede dar diabetes?»: diálogo (Ania, doña Lupita, el señor Rodrigo) + música + efectos.

Uso: python3 diabetes/comun/sonido.py redes|sala
Lee diabetes/<versión>/audio/locucion-dialogo-v1.wav y tiempos-dialogo-v1.json (los mismos tiempos que usa la animación,
comun/anuncio.js) y escribe diabetes/<versión>/audio/efectos-v1.wav y mezcla-v1.wav.
Reutiliza los efectos sintetizados y la música original de marimba de genericos/comun/sonido.py. Los ladridos del gancho
son de la biblioteca gratuita de efectos de Fish Audio (comun/efectos/ladrido-1.mp3 y ladrido-2.mp3).
"""
import importlib.util, json, os, re, sys, unicodedata, wave
import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.dirname(AQUI)
_spec = importlib.util.spec_from_file_location('sonido_genericos', os.path.join(os.path.dirname(RAIZ), 'genericos', 'comun', 'sonido.py'))
S = importlib.util.module_from_spec(_spec); _spec.loader.exec_module(S)
SR, pon = S.SR, S.pon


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
    # gancho: el perro del vecino ladra desde el primer cuadro; el señor Rodrigo brinca del susto
    lad = [S.carga(os.path.join(AQUI, 'efectos', f'ladrido-{i}.mp3')) for i in (1, 2)]
    for i, b in enumerate([0.0, .45, T('lupita', 'perro') - .05, T('lupita', 'perro') + .35]): pon(fx, lad[i % 2], max(0, b), -4 if i < 2 else -9)
    r = inicio('rodrigo'); pon(fx, S.boing(.45, 380), r - .12, -10); pon(fx, S.pop(1100), r - .05, -12)
    g = inicio('gancho'); pon(fx, S.whoosh(.5), g - .35, -12); pon(fx, S.pop(800), T('gancho', 'diabetes') - .2, -13)
    no = T('gancho', 'no'); pon(fx, S.golpe(80, .25), no - .1, -8); pon(fx, S.bip(330, .2), no - .1, -14)
    # el susto: latidos, el azúcar que sube y la carrera
    su = inicio('susto'); pon(fx, S.whoosh(.5), su - .3, -13)
    for i in range(4): pon(fx, S.golpe(55, .22), su + .05 + i * .42, -8 - i)
    pon(fx, S.pop(1200), T('susto', 'adrenalina') - .2, -12); pon(fx, S.whoosh(.45), T('susto', 'correr') - .3, -15)
    # al médico: el resultado con el sello de «ALTA»
    d = inicio('descubre'); pon(fx, S.whoosh(.5), d - .3, -13)
    pon(fx, S.pop(900), T('descubre', 'medico') - .3, -12); pon(fx, S.servo(.6, 220), T('descubre', 'descubren'), -20); pon(fx, S.sello(), T('descubre', 'descubren') + .5, -8)
    # México: las personas y «no lo sabe»
    m = inicio('mexico'); pon(fx, S.whoosh(.5), m - .3, -13)
    for i in range(5 if larga else 3): pon(fx, S.pop(900 + 120 * i, .08), m + .3 + i * .1, -18)
    pon(fx, S.bip(520, .2), T('mexico', 'tres') - .1, -14); pon(fx, S.ding((84, 88)), T('mexico', 'sabe') - .4, -12)
    # la sucursal y el cierre
    # estudios de chequeo: palomitas y «para que todo esté bien»
    ch = inicio('chequeo'); pon(fx, S.whoosh(.5), ch - .3, -13); pon(fx, S.bip(440, .18), T('chequeo' if not larga else 'cierre', 'esperes') - .1, -15)
    cw = T('chequeo', 'chequeo')
    for i in range(3): pon(fx, S.pop(1000 + 150 * i), cw - .3 + i * .25, -13)
    pon(fx, S.ding((84, 88, 91)), T('chequeo', 'bien') - .4, -11)
    f = inicio('farmacia'); pon(fx, S.whoosh(.5), f - .3, -13)
    pon(fx, S.ding((84, 88)), T('farmacia', 'laboratorio') - .2, -12); pon(fx, S.pop(1000), T('farmacia', 'medico') - .2, -12)
    # toma de presión: el bombeo de la perilla y las dos tarjetas de precio
    p = inicio('presion'); pon(fx, S.whoosh(.5), p - .3, -13)
    for i in range(5): pon(fx, S.golpe(140, .12), p + .3 + i * .35, -20)
    pon(fx, S.servo(.6, 300), T('presion', 'presion') - .3, -19); pon(fx, S.ding((86, 91)), T('presion', '20') - .35, -11); pon(fx, S.ding((79, 84)), T('presion', 'nocturno') - .35, -11)
    c = inicio('cierre'); pon(fx, S.brillo(), c - .2, -11); pon(fx, S.ding((79, 84, 88, 91), .1), T('cierre', 'estamos') - .1, -10)


def redes(fx, T, inicio):
    comunes(fx, T, inicio, False)
    ds = T('gancho', 'destapar'); pon(fx, S.pop(600), T('gancho', 'no') + .3, -13); pon(fx, S.boing(.5, 300), ds, -11); pon(fx, S.brillo(1.0), ds + .1, -12)
    pon(fx, S.ding((86, 91)), T('gancho', 'tenias') - .2, -12)
    a = inicio('anos'); pon(fx, S.whoosh(.5), a - .3, -13)
    t0, t1 = T('anos', 'durante') - .2, T('anos', 'avisar')
    for i in range(10): pon(fx, S.pop(1200 + 60 * i, .05), t0 + i * (t1 - t0) / 10, -20)
    pon(fx, S.bip(520, .2), t1 - .3, -14)
    pon(fx, S.servo(.6, 260), T('susto', 'azucar') - .1, -17); pon(fx, S.clic(), T('susto', 'ratito') - .2, -16); pon(fx, S.silbato(.8), T('susto', 'correr') + .5, -20)
    pon(fx, S.ding((84, 91)), T('descubre', 'traian') - .3, -12)


def sala(fx, T, inicio):
    comunes(fx, T, inicio, True)
    pon(fx, S.boing(.4, 300), T('gancho', 'cree') - .4, -14); pon(fx, S.pop(900), T('gancho', 'cree') - .15, -14); pon(fx, S.ding((84, 88)), T('gancho', 'causa') - .3, -12)
    # la llave: el plato, el azúcar a la sangre, el páncreas, la insulina y la puerta de la célula
    l = inicio('llave'); pon(fx, S.whoosh(.5), l - .3, -13); pon(fx, S.pop(700), l + .1, -14)
    for i in range(12): pon(fx, S.pop(1500 + 50 * i, .04), T('llave', 'comes') + .1 + i * .08, -22)
    pon(fx, S.pop(600), T('llave', 'pancreas') - .3, -12); pon(fx, S.brillo(.8), T('llave', 'insulina') - .2, -14); pon(fx, S.servo(.8, 200), T('llave', 'llave'), -20)
    pon(fx, S.pop(900), T('llave', 'celulas') - .5, -13); pon(fx, S.clic(), T('llave', 'abre') - .05, -10); pon(fx, S.whoosh(.6, False), T('llave', 'entre') - .2, -16)
    pon(fx, S.ding((84, 88, 91)), T('llave', 'energia') - .2, -11)
    lt = T('tipo2', 'llave'); pon(fx, S.clic(), lt + .1, -12); pon(fx, S.clic(), lt + .3, -12); pon(fx, S.bip(220, .3), lt + .4, -12)
    a = T('tipo2', 'eso'); pon(fx, S.whoosh(.5), a - .3, -13)
    t0, t1 = T('tipo2', 'formando') - .2, T('tipo2', 'molestias')
    for i in range(10): pon(fx, S.pop(1200 + 60 * i, .05), t0 + i * (t1 - t0) / 10, -20)
    pon(fx, S.bip(520, .2), t1 - .3, -14)
    # el susto: cortisol, el azúcar sube y luego baja
    pon(fx, S.pop(1000), T('susto', 'cortisol') - .2, -12); pon(fx, S.servo(.6, 260), T('susto', 'saca') - .1, -17); pon(fx, S.silbato(.9), T('susto', 'baja') - .3, -19)
    pon(fx, S.bip(660, .15), T('descubre', 'note') - .1, -14); pon(fx, S.pop(800), T('descubre', 'susto') - .2, -14); pon(fx, S.pop(700), T('descubre', 'coraje') - .2, -14)
    pon(fx, S.ding((84, 91)), T('descubre', 'anos') - .3, -12); pon(fx, S.boing(.5, 260), T('descubre', 'causo') - .5, -14)
    # el estrés: trueno sordo y el riesgo que sube
    e = inicio('estres'); pon(fx, S.whoosh(.5), e - .3, -13); pon(fx, S.golpe(45, .9), e + .1, -8)
    pon(fx, S.pop(900), T('estres', 'tiempo') - .3, -14); pon(fx, S.pop(1000), T('estres', 'factores') - .2, -14); pon(fx, S.servo(.5, 300), T('estres', 'riesgo') - .3, -16)
    pon(fx, S.bip(520, .15), T('mexico', 'cinco') - .1, -14)
    # señales, revísate, semáforo y la buena noticia
    s = inicio('senales'); pon(fx, S.whoosh(.5), s - .3, -13)
    for i, w in enumerate(('sed', 'orinas', 'hambre', 'peso', 'borroso', 'heridas')): pon(fx, S.pop(800 + 90 * i), T('senales', w) - .25, -13)
    r = inicio('revisate'); pon(fx, S.whoosh(.5), r - .3, -13); pon(fx, S.brillo(.9), T('revisate', 'revisate') - .2, -12)
    pon(fx, S.ding((84, 88)), T('revisate', '20') - .2, -13); pon(fx, S.pop(1000), T('revisate', '3') - .3, -14)
    for w in ('familiares', 'sobrepeso', 'ejercicio'): pon(fx, S.pop(900), T('revisate', w) - .25, -13)
    sm = inicio('semaforo'); pon(fx, S.whoosh(.5), sm - .3, -13); pon(fx, S.burbujas(1.5), T('semaforo', 'glucosa') - .3, -20)
    for f0, w in ((1320, T('semaforo', 'menos')), (990, T('semaforo', '100', 2)), (660, T('semaforo', '126'))): pon(fx, S.bip(f0, .14), w - .3, -13)
    pon(fx, S.ding((84, 88)), T('semaforo', 'confirma') - .4, -13)
    b = inicio('buena'); pon(fx, S.whoosh(.5), b - .3, -13); pon(fx, S.pop(900), T('buena', 'alimentacion') - .3, -13); pon(fx, S.pop(1100), T('buena', 'actividad') - .3, -13)
    pon(fx, S.ding((79, 84, 88, 91), .08), T('buena', 'evitar') - .3, -11)
    # de vuelta en la sala: el pan dulce
    pon(fx, S.whoosh(.5), inicio('lupita2') - .35, -13); pon(fx, S.boing(.45, 340), T('rodrigo2', 'pan') - .3, -12); pon(fx, S.pop(700), inicio('pan') - .1, -13)


def main():
    v = sys.argv[1]; A = os.path.join(RAIZ, v, 'audio')
    T, inicio = tiempos(v)
    voz = S.carga(os.path.join(A, 'locucion-dialogo-v1.wav')); voz = voz / (np.abs(voz).max() + 1e-9) * .89
    DUR = {'redes': 56.7, 'sala': 187.0}[v]
    fx = np.zeros(int(DUR * SR), np.float32)
    {'redes': redes, 'sala': sala}[v](fx, T, inicio)
    mus = S.musica(DUR); k = int(1.2 * SR); mus[-k:] *= np.linspace(1, 0, k)
    k0 = int(inicio('gancho') * SR); mus[:k0] *= .55                                   # en el sketch, la música más bajita
    if v == 'sala': a, b = int((inicio('lupita2') - .3) * SR), int((inicio('chequeo') - .3) * SR); mus[a:b] *= .55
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
