"""Geometría maestra del logotipo CM Nutrition.

Las rectas salen de medir la versión verde/plata original (2172 px de ancho);
aquí se limpian (horizontales exactas, una sola línea base) y se escalan a
unidades donde la altura del monograma CM mide 1000.
"""
import math

# ---------------------------------------------------------------- utilidades

def inter_xy(l1, l2):
    """Intersección de dos rectas dadas como x = m*y + c, o ('h', y) horizontales, o ('v', x) verticales."""
    def as_abc(l):
        # a*x + b*y = c
        if l[0] == 'h':
            return 0.0, 1.0, l[1]
        if l[0] == 'v':
            return 1.0, 0.0, l[1]
        m, c = l
        return 1.0, -m, c
    a1, b1, c1 = as_abc(l1)
    a2, b2, c2 = as_abc(l2)
    det = a1 * b2 - a2 * b1
    x = (c1 * b2 - c2 * b1) / det
    y = (a1 * c2 - a2 * c1) / det
    return (x, y)


def _sub(a, b):
    return (a[0] - b[0], a[1] - b[1])


def _add(a, b):
    return (a[0] + b[0], a[1] + b[1])


def _mul(a, k):
    return (a[0] * k, a[1] * k)


def _norm(a):
    l = math.hypot(*a)
    return (a[0] / l, a[1] / l)


def arc_to_cubics(center, r, a0, a1):
    """Arco circular de a0 a a1 (radianes, recorrido corto) en cúbicas."""
    da = a1 - a0
    while da > math.pi:
        da -= 2 * math.pi
    while da < -math.pi:
        da += 2 * math.pi
    n = max(1, int(math.ceil(abs(da) / (math.pi / 2))))
    out = []
    step = da / n
    for i in range(n):
        t0 = a0 + step * i
        t1 = t0 + step
        k = 4.0 / 3.0 * math.tan((t1 - t0) / 4.0)
        p0 = (center[0] + r * math.cos(t0), center[1] + r * math.sin(t0))
        p3 = (center[0] + r * math.cos(t1), center[1] + r * math.sin(t1))
        c1 = (p0[0] - k * r * math.sin(t0), p0[1] + k * r * math.cos(t0))
        c2 = (p3[0] + k * r * math.sin(t1), p3[1] - k * r * math.cos(t1))
        out.append((c1, c2, p3))
    return out


def rounded_polygon(pts, radii):
    """Polígono cerrado con esquinas redondeadas.

    pts: lista de vértices; radii: radio por vértice (0 = esquina viva).
    Un vértice puede ser ('q', ctrl, end) para una curva cuadrática desde el
    punto anterior. Devuelve lista de segmentos: ('M',p) ('L',p) ('C',c1,c2,p) ('Z',).
    """
    n = len(pts)
    segs = []
    first = None
    for i in range(n):
        P = pts[i]
        r = radii[i]
        A = pts[i - 1]
        B = pts[(i + 1) % n]
        if r <= 0:
            if first is None:
                segs.append(('M', P))
                first = P
            else:
                segs.append(('L', P))
            continue
        u1 = _norm(_sub(A, P))
        u2 = _norm(_sub(B, P))
        cosang = max(-1.0, min(1.0, u1[0] * u2[0] + u1[1] * u2[1]))
        ang = math.acos(cosang)
        t = r / math.tan(ang / 2.0)
        T1 = _add(P, _mul(u1, t))
        T2 = _add(P, _mul(u2, t))
        bis = _norm(_add(u1, u2))
        dc = r / math.sin(ang / 2.0)
        C = _add(P, _mul(bis, dc))
        a0 = math.atan2(T1[1] - C[1], T1[0] - C[0])
        a1 = math.atan2(T2[1] - C[1], T2[0] - C[0])
        if first is None:
            segs.append(('M', T1))
            first = T1
        else:
            segs.append(('L', T1))
        for c1, c2, p3 in arc_to_cubics(C, r, a0, a1):
            segs.append(('C', c1, c2, p3))
    segs.append(('Z',))
    return segs


def transform_segs(segs, f):
    out = []
    for s in segs:
        if s[0] == 'Z':
            out.append(s)
        else:
            out.append((s[0],) + tuple(f(p) for p in s[1:]))
    return out


def segs_to_d(segs, prec=2):
    fmt = lambda v: ('%.*f' % (prec, v)).rstrip('0').rstrip('.') if prec else str(int(round(v)))
    parts = []
    for s in segs:
        if s[0] == 'Z':
            parts.append('Z')
        else:
            parts.append(s[0] + ' '.join(fmt(p[0]) + ',' + fmt(p[1]) for p in s[1:]))
    return ''.join(parts)


