"""Sonido de los videos CM Nutrition × Farmacias 24 Horas (pantallas, 16:9).

Uso (desde la raíz del repo): python3 cm-nutrition/farmacias-24h/sonido.py [presentacion abuelita v15 v05 v02]

Rehace la mezcla de cada video con su propio mezclador (la misma música original, los mismos efectos y la misma voz de
«Esqueleto voz»), así la parte que ya existía suena igual que en redes:
  - serie de creatina: serie-creatina/comun/sonido.py con el audio/cues.json del video (lo escribe comun/cues.js);
  - presentación: lanzamiento-redes/sonido.py; abuelita: creatina-redes/sonido.py (v3).
Cambios: la locución original se corta en «voz_hasta» (antes de la invitación de redes) y los efectos en el corte; la
frase del cierre (audio/cierre-*.mp3) entra en a0 con el mismo volumen que la locución original; la música se alarga
hasta el final del cierre (sigue la sección del frasco y se apaga sola) y baja cuando habla la voz, como en redes; el
cierre lleva sus propios efectos (barrido, dings, golpe y brillo del precio).
Escribe audio/mezcla-<id>.wav (estéreo); producir.sh la normaliza a −14 LUFS al unirla con el video.
"""
import importlib.util, json, os, sys, wave
import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.dirname(os.path.dirname(AQUI))
sys.path.insert(0, AQUI)
import preparar  # noqa: E402  (tiempos de cada video)

CFG = preparar.CFG


def modulo(nombre, ruta, argv):
    viejo = sys.argv; sys.argv = argv
    try:
        spec = importlib.util.spec_from_file_location(nombre, os.path.join(RAIZ, ruta))
        m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m); return m
    finally:
        sys.argv = viejo


SER = modulo('sonido_serie', 'cm-nutrition/serie-creatina/comun/sonido.py', ['sonido.py'])
SR, pon, carga = SER.SR, SER.pon, SER.S.carga


def rms_activo(x):
    k = int(0.05 * SR); n = len(x) // k
    e = np.sqrt(np.mean(x[:n * k].reshape(n, k) ** 2, 1))
    return np.sqrt(np.mean(e[e > e.max() * 0.12] ** 2))


def efectos_cierre(T):
    P = {p['w'].strip('.,:'): p for p in T['palabras']}
    c, a0 = T['corte'], T['a0']
    return [
        {'t': c - 0.05, 'tipo': 'whoosh', 'db': -4, 'd': 0.55},
        {'t': c + 0.25, 'tipo': 'barrido', 'db': -10},
        {'t': a0 - 0.08, 'tipo': 'pop', 'db': -8, 'f': 900},
        {'t': P['Farmacias']['t0'] - 0.05, 'tipo': 'ding', 'db': -7, 'notas': (84, 91)},
        {'t': P['sesenta']['t0'] - 0.04, 'tipo': 'pop', 'db': -5, 'f': 1050},
        {'t': P['por']['t0'] - 0.04, 'tipo': 'tic', 'db': -9},
        {'t': P['doscientos']['t0'] - 0.04, 'tipo': 'impacto', 'db': -4},
        {'t': P['doscientos']['t0'] + 0.08, 'tipo': 'brillo', 'db': -8, 'd': 1.0},
    ]


