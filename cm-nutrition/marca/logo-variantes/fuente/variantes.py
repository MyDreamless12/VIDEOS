"""Genera las variantes del logotipo CM Nutrition (SVG) y la lista de trabajos de render.

Unidades maestras: el monograma CM mide 1000 de alto.
"""
import json
import math
import os
import sys

import geom

OUT = sys.argv[1] if len(sys.argv) > 1 else 'salida'
S = 1000.0 / (geom.BASE - geom.TOP)

C_raw, M_raw, W_raw = geom.master()


def _curve_pts(segs, n=24):
    cur = None
    for s in segs:
        if s[0] == 'M' or s[0] == 'L':
            cur = s[1]
            yield cur
        elif s[0] == 'C':
            p0, (c1, c2, p3) = cur, s[1:]
            for i in range(1, n + 1):
                t = i / n
                mt = 1 - t
                yield (mt ** 3 * p0[0] + 3 * mt * mt * t * c1[0] + 3 * mt * t * t * c2[0] + t ** 3 * p3[0],
                       mt ** 3 * p0[1] + 3 * mt * mt * t * c1[1] + 3 * mt * t * t * c2[1] + t ** 3 * p3[1])
            cur = p3


X0 = min(p[0] for p in _curve_pts(C_raw))
tm = lambda p: ((p[0] - X0) * S, (p[1] - geom.TOP) * S)
C = geom.transform_segs(C_raw, tm)
M = geom.transform_segs(M_raw, tm)
W = [geom.transform_segs(s, tm) for s in W_raw]
dC = geom.segs_to_d(C, 2)
dM = geom.segs_to_d(M, 2)
dW = ''.join(geom.segs_to_d(s, 2) for s in W)


def ext(paths):
    pts = [p for s in paths for p in _curve_pts(s)]
    return (min(p[0] for p in pts), min(p[1] for p in pts), max(p[0] for p in pts), max(p[1] for p in pts))


BB_MARK = ext([C, M])
BB_ALL = ext([C, M] + W)
MARK_W = BB_MARK[2] - BB_MARK[0]
MARK_H = 1000.0
TEXT_TOP, TEXT_BASE = BB_ALL[3] - geom.H * S, BB_ALL[3]
print('marca', BB_MARK, 'todo', BB_ALL, file=sys.stderr)

# ------------------------------------------------------------------ piezas SVG


def use(i, **attrs):
    a = ' '.join('%s="%s"' % (k.replace('_', '-'), v) for k, v in attrs.items())
    return '<use href="#%s" xlink:href="#%s" %s/>' % (i, i, a)


def lin(id_, stops, x1, y1, x2, y2):
    st = ''.join('<stop offset="%.3f" stop-color="%s"%s/>' % (o, c, (' stop-opacity="%.3f"' % a) if a is not None else '')
                 for (o, c, *rest) in stops for a in [rest[0] if rest else None])
    return '<linearGradient id="%s" gradientUnits="userSpaceOnUse" x1="%.1f" y1="%.1f" x2="%.1f" y2="%.1f">%s</linearGradient>' % (id_, x1, y1, x2, y2, st)


def rad(id_, stops, cx, cy, r, fx=None, fy=None, transform=None):
    st = ''.join('<stop offset="%.3f" stop-color="%s"%s/>' % (o, c, (' stop-opacity="%.3f"' % a) if a is not None else '')
                 for (o, c, *rest) in stops for a in [rest[0] if rest else None])
    extra = ''
    if fx is not None:
        extra += ' fx="%.1f" fy="%.1f"' % (fx, fy)
    if transform:
        extra += ' gradientTransform="%s"' % transform
    return '<radialGradient id="%s" gradientUnits="userSpaceOnUse" cx="%.1f" cy="%.1f" r="%.1f"%s>%s</radialGradient>' % (id_, cx, cy, r, extra, st)


# Coordenadas útiles
MX0 = (1066.27 - X0) * S          # inicio aproximado de la M
CX1 = (1101.9 - X0) * S           # fin del C


