"""Sonido de la presentación del producto CM Nutrition (16:9, para juntas): locución + música original + efectos.

Uso (desde la raíz del repo): python3 cm-nutrition/presentacion-producto/sonido.py
Lee audio/locucion-pausas.wav (la voz de «Esqueleto voz» con las pausas de pausas.py) y audio/cues.json (lo escribe cues.js
con los efectos que anota la animación) y escribe audio/mezcla.wav (estéreo).

La música es original y se sintetiza aquí con los instrumentos de la serie (serie-creatina/comun/sonido.py), pero más
tranquila y corporativa que la de redes: 96 BPM, bombo suave, sin palmas fuertes, colchón y arpegio abiertos. Cambia por
partes: la apertura entra filtrada, el producto y el proceso llevan un pulso ligero, el QR suma un contracanto, las 8
preguntas del certificado (solo en la versión larga) van más sobrias (bombo a medio tiempo, pulso de reloj, sin palmas) y el cierre lleva el
motivo completo. Baja sola cuando habla la voz. La presentación no se repite en bucle: termina con un final.
"""
import importlib.util, json, os
import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__)); CM = os.path.dirname(AQUI)
_spec = importlib.util.spec_from_file_location('sonido_serie', os.path.join(CM, 'serie-creatina', 'comun', 'sonido.py'))
Z = importlib.util.module_from_spec(_spec); _spec.loader.exec_module(Z)
S, SR, pon = Z.S, Z.SR, Z.pon

BPM, TONICA, SEMILLA = 96, 62, 41
PROG = [(0, 0), (8, 1), (3, 1), (10, 1)]          # i – VI – III – VII
PENTA = [0, 3, 5, 7, 10, 12, 15]


