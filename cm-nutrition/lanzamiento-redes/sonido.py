"""Sonido del video de lanzamiento de Creatina CM Nutrition (redes, 9:16): locución + música original + efectos.

Uso: python3 cm-nutrition/lanzamiento-redes/sonido.py [v3]
Lee audio/locucion-esqueleto-v2.mp3 y audio/tiempos-esqueleto-v2.json (los mismos tiempos que usa la animación,
animacion/anuncio.js) y escribe audio/efectos-vN.wav (música + efectos), audio/mezcla-vN.wav (todo) y
audio/mezcla-sin-musica-vN.wav (voz + efectos, para un sonido en tendencia), en estéreo. La v3 (dic 2026) usa la
misma voz que la v2; cambia el gancho (los renglones salen más rápido) y el video hace loop.
La música es original y se sintetiza aquí: un beat de gimnasio en Re menor a 112 por minuto (bombo, 808, palmas,
hi-hats, un colchón de sintetizador y un motivo pulsado) que arranca de golpe cuando el frasco cae en el gimnasio,
cambia por secciones y baja sola cuando habla la voz. Los efectos (silbido de caída, impacto, piedritas, hojas,
contador, marcador, sello, pesas, brillos) también son sintéticos; algunos vienen de genericos/comun/sonido.py.
"""
import importlib.util, json, os, re, sys, unicodedata, wave
import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.dirname(os.path.dirname(AQUI))
_spec = importlib.util.spec_from_file_location('sonido_genericos', os.path.join(RAIZ, 'genericos', 'comun', 'sonido.py'))
S = importlib.util.module_from_spec(_spec); _spec.loader.exec_module(S)
SR, pon, T_, midi, seno = S.SR, S.pon, S.T_, S.midi, S.seno
rng = np.random.default_rng(61)
ORDEN = ['gancho', 'porque', 'efectiva', 'segura', 'esteroide', 'entrenas', 'producto', 'uso', 'cierre']

# ---------- tiempos (mismo criterio que anuncio.js) ----------
TI = json.load(open(os.path.join(AQUI, 'audio', 'tiempos-esqueleto-v2.json')))
PAL = TI['palabras']; DUR = round(TI['duracion'] + 1.75, 2)
norm = lambda s: re.sub(r'\.$', '', re.sub(r'[^a-z0-9%.]', '', ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if unicodedata.category(c) != 'Mn')))
ESC = {e: [p for p in PAL if p['escena'] == e] for e in ORDEN}
INI = {e: (ESC[e][0]['t0'] - 0.2 if i else 0.0) for i, e in enumerate(ORDEN)}
FIN = {e: (INI[ORDEN[i + 1]] if i < len(ORDEN) - 1 else DUR) for i, e in enumerate(ORDEN)}
def P(e, w, n=1, fin=False):
    k = 0
    for p in ESC[e]:
        if norm(p['w']) == norm(w):
            k += 1
            if k == n: return p['t1' if fin else 't0']
    raise KeyError((e, w, n))
T_CAE = 0.42                                       # el frasco toca el piso del gimnasio
C1 = P('porque', 'porque') - .12                   # gimnasio → hojas
C2 = P('efectiva', 'y') - .1                       # hojas → documento
C_O = P('entrenas', 'mas', 3) - .1                 # kettlebell → barra
HOJA0, HOJA1 = C1 + .05, P('porque', 'detrás,', fin=True) - .35   # las hojas caen en este intervalo


# ---------- instrumentos ----------
def bombo(v=1.0):
    t = T_(.42); f = 48 + 110 * np.exp(-t * 28)
    return (np.tanh(1.6 * seno(f) * np.exp(-t * 7)) + .5 * rng.standard_normal(len(t)) * np.exp(-t * 400)) * .55 * v
def ocho(m, d=.9, v=1.0):
    t = T_(d); f = midi(m) * (1 + .5 * np.exp(-t * 40))
    return np.tanh(2.2 * seno(f) * np.exp(-t * 2.6)) * np.minimum(1, (d - t) / .05) * .42 * v
