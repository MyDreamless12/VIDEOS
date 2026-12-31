"""Sonido de la serie «Creatina CM Nutrition» (redes, 9:16): locución + música original + efectos.
Los videos POV (pNN-…) no tienen locución: su mezcla es solo música y efectos.

Uso (desde la raíz del repo): python3 cm-nutrition/serie-creatina/comun/sonido.py v01-mira-esto-primero [v02-… …]
Lee <video>/audio/locucion-esqueleto.mp3 y <video>/audio/cues.json (lo escribe comun/cues.js con los efectos que anota
la animación: M.sfx(t, tipo, dB) y las escenas con su tema de color) y escribe <video>/audio/mezcla.wav en estéreo.

La música es original y se sintetiza aquí: un beat de gimnasio con bombo, 808, palmas, hi-hats, colchón, arpegio y un
motivo; cada video tiene su propio tempo, tonalidad, progresión y motivo (tabla ESTILOS), así que los videos no suenan
iguales. Cambia por escenas: el gancho arranca filtrado, las escenas rojas (mitos, «no») suenan tensas y a medio tiempo,
las demás alternan medio y lleno, y el cierre con el frasco lleva el motivo completo. Baja sola cuando habla la voz.
Los efectos también son sintéticos; algunos vienen de genericos/comun/sonido.py.
"""
import importlib.util, json, os, sys, wave
import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__)); SERIE = os.path.dirname(AQUI)
RAIZ = os.path.dirname(os.path.dirname(SERIE))
_spec = importlib.util.spec_from_file_location('sonido_genericos', os.path.join(RAIZ, 'genericos', 'comun', 'sonido.py'))
S = importlib.util.module_from_spec(_spec); _spec.loader.exec_module(S)
SR, pon, T_, midi, seno = S.SR, S.pon, S.T_, S.midi, S.seno
rng = np.random.default_rng(7)

# tempo, tónica (MIDI de la fundamental del colchón, siempre menor), progresión y semilla del motivo de cada video
ESTILOS = {
    'v01': (118, 62, 0, 11), 'v02': (108, 64, 1, 12), 'v03': (114, 60, 2, 13), 'v04': (104, 65, 3, 14),
    'v05': (120, 57, 0, 15), 'v06': (116, 59, 2, 16), 'v07': (110, 62, 1, 17), 'v08': (112, 64, 3, 18),
    'v09': (124, 60, 2, 19), 'v10': (106, 57, 0, 20), 'v11': (122, 65, 1, 21), 'v12': (110, 59, 3, 22),
    'v13': (100, 62, 2, 23), 'v14': (118, 64, 0, 24),
    'v15': (114, 60, 1, 25), 'v16': (120, 62, 3, 26), 'v17': (126, 57, 2, 27), 'v18': (108, 65, 0, 28),
    # videos POV (sin voz)
    'p01': (124, 62, 1, 31), 'p02': (118, 59, 3, 32), 'p03': (126, 64, 0, 33), 'p04': (120, 57, 2, 34), 'p05': (114, 60, 1, 35),
    # teaser «Próximamente en Farmacias 24 Horas»
    't01': (124, 62, 2, 41),
}
# grados (semitonos sobre la tónica) y calidad del acorde: 0 = menor, 1 = mayor
PROGRESIONES = [
    [(0, 0), (8, 1), (3, 1), (10, 1)],     # i – VI – III – VII
    [(0, 0), (10, 1), (8, 1), (10, 1)],    # i – VII – VI – VII
    [(0, 0), (5, 0), (8, 1), (7, 1)],      # i – iv – VI – V
    [(0, 0), (8, 1), (5, 0), (7, 1)],      # i – VI – iv – V
]
PENTA = [0, 3, 5, 7, 10, 12, 15]


# ---------- filtros por FFT (rápidos, sin scipy) ----------
def _mascara(n, fc, alto=False, orden=2):
    f = np.fft.rfftfreq(n, 1 / SR); r = (f / fc) ** 2
    return (r / (1 + r)) ** (orden / 2) if alto else (1 / (1 + r)) ** (orden / 2)
def lp(x, fc, orden=2): return np.fft.irfft(np.fft.rfft(x) * _mascara(len(x), fc, False, orden), len(x))
def hp(x, fc, orden=2): return np.fft.irfft(np.fft.rfft(x) * _mascara(len(x), fc, True, orden), len(x))
def bp(x, f1, f2): return lp(hp(x, f1), f2)
ruido = lambda d: rng.standard_normal(int(d * SR))