def musica(dur, escenas):
    r = np.random.default_rng(SEMILLA)
    n = int(dur * SR) + SR * 4
    L, R = np.zeros(n), np.zeros(n); PL, PR = np.zeros(n), np.zeros(n); A = np.zeros(n); M = np.zeros(n)
    tiempo = 60 / BPM; compas = 4 * tiempo; paso = tiempo / 4
    t0 = {e['id']: e['t0'] for e in escenas}
    t_prod, t_qr, t_cierre = t0['producto'], t0['qr'], t0['cierre']
    t_duda = t0.get('duda', t_cierre)                                   # las preguntas del certificado: solo en la versión larga

    def seccion(t):
        if t < t_prod: return 'intro'
        if t >= t_cierre: return 'final'
        if t >= t_duda: return 'dudas'
        if t >= t_qr: return 'qr'
        return 'proceso'

    acordes = [[TONICA + g + x for x in ((0, 3, 7) if q == 0 else (0, 4, 7))] for g, q in PROG]
    bajos = [TONICA - 24 + g for g, _ in PROG]
    patron = [int(v) for v in r.integers(0, 5, 16)]; patron[0] = 0
    motivo = [(int(r.choice(PENTA)) if r.random() < .55 else None) for _ in range(32)]; motivo[0] = 12; motivo[16] = 7
    contra = [(int(r.choice(PENTA)) if k % 4 == 2 and r.random() < .7 else None) for k in range(32)]

    def ambos(clip, t, db=0.0, pan=0.0):
        pon(L, clip * (1 - max(0, pan)), t, db); pon(R, clip * (1 + min(0, pan)), t, db)

    tb, c = 0.0, 0
    while tb < dur:
        ac, bajo = acordes[c % 4], bajos[c % 4]
        cl, cr = Z.colchon(ac, compas + .4)
        s0 = seccion(tb + .01)
        vp = {'intro': .7, 'proceso': .8, 'qr': .85, 'dudas': .8, 'final': 1.0}[s0]
        pon(PL, cl * vp, tb); pon(PR, cr * vp, tb)
        for k in range(16):
            t = tb + k * paso
            if t >= dur - .5: break
            s = seccion(t + .01)
            if t_cierre - .4 <= t < t_cierre: continue                 # respiro antes del cierre
            nota = ac[patron[k] % 3] + 12 * (patron[k] // 3)
            if s == 'intro':
                if k == 0 and c >= 1: ambos(Z.bombo(.5), t)
                if k % 4 == 2: ambos(Z.hat(.3), t, pan=.3)
                pon(A, Z.pluck(nota, .26, .45), t)
                continue
            if s == 'dudas':                                            # revisión del certificado: sobrio, como un reloj
                if k == 0: ambos(Z.bombo(.5), t)
                if k == 0 and c % 2 == 0: ambos(Z.ocho(bajo, .9, .45), t)
                if k % 4 == 0: ambos(Z.hat(.32, .02), t, pan=.25)
                if k == 14 and c % 4 == 3: ambos(Z.abierto(.35), t, pan=-.2)
                pon(A, Z.pluck(nota, .22, .5), t)
                if c % 2 == 1 and contra[16 + k] is not None: pon(M, Z.lead(TONICA + contra[16 + k], paso * 3, .3), t)
                continue
            if k in (0, 8): ambos(Z.bombo(.62 if s != 'final' else .8), t)
            if s == 'final' and k in (6, 10) and c % 2: ambos(Z.bombo(.5), t)
            if k in (0, 10): ambos(Z.ocho(bajo, .9, .55), t)
            if k == 12 and s in ('qr', 'final'): ambos(Z.palmas(.35 if s == 'qr' else .55), t)
            if k % 4 == 2: ambos(Z.hat(.55), t, pan=.35)
            if k % 2 == 1 and s == 'final': ambos(Z.hat(.3, .03), t, pan=-.3)
            if k == 14 and c % 4 == 3: ambos(Z.abierto(.5), t, pan=-.2)
            pon(A, Z.pluck(nota, .24, .55 if s == 'proceso' else .65), t)
            if s == 'qr' and contra[(c % 2) * 16 + k] is not None: pon(M, Z.lead(TONICA + 12 + contra[(c % 2) * 16 + k], paso * 3, .45), t)
            if s == 'final' and motivo[(c % 2) * 16 + k] is not None: pon(M, Z.lead(TONICA + 12 + motivo[(c % 2) * 16 + k], paso * 2.4, .8), t)
        tb += compas; c += 1
    for tc in sorted({t_prod, t_qr, t_duda, t_cierre}):
        ambos(Z.platillo(.6), tc)
    sube = 1.4; ambos(Z.ascenso(sube), t_cierre - sube, -6)
    # colchón oscuro; arpegio filtrado en la apertura y abierto desde el producto (barrido de 1 s)
    PL, PR = Z.lp(PL, 1100) * .06, Z.lp(PR, 1100) * .06
    cerr, abie = Z.lp(A, 800), Z.lp(A, 2600)
    k = np.clip((np.arange(n) / SR - (t_prod - 1.0)) / 1.0, 0, 1)
    A = (cerr * (1 - k) + abie * k) * .15
    M = Z.lp(M, 3000) * .14
    L = L + PL + A + M; R = R + PR + A + M
    fin = int(dur * SR); m = int(2.5 * SR)
    for x in (L, R):
        x[fin - m:fin] *= np.linspace(1, 0, m) ** 1.6; x[fin:] = 0
    return L[:fin], R[:fin]


def spray(semilla):
    """Un disparo del atomizador: soplido corto y agudo, con el golpecito del gatillo."""
    r = np.random.default_rng(semilla); n = int(.34 * SR); t = np.arange(n) / SR
    x = r.normal(0, 1, n); x = x - Z.lp(x, 2600)
    env = np.minimum(t / .012, 1) * np.exp(-np.maximum(t - .10, 0) * 17)
    x = x * env; x /= np.abs(x).max() + 1e-9
    g = np.sin(2 * np.pi * 240 * t) * np.exp(-t * 90) * .25
    return (x * .8 + g).astype(np.float32)


def main():
    A = os.path.join(AQUI, 'audio')
    C = json.load(open(os.path.join(A, 'cues.json')))
    dur = C['duracion']; n = int(dur * SR)
    voz = S.carga(os.path.join(A, 'locucion-pausas.wav')); voz = voz / (np.abs(voz).max() + 1e-9) * .9
    vz = np.pad(voz, (0, max(0, n - len(voz))))[:n]
    fxL, fxR = np.zeros(n, np.float32), np.zeros(n, np.float32)
    for c in C['cues']:
        clip = spray(int(c['t'] * 100)) if c['tipo'] == 'spray' else Z.efecto(c); pan = c.get('pan', 0.0)
        pon(fxL, clip * (1 - max(0, pan)), c['t'], c['db']); pon(fxR, clip * (1 + min(0, pan)), c['t'], c['db'])
    mL, mR = musica(dur, C['escenas'])
    # la música baja 10 dB cuando habla la voz; los efectos, 3 dB
    env = np.sqrt(np.convolve(vz ** 2, np.ones(int(.12 * SR)) / int(.12 * SR), 'same')); env = env / (env.max() + 1e-9)
    k = int(.2 * SR)
    duck = np.convolve(10 ** (-10 * np.clip(env * 4, 0, 1) / 20), np.ones(k) / k, 'same')
    dfx = np.convolve(10 ** (-3 * np.clip(env * 4, 0, 1) / 20), np.ones(k) / k, 'same')
    mus, efx = .34, .75
    L = vz + fxL * dfx * efx + mL * duck * mus; R = vz + fxR * dfx * efx + mR * duck * mus
    pico = max(np.abs(L).max(), np.abs(R).max()); g = 1 / max(1.0, pico / .95)
    Z.guardar(os.path.join(A, 'mezcla.wav'), L * g, R * g)
    rms = lambda a: 20 * np.log10(np.sqrt(np.mean(a ** 2)) + 1e-9)
    print(f'presentación: {dur:.2f} s, {len(C["cues"])} efectos, voz {rms(vz):.1f} dB, música {rms(mL * duck * mus):.1f} dB, '
          f'efectos {rms(fxL * dfx * efx):.1f} dB, pico {pico:.2f}')


if __name__ == '__main__':
    main()