def base_defs(with_text=True):
    d = ['<path id="C" d="%s"/>' % dC, '<path id="M" d="%s"/>' % dM]
    if with_text:
        d.append('<path id="T" fill-rule="evenodd" d="%s"/>' % dW)
    d.append('<clipPath id="kC"><use href="#C" xlink:href="#C"/></clipPath>')
    d.append('<clipPath id="kM"><use href="#M" xlink:href="#M"/></clipPath>')
    if with_text:
        d.append('<clipPath id="kT"><use href="#T" xlink:href="#T" clip-rule="evenodd"/></clipPath>')
    return d


FILTERS = {
    # cepillado: vetas horizontales claras y oscuras dentro de la forma
    'cepillado': '''<filter id="cepillado" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
<feTurbulence type="fractalNoise" baseFrequency="0.0006 0.16" numOctaves="3" seed="11" result="n"/>
<feColorMatrix in="n" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0.36 0 0 0 -0.18" result="claro"/>
<feColorMatrix in="n" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -0.36 0 0 0 0.18" result="oscuro"/>
<feMerge result="vetas"><feMergeNode in="oscuro"/><feMergeNode in="claro"/></feMerge>
<feComposite in="vetas" in2="SourceAlpha" operator="in" result="v2"/>
<feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="v2"/></feMerge>
</filter>''',
    'suave12': '<filter id="suave12" x="-5%" y="-20%" width="110%" height="140%"><feGaussianBlur stdDeviation="12"/></filter>',
    'suave30': '<filter id="suave30" x="-10%" y="-40%" width="120%" height="180%"><feGaussianBlur stdDeviation="30"/></filter>',
}


def glow_filter(id_, color, sd=(6, 18, 45, 110), opac=(1, .9, .75, .55)):
    nodes = []
    merge = []
    for i, (s, o) in enumerate(zip(sd, opac)):
        nodes.append('<feGaussianBlur in="SourceGraphic" stdDeviation="%g" result="b%d"/>' % (s, i))
        nodes.append('<feColorMatrix in="b%d" type="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 %g 0" result="c%d"/>' % (i, o * 1.6, i))
    for i in reversed(range(len(sd))):
        merge.append('<feMergeNode in="c%d"/>' % i)
    merge.append('<feMergeNode in="SourceGraphic"/>')
    return '<filter id="%s" x="-25%%" y="-60%%" width="150%%" height="220%%" color-interpolation-filters="sRGB">%s<feMerge>%s</feMerge></filter>' % (id_, ''.join(nodes), ''.join(merge))


def metal_layers(shape, fill, rim, rim_w=12, sheen=None, brushed=False, shade=0.38, outline=None, outline_w=0):
    """Capas de un acabado metálico: relleno, vetas, brillo diagonal, sombra interior y filo."""
    k = 'k' + shape
    out = []
    if outline:
        out.append(use(shape, fill='none', stroke=outline, stroke_width=outline_w, stroke_linejoin='round'))
    out.append(use(shape, fill=fill, filter='url(#cepillado)' if brushed else None) if brushed else use(shape, fill=fill))
    if sheen:
        out.append('<g clip-path="url(#%s)">%s</g>' % (k, use(shape, fill=sheen)))
    if shade:
        out.append('<g clip-path="url(#%s)">%s</g>' % (k, use(shape, fill='none', stroke='#000', stroke_opacity='%.2f' % shade, stroke_width=46, filter='url(#suave12)')))
    if rim:
        out.append('<g clip-path="url(#%s)">%s</g>' % (k, use(shape, fill='none', stroke=rim, stroke_width=rim_w, stroke_linejoin='round')))
    return '\n'.join(out).replace(' filter="None"', '')


# ------------------------------------------------------------------ paletas metálicas
Y0, Y1 = 0.0, 1000.0


def g_plata_cepillada(id_):
    return lin(id_, [(0, '#f6f7f9'), (.10, '#e1e3e6'), (.24, '#a7abb1'), (.36, '#eceef1'), (.47, '#c3c6cb'), (.58, '#8d9197'),
                     (.70, '#b8bbc0'), (.82, '#eef0f2'), (.92, '#c9ccd0'), (1, '#9da1a7')], 0, Y0, 0, Y1)


def g_brillo_diagonal(id_, a=.55):
    return lin(id_, [(0, '#ffffff', 0), (.30, '#ffffff', 0), (.40, '#ffffff', a), (.47, '#ffffff', 0), (.62, '#ffffff', 0),
                     (.70, '#ffffff', a * .7), (.76, '#ffffff', 0), (1, '#ffffff', 0)], 0, 0, 4700, 1000)