def palmas(v=1.0):
    out = np.zeros(int(.3 * SR))
    for k, dt in enumerate((0, .011, .023)):
        t = T_(.25 if k == 2 else .02); n = np.diff(rng.standard_normal(len(t) + 1)) * np.exp(-t * (16 if k == 2 else 160))
        i = int(dt * SR); out[i:i + len(n)] += n
    t = T_(.3); out += seno(np.full(len(t), 190.0)) * np.exp(-t * 30) * .3
    return out * .3 * v
def hat(v=1.0, d=.045):
    t = T_(d); n = np.diff(np.diff(rng.standard_normal(len(t) + 2))); return n * np.exp(-t / d * 5) * .09 * v
def filtro(x, k=.06):
    """Pasabajas de un polo; k puede ser un número o un arreglo (filtro que se abre o se cierra)."""
    y = np.zeros_like(x); acc = 0.0; kk = np.broadcast_to(np.asarray(k, float), x.shape)
    for i in range(len(x)): acc += kk[i] * (x[i] - acc); y[i] = acc
    return y
def colchon(notas, d, v=.05):
    """Acorde de sierras desafinadas con ataque lento y filtro (estéreo)."""
    t = T_(d); L = np.zeros(len(t)); R = np.zeros(len(t))
    for m in notas:
        for det, lado in ((-.08, 0), (.08, 1), (0, 2)):
            f = midi(m + det); ph = (f * t + rng.random()) % 1; s = 2 * ph - 1
            if lado == 0: L += s
            elif lado == 1: R += s
            else: L += .5 * s; R += .5 * s
    a = np.minimum(1, t / .5) * np.minimum(1, (d - t) / .4)
    return filtro(L) * a * v, filtro(R) * a * v
def pulso(m, v=.12):
    t = T_(.32); f = midi(m); s = (2 * ((f * t) % 1) - 1) * .5 + np.sin(2 * np.pi * f * t)
    return s * np.exp(-t * 11) * np.minimum(1, t / .004) * v

ACORDES = [(62, 65, 69), (58, 62, 65), (53, 57, 60), (60, 64, 67)]     # Re menor, Si bemol, Fa, Do
BAJOS = [38, 34, 41, 36]
MOTIVO = [74, None, 77, 81, None, 79, 77, None, 74, None, 72, 74, None, 77, None, None]
LLENO = ('gancho', 'porque', 'entrenas', 'producto', 'cierre')
MEDIO = ('efectiva', 'uso')

def musica():
    n = int(DUR * SR) + SR * 3; L = np.zeros(n); R = np.zeros(n)
    bpm = 112; tiempo = 60 / bpm; compas = 4 * tiempo
    def seccion(t):
        for e in reversed(ORDEN):
            if t >= INI[e]: return e
        return 'gancho'
    def ambos(clip, t, db=0.0, pan=0.0):
        pon(L, clip * (1 - max(0, pan)), t, db); pon(R, clip * (1 + min(0, pan)), t, db)
    t0 = T_CAE; c = 0                                   # el primer tiempo cae justo cuando el frasco toca el piso
    while t0 < DUR:
        ac, bajo = ACORDES[c % 4], BAJOS[c % 4]
        sec = seccion(t0 + .01)
        cl, cr = colchon(ac, compas + .3, .05 if sec in ('producto', 'cierre') else .04)
        pon(L, cl, t0); pon(R, cr, t0)
        for k in range(16):                             # semicorcheas
            t = t0 + k * tiempo / 4; s = seccion(t + .01)
            if t >= DUR - .5: break
            lleno, medio = s in LLENO, s in MEDIO
            if k in (0, 10) or (lleno and k == 7) or (s == 'entrenas' and k == 3): ambos(bombo(), t)
            if k in (0, 10): ambos(ocho(bajo, .8), t)
            if k in (4, 12): ambos(palmas(1.0 if lleno else .75), t)
            if k % 2 == 0: ambos(hat(1.0 if k % 4 == 2 else .6), t, pan=.35)
            if (lleno or medio) and k % 2 == 1: ambos(hat(.45, .03), t, pan=-.3)
            if lleno and k in (14, 15) and c % 2 == 1:
                for j in range(3): ambos(hat(.7, .03), t + j * tiempo / 12, pan=.35)
            if s in ('producto', 'cierre', 'gancho') and MOTIVO[k] is not None: ambos(pulso(MOTIVO[k] - (12 if s == 'gancho' else 0)), t, pan=-.25)
        t0 += compas; c += 1
    k = int(1.5 * SR); fin = int(DUR * SR)
    for x in (L, R):
        x[fin - k:fin] *= np.linspace(1, 0, k); x[fin:] = 0
    return L[:fin], R[:fin]

