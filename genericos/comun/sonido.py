"""Sonido del anuncio «¿Genérico o de patente?»: voz de DULA PRO + música original + efectos sincronizados.

Uso: python3 genericos/comun/sonido.py redes|sala
Lee genericos/<versión>/audio/locucion-dulapro-v1.mp3 y tiempos-dulapro-v1.json (los mismos tiempos que usa la animación,
comun/anuncio.js) y escribe genericos/<versión>/audio/efectos-v1.wav y mezcla-v1.wav.
Todo se sintetiza aquí: la música es una melodía original de marimba (no es una canción conocida) que baja sola cuando
habla Ania; los efectos (monedas, candado, brazos de robot, escáner, sellos, etc.) también son sintéticos.
"""
import json, os, re, subprocess, sys, unicodedata, wave
import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.dirname(AQUI); SR = 44100
rng = np.random.default_rng(23)


def carga(ruta):
    cmd = ['ffmpeg', '-v', 'error', '-i', ruta, '-ac', '1', '-ar', str(SR), '-f', 's16le', '-']
    return np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.int16).astype(np.float32) / 32768


def pon(pista, clip, t, db=0.0, ent=0.0, sal=0.0):
    clip = clip.astype(np.float32) * 10 ** (db / 20); n = len(clip)
    if ent: k = min(n, int(ent * SR)); clip[:k] *= np.linspace(0, 1, k)
    if sal: k = min(n, int(sal * SR)); clip[-k:] *= np.linspace(1, 0, k)
    i = int(t * SR)
    if i < 0: clip = clip[-i:]; i = 0
    j = min(len(pista), i + len(clip))
    if j > i: pista[i:j] += clip[:j - i]


T_ = lambda d: np.arange(int(d * SR)) / SR
midi = lambda m: 440 * 2 ** ((m - 69) / 12)
seno = lambda fr: np.sin(2 * np.pi * np.cumsum(fr) / SR)


# ---------- efectos ----------
def golpe(f0=90, d=.3): t = T_(d); return seno(f0 * (1 - .55 * t / d)) * np.exp(-t * 14)
def boing(d=.45, f=300): t = T_(d); return seno(f + 160 * np.sin(2 * np.pi * 12 * t) * np.exp(-5 * t) + 120 * t) * np.exp(-6 * t) * .7
def pop(f=900, d=.12): t = T_(d); return seno(f * (1 + 1.2 * t / d)) * np.exp(-t * 30) * .8
def whoosh(d=.5, sube=True):
    t = T_(d); n = rng.standard_normal(len(t)); k = 6 + 30 * (t / d if sube else 1 - t / d)
    out = np.zeros_like(n); a = 0.0
    for i in range(len(n)): a += (n[i] - a) / k[i]; out[i] = a
    return out * np.sin(np.pi * t / d) ** 1.5 * 2.2
def moneda(f=2600):
    t = T_(.5); return (np.sin(2 * np.pi * f * t) + .6 * np.sin(2 * np.pi * f * 1.5 * t) + .3 * np.sin(2 * np.pi * f * 2.76 * t)) * np.exp(-t * 9) * .25
def clic(): t = T_(.08); n = rng.standard_normal(len(t)); return (n * .5 + np.sin(2 * np.pi * 1800 * t)) * np.exp(-t * 80) * .6
def servo(d=.5, f=180):
    t = T_(d); fr = f + 60 * np.sin(2 * np.pi * 1.2 * t / d); s = np.sign(seno(fr)) * .3 + seno(fr * 2) * .2
    return s * np.minimum(1, t / .03) * np.minimum(1, (d - t) / .05) * .35
def bip(f=1320, d=.09): t = T_(d); return np.sin(2 * np.pi * f * t) * np.minimum(1, (d - t) / .01) * .35
def ding(notas=(84, 91), sep=.08):
    out = np.zeros(int((1.2 + sep * len(notas)) * SR))
    for k, m in enumerate(notas):
        t = T_(1.2); f = midi(m); s = (np.sin(2 * np.pi * f * t) + .35 * np.sin(2 * np.pi * 2.76 * f * t) * np.exp(-t * 6)) * np.exp(-t * 4) * .35
        i = int(k * sep * SR); out[i:i + len(s)] += s
    return out
