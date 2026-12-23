"""Recorta la botella del Citrus 21 Total en spray de la foto del cliente (fondo blanco) para la escena del desinfectante.

Uso (desde la raíz del repo): python3 cm-nutrition/presentacion-producto/recorte_spray.py
Lee apoyo/foto-citrus21-spray.jpg y escribe animacion/img/citrus21-spray.png (con transparencia). Necesita numpy, Pillow y scipy.
La foto trae impresa en la orilla la caducidad de esa botella de muestra (vertical, junto al logotipo): se borra, porque
no es la de la botella que se usa. Lo demás de la etiqueta queda como está.
"""
import os
import numpy as np
from PIL import Image
from scipy import ndimage as nd

A = os.path.dirname(os.path.abspath(__file__))
a = np.asarray(Image.open(os.path.join(A, 'apoyo', 'foto-citrus21-spray.jpg')).convert('RGB')).astype(float)
H, W, _ = a.shape

# máscara: lo que no es el blanco del fondo (el que se alcanza desde las orillas de la imagen)
fondo = a.min(2) >= 245
lab, _ = nd.label(fondo)
orilla = np.unique(np.r_[lab[5, 5:-5], lab[-5, 5:-5], lab[5:-5, 5], lab[5:-5, -5]])
m = ~np.isin(lab, orilla[orilla > 0])
m = nd.binary_opening(m, iterations=2)
lab, n = nd.label(m); m = lab == (np.argmax(nd.sum(m, lab, range(1, n + 1))) + 1)
m = nd.binary_fill_holes(m)

# costados del cuerpo (de y = 760 a 1840): la foto venía mal recortada y con ondas; se ajustan a una curva suave
ys = np.arange(760, 1841); izq = np.array([np.argmax(m[y]) for y in ys]); der = np.array([W - 1 - np.argmax(m[y][::-1]) for y in ys])
pi, pd = np.polyfit(ys, izq, 2), np.polyfit(ys, der, 2)
xx = np.arange(W)
for y in ys:
    k = min(1, (y - 760) / 60, (1840 - y) / 40)
    l = (1 - k) * izq[y - 760] + k * (np.polyval(pi, y) + 5); d = (1 - k) * der[y - 760] + k * (np.polyval(pd, y) - 4)
    m[y] = (xx >= l) & (xx <= d)
# base: la foto traía el fondo de la botella mordido; se cierra con esquinas redondas
l0, d0, yb, rad = np.polyval(pi, 1840) + 5, np.polyval(pd, 1840) - 4, 1888, 46
for y in range(1800, H):
    f = max(0, y - (yb - rad)); q = rad - np.sqrt(max(0, rad ** 2 - f ** 2)) if y <= yb else 1e9
    m[y] = (xx >= l0 + q) & (xx <= d0 - q)
alfa = np.clip((nd.gaussian_filter(m.astype(float), 2.0) - 0.45) / 0.4, 0, 1)

# borra la caducidad impresa de la muestra: rellena esa franja con el color de al lado
for y in range(925, 1127):
    base = a[y - 1:y + 2, 549:554].mean((0, 1))
    a[y, 505:549] = base
a[920:1130, 500:553] = nd.gaussian_filter(a[920:1130, 500:553], (3, 2, 0))
# las orillas del recorte traen restos del blanco del fondo: se llenan con el color de más adentro
dentro = nd.binary_erosion(m, iterations=5)
idx = nd.distance_transform_edt(~dentro, return_distances=False, return_indices=True)
a = a[idx[0], idx[1]]

# el gatillo es de plástico translúcido casi blanco: se le sube el contraste para que se le note la forma
k = np.clip((590 - np.arange(H)) / 60, 0, 1)[:, None, None]
a = a * (1 - k) + (255 - np.clip((255 - a) * 2.3, 0, 190)) * k

# volumen: oscurece un poco los costados del cuerpo para que se vea redondo sobre el fondo oscuro
som = np.ones((H, W))
for y in range(560, H):
    f = np.where(m[y])[0]
    if len(f) < 50: continue
    u = (xx - (f[0] + f[-1]) / 2) / ((f[-1] - f[0]) / 2)
    som[y] = 1 - 0.42 * np.clip(np.abs(u), 0, 1) ** 5 - 0.06 * (u > 0) * np.clip(u, 0, 1)
som = nd.gaussian_filter(som, 3)
sal = np.dstack([np.clip(a * som[..., None] * 0.97, 0, 255), alfa * 255]).astype('uint8')
im = Image.fromarray(sal, 'RGBA').crop((380, 0, 1000, H))
im.save(os.path.join(A, 'animacion', 'img', 'citrus21-spray.png'), optimize=True)
print(im.size)
