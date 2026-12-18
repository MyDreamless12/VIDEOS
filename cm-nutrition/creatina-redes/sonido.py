"""Sonido del anuncio de Creatina CM Nutrition (redes, 9:16): locución + música original + efectos.

Uso: python3 cm-nutrition/creatina-redes/sonido.py [v3]
Lee audio/locucion-esqueleto-vN.mp3 y audio/tiempos-esqueleto-vN.json (los mismos tiempos que usa la animación,
animacion/anuncio.js) y escribe audio/efectos-vN.wav (música + efectos), audio/mezcla-vN.wav (todo) y
audio/mezcla-sin-musica-vN.wav (voz + efectos, para poner un sonido en tendencia desde la app), en estéreo.
v3 (dic 2026) es la v2 sin la escena del cerebro.
La música es original y se sintetiza aquí: un beat de gimnasio en La menor a 100 por minuto (bombo, 808, palmas,
hi-hats y un colchón de sintetizador) que cambia por secciones y baja sola cuando habla la voz. Los efectos
(golpes, barridos, rayón de disco, sello, carga de batería, pesas, brillos) también son sintéticos; algunos vienen
de genericos/comun/sonido.py.
"""
import importlib.util, json, os, re, sys, unicodedata, wave
import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.dirname(os.path.dirname(AQUI))
_spec = importlib.util.spec_from_file_location('sonido_genericos', os.path.join(RAIZ, 'genericos', 'comun', 'sonido.py'))
S = importlib.util.module_from_spec(_spec); _spec.loader.exec_module(S)
SR, pon, T_, midi, seno = S.SR, S.pon, S.T_, S.midi, S.seno
rng = np.random.default_rng(57)
VER = sys.argv[1] if len(sys.argv) > 1 else 'v3'

# ---------- tiempos (mismo criterio que anuncio.js) ----------
TI = json.load(open(os.path.join(AQUI, 'audio', f'tiempos-esqueleto-{VER}.json')))
PAL = TI['palabras']; DUR = round(TI['duracion'] + 1.75, 2)
ORDEN = [e for e in ['gancho', 'broma', 'enemigo', 'dato', 'fuerza', 'bateria', 'mayores', 'entrenan', 'cerebro', 'producto', 'uso', 'remate']
         if any(p['escena'] == e for p in PAL)]
norm = lambda s: re.sub(r'[^a-z0-9%]', '', ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if unicodedata.category(c) != 'Mn'))
ESC = {e: [p for p in PAL if p['escena'] == e] for e in ORDEN}
INI = {e: (ESC[e][0]['t0'] - 0.2 if i else 0.0) for i, e in enumerate(ORDEN)}
FIN = {e: (INI[ORDEN[i + 1]] if i < len(ORDEN) - 1 else DUR) for i, e in enumerate(ORDEN)}
FINAL = ESC['remate'][-1]['t1'] + 0.3
def P(e, w, n=1, fin=False):
    k = 0
    for p in ESC[e]:
        if norm(p['w']) == norm(w):
            k += 1
            if k == n: return p['t1' if fin else 't0']
    raise KeyError((e, w))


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
def colchon(notas, d, v=.06):
    """Acorde de sierras desafinadas con ataque lento y filtro (estéreo)."""
    t = T_(d); L = np.zeros(len(t)); R = np.zeros(len(t))
    for m in notas:
        for det, lado in ((-.08, 0), (.08, 1), (0, 2)):
            f = midi(m + det); ph = (f * t + rng.random()) % 1; s = 2 * ph - 1
            if lado == 0: L += s
            elif lado == 1: R += s
            else: L += .5 * s; R += .5 * s
    a = np.minimum(1, t / .5) * np.minimum(1, (d - t) / .4)
    def filtro(x, k=.06):
        y = np.zeros_like(x); acc = 0.0
        for i in range(0, len(x)):
            acc += k * (x[i] - acc); y[i] = acc
        return y
    return filtro(L) * a * v, filtro(R) * a * v
def pulso(m, v=.12):
    """Nota pulsada brillante para la sección del producto."""
    t = T_(.32); f = midi(m); s = (2 * ((f * t) % 1) - 1) * .5 + np.sin(2 * np.pi * f * t)
    return s * np.exp(-t * 11) * np.minimum(1, t / .004) * v