def g_verde(id_):
    return lin(id_, [(0, '#e9ff5c'), (.16, '#c4f733'), (.33, '#6fd61a'), (.47, '#239f0c'), (.58, '#2aa70d'), (.70, '#79d81b'),
                     (.84, '#c9f838'), (1, '#8fe221')], MX0 + 200, -80, MX0 + 2100, 1150)


def g_rim(id_, top='#ffffff', bot='#8d9096', a_top=1, a_bot=.9):
    return lin(id_, [(0, top, a_top), (.5, top, a_top * .55), (1, bot, a_bot)], 0, 0, 0, 1000)


def g_cromo(id_):
    # reflejo de cielo y horizonte: claro arriba, línea oscura nítida, suelo claro
    return lin(id_, [(0, '#ffffff'), (.18, '#eef3f8'), (.36, '#c7d0da'), (.47, '#7d8793'), (.495, '#262b33'), (.52, '#3c434d'),
                     (.60, '#8d97a2'), (.74, '#d9e0e7'), (.88, '#fbfdff'), (1, '#aab3bd')], 0, Y0, 0, Y1)


def g_oro(id_):
    return lin(id_, [(0, '#fff6cf'), (.14, '#f6d77f'), (.30, '#d8a73c'), (.44, '#9b6514'), (.50, '#7a4a0c'), (.57, '#b07a22'),
                     (.70, '#ecc35d'), (.84, '#fff0b0'), (1, '#c48d2c')], 0, Y0, 0, Y1)


def g_oro_rosa(id_):
    return lin(id_, [(0, '#fff0ea'), (.15, '#f6cbbb'), (.32, '#d99a85'), (.46, '#a8634f'), (.52, '#8d4c3c'), (.60, '#c07e69'),
                     (.74, '#f0bfaa'), (.87, '#fff1ea'), (1, '#cf8f7a')], 0, Y0, 0, Y1)


def g_cobre(id_):
    return lin(id_, [(0, '#ffe0c2'), (.15, '#f0a86a'), (.32, '#c8692c'), (.46, '#7e3711'), (.52, '#62280a'), (.60, '#a3511f'),
                     (.74, '#e28d4f'), (.87, '#ffd1a6'), (1, '#b8612b')], 0, Y0, 0, Y1)


def g_titanio(id_):
    return lin(id_, [(0, '#9aa1aa'), (.14, '#6b727b'), (.30, '#3c4148'), (.42, '#7a818a'), (.50, '#2a2e34'), (.62, '#555b63'),
                     (.78, '#8d949d'), (.90, '#4a5058'), (1, '#2e3238')], 0, Y0, 0, Y1)


def g_acero_oscuro(id_):
    return lin(id_, [(0, '#5f646b'), (.16, '#2d3035'), (.32, '#70757c'), (.45, '#1d2024'), (.60, '#4e535a'), (.76, '#8b9097'),
                     (.88, '#3d4045'), (1, '#24272b')], 0, Y0, 0, Y1)


def g_color_m(id_, claro, medio, oscuro):
    return lin(id_, [(0, claro), (.18, medio), (.40, oscuro), (.52, oscuro), (.68, medio), (.86, claro), (1, medio)],
               MX0 + 200, -80, MX0 + 2100, 1150)


def g_holo(id_):
    return lin(id_, [(0, '#ff8fd6'), (.16, '#ffd27a'), (.32, '#b8ff9a'), (.48, '#7ef0ff'), (.64, '#a99bff'), (.80, '#ff9ee0'),
                     (1, '#8ff6ff')], 0, 0, 4700, 1400)


def g_electrico(id_):
    return lin(id_, [(0, '#d4ff3f'), (.45, '#5cf08a'), (1, '#19d3ff')], 0, 0, 4700, 1000)


# ------------------------------------------------------------------ variantes
LIMA = '#D4FF3F'
NEGRO = '#0B0B0B'


