"""Prepara la cabeza de Ania para la boca articulada: borra la boca y los bigotes del dibujo original.

Uso: python3 marca/annia/limpiar_cabeza.py
  - Lee sprites/pose3-cabeza-{ojos}-0.png (dibujo original, no se modifica).
  - Escribe sprites/cabeza-limpia/pose3-cabeza-{ojos}-0.png: la misma cabeza sin la boca (línea en «W», su sombra y la
    marca de la barbilla) y sin los bigotes, que ania.js vuelve a dibujar en vector para poder moverlos.
  - Escribe sprites/cabeza-limpia/bigotes.json: el trazo medido de cada bigote (puntos del centro y grosor), desde
    su raíz junto al ojo hasta la punta. La raíz se queda en el dibujo y sirve de pivote.
"""
import json, os
import numpy as np
from PIL import Image

AQUI = os.path.dirname(os.path.abspath(__file__))
SPR = os.path.join(AQUI, 'sprites'); OUT = os.path.join(SPR, 'cabeza-limpia')
OJOS = ['abiertos', 'medio', 'cerrados', 'guino']
PELO = (146, 143, 139)

# Zona de la boca original (sin tocar la nariz): se rellena con el color del pelaje, que ahí es parejo.
BOCA = [(680, 493), (734, 493), (737, 507), (823, 507), (826, 493), (918, 493), (918, 584), (680, 584)]
# Bigotes: punto de la raíz (se queda fijo en el dibujo) y punta; el trazo se mide entre ambos.
BIGOTES = {'izq-arriba': ((606, 453), (503, 435)), 'izq-abajo': ((608, 481), (466, 541)),
           'der-arriba': ((1030, 418), (1126, 400)), 'der-abajo': ((1030, 448), (1162, 508))}


def dentro(poly, X, Y):
    """Máscara de los puntos dentro de un polígono (regla par-impar)."""
    m = np.zeros(X.shape, bool); n = len(poly)
    for i in range(n):
        (x1, y1), (x2, y2) = poly[i], poly[(i + 1) % n]
        c = ((y1 > Y) != (y2 > Y)) & (X < (x2 - x1) * (Y - y1) / ((y2 - y1) or 1e-9) + x1)
        m ^= c
    return m


def medir(im, raiz, punta):
    """Centro y grosor del bigote cada 3 px a lo largo de la recta raíz→punta (busca el trazo oscuro a lo ancho)."""
    L = im[..., :3].mean(-1); a = im[..., 3]
    neutro = np.abs(im[..., 0] - im[..., 2]) < 16
    oscuro = np.where((a > 60) & neutro, np.clip((PELO[1] - L) / (PELO[1] - 54), 0, 1), 0)
    R, P = np.array(raiz, float), np.array(punta, float)
    d = P - R; largo = np.hypot(*d); u = d / largo; nrm = np.array([-u[1], u[0]])
    pts, off = [], 0.0
    for s in np.arange(0, largo + 1, 3):
        c = R + u * s + nrm * off
        ks = np.arange(-9, 9.5, .5); q = c[None] + ks[:, None] * nrm[None]
        v = np.array([oscuro[int(round(y)), int(round(x))] if 0 <= y < im.shape[0] and 0 <= x < im.shape[1] else 0 for x, y in q])
        if v.sum() < .4: continue
        k = (v * ks).sum() / v.sum(); off += k * .6
        pts.append([round(float(c[0] + nrm[0] * k), 1), round(float(c[1] + nrm[1] * k), 1), round(float(v.sum() * .5), 1)])
    return pts


def main():
    os.makedirs(OUT, exist_ok=True)
    base = np.array(Image.open(os.path.join(SPR, 'pose3-cabeza-abiertos-0.png')).convert('RGBA')).astype(float)
    trazos = {k: medir(base, *v) for k, v in BIGOTES.items()}
    H, W = base.shape[:2]; Y, X = np.mgrid[0:H, 0:W]
    boca = dentro(BOCA, X, Y)
    # pasillo de cada bigote (±6 px alrededor del trazo medido), sin los primeros 8 px junto a la raíz
    pasillo = np.zeros((H, W), bool)
    for k, pts in trazos.items():
        P = np.array([p[:2] for p in pts])
        for i in range(len(P) - 1):
            a, b = P[i], P[i + 1]
            if np.hypot(*(a - P[0])) < 8: continue
            x0, x1 = int(min(a[0], b[0]) - 8), int(max(a[0], b[0]) + 9); y0, y1 = int(min(a[1], b[1]) - 8), int(max(a[1], b[1]) + 9)
            xs, ys = X[y0:y1, x0:x1], Y[y0:y1, x0:x1]
            ab = b - a; t = np.clip(((xs - a[0]) * ab[0] + (ys - a[1]) * ab[1]) / (ab @ ab), 0, 1)
            dist = np.hypot(xs - (a[0] + t * ab[0]), ys - (a[1] + t * ab[1]))
            pasillo[y0:y1, x0:x1] |= dist <= 6
    for o in OJOS:
        im = np.array(Image.open(os.path.join(SPR, f'pose3-cabeza-{o}-0.png')).convert('RGBA')).astype(float)
        im[boca, :3] = PELO; im[boca, 3] = 255
        # bigotes: se rellena el pasillo con lo que hay alrededor (pelaje, chapita o transparente), de afuera hacia adentro
        m = pasillo.copy()
        for _ in range(12):
            if not m.any(): break
            ys, xs = np.nonzero(m); nuevo = []
            for y, x in zip(ys, xs):
                y0, y1, x0, x1 = max(0, y - 2), min(H, y + 3), max(0, x - 2), min(W, x + 3)
                ok = ~m[y0:y1, x0:x1]
                if ok.sum() < 3: continue
                vec = im[y0:y1, x0:x1][ok]
                trans = (vec[:, 3] < 128).sum() > len(vec) / 2
                nuevo.append((y, x, (0, 0, 0, 0) if trans else tuple(np.median(vec[vec[:, 3] >= 128], 0))))
            for y, x, c in nuevo: im[y, x] = c; m[y, x] = False
        Image.fromarray(im.round().clip(0, 255).astype(np.uint8)).save(os.path.join(OUT, f'pose3-cabeza-{o}-0.png'), optimize=True)
    json.dump({'nota': 'Trazo de los bigotes originales: [x, y, grosor] de la raíz a la punta (px de la cabeza pose3).', 'bigotes': trazos},
              open(os.path.join(OUT, 'bigotes.json'), 'w'), ensure_ascii=False, indent=1)
    print('cabeza limpia lista:', {k: len(v) for k, v in trazos.items()})


if __name__ == '__main__':
    main()