# ---------- instrumentos ----------
def bombo(v=1.0):
    t = T_(.42); f = 46 + 115 * np.exp(-t * 30)
    return (np.tanh(1.7 * seno(f) * np.exp(-t * 7.5)) + .5 * rng.standard_normal(len(t)) * np.exp(-t * 420)) * .55 * v
def ocho(m, d=.8, v=1.0):
    t = T_(d); f = midi(m) * (1 + .45 * np.exp(-t * 40))
    return np.tanh(2.2 * seno(f) * np.exp(-t * 2.4)) * np.minimum(1, (d - t) / .05) * .42 * v
def palmas(v=1.0):
    out = np.zeros(int(.3 * SR))
    for k, dt in enumerate((0, .011, .023)):
        t = T_(.25 if k == 2 else .02); n = np.diff(rng.standard_normal(len(t) + 1)) * np.exp(-t * (16 if k == 2 else 160))
        i = int(dt * SR); out[i:i + len(n)] += n
    return bp(out, 900, 6000) * .45 * v
def hat(v=1.0, d=.045):
    t = T_(d); return hp(rng.standard_normal(len(t)), 7000) * np.exp(-t / d * 5) * .2 * v
def abierto(v=1.0):
    t = T_(.32); return hp(rng.standard_normal(len(t)), 6000) * np.exp(-t * 9) * .13 * v
def platillo(v=1.0):
    t = T_(2.2); return hp(rng.standard_normal(len(t)), 4500) * np.exp(-t * 2.2) * .16 * v
def sierra(f, t, fase=0.0): return 2 * ((f * t + fase) % 1) - 1
def colchon(notas, d):
    """Acorde de sierras desafinadas con ataque lento (estéreo, sin filtrar: se filtra la pista entera)."""
    t = T_(d); L = np.zeros(len(t)); R = np.zeros(len(t))
    for m in notas:
        for det, lado in ((-.09, 0), (.09, 1), (0, 2)):
            s = sierra(midi(m + det), t, rng.random())
            if lado == 0: L += s
            elif lado == 1: R += s
            else: L += .5 * s; R += .5 * s
    a = np.minimum(1, t / .35) * np.minimum(1, (d - t) / .3)
    return L * a, R * a
def pluck(m, d=.22, v=1.0):
    t = T_(d); f = midi(m); s = .6 * sierra(f, t) + .4 * np.sign(np.sin(2 * np.pi * f * t))
    return s * np.exp(-t * 16) * np.minimum(1, t / .002) * v
def lead(m, d=.3, v=1.0):
    t = T_(d); f = midi(m) * (1 + .004 * np.sin(2 * np.pi * 5.5 * t))
    s = .55 * sierra(f, t) + .45 * sierra(f * 1.005, t, .3)
    return s * np.exp(-t * 5) * np.minimum(1, t / .006) * np.minimum(1, (d - t) / .03) * v
def ascenso(d=1.0):
    """Ruido que sube y se abre hasta el golpe (riser)."""
    t = T_(d); n = rng.standard_normal(len(t)); lo, hi = lp(n, 700), hp(n, 2500)
    k = (t / d) ** 2; return (lo * (1 - k) + hi * k) * (t / d) ** 2.2 * 1.4 + seno(300 + 900 * (t / d) ** 2) * (t / d) ** 3 * .12


# ---------- efectos ----------
def impacto(v=1.0):
    t = T_(1.4); boom = np.tanh(1.8 * seno(38 + 90 * np.exp(-t * 9)) * np.exp(-t * 3.2))
    return (boom * .7 + lp(rng.standard_normal(len(t)) * np.exp(-t * 9), 900) * .9) * v
