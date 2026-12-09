"""Sonido del anuncio «servicio nocturno»: voz de DULA PRO + música de cajita + grillos + efectos cómicos.

Uso: python3 nocturno/comun/sonido.py redes|sala [v1|v2]   (por omisión v1)
Lee nocturno/<versión>/audio/locucion-dulapro-<v>.mp3 y tiempos-dulapro-<v>.json (los mismos tiempos que usa la animación)
y escribe nocturno/<versión>/audio/efectos-<v>.wav y mezcla-<v>.wav.
v2: la toma nueva que dice «el señor Rodrigo» (redes: 4 de diciembre; sala: 9 de diciembre de 2026).
Todo se sintetiza aquí, salvo el tic-tac del reloj (biblioteca gratuita de Fish Audio, comun/efectos/reloj-tictac.mp3).
La música es una canción de cuna original (no es una melodía conocida): cajita de música en la recámara y la misma
melodía, más rápida y alegre, en la calle. Baja sola cuando habla Ania.
"""
import json, os, re, subprocess, sys, unicodedata, wave
import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.dirname(AQUI); SR = 44100
rng = np.random.default_rng(11)


def carga(ruta, desde=0.0, dur=None):
    cmd = ['ffmpeg', '-v', 'error', '-ss', str(desde), '-i', ruta] + (['-t', str(dur)] if dur else []) + ['-ac', '1', '-ar', str(SR), '-f', 's16le', '-']
    return np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.int16).astype(np.float32) / 32768


def pon(pista, clip, t, db=0.0, ent=0.0, sal=0.0):
    clip = clip.astype(np.float32) * 10 ** (db / 20); n = len(clip)
    if ent: k = min(n, int(ent * SR)); clip[:k] *= np.linspace(0, 1, k)
    if sal: k = min(n, int(sal * SR)); clip[-k:] *= np.linspace(1, 0, k)
    i = int(t * SR)
    if i < 0: clip = clip[-i:]; i = 0
    j = min(len(pista), i + len(clip)); pista[i:j] += clip[:j - i]


T_ = lambda d: np.arange(int(d * SR)) / SR
midi = lambda m: 440 * 2 ** ((m - 69) / 12)


# ---------- efectos ----------
def golpe(f0=90, d=.3): t = T_(d); return np.sin(2 * np.pi * np.cumsum(f0 * (1 - .55 * t / d)) / SR) * np.exp(-t * 14)
def boing(d=.45, f=300): t = T_(d); fr = f + 160 * np.sin(2 * np.pi * 12 * t) * np.exp(-5 * t) + 120 * t; return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-6 * t) * .7
def pop(f=900, d=.12): t = T_(d); fr = f * (1 + 1.2 * t / d); return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 30) * .8
def whoosh(d=.5, sube=True):
    t = T_(d); n = rng.standard_normal(len(t)); k = 6 + 30 * (t / d if sube else 1 - t / d)
    out = np.zeros_like(n); a = 0.0
    for i in range(len(n)): c = 1 / k[i]; a += c * (n[i] - a); out[i] = a   # paso bajo que se abre o se cierra
    return out * np.sin(np.pi * t / d) ** 1.5 * 2.2
def frenon(d=.45): t = T_(d); n = rng.standard_normal(len(t)); s = np.sin(2 * np.pi * np.cumsum(1300 - 700 * t / d) / SR); return (n * .25 + s * .5) * np.exp(-t * 3) * np.minimum(1, t / .02) * .6
def campanita(notas=(84, 88, 91), d=1.2, sep=.09):
    out = np.zeros(int((d + sep * len(notas)) * SR))
    for k, m in enumerate(notas):
        t = T_(d); f = midi(m); s = (np.sin(2 * np.pi * f * t) + .4 * np.sin(2 * np.pi * 2.76 * f * t) * np.exp(-t * 6)) * np.exp(-t * 4) * .35
        i = int(k * sep * SR); out[i:i + len(s)] += s
    return out
def timbre():
    out = np.zeros(int(1.7 * SR))
    for t0, f, d in ((0, 659.3, .8), (.36, 523.3, 1.3)):
        t = T_(d); s = (np.sin(2 * np.pi * f * t) + .3 * np.sin(2 * np.pi * 2 * f * t)) * np.exp(-t * 3.2) * .4
        i = int(t0 * SR); out[i:i + len(s)] += s
    return out