def v_metal(c_fill_fn, m_fill_fn, text_fill, c_rim=('#ffffff', '#8d9096'), m_rim=('#f3ffb0', '#4fb312'), brushed_c=True,
            brushed_m=False, sheen=True, outline=None, outline_w=0, text_rim=None, shade=.38, extra_defs=(), m_sheen=.18, c_rim_w=12):
    def build(with_text=True):
        d = base_defs(with_text)
        d += [FILTERS['cepillado'], FILTERS['suave12']]
        d.append(c_fill_fn('fC'))
        d.append(m_fill_fn('fM'))
        d.append(g_rim('rC', *c_rim))
        d.append(g_rim('rM', *m_rim))
        d.append(g_brillo_diagonal('sh', .40))
        d.append(g_brillo_diagonal('shM', m_sheen))
        d += list(extra_defs)
        body = [metal_layers('C', 'url(#fC)', 'url(#rC)', rim_w=c_rim_w, sheen='url(#sh)' if sheen else None, brushed=brushed_c, shade=shade,
                             outline=outline, outline_w=outline_w),
                metal_layers('M', 'url(#fM)', 'url(#rM)', sheen='url(#shM)' if sheen else None, brushed=brushed_m, shade=shade * .7,
                             outline=outline, outline_w=outline_w)]
        if with_text:
            if callable(text_fill):
                # el degradado está pensado para 0..1000 (alto del CM): se lleva a la franja del texto
                g = text_fill('fT').replace('gradientUnits=', 'gradientTransform="translate(0 %.1f) scale(1 %.5f)" gradientUnits=' % (
                    TEXT_TOP, (TEXT_BASE - TEXT_TOP) / 1000.0), 1)
                d.append(g)
                tf = 'url(#fT)'
            else:
                tf = text_fill
            if outline:
                body.append(use('T', fill='none', stroke=outline, stroke_width=outline_w * .6, stroke_linejoin='round'))
            body.append(use('T', fill=tf))
            if text_rim:
                body.append('<g clip-path="url(#kT)">%s</g>' % use('T', fill='none', stroke=text_rim, stroke_width=5))
        return d, body
    return build


def v_flat(c, m, t):
    def build(with_text=True):
        body = ['<path fill="%s" d="%s"/>' % (c, dC), '<path fill="%s" d="%s"/>' % (m, dM)]
        if with_text:
            body.append('<path fill="%s" fill-rule="evenodd" d="%s"/>' % (t, dW))
        return [], body
    return build


def v_neon(c_col, m_col, t_col, c_core='#ffffff', m_core='#ffffff', tube=16):
    def build(with_text=True):
        d = base_defs(with_text)
        d.append(glow_filter('gC', c_col))
        d.append(glow_filter('gM', m_col))
        d.append(glow_filter('gT', t_col, sd=(4, 12, 30, 70)))
        body = []
        for sh, col, core, g in (('C', c_col, c_core, 'gC'), ('M', m_col, m_core, 'gM')):
            body.append('<g filter="url(#%s)">%s%s</g>' % (
                g, use(sh, fill='none', stroke=col, stroke_width=tube, stroke_linejoin='round'),
                use(sh, fill='none', stroke=core, stroke_width=tube * .38, stroke_linejoin='round', stroke_opacity='.92')))
        if with_text:
            body.append('<g filter="url(#gT)">%s</g>' % use('T', fill=t_col))
            body.append(use('T', fill='#ffffff', fill_opacity='.55'))
        return d, body
    return build


def v_outline(col_c, col_m, col_t, w=18):
    def build(with_text=True):
        body = ['<path fill="none" stroke="%s" stroke-width="%g" stroke-linejoin="round" d="%s"/>' % (col_c, w, dC),
                '<path fill="none" stroke="%s" stroke-width="%g" stroke-linejoin="round" d="%s"/>' % (col_m, w, dM)]
        if with_text:
            body.append('<path fill="%s" fill-rule="evenodd" d="%s"/>' % (col_t, dW))
        return [], body
    return build