def subgrave(): t = T_(1.3); return np.tanh(2 * seno(28 + 55 * np.exp(-t * 5)) * np.exp(-t * 2.4)) * .6
def tic(f=2600): t = T_(.035); return (np.sin(2 * np.pi * f * t) * .7 + hp(rng.standard_normal(len(t)), 3000) * .5) * np.exp(-t * 140) * .55
def glitch(d=.28):
    out = np.zeros(int(d * SR)); i = 0
    while i < len(out) - 200:
        n = int(rng.uniform(.012, .045) * SR); t = np.arange(n) / SR; f = rng.choice([180, 330, 620, 1250, 2400])
        s = np.sign(np.sin(2 * np.pi * f * t)) * .35 if rng.random() < .55 else np.round(rng.standard_normal(n) * 2) / 4
        out[i:i + n] += s[:len(out) - i] * rng.uniform(.4, 1); i += n + int(rng.uniform(0, .02) * SR)
    return out * .6
def trazo(d=.8):
    """Una línea que se dibuja: soplo suave que sube de tono."""
    t = T_(d); n = bp(rng.standard_normal(len(t)), 1500, 5000)
    env = np.minimum(1, t / .05) * np.minimum(1, (d - t) / .12)
    return (n * .35 + np.sin(2 * np.pi * np.cumsum(500 + 700 * t / d) / SR) * .12) * env
def alerta():
    out = np.zeros(int(.5 * SR))
    for k, f in enumerate((988, 1319)):
        t = T_(.16); s = np.sign(np.sin(2 * np.pi * f * t)) * .22 * np.minimum(1, (.16 - t) / .01); i = int(k * .2 * SR); out[i:i + len(s)] += s
    return lp(out, 5000)
def error():
    t = T_(.42); return lp(np.sign(np.sin(2 * np.pi * 146 * t)) + np.sign(np.sin(2 * np.pi * 155 * t)), 2500) * .22 * np.minimum(1, (.42 - t) / .03)
def check(): return S.ding((79, 86), .07) * 1.1
def latido():
    out = np.zeros(int(.6 * SR))
    for dt, v in ((0, 1), (.22, .7)):
        t = T_(.25); s = np.sin(2 * np.pi * np.cumsum(55 + 40 * np.exp(-t * 30)) / SR) * np.exp(-t * 18) * v; i = int(dt * SR); out[i:i + len(s)] += s
    return out * .8
def agua(d=1.0):
    t = T_(d); n = bp(rng.standard_normal(len(t)), 300, 2200) * (.6 + .4 * np.sin(2 * np.pi * 7 * t) ** 2)
    return n * np.minimum(1, t / .1) * np.minimum(1, (d - t) / .3) * .6 + S.burbujas(d) * .8
def electrico(d=.5):
    t = T_(d); z = hp(rng.standard_normal(len(t)), 1500) * (np.sin(2 * np.pi * 120 * t) > .2)
    return (z * .5 + np.sign(np.sin(2 * np.pi * 240 * t)) * .1) * np.exp(-t * 4)
def pesa():
    t = T_(.6); out = sum(np.sin(2 * np.pi * f * t) * np.exp(-t * d) * a for f, d, a in ((420, 9, .5), (1130, 14, .3), (2310, 22, .2), (3480, 30, .12)))
    return (out + rng.standard_normal(len(t)) * np.exp(-t * 60) * .3) * .55
def alarma():
    out = np.zeros(int(.9 * SR))
    for k in range(3):
        t = T_(.13); s = np.sin(2 * np.pi * 3150 * t) * .3 * np.minimum(1, (.13 - t) / .01); i = int(k * .28 * SR); out[i:i + len(s)] += s
    return out
def motor(d=1.3):
    t = T_(d); f = 55 + 140 * (t / d) ** 1.4 + 6 * np.sin(2 * np.pi * 9 * t)
    s = sierra(f, t) * .5 + np.sign(np.sin(2 * np.pi * np.cumsum(f * .5) / SR)) * .3
    return lp(s, 1400) * np.minimum(1, t / .08) * np.minimum(1, (d - t) / .15) * .7
def nitro(d=1.0):
    t = T_(d); return (hp(rng.standard_normal(len(t)), 2500) * (1 - t / d) ** .5 * .8 + S.whoosh(d) * .6) * np.minimum(1, t / .02)
def papel(): t = T_(.28); return bp(rng.standard_normal(len(t)), 1200, 7000) * np.sin(np.pi * t / .28) ** 2 * .7
def camara():
    t = T_(.12); c = hp(rng.standard_normal(len(t)), 2000) * np.exp(-t * 70)
    out = np.zeros(int(.25 * SR)); out[:len(c)] += c; out[int(.07 * SR):int(.07 * SR) + len(c)] += c * .7; return out * .7