def brillo(d=1.0):
    out = np.zeros(int(d * SR))
    for k in range(7):
        f = midi(96 + [0, 4, 7, 12, 7, 12, 16][k]); t = T_(.35); s = np.sin(2 * np.pi * f * t) * np.exp(-t * 12) * .25
        i = int(k * .07 * SR); out[i:i + len(s)] += s
    return out


def grillos(dur, seed=3):
    """Ambiente de noche: dos grillos que cantan a ratos (chirridos de 4 pulsos a 4.4 y 5.1 kHz)."""
    out = np.zeros(int(dur * SR)); r = np.random.default_rng(seed)
    for f, nivel in ((4400, .5), (5100, .35)):
        t0 = r.uniform(0, .5)
        while t0 < dur:
            for p in range(4):
                t = T_(.035); s = np.sin(2 * np.pi * f * t) * np.sin(np.pi * t / .035) * nivel
                i = int((t0 + p * .05) * SR); j = min(len(out), i + len(s))
                if j > i: out[i:j] += s[:j - i]
            t0 += r.uniform(.55, 1.1)
    return out * .5


# ---------- música: canción de cuna original para cajita de música (3/4) ----------
MELODIA = [69, 72, 69, 67, 65, 67, 69, 72, 77, 76, None, None, 74, 72, 69, 70, 69, 67, 69, 67, 64, 65, None, None]
BAJOS = [53, 48, 53, 48, 46, 43, 48, 41]
def nota_caja(f, d=1.6, v=.3):
    t = T_(d); s = np.sin(2 * np.pi * f * t) + .45 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 3) + .2 * np.sin(2 * np.pi * 3.01 * f * t) * np.exp(-t * 6)
    return s * np.exp(-t * 2.6) * np.minimum(1, t / .004) * v
