"""Mezcla la locución de DULA PRO con efectos suaves, al estilo de las referencias R5–R8 (voz más efectos, sin música).

Uso: python3 mezclar.py  (desde cualquier carpeta). Escribe efectos-v1.wav y mezcla-dulapro-v1.wav junto a este archivo.
Todos los efectos se sintetizan aquí (burbujas, pops, barridos, destellos, «ding»), así que no gastan créditos.
Los tiempos salen de tiempos-dulapro-v1.json y siguen a la animación (progela/animacion/index.html).
"""
import json, os, subprocess, unicodedata, wave
import numpy as np

D = os.path.dirname(os.path.abspath(__file__)); SR = 44100; DUR = 44.5
rng = np.random.default_rng(11)
TIEMPOS = json.load(open(os.path.join(D, 'tiempos-dulapro-v1.json')))
norm = lambda w: ''.join(c for c in unicodedata.normalize('NFD', w.lower()) if c.isalnum() and not unicodedata.combining(c))


def T(esc, w, n=1):
    c = 0
    for p in TIEMPOS['palabras']:
        if p['escena'] == esc and norm(p['w']).startswith(norm(w)):
            c += 1
            if c == n: return p['t0']
    raise KeyError((esc, w))
inicio = lambda esc: next(p['t0'] for p in TIEMPOS['palabras'] if p['escena'] == esc)


def carga(nombre):
    cmd = ['ffmpeg', '-v', 'error', '-i', os.path.join(D, nombre), '-ac', '1', '-ar', str(SR), '-f', 's16le', '-']
    return np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.int16).astype(np.float32) / 32768


def pon(pista, clip, t, db=0.0):
    clip = clip * 10 ** (db / 20); i = int(t * SR); j = min(len(pista), i + len(clip))
    if j > i: pista[i:j] += clip[:j - i]


tt = lambda d: np.arange(int(d * SR)) / SR
def suave(x, n): return np.convolve(x, np.ones(n) / n, 'same')                      # paso bajo sencillo
def env(t, a=.005, r=.05, d=None): d = d or t[-1]; return np.minimum(1, np.minimum(t / a, np.maximum(0, d - t) / r))
def burbuja(f=520, d=.09):                                                          # pop de burbuja: tono que sube rápido
    t = tt(d); f_ = f * (1 + 1.6 * t / d); return np.sin(2 * np.pi * np.cumsum(f_) / SR) * np.exp(-t * 38) * .8
def pop(f=420, d=.12):                                                              # aparición de una etiqueta
    t = tt(d); f_ = f * (1.5 - .5 * t / d); return np.sin(2 * np.pi * np.cumsum(f_) / SR) * np.exp(-t * 30) * env(t, .002, .02)
def clic(d=.02):
    t = tt(d); return np.diff(rng.standard_normal(len(t)), prepend=0) * np.exp(-t * 300) * .35
def barrido(d=.55, sube=True):                                                      # «whoosh»: ruido filtrado que crece y se va
    t = tt(d); x = rng.standard_normal(len(t)); k = 1 - t / d if sube else t / d
    lo, hi = suave(x, 6), suave(x, 30); y = hi + (lo - hi) * (k if sube else 1 - k)
    return y * np.sin(np.pi * t / d) ** 2 * .9
def ding(f=1320, d=1.0, a=.5):
    t = tt(d); return (np.sin(2 * np.pi * f * t) + .35 * np.sin(2 * np.pi * 2 * f * t) + .12 * np.sin(2 * np.pi * 3.01 * f * t)) * np.exp(-t * 4.5) * env(t, .003, .1) * a
def acorde(fs=(784, 988, 1175), sep=.07, d=1.3): o = np.zeros(int((d + sep * len(fs)) * SR)); [pon(o, ding(f, d, .32), i * sep) for i, f in enumerate(fs)]; return o
def deslizar(f0=1100, f1=300, d=.8):                                                # silbato que baja (la cápsula se desliza)
    t = tt(d); f = f0 * (f1 / f0) ** (t / d); return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(t, .02, .15) * .45
def zumbido(d=.9, f=110):                                                           # la capa sellada se enciende
    t = tt(d); return (np.sin(2 * np.pi * f * t) + .5 * np.sin(2 * np.pi * 2 * f * t) + .25 * np.sin(2 * np.pi * 3 * f * t)) * np.sin(np.pi * t / d) ** 2 * .5