def rodar(d=1.0):
    out = np.zeros(int(d * SR) + 2000); n = max(3, int(d * 22))
    for i in range(n): pon(out, tic(2000 + 900 * i / n), d * (i / n) ** .8, -4)
    return out
def swing(d=.45): t = T_(d); return lp(rng.standard_normal(len(t)), 1800) * np.sin(np.pi * t / d) ** 2 * 1.4
def caida(d=.8):
    # el ruido se abre de grave a agudo: mezcla de dos filtros fijos (lp no acepta un corte que cambia en el tiempo)
    t = T_(d); u = t / d; ru = rng.standard_normal(len(t))
    return (seno(1400 * (1 - .6 * u)) * .2 + (lp(ru, 600) * (1 - u) + lp(ru, 3600) * u) * u ** 1.5 * 1.6) * np.minimum(1, (d - t) / .01)


def efecto(c):
    """Clip del efecto de un cue: {'t', 'tipo', 'db', y opcionales 'd', 'f', 'notas', 'pan'}."""
    tipo, d = c['tipo'], c.get('d')
    if tipo == 'tic': return tic(c.get('f', 2600))
    if tipo == 'pop': return S.pop(c.get('f', rng.uniform(800, 1150)))
    if tipo == 'golpe': g = S.golpe(80, .3) * 1.1; p = S.pop(1000, .07) * .3; g[:len(p)] += p; return g
    if tipo == 'whoosh': return S.whoosh(d or .45, c.get('sube', True))
    if tipo == 'zoom': w = S.whoosh(d or .5); t = T_(len(w) / SR); return w + np.sin(2 * np.pi * np.cumsum(400 + 1600 * (t / t[-1]) ** 2) / SR) * .12 * np.sin(np.pi * t / t[-1])
    if tipo == 'barrido': w = S.whoosh(d or .6, False); b = S.brillo(.8) * .5; out = np.zeros(max(len(w), len(b) + int(.15 * SR))); out[:len(w)] += w; out[int(.15 * SR):int(.15 * SR) + len(b)] += b; return out
    if tipo == 'impacto': return impacto(c.get('v', 1.0))
    if tipo == 'subgrave': return subgrave()
    if tipo == 'glitch': return glitch(d or .28)
    if tipo == 'sello': return S.sello()
    if tipo == 'ding': return S.ding(tuple(c.get('notas', (84, 91))))
    if tipo == 'bip': return S.bip(c.get('f', 1320), d or .09)
    if tipo == 'burbujas': return S.burbujas(d or 1.6)
    if tipo == 'trazo': return trazo(d or .8)
    if tipo == 'alerta': return alerta()
    if tipo == 'error': return error()
    if tipo == 'check': return check()
    if tipo == 'subida': return ascenso(d or .35)
    if tipo == 'ascenso': return ascenso(d or 1.2)
    if tipo == 'brillo': return S.brillo(max(d or 1.0, .6))
    if tipo == 'latido': return latido()
    if tipo == 'agua': return agua(d or 1.0)
    if tipo == 'electrico': return electrico(d or .5)
    if tipo == 'pesa': return pesa()
    if tipo == 'alarma': return alarma()
    if tipo == 'motor': return motor(d or 1.3)
    if tipo == 'nitro': return nitro(d or 1.0)
    if tipo == 'papel': return papel()
    if tipo == 'camara': return camara()
    if tipo == 'rodar': return rodar(d or 1.0)
    if tipo == 'swing': return swing(d or .45)
    if tipo == 'caida': return caida(d or .8)
    if tipo == 'moneda': return S.moneda()
    if tipo == 'clic': return S.clic()
    if tipo == 'boing': return S.boing()
    print('  aviso: efecto desconocido', tipo, '→ pop'); return S.pop(900)