ACORDES = [(57, 60, 64), (53, 57, 60), (48, 52, 55), (55, 59, 62)]     # La menor, Fa, Do, Sol
BAJOS = [33, 29, 36, 31]
MOTIVO = [69, None, 72, 76, None, 74, 72, None, 69, None, 67, 69, None, 72, None, None]

def musica():
    n = int(DUR * SR) + SR * 3; L = np.zeros(n); R = np.zeros(n)
    bpm = 100; tiempo = 60 / bpm; compas = 4 * tiempo; t0 = 0.0
    def seccion(t):
        for e in reversed(ORDEN):
            if t >= INI[e]: return e
        return 'gancho'
    def ambos(clip, t, db=0.0, pan=0.0):
        pon(L, clip * (1 - max(0, pan)), t, db); pon(R, clip * (1 + min(0, pan)), t, db)
    c = 0
    while t0 < DUR:
        ac, bajo = ACORDES[c % 4], BAJOS[c % 4]
        sec = seccion(t0 + .01)
        # colchón: siempre, más oscuro en el enemigo
        cl, cr = colchon([m - (12 if sec == 'enemigo' else 0) for m in ac], compas + .3, .05 if sec in ('producto', 'uso', 'remate') else .04)
        pon(L, cl, t0); pon(R, cr, t0)
        for k in range(16):                                   # semicorcheas
            t = t0 + k * tiempo / 4; s = seccion(t + .01)
            if t >= DUR - .5: break
            if s == 'broma' and t < INI['broma'] + 2.0: continue   # el rayón de disco corta la música
            lleno = s in ('gancho', 'fuerza', 'entrenan', 'producto', 'uso')
            ligero = s in ('dato', 'mayores', 'remate', 'bateria', 'broma', 'cerebro')
            if k in (0, 10) or (lleno and k == 7): ambos(bombo(), t)
            if k in (0, 10) and s not in ('broma',): ambos(ocho(bajo + (12 if s == 'remate' else 0), .8), t)
            if k in (4, 12) and s not in ('enemigo',): ambos(palmas(1.0 if lleno else .7), t)
            if k % 2 == 0 and s != 'enemigo': ambos(hat(1.0 if k % 4 == 2 else .6), t, pan=.35)
            if lleno and k in (14, 15) and c % 2 == 1:
                for j in range(3): ambos(hat(.7, .03), t + j * tiempo / 12, pan=.35)
            if s in ('producto', 'uso') and MOTIVO[k] is not None: ambos(pulso(MOTIVO[k] + (12 if s == 'producto' else 0)), t, pan=-.25)
            if s == 'enemigo' and k == 0: ambos(golpe_grave(), t, -4)
        t0 += compas; c += 1
    k = int(1.5 * SR); fin = int(DUR * SR)
    for x in (L, R):
        x[fin - k:fin] *= np.linspace(1, 0, k); x[fin:] = 0
    return L[:fin], R[:fin]

# ---------- efectos ----------
def golpe_grave(): t = T_(1.2); return np.tanh(2 * seno(30 + 60 * np.exp(-t * 6)) * np.exp(-t * 2.5)) * .6
def impacto(v=1.0):
    t = T_(1.4); boom = np.tanh(1.8 * seno(38 + 90 * np.exp(-t * 9)) * np.exp(-t * 3.2))
    ruido = rng.standard_normal(len(t)) * np.exp(-t * 9) * .35
    acc = 0.0; suave = np.zeros_like(ruido)
    for i in range(len(ruido)): acc += .08 * (ruido[i] - acc); suave[i] = acc
    return (boom * .7 + suave * 1.5) * v
def rayon():
    """Rayón de disco: ruido con tono que sube y baja rápido."""
    t = T_(.38); f = 300 + 900 * np.abs(np.sin(2 * np.pi * 3.2 * t)) * (1 - t / .38)
    return (seno(f) * .5 + np.diff(rng.standard_normal(len(t) + 1)) * .35) * np.exp(-t * 4) * .5
def carga(d):
    t = T_(d); f = 180 * 2 ** (2.3 * t / d)
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * .6 + np.sign(np.sin(2 * np.pi * np.cumsum(f * 2) / SR)) * .08) * np.minimum(1, t / .05) * (0.3 + .7 * t / d) * .3
def zap(): t = T_(.35); return (seno(1800 * np.exp(-t * 6)) + rng.standard_normal(len(t)) * .3) * np.exp(-t * 10) * .35
def pesa():
    """Disco de pesa que choca: metal inarmónico."""
    t = T_(.6); out = sum(np.sin(2 * np.pi * f * t) * np.exp(-t * d) * a for f, d, a in ((420, 9, .5), (1130, 14, .3), (2310, 22, .2), (3480, 30, .12)))
    return (out + rng.standard_normal(len(t)) * np.exp(-t * 60) * .3) * .55
