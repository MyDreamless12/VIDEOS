"""Alinea el texto del guion con los tiempos por palabra de Whisper y calcula la apertura de boca.

Uso: python3 alinear_locucion.py <whisper.json> <audio.wav 16 kHz> <salida.json>
"""
import difflib, json, math, re, sys, unicodedata, wave
import numpy as np

ESCENAS = [
    ('gancho', '¡Achú! ¿Sabías que tu cuerpo fabrica cerca de un litro de moco al día?'),
    ('giro', 'Y cuando te resfrías, tu cuerpo se pone en modo turbo. Pero ojo: el moco no es tu enemigo… ¡es tu escudo!'),
    ('nariz', 'Más de 200 virus pueden causarte un resfriado. Cuando entran, tu nariz los atrapa en el moco… y fabrica más y más para sacarlos. Por eso la nariz no para.'),
    ('pecho', 'Más abajo, en el pecho, se forma la flema: un moco más espeso, porque está ayudando a combatir la infección. ¿Y cómo la saca tu cuerpo? ¡Con tos!'),
    ('sintomas', 'Por eso el resfriado se siente así: tos, flemas y flujo nasal. ¡Y un adulto se resfría, en promedio, de dos a tres veces al año!'),
    ('producto', 'Para esas molestias, en Farmacias 24 Horas tenemos Bronkitose Mielimón-Saz: un jarabe herbolario, mezcla de eucalipto, gordolobo, saúco y bugambilia, auxiliar para el alivio de los síntomas del resfriado común como tos, flemas y flujo nasal.'),
    ('uso', 'Tómalo como indica la etiqueta. Y si los síntomas duran más de 10 días, la fiebre más de 4, o te cuesta respirar, ve al médico.'),
    ('cierre', '¡Achú!… Bronkitose, en Farmacias 24 Horas. ¡Estamos contigo! Consulte a su médico.'),
]


def norm(w):
    w = unicodedata.normalize('NFD', w.lower())
    return re.sub(r'[^a-z0-9]', '', ''.join(c for c in w if unicodedata.category(c) != 'Mn'))


def main(wj, wav, out):
    ww = [w for s in json.load(open(wj))['segments'] for w in s['words']]
    script = [(sc, tok) for sc, txt in ESCENAS for tok in txt.replace('…', '… ').split()]
    a = [norm(t) for _, t in script]; b = [norm(w['word']) for w in ww]
    times = [None] * len(script)
    for blk in difflib.SequenceMatcher(None, a, b, autojunk=False).get_matching_blocks():
        for k in range(blk.size):
            times[blk.a + k] = (ww[blk.b + k]['start'], ww[blk.b + k]['end'])
    # palabras sin pareja: se reparten entre las vecinas con tiempo
    i = 0
    while i < len(times):
        if times[i] is None:
            j = i
            while j < len(times) and times[j] is None: j += 1
            t0 = times[i - 1][1] if i > 0 else 0.0
            t1 = times[j][0] if j < len(times) else t0 + 0.4 * (j - i)
            step = (t1 - t0) / (j - i)
            for k in range(i, j): times[k] = (t0 + step * (k - i), t0 + step * (k - i + 1))
            i = j
        else:
            i += 1
    words = [dict(w=tok, escena=sc, t0=round(t[0], 3), t1=round(t[1], 3)) for (sc, tok), t in zip(script, times)]
    # apertura de boca por cuadro (30 fps) a partir de la energía del audio
    f = wave.open(wav); sr = f.getframerate(); x = np.frombuffer(f.readframes(f.getnframes()), np.int16).astype(float) / 32768
    hop = sr // 30; n = len(x) // hop
    rms = np.array([np.sqrt(np.mean(x[i * hop:(i + 1) * hop] ** 2)) + 1e-9 for i in range(n)])
    db = 20 * np.log10(rms); lo, hi = np.percentile(db, 30), np.percentile(db, 97)
    m = np.clip((db - lo) / (hi - lo), 0, 1)
    sm = np.convolve(m, [.25, .5, .25], 'same')
    json.dump(dict(duracion=round(len(x) / sr, 3), palabras=words, boca=[round(float(v), 3) for v in sm]), open(out, 'w'), ensure_ascii=False, indent=0)
    for sc, _ in ESCENAS:
        ws = [w for w in words if w['escena'] == sc]
        print(f"{sc:9s} {ws[0]['t0']:6.2f} - {ws[-1]['t1']:6.2f}  ({len(ws)} palabras)")
    sin = [w['w'] for w, t in zip(words, times)]
    print('frames boca:', n)


if __name__ == '__main__':
    main(*sys.argv[1:4])