def musica(dur, pulso=.62, alegre=False):
    out = np.zeros(int(dur * SR) + SR * 3); t, k = 0.0, 0
    while t < dur:
        m = MELODIA[k % len(MELODIA)]
        if m is not None: pon(out, nota_caja(midi(m + (12 if alegre else 0)), 1.4, .3), t)
        if k % 3 == 0:
            b = BAJOS[(k // 3) % len(BAJOS)]; pon(out, nota_caja(midi(b + 12), 1.8, .22), t)
            if alegre: pon(out, nota_caja(midi(b + 19), .9, .1), t + pulso)
        t += pulso; k += 1
    return out[:int(dur * SR)]


# ---------- tiempos (mismo criterio que T() del motor) ----------
def tiempos(v, ver='v1'):
    D = json.load(open(os.path.join(RAIZ, v, 'audio', f'tiempos-dulapro-{ver}.json')))
    norm = lambda w: re.sub(r'[^a-z0-9]', '', ''.join(c for c in unicodedata.normalize('NFD', w.lower()) if unicodedata.category(c) != 'Mn'))
    def T(esc, w, n=1):
        k, c = norm(w), 0
        for p in D['palabras']:
            if p['escena'] == esc and norm(p['w']).startswith(k):
                c += 1
                if c == n: return p['t0']
        raise KeyError((esc, w))
    inicio = lambda esc: next(p['t0'] for p in D['palabras'] if p['escena'] == esc)
    return D, T, inicio


def redes(fx, mus, T, inicio, DUR):
    hasta, dijo, ya, hora, claro = inicio('borrego'), T('borrego', 'dijo'), T('borrego', 'ya'), inicio('hora'), T('hora', 'claro')
    ZOOM, CALLE = hora + .25, claro + .5
    farm, cons, de, c100, med, cuestan, noche2, cierre, estamos = T('servicio', 'farmacia', 2), T('precios', 'consulta'), T('precios', 'de'), T('precios', '100'), inicio('medicinas'), T('medicinas', 'cuestan'), T('medicinas', 'noche'), inicio('cierre'), T('cierre', 'estamos')
    CAR, FIN = med - .1, cierre - .1
    # música: cuna en la recámara, alegre en la calle
    pon(mus, musica(CALLE + .4, .62), 0, -3, ent=.05, sal=.5)
    pon(mus, musica(DUR - CALLE, .42, True), CALLE, -6, ent=.3, sal=1.0)
    pon(fx, grillos(CALLE + .3, 3), 0, -12, sal=.4); pon(fx, grillos(DUR - CALLE, 5), CALLE, -16, ent=.4, sal=.8)
    tic = carga(os.path.join(AQUI, 'efectos', 'reloj-tictac.mp3'), 0, CALLE)
    pon(fx, tic[:int((ZOOM - .1) * SR)], 0, -20, sal=.3); pon(fx, tic[int(ZOOM * SR):], ZOOM, -9, ent=.1, sal=.3)
    for c in (.1, .48, .86): pon(fx, boing(.4, 330), c - .22, -14); pon(fx, pop(1000 + 200 * c), c, -12)
    pon(fx, frenon(), hasta + .5, -12); pon(fx, pop(1250), hasta + .9, -10)
    pon(fx, whoosh(.35), dijo, -12); pon(fx, golpe(80, .3), ya, -6); pon(fx, boing(.6, 220), ya + .05, -12)
    pon(fx, whoosh(.8), ZOOM, -10); pon(fx, campanita(), claro - .05, -8); pon(fx, whoosh(.45, False), CALLE - .1, -10)
    pon(fx, pop(800), T('servicio', 'medico') - .05, -12); pon(fx, pop(950), farm - .05, -12); pon(fx, timbre(), farm + .4, -13)
    pon(fx, pop(700), cons - .15, -11); pon(fx, pop(850), de - .05, -11); pon(fx, golpe(70, .3), c100, -6)
    pon(fx, whoosh(.4), CAR, -12); pon(fx, golpe(110, .2), CAR + .45, -9); pon(fx, pop(1100), cuestan - .1, -11); pon(fx, whoosh(.6), noche2 - .35, -14)
    pon(fx, brillo(), FIN + .1, -10); pon(fx, timbre(), FIN + .3, -16); pon(fx, pop(900), estamos - .1, -10); pon(fx, campanita((77, 81, 84, 89), 1.6, .12), DUR - 1.6, -10)


def sala(fx, mus, T, inicio, DUR):
    n348, detuvo, miro, dijo, ya, quien, nos = T('borrego', '348'), T('borrego', 'detuvo'), T('borrego', 'miro'), T('borrego', 'dijo'), T('borrego', 'ya'), T('hora', 'quien'), inicio('servicio')
    tos, dormir1 = T('gancho', 'tos'), T('gancho', 'dormir')
    ZOOM, CALLE = quien - .1, nos + .35
    medico, dia, noche, madrugada, farm, llegada, pantuflas, borreguitos = T('servicio', 'medico'), T('servicio', 'dia'), T('servicio', 'noche'), T('servicio', 'madrugada'), T('servicio', 'farmacia', 2), inicio('llegada'), T('llegada', 'pantuflas'), T('llegada', 'borreguitos')
    PRE, consulta, servicio, c100 = inicio('precios') - .2, T('precios', 'consulta'), T('precios', 'servicio'), T('precios', '100')
    marcas = [T('precios', '830'), T('precios', '1150'), T('precios', '1150', 2), T('precios', '830', 2)]
    MED, cuestan, noche2, ni = inicio('medicinas') - .15, T('medicinas', 'cuestan'), T('medicinas', 'noche'), T('medicinas', 'ni')
    AVI, emergencia = inicio('aviso') - .15, T('aviso', 'emergencia')
    SALE, medicina, aDormir, borre2, tambien = inicio('final') - .1, T('final', 'medicina'), T('final', 'dormir'), T('final', 'borreguitos'), T('final', 'tambien')
    CAMA, FIN, medico3, estamos = medicina + .9, inicio('cierre') - .25, T('cierre', 'medico'), T('cierre', 'estamos')
    # música: cuna en la recámara, alegre en la calle, cuna otra vez al dormir y alegre en el cierre
    pon(mus, musica(CALLE + .4, .62), 0, -3, ent=.05, sal=.5)
    pon(mus, musica(CAMA - CALLE + .3, .42, True), CALLE, -6, ent=.3, sal=.6)
    pon(mus, musica(FIN - CAMA + .4, .62), CAMA, -3, ent=.3, sal=.5)
    pon(mus, musica(DUR - FIN, .42, True), FIN, -6, ent=.3, sal=1.2)
    pon(fx, grillos(CALLE + .3, 3), 0, -12, sal=.4); pon(fx, grillos(CAMA - CALLE, 5), CALLE, -17, ent=.4, sal=.5)
    pon(fx, grillos(FIN - CAMA + .3, 7), CAMA, -12, ent=.3, sal=.4); pon(fx, grillos(DUR - FIN, 8), FIN, -17, ent=.4, sal=1.0)
    tic = carga(os.path.join(AQUI, 'efectos', 'reloj-tictac.mp3'), 0, 30)
    pon(fx, tic[:int((ZOOM - .1) * SR)], 0, -21, sal=.3); pon(fx, tic[int(ZOOM * SR):int((CALLE + .2) * SR)], ZOOM, -9, ent=.1, sal=.3)
    pon(fx, tic[:int((FIN - CAMA) * SR)], CAMA, -22, ent=.3, sal=.3)
    for c in (.1, .48, .86): pon(fx, boing(.4, 330), c - .22, -14); pon(fx, pop(1000 + 200 * c), c, -12)
    cae = tos - .2; pon(fx, boing(.7, 420), cae, -10); pon(fx, golpe(70, .3), cae + .5, -10)
    pon(fx, frenon(), detuvo - .1, -11); pon(fx, pop(1250), n348, -10); pon(fx, golpe(140, .12), miro, -16); pon(fx, golpe(140, .12), miro + .22, -16)
    pon(fx, whoosh(.35), dijo + .1, -12); pon(fx, golpe(80, .3), ya, -6); pon(fx, boing(.6, 220), ya + .05, -12)
    pon(fx, whoosh(1.0), ZOOM, -11); pon(fx, campanita(), nos - .05, -8); pon(fx, whoosh(.45, False), CALLE - .1, -10)
    pon(fx, pop(800), medico - .05, -12); pon(fx, whoosh(.5), dia - .2, -16); pon(fx, whoosh(.5, False), noche - .2, -16); pon(fx, brillo(), madrugada - .1, -12); pon(fx, pop(950), farm - .05, -12)
    pon(fx, pop(1100), pantuflas - .35, -11); pon(fx, boing(.5, 360), pantuflas, -14); pon(fx, timbre(), borreguitos + 1.2, -13)
    pon(fx, whoosh(.5), PRE, -12); pon(fx, pop(700), consulta - .15, -11); pon(fx, pop(850), servicio - .1, -11); pon(fx, golpe(70, .3), c100, -7)
    for m in marcas: pon(fx, pop(1500, .06), m, -16)
    pon(fx, whoosh(.4), MED, -12); pon(fx, golpe(110, .2), MED + .45, -9); pon(fx, pop(1100), cuestan - .1, -11); pon(fx, whoosh(.6), noche2 - .35, -14); pon(fx, brillo(), ni - .05, -10)
    pon(fx, pop(800), AVI + .15, -12); pon(fx, pop(900), emergencia - .3, -11)
    pon(fx, timbre(), SALE + .2, -14); pon(fx, whoosh(.5, False), CAMA - .1, -12); pon(fx, golpe(900, .03), aDormir, -12)
    for k, t0 in enumerate((borre2 - .3, borre2 - .05, tambien + .2)): pon(fx, boing(.4, 380 + 30 * k), t0, -15)
    pon(fx, brillo(), FIN + .2, -10); pon(fx, pop(900), medico3 - .1, -11); pon(fx, pop(1000), estamos - .1, -10); pon(fx, campanita((77, 81, 84, 89), 1.6, .12), DUR - 1.8, -10)


def main():
    v = sys.argv[1]; ver = sys.argv[2] if len(sys.argv) > 2 else 'v1'; A = os.path.join(RAIZ, v, 'audio')
    D, T, inicio = tiempos(v, ver)
    voz = carga(os.path.join(A, f'locucion-dulapro-{ver}.mp3')); voz = voz / (np.abs(voz).max() + 1e-9) * .89
    DUR = {'redes': 32.2, 'sala': 101.4 if ver == 'v1' else 97.6}[v]          # sala v2: voz nueva con «señor Rodrigo»
    fx = np.zeros(int(DUR * SR), np.float32); mus = np.zeros_like(fx)
    {'redes': redes, 'sala': sala}[v](fx, mus, T, inicio, DUR)
    vz = np.pad(voz, (0, max(0, len(fx) - len(voz))))[:len(fx)]
    # la música baja hasta 9 dB cuando habla Ania
    env = np.sqrt(np.convolve(vz ** 2, np.ones(int(.12 * SR)) / int(.12 * SR), 'same')); env = env / (env.max() + 1e-9)
    duck = 10 ** (-9 * np.clip(env * 4, 0, 1) / 20); k = int(.15 * SR); duck = np.convolve(duck, np.ones(k) / k, 'same')
    mez = vz + fx + mus * duck * .44
    mez = mez / max(1.0, np.abs(mez).max() / .95)
    for nombre, x in ((f'efectos-{ver}.wav', fx + mus * .44), (f'mezcla-{ver}.wav', mez)):
        with wave.open(os.path.join(A, nombre), 'wb') as w:
            w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes())
    print('listo', v, ver, round(len(mez) / SR, 2), 's')


if __name__ == '__main__':
    main()
