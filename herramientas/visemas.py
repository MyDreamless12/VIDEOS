"""Sincroniza la boca de Ania con la voz: alinea cada letra del guion con el audio y elige la boca de cada cuadro.

Uso: python3 visemas.py <audio> <tiempos.json> [--fps 30] [--adelanto 0.04]
  - <tiempos.json> es el que escribe alinear_locucion.py (palabras con su escena y tiempos, y la energía «boca»).
    Se le agregan «fonemas» (cada sonido con su inicio, fin, palabra, fuerza de la voz «e» y si es la vocal tónica)
    y «visemas» (el nombre de la boca original más parecida en cada cuadro, para las páginas que lo muestran).
  - La boca articulada de Ania (marca/annia/ania.js, Ania.hablar) usa los «fonemas»: mezcla la forma de cada sonido con la
    de sus vecinos (coarticulación), así que pasa por posiciones intermedias y se adelanta a la vocal que viene.
  - Necesita torch y transformers. El modelo de alineación (wav2vec2 en español, el mismo que usa WhisperX)
    se descarga la primera vez en $MODELOS_ALINEACION, o en $WHISPER_MODELOS, o en la caché de Hugging Face.

Cómo funciona:
  1. Por cada escena, el modelo calcula cuadro a cuadro (cada 20 ms) qué tan probable es cada letra, y una alineación
     forzada (CTC, Viterbi) encuentra en qué momento empieza cada letra del texto.
  2. Las letras se agrupan en sonidos del español (ch, ll, rr, qu, gu; la h no suena; c/g suaves; la «y» sola es «i»).
  3. Cada sonido se convierte en una de las 11 bocas originales de Ania:
       m, b, p, v → cerrada · l, t, d, n, ñ, r, rr → lengua (la rr la hace vibrar) · o, u → o (o fuerte y larga: muy-abierta)
       e → dientes · i → dientes · s, z, c, f, ch, y, x → dientes-chica · k, g, j → la forma de la vocal que sigue
       a → abierta, abierta-2 o muy-abierta según la fuerza de la voz.
  4. La boca se adelanta un poco al sonido (como en la animación tradicional) y en las pausas se cierra.
     Las bocas más visibles (cerrada en m/b/p, lengua en l/t/d/n, o en o/u) se aseguran de salir al menos un cuadro.
"""
import argparse, json, os, re, subprocess, sys, unicodedata
import numpy as np

MODELO = 'jonatasgrosman/wav2vec2-large-xlsr-53-spanish'
SR = 16000

