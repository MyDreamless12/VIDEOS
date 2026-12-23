// Creatina CM Nutrition · presentación del producto (16:9, para juntas).
//
// Orden: apertura · producto · proceso de envasado en 7 pasos (recepción, lavado, sanitizado, llenado y pesado,
// medidor, sellado por inducción, etiquetas) · qué trae el QR (ficha, etiqueta en grande, trazabilidad, certificado
// de análisis) · cierre. En la versión larga, antes del cierre, el certificado pregunta por pregunta (8 preguntas). Cada elemento entra cuando la voz lo dice (tiempos en datos.js, de pausas.py).
// Material real del cliente: cuadros/llenado y cuadros/sellado (sus videos, sin audio; preparar.sh), fotos de
// ../apoyo y las páginas del PDF que abre el QR (img/pag-N.jpg, con el contacto tapado).
// Sin precio, sin condiciones de venta, sin correo ni teléfono y sin aviso de COFEPRIS (pedido del cliente).
import { Motor, W, H, MARCA, capa2D, cl, r, lerp, eo, eio, ei, back, azar, ver, nodo, $, $$ } from './motor16.js';
import { icono } from '../../serie-creatina/comun/iconos.js';

const M = new Motor({ cola: 1.4 });
const P = (e, w, n) => M.P(e, w, n);
const P1 = (e, w, n) => M.P1(e, w, n);       // fin de la palabra
const LARGA = !!M.ESC.identidad;              // versión larga (pausas.py larga): el certificado, pregunta por pregunta

// ---------- utilidades de imagen ----------
const CACHE = new Map();
function cargarImg(src, guardar = true) {
  if (guardar && CACHE.has(src)) return CACHE.get(src);
  const p = new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => { console.error('falta ' + src); ok(null); }; i.src = src; });
  if (guardar) CACHE.set(src, p);
  return p;
}
// cuadros de un video de apoyo (30 por segundo); guarda solo los últimos para no llenar la memoria
class Clip {
  constructor(carpeta, total) { this.c = carpeta; this.n = total; this.m = new Map(); }
  async cuadro(seg) {
    const i = Math.max(1, Math.min(this.n, Math.round(seg * 30) + 1));
    if (this.m.has(i)) return this.m.get(i);
    const img = await cargarImg(`cuadros/${this.c}/${String(i).padStart(6, '0')}.jpg`, false);
    this.m.set(i, img); if (this.m.size > 8) this.m.delete(this.m.keys().next().value);
    return img;
  }
}
const LLENADO = new Clip('llenado', 1625), SELLADO = new Clip('sellado', 477);
// dibuja img cubriendo w × h; fx, fy: punto de enfoque (0 a 1); zoom > 1 acerca
function cubrir(ctx, img, w, h, { fx = 0.5, fy = 0.5, zoom = 1 } = {}) {
  if (!img) return;
  const s = Math.max(w / img.width, h / img.height) * zoom, sw = w / s, sh = h / s;
  ctx.drawImage(img, (img.width - sw) * fx, (img.height - sh) * fy, sw, sh, 0, 0, w, h);
}
function marco(padre, { x, y, w, h, rotulo = '', vivo = true }) {
  const el = nodo(padre, `<div class="marco" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"><canvas width="${w}" height="${h}"></canvas>${rotulo ? `<div class="rotulo">${vivo ? '<i></i>' : ''}${rotulo}</div>` : ''}</div>`);
  return { el, ctx: $(el, 'canvas').getContext('2d'), w, h };
}
// luz suave detrás de un objeto oscuro (fondo de estudio)
function halo(c, x, y, rad, a = 0.12, rgb = '255,255,255') {
  const g = c.createRadialGradient(x, y, 0, x, y, rad); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(0.55, `rgba(${rgb},${a * 0.35})`); g.addColorStop(1, `rgba(${rgb},0)`);
  c.fillStyle = g; c.fillRect(x - rad, y - rad, 2 * rad, 2 * rad);
}
function atenuar(c, a) { if (a >= 1) return; c.save(); c.globalCompositeOperation = 'destination-in'; c.fillStyle = `rgba(0,0,0,${cl(a).toFixed(3)})`; c.fillRect(0, 0, W, H); c.restore(); }

// ---------- piezas de texto ----------
function aparece(el, t, t0, { sale = Infinity, dx = 0, dy = 26, desde = 0.94, d = 0.42 } = {}) {
  const x = r(t, t0, t0 + d), y = sale === Infinity ? 0 : r(t, sale, sale + 0.32), e = eo(x);
  ver(el, cl(x * 2.5) * (1 - y), `translate(${(dx * (1 - e)).toFixed(1)}px,${(dy * (1 - e) - 18 * eo(y)).toFixed(1)}px) scale(${lerp(desde, 1, back(x)).toFixed(3)})`);
}
// número del paso, frase corta arriba, título y texto
function encabezado(padre, { n, kicker, tit, texto = '', x = 110, y = 196, tt = 92, ancho = 660, t0, tTexto = null, sale = Infinity }) {
  const g = nodo(padre, `<div class="abs" style="left:${x}px;top:${y}px;width:${ancho}px"></div>`);
  const num = nodo(g, `<div class="paso-num" style="left:-6px;top:0">${n}</div>`);
  const kk = nodo(g, `<div class="kicker" style="left:188px;top:10px">${kicker}</div>`);
  const ti = nodo(g, `<div class="paso-tit" style="left:188px;top:48px;font-size:${tt}px">${tit}</div>`);
  const lineas = tit.split('<br>').length, yt = Math.max(176, 48 + tt * 0.9 * lineas + 36);
  const tx = texto ? nodo(g, `<div class="texto" style="left:0;top:${yt}px;width:${ancho}px">${texto}</div>`) : null;
  const t1 = tTexto ?? t0 + 0.6;
  const upd = (t) => {
    const s = sale === Infinity ? 0 : r(t, sale, sale + 0.35);
    const a = r(t, t0, t0 + 0.5); ver(num, cl(a * 2) * (1 - s), `translateX(${(-60 * (1 - eo(a))).toFixed(1)}px)`);
    const b = r(t, t0 + 0.08, t0 + 0.5); ver(kk, cl(b * 2) * (1 - s), `translateX(${(40 * (1 - eo(b))).toFixed(1)}px)`);
    const c = r(t, t0 + 0.14, t0 + 0.62); ver(ti, cl(c * 2) * (1 - s), `translateY(${(36 * (1 - eo(c))).toFixed(1)}px)`);
    if (tx) { const d = r(t, t1, t1 + 0.5); ver(tx, cl(d * 2) * (1 - s), `translateY(${(24 * (1 - eo(d))).toFixed(1)}px)`); }
  };
  upd.yTexto = y + yt;
  return upd;
}
const CHECK = '<svg viewBox="0 0 24 24" width="26" height="26"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#0B0B0B" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function item(padre, { x, y, tit, sub = '' }) {
  return nodo(padre, `<div class="item" style="left:${x}px;top:${y}px"><i>${CHECK}</i><b>${tit}</b>${sub ? `<span>${sub}</span>` : ''}</div>`);
}
function dato(padre, { x, y, w = 305, h = 150, v, l, tv = 84 }) {
  return nodo(padre, `<div class="dato" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"><div class="v" style="font-size:${tv}px">${v}</div><div class="l">${l}</div></div>`);
}
const ICO = {
  bata: '<path d="M34,10 L50,24 L66,10 L86,24 L78,46 L70,42 V92 H30 V42 L22,46 L14,24Z"/><path d="M50,24 V92" opacity=".55"/>',
  cofia: '<path d="M14,60 C8,30 30,14 50,14 C70,14 92,30 86,60Z"/><path d="M8,60 C30,70 70,70 92,60"/><path d="M24,40 C34,32 44,44 54,36 C62,30 72,40 80,36" opacity=".55"/>',
  cubrebocas: '<path d="M22,32 C36,26 64,26 78,32 V62 C64,76 36,76 22,62Z"/><path d="M22,38 C12,36 6,46 8,52 C10,60 18,60 22,56 M78,38 C88,36 94,46 92,52 C90,60 82,60 78,56"/><path d="M32,44 H68 M32,54 H68" opacity=".55"/>',
  guantes: '<path d="M34,92 V56 L20,42 C16,37 21,30 28,34 L36,41 V18 C36,11 45,11 45,18 V38 V11 C45,4 54,4 54,11 V38 V15 C54,8 63,8 63,15 V40 V24 C63,17 72,17 72,24 V62 C72,74 66,82 66,92Z"/>',
  qr: '<rect x="12" y="12" width="30" height="30" rx="4"/><rect x="58" y="12" width="30" height="30" rx="4"/><rect x="12" y="58" width="30" height="30" rx="4"/><path d="M58,58 H72 V72 M88,58 V88 H70 M58,80 V88"/><rect x="22" y="22" width="10" height="10" fill="currentColor" stroke="none"/><rect x="68" y="22" width="10" height="10" fill="currentColor" stroke="none"/><rect x="22" y="68" width="10" height="10" fill="currentColor" stroke="none"/>',
  fruta: '<path d="M50,32 C36,20 14,28 14,54 C14,76 30,92 42,90 C47,89 53,89 58,90 C70,92 86,76 86,54 C86,28 64,20 50,32Z"/><path d="M50,32 C49,22 53,12 62,8"/><path d="M26,50 C26,44 29,40 34,38" opacity=".55"/>',
  verdura: '<path d="M18,84 C28,58 40,40 54,32 C64,34 70,42 70,48 C60,62 42,76 18,84Z"/><path d="M60,38 C62,24 70,14 82,12 M62,40 C74,32 84,30 92,34 M60,38 C54,26 56,16 60,10"/><path d="M42,50 L50,56 M34,62 L40,68 M52,42 L58,47" opacity=".55"/>',
  camaron: '<path d="M80,24 C52,12 20,24 18,52 C16,78 40,92 62,84 C52,80 46,74 46,66 C46,54 58,52 70,52 C82,52 90,40 80,24Z"/><path d="M80,24 C88,18 92,14 94,8 M76,22 C80,14 84,10 88,6"/><circle cx="70" cy="34" r="3" fill="currentColor"/><path d="M28,34 L44,50 M18,54 L40,60 M24,74 L44,68" opacity=".55"/><path d="M62,84 L76,80 M62,84 L74,92"/>',
  olla: '<path d="M18,42 H82 V74 C82,82 76,88 68,88 H32 C24,88 18,82 18,74Z"/><path d="M12,42 H88 M8,54 H18 M82,54 H92"/><path d="M24,42 C28,28 72,28 76,42 M50,30 V22"/>',
  frasco: '<rect x="22" y="12" width="56" height="16" rx="4"/><path d="M26,28 C20,32 18,36 18,42 V80 C18,86 22,90 28,90 H72 C78,90 82,86 82,80 V42 C82,36 80,32 74,28"/><path d="M18,48 H82 M18,76 H82" opacity=".55"/>',
  spray: '<path d="M38,40 H66 V32 C66,20 58,14 48,14 H24 V26 H36 C36,32 38,36 38,40Z"/><path d="M34,52 C34,44 38,40 42,40 H62 C66,40 70,44 70,52 V84 C70,88 67,90 64,90 H40 C37,90 34,88 34,84Z"/><path d="M14,12 L8,8 M14,20 H6 M14,28 L8,32" opacity=".7"/>',
  escurre: '<path d="M50,10 C62,28 68,36 68,46 C68,56 60,62 50,62 C40,62 32,56 32,46 C32,36 38,28 50,10Z"/><path d="M22,74 H78 M32,86 H68"/>',
  uno: '<circle cx="50" cy="50" r="40"/><path d="M42,34 L54,26 V74 M42,74 H66" stroke-width="7"/>',
};
const ico = (k, tam = 80, color = '#D4FF3F', grosor = 6) => ICO[k]
  ? `<svg viewBox="0 0 100 100" width="${tam}" height="${tam}" style="color:${color}" fill="none" stroke="currentColor" stroke-width="${grosor}" stroke-linecap="round" stroke-linejoin="round">${ICO[k]}</svg>`
  : icono(k, { tam, color, grosor, brillo: false });

// ---------- 3D: frasco abierto y sus piezas por separado (lavado y sanitizado) ----------
// Cada pieza tiene su propio lugar en pantalla y todas van a la misma escala, sin encimarse: frasco a la izquierda y, en
// una columna a la derecha, tapa, sello (se le lee la impresión) y medidor. jarra: [x, y, alto]; col: x de la columna;
// ys: altura de cada pieza; ap: cuánto ha entrado cada una [frasco, tapa, sello, medidor] (0 a 1)
const LAVADO = { jarra: [1115, 590, 520], col: 1610, ys: [236, 530, 812] }, SPRAY = { jarra: [985, 590, 430], col: 1362, ys: [300, 545, 782] };
function despiece(F, X, t, { jarra, col, ys, ap = [1, 1, 1, 1] }) {
  M.colocar(F.frasco, { x: jarra[0], y: jarra[1], alto: jarra[2] });
  F.frasco.rotation.set(0.2, 0, 0);
  X.abrir(); X.polvo.visible = false;
  const e = ap.map((v) => Math.max(1e-3, back(cl(v))));
  X.abierto.visible = ap[0] > 0; X.abierto.scale.setScalar(e[0]); X.abierto.rotation.y = -0.6 * t;
  F.tapa.visible = ap[1] > 0; M.poner(F.tapa, col, ys[0], { rot: [0.12, 0.8 * t, 0], centro: [0, 10.77, 0], esc: e[1] });
  X.sello.visible = ap[2] > 0; M.poner(X.sello, col, ys[1], { rot: [0.62, 0.35 * Math.sin(t * 0.7), 0.05 * Math.sin(t * 0.9)], esc: e[2] });
  X.scoop.visible = ap[3] > 0; M.poner(X.scoop, col, ys[2], { rot: [0.34, 0.28 * Math.sin(t * 0.8) + 0.25, 0.03], centro: [1.75, 0.8, 0], esc: e[3] });
}

