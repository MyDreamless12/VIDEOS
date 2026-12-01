"""Rig sencillo de la Doctora Annia (pose 3, de pie saludando).

Separa la cabeza del cuerpo a partir del render sin fondo de la pose 3
(3840 x 2160, coordenadas de la mesa de trabajo al doble) y dibuja
parpadeo y boca abierta. Las coordenadas salen de medir el arte original.
"""
import math
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

FUR = (146, 143, 139, 255)
INK = (56, 55, 54, 255)
TONGUE = (231, 118, 134, 255)
MOUTH_IN = (74, 44, 46, 255)

CROP = (1490, 460, 2350, 1700)          # caja del personaje en el render 2x
PIVOT = (1915, 800)                      # base del cuello: giro de la cabeza
NECK_Y = 800                             # corte cabeza / cuerpo
HAND = (1600, 700, 1720, 840)            # mano levantada (se queda con el cuerpo)
EYES = {                                 # caja de cada ojo y línea del párpado
    'izq': dict(box=(1780, 618, 1863, 696), lid=((1783, 661), (1822, 676), (1861, 664)), flick=((1783, 661), (1773, 652))),
    'der': dict(box=(1917, 605, 2013, 693), lid=((1921, 655), (1965, 669), (2009, 650)), flick=((2009, 650), (2020, 640))),
}
MOUTH_PATCH = (1826, 713, 1952, 752)     # zona de la sonrisa original
MOUTH_TOP = (1880, 717)
SS = 2                                    # sobremuestreo de los dibujos


def _loc(p):
    return (p[0] - CROP[0], p[1] - CROP[1])


