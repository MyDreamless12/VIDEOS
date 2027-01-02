// Modelado con campos de distancia (SDF) → malla suave, sin archivos externos.
// Sirve para formas orgánicas: brazos, pierna de pollo, aguacate, personajes. Se describe la forma con una función
// f(x, y, z) (negativa adentro) y mallaSDF la convierte en triángulos («surface nets») con normales del gradiente.

const L = Math.hypot, lim = (v, a, b) => Math.min(b, Math.max(a, v));
export const S = {
  esfera: (x, y, z, c, r) => L(x - c[0], y - c[1], z - c[2]) - r,
  elip: (x, y, z, c, r) => { const X = x - c[0], Y = y - c[1], Z = z - c[2], k0 = L(X / r[0], Y / r[1], Z / r[2]), k1 = L(X / r[0] ** 2, Y / r[1] ** 2, Z / r[2] ** 2); return k1 < 1e-9 ? -Math.min(...r) : k0 * (k0 - 1) / k1; },
  // cápsula con radio que cambia de ra a rb
  caps: (x, y, z, a, b, ra, rb = ra) => { const bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2], px = x - a[0], py = y - a[1], pz = z - a[2]; const h = lim((px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz), 0, 1); return L(px - bx * h, py - by * h, pz - bz * h) - (ra + (rb - ra) * h); },
  caja: (x, y, z, c, b, r) => { const qx = Math.abs(x - c[0]) - b[0] + r, qy = Math.abs(y - c[1]) - b[1] + r, qz = Math.abs(z - c[2]) - b[2] + r; return L(Math.max(qx, 0), Math.max(qy, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qy, qz), 0) - r; },
  une: (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; },
  resta: (a, b, k) => { const h = Math.max(k - Math.abs(a + b), 0) / k; return Math.max(a, -b) + h * h * k * .25; },
};

// ruido de valor suave en 3D (−1 a 1)
const H = (i, j, k) => { let h = (i * 374761393 + j * 668265263 + k * 2147483647) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
export const ruido3 = (x, y, z) => { const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), s = (u) => u * u * (3 - 2 * u), u = s(x - i), v = s(y - j), w = s(z - k), m = (a, b, t) => a + (b - a) * t;
  return m(m(m(H(i, j, k), H(i + 1, j, k), u), m(H(i, j + 1, k), H(i + 1, j + 1, k), u), v), m(m(H(i, j, k + 1), H(i + 1, j, k + 1), u), m(H(i, j + 1, k + 1), H(i + 1, j + 1, k + 1), u), v), w) * 2 - 1; };

// caja = [x0, y0, z0, x1, y1, z1]; h = tamaño de celda; color(x, y, z, nx, ny, nz) → [r, g, b] lineal (opcional)
export function mallaSDF(THREE, f, caja, h, color = null) {
  const [x0, y0, z0, x1, y1, z1] = caja, nx = Math.ceil((x1 - x0) / h) + 1, ny = Math.ceil((y1 - y0) / h) + 1, nz = Math.ceil((z1 - z0) / h) + 1;
  const g = new Float32Array(nx * ny * nz), id = (i, j, k) => i + nx * (j + ny * k);
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) g[id(i, j, k)] = f(x0 + i * h, y0 + j * h, z0 + k * h);
  const celda = new Int32Array(nx * ny * nz).fill(-1), P = [], I = [];
  const E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]], v = new Float32Array(8);
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let m = 0; for (let c = 0; c < 8; c++) { v[c] = g[id(i + (c & 1), j + ((c >> 1) & 1), k + (c >> 2))]; if (v[c] < 0) m |= 1 << c; }
    if (m === 0 || m === 255) continue;
    let sx = 0, sy = 0, sz = 0, n = 0;
    for (const [a, b] of E) { if ((v[a] < 0) === (v[b] < 0)) continue; const t = v[a] / (v[a] - v[b]); sx += (a & 1) + ((b & 1) - (a & 1)) * t; sy += ((a >> 1) & 1) + (((b >> 1) & 1) - ((a >> 1) & 1)) * t; sz += (a >> 2) + ((b >> 2) - (a >> 2)) * t; n++; }
    celda[id(i, j, k)] = P.length / 3; P.push(x0 + (i + sx / n) * h, y0 + (j + sy / n) * h, z0 + (k + sz / n) * h);
  }
  const quad = (a, b, c, d, inv) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; if (inv) I.push(a, c, b, a, d, c); else I.push(a, b, c, a, c, d); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const s = g[id(i, j, k)] < 0;
    if (s !== (g[id(i + 1, j, k)] < 0)) quad(celda[id(i, j - 1, k - 1)], celda[id(i, j, k - 1)], celda[id(i, j, k)], celda[id(i, j - 1, k)], !s);
    if (s !== (g[id(i, j + 1, k)] < 0)) quad(celda[id(i - 1, j, k - 1)], celda[id(i - 1, j, k)], celda[id(i, j, k)], celda[id(i, j, k - 1)], !s);
    if (s !== (g[id(i, j, k + 1)] < 0)) quad(celda[id(i - 1, j - 1, k)], celda[id(i, j - 1, k)], celda[id(i, j, k)], celda[id(i - 1, j, k)], !s);
  }
  const N = new Float32Array(P.length), C = color ? new Float32Array(P.length) : null, e = h * .7;
  for (let q = 0; q < P.length; q += 3) {
    for (let it = 0; it < 2; it++) {
      const x = P[q], y = P[q + 1], z = P[q + 2]; let a = f(x + e, y, z) - f(x - e, y, z), b = f(x, y + e, z) - f(x, y - e, z), c = f(x, y, z + e) - f(x, y, z - e); const l = L(a, b, c) || 1; a /= l; b /= l; c /= l;
      N[q] = a; N[q + 1] = b; N[q + 2] = c;
      if (it === 0) { const d = lim(f(x, y, z), -h * .5, h * .5); P[q] -= a * d; P[q + 1] -= b * d; P[q + 2] -= c * d; }          // pega el vértice a la superficie
    }
    if (C) { const c = color(P[q], P[q + 1], P[q + 2], N[q], N[q + 1], N[q + 2]); C[q] = c[0]; C[q + 1] = c[1]; C[q + 2] = c[2]; }
  }
  const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.BufferAttribute(new Float32Array(P), 3)); G.setAttribute('normal', new THREE.BufferAttribute(N, 3)); if (C) G.setAttribute('color', new THREE.BufferAttribute(C, 3)); G.setIndex(I); return G;
}
