"""Genera los sprites animables de la Doctora Ania (poses 1, 3 y 6).

Las coordenadas están medidas sobre el render sin fondo de cada pose al doble
(mesa de trabajo de 1920 x 1080 a 3840 x 2160). F es la escala del render que
se usa (1 = al doble, 2 = al cuádruple).

Salida: una carpeta con PNG por estado (parpadeo, guiño, 5 aperturas de boca)
y un sprites.json con tamaños, desplazamientos y el pivote del cuello.

Uso: python3 annia_sprites.py <carpeta con sf-1.png, sf4-3.png, sf-6.png> <salida>
"""
import json, math, os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

INK = (56, 55, 54, 255); TONGUE = (231, 118, 134, 255); MOUTH_IN = (74, 44, 46, 255)
MOUTHS = [0.0, 0.3, 0.55, 0.8, 1.0]
EYE_STATES = ['abiertos', 'medio', 'cerrados', 'guino']

POSES = {
    'pose3': dict(src='sf4-3.png', crop=(1490, 460, 2350, 1700), F=2, split_head=True,
                  neck_y=800, pivot=(1915, 800), hand=(1600, 700, 1720, 840), neck_keep=(1866, 760, 1970, 800),
                  eyes={'izq': dict(box=(1780, 618, 1863, 696), lid=((1783, 661), (1822, 676), (1861, 664)), flick=((1783, 661), (1773, 652))),
                        'der': dict(box=(1917, 605, 2013, 693), lid=((1921, 655), (1965, 669), (2009, 650)), flick=((2009, 650), (2020, 640)))},
                  mouth_patch=(1826, 713, 1952, 752), mouth_top=(1880, 717), philtrum=1879, nose_bottom=709, face_box=None),
    'pose1': dict(src='sf-1.png', crop=(1330, 370, 2510, 1790), F=1, split_head=False,
                  eyes={'izq': dict(box=(1849, 704, 1947, 771), lid=((1855, 742), (1898, 756), (1942, 745)), flick=((1855, 742), (1846, 734))),
                        'der': dict(box=(1985, 667, 2077, 751), lid=((1990, 712), (2030, 726), (2072, 708)), flick=((2072, 708), (2082, 699)))},
                  mouth_patch=(1900, 782, 2046, 818), mouth_top=(1968, 786), philtrum=1968, nose_bottom=780, face_box=(1830, 650, 2100, 830)),
    'pose6': dict(src='sf-6.png', crop=(1505, 495, 2335, 1665), F=1, split_head=False,
                  eyes={'izq': dict(box=(1728, 640, 1810, 710), lid=((1733, 683), (1770, 698), (1806, 688)), flick=((1733, 683), (1724, 675))),
                        'der': dict(box=(1866, 618, 1962, 710), lid=((1872, 680), (1915, 695), (1958, 676)), flick=((1958, 676), (1968, 667)))},
                  mouth_patch=(1778, 744, 1896, 783), mouth_top=(1825, 749), philtrum=1824, nose_bottom=742, face_box=(1710, 605, 1980, 795)),
}