def _with_alpha(img, mask):
    """Recorta con máscara multiplicando solo el canal alfa (sin oscurecer los bordes)."""
    a = np.asarray(img).copy()
    a[..., 3] = (a[..., 3].astype(np.uint16) * np.asarray(mask).astype(np.uint16) // 255).astype(np.uint8)
    return Image.fromarray(a, 'RGBA')


def load_layers(sf3_path):
    full = Image.open(sf3_path).convert('RGBA').crop(CROP)
    w, h = full.size
    head_mask = Image.new('L', (w, h), 0)
    d = ImageDraw.Draw(head_mask)
    cut = _loc((0, NECK_Y))[1]
    d.rectangle([0, 0, w, cut - 10], fill=255)
    for i in range(10):                       # borde suave en el corte del cuello
        d.line([(0, cut - 10 + i), (w, cut - 10 + i)], fill=int(255 * (1 - i / 10)))
    hx0, hy0 = _loc(HAND[:2]); hx1, hy1 = _loc(HAND[2:])
    d.rectangle([hx0, hy0, hx1, hy1], fill=0)
    head = _with_alpha(full, head_mask)
    inv = head_mask.point(lambda v: 255 - v)
    # el cuerpo conserva una franja del cuello bajo la barbilla para tapar huecos al girar
    neck_keep = Image.new('L', (w, h), 0)
    ImageDraw.Draw(neck_keep).rectangle([*_loc((1866, 760)), *_loc((1970, NECK_Y))], fill=255)
    keep = Image.composite(Image.new('L', (w, h), 255), inv, neck_keep)
    body_only = _with_alpha(full, keep)
    return head, body_only


def _quad(p0, p1, p2, n=24):
    return [((1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t ** 2 * p2[0],
             (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t ** 2 * p2[1]) for t in [i / n for i in range(n + 1)]]


def _overlay(size):
    return Image.new('RGBA', (size[0] * SS, size[1] * SS), (0, 0, 0, 0))


def _s(pts):
    return [(_loc(p)[0] * SS, _loc(p)[1] * SS) for p in pts]


def _eye_mask(arr, box, center):
    """Píxeles del ojo (contorno, blanco, iris) conectados al centro, dentro de su caja."""
    x0, y0, x1, y1 = [int(v) for v in (*_loc(box[:2]), *_loc(box[2:]))]
    sub = arr[y0:y1, x0:x1, :3].astype(int)
    lum = sub.mean(2)
    eye = (lum < 100) | (lum > 172) | ((sub[..., 1] - sub[..., 2] > 22) & (sub[..., 0] < sub[..., 1]))
    m = np.zeros(eye.shape, bool); cx, cy = _loc(center); stack = [(cy - y0, cx - x0)]
    while stack:
        y, x = stack.pop()
        if 0 <= y < m.shape[0] and 0 <= x < m.shape[1] and eye[y, x] and not m[y, x]:
            m[y, x] = True; stack += [(y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)]
    full = np.zeros(arr.shape[:2], bool); full[y0:y1, x0:x1] = m
    return full


def _grow(m, r):
    img = Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(2 * r + 1))
    return np.asarray(img) > 0


def _inpaint(arr, m, iters=400, pad=14):
    """Rellena la máscara difundiendo solo el color del pelaje vecino (sin bordes ni manchas)."""
    out = arr.astype(float).copy()
    ys, xs = np.where(m)
    y0, y1 = max(ys.min() - pad, 0), ys.max() + pad + 1
    x0, x1 = max(xs.min() - pad, 0), xs.max() + pad + 1
    sub = out[y0:y1, x0:x1].copy(); mm = m[y0:y1, x0:x1]
    rgb = sub[..., :3]; lum = rgb.mean(2); sat = rgb.max(2) - rgb.min(2)
    fur = (lum > 108) & (lum < 168) & (sat < 40) & (sub[..., 3] > 250) & ~mm
    free = ~fur
    sub[free] = sub[fur].mean(0)
    for _ in range(iters):
        avg = (np.roll(sub, 1, 0) + np.roll(sub, -1, 0) + np.roll(sub, 1, 1) + np.roll(sub, -1, 1)) / 4
        sub[free] = avg[free]
    region = out[y0:y1, x0:x1]
    region[mm] = sub[mm]; region[..., 3][mm] = 255
    return out.clip(0, 255).astype(np.uint8)


_CACHE = {}


def _base(head, blink_state, mouth_open):
    key = (id(head), blink_state, mouth_open)
    if key in _CACHE:
        return _CACHE[key]
    arr = np.asarray(head).copy()
    if blink_state:
        for e in EYES.values():
            x0, y0, x1, y1 = e['box']
            m = _grow(_eye_mask(arr, e['box'], ((x0 + x1) // 2, (y0 + y1) // 2 + 8)), 3)
            if blink_state == 'medio':
                cut = int(_loc((0, (y0 + y1) / 2 + 2))[1]); m[cut:] = False
            arr = _inpaint(arr, m)
    if mouth_open:
        x0, y0, x1, y1 = [int(v) for v in (*_loc(MOUTH_PATCH[:2]), *_loc(MOUTH_PATCH[2:]))]
        sub = arr[y0:y1, x0:x1, :3].astype(int).mean(2)
        m = np.zeros(arr.shape[:2], bool); m[y0:y1, x0:x1] = sub < 118
        arr = _inpaint(arr, _grow(m, 3))
    img = Image.fromarray(arr, 'RGBA'); _CACHE[key] = img
    return img


def draw_face(head, blink=0.0, mouth=0.0):
    """blink: 0 abierto, 0.5 medio, 1 cerrado. mouth: 0 cerrada (original) a 1 muy abierta."""
    bstate = None if blink <= 0.05 else ('medio' if blink < 0.75 else 'cerrado')
    mopen = mouth > 0.12
    if not bstate and not mopen:
        return head
    base = _base(head, bstate, mopen)
    ov = _overlay(head.size); d = ImageDraw.Draw(ov)
    for e in EYES.values():
        x0, y0, x1, y1 = e['box']
        if bstate == 'cerrado':
            d.line(_s(_quad(*e['lid'])), fill=INK, width=7 * SS, joint='curve')
            d.line(_s(e['flick']), fill=INK, width=5 * SS)
        elif bstate == 'medio':
            mid = (y0 + y1) / 2 + 2
            d.line(_s(_quad((x0 + 3, mid), ((x0 + x1) / 2, mid + 4), (x1 - 3, mid - 1))), fill=INK, width=7 * SS, joint='curve')
    if mopen:
        mx, my = MOUTH_TOP; w = 30 + 8 * mouth; depth = 6 + 30 * mouth
        top = _quad((mx - w, my - 1), (mx, my + 3), (mx + w, my - 1), 16)
        bot = [(mx + w * math.cos(a), my + depth * math.sin(a)) for a in [i * math.pi / 24 for i in range(25)]]
        d.polygon(_s(top + bot), fill=MOUTH_IN)
        tw, th = w * 0.62, depth * 0.48
        d.chord(_s([(mx - tw, my + depth - th * 1.6), (mx + tw, my + depth + th * 0.4)]), 180, 360, fill=TONGUE)
        d.polygon(_s(top + bot), outline=INK, width=4 * SS)
        d.line(_s(_quad((mx - w - 6, my - 6), (mx - w - 1, my + 1), (mx - w + 4, my + 1), 8)), fill=INK, width=5 * SS)
        d.line(_s(_quad((mx + w + 6, my - 6), (mx + w + 1, my + 1), (mx + w - 4, my + 1), 8)), fill=INK, width=5 * SS)
        d.line(_s([(1879, 709), (1879, my + 1)]), fill=INK, width=5 * SS)
    ov = ov.resize(head.size, Image.LANCZOS)
    out = base.copy(); out.alpha_composite(ov)
    return out


def pose(head, body, blink=0.0, mouth=0.0, tilt=0.0):
    h = draw_face(head, blink, mouth)
    if abs(tilt) > 0.01:
        h = h.rotate(tilt, resample=Image.BICUBIC, center=_loc(PIVOT))
    out = body.copy(); out.alpha_composite(h)
    return out