// burbujas de jabón y rocío del desinfectante (2D, sobre el 3D)
const qB = azar(41), BURBUJAS = Array.from({ length: 46 }, () => ({ x: 880 + qB() * 980, t0: qB() * 7.5, v: 70 + qB() * 90, r: 8 + qB() * 30, f: qB() * 6.28 }));
function burbujas(c, t, t0, t1) {
  c.save();
  for (const b of BURBUJAS) {
    const u = t - (t0 + b.t0); if (u < 0 || t > t1 + 0.6) continue;
    const y = 960 - u * b.v, a = cl(u * 3) * cl((t1 + 0.6 - t) * 2) * cl((y - 120) / 200);
    if (a <= 0) continue;
    const x = b.x + 18 * Math.sin(b.f + u * 2.2);
    c.globalAlpha = a; c.strokeStyle = 'rgba(220,240,255,.75)'; c.lineWidth = 2;
    c.beginPath(); c.arc(x, y, b.r, 0, 6.283); c.stroke();
    const g = c.createRadialGradient(x - b.r * 0.4, y - b.r * 0.4, 0, x, y, b.r);
    g.addColorStop(0, 'rgba(255,255,255,.35)'); g.addColorStop(0.5, 'rgba(160,210,255,.06)'); g.addColorStop(1, 'rgba(255,255,255,.12)');
    c.fillStyle = g; c.fill();
  }
  c.restore();
}
// rocío del desinfectante: disparos del gatillo desde la boquilla (ox, oy), hacia la izquierda; niebla fina que se frena y se dispersa
const DISPARO = 0.62, qR = azar(77), GOTAS = Array.from({ length: 260 }, () => ({ t0: qR() * 0.2, a: (qR() + qR() + qR()) / 1.5 - 1, v: 0.35 + 0.65 * qR(), r: 0.9 + 2.6 * qR() ** 3, s: qR() }));
function rociar(c, t, t0, t1, ox, oy, { largo = 860, baja = 0.3 } = {}) {
  if (t < t0 || t > t1 + 1.4) return;
  c.save(); c.globalCompositeOperation = 'lighter';
  for (let n = Math.max(0, Math.floor((t - t0) / DISPARO) - 2); t0 + n * DISPARO <= Math.min(t, t1 - 0.2); n++) {
    const u0 = t - t0 - n * DISPARO;
    // nube
    const kn = 1 - Math.exp(-u0 * 3.4), dn = largo * 0.62 * kn, an = 0.17 * cl(u0 * 9) * (1 - r(u0, 0.35, 1.3));
    if (an > 0.002) for (let j = 0; j < 4; j++) {
      const q = 0.35 + 0.28 * j, x = ox - dn * q, y = oy + dn * q * baja + 26 * u0 * u0, rad = 30 + dn * q * 0.42;
      const g = c.createRadialGradient(x, y, 0, x, y, rad); g.addColorStop(0, `rgba(225,242,255,${an.toFixed(3)})`); g.addColorStop(1, 'rgba(225,242,255,0)');
      c.fillStyle = g; c.fillRect(x - rad, y - rad, 2 * rad, 2 * rad);
    }
    // gotas
    for (const p of GOTAS) {
      const u = u0 - p.t0; if (u < 0 || u > 1.25) continue;
      const d = largo * p.v * (1 - Math.exp(-u * 3.6)), ang = baja + p.a * 0.42, a = 0.95 * cl(u * 14) * (1 - u / 1.25);
      const x = ox - Math.cos(ang) * d, y = oy + Math.sin(ang) * d + 90 * u * u;
      c.fillStyle = p.s < 0.14 ? `rgba(212,255,63,${a.toFixed(3)})` : `rgba(232,246,255,${a.toFixed(3)})`;
      c.beginPath(); c.arc(x, y, p.r, 0, 6.283); c.fill();
    }
  }
  c.restore();
}
// gotitas que quedan sobre las piezas y luego escurren (te) hacia abajo
const qE = azar(19), ESCURRE = Array.from({ length: 70 }, () => ({ x: qE(), y: qE(), t0: qE() * 1.6, r: 2 + 3.4 * qE(), v: 220 + 260 * qE() }));
function escurrir(c, t, te, zonas) {
  if (t < te) return;
  c.save();
  ESCURRE.forEach((p, i) => {
    const [x0, x1, y0] = zonas[i % zonas.length], u = (t - te - p.t0) % 1.7; if (t - te < p.t0) return;
    const x = lerp(x0, x1, p.x), y = y0 + p.v * u * u * 1.4 + 14 * u, a = 0.8 * cl(u * 5) * (1 - r(u, 0.7, 1.1)); if (a <= 0) return;
    const g = c.createLinearGradient(x, y - p.r * 5, x, y + p.r); g.addColorStop(0, 'rgba(220,242,255,0)'); g.addColorStop(1, `rgba(232,246,255,${a.toFixed(3)})`);
    c.fillStyle = g; c.beginPath(); c.ellipse(x, y - p.r * 1.6, p.r * 0.75, p.r * 2.6, 0, 0, 6.283); c.fill();
  });
  c.restore();
}
// rodaja de cítrico con semillas (dibujada una vez): el desinfectante se hace a base de extracto de semillas cítricas
function rodaja(R, [cascara, blanco, gajo, gajo2], semilla) {
  const k = document.createElement('canvas'); k.width = k.height = 2 * R + 8; const g = k.getContext('2d'), q = azar(semilla); g.translate(R + 4, R + 4);
  const disco = (rad, f) => { g.fillStyle = f; g.beginPath(); g.arc(0, 0, rad, 0, 6.283); g.fill(); };
  disco(R, cascara); disco(R * 0.94, blanco);
  const N = 10;
  for (let i = 0; i < N; i++) {
    g.save(); g.rotate(i / N * 6.283);
    const a = 3.1416 / N * 0.88, r0 = R * 0.1, r1 = R * 0.86;
    g.beginPath(); g.moveTo(r0, 0); g.quadraticCurveTo(r1 * 0.6, -r1 * Math.sin(a) * 0.78, r1 * Math.cos(a), -r1 * Math.sin(a) * 0.96); g.arc(0, 0, r1, -a * 0.96, a * 0.96); g.quadraticCurveTo(r1 * 0.6, r1 * Math.sin(a) * 0.78, r0, 0); g.closePath();
    const gr = g.createRadialGradient(0, 0, r0, 0, 0, r1); gr.addColorStop(0, gajo2); gr.addColorStop(1, gajo); g.fillStyle = gr; g.fill(); g.clip();
    for (let j = 0; j < 46; j++) { const rr = lerp(r0, r1, q()), aa = (q() - 0.5) * 2 * a; g.strokeStyle = `rgba(255,255,255,${(0.08 + 0.2 * q()).toFixed(2)})`; g.lineWidth = 1 + q() * 2; g.beginPath(); g.moveTo(rr * Math.cos(aa), rr * Math.sin(aa)); g.lineTo((rr + R * 0.1) * Math.cos(aa), (rr + R * 0.1) * Math.sin(aa)); g.stroke(); }
    if (i % 2 === 0) { g.translate(R * (0.3 + 0.12 * q()), R * 0.02); g.rotate(0.15); semillaCit(g, 0, 0, R * 0.075); }
    g.restore();
  }
  return k;
}
function semillaCit(g, x, y, s) { const gr = g.createLinearGradient(x, y - s, x, y + s); gr.addColorStop(0, '#FFF6D8'); gr.addColorStop(1, '#C9A86A'); g.fillStyle = gr; g.beginPath(); g.moveTo(x - s * 1.7, y); g.bezierCurveTo(x - s, y - s * 1.1, x + s, y - s, x + s * 1.5, y); g.bezierCurveTo(x + s, y + s, x - s, y + s * 1.1, x - s * 1.7, y); g.fill(); }

// ---------- línea de los 7 pasos (fija arriba a la derecha) ----------
const PASOS = [['recepcion', 'Recepción'], ['lavado', 'Lavado'], ['sanitizado', 'Sanitizado'], ['llenado', 'Llenado'], ['medidor', 'Medidor'], ['sellado', 'Sellado'], ['etiquetas', 'Etiquetas']];
const pasosEl = M.fijo(`<div class="pasos">${PASOS.map(([, n], i) => `<div class="p"><i>${i + 1}</i>${n}</div>`).join('')}</div>`, (t) => {
  const a = M.ini('recepcion'), b = M.fin('etiquetas');
  const o = r(t, a + 0.1, a + 0.6) * (1 - r(t, b - 0.3, b + 0.1));
  ver(pasosEl, o, `translateY(${(-24 * (1 - eo(r(t, a + 0.1, a + 0.6)))).toFixed(1)}px)`);
  let k = -1; PASOS.forEach(([e], i) => { if (t >= M.ini(e) + 0.15) k = i; });
  [...pasosEl.children].forEach((p, i) => { const cn = 'p' + (i < k ? ' hecho' : i === k ? ' ya' : ''); if (p.className !== cn) p.className = cn; });
});
for (const [e] of PASOS.slice(1)) M.sfx(M.ini(e) + 0.15, 'clic', -18);

// =====================================================================================================
// 1. APERTURA
M.escena('apertura', 0, { tr: 'corte', tema: 'lima', foco: [1360, 500], luz: 1.2 }, async (el) => {
  const c = capa2D(el);
  const tit = M.titular(el, 'apertura', ['UN SOLO *INGREDIENTE*.', 'UN PROCESO *CUIDADO*.', { txt: 'TODA SU INFORMACIÓN,', tam: 86 }, { txt: 'A UN *ESCANEO*.', tam: 86 }],
    { x: 120, y: 290, tam: 108, ancho: 980, sonido: false });
  const tEsc = P('apertura', 'escaneo');
  M.sfx(0.02, 'subgrave', -8); M.sfx(0.5, 'golpe', -14); M.sfx(1.68, 'golpe', -14); M.sfx(tEsc - 0.1, 'bip', -12, { f: 1560 }); M.sfx(tEsc + 0.1, 'barrido', -16);
  return (t) => {
    const k = eo(r(t, 0, 1.5));
    M.frasco(c, t, { x: 1380, y: lerp(800, 540, k), alto: 740, fase: 0.4, reflejo: { k: 0.28 } });
    atenuar(c, r(t, 0, 0.6));
    // escaneo: esquinas de lector y una línea que barre el frasco
    const o = r(t, tEsc - 0.3, tEsc) * (1 - r(t, 7.2, 7.9));
    if (o > 0) {
      c.save(); c.globalAlpha = o; c.strokeStyle = '#D4FF3F'; c.lineWidth = 6; c.lineCap = 'round';
      c.shadowColor = 'rgba(212,255,63,.8)'; c.shadowBlur = 18;
      const x0 = 1110, x1 = 1650, y0 = 150, y1 = 930, L = 70, s = lerp(1.08, 1, eo(r(t, tEsc - 0.3, tEsc + 0.1)));
      c.translate(1380, 540); c.scale(s, s); c.translate(-1380, -540);
      for (const [px, py, dx, dy] of [[x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1]]) {
        c.beginPath(); c.moveTo(px, py + dy * L); c.lineTo(px, py); c.lineTo(px + dx * L, py); c.stroke();
      }
      const u = r(t, tEsc, tEsc + 0.9);
      if (u > 0 && u < 1) {
        const yy = lerp(y0 + 20, y1 - 20, eio(u));
        const g = c.createLinearGradient(0, yy - 90, 0, yy); g.addColorStop(0, 'rgba(212,255,63,0)'); g.addColorStop(1, 'rgba(212,255,63,.28)');
        c.fillStyle = g; c.fillRect(x0 + 10, yy - 90, x1 - x0 - 20, 90);
        c.fillStyle = '#EFFFB0'; c.fillRect(x0 + 10, yy - 2, x1 - x0 - 20, 4);
      }
      c.restore();
    }
    tit(t);
  };
});

// 2. PRODUCTO
M.escena('producto', M.ini('producto'), { tr: 'zoom', tema: 'lima', foco: [1420, 520], leyenda: true }, async (el) => {
  const c = capa2D(el);
  const tit = M.titular(el, 'producto', ['CREATINA', '*MONOHIDRATADA*', { txt: '~CM~ ~NUTRITION~', tam: 66 }], { x: 110, y: 140, tam: 104, ancho: 1000, sonido: false });
  const D = [['300 <small>g</small>', 'Contenido neto', '300'], ['60', 'Porciones', '60'], ['5 <small>g</small>', 'Por porción', '5'],
    ['1', 'Solo ingrediente', 'solo'], ['SIN', 'Sabor', 'sin'], ['99.5 <small>%*</small>', 'Pureza mínima', '99.5']];
  const ds = D.map(([v, l, w], i) => ({ el: dato(el, { x: 110 + (i % 3) * 325, y: 480 + Math.floor(i / 3) * 172, v, l }), t: P('producto', w) - 0.08 }));
  const hplc = nodo(el, '<div class="tag" style="left:930px;top:640px;transform-origin:0 50%">Medida por HPLC</div>');
  const tH = P('producto', 'hplc') - 0.1;
  const nota = nodo(el, '<div class="nota" style="left:110px;top:842px;width:960px">*Pureza mínima de 99.5 % determinada por HPLC (base seca), según el certificado de análisis (COA) de cada lote.</div>');
  M.sfx(P('producto', 'creatina') - 0.02, 'golpe', -14); M.sfx(P('producto', 'monohidratada') - 0.02, 'golpe', -12);
  for (const d of ds) M.sfx(d.t, 'pop', -15);
  M.sfx(tH, 'golpe', -12);
  return (t) => {
    M.frasco(c, t, { x: 1430, y: 510, alto: 790, fase: 1.2, reflejo: { k: 0.26 } });
    tit(t);
    for (const d of ds) aparece(d.el, t, d.t, { dy: 30 });
    const x = r(t, tH, tH + 0.35); ver(hplc, cl(x * 3), `rotate(-4deg) scale(${lerp(1.5, 1, back(x)).toFixed(3)})`);
    aparece(nota, t, tH - 0.4, { dy: 10 });
  };
});

// 3. RECEPCIÓN
M.escena('recepcion', M.ini('recepcion'), { tr: 'latigo', tema: 'lima', foco: [1250, 540] }, async (el) => {
  const t0 = M.ini('recepcion'), tC = P('recepcion', 'certificado');
  const enc = encabezado(el, { n: '01', kicker: 'Materia prima', tit: 'Llega en<br>bolsa', t0: t0 + 0.1, tTexto: tC - 0.2,
    texto: 'Con el <b>certificado de análisis</b> del proveedor de la materia prima.', ancho: 640 });
  const m = marco(el, { x: 880, y: 150, w: 500, h: 800, rotulo: 'Proceso real' });
  const doc = nodo(el, `<div class="doc" style="left:1430px;top:250px;width:400px;height:330px"><img src="img/pag-5.jpg" style="width:400px;top:-6px"></div>`);
  const tg = nodo(el, '<div class="tag oscuro" style="left:1452px;top:610px;font-size:26px">Proveedor de materia prima</div>');
  M.sfx(tC - 0.1, 'papel', -12); M.sfx(P('recepcion', 'proveedor') - 0.1, 'pop', -16);
  return async (t) => {
    enc(t);
    aparece(m.el, t, t0 + 0.15, { dy: 50 });
    cubrir(m.ctx, await LLENADO.cuadro(0.2 + (t - t0)), m.w, m.h, { fy: 0.5, zoom: 1.05 });
    const x = r(t, tC - 0.1, tC + 0.45);
    ver(doc, cl(x * 2.5), `translate(${(80 * (1 - eo(x))).toFixed(1)}px,0) rotate(${lerp(10, 3, eo(x)).toFixed(2)}deg)`);
    aparece(tg, t, P('recepcion', 'proveedor') - 0.15, { dx: 30, dy: 0 });
  };
});

// 4. LAVADO
M.escena('lavado', M.ini('lavado'), { tr: 'latigo', tema: 'azul', foco: [1300, 520] }, async (el) => {
  const c = capa2D(el), t0 = M.ini('lavado');
  const enc = encabezado(el, { n: '02', kicker: 'Antes de envasar', tit: 'Lavado con<br>detergente', t0: t0 + 0.1 });
  const L = [['frascos', 'Frascos', 'PEAD · polietileno de alta densidad'], ['tapas', 'Tapas', 'PP · polipropileno'], ['sellos', 'Sellos', 'de aluminio'], ['medidores', 'Medidores', 'de 5 g']];
  const its = L.map(([w, tit, sub], i) => ({ el: item(el, { x: 110, y: 520 + i * 92, tit, sub }), t: P('lavado', w) - 0.1 }));
  const foto = await cargarImg('../apoyo/foto-lavado-rejillas.jpg');
  const tE = P('lavado', 'escurrir') - 0.15;
  const m = marco(el, { x: 1010, y: 130, w: 640, h: 830, rotulo: 'Proceso real' });
  const tg = nodo(el, '<div class="tag" style="left:1060px;top:870px">Rejillas de acero inoxidable</div>');
  M.sfx(P('lavado', 'lavamos'), 'burbujas', -14, { d: 3.2 });
  for (const s of its) { M.sfx(s.t, 'clic', -15); M.sfx(s.t + 0.05, 'swing', -18); }
  M.sfx(tE, 'whoosh', -14); M.sfx(P('lavado', 'acero') - 0.1, 'pop', -16);
  return (t) => {
    enc(t);
    for (const s of its) aparece(s.el, t, s.t, { dx: -30, dy: 0 });
    const sale = r(t, tE, tE + 0.5);
    if (sale < 1) {
      c.clearRect(0, 0, W, H); halo(c, 1330, 560, 620, 0.09, '170,200,255');
      M.pinta3D(c, (F, X) => despiece(F, X, t, { ...LAVADO, ap: its.map((s) => r(t, s.t, s.t + 0.55)) }), { limpiar: false });
      burbujas(c, t, P('lavado', 'lavamos') - 0.3, tE + 0.2);
      atenuar(c, 1 - sale);
    } else c.clearRect(0, 0, W, H);
    const x = r(t, tE, tE + 0.55);
    ver(m.el, cl(x * 2.5), `translateX(${(140 * (1 - eo(x))).toFixed(1)}px)`);
    if (x > 0) cubrir(m.ctx, foto, m.w, m.h, { fy: 0.55, zoom: lerp(1.0, 1.12, r(t, tE, tE + 4)) });
    aparece(tg, t, P('lavado', 'acero') - 0.2, { dy: 20 });
  };
});