class Rig:
    def __init__(self, folder, cfg):
        self.c = cfg; self.F = cfg['F']; self.x0, self.y0 = cfg['crop'][:2]
        full = Image.open(os.path.join(folder, cfg['src'])).convert('RGBA')
        if cfg['F'] == 1:
            full = full.crop(cfg['crop'])
        self.full = full
        self.cache = {}

    def L(self, p):
        return ((p[0] - self.x0) * self.F, (p[1] - self.y0) * self.F)

    def Ls(self, pts, ss):
        return [(self.L(p)[0] * ss, self.L(p)[1] * ss) for p in pts]

    # ---------- utilidades de relleno ----------
    def eye_mask(self, arr, box, center):
        x0, y0 = [int(v) for v in self.L(box[:2])]; x1, y1 = [int(v) for v in self.L(box[2:])]
        sub = arr[y0:y1, x0:x1, :3].astype(int); lum = sub.mean(2)
        eye = (lum < 100) | (lum > 172) | ((sub[..., 1] - sub[..., 2] > 22) & (sub[..., 0] < sub[..., 1]))
        m = np.zeros(eye.shape, bool); cx, cy = [int(v) for v in self.L(center)]; st = [(cy - y0, cx - x0)]
        while st:
            y, x = st.pop()
            if 0 <= y < m.shape[0] and 0 <= x < m.shape[1] and eye[y, x] and not m[y, x]:
                m[y, x] = True; st += [(y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)]
        full = np.zeros(arr.shape[:2], bool); full[y0:y1, x0:x1] = m
        return full

    @staticmethod
    def grow(m, r):
        return np.asarray(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(2 * r + 1))) > 0

    @staticmethod
    def inpaint(arr, m, iters, pad):
        out = arr.astype(float).copy(); ys, xs = np.where(m)
        y0, y1 = max(ys.min() - pad, 0), ys.max() + pad + 1; x0, x1 = max(xs.min() - pad, 0), xs.max() + pad + 1
        sub = out[y0:y1, x0:x1].copy(); mm = m[y0:y1, x0:x1]
        rgb = sub[..., :3]; lum = rgb.mean(2); sat = rgb.max(2) - rgb.min(2)
        fur = (lum > 108) & (lum < 168) & (sat < 40) & (sub[..., 3] > 250) & ~mm
        free = ~fur; sub[free] = sub[fur].mean(0)
        for _ in range(iters):
            avg = (np.roll(sub, 1, 0) + np.roll(sub, -1, 0) + np.roll(sub, 1, 1) + np.roll(sub, -1, 1)) / 4
            sub[free] = avg[free]
        reg = out[y0:y1, x0:x1]; reg[mm] = sub[mm]; reg[..., 3][mm] = 255
        return out.clip(0, 255).astype(np.uint8)

    # ---------- estados ----------
    def base(self, eyes, mouth_open):
        key = (eyes, mouth_open)
        if key in self.cache: return self.cache[key]
        arr = np.asarray(self.full).copy(); F = self.F
        closed = {'abiertos': [], 'medio': ['izq', 'der'], 'cerrados': ['izq', 'der'], 'guino': ['izq']}[eyes]
        for k in closed:
            e = self.c['eyes'][k]; x0, y0, x1, y1 = e['box']
            m = self.grow(self.eye_mask(arr, e['box'], ((x0 + x1) // 2, (y0 + y1) // 2 + 8)), 3 * F)
            if eyes == 'medio':
                m[int(self.L((0, (y0 + y1) / 2 + 2))[1]):] = False
            arr = self.inpaint(arr, m, 400 * F, 14 * F)
        if mouth_open:
            x0, y0 = [int(v) for v in self.L(self.c['mouth_patch'][:2])]; x1, y1 = [int(v) for v in self.L(self.c['mouth_patch'][2:])]
            sub = arr[y0:y1, x0:x1, :3].astype(int); lum = sub.mean(2); sat = sub.max(2) - sub.min(2)
            m = np.zeros(arr.shape[:2], bool); m[y0:y1, x0:x1] = (lum < 118) | (sat > 55)
            arr = self.inpaint(arr, self.grow(m, 3 * F), 400 * F, 14 * F)
        img = Image.fromarray(arr, 'RGBA'); self.cache[key] = img
        return img

    def face(self, eyes='abiertos', mouth=0.0):
        F = self.F; ss = 2; mopen = mouth > 0.12
        base = self.base(eyes, mopen)
        if eyes == 'abiertos' and not mopen: return base
        ov = Image.new('RGBA', (base.width * ss, base.height * ss), (0, 0, 0, 0)); d = ImageDraw.Draw(ov)
        q = lambda p0, p1, p2, n=24: [((1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0], (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1]) for t in [i / n for i in range(n + 1)]]
        for k, e in self.c['eyes'].items():
            x0, y0, x1, y1 = e['box']
            if eyes == 'cerrados' or (eyes == 'guino' and k == 'izq'):
                d.line(self.Ls(q(*e['lid']), ss), fill=INK, width=7 * F * ss, joint='curve'); d.line(self.Ls(e['flick'], ss), fill=INK, width=5 * F * ss)
            elif eyes == 'medio':
                mid = (y0 + y1) / 2 + 2
                d.line(self.Ls(q((x0 + 3, mid), ((x0 + x1) / 2, mid + 4), (x1 - 3, mid - 1)), ss), fill=INK, width=7 * F * ss, joint='curve')
        if mopen:
            mx, my = self.c['mouth_top']; w = 30 + 8 * mouth; depth = 6 + 30 * mouth
            top = q((mx - w, my - 1), (mx, my + 3), (mx + w, my - 1), 16)
            bot = [(mx + w * math.cos(a), my + depth * math.sin(a)) for a in [i * math.pi / 24 for i in range(25)]]
            d.polygon(self.Ls(top + bot, ss), fill=MOUTH_IN)
            tw, th = w * 0.62, depth * 0.48
            d.chord(self.Ls([(mx - tw, my + depth - th * 1.6), (mx + tw, my + depth + th * 0.4)], ss), 180, 360, fill=TONGUE)
            d.polygon(self.Ls(top + bot, ss), outline=INK, width=4 * F * ss)
            d.line(self.Ls(q((mx - w - 6, my - 6), (mx - w - 1, my + 1), (mx - w + 4, my + 1), 8), ss), fill=INK, width=5 * F * ss)
            d.line(self.Ls(q((mx + w + 6, my - 6), (mx + w + 1, my + 1), (mx + w - 4, my + 1), 8), ss), fill=INK, width=5 * F * ss)
            px = self.c['philtrum']; d.line(self.Ls([(px, self.c['nose_bottom']), (px, my + 1)], ss), fill=INK, width=5 * F * ss)
        ov = ov.resize(base.size, Image.LANCZOS); out = base.copy(); out.alpha_composite(ov)
        return out


def with_alpha(img, mask):
    a = np.asarray(img).copy(); a[..., 3] = (a[..., 3].astype(np.uint16) * np.asarray(mask).astype(np.uint16) // 255).astype(np.uint8)
    return Image.fromarray(a, 'RGBA')


def export(folder, out):
    os.makedirs(out, exist_ok=True); meta = {}
    for name, cfg in POSES.items():
        r = Rig(folder, cfg); W, H = r.full.size; info = dict(w=W, h=H, F=cfg['F'], states={})
        if cfg['split_head']:
            cut = int(r.L((0, cfg['neck_y']))[1]); f10 = 10 * cfg['F']
            hm = Image.new('L', (W, H), 0); d = ImageDraw.Draw(hm); d.rectangle([0, 0, W, cut - f10], fill=255)
            for i in range(f10): d.line([(0, cut - f10 + i), (W, cut - f10 + i)], fill=int(255 * (1 - i / f10)))
            hx0, hy0 = r.L(cfg['hand'][:2]); hx1, hy1 = r.L(cfg['hand'][2:]); d.rectangle([hx0, hy0, hx1, hy1], fill=0)
            nk = Image.new('L', (W, H), 0); ImageDraw.Draw(nk).rectangle([*r.L(cfg['neck_keep'][:2]), *r.L(cfg['neck_keep'][2:])], fill=255)
            keep = Image.composite(Image.new('L', (W, H), 255), hm.point(lambda v: 255 - v), nk)
            with_alpha(r.full, keep).save(f'{out}/{name}-cuerpo.png', optimize=True)
            hb = (0, 0, W, cut + 2); info['head_box'] = hb; info['pivot'] = list(r.L(cfg['pivot']))
            for ev in EYE_STATES:
                for mi, mv in enumerate(MOUTHS):
                    img = with_alpha(r.face(ev, mv), hm).crop(hb)
                    fn = f'{name}-cabeza-{ev}-{mi}.png'; img.save(f'{out}/{fn}', optimize=True); info['states'][f'{ev}-{mi}'] = fn
        else:
            r.full.save(f'{out}/{name}-base.png', optimize=True)
            fb = [int(v) for v in (*r.L(cfg['face_box'][:2]), *r.L(cfg['face_box'][2:]))]; info['face_box'] = fb
            for ev in EYE_STATES:
                for mi, mv in enumerate(MOUTHS):
                    img = r.face(ev, mv).crop(fb)
                    fn = f'{name}-cara-{ev}-{mi}.png'; img.save(f'{out}/{fn}', optimize=True); info['states'][f'{ev}-{mi}'] = fn
        meta[name] = info; print(name, W, H, len(info['states']), 'estados')
    json.dump(meta, open(f'{out}/sprites.json', 'w'), indent=1)


if __name__ == '__main__':
    export(sys.argv[1], sys.argv[2])