def v_carbono():
    extra = ['''<linearGradient id="cfH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#121212"/><stop offset=".5" stop-color="#3e4044"/><stop offset="1" stop-color="#121212"/></linearGradient>''',
             '''<linearGradient id="cfV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c0c0c"/><stop offset=".5" stop-color="#2c2e31"/><stop offset="1" stop-color="#0c0c0c"/></linearGradient>''',
             '''<pattern id="carbono" width="30" height="30" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><rect width="30" height="30" fill="#0a0a0a"/><rect x=".6" y=".6" width="13.8" height="13.8" rx="2" fill="url(#cfH)"/><rect x="15.6" y="15.6" width="13.8" height="13.8" rx="2" fill="url(#cfH)"/><rect x="15.6" y=".6" width="13.8" height="13.8" rx="2" fill="url(#cfV)"/><rect x=".6" y="15.6" width="13.8" height="13.8" rx="2" fill="url(#cfV)"/></pattern>''',
             lin('brilloCarbono', [(0, '#ffffff', .22), (.35, '#ffffff', .04), (.5, '#ffffff', 0), (.8, '#ffffff', .07), (1, '#ffffff', .16)], 0, 0, 0, 1000)]

    def build(with_text=True):
        d = base_defs(with_text)
        d += [FILTERS['suave12'], FILTERS['cepillado']] + extra
        d.append(g_verde('fM'))
        d.append(g_rim('rC', '#d9dde2', '#5a5e64'))
        d.append(g_rim('rM', '#f3ffb0', '#4fb312'))
        d.append(g_brillo_diagonal('sh', .45))
        body = [use('C', fill='url(#carbono)'),
                '<g clip-path="url(#kC)">%s</g>' % use('C', fill='url(#brilloCarbono)'),
                '<g clip-path="url(#kC)">%s</g>' % use('C', fill='none', stroke='#000', stroke_opacity='.6', stroke_width=46, filter='url(#suave12)'),
                '<g clip-path="url(#kC)">%s</g>' % use('C', fill='none', stroke='url(#rC)', stroke_width=12),
                metal_layers('M', 'url(#fM)', 'url(#rM)', sheen='url(#sh)')]
        if with_text:
            body.append(use('T', fill='#f2f2f2'))
        return d, body
    return build


def v_negro_brillante():
    def build(with_text=True):
        d = base_defs(with_text)
        d.append('''<filter id="relieve" x="-5%" y="-20%" width="110%" height="140%" color-interpolation-filters="sRGB">
<feGaussianBlur in="SourceAlpha" stdDeviation="9" result="b"/>
<feSpecularLighting in="b" surfaceScale="9" specularConstant="1.05" specularExponent="26" lighting-color="#ffffff" result="s"><feDistantLight azimuth="235" elevation="40"/></feSpecularLighting>
<feComposite in="s" in2="SourceAlpha" operator="in" result="s2"/>
<feComposite in="SourceGraphic" in2="s2" operator="arithmetic" k1="0" k2="1" k3=".75" k4="0"/>
</filter>''')
        d.append(lin('fNegro', [(0, '#2a2b2e'), (.45, '#111214'), (.5, '#050505'), (1, '#18191b')], 0, 0, 0, 1000))
        d.append(g_rim('rN', '#8a8f96', '#202124'))
        body = []
        for sh in ('C', 'M'):
            body.append(use(sh, fill='url(#fNegro)', filter='url(#relieve)'))
            body.append('<g clip-path="url(#k%s)">%s</g>' % (sh, use(sh, fill='none', stroke='url(#rN)', stroke_width=8)))
        if with_text:
            body.append(use('T', fill='#55585e'))
        return d, body
    return build


def v_holo():
    def build(with_text=True):
        d = base_defs(with_text)
        d += [FILTERS['suave12'], g_holo('fH'), g_brillo_diagonal('sh', .55), g_rim('rH', '#ffffff', '#c9b8ff')]
        d.append(lin('velo', [(0, '#ffffff', .35), (.5, '#ffffff', 0), (1, '#ffffff', .25)], 0, 0, 0, 1000))
        body = []
        for sh in ('C', 'M'):
            body.append(use(sh, fill='url(#fH)'))
            body.append('<g clip-path="url(#k%s)">%s%s%s</g>' % (sh, use(sh, fill='url(#velo)'), use(sh, fill='url(#sh)'),
                                                                  use(sh, fill='none', stroke='#3a2a6a', stroke_opacity='.28', stroke_width=46, filter='url(#suave12)')))
            body.append('<g clip-path="url(#k%s)">%s</g>' % (sh, use(sh, fill='none', stroke='url(#rH)', stroke_width=12)))
        if with_text:
            body.append(use('T', fill='url(#fH)'))
        return d, body
    return build