// 5. SANITIZADO: Citrus 21 Total en spray, listo para usar (no se prepara ni se diluye). Botella real de la foto del cliente
// (recorte_spray.py). Lo que dice del producto es lo que declara su etiqueta y su fabricante; Kosher y Metrocert, igual.
M.escena('sanitizado', M.ini('sanitizado'), { tr: 'latigo', tema: 'lima', foco: [1350, 480] }, async (el) => {
  const c = capa2D(el), t0 = M.ini('sanitizado'), S = (w, n) => P('sanitizado', w, n);
  const enc = encabezado(el, { n: '03', kicker: 'Ya secos, se desinfectan', tit: 'Citrus<br>21 Total', t0: t0 + 0.1 });
  const bot = await cargarImg('img/citrus21-spray.png');
  // momentos: A lo rociamos · B la botella en grande (qué es, para qué sirve, su etiqueta) · C rociar, 3 minutos, escurrir · D equipo
  const tBot = S('desinfectamos') - 0.75, tR1 = S('desinfectamos') + 0.05, tB = S('desinfectante') - 0.35, tUsos = S('sirve') - 0.2, t99 = S('99.99') - 0.1;
  const tEtq = S('etiqueta') - 0.3, tC = S('rociamos') - 0.45, tR2 = S('rociamos') - 0.05, t3 = S('3') - 0.1, tEsc = S('escurra') - 0.1, tFoto = S('con', 2) - 0.2;
  const tarj = (y, ic, tit, sub, { acento = false, color } = {}) => nodo(el, `<div class="ficha${acento ? ' acento' : ''}" style="left:110px;top:${y}px;width:640px;height:112px;padding:0 26px;box-sizing:border-box"><div class="ic">${ico(ic, 58, color)}</div><div class="t">${tit}${sub ? `<small>${sub}</small>` : ''}</div></div>`);
  // A
  const A = [[tarj(500, 'spray', 'Listo para usar', 'Spray de 470 mL · uso directo', { acento: true }), S('listo')], [tarj(630, 'cruz', 'No se prepara', '', { color: '#FF5A4F' }), S('prepara')], [tarj(760, 'cruz', 'No se diluye', '', { color: '#FF5A4F' }), S('diluye')]];
  // B: qué es
  const B1 = [['natural', 'De origen natural', ''], ['organico', 'Orgánico', ''], ['biodegradable', 'Biodegradable', ''], ['mexico', 'Hecho en México', ''], ['extracto', 'Extracto de semillas cítricas', '']]
    .map(([w, tit, sub], i) => [item(el, { x: 110, y: 506 + i * 80, tit, sub }), S(w)]);
  // B: para qué sirve
  const kU = nodo(el, '<div class="kicker" style="left:110px;top:492px">Sirve para</div>');
  const U = [['frutas', 'fruta', 'Frutas'], ['verduras', 'verdura', 'Verduras'], ['carnes', 'carne', 'Carnes'], ['mariscos', 'camaron', 'Mariscos'], ['utensilios', 'olla', 'Utensilios'], ['envases', 'frasco', 'Envases']]
    .map(([w, ic, n], i) => [nodo(el, `<div class="epp" style="left:${110 + (i % 3) * 222}px;top:${542 + Math.floor(i / 3) * 196}px;width:204px;height:178px">${ico(ic, 88)}<span>${n}</span></div>`), S(w)]);
  // B: su etiqueta
  const d99 = dato(el, { x: 110, y: 506, w: 660, h: 300, v: '99.99 <small>%</small>', l: 'de los gérmenes', tv: 210 });
  const seg = nodo(el, '<div class="tag oscuro" style="left:110px;top:836px">Según la etiqueta del producto</div>');
  const nota = nodo(el, '<div class="texto" style="left:110px;top:968px;width:1200px;white-space:nowrap;font-size:21px;color:rgba(255,255,255,.62)">Información de la etiqueta y del fabricante, que declara certificación Kosher (KMD México) y Metrocert.</div>');
  const len = nodo(el, '<canvas class="abs" width="500" height="500" style="left:870px;top:420px;border-radius:50%;border:5px solid #D4FF3F;box-shadow:0 24px 70px rgba(0,0,0,.65),0 0 40px rgba(212,255,63,.25)"></canvas>'), lc = len.getContext('2d');
  // C
  const Cc = [[tarj(500, 'spray', 'Se rocía', 'cada pieza', { acento: true }), S('rociamos')], [tarj(630, 'reloj', 'Actúa 3 minutos', ''), S('actuar')], [tarj(760, 'escurre', 'Escurre', 'sin enjuagar'), S('escurra')]];
  // D
  const foto = await cargarImg('../apoyo/foto-equipo-induccion.jpg');
  const m = marco(el, { x: 1000, y: 150, w: 640, h: 800, rotulo: 'Equipo' });
  const todo = tarj(890, 'check', 'También todo el equipo', '', { acento: true }), tTodo = S('todo') - 0.15;
  const citr = [[rodaja(190, ['#E88A12', '#FFF0D2', '#F59A1E', '#FFC766'], 5), 1770, 760, 1, 0.10], [rodaja(150, ['#6FA21B', '#F4FAD9', '#A9CF3A', '#DDEE93'], 8), 1770, 330, 1, -0.13], [rodaja(120, ['#D9B70A', '#FFFADB', '#F3DB3E', '#FFF2A0'], 11), 1215, 270, 1, 0.16]];
  const qS = azar(3), SEM = Array.from({ length: 16 }, () => ({ x: 1120 + 760 * qS(), y: 180 + 760 * qS(), s: 7 + 8 * qS(), f: 6.28 * qS(), v: 0.3 + 0.5 * qS() }));

  M.sfx(tBot, 'whoosh', -15); M.sfx(S('citrus') - 0.05, 'golpe', -14);
  const DISP = [[tR1, tB - 1.2], [tR2, t3 - 0.1]];
  for (const [a, b] of DISP) for (let u = a; u <= b - 0.2; u += DISPARO) M.sfx(u, 'spray', -15);
  for (const [, x] of A) M.sfx(x - 0.1, 'pop', -14); for (const [, x] of B1) M.sfx(x - 0.1, 'clic', -15); for (const [, x] of U) M.sfx(x - 0.1, 'pop', -16);
  M.sfx(tB, 'zoom', -15); M.sfx(tEtq, 'zoom', -18); M.sfx(t99, 'golpe', -11); M.sfx(tC, 'whoosh', -15);
  for (const [, x] of Cc) M.sfx(x - 0.1, 'pop', -14);
  for (let i = 0; i < 6; i++) M.sfx(t3 + 0.1 + i * 0.22, 'tic', -18); M.sfx(tEsc + 0.1, 'agua', -18, { d: 1.2 }); M.sfx(tFoto, 'whoosh', -14); M.sfx(tTodo, 'check', -12);

  // botella: centro (x, y), alto; el gatillo la mece un poco con cada disparo. Regresa dónde queda la boquilla
  const botella = (x, y, alto, { a = 1, giro = 0 } = {}) => {
    const w = alto * bot.width / bot.height; c.save(); c.globalAlpha = a; c.translate(x, y); c.rotate(giro);
    c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 40; c.shadowOffsetY = 18; c.drawImage(bot, -w / 2, -alto / 2, w, alto); c.restore();
    const nx = -w / 2 + 0.235 * w, ny = -alto / 2 + 0.041 * alto; return [x + nx * Math.cos(giro) - ny * Math.sin(giro), y + nx * Math.sin(giro) + ny * Math.cos(giro)];
  };
  const golpe = (t, a, b) => { if (t < a || t > b) return 0; const u = (t - a) % DISPARO; return Math.exp(-u * 9) * cl(u * 30); };
  return (t) => {
    enc(t);
    for (const [e, x] of A) aparece(e, t, x - 0.1, { dx: -30, dy: 0, sale: tB });
    for (const [e, x] of B1) aparece(e, t, x - 0.1, { dx: -30, dy: 0, sale: tUsos - 0.15 });
    aparece(kU, t, tUsos, { sale: tEtq }); for (const [e, x] of U) aparece(e, t, x - 0.1, { dy: 24, sale: tEtq });
    aparece(seg, t, tEtq + 0.25, { dy: 16, sale: tC }); aparece(d99, t, t99, { dy: 30, sale: tC }); aparece(nota, t, tB + 0.9, { dy: 10, sale: tC });
    for (const [e, x] of Cc) aparece(e, t, x - 0.1, { dx: -30, dy: 0 });
    aparece(todo, t, tTodo, { dx: -30, dy: 0 });

    c.clearRect(0, 0, W, H); halo(c, 1330, 560, 660, 0.08, '220,255,170');
    const b = eio(r(t, tB, tB + 0.7)) * (1 - eio(r(t, tC, tC + 0.6))), sm = r(t, tFoto, tFoto + 0.5);
    // piezas sueltas (A y C)
    if (b < 1 && sm < 1) {
      const u = t < tC ? 0 : 1;
      M.pinta3D(c, (F, X) => despiece(F, X, t + 6, { ...SPRAY, ap: [0, 1, 2, 3].map((i) => u ? 1 : r(t, t0 + 0.1 + i * 0.12, t0 + 0.6 + i * 0.12)) }), { limpiar: false });
      atenuar(c, (1 - b) * (1 - sm));
    }
    // cítricos con sus semillas, detrás de la botella (B)
    if (b > 0) {
      const ks = r(t, S('extracto') - 0.3, S('extracto') + 0.6);
      citr.forEach(([img, x, y, s, v], i) => { const e = eo(r(t, tB + 0.35 + i * 0.12, tB + 1.1 + i * 0.12)) * b; if (e <= 0) return; c.save(); c.globalAlpha = 0.92 * cl(e * 1.4); c.translate(x + 10 * Math.sin(t * 0.7 + i), y + 12 * Math.cos(t * 0.6 + 2 * i)); c.rotate(v * t + i); c.scale(s * e, s * e); c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 30; c.drawImage(img, -img.width / 2, -img.height / 2); c.restore(); });
      if (ks > 0) for (const p of SEM) { c.save(); c.globalAlpha = ks * b; c.translate(p.x + 16 * Math.sin(t * p.v + p.f), p.y + 14 * Math.cos(t * p.v + p.f)); c.rotate(p.f + t * p.v * 0.5); semillaCit(c, 0, 0, p.s * eo(ks)); c.restore(); }
    }
    // botella: entra por la derecha (A), pasa al centro en grande (B), regresa a rociar (C) y se va cuando empieza a actuar
    const en = eo(r(t, tBot, tBot + 0.6)), va = ei(r(t, t3 - 0.05, t3 + 0.45)), g = golpe(t, ...DISP[0]) + golpe(t, ...DISP[1]);
    if (en > 0 && va < 1) {
      const [nx, ny] = botella(lerp(lerp(2120, 1765, en), 1490, b) + 420 * va + 7 * g, lerp(600, 572, b) + (b > 0 ? 6 * Math.sin(t * 1.1) * b : 0), lerp(660, 850, b), { giro: 0.012 * Math.sin(t * 0.9) + 0.025 * g });
      if (b < 0.02) rociar(c, t, ...DISP[t < tC ? 0 : 1], nx, ny);
    }
    if (b < 0.02 && t > tC) escurrir(c, t, tEsc, [[840, 1130, 795], [1220, 1500, 345], [1225, 1495, 640], [1250, 1470, 822]]);
    // reloj de los 3 minutos, donde estaba la botella
    const kr = r(t, t3 + 0.1, t3 + 0.5) * (1 - sm);
    if (kr > 0) {
      const u = eio(r(t, t3 + 0.1, tEsc)), s = Math.round(180 * u), rr = 128 * back(cl(kr)), [x, y] = [1745, 545];
      c.save(); c.globalAlpha = cl(kr * 2); c.lineWidth = 16; c.strokeStyle = 'rgba(255,255,255,.14)'; c.beginPath(); c.arc(x, y, rr, 0, 6.283); c.stroke();
      c.lineCap = 'round'; c.strokeStyle = '#D4FF3F'; c.shadowColor = 'rgba(212,255,63,.5)'; c.shadowBlur = 24; c.beginPath(); c.arc(x, y, rr, -1.5708, -1.5708 + 6.2832 * Math.max(0.001, u)); c.stroke(); c.shadowBlur = 0;
      c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.font = '800 96px "Barlow Condensed", Impact, sans-serif'; c.fillText(`${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`, x, y + 26);
      c.fillStyle = 'rgba(255,255,255,.7)'; c.font = '600 22px Inter, Arial, sans-serif'; c.fillText('minutos', x, y + 62); c.restore();
    }
    if (sm > 0) atenuar(c, 1 - sm);
    // lupa sobre la franja de la etiqueta
    const kl = r(t, tEtq, tEtq + 0.5) * (1 - r(t, tC, tC + 0.3));
    ver(len, cl(kl * 2.5), `scale(${lerp(0.5, 1, back(cl(kl))).toFixed(3)})`);
    if (kl > 0) { lc.fillStyle = '#E9ECF3'; lc.fillRect(0, 0, 500, 500); const z = lerp(1.0, 1.1, r(t, tEtq, tC)); lc.drawImage(bot, 372 - 250 / z, 1378 - 250 / z, 500 / z, 500 / z, 0, 0, 500, 500); }
    ver(m.el, cl(sm * 2.5), `translateX(${(140 * (1 - eo(sm))).toFixed(1)}px)`);
    if (sm > 0) cubrir(m.ctx, foto, m.w, m.h, { fx: 0.6, fy: 0.42, zoom: lerp(1.05, 1.15, r(t, tFoto, tFoto + 3.5)) });
  };
});

// 6. LLENADO Y PESADO
M.escena('llenado', M.ini('llenado'), { tr: 'latigo', tema: 'lima', foco: [1250, 520] }, async (el) => {
  const t0 = M.ini('llenado');
  const enc = encabezado(el, { n: '04', kicker: 'Con equipo de higiene', tit: 'Llenado<br>y pesado', t0: t0 + 0.1 });
  const E = [['bata', 'Bata'], ['cofia', 'Cofia'], ['cubrebocas', 'Cubrebocas'], ['guantes', 'Guantes']];
  const eps = E.map(([k, n], i) => ({ el: nodo(el, `<div class="epp" style="left:${110 + i * 162}px;top:520px">${ico(k, 84)}<span>${n}</span></div>`), t: P('llenado', k) - 0.1 }));
  const m = marco(el, { x: 960, y: 120, w: 520, h: 860, rotulo: 'Proceso real' });
  const bas = nodo(el, '<div class="bascula" style="left:1400px;top:660px"><span class="k">Báscula</span><div class="lcd"><b>0</b><small>g</small></div></div>');
  const lcd = $(bas, 'b'), tP = P('llenado', 'pesamos') - 0.1, t300 = P('llenado', '300');
  const fr = nodo(el, '<div class="texto" style="left:110px;top:760px;width:740px">Llenamos <b>cada frasco</b> y lo pesamos hasta los <b>300 g</b>.</div>');
  for (const e of eps) M.sfx(e.t, 'pop', -15);
  M.sfx(tP, 'subida', -16); M.sfx(t300 + 0.35, 'bip', -12, { f: 1760 });
  return async (t) => {
    enc(t);
    for (const e of eps) aparece(e.el, t, e.t, { dy: 26 });
    aparece(fr, t, P('llenado', 'llenamos') - 0.2, { dy: 16 });
    aparece(m.el, t, t0 + 0.12, { dy: 50 });
    cubrir(m.ctx, await LLENADO.cuadro(21.6 + (t - t0)), m.w, m.h, { fy: 0.6, zoom: 1.04 });
    aparece(bas, t, tP, { dx: 40, dy: 0 });
    lcd.textContent = Math.round(300 * eo(r(t, tP + 0.1, t300 + 0.35)));
  };
});