def sello(): g = golpe(70, .3) * 1.2; p = pop(500, .08) * .4; g[:len(p)] += p; return g
def silbato(d=.9): t = T_(d); return seno(1400 - 1000 * t / d) * np.minimum(1, t / .02) * np.exp(-t * 1.5) * .3
def burbujas(d=2.0):
    out = np.zeros(int(d * SR))
    for _ in range(int(d * 9)):
        t = T_(.06); f = rng.uniform(500, 1100); s = np.sin(2 * np.pi * np.cumsum(f * (1 + 2 * t / .06)) / SR) * np.exp(-t * 50) * .25
        i = int(rng.uniform(0, d - .07) * SR); out[i:i + len(s)] += s
    return out
def brillo(d=1.0):
    out = np.zeros(int(d * SR))
    for k in range(7):
        f = midi(96 + [0, 4, 7, 12, 7, 12, 16][k]); t = T_(.35); s = np.sin(2 * np.pi * f * t) * np.exp(-t * 12) * .25
        i = int(k * .07 * SR); out[i:i + len(s)] += s
    return out


# ---------- música original: marimba alegre (do mayor, 112 por minuto) ----------
ACORDES = [(48, 52, 55), (43, 47, 50), (45, 48, 52), (41, 45, 48)]          # Do, Sol, La menor, Fa
MELODIA = [72, None, 76, 79, 77, 76, None, 72, 74, None, 71, 74, 76, 74, 72, None,
           69, None, 72, 76, 74, 72, None, 69, 72, 74, 77, None, 76, 74, 72, None]
def marimba(f, d=.5, v=.3):
    t = T_(d); s = np.sin(2 * np.pi * f * t) + .25 * np.sin(2 * np.pi * 4 * f * t) * np.exp(-t * 30)
    return s * np.exp(-t * 7) * np.minimum(1, t / .003) * v