def v_electrico():
    def build(with_text=True):
        d = base_defs(with_text)
        d += [FILTERS['suave12'], g_electrico('fE'), g_brillo_diagonal('sh', .35), g_rim('rE', '#ffffff', '#0a8fb0', .9, .8)]
        body = []
        for sh in ('C', 'M'):
            body.append(use(sh, fill='url(#fE)'))
            body.append('<g clip-path="url(#k%s)">%s%s%s</g>' % (sh, use(sh, fill='url(#sh)'),
                                                                  use(sh, fill='none', stroke='#003a2a', stroke_opacity='.3', stroke_width=46, filter='url(#suave12)'),
                                                                  use(sh, fill='none', stroke='url(#rE)', stroke_width=10)))
        if with_text:
            body.append(use('T', fill='url(#fE)'))
        return d, body
    return build


# fondos
FONDO_NEGRO = ('negro', '#000000')
FONDO_BLANCO = ('blanco', '#ffffff')
FONDO_LIMA = ('lima', LIMA)

VARIANTES = [
    # (número, archivo, descripción, constructor, fondo, margen extra para brillo)
    ('01', 'original-plata-verde', 'Original en alta: C plata cepillada, M verde metálico, texto blanco. Para fondo oscuro.',
     v_metal(g_plata_cepillada, g_verde, '#f4f5f6'), FONDO_NEGRO, 0),
    ('02', 'original-sobre-blanco', 'Original para fondo claro: C acero oscuro con contorno, M verde metálico, texto negro.',
     v_metal(g_acero_oscuro, g_verde, '#111111', c_rim=('#c9cdd3', '#2a2d31'), outline='#0b0b0b', outline_w=7), FONDO_BLANCO, 0),
    ('03', 'plata-espejo', 'Todo en plata espejo (cromo), como la etiqueta de BOPP metalizado del frasco.',
     v_metal(g_cromo, g_cromo, g_cromo, m_rim=('#ffffff', '#8d9096'), brushed_c=False, shade=.30, text_rim=None, m_sheen=.40), FONDO_NEGRO, 0),
    ('04', 'plata-espejo-verde', 'C en plata espejo (cromo) y M verde metálico.',
     v_metal(g_cromo, g_verde, '#f4f5f6', brushed_c=False, shade=.30), FONDO_NEGRO, 0),
    ('05', 'negro-y-oro', 'C negro brillante con filo dorado, M y texto en oro.',
     v_metal(lambda i: lin(i, [(0, '#2b2b2b'), (.45, '#0f0f0f'), (.5, '#050505'), (1, '#1a1a1a')], 0, 0, 0, 1000), g_oro, g_oro,
             c_rim=('#ffe9a8', '#c08a2a'), m_rim=('#fff6d6', '#a87420'), brushed_c=False, shade=.25, m_sheen=.35, c_rim_w=18), FONDO_NEGRO, 0),
    ('06', 'oro-rosa', 'Todo en oro rosa.',
     v_metal(g_oro_rosa, g_oro_rosa, g_oro_rosa, c_rim=('#fff4ef', '#a8634f'), m_rim=('#fff4ef', '#a8634f'), brushed_c=False, shade=.28, m_sheen=.40), FONDO_NEGRO, 0),
    ('07', 'cobre', 'Todo en cobre pulido.',
     v_metal(g_cobre, g_cobre, g_cobre, c_rim=('#ffe6cf', '#7e3711'), m_rim=('#ffe6cf', '#7e3711'), brushed_c=False, shade=.28, m_sheen=.40), FONDO_NEGRO, 0),
    ('08', 'titanio-verde', 'C en titanio oscuro cepillado, M verde metálico. Más sobrio.',
     v_metal(g_titanio, g_verde, '#d9dcdf', c_rim=('#cfd5dc', '#3a3f46')), FONDO_NEGRO, 0),
    ('09', 'fibra-de-carbono-verde', 'C en fibra de carbono, M verde metálico.',
     v_carbono(), FONDO_NEGRO, 0),
    ('10', 'negro-brillante', 'Negro sobre negro con relieve brillante (estilo tapa del frasco).',
     v_negro_brillante(), ('grafito', '#151617'), 0),
    ('11', 'holografico', 'Holográfico iridiscente.',
     v_holo(), FONDO_NEGRO, 0),
    ('12', 'neon-verde', 'Neón verde lima: tubos de luz y texto encendido.',
     v_neon(LIMA, LIMA, LIMA, c_core='#f6ffd0', m_core='#f6ffd0'), FONDO_NEGRO, 1),
    ('13', 'neon-blanco-verde', 'Neón: C blanco y M verde lima.',
     v_neon('#e9f2ff', LIMA, '#e9f2ff', m_core='#f6ffd0'), FONDO_NEGRO, 1),
    ('14', 'contorno-blanco', 'Solo contorno blanco (para poner encima de foto o video).',
     v_outline('#ffffff', '#ffffff', '#ffffff'), FONDO_NEGRO, 0),
    ('15', 'contorno-blanco-verde', 'Contorno: C blanco, M verde lima.',
     v_outline('#ffffff', LIMA, '#ffffff'), FONDO_NEGRO, 0),
    ('16', 'plata-turquesa', 'C plata cepillada, M turquesa metálico.',
     v_metal(g_plata_cepillada, lambda i: g_color_m(i, '#8ffff0', '#22d3c5', '#06706f'), '#f4f5f6', m_rim=('#d9fffb', '#0a8f8a')), FONDO_NEGRO, 0),
    ('17', 'plata-magenta', 'C plata cepillada, M magenta metálico.',
     v_metal(g_plata_cepillada, lambda i: g_color_m(i, '#ff9be6', '#f03fb6', '#8d0c63'), '#f4f5f6', m_rim=('#ffe0f6', '#a8127a')), FONDO_NEGRO, 0),
    ('18', 'plata-amarillo', 'C plata cepillada, M amarillo metálico.',
     v_metal(g_plata_cepillada, lambda i: g_color_m(i, '#fff7a0', '#ffd21f', '#b07800'), '#f4f5f6', m_rim=('#fffbe0', '#b98300')), FONDO_NEGRO, 0),
    ('19', 'degradado-electrico', 'Degradado eléctrico de verde lima a cian.',
     v_electrico(), FONDO_NEGRO, 0),
    ('20', 'plano-blanco-verde', 'Plano a dos tintas para fondo oscuro: blanco y verde lima (sin degradados).',
     v_flat('#ffffff', LIMA, '#ffffff'), FONDO_NEGRO, 0),
    ('21', 'plano-negro-verde', 'Plano a dos tintas para fondo claro: negro y verde.',
     v_flat(NEGRO, '#3DB80C', NEGRO), FONDO_BLANCO, 0),
    ('22', 'una-tinta-negro', 'Una tinta negro (impresión, sellos, grabado).',
     v_flat('#000000', '#000000', '#000000'), FONDO_BLANCO, 0),
    ('23', 'una-tinta-blanco', 'Una tinta blanco.',
     v_flat('#ffffff', '#ffffff', '#ffffff'), FONDO_NEGRO, 0),
    ('24', 'una-tinta-verde', 'Una tinta verde lima.',
     v_flat(LIMA, LIMA, LIMA), FONDO_NEGRO, 0),
    ('25', 'negativo-sobre-verde', 'Logo negro sobre fondo verde lima.',
     v_flat(NEGRO, NEGRO, NEGRO), FONDO_LIMA, 0),
]