// 7. MEDIDOR
M.escena('medidor', M.ini('medidor'), { tr: 'zoom', tema: 'lima', foco: [1250, 560] }, async (el) => {
  const c = capa2D(el), t0 = M.ini('medidor'), tM = P('medidor', 'medidor') - 0.1;
  const enc = encabezado(el, { n: '05', kicker: 'Dentro de cada frasco', tit: 'Medidor<br>de 5 g', t0: t0 + 0.05,
    texto: 'Un <b>medidor de 5 g</b> en cada frasco: una porción.', tTexto: P('medidor', '5') - 0.1 });
  // aparece flotando sobre la boca (sin cruzarse con la línea de pasos); se endereza, cae sin tocar la pared y se hunde un poco en el polvo;
  // luego la cámara se acerca
  const entraA = t0 + 0.15, caeA = tM + 0.25, caeB = tM + 0.7, sig = M.ini('sellado');
  M.sfx(entraA + 0.05, 'pop', -15); M.sfx(caeA, 'caida', -13, { d: 0.45 }); M.sfx(caeB, 'pop', -12, { f: 420 }); M.sfx(caeB + 0.9, 'zoom', -20);
  const qP = azar(63), NUBE = Array.from({ length: 46 }, () => ({ a: qP() * 6.283, v: 0.35 + 0.65 * qP(), r: 26 + 60 * qP(), d: 0.7 + 0.9 * qP(), s: 1 + 2.4 * qP() }));
  return (t) => {
    enc(t);
    c.clearRect(0, 0, W, H); halo(c, 1290, 420, 640, 0.1);
    const z = eio(r(t, caeB + 0.5, sig)), centro = [0, 0];
    M.pinta3D(c, (F, X) => {
      M.colocar(F.frasco, { x: 1290, y: 540, alto: lerp(720, 880, z) });
      F.frasco.rotation.set(lerp(0.82, 0.98, z), 0.34 + 0.13 * (t - caeB), 0);
      M.apuntar(1310, lerp(640, 575, z), [0, X.BOCA - 1.2, 0]); centro[0] = 1190; centro[1] = lerp(640, 575, z) + 40;
      X.abrir();
      const R0 = X.REPOSO, u = r(t, caeA, caeB), k = eo(r(t, caeB - 0.05, caeB + 0.16));
      X.asentar(k, k);
      if (t > entraA) {
        const f = 1 - eio(r(t, caeA - 0.35, caeA + 0.12)), h = 15.7 + 0.12 * Math.sin(t * 5) * f;
        X.scoop.visible = true; X.scoop.scale.setScalar(Math.max(0.01, back(r(t, entraA, entraA + 0.4))));
        X.scoop.position.set(R0.x + 0.2 * f, lerp(h, R0.y, ei(u)), R0.z); X.scoop.rotation.set(0.22 * f, (-0.55 + 0.7 * (caeA - t)) * f, R0.rz + 0.12 * f);
      }
    }, { limpiar: false });
    // polvito que levanta al caer
    const v = t - caeB;
    if (v > 0 && v < 1.7) {
      c.save();
      for (const p of NUBE) {
        const w = v / p.d; if (w >= 1) continue; const e = 1 - Math.exp(-v * 3), x = centro[0] + Math.cos(p.a) * (110 + 150 * p.v * e), y = centro[1] + Math.sin(p.a) * (52 + 70 * p.v * e) - 90 * p.v * e;
        const rad = p.r * (0.6 + 0.9 * w), a = 0.07 * cl(v * 12) * (1 - w), g = c.createRadialGradient(x, y, 0, x, y, rad); g.addColorStop(0, `rgba(255,255,255,${a.toFixed(3)})`); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(x - rad, y - rad, 2 * rad, 2 * rad);
        c.fillStyle = `rgba(255,255,255,${(0.7 * (1 - w)).toFixed(3)})`; c.beginPath(); c.arc(centro[0] + Math.cos(p.a) * (112 + 130 * p.v * e), centro[1] + Math.sin(p.a) * (58 + 60 * p.v * e) - 230 * p.v * v + 330 * v * v, p.s, 0, 6.283); c.fill();
      }
      c.restore();
    }
  };
});

// 8. SELLADO POR INDUCCIÓN
M.escena('sellado', M.ini('sellado'), { tr: 'latigo', tema: 'ambar', foco: [1400, 480] }, async (el) => {
  const c = capa2D(el), t0 = M.ini('sellado');
  const enc = encabezado(el, { n: '06', kicker: 'Sello de aluminio', tit: 'Sellado por<br>inducción', t0: t0 + 0.1, tt: 74, ancho: 560 });
  const tS = P('sellado', 'sello') - 0.1, tT = P('sellado', 'tapa', 1) - 0.1, tI = P('sellado', 'sellamos') + 0.1;
  const tSel = P('sellado', 'selladora') - 0.1, tCal = P('sellado', 'calienta') - 0.1, tPega = P('sellado', 'pega'), tFin = P('sellado', 'asi') - 0.2;
  const m = marco(el, { x: 760, y: 140, w: 450, h: 800, rotulo: 'Proceso real' });
  // segundo del video del sellado (15.9 s) para cada momento de la voz: se pone la selladora en «inducción»,
  // el sellado va un poco acelerado mientras se explica, se levanta en «protegido» y las manos revisan el frasco en «se nota»
  const TRAMOS = [[tI, 1.9], [P('sellado', 'induccion') + 0.4, 2.8], [P('sellado', 'protegido') + 0.1, 11.45],
    [P('sellado', 'protegido') + 1.1, 12.45], [M.ini('etiquetas'), 15.05]];
  const segVideo = (t) => {
    if (t <= TRAMOS[0][0]) return TRAMOS[0][1];
    for (let i = 1; i < TRAMOS.length; i++) {
      const [a, va] = TRAMOS[i - 1], [b, vb] = TRAMOS[i];
      if (t <= b) return lerp(va, vb, (t - a) / (b - a));
    }
    return TRAMOS[TRAMOS.length - 1][1];
  };
  const eq = await cargarImg('../apoyo/foto-equipo-induccion.jpg');
  const mi = marco(el, { x: 1060, y: 96, w: 280, h: 280, rotulo: 'Selladora', vivo: false });
  const call = nodo(el, '<div class="llamada" style="left:1270px;top:860px;width:560px">La selladora calienta el aluminio <b>a través de la tapa</b> y lo pega a la boca del frasco.</div>');
  const f1 = nodo(el, `<div class="ficha acento" style="left:110px;top:520px"><div class="ic">${ico('escudo', 60)}</div><div class="t">Cerrado y protegido<small>del aire y la humedad</small></div></div>`);
  const f2 = nodo(el, `<div class="ficha" style="left:110px;top:660px"><div class="ic">${ico('lupa', 60)}</div><div class="t">Se nota si ya se abrió<small>el sello se rompe al abrirlo</small></div></div>`);
  const tF1 = P('sellado', 'cerrado') - 0.1, tF2 = P('sellado', 'nota') - 0.1;
  M.sfx(tS + 0.45, 'clic', -12); M.sfx(tT + 0.1, 'rodar', -18, { d: 0.6 }); M.sfx(tT + 0.75, 'clic', -10);
  M.sfx(tI - 0.1, 'whoosh', -14); M.sfx(tCal, 'electrico', -17, { d: 2.4 }); M.sfx(tPega, 'brillo', -14); M.sfx(tF1, 'pop', -14); M.sfx(tF2, 'pop', -14);
  return async (t) => {
    enc(t);
    // fase A: el sello baja a la boca y la tapa se enrosca; fase B: el frasco se hace a un lado y entra el video
    const b = eio(r(t, tI - 0.2, tI + 0.5));
    const pos = { x: lerp(1260, 1530, b), y: lerp(590, 570, b), alto: lerp(600, 510, b) };
    c.clearRect(0, 0, W, H); halo(c, pos.x, pos.y - 60, 560, 0.08, '255,190,120');
    M.pinta3D(c, (F, X) => {
      M.colocar(F.frasco, pos);
      F.frasco.rotation.set(lerp(lerp(0.8, 0.5, eio(r(t, tT - 0.3, tT + 0.6))), 0.36, b), 0.12 + 0.3 * (t - tT) * (t < tT ? 0.35 : 1), 0);
      X.abrir(); F.tapa.visible = true;
      if (t < tT + 1.2) X.reposar(); else { X.polvo.visible = false; }       // ya con sello y tapa no se ve lo de adentro
      const us = r(t, tS, tS + 0.5); X.sello.visible = t > tS - 0.05; X.sello.position.y = X.Y_SELLO + 9 * (1 - eo(us));
      X.sello.rotation.set(0.5 * (1 - eo(us)), 0, 0);
      const ut = r(t, tT, tT + 0.8); F.tapa.visible = t > tT - 0.05; X.tapa(7 * (1 - eo(ut)), 1.5 * (1 - eo(ut)));
      const v = r(t, tSel, tSel + 0.5) * (1 - r(t, tFin, tFin + 0.6)); X.tapaVidrio(v);
      X.calor(r(t, tCal, tCal + 1.2) * (1 - r(t, tPega + 0.8, tPega + 1.8)) + 0.4 * Math.exp(-Math.abs(t - tPega) * 4));
    }, { limpiar: false });
    // ondas de la inducción sobre la tapa
    const on = r(t, tCal - 0.2, tCal + 0.3) * (1 - r(t, tPega + 0.6, tPega + 1.2));
    if (on > 0) {
      const [cx, cy] = [pos.x, pos.y - pos.alto / 2 - 40];
      c.save(); c.globalCompositeOperation = 'lighter'; c.lineWidth = 4;
      for (let i = 0; i < 4; i++) {
        const u = ((t * 1.6 + i / 4) % 1), a = on * (1 - u) * 0.8;
        c.strokeStyle = `rgba(255,170,60,${a.toFixed(3)})`;
        c.beginPath(); c.ellipse(cx, cy + 10, 150 + 120 * u, 34 + 26 * u, 0, Math.PI, 2 * Math.PI); c.stroke();
      }
      c.restore();
    }
    const xm = r(t, tI - 0.1, tI + 0.5);
    ver(m.el, cl(xm * 2.5), `translateY(${(70 * (1 - eo(xm))).toFixed(1)}px)`);
    if (xm > 0) cubrir(m.ctx, await SELLADO.cuadro(segVideo(t)), m.w, m.h, { fy: 0.7, zoom: 1.04 });
    const xi = r(t, tSel, tSel + 0.45) * (1 - r(t, tFin + 0.2, tFin + 0.6));
    ver(mi.el, cl(xi * 2.5), `scale(${lerp(0.7, 1, back(r(t, tSel, tSel + 0.45))).toFixed(3)}) rotate(4deg)`);
    if (xi > 0) cubrir(mi.ctx, eq, mi.w, mi.h, { fx: 0.85, fy: 0.42, zoom: 2.3 });
    aparece(call, t, tCal + 0.1, { dy: 16, sale: tFin + 0.3 });
    aparece(f1, t, tF1, { dx: -30, dy: 0 }); aparece(f2, t, tF2, { dx: -30, dy: 0 });
  };
});

// 9. ETIQUETAS
const FRENTE = 0;          // giro del frasco con el frente de la etiqueta hacia la cámara (se ajusta en los cuadros de prueba)
M.escena('etiquetas', M.ini('etiquetas'), { tr: 'latigo', tema: 'plata', foco: [1300, 520], leyenda: true }, async (el) => {
  const c = capa2D(el), t0 = M.ini('etiquetas');
  const enc = encabezado(el, { n: '07', kicker: 'Plata espejo', tit: 'Dos<br>etiquetas', t0: t0 + 0.1 });
  const tE = P('etiquetas', 'etiquetas') - 0.4, tPl = P('etiquetas', 'plateadas'), tF = P('etiquetas', 'frente') - 0.1, tA = P('etiquetas', 'atras') - 0.25;
  const fr = nodo(el, '<div class="tag" style="left:1590px;top:500px;flex-direction:column;align-items:flex-start;gap:4px;line-height:1"><span>Al frente:</span><span>lo esencial</span></div>');
  const LX = 680, LY = 120, LW = 1180, s = LW / 2080, LH = Math.round(1510 * s);
  const lab = nodo(el, `<div class="etq" style="left:${LX}px;top:${LY}px;width:${LW}px;height:${LH}px"><img src="${MARCA}etiqueta-reverso-plata-espejo.png" style="width:${LW}px"></div>`);
  const CAJAS = [['nutrimental', 60, 50, 1020, 850, 'Información nutrimental'], ['modo', 1070, 112, 2010, 262, 'Modo de uso'], ['advertencias', 1070, 288, 2010, 498, 'Advertencias'],
    ['lote', 1420, 768, 2020, 890, 'Lote'], ['caducidad', 1420, 892, 2020, 1018, 'Caducidad'], ['qr', 1062, 692, 1398, 1028, 'Código QR']];
  const cajas = CAJAS.map(([w, x0, y0, x1, y1, n], i) => ({
    el: nodo(lab, `<div class="caja" style="left:${Math.round(x0 * s)}px;top:${Math.round(y0 * s)}px;width:${Math.round((x1 - x0) * s)}px;height:${Math.round((y1 - y0) * s)}px"></div>`),
    it: item(el, { x: 110, y: 468 + i * 76, tit: n }), t: P('etiquetas', w) - 0.12,
  }));
  M.sfx(tE, 'papel', -12); M.sfx(tPl, 'brillo', -16); M.sfx(tF, 'pop', -15); M.sfx(tA, 'whoosh', -14);
  for (const k of cajas) M.sfx(k.t, 'tic', -14, { f: 2200 });
  M.destello(tPl + 0.1, 0.25, 0.25);
  return (t) => {
    enc(t);
    const sa = r(t, tA, tA + 0.5);
    if (sa < 1) {
      // gira normal y frena con el frente hacia la cámara cuando dice «al frente»
      const g0 = -0.75 * t + 2.0, gF = FRENTE + 2 * Math.PI * Math.ceil((g0 - FRENTE) / (2 * Math.PI) - 1e-6) - 2 * Math.PI;
      const k = eio(r(t, tF - 0.6, tF + 0.4)), ry = lerp(g0, Math.max(gF, g0 - 3), k) - 0.12 * Math.sin(t * 0.7) * k;
      M.pinta3D(c, (F, X) => {
        M.colocar(F.frasco, { x: lerp(1260, 1500, eio(sa)), y: 540, alto: 760 });
        F.frasco.rotation.set(0, ry, 0);
        X.envolver(eo(r(t, tE, tPl + 0.3)));
      }, { reflejo: { y: 920, k: 0.24 } });
      atenuar(c, 1 - sa);
    } else c.clearRect(0, 0, W, H);
    aparece(fr, t, tF, { dy: 16, sale: tA });
    const xl = r(t, tA, tA + 0.6);
    ver(lab, cl(xl * 2.5), `translateX(${(200 * (1 - eo(xl))).toFixed(1)}px) scale(${lerp(0.94, 1, eo(xl)).toFixed(3)})`);
    cajas.forEach((k, i) => {
      const a = r(t, k.t, k.t + 0.3), sig = cajas[i + 1] ? r(t, cajas[i + 1].t, cajas[i + 1].t + 0.3) : 0;
      ver(k.el, cl(a * 3) * lerp(1, 0.38, sig), `scale(${lerp(1.12, 1, eo(a)).toFixed(3)})`);
      k.el.classList.toggle('activa', sig < 0.5);
      aparece(k.it, t, k.t, { dx: -24, dy: 0 });
    });
  };
});