def mezclar(vid):
    v = CFG['videos'][vid]; T = preparar.tiempos(vid); f = CFG['frases'][T['frase']]
    dur, corte = T['dur'], T['corte']; n = int(round(dur * SR))
    # locución original (mismo ajuste que su mezclador: pico a 0.9), cortada antes de la invitación de redes
    voz = carga(os.path.join(RAIZ, v['locucion'])); voz = voz / (np.abs(voz).max() + 1e-9) * .9
    k = int(v['voz_hasta'] * SR); voz = voz[:k].copy(); m = int(0.04 * SR); voz[-m:] *= np.linspace(1, 0, m)
    frase = carga(os.path.join(AQUI, f['audio']))
    frase *= rms_activo(voz) / rms_activo(frase)
    vz = np.zeros(n, np.float32); vz[:len(voz)] = voz[:n]; pon(vz, frase, T['a0'])
    # efectos y música de su propio mezclador
    fam = v['familia']
    fxL, fxR = np.zeros(n, np.float32), np.zeros(n, np.float32)
    if fam == 'serie':
        C = json.load(open(os.path.join(RAIZ, 'cm-nutrition/serie-creatina', v['serie'], 'audio', 'cues.json')))
        for c in C['cues']:
            if c['t'] >= corte - 0.02: continue
            clip = SER.efecto(c); pan = c.get('pan', 0.0)
            pon(fxL, clip * (1 - max(0, pan)), c['t'], c['db']); pon(fxR, clip * (1 + min(0, pan)), c['t'], c['db'])
        mL, mR = SER.musica(dur, C['escenas'], SER.ESTILOS[v['serie'][:3]])
        duck_db, mus = 12, .4
    else:
        ruta = {'lanzamiento': 'cm-nutrition/lanzamiento-redes/sonido.py', 'abuelita': 'cm-nutrition/creatina-redes/sonido.py'}[fam]
        M = modulo('sonido_' + fam, ruta, ['sonido.py', 'v3'])
        fx0 = np.zeros(int(M.DUR * SR), np.float32); M.efectos(fx0)
        env = np.clip(1 - (np.arange(len(fx0)) / SR - corte) / 0.35, 0, 1)     # los efectos se apagan en el corte
        fx0 = fx0 * env; fxL[:min(n, len(fx0))] += fx0[:n]; fxR[:min(n, len(fx0))] += fx0[:n]
        M.DUR = dur                                                            # la música sigue hasta el final del cierre
        mL, mR = M.musica()
        duck_db, mus = 11, .42
    for c in efectos_cierre(T):
        clip = SER.efecto(c); pon(fxL, clip, c['t'], c['db']); pon(fxR, clip, c['t'], c['db'])
    mL = np.pad(mL, (0, max(0, n - len(mL))))[:n]; mR = np.pad(mR, (0, max(0, n - len(mR))))[:n]
    # la música baja cuando habla la voz; los efectos, 4 dB (igual que en redes)
    env = np.sqrt(np.convolve(vz ** 2, np.ones(int(.12 * SR)) / int(.12 * SR), 'same')); env = env / (env.max() + 1e-9)
    k = int(.15 * SR)
    duck = np.convolve(10 ** (-duck_db * np.clip(env * 4, 0, 1) / 20), np.ones(k) / k, 'same')
    dfx = np.convolve(10 ** (-4 * np.clip(env * 4, 0, 1) / 20), np.ones(k) / k, 'same')
    L = vz + fxL * dfx * .9 + mL * duck * mus; R = vz + fxR * dfx * .9 + mR * duck * mus
    pico = max(np.abs(L).max(), np.abs(R).max()); g = 1 / max(1.0, pico / .95)
    os.makedirs(os.path.join(AQUI, 'audio'), exist_ok=True)
    x = np.clip(np.stack([L * g, R * g], 1), -1, 1)
    with wave.open(os.path.join(AQUI, 'audio', f'mezcla-{vid}.wav'), 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype(np.int16).tobytes())
    db = lambda a: 20 * np.log10(np.sqrt(np.mean(a ** 2)) + 1e-9)
    print(f"{vid}: {dur:.2f} s · voz hasta {v['voz_hasta']} s + cierre a los {T['a0']} s · voz {db(vz):.1f} dB, "
          f"música {db(mL * duck * mus):.1f} dB, efectos {db(fxL * dfx * .9):.1f} dB, pico {pico:.2f}")


if __name__ == '__main__':
    for vid in (sys.argv[1:] or CFG['orden']):
        mezclar(vid)