# ---------- efectos ----------
def golpe_grave(): t = T_(1.2); return np.tanh(2 * seno(30 + 60 * np.exp(-t * 6)) * np.exp(-t * 2.5)) * .6
def impacto(v=1.0):
    t = T_(1.4); boom = np.tanh(1.8 * seno(38 + 90 * np.exp(-t * 9)) * np.exp(-t * 3.2))
    suave = filtro(rng.standard_normal(len(t)) * np.exp(-t * 9) * .35, .08)
    return (boom * .7 + suave * 1.5) * v
def caida(d):
    """Silbido de algo que cae del cielo: tono que baja y viento que crece."""
    t = T_(d); f = 1500 * (1 - .62 * t / d)
    viento = filtro(rng.standard_normal(len(t)), .05 + .25 * t / d) * (t / d) ** 1.5 * 2.5
    return (seno(f) * .25 * np.minimum(1, t / .03) + viento) * np.minimum(1, (d - t) / .01)
def escombros(d=.9):
    """Piedritas que caen alrededor después del impacto."""
    out = np.zeros(int(d * SR))
    for _ in range(26):
        i = int(rng.uniform(.04, d - .1) ** 1.3 / d ** .3 * SR); n = int(.012 * SR)
        g = rng.standard_normal(n) * np.exp(-np.arange(n) / n * 6) * rng.uniform(.15, .5)
        out[i:i + n] += np.diff(np.concatenate([[0], g]))
    return out
def hoja():
    """Hoja de papel que cae: un soplo corto de ruido filtrado."""
    t = T_(.16); n = np.diff(rng.standard_normal(len(t) + 1)); return filtro(n, .35) * np.sin(np.pi * t / .16) ** 2 * .9
def marcador(d):
    """Resaltador sobre el papel: chirrido suave con ruido."""
    t = T_(d); n = filtro(np.diff(rng.standard_normal(len(t) + 1)), .5)
    return (n * .7 + .08 * np.sin(2 * np.pi * (1900 + 120 * np.sin(2 * np.pi * 7 * t)) * t)) * np.minimum(1, t / .04) * np.minimum(1, (d - t) / .06) * .5
def pesa():
    t = T_(.6); out = sum(np.sin(2 * np.pi * f * t) * np.exp(-t * d) * a for f, d, a in ((420, 9, .5), (1130, 14, .3), (2310, 22, .2), (3480, 30, .12)))
    return (out + rng.standard_normal(len(t)) * np.exp(-t * 60) * .3) * .55
def ascenso(d=1.0):
    t = T_(d); n = rng.standard_normal(len(t)); y = np.zeros_like(n); acc = 0.0
    for i in range(len(n)): k = .02 + .3 * (t[i] / d) ** 2; acc += k * (n[i] - acc); y[i] = acc
    return y * (t / d) ** 2 * 1.2
def swing(d=.45):
    """La kettlebell que corta el aire."""
    t = T_(d); return filtro(rng.standard_normal(len(t)), .12) * np.sin(np.pi * t / d) ** 2 * 1.4