// 10–14. QUÉ TRAE EL QR: una sola escena con el teléfono (ficha, etiqueta en grande, trazabilidad y la entrada al certificado;
// el certificado se revisa después, pregunta por pregunta)
M.escena('qr', M.ini('qr'), { tr: 'zoom', tema: 'lima', foco: [1560, 540] }, async (el) => {
  const t0 = M.ini('qr');
  const etq = await cargarImg(MARCA + 'etiqueta-reverso-plata-espejo.png');
  const TX = 1330, TY = 66, TW = 470, TH = 950, SW = TW - 32, SH = TH - 32, BAR = 112, PS = SW / 868, PH = 1972 * PS, MAXS = PH - (SH - BAR);
  const tel = nodo(el, `<div class="tel" style="left:${TX}px;top:${TY}px;width:${TW}px;height:${TH}px"><div class="pantalla">
    <canvas class="cam" width="${SW}" height="${SH}" style="position:absolute;left:0;top:0"></canvas>
    <div class="aviso">${ico('qr', 34, '#0B0B0B', 8)}<span>Ficha y certificado<small>CM Nutrition · PDF</small></span></div>
    <div class="hojas"><div class="hoja h0"><img></div><div class="hoja h1"><img></div><div class="resalta"></div></div>
    <div class="barra"><div class="ico-doc"></div><span>Ficha y certificado</span><span class="pg">1 / 6</span></div>
    <div class="isla"></div></div></div>`);
  const cam = $(tel, '.cam').getContext('2d'), aviso = $(tel, '.aviso'), hojas = $(tel, '.hojas'), barra = $(tel, '.barra'), pg = $(tel, '.pg');
  const H0 = $(tel, '.h0'), H1 = $(tel, '.h1'), I0 = $(H0, 'img'), I1 = $(H1, 'img'), RES = $(tel, '.resalta');
  for (let i = 1; i <= 6; i++) await cargarImg(`img/pag-${i}.jpg`);

  const tAbre = P('qr', 'abre') - 0.1, tDet = tAbre - 0.45;
  // páginas: [desde, página, desplazamiento inicial → final (0 a 1 del máximo), duración del desplazamiento]
  const PAG = [[tAbre, 1, 0, 0.35], [M.ini('grande') + 0.25, 2, 0, 0.6], [P('grande', 'modo') - 0.35, 3, 0, 0.2],
    [M.ini('lote') + 0.25, 4, 0, 0.4], [M.ini('coa') + 0.25, 5, 0, 0], ...(LARGA ? [] : [[P('coa', 'metales') - 0.4, 6, 0.15, 0.15]])];
  const SCROLL = LARGA ? [] : [[P('coa', 'pureza') - 0.6, 5, 1], [P('coa', 'salmonela') - 0.6, 6, 1]];       // desplazamientos extra: [desde, página, hasta]
  // resaltados sobre la página del teléfono (px de la página de 868 × 1972)
  const RS = [[P('ficha', 'contenido') - 0.2, 1, 30, 720, 838, 1225], [P('grande', 'etiqueta') - 0.1, 2, 30, 690, 838, 1560], [P('grande', 'modo') - 0.1, 3, 30, 262, 838, 838],
    [P('lote', 'lote') - 0.1, 4, 30, 360, 838, 968], [P('coa', 'certificado') - 0.1, 5, 30, 262, 838, 618],
    ...(LARGA ? [] : [[P('coa', 'pureza') - 0.1, 5, 30, 1605, 838, 1690], [P('coa', 'metales') - 0.1, 6, 30, 860, 838, 1200], [P('coa', 'salmonela') - 0.1, 6, 30, 1222, 838, 1590], [P('coa', 'metodos') - 0.1, 6, 700, 280, 866, 1600]])];
  const rsEl = RS.map(() => nodo(RES, '<div class="marca-pag"></div>'));

  // titular de la entrada y el índice de 4 partes
  const tit = M.titular(el, 'qr', ['AL *ESCANEARLO*', 'SE ABRE LA FICHA', 'CON EL *CERTIFICADO*', 'DE SU LOTE'], { x: 110, y: 230, tam: 96, ancho: 1150, sonido: false, sale: M.ini('ficha') - 0.3 });
  const IND = [['ficha', 'Ficha del producto', 'Página 1'], ['grande', 'Etiqueta en grande', 'Páginas 2 y 3'], ['lote', 'Trazabilidad del lote', 'Página 4'], ['coa', 'Certificado de análisis', 'Páginas 5 y 6']];
  const kick = nodo(el, '<div class="kicker" style="left:110px;top:176px">Lo que abre el QR</div>');
  const ind = IND.map(([e, n, p], i) => ({ e, el: nodo(el, `<div class="indice" style="left:110px;top:${226 + i * 140}px"><i>${i + 1}</i><b>${n}</b><span>${p}</span></div>`), t: M.ini(e) + 0.1 }));
  const tInd = M.ini('ficha') - 0.2;

  // lupas: recortes ampliados de las páginas (columna del centro, x 680–1240)
  const LUX = 680, LUW = 560;
  function lupa(pag, sx, sy, sw, sh, y = 170) {
    const k = LUW / sw, h = Math.round(sh * k);
    const n = nodo(el, `<div class="lupa" style="left:${LUX}px;top:${y}px;width:${LUW}px;height:${h}px"><img src="img/pag-${pag}.jpg" style="width:${Math.round(868 * k)}px;left:${Math.round(-sx * k)}px;top:${Math.round(-sy * k)}px"></div>`);
    n.k = k; n.sx = sx; n.sy = sy; n.h = h; return n;
  }
  function cajaLupa(L, x0, y0, x1, y1) { return nodo(L, `<div class="caja" style="left:${Math.round((x0 - L.sx) * L.k)}px;top:${Math.round((y0 - L.sy) * L.k)}px;width:${Math.round((x1 - x0) * L.k)}px;height:${Math.round((y1 - y0) * L.k)}px"></div>`); }
  const L1 = lupa(1, 20, 712, 828, 520), L2 = lupa(2, 36, 690, 796, 870), L3 = lupa(3, 36, 262, 796, 576), L4 = lupa(4, 36, 360, 796, 610), L5 = lupa(5, 36, 262, 796, 356);   // la caducidad de origen está tapada en img/pag-5.jpg (pedido del cliente)
  const C1 = [['contenido', 50, 735, 420, 885], ['porciones', 450, 735, 840, 885], ['pureza', 450, 905, 840, 1062], ['polvo', 44, 1128, 790, 1222]].map(([w, ...b]) => ({ el: cajaLupa(L1, ...b), t: P('ficha', w) - 0.1 }));
  const LUPAS = [[L1, P('ficha', 'ficha') - 0.2, M.ini('grande')], [L2, P('grande', 'etiqueta') - 0.2, P('grande', 'modo') - 0.45], [L3, P('grande', 'modo') - 0.2, M.ini('lote')],
    [L4, P('lote', 'trazabilidad') - 0.1, M.ini('coa')], [L5, P('coa', 'certificado') - 0.15, Infinity]];
  // cadena de trazabilidad y tarjetas del certificado
  const CAD = [['lote', 1, 'Lote CM Nutrition', '20260807'], ['origen', 1, 'Lote de origen', '202603-15'], ['fecha', 1, 'Análisis', '15 MAR 2026']];
  const cad = CAD.map(([w, n, k, v], i) => ({ el: nodo(el, `<div class="eslabon" style="left:${LUX}px;top:${640 + i * 112}px;width:${LUW}px"><span>${k}</span><b>${v}</b>${i < 2 ? '<em></em>' : ''}</div>`), t: P('lote', w, w === 'lote' ? 2 : n) - 0.1 }));
  cad[0].t = P('lote', 'lote', 1) - 0.1;
  const TAR = LARGA ? [] : [['99.6', 'Pureza · 99.60 %', 'Ensayo por HPLC (mínimo 99.5 %)'], ['metales', 'Metales pesados', 'Por debajo del límite'], ['salmonela', 'Microbiología', '<i>Salmonella</i>, <i>E. coli</i> y <i>S. aureus</i>: negativo'], ['metodos', 'Métodos USP 43', 'Farmacopea de los Estados Unidos']];
  const tar = TAR.map(([w, n, s], i) => ({ el: nodo(el, `<div class="ficha${i === 0 ? ' acento' : ''}" style="left:${LUX}px;top:${446 + i * 124}px;width:${LUW}px"><div class="ic">${ico('check', 52)}</div><div class="t">${n}<small>${s}</small></div></div>`), t: P('coa', w) - 0.1 }));

  M.sfx(t0 + 0.2, 'whoosh', -14); M.sfx(tDet, 'bip', -10, { f: 1500 }); M.sfx(tAbre, 'zoom', -14);
  for (const [tp, n] of PAG.slice(1)) M.sfx(tp, 'papel', -14);
  for (const [, ta] of LUPAS) M.sfx(ta, 'zoom', -20);
  for (const x of [...ind.slice(1), ...cad, ...tar]) M.sfx(x.t, 'pop', -16);
  for (const x of C1) M.sfx(x.t, 'tic', -16);
  M.sfx(tInd, 'clic', -14);

  return (t) => {
    // teléfono: entra de la derecha con una ligera inclinación
    const te = r(t, t0, t0 + 0.7);
    ver(tel, cl(te * 2), `translateX(${(260 * (1 - eo(te))).toFixed(1)}px) rotate(${lerp(8, 0, eo(te)).toFixed(2)}deg)`);
    // cámara apuntando al QR de la etiqueta, con pulso de mano
    if (t < tAbre + 0.6) {
      const sk = 0.78 * lerp(1.12, 1, eo(r(t, t0, tDet))), jx = 6 * Math.sin(t * 2.1), jy = 5 * Math.cos(t * 1.7);
      cam.fillStyle = '#111'; cam.fillRect(0, 0, SW, SH);
      if (etq) cam.drawImage(etq, SW / 2 - 1230 * sk + jx, SH / 2 - 860 * sk + jy, 2080 * sk, 1510 * sk);
      const det = r(t, tDet, tDet + 0.25), lado = lerp(300, 1.05 * 336 * sk, eo(det)), cx = SW / 2 + jx * det, cy = SH / 2 + jy * det;
      cam.save(); cam.strokeStyle = det > 0 ? '#D4FF3F' : 'rgba(255,255,255,.9)'; cam.lineWidth = 6; cam.lineCap = 'round';
      cam.shadowColor = 'rgba(0,0,0,.4)'; cam.shadowBlur = 8;
      const l = lado / 2, q = 46;
      for (const [dx, dy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { cam.beginPath(); cam.moveTo(cx + dx * l, cy + dy * (l - q)); cam.lineTo(cx + dx * l, cy + dy * l); cam.lineTo(cx + dx * (l - q), cy + dy * l); cam.stroke(); }
      if (det <= 0) { const u = (t * 0.9) % 1, yy = cy - l + 2 * l * (0.5 - 0.5 * Math.cos(u * 2 * Math.PI)); cam.fillStyle = 'rgba(212,255,63,.85)'; cam.fillRect(cx - l + 14, yy - 2, 2 * l - 28, 4); }
      cam.restore();
    }
    aparece(aviso, t, tDet + 0.05, { dy: -20, sale: tAbre + 0.3 });
    // el PDF sube sobre la cámara; las páginas cambian deslizándose
    const ab = r(t, tAbre, tAbre + 0.5);
    ver(hojas, cl(ab * 3), `translateY(${(SH * (1 - eio(ab))).toFixed(1)}px)`);
    ver(barra, cl(ab * 3), null);
    let k = 0; PAG.forEach((p, i) => { if (t >= p[0]) k = i; });
    const [tp, n, s0, s1] = PAG[k], prev = PAG[k - 1];
    let sc = lerp(s0, s1, eio(r(t, tp + 0.4, tp + 2.6)));
    for (const [ts, pn, sv] of SCROLL) if (pn === n && t > ts) sc = lerp(sc, sv, eio(r(t, ts, ts + 0.8)));
    const sw = k > 0 ? eio(r(t, tp, tp + 0.5)) : 1;
    if (I0.dataset.p !== String(n)) { I0.src = `img/pag-${n}.jpg`; I0.dataset.p = n; }
    H0.style.transform = `translate(${((1 - sw) * SW).toFixed(1)}px,${(-sc * MAXS).toFixed(1)}px)`;
    if (prev && sw < 1) {
      if (I1.dataset.p !== String(prev[1])) { I1.src = `img/pag-${prev[1]}.jpg`; I1.dataset.p = prev[1]; }
      H1.style.visibility = 'visible'; H1.style.transform = `translate(${(-sw * SW * 0.35).toFixed(1)}px,${(-prev[3] * MAXS).toFixed(1)}px)`; H1.style.opacity = (1 - sw).toFixed(3);
    } else H1.style.visibility = 'hidden';
    pg.textContent = `${n} / 6`;
    RS.forEach(([ts, pn, x0, y0, x1, y1], i) => {
      const e = rsEl[i], sig = RS[i + 1] ? RS[i + 1][0] : Infinity, a = r(t, ts, ts + 0.3) * (1 - r(t, sig, sig + 0.25));
      if (pn !== n || a <= 0) { e.style.visibility = 'hidden'; return; }
      e.style.left = `${(x0 * PS).toFixed(1)}px`; e.style.width = `${((x1 - x0) * PS).toFixed(1)}px`;
      e.style.top = `${(BAR + y0 * PS - sc * MAXS).toFixed(1)}px`; e.style.height = `${((y1 - y0) * PS).toFixed(1)}px`;
      ver(e, a * sw, null);
    });
    // izquierda: titular, luego el índice
    tit(t);
    aparece(kick, t, tInd, { dx: -20, dy: 0 });
    ind.forEach((x, i) => {
      aparece(x.el, t, tInd + i * 0.12, { dx: -30, dy: 0 });
      const act = t >= x.t && (!ind[i + 1] || t < ind[i + 1].t);
      x.el.classList.toggle('activo', act); x.el.classList.toggle('hecho', !act && t >= x.t);
    });
    for (const [L, a, b] of LUPAS) {
      const x = r(t, a, a + 0.45), y = b === Infinity ? 0 : r(t, b - 0.35, b);
      ver(L, cl(x * 2.5) * (1 - y), `scale(${lerp(0.82, 1, back(x)).toFixed(3)}) translateY(${(-20 * eo(y)).toFixed(1)}px)`);
    }
    C1.forEach((x, i) => { const a = r(t, x.t, x.t + 0.3), sig = C1[i + 1] ? r(t, C1[i + 1].t, C1[i + 1].t + 0.3) : 0; ver(x.el, cl(a * 3) * lerp(1, 0.4, sig), `scale(${lerp(1.15, 1, eo(a)).toFixed(3)})`); });
    for (const x of cad) aparece(x.el, t, x.t, { dx: -30, dy: 0, sale: M.ini('coa') - 0.35 });
    for (const x of tar) aparece(x.el, t, x.t, { dx: -30, dy: 0 });
  };
});

// =====================================================================================================
// 15–23. EL CERTIFICADO, PREGUNTA POR PREGUNTA (como si alguien dudara de su calidad): solo en la versión larga
// Cada pregunta: a la izquierda, la pregunta, el recorte REAL de la página del certificado (img/pag-5 y pag-6, las
// mismas del PDF que abre el QR) y el veredicto; a la derecha, una infografía con los mismos números. Solo datos del
// certificado y de la ficha técnica del proveedor; sin su nombre y sin la caducidad de origen (pedido del cliente).
if (LARGA) {
const PREG = [['identidad', 'Identidad'], ['pureza', 'Pureza'], ['agua', 'Agua'], ['impurezas', 'Impurezas'], ['metales', 'Metales'],
  ['micro', 'Microbiología'], ['disuelve', 'Solubilidad'], ['respaldo', 'Respaldo']];
const pregsEl = M.fijo(`<div class="pasos">${PREG.map(([, n], i) => `<div class="p"><i>${i + 1}</i>${n}</div>`).join('')}</div>`, (t) => {
  const a = M.ini('identidad'), b = M.ini('cierre');
  const o = r(t, a + 0.1, a + 0.6) * (1 - r(t, b - 0.3, b + 0.1));
  ver(pregsEl, o, `translateY(${(-24 * (1 - eo(r(t, a + 0.1, a + 0.6)))).toFixed(1)}px)`);
  let k = -1; PREG.forEach(([e], i) => { if (t >= M.ini(e) + 0.15) k = i; });
  [...pregsEl.children].forEach((p, i) => { const cn = 'p' + (i < k ? ' hecho' : i === k ? ' ya' : ''); if (p.className !== cn) p.className = cn; });
});
for (const [e] of PREG.slice(1)) M.sfx(M.ini(e) + 0.15, 'clic', -18);

// recorte real del certificado: encabezado de la tabla + las filas pedidas ([y0, y1] en px de la página de 868 × 1972)
const ENC_TABLA = { 5: [636, 692], 6: [280, 332] };
function evidencia(padre, pag, filas, { x = 110, y, w = 760, sx0 = 44, sx1 = 824, enc = true } = {}) {
  const k = w / (sx1 - sx0), tiras = enc ? [ENC_TABLA[pag], ...filas] : filas, pos = [];
  let yy = 0, html = '';
  for (const [a, b] of tiras) {
    const h = Math.round((b - a) * k);
    html += `<div class="tira" style="height:${h}px"><img src="img/pag-${pag}.jpg" style="width:${Math.round(868 * k)}px;left:${Math.round(-sx0 * k)}px;top:${Math.round(-a * k)}px"></div>`;
    pos.push([yy, h]); yy += h;
  }
  const n = nodo(padre, `<div class="evid" style="left:${x}px;top:${y}px;width:${w}px">${html}</div>`);
  n.k = k; n.pos = enc ? pos.slice(1) : pos; n.alto = yy; n.sx0 = sx0;
  return n;
}
// resalta la celda de la fila i (0 = primera fila pedida) entre las columnas x0 y x1 de la página
function resaltaEv(E, i, x0, x1) {
  const [yy, h] = E.pos[i];
  return nodo(E, `<div class="caja-r" style="left:${Math.round((x0 - E.sx0) * E.k)}px;top:${yy + 3}px;width:${Math.round((x1 - x0) * E.k)}px;height:${h - 6}px"></div>`);
}
const CHECK_L = '<svg viewBox="0 0 24 24" width="30" height="30"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#D4FF3F" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const RES_X = { 5: [538, 704], 6: [532, 718] };          // columna «resultado» de cada página

// una pregunta: escena con la pregunta, el recorte del certificado, los resaltados y el veredicto; derecha(el) arma la
// infografía y devuelve su función de cuadro
function pregunta(id, n, { tit, tam = 100, pag, filas, enc = true, tEv, res = [], veredicto, tVer, tema = 'lima', foco = [1380, 520] }, derecha) {
  M.escena(id, M.ini(id), { tr: 'latigo', tema, foco }, async (el) => {
    const t0 = M.ini(id);
    const kk = nodo(el, `<div class="kicker" style="left:110px;top:150px">Pregunta ${n} de 8</div>`);
    const ti = M.titular(el, id, tit, { x: 110, y: 196, tam, ancho: 800, sonido: false });
    const yEv = Math.round(196 + tit.length * tam * 0.94 + 78);
    const ek = nodo(el, `<div class="kicker" style="left:110px;top:${yEv - 40}px;font-size:18px;letter-spacing:.24em">Así viene en el certificado · pág. ${pag}</div>`);
    const E = evidencia(el, pag, filas, { y: yEv, enc, sx1: pag === 6 ? 838 : 824 });     // la pág. 6 llega más a la derecha («MÉTODO»)
    const cajas = res.map(([i, t, x0, x1]) => ({ el: resaltaEv(E, i, x0 ?? RES_X[pag][0], x1 ?? RES_X[pag][1]), t }));
    const ve = nodo(el, `<div class="veredicto" style="left:110px;top:${yEv + E.alto + 44}px"><i>${CHECK_L}</i>${veredicto}</div>`);
    const der = await derecha(el, t0);
    M.sfx(tEv, 'papel', -16); for (const x of cajas) M.sfx(x.t, 'tic', -14); M.sfx(tVer, 'check', -11);
    return async (t) => {
      aparece(kk, t, t0 + 0.12, { dx: -24, dy: 0 });
      ti(t);
      aparece(ek, t, tEv, { dx: -20, dy: 0 }); aparece(E, t, tEv, { dy: 34, desde: 0.96 });
      for (const x of cajas) { const a = r(t, x.t, x.t + 0.3); ver(x.el, cl(a * 3), `scale(${lerp(1.25, 1, eo(a)).toFixed(3)})`); }
      const v = r(t, tVer, tVer + 0.4); ver(ve, cl(v * 3), `translateX(${(-40 * (1 - eo(v))).toFixed(1)}px) scale(${lerp(1.3, 1, back(v)).toFixed(3)})`);
      await der(t);
    };
  });
}
const marcar = (el, t, t0, { d = 0.45, dx = 0, dy = 26, sale } = {}) => aparece(el, t, t0, { dx, dy, d, sale });

// ---------- 15. ENTRADA: ¿y si alguien duda? ----------
M.escena('duda', P('coa', 'supongamos') - 0.35, { tr: 'barra', tema: 'plata', foco: [1450, 520], luz: 1.1 }, async (el) => {
  const t0 = P('coa', 'supongamos') - 0.35;
  // las dos páginas del certificado, con una lupa que las va leyendo
  const DW = 400, DH = Math.round(1972 * DW / 868), ZL = 2.3, RL = 120;
  const d5 = nodo(el, `<div class="doc" style="left:1050px;top:96px;width:${DW}px;height:${DH}px"><img src="img/pag-5.jpg" style="top:0;width:${DW}px"></div>`);
  const d6 = nodo(el, `<div class="doc" style="left:1400px;top:130px;width:${DW}px;height:${DH}px"><img src="img/pag-6.jpg" style="top:0;width:${DW}px">
    <div class="lente" style="width:${2 * RL}px;height:${2 * RL}px"><img src="img/pag-6.jpg" style="width:${Math.round(DW * ZL)}px"></div></div>`);
  const len = $(d6, '.lente'), lenI = $(len, 'img');
  const tit = M.titular(el, 'coa', ['¿Y SI ALGUIEN', '*DUDA* DE SU', '*CALIDAD*?'], { x: 110, y: 176, tam: 118, ancho: 900, sonido: false, desde: P('coa', 'supongamos') });
  const QS = ['¿Es creatina?', '¿Está rebajada?', '¿Por qué trae agua?', '¿Y las impurezas?', '¿Metales pesados?', '¿Bacterias u hongos?', '¿No se disuelve?', '¿Quién lo respalda?'];
  const tQ = P('coa', 'revisemos') - 0.1;
  const qs = QS.map((q, i) => ({ el: nodo(el, `<div class="chip-p" style="left:${110 + (i % 2) * 420}px;top:${560 + Math.floor(i / 2) * 92}px"><i>${i + 1}</i>${q}</div>`), t: tQ + i * 0.22 }));
  M.sfx(P('coa', 'duda'), 'golpe', -12); for (const q of qs) M.sfx(q.t, 'pop', -17); M.sfx(t0 + 0.5, 'zoom', -20);
  return (t) => {
    const a5 = r(t, t0 + 0.05, t0 + 0.6), a6 = r(t, t0 + 0.2, t0 + 0.75);
    ver(d5, cl(a5 * 3), `translateY(${(80 * (1 - eo(a5))).toFixed(1)}px) rotate(${lerp(-12, -5, eo(a5)).toFixed(2)}deg)`);
    ver(d6, cl(a6 * 3), `translateY(${(80 * (1 - eo(a6))).toFixed(1)}px) rotate(${lerp(10, 4, eo(a6)).toFixed(2)}deg)`);
    // la lupa baja por las filas de la página 6 (coordenadas de la página a 400 px)
    const u = cl((t - t0 - 0.6) / 6.2), lx = 200 + 110 * Math.sin(u * 7.5), ly = lerp(180, 760, eio(u));
    const lo = r(t, t0 + 0.6, t0 + 1.0);
    len.style.left = `${(lx - RL).toFixed(1)}px`; len.style.top = `${(ly - RL).toFixed(1)}px`;
    lenI.style.left = `${(-(lx * ZL - RL)).toFixed(1)}px`; lenI.style.top = `${(-(ly * ZL - RL)).toFixed(1)}px`;
    ver(len, cl(lo * 3), `scale(${lerp(0.6, 1, back(lo)).toFixed(3)})`);
    tit(t);
    for (const q of qs) aparece(q.el, t, q.t, { dx: -30, dy: 0, d: 0.35 });
  };
});

// ---------- 16. ¿DE VERDAD ES CREATINA? (identificación) ----------
pregunta('identidad', 1, {
  tit: ['¿DE VERDAD ES', '*CREATINA*?'], pag: 5, filas: [[1055, 1172]], tEv: P('identidad', 'en') - 0.1,
  res: [[0, P('identidad', 'mismo') - 0.1, 50, 816]], veredicto: 'Sí, es creatina', tVer: P('identidad', 'sí') - 0.05,
}, async (el) => {
  const X0 = 1010, X1 = 1770, YS = 430, YM = 720, AL = 200, PK = 0.56;
  const pan = nodo(el, '<div class="panel" style="left:960px;top:170px;width:860px;height:700px"></div>');
  const c = capa2D(el);
  const r1 = nodo(el, `<div class="rot" style="left:1000px;top:200px">Estándar de referencia</div>`);
  const r2 = nodo(el, `<div class="rot l" style="left:1000px;top:490px">Muestra del lote 202603-15</div>`);
  const ej = nodo(el, `<div class="rot" style="left:1010px;top:${YM + 22}px;font-size:17px">Tiempo de retención →</div>`);
  const xm = Math.round(lerp(X0, X1, PK));
  const tg = nodo(el, `<div class="tag" style="left:${xm - 160}px;top:${YM + 70}px">Mismo tiempo</div>`);
  const nt = nodo(el, '<div class="nota" style="left:990px;top:890px;width:820px">Esquema ilustrativo de la prueba por HPLC. En el certificado, la identificación sale <b>«Conforme»</b>.</div>');
  const tA = P('identidad', 'prueba') - 0.2, tB = P('identidad', 'pico') - 0.2, tM = P('identidad', 'mismo') - 0.1;
  M.sfx(tA, 'trazo', -18, { d: 1.6 }); M.sfx(tB, 'trazo', -18, { d: 1.6 }); M.sfx(tM, 'ding', -15);
  const ruido = (x, s) => 3.2 * Math.sin(x * 91 + s) + 2.1 * Math.sin(x * 213 + 2 * s) + 1.4 * Math.sin(x * 37 + 3 * s);
  const traza = (y0, k, s, col, glow) => {
    const xe = lerp(X0, X1, k); if (k <= 0) return;
    c.save(); c.strokeStyle = col; c.lineWidth = 4; c.lineJoin = 'round'; c.shadowColor = glow; c.shadowBlur = 14; c.beginPath();
    for (let x = X0; x <= xe; x += 3) { const u = (x - X0) / (X1 - X0), y = y0 - AL * Math.exp(-(((u - PK) / 0.016) ** 2)) - ruido(u, s); x === X0 ? c.moveTo(x, y) : c.lineTo(x, y); }
    c.stroke(); c.restore();
  };
  return (t) => {
    aparece(pan, t, M.ini('identidad') + 0.2, { dy: 30 });
    c.clearRect(0, 0, W, H);
    const a = r(t, M.ini('identidad') + 0.3, M.ini('identidad') + 0.7);
    c.globalAlpha = cl(a * 2); c.strokeStyle = 'rgba(255,255,255,.18)'; c.lineWidth = 2;
    for (const y of [YS, YM]) { c.beginPath(); c.moveTo(X0, y + 6); c.lineTo(X1, y + 6); c.stroke(); }
    c.globalAlpha = 1;
    traza(YS, eio(r(t, tA, tA + 1.8)), 1.3, '#E6EAF0', 'rgba(230,234,240,.4)');
    traza(YM, eio(r(t, tB, tB + 1.8)), 4.1, '#D4FF3F', 'rgba(212,255,63,.55)');
    const m = r(t, tM, tM + 0.5);
    if (m > 0) {
      c.save(); c.setLineDash([12, 10]); c.strokeStyle = `rgba(212,255,63,${(0.9 * cl(m * 2)).toFixed(3)})`; c.lineWidth = 3;
      c.beginPath(); c.moveTo(xm, YS - AL - 30); c.lineTo(xm, lerp(YS - AL - 30, YM + 30, eo(m))); c.stroke(); c.restore();
      for (const y of [YS - AL, YM - AL]) halo(c, xm, y, 60, 0.5 * cl(m * 2), '212,255,63');
    }
    marcar(r1, t, tA, { dx: -20, dy: 0 }); marcar(r2, t, tB, { dx: -20, dy: 0 }); marcar(ej, t, tA + 0.3, { dy: 0 });
    marcar(tg, t, tM + 0.2); marcar(nt, t, tM + 0.6, { dy: 12 });
  };
});

// ---------- 17. ¿ESTÁ REBAJADA CON OTRA COSA? (pureza y residuo de ignición) ----------
pregunta('pureza', 2, {
  tit: ['¿ESTÁ REBAJADA', 'CON *OTRA* *COSA*?'], pag: 5, filas: [[1612, 1698], [1312, 1366]], tEv: P('pureza', 'su') - 0.1,
  res: [[0, P('pureza', '99.60') - 0.1], [1, P('pureza', '0.049') - 0.1]], veredicto: 'Cumple los dos límites', tVer: P1('pureza', 'máximo') + 0.6,
}, async (el) => {
  // regla de 99.0 a 100.0 %: mínimo 99.5 % y resultado 99.60 %
  const p1 = nodo(el, '<div class="panel" style="left:960px;top:160px;width:860px;height:400px"></div>');
  const k1 = nodo(el, '<div class="rot l" style="left:1000px;top:190px">Pureza · HPLC</div>');
  const num = nodo(el, '<div class="cifra l" style="left:1000px;top:228px;font-size:120px">99.00<small>%</small></div>');
  const RX0 = 1010, RX1 = 1770, RY = 470, px = (v) => lerp(RX0, RX1, (v - 99) / 1);
  let marcas = '';
  for (let i = 0; i <= 10; i++) marcas += `<div class="abs" style="left:${px(99 + i / 10) - 1}px;top:${RY - (i % 5 ? 10 : 18)}px;width:2px;height:${i % 5 ? 10 : 18}px;background:rgba(255,255,255,.35)"></div>`;
  const regla = nodo(el, `<div class="abs" style="left:0;top:0">${marcas}<div class="abs" style="left:${RX0}px;top:${RY}px;width:${RX1 - RX0}px;height:3px;background:rgba(255,255,255,.35)"></div>
    <div class="rot" style="left:${RX0 - 20}px;top:${RY + 18}px;font-size:16px">99.0 %</div><div class="rot" style="left:${RX1 - 50}px;top:${RY + 18}px;font-size:16px">100 %</div></div>`);
  const zona = nodo(el, `<div class="abs" style="left:${px(99.5)}px;top:${RY - 46}px;width:${RX1 - px(99.5)}px;height:46px;background:linear-gradient(180deg,rgba(212,255,63,0),rgba(212,255,63,.18));border-left:3px solid #D4FF3F"></div>`);
  const zmin = nodo(el, `<div class="rot l" style="left:${px(99.5) - 90}px;top:${RY + 18}px;font-size:18px">Mínimo 99.5 %</div>`);
  const pin = nodo(el, `<div class="abs" style="left:${px(99.6) - 14}px;top:${RY - 64}px;width:28px;height:64px"><svg viewBox="0 0 28 64" width="28" height="64"><path d="M14 64 L2 22 A12 12 0 1 1 26 22 Z" fill="#D4FF3F"/></svg></div>`);
  // residuo de ignición: 0.049 % contra un máximo de 0.1 %
  const p2 = nodo(el, '<div class="panel" style="left:960px;top:600px;width:860px;height:300px"></div>');
  const md = nodo(el, `<div class="medida" style="left:1000px;top:640px"><div class="nom">Residuo al quemarla</div><div class="pista" style="margin-top:62px">
    <div class="lleno"></div><div class="val">0.049 %</div></div><div class="lim" style="top:6px">máximo 0.1 %</div></div>`);
  const lleno = $(md, '.lleno'), val = $(md, '.val'), lim = $(md, '.lim');
  const nr = nodo(el, '<div class="nota" style="left:1000px;top:820px;width:780px">Es lo que queda al quemar la muestra en el laboratorio: casi nada.</div>');
  const t99 = P('pureza', '99.60') - 0.1, tMin = P('pureza', 'mínimo') - 0.1, tQ = P('pureza', 'quemarla') - 0.2, tR = P('pureza', '0.049') - 0.1, tMax = P('pureza', 'máximo') - 0.1;
  M.sfx(t99, 'subida', -18, { d: 1.0 }); M.sfx(tMin, 'pop', -15); M.sfx(tQ, 'barrido', -20); M.sfx(tR, 'pop', -15);
  return (t) => {
    aparece(p1, t, M.ini('pureza') + 0.2, { dy: 30 }); marcar(k1, t, P('pureza', 'pureza') - 0.1, { dx: -20, dy: 0 });
    marcar(regla, t, P('pureza', 'pureza'), { dy: 10 }); marcar(num, t, P('pureza', 'pureza'), { dy: 10 });
    const u = eo(r(t, t99, t99 + 1.0));
    num.firstChild.nodeValue = (99 + 0.6 * u).toFixed(2);
    const pi = r(t, t99, t99 + 1.0); ver(pin, cl(pi * 3), `translateX(${(-(px(99.6) - RX0) * (1 - eo(pi))).toFixed(1)}px)`);
    marcar(zona, t, tMin, { dy: 0 }); marcar(zmin, t, tMin, { dy: 10 });
    aparece(p2, t, tQ, { dy: 30 }); marcar(md, t, tQ + 0.1, { dy: 20 });
    const f = eo(r(t, tR, tR + 0.8)); lleno.style.width = `${(49 * f).toFixed(2)}%`; val.style.left = `${(49 * f).toFixed(2)}%`;
    ver(val, cl(r(t, tR, tR + 0.3) * 3), null); ver(lim, cl(r(t, tMax, tMax + 0.3) * 3), null); marcar(nr, t, tMax + 0.4, { dy: 12 });
  };
});

// ---------- 18. ¿POR QUÉ TRAE 11.66 % DE AGUA? (pérdida por secado) ----------
pregunta('agua', 3, {
  tit: ['¿Y POR QUÉ TRAE', '*11.66* *%* DE AGUA?'], pag: 5, filas: [[1258, 1312]], tEv: P('agua', 'porque') - 0.1,
  res: [[0, P('agua', 'porque') + 0.3]], veredicto: 'Es parte de su cristal', tVer: P('agua', 'cristal') + 0.2,
}, async (el) => {
  const p1 = nodo(el, '<div class="panel" style="left:960px;top:160px;width:860px;height:420px"></div>');
  const c = capa2D(el);
  const lc = nodo(el, '<div class="rot" style="left:1150px;top:470px">Creatina</div>'), lw = nodo(el, '<div class="rot l" style="left:1580px;top:470px">Agua</div>');
  const fo = nodo(el, '<div class="cifra" style="left:0;top:512px;width:860px;margin-left:960px;text-align:center;font-size:44px;letter-spacing:.04em">C₄H₉N₃O₂ · H₂O</div>');
  // átomos de la creatina (sin hidrógenos) y del agua, en px de pantalla
  const AT = [[1120, 325, 'N'], [1190, 275, 'C'], [1190, 200, 'N'], [1260, 325, 'N'], [1260, 400, 'C'], [1330, 275, 'C'], [1400, 325, 'C'], [1400, 400, 'O'], [1470, 275, 'O']];
  const EN = [[0, 1], [1, 2, 2], [1, 3], [3, 4], [3, 5], [5, 6], [6, 7, 2], [6, 8]];
  const AG = [[1640, 345, 'O'], [1590, 400, 'H'], [1690, 400, 'H']];
  const COL = { C: ['#C9CFD7', '#0B0B0B'], N: ['#5C8DFF', '#fff'], O: ['#FF5A4E', '#fff'], H: ['#F4F6F8', '#0B0B0B'] };
  // rango de la ficha técnica 10.5–12.0 % y resultado 11.66 %
  const p2 = nodo(el, '<div class="panel" style="left:960px;top:610px;width:860px;height:260px"></div>');
  const RX0 = 1010, RX1 = 1770, RY = 770, px = (v) => lerp(RX0, RX1, (v - 9) / 4);
  const k2 = nodo(el, '<div class="rot" style="left:1000px;top:640px">Agua · pérdida por secado</div>');
  const eje = nodo(el, `<div class="abs" style="left:0;top:0"><div class="abs" style="left:${RX0}px;top:${RY}px;width:${RX1 - RX0}px;height:3px;background:rgba(255,255,255,.35)"></div>
    ${[9, 10, 11, 12, 13].map((v) => `<div class="rot" style="left:${px(v) - 16}px;top:${RY + 16}px;font-size:16px">${v} %</div>`).join('')}</div>`);
  const banda = nodo(el, `<div class="abs" style="left:${px(10.5)}px;top:${RY - 44}px;width:${px(12) - px(10.5)}px;height:44px;border-radius:8px 8px 0 0;background:rgba(212,255,63,.2);border:2px solid #D4FF3F;border-bottom:0"></div>`);
  const kb = nodo(el, `<div class="rot l" style="left:${px(10.5)}px;top:${RY - 80}px;font-size:17px">Ficha técnica: 10.5 – 12.0 %</div>`);
  const pin = nodo(el, `<div class="abs" style="left:${px(11.66) - 14}px;top:${RY - 64}px;width:28px;height:64px"><svg viewBox="0 0 28 64" width="28" height="64"><path d="M14 64 L2 22 A12 12 0 1 1 26 22 Z" fill="#fff"/></svg></div>`);
  const kp = nodo(el, `<div class="cifra" style="left:${px(11.66) + 22}px;top:${RY - 142}px;font-size:56px">11.66 %</div>`);
  const nt = nodo(el, '<div class="ficha acento" style="left:960px;top:902px;width:860px;padding:14px 22px"><div class="ic">' + ico('check', 44) + '</div><div class="t" style="font-size:31px">La pureza se calcula sin esa agua<small>Ensayo en base seca, según su ficha técnica</small></div></div>');
  const tMol = P('agua', 'molécula') - 0.2, tH2O = P('agua', 'agua', 2) - 0.1, tCr = P('agua', 'cristal') - 0.1, tFi = P('agua', 'ficha') - 0.1, tEn = P('agua', 'entre') - 0.1;
  M.sfx(tMol, 'burbujas', -20, { d: 0.8 }); M.sfx(tH2O, 'agua', -16); M.sfx(tFi, 'pop', -15); M.sfx(P('agua', 'pureza') - 0.1, 'pop', -14);
  const bola = (x, y, e, k) => {
    if (k <= 0) return; const rr = (e === 'H' ? 20 : 30) * back(cl(k));
    const g = c.createRadialGradient(x - rr * 0.35, y - rr * 0.35, 1, x, y, rr); g.addColorStop(0, '#fff'); g.addColorStop(0.25, COL[e][0]); g.addColorStop(1, 'rgba(0,0,0,.6)');
    c.fillStyle = g; c.beginPath(); c.arc(x, y, rr, 0, 6.283); c.fill();
    c.fillStyle = COL[e][1]; c.globalAlpha = cl(k * 2); c.font = `800 ${e === 'H' ? 22 : 30}px "Barlow Condensed"`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(e, x, y + 1); c.globalAlpha = 1;
  };
  return (t) => {
    aparece(p1, t, M.ini('agua') + 0.2, { dy: 30 });
    c.clearRect(0, 0, W, H);
    const km = (i) => r(t, tMol + i * 0.07, tMol + i * 0.07 + 0.35), kw = (i) => r(t, tH2O + i * 0.08, tH2O + i * 0.08 + 0.35);
    c.lineCap = 'round';
    for (const [a, b, o = 1] of EN) {
      const k = Math.min(km(a), km(b)); if (k <= 0) continue;
      const [x1, y1] = AT[a], [x2, y2] = AT[b], nx = -(y2 - y1), ny = x2 - x1, L = Math.hypot(nx, ny);
      c.strokeStyle = `rgba(230,234,240,${(0.8 * k).toFixed(3)})`; c.lineWidth = 7;
      for (let j = 0; j < o; j++) { const s = o === 2 ? (j ? 6 : -6) : 0; c.beginPath(); c.moveTo(x1 + nx / L * s, y1 + ny / L * s); c.lineTo(x2 + nx / L * s, y2 + ny / L * s); c.stroke(); }
    }
    for (const j of [1, 2]) { const k = Math.min(kw(0), kw(j)); if (k > 0) { c.strokeStyle = `rgba(230,234,240,${(0.8 * k).toFixed(3)})`; c.lineWidth = 7; c.beginPath(); c.moveTo(AG[0][0], AG[0][1]); c.lineTo(AG[j][0], AG[j][1]); c.stroke(); } }
    const kc = r(t, tCr, tCr + 0.5);
    if (kc > 0) { c.save(); c.setLineDash([10, 10]); c.strokeStyle = `rgba(212,255,63,${(0.9 * kc).toFixed(3)})`; c.lineWidth = 4; c.beginPath(); c.moveTo(1500, 293); c.lineTo(lerp(1500, 1612, eo(kc)), lerp(293, 335, eo(kc))); c.stroke(); c.restore(); halo(c, 1560, 325, 220, 0.12 * kc, '212,255,63'); }
    AT.forEach(([x, y, e], i) => bola(x, y, e, km(i))); AG.forEach(([x, y, e], i) => bola(x, y, e, kw(i)));
    marcar(lc, t, tMol + 0.3, { dy: 10 }); marcar(lw, t, tH2O + 0.2, { dy: 10 }); marcar(fo, t, tCr, { dy: 14 });
    aparece(p2, t, M.ini('agua') + 0.5, { dy: 30 }); marcar(k2, t, M.ini('agua') + 0.6, { dx: -20, dy: 0 }); marcar(eje, t, M.ini('agua') + 0.6, { dy: 10 });
    const pi = r(t, P('agua', '11.66'), P('agua', '11.66') + 0.9); ver(pin, cl(pi * 3), `translateX(${(-(px(11.66) - RX0) * (1 - eo(pi))).toFixed(1)}px)`); marcar(kp, t, P('agua', '11.66') + 0.6, { dy: 12 });
    marcar(banda, t, tEn, { dy: 0 }); marcar(kb, t, tFi, { dy: 10 });
    marcar(nt, t, P('agua', 'pureza') - 0.1, { dy: 20 });
  };
});

// ---------- 19. ¿Y LAS IMPUREZAS? ----------
pregunta('impurezas', 4, {
  tit: ['¿Y LAS', '*IMPUREZAS*?'], pag: 6, filas: [[383, 435], [490, 544], [544, 599]], tEv: P('impurezas', 'el') - 0.1,
  res: [[0, P('impurezas', 'creatinina') - 0.1], [1, P('impurezas', 'diciandiamida') - 0.1], [2, P('impurezas', 'dihidrotriazina') - 0.1]],
  veredicto: 'Las tres, dentro del límite', tVer: P1('impurezas', '5') + 0.25,
}, async (el) => {
  const p1 = nodo(el, '<div class="panel" style="left:960px;top:160px;width:860px;height:560px"></div>');
  const FI = [['creatinina', 'Creatinina', 40.56, 60, '40.56 ppm', 'límite 60 ppm'], ['diciandiamida', 'Diciandiamida', 14.68, 30, '14.68 ppm', 'límite 30 ppm'], ['dihidrotriazina', 'Dihidrotriazina', null, 5, '', 'límite 5 ppm']];
  const fs = FI.map(([w, n, v, l, tv, tl], i) => {
    const e = nodo(el, `<div class="medida" style="left:1000px;top:${210 + i * 150}px"><div class="nom">${n}</div><div class="pista" style="margin-top:58px">
      ${v === null ? '<div class="conf">Conforme</div>' : `<div class="lleno"></div><div class="val">${tv}</div>`}</div><div class="lim" style="top:6px">${tl}</div></div>`);
    return { e, v, l, t: P('impurezas', w) - 0.1, lleno: $(e, '.lleno'), val: $(e, '.val'), conf: $(e, '.conf') };
  });
  const nf = nodo(el, '<div class="nota" style="left:1000px;top:660px;width:790px">Su ficha técnica permite hasta 100 ppm de creatinina y 50 ppm de diciandiamida.</div>');
  // una parte por millón: 1 g en 1 tonelada
  const p2 = nodo(el, '<div class="panel" style="left:960px;top:750px;width:860px;height:200px"></div>');
  const c = capa2D(el);
  const tx = nodo(el, '<div class="cifra" style="left:1300px;top:790px;font-size:58px">1 ppm = <span class="lima">1 g</span><br><small style="margin:0;font-size:30px">en una tonelada (1 000 000 g)</small></div>');
  const tP = P('impurezas', 'una') - 0.1;
  M.sfx(tP, 'pesa', -16);
  const cubo = (x, y, s, k, col) => {
    if (k <= 0) return; s *= back(cl(k)); const d = s * 0.42;
    c.save(); c.globalAlpha = cl(k * 2); c.lineWidth = 2; c.strokeStyle = 'rgba(255,255,255,.55)';
    c.fillStyle = col[0]; c.beginPath(); c.rect(x, y - s, s, s); c.fill(); c.stroke();
    c.fillStyle = col[1]; c.beginPath(); c.moveTo(x, y - s); c.lineTo(x + d, y - s - d); c.lineTo(x + s + d, y - s - d); c.lineTo(x + s, y - s); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = col[2]; c.beginPath(); c.moveTo(x + s, y); c.lineTo(x + s + d, y - d); c.lineTo(x + s + d, y - s - d); c.lineTo(x + s, y - s); c.closePath(); c.fill(); c.stroke();
    c.restore();
  };
  return (t) => {
    aparece(p1, t, M.ini('impurezas') + 0.2, { dy: 30 });
    for (const f of fs) {
      marcar(f.e, t, f.t, { dx: -30, dy: 0 });
      if (f.lleno) { const k = eo(r(t, f.t + 0.4, f.t + 1.4)), pc = 100 * f.v / f.l * k; f.lleno.style.width = `${pc.toFixed(2)}%`; f.val.style.left = `${pc.toFixed(2)}%`; ver(f.val, cl(r(t, f.t + 0.4, f.t + 0.7) * 3), null); }
      if (f.conf) ver(f.conf, cl(r(t, f.t + 0.5, f.t + 0.8) * 3), `scale(${lerp(1.2, 1, back(r(t, f.t + 0.5, f.t + 0.9))).toFixed(3)})`);
    }
    marcar(nf, t, P('impurezas', 'dihidrotriazina') + 1.2, { dy: 10 });
    aparece(p2, t, tP, { dy: 30 });
    c.clearRect(0, 0, W, H);
    cubo(1010, 900, 14, r(t, tP + 0.2, tP + 0.6), ['#D4FF3F', '#EFFFB0', '#9BCB00']);
    cubo(1080, 920, 110, r(t, tP + 0.6, tP + 1.1), ['rgba(200,210,220,.22)', 'rgba(220,230,240,.32)', 'rgba(160,170,180,.18)']);
    marcar(tx, t, tP + 0.3, { dx: 20, dy: 0 });
  };
});

// ---------- 20. ¿METALES PESADOS? ----------
pregunta('metales', 5, {
  tit: ['¿METALES', '*PESADOS*?'], pag: 6, filas: [[915, 1215]], tEv: P('metales', 'plomo') - 0.3,
  res: [[0, P('metales', 'plomo') + 0.2, 532, 718]], veredicto: 'Todos bajo su límite', tVer: P1('metales', '0.5') + 0.25,
}, async (el) => {
  // la fila resaltada abarca las cinco determinaciones (total, As, Pb, Hg, Cd)
  const EL = [['plomo', 82, 'Pb', 'Plomo', '< 0.1 ppm'], ['mercurio', 80, 'Hg', 'Mercurio', '< 0.1 ppm'], ['cadmio', 48, 'Cd', 'Cadmio', '< 0.1 ppm'], ['arsénico', 33, 'As', 'Arsénico', '< 0.049 ppm']];
  const es = EL.map(([w, z, s, n, v], i) => ({ el: nodo(el, `<div class="elem" style="left:${966 + i * 216}px;top:180px"><div class="z">${z}</div><div class="s">${s}</div><div class="n">${n}</div><div class="v">${v}</div><div class="m">límite 0.1 ppm</div></div>`), t: P('metales', w) - 0.1 }));
  const tot = nodo(el, `<div class="ficha" style="left:966px;top:470px;width:850px;padding:22px 26px"><div class="ic">${ico('check', 56)}</div><div class="t" style="font-size:40px">Metales pesados en total: menos de 0.5 ppm<small>Límite: 0.5 ppm · 0.1 ppm es 0.1 mg por kilo</small></div></div>`);
  const nt = nodo(el, '<div class="nota" style="left:966px;top:640px;width:850px">«&lt;» quiere decir «menor que»: así lo explica el propio certificado. El resultado queda por debajo de ese valor.</div>');
  for (const e of es) M.sfx(e.t, 'moneda', -18); M.sfx(P('metales', 'total') - 0.1, 'pop', -14);
  return (t) => {
    for (const e of es) { marcar(e.el, t, e.t, { dy: 40 }); e.el.classList.toggle('ok', t > e.t + 0.9); }
    marcar(tot, t, P('metales', 'total') - 0.1, { dy: 24 }); marcar(nt, t, P('metales', 'total') + 0.8, { dy: 10 });
  };
});

// ---------- 21. ¿BACTERIAS U HONGOS? ----------
pregunta('micro', 6, {
  tit: ['¿BACTERIAS', 'U *HONGOS*?'], pag: 6, filas: [[1268, 1600]], tEv: P('micro', 'la') - 0.1,
  res: [[0, P('micro', '50') - 0.1, 532, 718]], veredicto: 'Negativos y bajo el límite', tVer: P1('micro', 'negativos') + 0.2,
}, async (el) => {
  const c = capa2D(el);
  const PL = [[1180, 330, 'cuenta', 'Bacterias · cuenta total'], [1610, 330, 'levaduras', 'Levaduras y mohos']];
  const ps = PL.map(([x, y, w, n]) => ({ x, y, t: P('micro', w) - 0.15,
    el: nodo(el, `<div class="abs" style="left:${x - 200}px;top:${y + 165}px;width:400px;text-align:center"><div class="rot" style="position:relative;font-size:18px">${n}</div>
      <div class="cifra l" style="position:relative;font-size:64px;margin-top:6px">&lt; 50 <small>UFC/g</small></div><div class="nota" style="position:relative;margin-top:2px">máximo 100 UFC/g</div></div>`) }));
  const NG = [['salmonela', 'Salmonella', 'en una muestra de 25 g'], ['e.', 'E. coli', 'en una muestra de 10 g'], ['estafilococo', 'S. aureus', 'estafilococo dorado · 10 g']];
  const ns = NG.map(([w, n, s], i) => ({ el: nodo(el, `<div class="neg" style="left:${966 + i * 290}px;top:745px"><b>${n}</b><span>${s}</span><em>Negativo</em></div>`), t: P('micro', w) - 0.1 }));
  const nt = nodo(el, '<div class="nota" style="left:966px;top:925px;width:850px">UFC: unidades formadoras de colonias, por gramo de creatina.</div>');
  for (const p of ps) M.sfx(p.t, 'pop', -16); for (const n of ns) M.sfx(n.t, 'sello', -14);
  const placa = (x, y, k) => {
    if (k <= 0) return; const R = 150 * lerp(0.8, 1, back(cl(k)));
    c.save(); c.globalAlpha = cl(k * 2.5);
    const g = c.createRadialGradient(x - 40, y - 50, 10, x, y, R); g.addColorStop(0, 'rgba(245,232,190,.55)'); g.addColorStop(0.8, 'rgba(210,190,140,.32)'); g.addColorStop(1, 'rgba(180,160,110,.2)');
    c.fillStyle = g; c.beginPath(); c.arc(x, y, R, 0, 6.283); c.fill();
    c.lineWidth = 5; c.strokeStyle = 'rgba(235,240,245,.7)'; c.stroke();
    c.lineWidth = 2; c.strokeStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.arc(x, y, R - 12, 0, 6.283); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.22)'; c.beginPath(); c.ellipse(x - R * 0.35, y - R * 0.45, R * 0.35, R * 0.12, -0.6, 0, 6.283); c.fill();
    c.restore();
  };
  return (t) => {
    c.clearRect(0, 0, W, H);
    for (const p of ps) { placa(p.x, p.y, r(t, p.t, p.t + 0.5)); marcar(p.el, t, p.t + 0.3, { dy: 14 }); }
    for (const n of ns) { marcar(n.el, t, n.t, { dy: 30 }); const k = r(t, n.t + 0.25, n.t + 0.55); ver($(n.el, 'em'), cl(k * 3), `scale(${lerp(1.6, 1, back(k)).toFixed(3)}) rotate(${lerp(-12, -3, eo(k)).toFixed(1)}deg)`); }
    marcar(nt, t, P('micro', 'negativos') + 0.2, { dy: 10 });
  };
});

// ---------- 22. ¿POR QUÉ NO SE DISUELVE TODA? (solubilidad, apariencia y olor) ----------
pregunta('disuelve', 7, {
  tit: ['¿Y POR QUÉ NO SE', 'DISUELVE *TODA*?'], tam: 96, pag: 5, filas: [[742, 824], [824, 910], [997, 1052]], tEv: P('disuelve', 'porque') - 0.1,
  res: [[1, P('disuelve', 'poco') - 0.1, 300, 704], [0, P('disuelve', 'blanco') - 0.1, 300, 704], [2, P('disuelve', 'sin') - 0.1, 300, 704]],
  veredicto: 'Es normal: es poco soluble', tVer: P('disuelve', 'normal') - 0.1,
}, async (el) => {
  const c = capa2D(el);
  const GX = 1300, GT = 230, GB = 900, GW0 = 300, GW1 = 240, NIV = 330;      // vaso: centro, arriba, abajo, ancho arriba y abajo, nivel del agua
  const q = azar(5), PO = Array.from({ length: 170 }, () => ({ x: (q() - 0.5) * 70, t: q() * 0.9, v: 0.6 + q() * 0.8, f: q() * 6.28, fondo: q() < 0.16, xf: (q() - 0.5) * 0.85, r: 2 + q() * 3.5 }));
  const sp = nodo(el, `<div class="ficha" style="left:${GX + 200}px;top:300px;width:330px;padding:14px 20px;white-space:normal"><div class="t" style="font-size:32px">Ligeramente soluble en agua<small>Así lo marca su especificación</small></div></div>`);
  const fo = nodo(el, `<div class="tag" style="left:${GX + 170}px;top:${GB - 70}px">Un poco en el fondo</div>`);
  const CH = [['blanco', 'Blanco'], ['cristalino', 'Cristalino'], ['sin', 'Sin olor']];
  const ch = CH.map(([w, n], i) => ({ el: nodo(el, `<div class="item" style="left:${GX + 210}px;top:${470 + i * 86}px"><i>${CHECK}</i><b>${n}</b></div>`), t: P('disuelve', w) - 0.1 }));
  const tD = P('disuelve', 'disuelve') - 0.2, tF = P('disuelve', 'fondo') - 0.2;
  M.sfx(tD, 'agua', -15); M.sfx(tD + 0.3, 'burbujas', -20, { d: 1.2 }); M.sfx(P('disuelve', 'poco') - 0.1, 'pop', -15); M.sfx(tF, 'pop', -15);
  for (const x of ch) M.sfx(x.t, 'tic', -14);
  const anchoEn = (y) => lerp(GW0, GW1, (y - GT) / (GB - GT));
  return (t) => {
    c.clearRect(0, 0, W, H);
    const a = r(t, M.ini('disuelve') + 0.2, M.ini('disuelve') + 0.7); if (a <= 0) return;
    c.save(); c.globalAlpha = cl(a * 2); c.translate(0, 40 * (1 - eo(a)));
    // agua
    const g = c.createLinearGradient(0, NIV, 0, GB); g.addColorStop(0, 'rgba(150,200,255,.22)'); g.addColorStop(1, 'rgba(90,150,230,.32)');
    c.fillStyle = g; c.beginPath(); c.moveTo(GX - anchoEn(NIV) / 2, NIV); c.lineTo(GX + anchoEn(NIV) / 2, NIV); c.lineTo(GX + GW1 / 2, GB); c.lineTo(GX - GW1 / 2, GB); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(200,230,255,.6)'; c.lineWidth = 3; c.beginPath(); c.ellipse(GX, NIV, anchoEn(NIV) / 2, 14, 0, 0, 6.283); c.stroke();
    // polvo: cae, se arremolina y casi todo se disuelve; un poco se asienta en el fondo
    for (const p of PO) {
      const u = t - tD - p.t; if (u < 0) continue;
      let x, y, al;
      if (u < 0.5) { x = GX + p.x * 0.4; y = lerp(GT - 120, NIV, (u / 0.5) ** 2); al = 0.95; }
      else {
        const w = u - 0.5, dis = p.fondo ? 0 : cl(w / (1.6 + p.v * 1.4));
        const yy = p.fondo ? Math.min(GB - 10 - p.r, NIV + w * 260 * p.v) : NIV + 40 + (GB - NIV - 120) * cl(w * 0.35 * p.v) * 0.8;
        x = GX + p.x * 0.4 * (1 - cl(w)) + (p.fondo ? p.xf * GW1 * cl(w * 0.8) : 0.7 * anchoEn(yy) / 2 * Math.sin(p.f + w * 2.4) * cl(w * 1.5));
        y = yy; al = (1 - dis) * 0.95;
      }
      if (al <= 0.02) continue;
      c.fillStyle = `rgba(250,250,250,${al.toFixed(3)})`; c.beginPath(); c.arc(x, y, p.r, 0, 6.283); c.fill();
    }
    const kf = r(t, tF - 0.6, tF + 0.6);
    if (kf > 0) { c.fillStyle = `rgba(245,245,245,${(0.55 * kf).toFixed(3)})`; c.beginPath(); c.ellipse(GX, GB - 8, GW1 / 2 - 14, 9 * kf, 0, 0, 6.283); c.fill(); }
    // vaso de vidrio
    c.strokeStyle = 'rgba(235,242,250,.8)'; c.lineWidth = 5; c.lineJoin = 'round';
    c.beginPath(); c.moveTo(GX - GW0 / 2, GT); c.lineTo(GX - GW1 / 2, GB); c.lineTo(GX + GW1 / 2, GB); c.lineTo(GX + GW0 / 2, GT); c.stroke();
    c.beginPath(); c.ellipse(GX, GT, GW0 / 2, 18, 0, 0, 6.283); c.stroke();
    c.beginPath(); c.ellipse(GX, GB, GW1 / 2, 14, 0, 0, Math.PI); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.08)'; c.beginPath(); c.moveTo(GX - GW0 / 2 + 24, GT + 30); c.lineTo(GX - GW1 / 2 + 22, GB - 40); c.lineTo(GX - GW1 / 2 + 48, GB - 40); c.lineTo(GX - GW0 / 2 + 54, GT + 30); c.closePath(); c.fill();
    c.restore();
    marcar(sp, t, P('disuelve', 'poco') - 0.1, { dx: 30, dy: 0 });
    marcar(fo, t, tF, { dx: 30, dy: 0 });
    for (const x of ch) marcar(x.el, t, x.t, { dx: 30, dy: 0 });
  };
});

// ---------- 23. ¿Y QUIÉN LO RESPALDA? (29 pruebas, métodos y lote) ----------
const PRUEBAS = [['Apariencia', 'USP'], ['Solubilidad', 'USP'], ['Claridad y color', 'USP'], ['Olor', ''], ['Identificación', 'USP'], ['Ácido sulfúrico', 'USP'],
  ['Pérdida por secado', 'USP'], ['Residuo de ignición', 'USP'], ['Hierro', 'USP'], ['Densidad aparente', ''], ['Densidad compactada', ''], ['Pureza (ensayo)', 'HPLC'],
  ['Creatinina', 'USP'], ['Sulfato', 'USP'], ['Diciandiamida', 'USP'], ['Dihidrotriazina', 'USP'], ['Impureza no especif.', 'USP'], ['No especif. totales', 'USP'],
  ['Impurezas totales', 'USP'], ['Metales (total)', 'USP'], ['Arsénico', 'USP'], ['Plomo', 'USP'], ['Mercurio', 'USP'], ['Cadmio', 'USP'],
  ['Bacterias (total)', 'USP'], ['Levaduras y mohos', 'USP'], ['E. coli', 'USP'], ['Salmonella', 'USP'], ['S. aureus', 'USP']];
pregunta('respaldo', 8, {
  tit: ['¿Y QUIÉN LO', '*RESPALDA*?'], pag: 6, filas: [[1612, 1836]], enc: false, tEv: P('respaldo', 'casi') - 0.2,
  veredicto: '29 de 29 pruebas cumplen', tVer: P('respaldo', 'cumplen') - 0.05,
}, async (el) => {
  const CW = 286, CH = 52;
  const cs = PRUEBAS.map(([n, m], i) => nodo(el, `<div class="celda" style="left:${962 + (i % 3) * CW}px;top:${150 + Math.floor(i / 3) * CH}px"><i>${CHECK.replace('width="26" height="26"', 'width="20" height="20"')}</i>${n}${m === 'HPLC' ? '<em>HPLC</em>' : ''}</div>`));
  const ku = nodo(el, `<div class="tag" style="left:962px;top:690px;font-size:27px">USP 43 · Farmacopea de EE. UU. · 25 pruebas</div>`);
  const kh = nodo(el, `<div class="tag oscuro" style="left:1600px;top:690px;font-size:27px">HPLC · pureza</div>`);
  const ks = nodo(el, '<div class="nota" style="left:962px;top:756px;width:850px">Sin método indicado en el certificado: olor y las dos densidades.</div>');
  const CAD = [['Lote CM Nutrition', '20260807'], ['Lote de origen', '202603-15'], ['Analizado el', '15 MAR 2026']];
  const ca = CAD.map(([k, v], i) => nodo(el, `<div class="dato" style="left:${962 + i * 290}px;top:812px;width:268px;height:126px;padding:16px 20px"><div class="l" style="margin:0 0 10px;font-size:17px">${k}</div><div class="v" style="font-size:50px">${v}</div></div>`));
  const fl = [0, 1].map((i) => nodo(el, `<div class="abs" style="left:${962 + 268 + i * 290 + 2}px;top:862px;width:18px;height:28px"><svg viewBox="0 0 18 28" width="18" height="28"><path d="M2 2 L15 14 L2 26" fill="none" stroke="#D4FF3F" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`));
  const tG = P('respaldo', 'casi') - 0.1, tU = P('respaldo', 'farmacopea') - 0.1, tH = P('respaldo', 'hplc') - 0.1, tS = P('respaldo', 'son') - 0.05, tC = P1('respaldo', 'cumplen');
  const tL = P('respaldo', 'lote') - 0.1, tO = P('respaldo', 'origen') - 0.05, tI = P('respaldo', 'impreso') - 0.1;
  const tOk = (i) => lerp(tS, tC - 0.1, i / (PRUEBAS.length - 1));
  M.sfx(tG, 'barrido', -20); M.sfx(tU, 'pop', -15); M.sfx(tH, 'pop', -15);
  for (let i = 0; i < PRUEBAS.length; i += 2) M.sfx(tOk(i), 'tic', -20);
  M.sfx(tL, 'pop', -15); M.sfx(tO, 'pop', -15); M.sfx(tI, 'pop', -15);
  return (t) => {
    cs.forEach((e, i) => {
      aparece(e, t, tG + i * 0.025, { dy: 14, d: 0.3 });
      const m = PRUEBAS[i][1], cn = 'celda' + ((m === 'USP' && t >= tU + 0.2) || (m === 'HPLC' && t >= tH) ? ' met' : '') + (t >= tOk(i) ? ' ok' : '');
      if (e.className !== cn) e.className = cn;
    });
    marcar(ku, t, tU, { dy: 16 }); marcar(kh, t, tH, { dy: 16 }); marcar(ks, t, tH + 0.6, { dy: 10 });
    [tL, tO, tI].forEach((x, i) => marcar(ca[i], t, x, { dy: 24 }));
    fl.forEach((e, i) => marcar(e, t, [tO, tI][i] - 0.1, { dx: -10, dy: 0 }));
  };
});

}  // fin de la versión larga