def segs_points(segs):
    for s in segs:
        if s[0] != 'Z':
            for p in s[1:]:
                yield p

# ------------------------------------------------------- medidas de referencia
TOP, BASE = 98.0, 461.0
T_out = ('h', TOP)
T_in = ('h', 194.0)
B_in = ('h', 359.5)
B_out = ('h', BASE)
O_up = (-1.4273, 624.90)
O_lo = (1.2321, -192.89)
I_up = (-1.3828, 778.23)
I_lo = (1.1999, 2.12)
# terminales del C: misma inclinación (promedio), cada una por su punto medio
_mt = (-1.3253 + -1.2949) / 2
Term_top = (_mt, (-1.3253 * 146 + 1232.55) - _mt * 146)
Term_bot = (_mt, (-1.2949 * 410 + 1504.11) - _mt * 410)

M_top = ('h', TOP)
M_left = (-0.2179, 1168.50)
M_lleg_bot = (-1.3362, 1693.16)
M_lleg_in = (-0.1838, 1294.23)
V_L_low = (1.5323, 902.21)
V_R_low = (-1.4829, 2123.97)
R_in = ('v', 1795.5)
R_out = ('v', 1921.0)
V_R_top = (-1.6566, 1978.79)
V_L_top = (1.5778, 1093.41)


def c_shape():
    P1 = inter_xy(T_out, O_up)
    P2 = inter_xy(O_up, O_lo)
    P3 = inter_xy(O_lo, B_out)
    P4 = inter_xy(B_out, Term_bot)
    tip_y = 350.5
    P5 = inter_xy(Term_bot, ('h', tip_y))       # punta de la barra inferior (ligeramente levantada)
    P6 = inter_xy(B_in, I_lo)
    P7 = inter_xy(I_lo, I_up)
    P8 = inter_xy(I_up, T_in)
    P9 = inter_xy(T_in, Term_top)
    P10 = inter_xy(Term_top, T_out)
    # la orilla superior de la barra inferior se levanta suave hacia la punta
    flick_start = (P5[0] - 58.0, 359.5)
    flick_ctrl = (P5[0] - 26.0, 359.5)
    pts = [P1, P2, P3, P4, P5, flick_start, P6, P7, P8, P9, P10]
    radii = [110, 53, 100, 2.0, 0, 0, 57, 18, 90, 0, 0]
    segs = rounded_polygon(pts, radii)
    # sustituir la recta P5 -> flick_start por una curva (va en sentido inverso: de la punta hacia adentro)
    out = []
    for i, s in enumerate(segs):
        if s[0] == 'L' and abs(s[1][0] - flick_start[0]) < 1e-6 and abs(s[1][1] - flick_start[1]) < 1e-6:
            prev = out[-1]
            p0 = prev[-1]
            # cuadrática p0 -> ctrl -> flick_start como cúbica
            c1 = (p0[0] + 2 / 3 * (flick_ctrl[0] - p0[0]), p0[1] + 2 / 3 * (flick_ctrl[1] - p0[1]))
            c2 = (flick_start[0] + 2 / 3 * (flick_ctrl[0] - flick_start[0]), flick_start[1] + 2 / 3 * (flick_ctrl[1] - flick_start[1]))
            out.append(('C', c1, c2, flick_start))
        else:
            out.append(s)
    return out


def m_shape():
    Q1 = inter_xy(M_top, M_left)
    Q2 = inter_xy(M_left, M_lleg_bot)
    Q3 = inter_xy(M_lleg_bot, M_lleg_in)
    Q4 = inter_xy(M_lleg_in, V_L_low)
    Q5 = inter_xy(V_L_low, V_R_low)
    Q6 = inter_xy(V_R_low, R_in)
    Q7 = inter_xy(R_in, B_out)
    Q8 = inter_xy(B_out, R_out)
    Q9 = inter_xy(R_out, M_top)
    Q10 = inter_xy(M_top, V_R_top)
    Q11 = inter_xy(V_R_top, V_L_top)
    Q12 = inter_xy(V_L_top, M_top)
    pts = [Q1, Q2, Q3, Q4, Q5, Q6, Q7, Q8, Q9, Q10, Q11, Q12]
    return rounded_polygon(pts, [0] * len(pts))