def ascenso(d=1.0):
    t = T_(d); n = rng.standard_normal(len(t)); y = np.zeros_like(n); acc = 0.0
    for i in range(len(n)): k = .02 + .3 * (t[i] / d) ** 2; acc += k * (n[i] - acc); y[i] = acc
    return y * (t / d) ** 2 * 1.2

def duda(k=1.0):
    """«¿Eh?»: tono que sube, como pregunta de caricatura."""
    t = T_(.34); f = (420 + 320 * (t / .34) ** 1.5) * k * (1 + .015 * np.sin(2 * np.pi * 9 * t))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.minimum(1, t / .02) * np.exp(-t * 4) * .4

def efectos(fx):
    pop, whoosh, sello, ding, brillo, bip, golpe = S.pop, S.whoosh, S.sello, S.ding, S.brillo, S.bip, S.golpe
    pon(fx, impacto(1.0), 0.0, -5)                                            # golpe de entrada del gancho
    pon(fx, pop(780), min(P('gancho', 'fisicoculturista…'), .35), -6); pon(fx, pop(1050), min(P('gancho', 'abuelita?'), .75), -6)
    for e in ('broma', 'fuerza', 'mayores', 'entrenan', 'cerebro'):
        if e in INI: pon(fx, whoosh(.42), INI[e] - .26, -4)
    pon(fx, rayon(), P('broma', 'No,') - .06, -2)
    pon(fx, pop(900), P('broma', 'coman') - .1, -6)
    pon(fx, sello(), P('broma', 'horas.', fin=True) + .05, 0)
    for e, v in (('enemigo', .8), ('bateria', .55), ('producto', .9), ('remate', .5)): pon(fx, impacto(v), INI[e] - .02, -3)
    pon(fx, golpe_grave(), P('enemigo', 'enemigo:'), -3); pon(fx, impacto(.7), P('enemigo', 'enemigo:'), -6)
    pon(fx, golpe(60, .5), P('enemigo', 'perder') - .05, -2)
    pon(fx, whoosh(.3), P('dato', '3') - .25, -8); pon(fx, golpe(110, .25), P('dato', '3') - .05, -6)
    for i in range(6): pon(fx, bip(1500 - i * 140, .08), P('dato', 'perdemos') + i * .28 + .1, -9)
    pon(fx, pop(800), P('dato', 'escaleras') - .1, -7); pon(fx, pop(1000), P('dato', 'mandado.') - .12, -7)
    pon(fx, pop(820), P('fuerza', 'necesitan'), -8); pon(fx, pop(980), P('fuerza', 'lo'), -8)
    pon(fx, pesa(), P('fuerza', 'ejercicios') - .05, -3)
    pon(fx, whoosh(.5), P('bateria', 'creatina:') - .4, -6); pon(fx, brillo(1.0), P('bateria', 'creatina:'), -5)
    pon(fx, pop(900), P('bateria', 'produce') - .1, -8); pon(fx, pop(1100), P('bateria', 'guarda') - .05, -8)
    bat = P('bateria', 'batería') - .25; fin_carga = P('bateria', 'rápida.', fin=True) + .1
    pon(fx, carga(fin_carga - bat - .3), bat + .3, -5, sal=.05); pon(fx, zap(), fin_carga, -4)
    pon(fx, ascenso(1.6), INI['bateria'] + .6, -14)
    pon(fx, whoosh(.4), P('mayores', 'adultos') - .3, -8)
    pon(fx, ding((84, 91)), P('mayores', 'sumarle') - .1, -10); pon(fx, ding((86, 93)), P('mayores', 'poco') - .1, -10)
    s0 = P('entrenan', 'si') - .1
    for i, t in enumerate((s0, P('entrenan', 'esfuerzos'), P('entrenan', 'repiten.'))): pon(fx, pesa(), t, -6 - i)
    if 'cerebro' in INI:
        # cerebro: el chiste, el cerebro con sus datos y la recarga, y la memoria (las letras del crucigrama)
        c1 = P('cerebro', 'pesa') - .15; c2 = P('cerebro', 'en') - .15; rec = P('cerebro', 'creatina', 2) - .1
        pon(fx, duda(), INI['cerebro'] + .2, -8); pon(fx, duda(1.25), INI['cerebro'] + .55, -8)
        pon(fx, brillo(1.0), P('cerebro', 'tu') - .05, -7)
        pon(fx, whoosh(.3), c1 - .22, -6); pon(fx, impacto(.5), c1, -7)
        pon(fx, pop(900), P('cerebro', '2') - .1, -8); pon(fx, pop(1150), P('cerebro', '20') - .1, -7)
        pon(fx, carga(.9), rec - .2, -6, sal=.05); pon(fx, zap(), rec + .7, -5)
        pon(fx, whoosh(.35), c2 - .2, -8)
        l0 = P('cerebro', 'encontraron'); l1 = P('cerebro', 'memoria.', fin=True) - .15
        for i in range(7): pon(fx, bip(1100 + i * 90, .06), l0 + (l1 - l0) * i / 7, -12)
        pon(fx, ding((84, 88, 91)), l1 + .05, -9)
    pon(fx, ascenso(1.2), INI['producto'] - 1.2, -6)
    pon(fx, whoosh(.9, sube=False), INI['producto'] + .1, -5); pon(fx, brillo(1.2), INI['producto'] + 1.4, -6)
    for w, d in (('solo', -.1), ('99.5', -.1)): pon(fx, pop(950), P('producto', w) + d, -8)
    pon(fx, pop(1100), P('producto', 'pureza.') + .15, -8)
    for w in ('5', 'agua', 'dia,', 'ejercicio.'): pon(fx, pop(900 + 80 * len(w)), P('uso', w) - .08, -9)
    pon(fx, bip(880, .12), P('uso', 'alguna') - .25, -10)
    pon(fx, pop(700), P('remate', 'abuelita:') - .1, -7)
    pon(fx, impacto(.8), FINAL + .2, -3); pon(fx, brillo(1.4), FINAL + .3, -5)