// 24. CIERRE
M.escena('cierre', M.ini('cierre'), { tr: 'destello', tema: 'lima', foco: [1400, 500], luz: 1.25, leyenda: true, marca: false }, async (el) => {
  const c = capa2D(el), t0 = M.ini('cierre');
  const logo = nodo(el, `<img src="${MARCA}logo-cm-nutrition.svg" class="abs" style="left:110px;top:150px;width:430px">`);
  const tit = M.titular(el, 'cierre', ['CREATINA', '*MONOHIDRATADA*'], { x: 110, y: 290, tam: 104, ancho: 1000, sonido: false });
  const F3 = [['uno', 'Un solo ingrediente', 'ingrediente'], ['escudo', 'Un proceso cuidado', 'cuidado'], ['qr', 'La información de cada lote', 'lote']];
  const fs = F3.map(([k, n, w], i) => ({ el: nodo(el, `<div class="ficha" style="left:110px;top:${520 + i * 104}px;padding:12px 24px"><div class="ic">${ico(k, 50)}</div><div class="t" style="font-size:36px">${n}</div></div>`), t: P('cierre', w) - 0.15 }));
  const fin = M.titular(el, 'cierre', ['PARA QUIENES *ENTRENAN*.'], { x: 110, y: 860, tam: 70, ancho: 1000, sonido: false, desde: P('cierre', 'para') });
  M.sfx(t0 + 0.05, 'impacto', -10); for (const f of fs) M.sfx(f.t, 'pop', -15); M.sfx(P('cierre', 'entrenan'), 'golpe', -10); M.sfx(P('cierre', 'entrenan') + 0.6, 'ding', -14);
  return (t) => {
    M.frasco(c, t, { x: 1400, y: 500, alto: 800, fase: 2.4, reflejo: { k: 0.3 } });
    aparece(logo, t, t0 + 0.1, { dy: 20 });
    tit(t);
    for (const f of fs) aparece(f.el, t, f.t, { dx: -30, dy: 0 });
    fin(t);
  };
});

M.arrancar();
