// Creatina CM Nutrition · presentación del producto (16:9, para juntas).
//
// Orden: apertura · producto · proceso de envasado en 7 pasos (recepción, lavado, sanitizado, llenado y pesado,
// medidor, sellado por inducción, etiquetas) · qué trae el QR (ficha, etiqueta en grande, trazabilidad, certificado
// de análisis) · cierre. Cada elemento entra cuando la voz lo dice (tiempos en datos.js, de pausas.py).
// Material real del cliente: cuadros/llenado y cuadros/sellado (sus videos, sin audio; preparar.sh), fotos de
// ../apoyo y las páginas del PDF que abre el QR (img/pag-N.jpg, con el contacto tapado).
// Sin precio, sin condiciones de venta, sin correo ni teléfono y sin aviso de COFEPRIS (pedido del cliente).
import { Motor, W, H, MARCA, capa2D, cl, r, lerp, eo, eio, ei, back, azar, ver, nodo, $, $$ } from './motor16.js';
import { icono } from '../../serie-creatina/comun/iconos.js';

const M = new Motor({ cola: 1.4 });
const P = (e, w, n) => M.P(e, w, n);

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
const LLENADO = new Clip('llenado', 1625), SELLADO = new Clip('sellado', 364);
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
  uno: '<circle cx="50" cy="50" r="40"/><path d="M42,34 L54,26 V74 M42,74 H66" stroke-width="7"/>',
};
const ico = (k, tam = 80, color = '#D4FF3F', grosor = 6) => ICO[k]
  ? `<svg viewBox="0 0 100 100" width="${tam}" height="${tam}" style="color:${color}" fill="none" stroke="currentColor" stroke-width="${grosor}" stroke-linecap="round" stroke-linejoin="round">${ICO[k]}</svg>`
  : icono(k, { tam, color, grosor, brillo: false });

// ---------- 3D: frasco abierto y sus piezas por separado (lavado y sanitizado) ----------
// ap: cuánto ha entrado cada pieza [frasco, tapa, sello, medidor] (0 a 1)
function despiece(F, X, t, { x = 1130, y = 560, alto = 500, ap = [1, 1, 1, 1], rx = 0.2 } = {}) {
  M.colocar(F.frasco, { x, y, alto });
  F.frasco.rotation.set(rx, 0, 0);
  X.abrir(); X.polvo.visible = false;
  const e = ap.map((v) => Math.max(1e-3, back(cl(v))));
  X.abierto.visible = ap[0] > 0; X.abierto.scale.setScalar(e[0]); X.abierto.rotation.y = -0.6 * t;
  F.tapa.visible = ap[1] > 0; F.tapa.scale.setScalar(e[1]); F.tapa.position.set(10.6, 9.5 - e[1] * 10.77, 0); F.tapa.rotation.set(0, 0.8 * t, 0);
  X.sello.visible = ap[2] > 0; X.sello.scale.setScalar(e[2]); X.sello.position.set(10.6, 5.0, 0); X.sello.rotation.set(0.55, 0.4 * t, 0.1 * Math.sin(t * 0.9));
  X.scoop.visible = ap[3] > 0; X.scoop.scale.setScalar(e[3]); X.scoop.position.set(8.2, -0.7, 0); X.scoop.rotation.set(0.12, 0.45 * Math.sin(t * 0.8), 0.04);
}
// posición en pantalla de un punto del frasco (cm, con el origen en su base) cuando está en (x, y) con alto px
const aPantalla = (lx, ly, { x = 1130, y = 560, alto = 500 } = {}) => [x + lx * alto / 11.5, y - (ly - 5.75) * alto / 11.5];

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
const qR = azar(77), ROCIO = Array.from({ length: 240 }, () => ({ a: -0.35 + qR() * 0.7, v: 420 + qR() * 700, t0: qR() * 9, r: 1 + qR() * 3.2, s: qR() }));
function rocio(c, t, t0, t1, ox = 1900, oy = 180) {
  c.save(); c.globalCompositeOperation = 'lighter';
  for (const p of ROCIO) {
    const u = ((t - t0 - p.t0 * 0.15) % 1.6 + 1.6) % 1.6; if (t < t0 + p.t0 * 0.15 || t > t1) continue;
    const d = p.v * u * (1 - 0.25 * u), ang = Math.PI + 0.42 + p.a;
    const x = ox + Math.cos(ang) * d, y = oy - Math.sin(ang) * d + 120 * u * u, a = (1 - u / 1.6) * 0.55 * cl((t1 - t) * 2);
    c.fillStyle = p.s < 0.25 ? `rgba(212,255,63,${a})` : `rgba(230,245,255,${a * 0.8})`;
    c.beginPath(); c.arc(x, y, p.r, 0, 6.283); c.fill();
  }
  const g = c.createRadialGradient(ox - 380, oy + 160, 0, ox - 380, oy + 160, 520), k = 0.08 * cl((t - t0) * 2) * cl((t1 - t) * 2);
  g.addColorStop(0, `rgba(220,240,255,${k})`); g.addColorStop(1, 'rgba(220,240,255,0)');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.restore();
}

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
      M.pinta3D(c, (F, X) => despiece(F, X, t, { ap: its.map((s) => r(t, s.t, s.t + 0.55)) }), { limpiar: false });
      burbujas(c, t, P('lavado', 'lavamos') - 0.3, tE + 0.2);
      atenuar(c, 1 - sale);
    } else c.clearRect(0, 0, W, H);
    const x = r(t, tE, tE + 0.55);
    ver(m.el, cl(x * 2.5), `translateX(${(140 * (1 - eo(x))).toFixed(1)}px)`);
    if (x > 0) cubrir(m.ctx, foto, m.w, m.h, { fy: 0.55, zoom: lerp(1.0, 1.12, r(t, tE, tE + 4)) });
    aparece(tg, t, P('lavado', 'acero') - 0.2, { dy: 20 });
  };
});