def efectos(fx):
    pop, whoosh, sello, ding, brillo, bip, golpe = S.pop, S.whoosh, S.sello, S.ding, S.brillo, S.bip, S.golpe
    # gancho: el frasco cae, se estrella y se levanta el polvo; luego «empieza por ESTE»
    pon(fx, caida(T_CAE), 0.0, -9)
    pon(fx, impacto(1.3), T_CAE, -6); pon(fx, golpe_grave(), T_CAE, -7); pon(fx, escombros(), T_CAE + .03, -10)
    pon(fx, whoosh(1.4, sube=False), T_CAE + .02, -13)
    pon(fx, pop(820), min(P('gancho', 'un') - .04, .35), -9); pon(fx, pop(980), min(P('gancho', 'para') - .04, .7), -10)   # gancho rápido (v3)
    pon(fx, whoosh(.25), P('gancho', 'empieza') - .2, -9); pon(fx, pop(900), P('gancho', 'empieza') - .06, -8)
    pon(fx, sello(), P('gancho', 'este') - .03, -4); pon(fx, golpe(70, .4), P('gancho', 'este') - .03, -7)
    pon(fx, pop(1100), P('porque', '¿por') - .08, -8)
    # hojas y contador
    pon(fx, whoosh(.42), C1 - .26, -4)
    for i in range(18):
        f = i / 17; pon(fx, hoja(), HOJA0 + (HOJA1 - HOJA0) * f ** .8 + .3, -14 + 3 * rng.random(), )
    c0, c1 = P('porque', 'mas') - .05, P('porque', '500', fin=True) - .05
    for i in range(14): pon(fx, bip(900 + i * 70, .05), c0 + (c1 - c0) * (i / 13) ** .6, -15)
    pon(fx, ding((86, 93)), c1, -10)
    # documento y resaltador
    pon(fx, whoosh(.6), C2 - .1, -8)
    pon(fx, marcador(P('efectiva', 'efectivo', fin=True) - P('efectiva', 'suplemento')), P('efectiva', 'suplemento') - .05, -13)
    pon(fx, marcador(P('efectiva', 'intenso', fin=True) - .1 - P('efectiva', 'ejercicio')), P('efectiva', 'ejercicio') - .05, -13)
    # segura
    pon(fx, impacto(.6), INI['segura'] - .02, -5); pon(fx, pop(900), P('segura', '¿y') - .08, -9)
    pon(fx, pop(1050), P('segura', 'personas') - .12, -10)
    a0, a1 = P('segura', 'hasta'), P('segura', 'años', fin=True)
    for i in range(5): pon(fx, bip(1000 + i * 120, .07), a0 + (a1 - a0) * i / 5, -12)
    pon(fx, ding((84, 91)), P('segura', 'segura', 2) - .08, -10); pon(fx, ding((86, 93)), P('segura', 'bien') - .08, -10)
    # esteroide: el sello «NO» y el cuerpo que la produce
    pon(fx, whoosh(.42), INI['esteroide'] - .26, -6); pon(fx, pop(700), INI['esteroide'] + .12, -9)
    pon(fx, sello(), P('esteroide', 'no', 2) - .02, -3); pon(fx, golpe(60, .5), P('esteroide', 'no', 2) - .02, -6)
    pon(fx, brillo(1.0), P('esteroide', 'tu') - .1, -7)
    # entrenas: kettlebell con repeticiones, luego la barra y los «más»
    pon(fx, impacto(.8), INI['entrenas'] - .02, -4)
    for s in (0.0, 2.0, 4.0):
        if INI['entrenas'] + s < C_O - .2: pon(fx, swing(), INI['entrenas'] + s - .3, -12); pon(fx, pop(1200), INI['entrenas'] + s, -11)
    pon(fx, pesa(), C_O, -5)
    for n in (2, 3, 4, 5): t = P('entrenas', 'mas', n) - .06; pon(fx, golpe(110, .25), t, -6); pon(fx, pop(1000 + 90 * n), t, -9)
    # producto
    pon(fx, ascenso(1.2), INI['producto'] - 1.2, -7)
    pon(fx, impacto(.9), INI['producto'] - .02, -3)
    pon(fx, whoosh(.9, sube=False), INI['producto'] + .1, -6); pon(fx, brillo(1.2), INI['producto'] + 1.4, -7)
    pon(fx, pop(1250), P('producto', 'creatina') + .25, -9)
    for w in ('solo', '99.5', 'certificado'): pon(fx, pop(950), P('producto', w) - .1, -8)
    # uso
    pon(fx, whoosh(.42), INI['uso'] - .26, -6)
    for w in ('5', 'agua', 'dia', 'entrenar'): pon(fx, pop(900 + 60 * len(w)), P('uso', w) - .08, -9)
    pon(fx, bip(880, .12), P('uso', 'si') - .2, -10)
    # cierre: de vuelta al gimnasio
    pon(fx, impacto(.9), INI['cierre'] - .02, -3); pon(fx, brillo(1.4), INI['cierre'] + .15, -6)
    pon(fx, pop(1300), INI['cierre'] + .7, -8)
    pon(fx, ding((84, 88, 91)), P('cierre', 'etiqueta') - .1, -9)
    pon(fx, impacto(.7), DUR - 1.6, -6)