# ---------- números a palabras (para «24 Horas», «200 mg»…) ----------
U = 'cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete dieciocho diecinueve veinte veintiuno veintidós veintitrés veinticuatro veinticinco veintiséis veintisiete veintiocho veintinueve'.split()
D = {3: 'treinta', 4: 'cuarenta', 5: 'cincuenta', 6: 'sesenta', 7: 'setenta', 8: 'ochenta', 9: 'noventa'}
C = {1: 'ciento', 2: 'doscientos', 3: 'trescientos', 4: 'cuatrocientos', 5: 'quinientos', 6: 'seiscientos', 7: 'setecientos', 8: 'ochocientos', 9: 'novecientos'}
def letras(n):
    if n < 30: return U[n]
    if n < 100: return D[n // 10] + ('' if n % 10 == 0 else ' y ' + U[n % 10])
    if n == 100: return 'cien'
    if n < 1000: return C[n // 100] + ('' if n % 100 == 0 else ' ' + letras(n % 100))
    if n < 1000000: m = n // 1000; return ('mil' if m == 1 else letras(m) + ' mil') + ('' if n % 1000 == 0 else ' ' + letras(n % 1000))
    return str(n)


def texto_hablado(w):
    """Palabra del guion → letras que se pronuncian (minúsculas con acentos y ñ, sin signos)."""
    w = w.lower().replace('%', ' por ciento').replace('$', ' pesos ')
    w = re.sub(r'\d+', lambda m: ' ' + letras(int(m.group())) + ' ', w)
    return [p for p in re.sub(r"[^a-záéíóúüñ ]", ' ', w).split() if p]


# ---------- letras → sonidos del español ----------
VOC = set('aeiouáéíóúü')
def fonemas(pal):
    """Devuelve [(sonido, índice de la primera letra, número de letras)] para una palabra en minúsculas."""
    out, i, n = [], 0, len(pal)
    while i < n:
        c, s = pal[i], pal[i + 1] if i + 1 < n else ''
        if c == 'c' and s == 'h': out.append(('ch', i, 2)); i += 2; continue
        if c == 'l' and s == 'l': out.append(('y', i, 2)); i += 2; continue
        if c == 'r' and s == 'r': out.append(('rr', i, 2)); i += 2; continue
        if c in 'qg' and s == 'u' and i + 2 < n and pal[i + 2] in 'eiéí': out.append(('k' if c == 'q' else 'g', i, 2)); i += 2; continue
        if c == 'h': out.append(('h', i, 1)); i += 1; continue            # no suena: se une al sonido de al lado
        if c == 'c': out.append(('s' if s in 'eiéí' else 'k', i, 1)); i += 1; continue
        if c == 'g': out.append(('j' if s in 'eiéí' else 'g', i, 1)); i += 1; continue
        if c == 'y': out.append(('i' if (s == '' or s not in VOC) else 'y', i, 1)); i += 1; continue
        if c == 'r' and (i == 0 or pal[i - 1] in 'nls'): out.append(('rr', i, 1)); i += 1; continue
        if c == 'x': out.append(('ks', i, 1)); i += 1; continue
        out.append(({'z': 's', 'v': 'b', 'w': 'u', 'ü': 'u', 'á': 'a', 'é': 'e', 'í': 'i', 'ó': 'o', 'ú': 'u', 'ñ': 'n'}.get(c, c), i, 1)); i += 1
    return out


FUERTE, ACENTO = set('aeoáéó'), set('áéíóú')
def tonica(pal):
    """Índice de la letra de la vocal tónica: la que lleva tilde; si no hay, la penúltima sílaba si la palabra termina
    en vocal, n o s, y si no, la última. Dos vocales fuertes seguidas son sílabas distintas (hiato)."""
    for i, c in enumerate(pal):
        if c in ACENTO: return i
    nuc, i = [], 0
    while i < len(pal):
        if pal[i] in VOC:
            j = i
            while j + 1 < len(pal) and pal[j + 1] in VOC and not (pal[j] in FUERTE and pal[j + 1] in FUERTE): j += 1
            nuc.append((i, j)); i = j + 1
        else: i += 1
    if not nuc: return -1
    a, b = nuc[-2] if len(nuc) > 1 and (pal[-1] in VOC or pal[-1] in 'ns') else nuc[-1]
    return next((a + o for o, c in enumerate(pal[a:b + 1]) if c in FUERTE), b)


# ---------- alineación forzada CTC ----------
def alinear(em, tokens, blank=0):
    """em: (T, V) log-probabilidades; tokens: ids. Devuelve el cuadro donde empieza cada token (Viterbi)."""
    T, N = em.shape[0], len(tokens)
    tr = np.full((T + 1, N + 1), -np.inf); tr[0, 0] = 0
    tok = np.array(tokens)
    for t in range(T):
        e = em[t]
        quedarse = tr[t, 1:] + np.maximum(e[blank], e[tok])
        avanzar = tr[t, :-1] + e[tok]
        tr[t + 1, 0] = tr[t, 0] + e[blank]
        tr[t + 1, 1:] = np.maximum(quedarse, avanzar)
    # el final puede terminar en el último token (con blancos después)
    j, inicio = N, [0] * N
    for t in range(T, 0, -1):
        if j == 0: break
        e = em[t - 1]
        av = tr[t - 1, j - 1] + e[tokens[j - 1]]
        qd = tr[t - 1, j] + max(e[blank], e[tokens[j - 1]])
        if av >= qd: inicio[j - 1] = t - 1; j -= 1
    return inicio


def cargar_audio(ruta):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', ruta, '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.int16).astype(np.float32) / 32768


def main():
    ap = argparse.ArgumentParser(); ap.add_argument('audio'); ap.add_argument('tiempos'); ap.add_argument('--fps', type=int, default=30); ap.add_argument('--adelanto', type=float, default=.04)
    a = ap.parse_args()
    import torch
    from transformers import Wav2Vec2ForCTC, Wav2Vec2Processor
    cache = os.environ.get('MODELOS_ALINEACION') or os.environ.get('WHISPER_MODELOS') or None
    proc = Wav2Vec2Processor.from_pretrained(MODELO, cache_dir=cache); mod = Wav2Vec2ForCTC.from_pretrained(MODELO, cache_dir=cache).eval()
    vocab = proc.tokenizer.get_vocab(); blank = vocab.get('<pad>', 0); sep = vocab['|']
    x = cargar_audio(a.audio); TJ = json.load(open(a.tiempos)); P = TJ['palabras']
    escenas = []
    for p in P:
        if not escenas or escenas[-1][0] != p['escena']: escenas.append([p['escena'], []])
        escenas[-1][1].append(p)
    fon = []   # sonidos con sus tiempos
    for k, (esc, ps) in enumerate(escenas):
        t0 = ps[0]['t0'] if k == 0 else (escenas[k - 1][1][-1]['t1'] + ps[0]['t0']) / 2
        t1 = ps[-1]['t1'] if k == len(escenas) - 1 else (ps[-1]['t1'] + escenas[k + 1][1][0]['t0']) / 2
        t0, t1 = max(0, t0 - (.3 if k == 0 else 0)), min(len(x) / SR, t1 + (.6 if k == len(escenas) - 1 else 0))
        seg = x[int(t0 * SR):int(t1 * SR)]
        with torch.inference_mode():
            iv = proc(seg, sampling_rate=SR, return_tensors='pt').input_values
            em = torch.log_softmax(mod(iv).logits[0], -1).numpy()
        paso = (len(seg) / SR) / em.shape[0]
        # tokens: letras de cada palabra hablada, con «|» entre palabras
        toks, ref = [], []          # ref: (índice de palabra del guion, palabra hablada, índice de letra)
        for ip, p in enumerate(ps):
            for hab in texto_hablado(p['w']):
                if toks: toks.append(sep); ref.append(None)
                for il, ch in enumerate(hab):
                    if ch in vocab: toks.append(vocab[ch]); ref.append((ip, hab, il))
        ini = alinear(em, toks, blank)
        # recorrer de nuevo las palabras para armar los sonidos con el tiempo de su primera letra
        it = iter([(r, t0 + f * paso) for r, f in zip(ref, ini) if r])
        for ip, p in enumerate(ps):
            for hab in texto_hablado(p['w']):
                tl = [next(it)[1] for _ in [c for c in hab if c in vocab]]
                if not tl: continue
                limpia = ''.join(c for c in hab if c in vocab); ti = tonica(limpia)
                for (s, i, n) in fonemas(limpia):
                    fon.append(dict(f=s, t0=round(tl[i], 3), pal=p['w'], acento=any(c in 'áéíóú' for c in hab[i:i + n]), tonica=i <= ti < i + n and s in 'aeiou'))
    fon = [f for f in fon if f['f'] != 'h']      # la «h» no suena: el sonido anterior sigue hasta el siguiente
    # En p, t, k, b, d, g el modelo marca la letra al soltar el aire; los labios o la lengua cierran unos 50 ms antes
    # (medido en la voz de DULA PRO: la energía baja de -60 a 0 ms y sube de golpe después). Se adelanta ese cierre.
    for i, f in enumerate(fon):
        if f['f'] in ('p', 't', 'k', 'b', 'd', 'g'):
            f['t0'] = round(max(fon[i - 1]['t0'] + .02 if i else 0, f['t0'] - .05), 3)
    # fin de cada sonido: hasta que empieza el siguiente, con un tope según el tipo (para cerrar la boca en las pausas)
    for i, f in enumerate(fon):
        sig = fon[i + 1]['t0'] if i + 1 < len(fon) else f['t0'] + .3
        tope = .32 if f['f'] in 'aeiou' else .16
        f['t1'] = round(min(sig, f['t0'] + tope), 3)
        # k, g, j no se ven por fuera: toman la forma de la vocal que sigue en la misma palabra (coarticulación)
        f['vocal'] = next((g['f'] for g in fon[i + 1:i + 4] if g['pal'] == f['pal'] and g['f'] in 'aeiou'), None)
    # ---------- sonido → boca, cuadro por cuadro ----------
    fps, N = a.fps, int(np.ceil(TJ['duracion'] * a.fps)) + 2
    ene = np.array(TJ.get('boca') or [.5] * N, float); ene = np.pad(ene, (0, max(0, N - len(ene))), 'edge')[:N]
    def boca_de(f, e, dur, n_lengua):
        s = f['f']; e = e + (.12 if f['acento'] else 0)
        if s in ('b', 'p', 'm'): return 'cerrada'
        if s in ('l', 't', 'd', 'n', 'r'): return 'lengua-2' if e > .75 else ('lengua-1', 'lengua-3')[n_lengua % 2]
        if s == 'rr': return 'lengua-1'
        if s == 'o': return 'muy-abierta' if e > .9 or (e > .8 and dur >= .14) else 'o'
        if s == 'u': return 'o'
        if s == 'a': return 'muy-abierta' if e > .88 or (e > .8 and dur >= .12) else 'abierta-2' if e > .6 else 'abierta'
        if s == 'e': return 'dientes-2' if e > .65 else 'dientes'
        if s == 'i': return 'dientes' if e > .3 else 'dientes-chica'
        if s in ('k', 'g', 'j') and f.get('vocal'):                     # forma más chica de la vocal que viene
            return {'a': 'abierta', 'e': 'dientes', 'i': 'dientes', 'o': 'o', 'u': 'o'}[f['vocal']]
        return 'dientes-chica'      # s, f, ch, y, ks
    vis, quien = ['cerrada'] * N, [-1] * N
    j, nl = 0, 0
    for n in range(N):
        t = n / fps + a.adelanto
        while j + 1 < len(fon) and fon[j + 1]['t0'] <= t: j += 1
        f = fon[j] if fon else None
        if not f or t < f['t0'] or t >= f['t1']: continue
        if ene[min(n, len(ene) - 1)] < .04 and f['f'] in 'aeiou': continue          # ya no hay voz: boca cerrada
        if f['f'] in ('l', 't', 'd', 'n', 'r') and (n == 0 or quien[n - 1] != j): nl += 1
        vis[n] = boca_de(f, ene[n], f['t1'] - f['t0'], nl); quien[n] = j
        if f['f'] == 'rr': vis[n] = ('lengua-1', 'lengua-2', 'lengua-3')[(n - int(f['t0'] * fps)) % 3]   # la rr vibra
    # bocas visibles que no alcanzaron cuadro: se les da el más cercano (si ese cuadro no es de otra boca visible)
    prioridad = lambda s: 3 if s in ('b', 'p', 'm') else 2 if s in ('l', 't', 'd', 'n', 'r', 'rr') else 1 if s in ('o', 'u') else 0
    for i, f in enumerate(fon):
        pr = prioridad(f['f'])
        if not pr or i in quien: continue
        n = int(round(((f['t0'] + f['t1']) / 2 - a.adelanto) * fps))
        if 0 <= n < N and (quien[n] < 0 or prioridad(fon[quien[n]]['f']) < pr):
            nl += 1; vis[n] = boca_de(f, ene[n], f['t1'] - f['t0'], nl); quien[n] = i
    for f in fon:      # fuerza media de la voz durante el sonido (0..1)
        a0, a1 = int(f['t0'] * fps), max(int(f['t0'] * fps) + 1, int(np.ceil(f['t1'] * fps)))
        f['e'] = round(float(ene[a0:a1].mean()) if a1 <= len(ene) else .5, 2)
    TJ['fonemas'] = [dict(f=f['f'], t0=f['t0'], t1=f['t1'], pal=f['pal'], e=f['e'], **({'tonica': 1} if f['tonica'] else {})) for f in fon]
    TJ['visemas'] = vis
    json.dump(TJ, open(a.tiempos, 'w'), ensure_ascii=False, indent=0)
    from collections import Counter
    c = Counter(v for v in vis); hab = sum(v != 'cerrada' for v in vis)
    print(f'visemas listos: {len(fon)} sonidos, {N} cuadros; al hablar:', ', '.join(f'{k} {100 * v / max(1, sum(c.values())):.0f}%' for k, v in c.most_common()))


if __name__ == '__main__':
    main()