// 5. SANITIZADO
M.escena('sanitizado', M.ini('sanitizado'), { tr: 'latigo', tema: 'lima', foco: [1350, 480] }, async (el) => {
  const c = capa2D(el), t0 = M.ini('sanitizado');
  const enc = encabezado(el, { n: '03', kicker: 'Ya secos, se desinfectan', tit: 'Citrus<br>21 Total', t0: t0 + 0.1 });
  const tB = P('sanitizado', 'lo', 1) - 0.25;                    // «Lo preparamos…»: cambia el bloque de la izquierda
  const txt = nodo(el, '<div class="texto" style="left:110px;top:500px;width:690px">Desinfectante de <b>origen natural</b>, a base de <b>extracto de semillas cítricas</b>.</div>');
  const usa = nodo(el, '<div class="kicker" style="left:110px;top:668px">Se usa en</div>');
  const tags = [['alimentos', 'Alimentos'], ['envases', 'Envases'], ['superficies', 'Superficies']].map(([w, n], i) =>
    ({ el: nodo(el, `<div class="tag oscuro" style="left:${110 + [0, 222, 418][i]}px;top:712px">${n}</div>`), t: P('sanitizado', w) - 0.1 }));
  const d1 = dato(el, { x: 110, y: 500, w: 330, h: 170, v: '10 <small>mL</small>', l: 'por litro de agua', tv: 96 });
  const d2 = dato(el, { x: 465, y: 500, w: 330, h: 170, v: '5 <small>min</small>', l: 'de contacto', tv: 96 });
  const todo = nodo(el, `<div class="ficha acento" style="left:110px;top:706px"><div class="ic">${ico('check', 64)}</div><div class="t">También todo el equipo<small>que se usa para envasar</small></div></div>`);
  const t10 = P('sanitizado', '10') - 0.1, t5 = P('sanitizado', '5') - 0.1, tT = P('sanitizado', 'todo') - 0.15, tTd = P('sanitizado', 'desinfectante') - 0.2;
  const foto = await cargarImg('../apoyo/foto-equipo-induccion.jpg');
  const m = marco(el, { x: 1000, y: 150, w: 640, h: 800, rotulo: 'Equipo' });
  const tM = P('sanitizado', 'con', 2) - 0.2;
  M.sfx(P('sanitizado', 'desinfectamos') - 0.1, 'agua', -15, { d: 1.4 }); M.sfx(P('sanitizado', 'citrus') - 0.05, 'golpe', -14);
  for (const g of tags) M.sfx(g.t, 'pop', -16);
  M.sfx(t10, 'pop', -14); M.sfx(t5, 'pop', -14); M.sfx(tM, 'whoosh', -14); M.sfx(tT, 'check', -12);
  return (t) => {
    enc(t);
    const s = r(t, tB, tB + 0.4);
    aparece(txt, t, tTd, { sale: tB }); aparece(usa, t, tags[0].t - 0.2, { sale: tB });
    for (const g of tags) aparece(g.el, t, g.t, { dy: 16, sale: tB });
    aparece(d1, t, t10, { dy: 30 }); aparece(d2, t, t5, { dy: 30 });
    aparece(todo, t, tT, { dx: -30, dy: 0 });
    const sm = r(t, tM, tM + 0.5);
    if (sm < 1) {
      c.clearRect(0, 0, W, H); halo(c, 1330, 560, 620, 0.08, '220,255,170');
      M.pinta3D(c, (F, X) => despiece(F, X, t + 6, { ap: [0, 1, 2, 3].map((i) => r(t, t0 + 0.1 + i * 0.12, t0 + 0.6 + i * 0.12)) }), { limpiar: false });
      rocio(c, t, P('sanitizado', 'desinfectamos') - 0.2, tB + 1.5);
      atenuar(c, 1 - sm);
    } else c.clearRect(0, 0, W, H);
    ver(m.el, cl(sm * 2.5), `translateX(${(140 * (1 - eo(sm))).toFixed(1)}px)`);
    if (sm > 0) cubrir(m.ctx, foto, m.w, m.h, { fx: 0.6, fy: 0.42, zoom: lerp(1.05, 1.15, r(t, tM, tM + 3.5)) });
    void s;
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
  const caeA = tM, caeB = tM + 0.55;
  M.sfx(caeA, 'caida', -12, { d: 0.6 }); M.sfx(caeB, 'pop', -10, { f: 620 });
  M.chispas(caeB, 1235, 250, { n: 30, color: '255,255,255', v: 420, vida: 0.7 });
  return (t) => {
    enc(t);
    c.clearRect(0, 0, W, H); halo(c, 1260, 360, 520, 0.1);
    M.pinta3D(c, (F, X) => {
      M.colocar(F.frasco, { x: 1260, y: 430, alto: 500 });
      F.frasco.rotation.set(0.78, 0.25 * t, 0);
      X.abrir();
      const u = r(t, caeA, caeB), y = u < 1 ? lerp(26, 8.85, ei(u)) : 8.85 + 0.35 * Math.exp(-(t - caeB) * 9) * Math.sin((t - caeB) * 30);
      X.scoop.visible = t > caeA - 0.05; X.scoop.position.set(-2.4, y, 0);
      X.scoop.rotation.set(lerp(0.9, 0, eo(u)), -0.25 * t, lerp(-0.6, 0, eo(u)));
    }, { limpiar: false });
  };
});

// 8. SELLADO POR INDUCCIÓN
M.escena('sellado', M.ini('sellado'), { tr: 'latigo', tema: 'ambar', foco: [1400, 480] }, async (el) => {
  const c = capa2D(el), t0 = M.ini('sellado');
  const enc = encabezado(el, { n: '06', kicker: 'Sello de aluminio', tit: 'Sellado por<br>inducción', t0: t0 + 0.1, tt: 74, ancho: 560 });
  const tS = P('sellado', 'sello') - 0.1, tT = P('sellado', 'tapa', 1) - 0.1, tI = P('sellado', 'sellamos') + 0.1;
  const tSel = P('sellado', 'selladora') - 0.1, tCal = P('sellado', 'calienta') - 0.1, tPega = P('sellado', 'pega'), tFin = P('sellado', 'asi') - 0.2;
  const m = marco(el, { x: 760, y: 140, w: 450, h: 800, rotulo: 'Proceso real' });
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
      F.frasco.rotation.set(lerp(0.55, 0.36, b), 0.5 * t, 0);
      X.abrir(); F.tapa.visible = true;
      X.scoop.visible = true; X.scoop.position.set(-2.4, 8.85, 0);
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
    if (xm > 0) cubrir(m.ctx, await SELLADO.cuadro(cl(t - tI, 0, 12)), m.w, m.h, { fy: 0.78, zoom: 1.08 });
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

// 10–14. QUÉ TRAE EL QR: una sola escena con el teléfono (ficha, etiqueta en grande, trazabilidad y certificado)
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
    [M.ini('lote') + 0.25, 4, 0, 0.4], [M.ini('coa') + 0.25, 5, 0, 0], [P('coa', 'metales') - 0.4, 6, 0.15, 0.15]];
  const SCROLL = [[P('coa', 'pureza') - 0.6, 5, 1], [P('coa', 'salmonela') - 0.6, 6, 1]];       // desplazamientos extra
  // resaltados sobre la página del teléfono (px de la página de 868 × 1972)
  const RS = [[P('ficha', 'contenido') - 0.2, 1, 30, 720, 838, 1225], [P('grande', 'etiqueta') - 0.1, 2, 30, 690, 838, 1560], [P('grande', 'modo') - 0.1, 3, 30, 262, 838, 838],
    [P('lote', 'lote') - 0.1, 4, 30, 360, 838, 968], [P('coa', 'certificado') - 0.1, 5, 30, 262, 838, 618], [P('coa', 'pureza') - 0.1, 5, 30, 1605, 838, 1690],
    [P('coa', 'metales') - 0.1, 6, 30, 860, 838, 1200], [P('coa', 'salmonela') - 0.1, 6, 30, 1222, 838, 1590], [P('coa', 'metodos') - 0.1, 6, 700, 280, 866, 1600]];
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
  const L1 = lupa(1, 20, 712, 828, 520), L2 = lupa(2, 36, 690, 796, 870), L3 = lupa(3, 36, 262, 796, 576), L4 = lupa(4, 36, 360, 796, 610), L5 = lupa(5, 36, 262, 796, 356);
  const C1 = [['contenido', 50, 735, 420, 885], ['porciones', 450, 735, 840, 885], ['pureza', 450, 905, 840, 1062], ['polvo', 44, 1128, 790, 1222]].map(([w, ...b]) => ({ el: cajaLupa(L1, ...b), t: P('ficha', w) - 0.1 }));
  const LUPAS = [[L1, P('ficha', 'ficha') - 0.2, M.ini('grande')], [L2, P('grande', 'etiqueta') - 0.2, P('grande', 'modo') - 0.45], [L3, P('grande', 'modo') - 0.2, M.ini('lote')],
    [L4, P('lote', 'trazabilidad') - 0.1, M.ini('coa')], [L5, P('coa', 'certificado') - 0.15, Infinity]];
  // cadena de trazabilidad y tarjetas del certificado
  const CAD = [['lote', 1, 'Lote CM Nutrition', '20260807'], ['origen', 1, 'Lote de origen', '202603-15'], ['fecha', 1, 'Análisis', '15 MAR 2026']];
  const cad = CAD.map(([w, n, k, v], i) => ({ el: nodo(el, `<div class="eslabon" style="left:${LUX}px;top:${640 + i * 112}px;width:${LUW}px"><span>${k}</span><b>${v}</b>${i < 2 ? '<em></em>' : ''}</div>`), t: P('lote', w, w === 'lote' ? 2 : n) - 0.1 }));
  cad[0].t = P('lote', 'lote', 1) - 0.1;
  const TAR = [['99.6', 'Pureza · 99.60 %', 'Ensayo por HPLC (mínimo 99.5 %)'], ['metales', 'Metales pesados', 'Por debajo del límite'], ['salmonela', 'Microbiología', '<i>Salmonella</i>, <i>E. coli</i> y <i>S. aureus</i>: negativo'], ['metodos', 'Métodos USP 43', 'Farmacopea de los Estados Unidos']];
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

// 15. CIERRE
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