def guardar(ruta, L, R):
    x = np.stack([L, R], 1); x = np.clip(x, -1, 1)
    with wave.open(ruta, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype(np.int16).tobytes())

def main():
    A = os.path.join(AQUI, 'audio'); n = int(DUR * SR)
    voz = S.carga(os.path.join(A, 'locucion-esqueleto-v2.mp3')); voz = voz / (np.abs(voz).max() + 1e-9) * .9
    vz = np.pad(voz, (0, max(0, n - len(voz))))[:n]
    fx = np.zeros(n, np.float32); efectos(fx)
    mL, mR = musica()
    # la música baja hasta 11 dB cuando habla la voz; los efectos, 4 dB
    env = np.sqrt(np.convolve(vz ** 2, np.ones(int(.12 * SR)) / int(.12 * SR), 'same')); env = env / (env.max() + 1e-9)
    duck = 10 ** (-11 * np.clip(env * 4, 0, 1) / 20); k = int(.15 * SR); duck = np.convolve(duck, np.ones(k) / k, 'same')
    mus = .42
    dfx = 10 ** (-4 * np.clip(env * 4, 0, 1) / 20); dfx = np.convolve(dfx, np.ones(k) / k, 'same')
    L = vz + fx * dfx * .9 + mL * duck * mus; R = vz + fx * dfx * .9 + mR * duck * mus
    for nombre, a in (('voz', vz), ('resto', (fx * dfx * .9 + (mL + mR) / 2 * duck * mus))):
        print(f'{nombre:6s}', ' '.join(f'{e[:4]}{20 * np.log10(np.sqrt(np.mean(a[int(INI[e] * SR):int(FIN[e] * SR)] ** 2)) + 1e-9):6.1f}' for e in ORDEN))
    pico = max(np.abs(L).max(), np.abs(R).max()); g = 1 / max(1.0, pico / .95)
    V = sys.argv[1] if len(sys.argv) > 1 else 'v3'
    guardar(os.path.join(A, f'efectos-{V}.wav'), (fx * .9 + mL * mus) * g, (fx * .9 + mR * mus) * g)
    guardar(os.path.join(A, f'mezcla-{V}.wav'), L * g, R * g)
    L2 = vz + fx * dfx * .9; p2 = np.abs(L2).max(); guardar(os.path.join(A, f'mezcla-sin-musica-{V}.wav'), L2 / max(1.0, p2 / .95), L2 / max(1.0, p2 / .95))
    print('listo', round(n / SR, 2), 's; pico', round(pico, 2))

if __name__ == '__main__':
    main()