# ---------- música ----------
def musica(dur, escenas, estilo):
    bpm, tonica, prog, semilla = estilo
    r = np.random.default_rng(semilla)
    n = int(dur * SR) + SR * 3
    L, R = np.zeros(n), np.zeros(n)          # batería y bajo
    PL, PR = np.zeros(n), np.zeros(n)        # colchón (se filtra entero)
    A = np.zeros(n)                          # arpegio y motivo (se filtra entero)
    tiempo = 60 / bpm; compas = 4 * tiempo; paso = tiempo / 4
    ids = [e['id'] for e in escenas]; t0s = [e['t0'] for e in escenas]
    t_drop = t0s[1] if len(t0s) > 1 else 3.0
    t_final = t0s[ids.index('final')] if 'final' in ids else dur - 8

    def seccion(t):
        i = max(k for k in range(len(t0s)) if t0s[k] <= t + 1e-6) if t >= t0s[0] else 0
        e = escenas[i]
        if e['id'] == 'gancho' or i == 0: return 'intro'
        if e['id'] == 'final': return 'final'
        if e.get('tema') == 'rojo': return 'tension'
        return 'lleno' if i % 2 == 0 else 'medio'

    acordes = [[tonica + g + x for x in ((0, 3, 7) if q == 0 else (0, 4, 7))] for g, q in PROGRESIONES[prog]]
    bajos = [tonica - 24 + g for g, _ in PROGRESIONES[prog]]
    patron_arp = [int(v) for v in r.integers(0, 4, 16)]; patron_arp[0] = 0
    motivo = [(int(r.choice(PENTA)) if r.random() < .62 else None) for _ in range(32)]
    motivo[0] = 12; motivo[16] = 7
    bajo_pat = [0, 6, 10] if r.random() < .5 else [0, 3, 10, 14]

    def ambos(clip, t, db=0.0, pan=0.0):
        pon(L, clip * (1 - max(0, pan)), t, db); pon(R, clip * (1 + min(0, pan)), t, db)

    tb, c = 0.0, 0
    while tb < dur:
        ac, bajo = acordes[c % 4], bajos[c % 4]
        cl, cr = colchon(ac, compas + .3)
        sec0 = seccion(tb + .01)
        vpad = {'intro': .5, 'tension': .8, 'medio': .7, 'lleno': .85, 'final': 1.0}[sec0]
        pon(PL, cl * vpad, tb); pon(PR, cr * vpad, tb)
        for k in range(16):
            t = tb + k * paso
            if t >= dur - .3: break
            s = seccion(t + .01)
            hueco = t_final - .32 <= t < t_final            # medio tiempo de silencio antes del frasco
            if hueco: continue
            if s == 'intro':
                if k in (0, 8): ambos(bombo(.8), t)
                if k in (0, 8): ambos(ocho(bajo, .6, .8), t)
                if k % 2 == 0: ambos(hat(.6 if k % 4 else .35), t, pan=.3)
                pon(A, pluck(ac[patron_arp[k] % 3] + 12 * (patron_arp[k] // 3), .2, .5), t)
            elif s == 'tension':
                if k == 0: ambos(bombo(.95), t)
                if k in (0, 6, 10): ambos(ocho(bajo, .45, .85), t)
                if k == 8: ambos(palmas(.55), t)
                if k % 2 == 0: ambos(hat(.5), t, pan=.35)
                if k in (3, 11): ambos(hat(.35, .03), t, pan=-.3)
                if k % 4 == 0: pon(A, pluck(ac[0] + 12, .3, .45), t)
            else:
                lleno = s in ('lleno', 'final')
                if k in (0, 8) or (lleno and k in (6, 10)) or (s == 'final' and k == 14 and c % 2): ambos(bombo(), t)
                if k in bajo_pat: ambos(ocho(bajo, .7), t)
                if k in (4, 12): ambos(palmas(1.0 if lleno else .8), t)
                if k % 2 == 0: ambos(hat(1.0 if k % 4 == 2 else .6), t, pan=.35)
                if lleno and k % 2 == 1: ambos(hat(.45, .03), t, pan=-.3)
                if lleno and k in (2, 10): ambos(abierto(.8), t, pan=-.2)
                if lleno and k in (14, 15) and c % 2 == 1:
                    for j in range(3): ambos(hat(.7, .03), t + j * paso / 3, pan=.35)
                pon(A, pluck(ac[patron_arp[k] % 3] + 12 * (patron_arp[k] // 3), .2, .8 if lleno else .6), t)
                if s == 'final' and motivo[(c % 2) * 16 + k] is not None:
                    pon(A, lead(tonica + 12 + motivo[(c % 2) * 16 + k], paso * 2.2, .9), t)
        tb += compas; c += 1
    # platillos y riser en el drop y antes del frasco
    for tc in (t_drop, t_final):
        ambos(platillo(), tc); ambos(ascenso(min(1.4, max(.6, tc - .3))), tc - min(1.4, max(.6, tc - .3)), -4)
    # filtros: el colchón siempre oscuro; arpegio cerrado en el gancho y abierto después (barrido de 0.8 s)
    PL, PR = lp(PL, 900) * .05, lp(PR, 900) * .05
    cerr, abie = lp(A, 700), lp(A, 3200)
    k = np.clip((np.arange(n) / SR - (t_drop - .8)) / .8, 0, 1)
    A = (cerr * (1 - k) + abie * k) * .16
    L = L + PL + A; R = R + PR + A
    m = int(1.6 * SR); fin = int(dur * SR)
    for x in (L, R):
        x[fin - m:fin] *= np.linspace(1, 0, m) ** 1.5; x[fin:] = 0
    return L[:fin], R[:fin]


def guardar(ruta, L, R):
    x = np.clip(np.stack([L, R], 1), -1, 1)
    with wave.open(ruta, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype(np.int16).tobytes())


def mezclar(video):
    A = os.path.join(SERIE, video, 'audio')
    C = json.load(open(os.path.join(A, 'cues.json')))
    dur = C['duracion']; n = int(dur * SR)
    # los videos POV no tienen locución: solo música y efectos (la música no baja porque no hay voz)
    # «Esqueleto voz» en toda la serie; el teaser T01 tiene además una versión con DULA PRO (t01-…-dula)
    ruta_voz = next((os.path.join(A, f) for f in ('locucion-esqueleto.mp3', 'locucion-dulapro.mp3') if os.path.exists(os.path.join(A, f))), os.path.join(A, 'locucion-esqueleto.mp3'))
    voz = S.carga(ruta_voz) if os.path.exists(ruta_voz) else np.zeros(n)
    voz = voz / (np.abs(voz).max() + 1e-9) * .9
    vz = np.pad(voz, (0, max(0, n - len(voz))))[:n]
    fxL, fxR = np.zeros(n, np.float32), np.zeros(n, np.float32)
    for c in C['cues']:
        clip = efecto(c); pan = c.get('pan', 0.0)
        pon(fxL, clip * (1 - max(0, pan)), c['t'], c['db']); pon(fxR, clip * (1 + min(0, pan)), c['t'], c['db'])
    mL, mR = musica(dur, C['escenas'], ESTILOS[video[:3]])
    # la música baja hasta 12 dB cuando habla la voz; los efectos, 4 dB
    env = np.sqrt(np.convolve(vz ** 2, np.ones(int(.12 * SR)) / int(.12 * SR), 'same')); env = env / (env.max() + 1e-9)
    k = int(.15 * SR)
    duck = np.convolve(10 ** (-12 * np.clip(env * 4, 0, 1) / 20), np.ones(k) / k, 'same')
    dfx = np.convolve(10 ** (-4 * np.clip(env * 4, 0, 1) / 20), np.ones(k) / k, 'same')
    mus = .4
    L = vz + fxL * dfx * .9 + mL * duck * mus; R = vz + fxR * dfx * .9 + mR * duck * mus
    pico = max(np.abs(L).max(), np.abs(R).max()); g = 1 / max(1.0, pico / .95)
    guardar(os.path.join(A, 'mezcla.wav'), L * g, R * g)
    # versión sin música (voz + efectos) para poner encima un sonido en tendencia desde la app
    L2 = vz + fxL * dfx * .9; R2 = vz + fxR * dfx * .9
    p2 = max(np.abs(L2).max(), np.abs(R2).max()); guardar(os.path.join(A, 'mezcla-sin-musica.wav'), L2 / max(1.0, p2 / .95), R2 / max(1.0, p2 / .95))
    rms = lambda a: 20 * np.log10(np.sqrt(np.mean(a ** 2)) + 1e-9)
    print(f'{video}: {dur:.2f} s, {len(C["cues"])} efectos, voz {rms(vz):.1f} dB, música {rms(mL * duck * mus):.1f} dB, '
          f'efectos {rms(fxL * dfx * .9):.1f} dB, pico {pico:.2f}')


if __name__ == '__main__':
    for v in sys.argv[1:]: mezclar(v.rstrip('/').split('/')[-1])
