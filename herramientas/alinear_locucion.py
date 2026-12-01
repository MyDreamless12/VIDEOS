"""Alinea el texto del guion con los tiempos por palabra de Whisper y calcula la apertura de boca.

Uso: python3 alinear_locucion.py <guion.json> <whisper.json> <audio.wav 16 kHz> <salida.json>
guion.json: {"escenas": [["clave", "texto tal como se muestra en subtítulos"], ...]}
"""
import difflib, json, re, sys, unicodedata, wave
import numpy as np


def norm(w):
    w = unicodedata.normalize('NFD', w.lower())
    return re.sub(r'[^a-z0-9]', '', ''.join(c for c in w if unicodedata.category(c) != 'Mn'))


def main(gj, wj, wav, out):
    escenas = json.load(open(gj))['escenas']
    ww = [w for s in json.load(open(wj))['segments'] for w in s['words']]
    script = [(sc, tok) for sc, txt in escenas for tok in txt.replace('…', '… ').split()]
    a = [norm(t) for _, t in script]; b = [norm(w['word']) for w in ww]
    times = [None] * len(script)
    for blk in difflib.SequenceMatcher(None, a, b, autojunk=False).get_matching_blocks():
        for k in range(blk.size):
            times[blk.a + k] = (ww[blk.b + k]['start'], ww[blk.b + k]['end'])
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
    f = wave.open(wav); sr = f.getframerate(); x = np.frombuffer(f.readframes(f.getnframes()), np.int16).astype(float) / 32768
    hop = sr // 30; n = len(x) // hop
    rms = np.array([np.sqrt(np.mean(x[i * hop:(i + 1) * hop] ** 2)) + 1e-9 for i in range(n)])
    db = 20 * np.log10(rms); lo, hi = np.percentile(db, 30), np.percentile(db, 97)
    sm = np.convolve(np.clip((db - lo) / (hi - lo), 0, 1), [.25, .5, .25], 'same')
    json.dump(dict(duracion=round(len(x) / sr, 3), palabras=words, boca=[round(float(v), 3) for v in sm]), open(out, 'w'), ensure_ascii=False, indent=0)
    for sc, _ in escenas:
        ws = [w for w in words if w['escena'] == sc]
        print(f"{sc:10s} {ws[0]['t0']:6.2f} - {ws[-1]['t1']:6.2f}  ({len(ws)} palabras)")


if __name__ == '__main__':
    main(*sys.argv[1:5])