def guardar(ruta, L, R):
    x = np.stack([L, R], 1); x = np.clip(x, -1, 1)
    with wave.open(ruta, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype(np.int16).tobytes())

def main():
    A = os.path.join(AQUI, 'audio'); n = int(DUR * SR)
    voz = S.carga(os.path.join(A, f'locucion-esqueleto-{VER}.mp3')); voz = voz / (np.abs(voz).max() + 1e-9) * .9
    vz = np.pad(voz, (0, max(0, n - len(voz))))[:n]
    fx = np.zeros(n, np.float32); efectos(fx)
    mL, mR = musica()
    # la música baja hasta 11 dB cuando habla la voz
    env = np.sqrt(np.convolve(vz ** 2, np.ones(int(.12 * SR)) / int(.12 * SR), 'same')); env = env / (env.max() + 1e-9)
    duck = 10 ** (-11 * np.clip(env * 4, 0, 1) / 20); k = int(.15 * SR); duck = np.convolve(duck, np.ones(k) / k, 'same')
    mus = .42
    dfx = 10 ** (-4 * np.clip(env * 4, 0, 1) / 20); dfx = np.convolve(dfx, np.ones(k) / k, 'same')   # los efectos bajan 4 dB bajo la voz
    L = vz + fx * dfx * .9 + mL * duck * mus; R = vz + fx * dfx * .9 + mR * duck * mus
    for nombre, a in (('voz', vz), ('resto', (fx * dfx * .9 + (mL + mR) / 2 * duck * mus))):
        print(f'{nombre:6s}', ' '.join(f'{e[:4]}{20 * np.log10(np.sqrt(np.mean(a[int(INI[e] * SR):int(FIN[e] * SR)] ** 2)) + 1e-9):6.1f}' for e in ORDEN))
    pico = max(np.abs(L).max(), np.abs(R).max()); g = 1 / max(1.0, pico / .95)
    guardar(os.path.join(A, f'efectos-{VER}.wav'), (fx * .9 + mL * mus) * g, (fx * .9 + mR * mus) * g)
    guardar(os.path.join(A, f'mezcla-{VER}.wav'), L * g, R * g)
    L2 = vz + fx * dfx * .9; p2 = np.abs(L2).max(); guardar(os.path.join(A, f'mezcla-sin-musica-{VER}.wav'), L2 / max(1.0, p2 / .95), L2 / max(1.0, p2 / .95))
    print('listo', round(n / SR, 2), 's; pico', round(pico, 2))

if __name__ == '__main__':
    main()