def chapoteo(d=.45):                                                                # la cápsula se abre y suelta el líquido
    t = tt(d); return suave(rng.standard_normal(len(t)), 18) * np.exp(-t * 9) * 1.6
def brillo(d=.7, n=7):                                                              # destellos agudos
    o = np.zeros(int(d * SR))
    for i in range(n): pon(o, ding(2000 + 1400 * rng.random(), .35, .18), i * d / (n + 1))
    return o
def destello(d=.5):                                                                 # destello de color
    t = tt(d); x = rng.standard_normal(len(t)); return (x - suave(x, 4)) * np.exp(-t * 7) * env(t, .01, .1) * .7 + ding(1760, .5, .25)[:len(t)]
def tic(): t = tt(.03); return np.sin(2 * np.pi * 2400 * t) * np.exp(-t * 220) * .4
def toc(): t = tt(.12); return (np.sin(2 * np.pi * 180 * t) * np.exp(-t * 40) + clic(.12)) * .8   # la tableta cae
def no(): o = np.zeros(int(.32 * SR)); pon(o, pop(260, .12), 0); pon(o, pop(200, .14), .14); return o


tm = dict(burb=T('gancho', 'burbujitas'), gel=T('gancho', 'gel'), no=T('gancho', 'no'), es=T('gancho', 'es'), bon=T('gancho', 'bonitas'),
          dentro=inicio('dentro'), polvo=T('dentro', 'polvo'), disu=T('dentro', 'disuelto'), sell=T('dentro', 'sellado'),
          carrera=inicio('carrera'), tab=T('carrera', 'tableta'), desh=T('carrera', 'deshacerse'), la=T('carrera', 'la'), abre=T('carrera', 'abre'), listo=T('carrera', 'listo'),
          dato=inicio('dato'), estudio=T('dato', 'estudio'), analg=T('dato', 'analgesico'), caps=T('dato', 'capsula'), menos=T('dato', 'menos'), tab2=T('dato', 'tableta'),
          escudo=inicio('escudo'), capa=T('escudo', 'capa'), sellada=T('escudo', 'sellada'), aire=T('escudo', 'aire'), hum=T('escudo', 'humedad'), sabor=T('escudo', 'sabor'), lisita=T('escudo', 'lisita'), traga=T('escudo', 'traga'),
          prog=inicio('progela'), progela=T('progela', 'progela'), lab=T('progela', 'laboratorio'), exp=T('progela', 'experto'), caps2=T('progela', 'capsulas'),
          cierre=inicio('cierre'), estamos=T('cierre', 'estamos'), consulta=T('cierre', 'consulta'), medico=T('cierre', 'medico'))
Z1, B2, W3, FL, P6, L7 = tm['dentro'] - .45, tm['carrera'] - .38, tm['dato'] - .12, tm['escudo'] - .22, tm['prog'] - .08, tm['cierre'] - .3

