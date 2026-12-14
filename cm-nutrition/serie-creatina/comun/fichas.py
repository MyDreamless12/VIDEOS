"""Escribe el guion.md de cada video de la serie (locución por escena, fuentes en pantalla, cierre y leyendas)
a partir de guion.json, animacion/video.js y audio/cues.json.

Uso: python3 cm-nutrition/serie-creatina/comun/fichas.py
"""
import json, os, re, glob
B = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
for d in sorted(glob.glob(B + '/v[0-9][0-9]-*')):
    v = os.path.basename(d); n = int(v[1:3])
    g = json.load(open(d + '/guion.json'))['escenas']
    js = open(d + '/animacion/video.js').read()
    titulo = re.search(r'^// V\d+ «(.*?)»', js, re.M).group(1)
    nota = re.search(r'^// V\d+ «.*?» \((.*?)\)', js, re.M)
    fuentes = []
    for f in re.findall(r"fuente\(el, '([^']*)'", js):
        f = re.sub(r'</?b>', '', f)
        if f not in fuentes: fuentes.append(f)
    for m in re.finditer(r"estudio\(el, \{[^}]*revista: '([^']*)', anio: '([^']*)'[^}]*?n: '([^']*)'", js):
        fuentes.append(f"Tarjeta en pantalla: {m.group(3) or 'estudio'} · {m.group(1)} {m.group(2)}")
    cta = re.search(r"cta: \{ icono: '(\w+)', texto: '([^']*)', sub: '([^']*)' \}", js)
    vt = json.load(open(d + '/audio/tiempos-esqueleto.json'))['duracion']
    cues = d + '/audio/cues.json'
    dur = json.load(open(cues))['duracion'] if os.path.exists(cues) else None
    mp4 = f'video/creatina-{v}-9x16.mp4'
    L = [f'# Serie creatina CM Nutrition · V{n:02d}: «{titulo}»', '',
         f'**Formato:** 9:16 (Reels, TikTok, Shorts), 1080 × 1920, 30 fps.',
         f'**Base:** {nota.group(1) if nota else "referencia " + str(n)}.',
         f'**Duración:** locución {vt:.1f} s' + (f'; video {dur:.1f} s.' if dur else '.'),
         f'**Video final:** `{mp4}`.',
         '**Voz:** «Esqueleto voz» de Fish Audio (`a335d470fff248e8890dce6550a2874b`, s3-pro, español latino). No es DULA PRO.',
         '**Animación:** motion graphics 2D de la serie (`../comun/`) y el frasco 3D con la etiqueta plata espejo. Sin fotos ni clips de IA.',
         f'**Cierre:** {cta.group(2)} · {cta.group(3)} (ícono «{cta.group(1)}»).' if cta else '', '',
         '## Guion (locución = subtítulos)', '', '| # | Escena | Locución |', '|---|---|---|']
    for i, (e, txt) in enumerate(g, 1): L.append(f'| {i} | {e} | {txt} |')
    L += ['', '## Fuentes en pantalla', ''] + [f'- {f}' for f in fuentes] + ['',
          '## Leyendas', '',
          '- En la escena del producto y el cierre: «SUPLEMENTO ALIMENTICIO. Este producto no es un medicamento. El consumo de este producto es responsabilidad de quien lo recomienda y de quien lo usa.»',
          '- Sin el aviso del permiso de COFEPRIS, por indicación del cliente. El permiso de publicidad sigue **pendiente** (ver `CONTEXTO-PROYECTO.md` §13).',
          '- Precio, liga de compra y usuario de redes: **pendiente**.', '',
          '## Producir', '', '```bash', f'bash cm-nutrition/serie-creatina/comun/producir.sh {v}', '```', '']
    open(d + '/guion.md', 'w').write('\n'.join(x for x in L if x is not None))
    print(v, titulo, len(fuentes), dur)