# ---------------------------------------------------------------- NUTRITION
# Letras construidas en vertical (y hacia abajo, 0 = altura de mayúsculas,
# H = línea base) y luego inclinadas como cursiva.
H = 79.0
WV = 18.5      # trazo vertical
WH = 15.5      # trazo horizontal
SLANT = 0.23   # inclinación (dx por unidad de alto)


def g_N(w=111.0):
    k = (29.5 + w - 2 * WV) / H
    y1 = (w - 2 * WV) / k
    pts = [(0, 0), (WV, 0), (w - WV, y1), (w - WV, 0), (w, 0), (w, H), (w - WV, H), (WV, H - y1), (WV, H), (0, H)]
    return [rounded_polygon(pts, [0] * len(pts))], w


def g_U(w=103.0):
    ro, ri = 20.0, 5.0
    outer = [(0, 0), (WV, 0), (WV, H - WH), (w - WV, H - WH), (w - WV, 0), (w, 0), (w, H), (0, H)]
    rad = [0, 0, ri, ri, 0, 0, ro, ro]
    return [rounded_polygon(outer, rad)], w


def g_T(w=96.0):
    s = (w - WV) / 2
    pts = [(0, 0), (w, 0), (w, WH), (s + WV, WH), (s + WV, H), (s, H), (s, WH), (0, WH)]
    return [rounded_polygon(pts, [0] * len(pts))], w


def g_I(w=WV):
    pts = [(0, 0), (w, 0), (w, H), (0, H)]
    return [rounded_polygon(pts, [0] * 4)], w


def g_O(w=97.0):
    ro, ri = 20.0, 5.5
    outer = rounded_polygon([(0, 0), (w, 0), (w, H), (0, H)], [ro] * 4)
    # contraforma en sentido contrario para que el relleno nonzero la perfore
    inner = rounded_polygon([(WV, WH), (WV, H - WH), (w - WV, H - WH), (w - WV, WH)], [ri] * 4)
    return [outer, inner], w


def g_R(w=97.0, leg_end=99.0):
    bowl_b = 52.0               # base de la panza
    rb, ri = 15.0, 4.0
    # recta de la pierna (orilla izquierda) y orilla derecha
    k = 1.10
    lx = lambda y: 47.5 + k * (y - 54.0)
    rx = lambda y: 70.5 + k * (y - 54.0)
    # perfil exterior (horario)
    pts = [(0, 0), (w, 0), (w, bowl_b), (rx(bowl_b), bowl_b), (rx(H), H), (lx(H), H), (lx(bowl_b), bowl_b), (WV, bowl_b), (WV, H), (0, H)]
    rad = [0, rb, rb, 0, 0, 0, 0, 0, 0, 0]
    outer = rounded_polygon(pts, rad)
    inner = rounded_polygon([(WV, WH), (WV, bowl_b - WH), (w - WV, bowl_b - WH), (w - WV, WH)], [0, 0, ri, ri])
    return [outer, inner], max(w, rx(H))


GLYPHS = {'N': g_N, 'U': g_U, 'T': g_T, 'I': g_I, 'O': g_O, 'R': g_R}


def wordmark(word='NUTRITION', x_left=None, x_right=None, top=534.0, slant=SLANT):
    """Devuelve subtrayectos de la palabra, inclinada, alineada a lo ancho."""
    glyphs = [GLYPHS[ch]() for ch in word]
    widths = [g[1] for g in glyphs]
    # el ancho "derecho" se mide sin inclinación; la inclinación agrega slant*H arriba a la derecha
    span = (x_right - slant * H) - x_left
    gap = (span - sum(widths)) / (len(word) - 1)
    out = []
    x = x_left
    base = top + H
    for (paths, w) in glyphs:
        for p in paths:
            f = lambda q, x=x: (x + q[0] + slant * (H - q[1]), top + q[1])
            out.append(transform_segs(p, f))
        x += w + gap
    return out, gap


def bbox(paths):
    xs, ys = [], []
    for segs in paths:
        for p in segs_points(segs):
            xs.append(p[0]); ys.append(p[1])
    return min(xs), min(ys), max(xs), max(ys)


def master():
    """Geometría completa en coordenadas de referencia."""
    C = c_shape()
    M = m_shape()
    cx0, _, _, _ = bbox([C])
    _, _, mx1, _ = bbox([M])
    words, gap = wordmark(x_left=cx0 + 2.0, x_right=mx1)
    return C, M, words


if __name__ == '__main__':
    C, M, W = master()
    print('C bbox', bbox([C]))
    print('M bbox', bbox([M]))
    print('text bbox', bbox(W))