voz = carga('locucion-dulapro-v1.mp3'); voz = voz / (np.abs(voz).max() + 1e-9) * .89
fx = np.zeros(int(DUR * SR), np.float32)
# 1. gancho
pon(fx, pop(380, .16), .0, -16); pon(fx, brillo(.5, 4), .05, -22); pon(fx, burbuja(700), .12, -18)        # aparece la cápsula y el «?»
for i in range(8): pon(fx, burbuja(560 + 70 * i), tm['burb'] - .12 + i * .06, -20)                      # burbujitas
t = tt(.5); pon(fx, np.sin(2 * np.pi * np.cumsum(220 + 90 * np.sin(2 * np.pi * 9 * t) * np.exp(-5 * t)) / SR) * np.exp(-4 * t) * .6, tm['gel'], -18)   # gel que tiembla
pon(fx, pop(500), tm['es'] - .08, -18); pon(fx, barrido(.2, False), tm['bon'] + .1, -22)               # «¿por bonitas?» tachado
pon(fx, barrido(.65, True), Z1 - .05, -14); pon(fx, chapoteo(.35), tm['dentro'] - .15, -18)              # zoom a través de la cápsula
# 2. por dentro
for k in range(26): pon(fx, burbuja(380 + 500 * rng.random(), .07), tm['dentro'] + .1 + k * .16 + .08 * rng.random(), -27)
pon(fx, pop(450), tm['dentro'] + .05, -19); pon(fx, no(), tm['polvo'], -16)
pon(fx, pop(520), tm['disu'] - .15, -18); pon(fx, pop(600), tm['sell'] - .1, -18); pon(fx, zumbido(.6, 150), tm['sell'] - .3, -20)
pon(fx, barrido(.5, False), B2, -14)
# 3. carrera
pon(fx, pop(480), tm['carrera'] - .1, -19); pon(fx, pop(560), tm['carrera'] + .02, -19)
pon(fx, barrido(.25), tm['tab'] - .12, -24); pon(fx, toc(), tm['tab'] - .12 + .385, -12)                # cae la tableta
for k in range(22): pon(fx, clic(.02), tm['desh'] - .1 + k * .19 + .1 * rng.random(), -18)               # se agrieta poco a poco
pon(fx, barrido(.25), tm['la'] - .1, -24); pon(fx, burbuja(300, .14), tm['la'] - .1 + .385, -14)       # cae la cápsula
pon(fx, chapoteo(), tm['abre'] - .05, -14); [pon(fx, burbuja(500 + 90 * i, .06), tm['abre'] + .02 + i * .05, -20) for i in range(6)]
pon(fx, acorde((1047, 1319, 1568), .06, 1.0), tm['listo'] - .05, -14)                                   # ¡listo!
pon(fx, barrido(.45, True), W3, -14)
# 4. el dato
pon(fx, pop(500), tm['estudio'] - .1, -18); pon(fx, pop(430), tm['analg'] - .2, -20); pon(fx, pop(470), tm['analg'] - .05, -20)
d = tm['tab2'] - tm['caps'] + .15
for k in range(int(d / .25)): pon(fx, tic(), tm['caps'] - .1 + k * .25, -22)                             # el reloj avanza
pon(fx, ding(1568, .8, .4), tm['caps'] - .1 + 30 / 75 * d, -15); pon(fx, ding(1175, .8, .4), tm['caps'] - .1 + d, -17)
pon(fx, acorde((880, 1109, 1319), .05, .8), tm['menos'] + .05, -17)
pon(fx, destello(), FL, -13)
# 5. la capa sellada
pon(fx, zumbido(1.0, 110), tm['capa'] - .2, -16); pon(fx, pop(520), tm['sellada'] - .1, -19)
for i in range(6):
    pon(fx, ding(2100 + 120 * i, .25, .3), tm['aire'] - .25 + i * .1 + .45 * 1.4, -20)                    # el aire rebota
    pon(fx, burbuja(900 + 80 * i, .08), tm['hum'] - .25 + i * .1 + .45 * 1.4, -19)                        # la humedad rebota
pon(fx, pop(480), tm['aire'] + .25, -20); pon(fx, pop(540), tm['hum'] + .25, -20); pon(fx, pop(600), tm['sabor'] - .1, -19)
pon(fx, brillo(.6, 5), tm['lisita'] - .05, -16); pon(fx, deslizar(), tm['traga'] - .08, -15)
# 6. Progela
for i in range(14): tc = P6 + .5 + i * .05 + .1 * rng.random(); pon(fx, clic(.025), tc, -16); pon(fx, tic(), tc, -22)   # llueven cápsulas
for i in range(7): pon(fx, pop(400 + 60 * i, .1), tm['progela'] - .12 + i * .045, -21)
pon(fx, pop(500), tm['lab'] - .1, -19); pon(fx, pop(560), tm['exp'] - .1, -19)
for i in range(12): pon(fx, burbuja(600 + 40 * i, .05), tm['caps2'] - .1 + i * .04, -25)
# 7. cierre
pon(fx, barrido(.5, False), L7, -18); pon(fx, pop(420, .16), tm['cierre'] - .05, -16); pon(fx, pop(520), tm['cierre'] + .1, -19)
pon(fx, acorde((784, 988, 1175, 1568), .07, 1.4), tm['estamos'] - .08, -13); pon(fx, pop(560), tm['consulta'] - .08, -19)

mez = np.pad(voz, (0, max(0, len(fx) - len(voz))))[:len(fx)] + fx
mez = mez / max(1.0, np.abs(mez).max() / .95)
for nombre, x in (('efectos-v1.wav', fx), ('mezcla-dulapro-v1.wav', mez)):
    with wave.open(os.path.join(D, nombre), 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes())
print('listo', round(len(mez) / SR, 2), 's; pico de efectos', round(float(np.abs(fx).max()), 3))