def musica(dur, bpm=112):
    paso = 60 / bpm / 2; out = np.zeros(int(dur * SR) + SR * 2); k = 0; t = 0.0
    while t < dur:
        m = MELODIA[k % len(MELODIA)]
        if m is not None: pon(out, marimba(midi(m), .45, .22), t)
        ac = ACORDES[(k // 8) % 4]
        if k % 4 == 0: pon(out, marimba(midi(ac[0] - 12), .8, .3), t)
        if k % 2 == 1: [pon(out, marimba(midi(n + 12), .25, .07), t) for n in ac]
        if k % 4 == 2: n = rng.standard_normal(int(.05 * SR)); pon(out, n * np.exp(-np.arange(len(n)) / SR * 70) * .05, t)
        t += paso; k += 1
    return out[:int(dur * SR)]


# ---------- tiempos (mismo criterio que T() del motor) ----------
def tiempos(v):
    D = json.load(open(os.path.join(RAIZ, v, 'audio', 'tiempos-dulapro-v1.json')))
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
    """Efectos de las escenas que comparten las dos versiones."""
    cuesta, menos, donde, truco, notruco, sust = T('gancho', 'cuesta'), T('gancho', 'menos'), T('gancho', 'donde'), T('gancho', 'truco'), T('dentro', 'truco'), T('dentro', 'sustancia')
    xray = T('dentro', 'dentro') if larga else T('dentro', 'llevan')
    pon(fx, whoosh(.3), -.05, -14); pon(fx, golpe(160, .2), .34, -10); pon(fx, boing(.35, 420), .36, -18); pon(fx, golpe(140, .2), .6, -10); pon(fx, boing(.35, 360), .62, -18)
    pon(fx, golpe(60, .35), cuesta + .05, -7); pon(fx, moneda(2400), cuesta - .1, -12); pon(fx, moneda(3000), menos, -14)
    for i in range(3): pon(fx, pop(900 + 150 * i), donde - .1 + i * .12, -12)
    pon(fx, whoosh(.4), truco - .3, -16); pon(fx, sello(), notruco - .1, -6)
    pon(fx, whoosh(.7), xray - .25, -14); pon(fx, brillo(), sust - .15, -12); pon(fx, pop(1200), sust + .35, -12)
    fuera, color, forma, sabor = T('fuera', 'fuera'), T('fuera', 'color'), T('fuera', 'forma'), T('fuera', 'sabor')
    pon(fx, brillo(), fuera - .3, -14); pon(fx, pop(1000), color - .1, -11); pon(fx, boing(.4, 380), forma - .15, -14); pon(fx, pop(1300), sabor - .1, -11)
    if larga: pon(fx, pop(1150), T('fuera', 'tamano') - .1, -11)
    mm, ap = T('apellido', 'misma'), T('apellido', 'apellido')
    pon(fx, brillo(), mm - .2, -13); pon(fx, silbato(), ap - .1, -12); pon(fx, ding((88, 95)), ap + .35, -12)
    enc = T('farmacia', 'encuentras')
    for i in range(15): pon(fx, pop(700 + 40 * i, .08), enc - .3 + i * .07, -20)
    pon(fx, ding((84, 88, 91)), T('farmacia', 'generico') - .1, -12)
    pon(fx, brillo(), inicio('cierre') - .05, -11); pon(fx, pop(900), T('cierre', 'consulta') - .15, -12); pon(fx, ding((79, 84, 88, 91), .1), T('cierre', 'estamos') - .1, -10)


def redes(fx, T, inicio):
    comunes(fx, T, inicio, False)
    inv, mient, pat, nadie, vence, otros, lab = T('patente', 'investigacion'), T('patente', 'mientras'), T('patente', 'patente'), T('patente', 'nadie'), T('vence', 'vence'), T('vence', 'otros'), T('vence', 'laboratorios')
    pr, comparan = inicio('pruebas'), T('pruebas', 'comparan')
    for t0 in (inicio('patente') - .2, mient - .15, pr - .15, inicio('fuera') - .2, inicio('apellido') - .2, inicio('farmacia') - .15, inicio('cierre') - .15): pon(fx, whoosh(.4), t0 - .1, -15)
    for i in range(10): pon(fx, moneda(2300 + 150 * (i % 4)), inv - .5 + i * .09, -17)
    pon(fx, clic(), pat - .05, -8); pon(fx, servo(.6), nadie - .3, -14); pon(fx, golpe(200, .15), nadie + .25, -8); pon(fx, bip(440, .2), nadie + .3, -14)
    pon(fx, sello(), vence - .05, -7); pon(fx, clic(), vence + .15, -8); pon(fx, golpe(100, .25), vence + .9, -12)
    pon(fx, servo(.8, 200), otros - .2, -14); pon(fx, clic(), lab, -12); pon(fx, servo(.6, 160), lab + .5, -15)
    for i in range(6): pon(fx, pop(1000, .06), lab + .7 + i * .38, -19)
    pon(fx, servo(1.1, 120), pr + .2, -18)
    for i in range(6): pon(fx, bip(1320 if i % 2 else 1100), pr + 1.2 + i * .18, -19)
    pon(fx, ding((84, 91)), comparan + .15, -10)


def sala(fx, T, inicio):
    comunes(fx, T, inicio, True)
    nombres = ['rodrigo', 'porque', 'patente', 'pruebas', 'sangre', 'registro', 'fuera', 'alergia', 'apellido', 'animo', 'consejo', 'farmacia', 'cierre']
    for n in nombres: pon(fx, whoosh(.4), inicio(n) - .3, -15)
    pon(fx, whoosh(.4), inicio('dentro') - .3, -15)
    lleva, acaso, preg = T('rodrigo', 'lleva'), T('rodrigo', 'acaso'), T('rodrigo', 'pregunta')
    pon(fx, pop(800), preg, -12); pon(fx, whoosh(.6), lleva, -14); pon(fx, golpe(140, .2), lleva + .7, -12); pon(fx, boing(.5, 330), acaso - .2, -14)
    pon(fx, pop(700), T('porque', 'tanto') - .2, -12)
    for w in ('investigacion', 'pacientes', 'publicidad'):
        t0 = T('porque', w)
        for i in range(6): pon(fx, moneda(2300 + 150 * (i % 4)), t0 - .55 + i * .09, -18)
        pon(fx, pop(900), t0, -12)
    pat, anos, nadie, vence, otros, lab, sinv, cm = T('patente', 'patente'), T('patente', '20'), T('patente', 'nadie'), T('vence', 'vence'), T('vence', 'otros'), T('vence', 'laboratorios'), T('vence', 'sin'), T('vence', 'cuesta')
    pon(fx, clic(), pat - .05, -8)
    for i in range(8): pon(fx, pop(1400 + 60 * i, .04), pat + .2 + i * (anos - pat) / 8, -22)
    pon(fx, ding((86,)), anos + .1, -12)
    pon(fx, servo(.6), nadie - .3, -14); pon(fx, golpe(200, .15), nadie + .25, -8); pon(fx, bip(440, .2), nadie + .3, -14)
    pon(fx, sello(), vence - .05, -7); pon(fx, clic(), vence + .15, -8); pon(fx, golpe(100, .25), vence + .9, -12)
    pon(fx, servo(.8, 200), otros - .2, -14); pon(fx, clic(), lab, -12); pon(fx, servo(.6, 160), lab + .5, -15)
    for i in range(9): pon(fx, pop(1000, .06), lab + .7 + i * .38, -19)
    pon(fx, pop(600), sinv - .1, -12); pon(fx, ding((84, 88)), cm - .15, -11)
    ojo, dem, cuerpo, comparan, orig = T('pruebas', 'ojo'), T('pruebas', 'demostrar'), T('pruebas', 'cuerpo'), T('pruebas', 'comparan'), T('pruebas', 'original')
    pon(fx, boing(.4, 300), ojo - .15, -13)
    for i in range(5): pon(fx, bip(900, .12), ojo + i * .25, -22)
    pon(fx, servo(1.1, 120), dem - .2, -18); pon(fx, pop(800), cuerpo - .35, -12)
    for i in range(3): pon(fx, ding((88,)), cuerpo + .1 + i * .3, -16)
    for i in range(6): pon(fx, bip(1320 if i % 2 else 1100), dem + 1.0 + i * .2, -20)
    pon(fx, ding((84, 91)), orig, -10)
    cuanto, tiempo, igual = T('sangre', 'cuanto'), T('sangre', 'tiempo'), T('sangre', 'igual')
    pon(fx, burbujas(3.0), cuanto - .1, -14)
    for i in range(10): pon(fx, bip(2200, .02), tiempo - .3 + i * .25, -20)
    pon(fx, ding((84, 88)), igual - .25, -11)
    pon(fx, sello(), T('registro', 'registro') + .1, -6); pon(fx, ding((88,)), T('registro', 'cofepris') + .1, -14)
    pon(fx, whoosh(.8), T('alergia', 'alergico') - .2, -18); pon(fx, pop(900), T('alergia', 'preguntanos') - .2, -11)
    pon(fx, boing(.5, 420), inicio('animo'), -12); pon(fx, brillo(), T('animo', 'animo') - .2, -11)
    pon(fx, whoosh(.5), T('consejo', 'cambies') - .15, -14); pon(fx, pop(500), T('consejo', 'suspendas'), -14)
    pon(fx, pop(900), T('consejo', 'preguntale') - .15, -12); pon(fx, pop(1100), T('consejo', 'generico') - .15, -12)
    pon(fx, ding((86, 90)), T('farmacia', 'cualquier') - .15, -12); pon(fx, pop(1000), T('farmacia', 'pregunta') - .15, -11)


def main():
    v = sys.argv[1]; A = os.path.join(RAIZ, v, 'audio')
    T, inicio = tiempos(v)
    voz = carga(os.path.join(A, 'locucion-dulapro-v1.mp3')); voz = voz / (np.abs(voz).max() + 1e-9) * .89
    DUR = {'redes': 37.6, 'sala': 119.6}[v]
    fx = np.zeros(int(DUR * SR), np.float32)
    {'redes': redes, 'sala': sala}[v](fx, T, inicio)
    mus = musica(DUR); k = int(1.2 * SR); mus[-k:] *= np.linspace(1, 0, k); mus[:int(.05 * SR)] *= np.linspace(0, 1, int(.05 * SR))
    vz = np.pad(voz, (0, max(0, len(fx) - len(voz))))[:len(fx)]
    # la música baja hasta 10 dB cuando habla Ania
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