ISOTIPOS = [
    ('26', 'isotipo-original', 'Isotipo CM (sin texto) plata y verde, para foto de perfil.', VARIANTES[0][3], FONDO_NEGRO, 0),
    ('27', 'isotipo-verde-plano', 'Isotipo CM plano: blanco y verde lima.', VARIANTES[19][3], FONDO_NEGRO, 0),
    ('28', 'isotipo-plata-espejo', 'Isotipo CM en plata espejo.', VARIANTES[2][3], FONDO_NEGRO, 0),
    ('29', 'isotipo-neon-verde', 'Isotipo CM en neón verde.', VARIANTES[11][3], FONDO_NEGRO, 1),
]


def svg_doc(defs, body, vb, w_px, h_px, bg=None, title='CM Nutrition'):
    x, y, w, h = vb
    bg_el = '<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="%s"/>' % (x, y, w, h, bg) if bg else ''
    return ('<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="%.1f %.1f %.1f %.1f" '
            'width="%d" height="%d"><title>%s</title>%s%s\n%s\n</svg>\n' % (
                x, y, w, h, w_px, h_px, title, ('<defs>%s</defs>' % '\n'.join(defs)) if defs else '', bg_el, '\n'.join(body)))


def main():
    os.makedirs(OUT, exist_ok=True)
    jobs = []
    fichas = []
    TRANS_W = 6000           # ancho del PNG transparente
    PRES = (3840, 2160)      # presentación con fondo
    SQ = 3000                # cuadrado del isotipo
    for (num, name, desc, build, fondo, glow) in VARIANTES + ISOTIPOS:
        iso = name.startswith('isotipo')
        defs, body = build(with_text=not iso)
        bb = BB_MARK if iso else BB_ALL
        bw, bh = bb[2] - bb[0], bb[3] - bb[1]
        pad = 110 + (230 if glow else 0)
        vb = (bb[0] - pad, bb[1] - pad, bw + 2 * pad, bh + 2 * pad)
        base = '%s-%s' % (num, name)
        fondo_fijo = fondo[0] == 'lima'   # el negativo solo existe con su fondo
        # 1) SVG vectorial (transparente, salvo el negativo)
        w_px = TRANS_W
        h_px = int(round(TRANS_W * vb[3] / vb[2]))
        if iso:
            w_px = 4000
            h_px = int(round(4000 * vb[3] / vb[2]))
        svg_t = svg_doc(defs, body, vb, w_px, h_px, bg=fondo[1] if fondo_fijo else None, title='CM Nutrition — ' + desc)
        open(os.path.join(OUT, base + '.svg'), 'w').write(svg_t)
        png_t = base + ('.png' if fondo_fijo else '-transparente.png')
        jobs.append({'svg': os.path.join(OUT, base + '.svg'), 'png': os.path.join(OUT, png_t), 'w': w_px, 'h': h_px,
                     'transparente': not fondo_fijo})
        # 2) Presentación con fondo
        if iso:
            W_, H_ = SQ, SQ
            logo_w = 0.80
        else:
            W_, H_ = PRES
            logo_w = 0.64
        scale = (W_ * logo_w) / bw
        vw, vh = W_ / scale, H_ / scale
        cx, cy = bb[0] + bw / 2, bb[1] + bh / 2
        vb2 = (cx - vw / 2, cy - vh / 2, vw, vh)
        defs2 = list(defs)
        bgfill = fondo[1]
        svg_p = svg_doc(defs2, body, vb2, W_, H_, bg=bgfill, title='CM Nutrition — ' + desc)
        p_svg = os.path.join(OUT, '_pres', base + '-fondo.svg')
        os.makedirs(os.path.dirname(p_svg), exist_ok=True)
        open(p_svg, 'w').write(svg_p)
        png_p = base + '-fondo-%s.png' % fondo[0]
        if not fondo_fijo:
            jobs.append({'svg': p_svg, 'png': os.path.join(OUT, png_p), 'w': W_, 'h': H_, 'transparente': False})
        else:
            # para el negativo, la presentación 16:9 es útil igual
            jobs.append({'svg': p_svg, 'png': os.path.join(OUT, base + '-16x9.png'), 'w': W_, 'h': H_, 'transparente': False})
        # 3) El mismo encuadre (4K 16:9 o cuadrado) pero sin fondo, para montarlo directo en video
        png_e = None
        if not fondo_fijo:
            e_svg = os.path.join(OUT, '_pres', base + '-encuadre.svg')
            open(e_svg, 'w').write(svg_doc(defs2, body, vb2, W_, H_, bg=None, title='CM Nutrition — ' + desc))
            png_e = base + ('-transparente-cuadrado.png' if iso else '-transparente-4k.png')
            jobs.append({'svg': e_svg, 'png': os.path.join(OUT, png_e), 'w': W_, 'h': H_, 'transparente': True})
        fichas.append({'num': num, 'nombre': name, 'descripcion': desc, 'fondo': fondo[0], 'svg': base + '.svg',
                       'png_principal': png_t, 'png_presentacion': (png_p if not fondo_fijo else base + '-16x9.png'),
                       'png_encuadre_transparente': png_e,
                       'tam_principal': [w_px, h_px], 'tam_presentacion': [W_, H_]})
    json.dump(jobs, open(os.path.join(OUT, '_trabajos.json'), 'w'), indent=1)
    json.dump(fichas, open(os.path.join(OUT, '_fichas.json'), 'w'), indent=1, ensure_ascii=False)
    print(len(fichas), 'variantes,', len(jobs), 'renders', file=sys.stderr)


if __name__ == '__main__':
    main()
