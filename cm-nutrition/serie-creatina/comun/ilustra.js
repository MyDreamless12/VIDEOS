// Ilustraciones vectoriales de la serie «Creatina CM Nutrition»: estilo «laboratorio neón» (líneas verde lima con
// brillo sobre negro, rellenos de vidrio oscuro y detalles plata). Todo es SVG generado aquí; cada función devuelve
// { el, ... } con métodos para animar desde la escena (se llaman cuadro por cuadro con el tiempo de la escena).
import { nodo, cl, lerp, eo, eio, azar, r } from './motor.js';

let cuenta = 0;
const uid = (p) => `${p}${++cuenta}`;

// Curva suave (Catmull-Rom → Bézier) por una lista de puntos [[x, y], ...].
export function suave(P, cerrado = true, k = 1) {
  const n = P.length, g = (i) => P[cerrado ? (i + n) % n : Math.max(0, Math.min(n - 1, i))];
  let d = `M${P[0][0].toFixed(1)},${P[0][1].toFixed(1)}`;
  for (let i = 0; i < (cerrado ? n : n - 1); i++) {
    const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2);
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6 * k, p1[1] + (p2[1] - p0[1]) / 6 * k];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6 * k, p2[1] - (p3[1] - p1[1]) / 6 * k];
    d += `C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d + (cerrado ? 'Z' : '');
}
// media figura (de arriba abajo, por la derecha) → figura completa simétrica respecto a x = cx
export function espejo(mitad, cx) {
  const der = mitad.map(([dx, y]) => [cx + dx, y]), izq = mitad.slice(1, -1).reverse().map(([dx, y]) => [cx - dx, y]);
  return [...der, ...izq];
}

// Definiciones compartidas (filtros de brillo y degradados). Se insertan una vez en el documento.
export function defs() {
  if (document.getElementById('defsSerie')) return;
  nodo(document.body, `<svg id="defsSerie" width="0" height="0" style="position:absolute"><defs>
    <filter id="neon" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur in="SourceGraphic" stdDeviation="4" result="a"/>
      <feGaussianBlur in="SourceGraphic" stdDeviation="13" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="a"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <filter id="neonFuerte" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur in="SourceGraphic" stdDeviation="6" result="a"/>
      <feGaussianBlur in="SourceGraphic" stdDeviation="22" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="a"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <filter id="difuso" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="12"/></filter>
    <filter id="difuso30" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="30"/></filter>
    <filter id="sombra" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="18" stdDeviation="18" flood-color="#000" flood-opacity=".6"/></filter>
    <linearGradient id="gLima" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2FFB8"/><stop offset=".45" stop-color="#D4FF3F"/><stop offset="1" stop-color="#86B000"/></linearGradient>
    <linearGradient id="gLimaH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9BC90A"/><stop offset=".5" stop-color="#E6FF8A"/><stop offset="1" stop-color="#9BC90A"/></linearGradient>
    <linearGradient id="gVidrio" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22262C" stop-opacity=".95"/><stop offset="1" stop-color="#0A0B0D" stop-opacity=".97"/></linearGradient>
    <linearGradient id="gPlata" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F6F8FA"/><stop offset=".32" stop-color="#A9B0B9"/><stop offset=".5" stop-color="#EEF1F4"/><stop offset=".75" stop-color="#8C939C"/><stop offset="1" stop-color="#D7DCE1"/></linearGradient>
    <linearGradient id="gPlataV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2F4F6"/><stop offset=".5" stop-color="#9BA2AB"/><stop offset="1" stop-color="#5E646C"/></linearGradient>
    <linearGradient id="gRojo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF8A80"/><stop offset=".5" stop-color="#FF3B30"/><stop offset="1" stop-color="#A3140C"/></linearGradient>
    <linearGradient id="gAgua" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#DDF3FF" stop-opacity=".9"/><stop offset="1" stop-color="#6FB8FF" stop-opacity=".75"/></linearGradient>
    <radialGradient id="rLima"><stop offset="0" stop-color="#D4FF3F" stop-opacity=".65"/><stop offset=".55" stop-color="#D4FF3F" stop-opacity=".16"/><stop offset="1" stop-color="#D4FF3F" stop-opacity="0"/></radialGradient>
    <radialGradient id="rRojo"><stop offset="0" stop-color="#FF3B30" stop-opacity=".6"/><stop offset="1" stop-color="#FF3B30" stop-opacity="0"/></radialGradient>
    <radialGradient id="rBlanco"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
  </defs></svg>`);
}

// <svg> posicionado por su centro (x, y) con un ancho en píxeles; vb = [ancho, alto] del viewBox.
export function lienzo(padre, { x = 540, y = 900, ancho = 600, vb = [600, 600], css = '' } = {}) {
  defs();
  const alto = ancho * vb[1] / vb[0];
  return nodo(padre, `<svg class="abs" viewBox="0 0 ${vb[0]} ${vb[1]}" width="${ancho}" height="${alto}" style="left:${x - ancho / 2}px;top:${y - alto / 2}px;${css}"></svg>`);
}
export function g(padre, html, attrs = '') {
  const e = document.createElementNS('http://www.w3.org/2000/svg', 'g'); if (attrs) e.innerHTML = ''; padre.appendChild(e);
  if (attrs) for (const m of attrs.matchAll(/([\w-]+)="([^"]*)"/g)) e.setAttribute(m[1], m[2]);
  e.innerHTML = html; return e;
}
const SVGNS = 'http://www.w3.org/2000/svg';
export function el(padre, tag, at = {}) { const e = document.createElementNS(SVGNS, tag); for (const k in at) e.setAttribute(k, at[k]); padre.appendChild(e); return e; }

// Puntos que viajan por una ruta <path> (enjambre). u0..u1: tramo de la ruta; k: avance 0..1.
export function enjambre(padre, ruta, { n = 18, r0 = 5, color = '#D4FF3F', semilla = 3, dispersion = 10, cola = 0.35 } = {}) {
  const q = azar(semilla), L = ruta.getTotalLength();
  const ps = Array.from({ length: n }, () => ({ d: q() * cola, ox: (q() - 0.5) * dispersion, oy: (q() - 0.5) * dispersion, r: r0 * (0.6 + 0.8 * q()), e: el(padre, 'circle', { r: 0, fill: color, filter: 'url(#neon)' }) }));
  return (k, a = 1) => {
    for (const p of ps) {
      const u = k * (1 + cola) - p.d;
      if (u <= 0 || u >= 1 || a <= 0) { p.e.setAttribute('r', 0); continue; }
      const pt = ruta.getPointAtLength(L * u);
      p.e.setAttribute('cx', (pt.x + p.ox).toFixed(1)); p.e.setAttribute('cy', (pt.y + p.oy).toFixed(1));
      p.e.setAttribute('r', (p.r * Math.sin(Math.PI * u) ** 0.3).toFixed(2)); p.e.setAttribute('opacity', a.toFixed(2));
    }
  };
}

// =============================================================================================================
// CUERPO HUMANO (holograma de frente). viewBox 600 × 1300; centro en x = 300.
// =============================================================================================================
const MITAD_CUERPO = [[0, 38], [36, 45], [57, 76], [62, 116], [55, 152], [38, 180], [29, 198], [33, 222], [80, 236], [128, 248], [160, 270], [178, 310],
  [186, 370], [191, 440], [196, 500], [205, 580], [210, 660], [213, 740], [224, 788], [222, 838], [205, 862], [186, 852], [178, 800], [170, 742],
  [160, 640], [150, 562], [140, 470], [128, 392], [116, 342], [112, 420], [104, 500], [100, 560], [112, 630], [124, 700], [126, 780], [118, 880],
  [104, 980], [110, 1060], [101, 1140], [80, 1210], [88, 1248], [102, 1270], [62, 1282], [30, 1278], [34, 1230], [44, 1140], [40, 1060], [38, 990],
  [30, 880], [18, 790], [0, 742]];
const MUSCULOS = {   // lado derecho de la imagen; se reflejan
  pecho: [[308, 262], [398, 256], [432, 298], [420, 358], [362, 384], [310, 370]],
  hombro: [[432, 262], [468, 284], [483, 344], [464, 384], [442, 332], [428, 292]],
  biceps: [[446, 392], [477, 402], [492, 470], [484, 522], [462, 518], [449, 462]],
  antebrazo: [[470, 562], [499, 582], [508, 680], [494, 738], [479, 734], [468, 650]],
  oblicuo: [[352, 408], [392, 420], [400, 520], [372, 560], [352, 540]],
  cuadriceps: [[318, 758], [400, 720], [421, 820], [405, 960], [362, 984], [336, 900]],
  pantorrilla: [[346, 1040], [395, 1030], [409, 1100], [392, 1170], [362, 1162], [349, 1100]],
};
export function cuerpo(padre, { x = 540, y = 900, alto = 1100, css = '' } = {}) {
  const ancho = alto * 600 / 1300, s = lienzo(padre, { x, y, ancho, vb: [600, 1300], css });
  const id = uid('cu'), d = suave(espejo(MITAD_CUERPO, 300));
  const refl = (P) => P.map(([a, b]) => [600 - a, b]);
  const musc = Object.entries(MUSCULOS).map(([k, P]) => `<path class="m-${k}" d="${suave(P)} ${suave(refl(P))}" fill="url(#gLima)" opacity="0"/>`).join('');
  const abdomen = [400, 452, 504].map((yy) => `<rect x="306" y="${yy}" width="40" height="44" rx="12"/><rect x="254" y="${yy}" width="40" height="44" rx="12"/>`).join('');
  let contornos = '';
  for (let yy = 70; yy < 1290; yy += 46) contornos += `<path d="M60,${yy} Q300,${yy + 18} 540,${yy}" />`;
  let scan = '';
  for (let yy = 30; yy < 1300; yy += 11) scan += `<rect x="0" y="${yy}" width="600" height="2.2"/>`;
  // intestino: serpentina
  const intes = []; for (let i = 0; i < 6; i++) { const yy = 600 + i * 18; intes.push(i % 2 ? [356, yy] : [246, yy], i % 2 ? [246, yy] : [356, yy]); }
  s.innerHTML = `<defs><clipPath id="${id}c"><path d="${d}"/></clipPath>
      <linearGradient id="${id}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D4FF3F" stop-opacity=".16"/><stop offset=".5" stop-color="#D4FF3F" stop-opacity=".05"/><stop offset="1" stop-color="#D4FF3F" stop-opacity=".12"/></linearGradient>
      <linearGradient id="${id}h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D4FF3F" stop-opacity="0"/><stop offset=".5" stop-color="#EFFFB0" stop-opacity=".55"/><stop offset="1" stop-color="#D4FF3F" stop-opacity="0"/></linearGradient></defs>
    <ellipse cx="300" cy="1286" rx="190" ry="22" fill="url(#rLima)" opacity=".7"/>
    <path d="${d}" fill="url(#${id}f)"/>
    <g clip-path="url(#${id}c)">
      <g fill="rgba(212,255,63,.06)">${scan}</g>
      <g fill="none" stroke="rgba(212,255,63,.16)" stroke-width="1.5">${contornos}</g>
      <path d="M300,40 V1290" stroke="rgba(212,255,63,.18)" stroke-width="1.5" stroke-dasharray="6 10"/>
      <g class="musculos">${musc}<g class="m-abdomen" fill="url(#gLima)" opacity="0">${abdomen}</g></g>
      <rect class="haz" x="0" y="-120" width="600" height="120" fill="url(#${id}h)" opacity="0"/>
    </g>
    <g class="venas" fill="none" stroke="#FF5A4E" stroke-width="3.5" stroke-linecap="round" opacity="0">
      <path class="v-cabeza" d="M318,384 C312,300 304,240 300,175"/>
      <path class="v-brazoD" d="M318,384 C360,320 430,292 462,350 C482,400 492,520 500,640 C504,700 508,760 512,800"/>
      <path class="v-brazoI" d="M318,384 C250,320 170,292 138,350 C118,400 108,520 100,640 C96,700 92,760 88,800"/>
      <path class="v-piernaD" d="M318,384 C306,500 312,640 352,760 C380,860 384,980 376,1100 C372,1160 370,1200 368,1230"/>
      <path class="v-piernaI" d="M318,384 C294,500 288,640 248,760 C220,860 216,980 224,1100 C228,1160 230,1200 232,1230"/>
    </g>
    <g class="organos" fill="none" stroke-linejoin="round">
      <g class="o-cerebro" opacity="0"><ellipse cx="300" cy="104" rx="44" ry="34" fill="rgba(212,255,63,.25)" stroke="#D4FF3F" stroke-width="3"/>
        <path d="M268,96 q12,-14 24,0 t24,0 t20,4 M272,116 q14,-10 28,2 t26,-2" stroke="#D4FF3F" stroke-width="2.5"/></g>
      <g class="o-corazon" opacity="0"><path d="M318,404 C296,388 292,366 306,358 C314,354 320,360 322,366 C326,358 336,354 342,362 C350,374 340,392 318,404Z" fill="url(#gRojo)" stroke="#FF8A80" stroke-width="2"/></g>
      <g class="o-higado" opacity="0"><path d="M226,452 C266,430 330,438 334,468 C324,502 270,520 236,512 C220,494 218,466 226,452Z" fill="rgba(212,255,63,.22)" stroke="#D4FF3F" stroke-width="3"/></g>
      <g class="o-estomago" opacity="0"><path d="M318,470 C362,452 398,480 390,522 C382,562 340,580 312,560 C300,550 300,534 312,530 C332,540 352,528 350,508 C348,490 330,486 318,488Z" fill="rgba(212,255,63,.25)" stroke="#D4FF3F" stroke-width="3"/></g>
      <g class="o-pancreas" opacity="0"><path d="M268,548 C290,536 330,532 360,526 C366,534 362,542 354,544 C326,550 296,556 272,558 C262,556 262,550 268,548Z" fill="rgba(212,255,63,.25)" stroke="#D4FF3F" stroke-width="2.5"/></g>
      <g class="o-rinones" opacity="0" fill="rgba(212,255,63,.22)" stroke="#D4FF3F" stroke-width="3">
        <path d="M262,532 C278,530 284,548 278,560 C274,568 276,576 280,584 C284,598 274,612 260,610 C244,606 240,584 242,570 C244,550 248,534 262,532Z"/>
        <path d="M338,532 C322,530 316,548 322,560 C326,568 324,576 320,584 C316,598 326,612 340,610 C356,606 360,584 358,570 C356,550 352,534 338,532Z"/></g>
      <g class="o-intestino" opacity="0"><path d="${suave(intes, false, 0.9)}" stroke="#D4FF3F" stroke-width="9" opacity=".45"/><path d="${suave(intes, false, 0.9)}" stroke="#D4FF3F" stroke-width="3"/></g>
    </g>
    <path class="contorno" d="${d}" fill="none" stroke="#D4FF3F" stroke-width="4" filter="url(#neon)"/>
    <path d="${d}" fill="none" stroke="#F4FFD0" stroke-width="1.4" opacity=".8"/>
    <g class="rutas" fill="none" stroke="none">
      <path class="r-boca" d="M300,170 C300,240 303,320 306,390 C309,440 318,468 340,486"/>
      <path class="r-intestino" d="M352,540 C340,575 300,586 270,604 C300,630 330,650 300,700"/>
      <path class="r-sangre" d="M300,700 C290,640 300,520 312,450 C316,420 318,400 318,388"/>
      <path class="r-brazo" d="M318,388 C360,320 430,292 462,350 C478,390 474,430 468,470"/>
      <path class="r-pierna" d="M318,388 C306,500 312,640 352,760 C368,800 370,840 368,880"/>
      <path class="r-cerebro" d="M318,388 C312,300 304,240 300,110"/>
    </g>
    <g class="particulas"></g>`;
  const q = (c) => s.querySelector(c);
  return {
    el: s, svg: s,
    musculo(nombre, a) { const e = q('.m-' + nombre); if (e) e.setAttribute('opacity', (a * 0.85).toFixed(3)); },
    musculos(a) { for (const k of [...Object.keys(MUSCULOS), 'abdomen']) this.musculo(k, a); },
    organo(nombre, a) { const e = q('.o-' + nombre); if (e) e.setAttribute('opacity', a.toFixed(3)); },
    venas(a) { q('.venas').setAttribute('opacity', a.toFixed(3)); },
    haz(k) { const h = q('.haz'); h.setAttribute('y', (-120 + 1440 * k).toFixed(0)); h.setAttribute('opacity', (Math.sin(Math.PI * cl(k)) * 0.9).toFixed(2)); },
    ruta(nombre) { return q('.r-' + nombre); },
    capaParticulas: q('.particulas'),
    contorno: q('.contorno'),
  };
}

// =============================================================================================================
// CEREBRO (de lado, la frente a la izquierda). viewBox 600 × 480. Circunvoluciones generadas y recortadas al contorno.
// =============================================================================================================
const CEREBRO = [[80, 238], [70, 178], [96, 116], [150, 66], [230, 34], [322, 24], [412, 38], [482, 76], [532, 134], [554, 200], [544, 262], [508, 302],
  [452, 320], [392, 324], [342, 344], [282, 354], [222, 346], [170, 320], [118, 288]];
export function cerebro(padre, { x = 540, y = 760, ancho = 640, semilla = 5, css = '' } = {}) {
  const s = lienzo(padre, { x, y, ancho, vb: [600, 480], css }), id = uid('ce'), d = suave(CEREBRO);
  const q = azar(semilla); let surcos = '';
  for (let i = 0; i < 46; i++) {
    let px = 90 + q() * 460, py = 40 + q() * 300, a = q() * 6.28; const P = [[px, py]];
    for (let k = 0; k < 9 + q() * 6; k++) { a += (q() - 0.5) * 2.2; px += Math.cos(a) * 24; py += Math.sin(a) * 24; P.push([px, py]); }
    surcos += `<path d="${suave(P, false)}"/>`;
  }
  let foliolos = '';
  for (let i = 0; i < 7; i++) foliolos += `<path d="M${392 + i * 3},${338 + i * 11} Q455,${330 + i * 11 - 8} ${518 - i * 4},${342 + i * 10}"/>`;
  s.innerHTML = `<defs><clipPath id="${id}c"><path d="${d}"/></clipPath>
      <radialGradient id="${id}e" cx=".45" cy=".42" r=".6"><stop offset="0" stop-color="#EFFF9A" stop-opacity=".9"/><stop offset=".5" stop-color="#D4FF3F" stop-opacity=".35"/><stop offset="1" stop-color="#D4FF3F" stop-opacity=".06"/></radialGradient></defs>
    <ellipse class="aura" cx="310" cy="210" rx="300" ry="230" fill="url(#rLima)" opacity=".25"/>
    <path d="M372,330 C372,380 380,420 392,470 L428,470 C420,420 414,380 414,334Z" fill="url(#gVidrio)" stroke="#D4FF3F" stroke-width="3" opacity=".9"/>
    <path d="M384,340 C432,316 512,318 528,352 C540,384 500,404 452,400 C414,398 386,378 384,340Z" fill="url(#gVidrio)" stroke="#D4FF3F" stroke-width="3.5"/>
    <g fill="none" stroke="rgba(212,255,63,.55)" stroke-width="2.4">${foliolos}</g>
    <path d="${d}" fill="#0C0E0A"/>
    <path class="energia" d="${d}" fill="url(#${id}e)" opacity=".25"/>
    <g clip-path="url(#${id}c)" fill="none" stroke-linecap="round">
      <g stroke="rgba(0,0,0,.55)" stroke-width="7">${surcos}</g>
      <g class="surcos" stroke="#D4FF3F" stroke-width="2.6" opacity=".75">${surcos}</g>
      <path d="M186,296 C236,262 300,246 384,232" stroke="#D4FF3F" stroke-width="5"/>
      <path d="M332,28 C318,90 322,160 300,240" stroke="#D4FF3F" stroke-width="4.5"/>
    </g>
    <path class="contorno" d="${d}" fill="none" stroke="#D4FF3F" stroke-width="5" filter="url(#neon)"/>
    <path d="${d}" fill="none" stroke="#F6FFD8" stroke-width="1.6" opacity=".85"/>
    <g class="chispas"></g>`;
  const surcosEl = [...s.querySelectorAll('.surcos path')], ch = s.querySelector('.chispas');
  const C = Array.from({ length: 16 }, (_, i) => ({ p: surcosEl[(i * 7) % surcosEl.length], f: i * 0.37, e: el(ch, 'circle', { r: 0, fill: '#F6FFD0', filter: 'url(#neon)' }) }));
  return {
    el: s,
    energia(k) { s.querySelector('.energia').setAttribute('opacity', (0.15 + 0.85 * k).toFixed(3)); s.querySelector('.aura').setAttribute('opacity', (0.15 + 0.6 * k).toFixed(3)); },
    chispas(t, k) {
      for (const c of C) {
        const u = ((t * 0.7 + c.f) % 1), L = c.p.getTotalLength(), pt = c.p.getPointAtLength(L * u);
        c.e.setAttribute('cx', pt.x.toFixed(1)); c.e.setAttribute('cy', pt.y.toFixed(1)); c.e.setAttribute('r', (k * 5 * Math.sin(Math.PI * u)).toFixed(2));
      }
    },
  };
}

// =============================================================================================================
// MÚSCULO: vientre muscular con fibras y tendones plata; se llena de energía (creatina) y de agua.
// viewBox 820 × 440.
// =============================================================================================================
export function musculo(padre, { x = 540, y = 820, ancho = 860, css = '' } = {}) {
  const s = lienzo(padre, { x, y, ancho, vb: [820, 440], css }), id = uid('mu');
  // perfil asimétrico: el vientre sube más que lo que baja, con el punto más ancho un poco a la izquierda
  const arriba = (u) => 168 * Math.pow(Math.sin(Math.PI * Math.pow(u, 0.88)), 0.8) + 9;
  const abajo = (u) => 112 * Math.pow(Math.sin(Math.PI * Math.pow(u, 1.12)), 0.95) + 9;
  const Y = (u, f) => 220 - arriba(u) + (arriba(u) + abajo(u)) * f;      // f = 0 borde de arriba, 1 borde de abajo
  const top = Array.from({ length: 41 }, (_, i) => [70 + i / 40 * 680, Y(i / 40, 0)]);
  const bot = Array.from({ length: 41 }, (_, i) => [70 + i / 40 * 680, Y(i / 40, 1)]).reverse();
  const d = suave([...top, ...bot], true, 0.6);
  let fibras = '';
  for (let j = 1; j < 26; j++) fibras += `<path d="${suave(Array.from({ length: 21 }, (_, i) => [70 + i / 20 * 680, Y(i / 20, j / 26)]), false)}"/>`;
  let estrias = '';
  for (let i = 0; i < 64; i++) { const u = 0.06 + i / 64 * 0.88, xx = 70 + u * 680; estrias += `<path d="M${xx.toFixed(1)},${Y(u, 0.03).toFixed(1)} Q${(xx + 7).toFixed(1)},${Y(u, 0.5).toFixed(1)} ${xx.toFixed(1)},${Y(u, 0.97).toFixed(1)}"/>`; }
  s.innerHTML = `<defs><clipPath id="${id}c"><path d="${d}"/></clipPath>
      <linearGradient id="${id}r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A3F46"/><stop offset=".5" stop-color="#16181C"/><stop offset="1" stop-color="#2A2E34"/></linearGradient>
      <linearGradient id="${id}e" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#A8D400" stop-opacity=".95"/><stop offset=".8" stop-color="#D4FF3F" stop-opacity=".75"/><stop offset="1" stop-color="#F2FFB8" stop-opacity=".95"/></linearGradient></defs>
    <path d="M10,214 C40,212 60,212 84,214 L84,226 C60,228 40,228 10,226Z" fill="url(#gPlataV)"/>
    <path d="M736,214 C760,212 780,212 810,214 L810,226 C780,228 760,228 736,226Z" fill="url(#gPlataV)"/>
    <g class="cuerpo">
      <path d="${d}" fill="url(#${id}r)"/>
      <g clip-path="url(#${id}c)">
        <rect class="nivel" x="0" y="440" width="820" height="440" fill="url(#${id}e)" opacity=".9"/>
        <path class="ola" d="" fill="#F2FFB8" opacity=".9"/>
        <g fill="none" stroke="rgba(255,255,255,.28)" stroke-width="2.2">${fibras}</g>
        <g fill="none" stroke="rgba(0,0,0,.35)" stroke-width="1.6">${estrias}</g>
        <g class="gotas"></g>
        <rect class="brillo" x="-200" y="0" width="160" height="440" fill="url(#rBlanco)" opacity="0"/>
      </g>
      <path class="contorno" d="${d}" fill="none" stroke="#D4FF3F" stroke-width="4.5" filter="url(#neon)"/>
      <path d="${d}" fill="none" stroke="#F6FFD8" stroke-width="1.5" opacity=".8"/>
    </g>`;
  const nivel = s.querySelector('.nivel'), ola = s.querySelector('.ola'), cuerpoG = s.querySelector('.cuerpo'), gotasG = s.querySelector('.gotas');
  const q = azar(77), G = Array.from({ length: 26 }, () => ({ x: 120 + q() * 580, y: 120 + q() * 200, f: q(), e: el(gotasG, 'path', { d: 'M0,-14 C6,-4 10,2 10,6 A10,10 0 0 1 -10,6 C-10,2 -6,-4 0,-14Z', fill: 'url(#gAgua)', opacity: 0 }) }));
  return {
    el: s,
    // k: nivel de llenado 0..1 (energía verde lima que sube con una ola)
    llenar(k, t = 0) {
      const yy = 400 - 340 * k; nivel.setAttribute('y', yy.toFixed(1));
      const P = Array.from({ length: 30 }, (_, i) => [i / 29 * 820, yy + 7 * Math.sin(i * 0.7 + t * 4)]);
      ola.setAttribute('d', suave(P, false) + `L820,${yy + 6}L0,${yy + 6}Z`); ola.setAttribute('opacity', k > 0.01 && k < 0.99 ? 0.85 : 0);
    },
    // agua: las gotas entran y el músculo se infla un poco (k 0..1)
    agua(k, t = 0) {
      cuerpoG.setAttribute('transform', `translate(410 220) scale(1 ${(1 + 0.07 * eo(k)).toFixed(4)}) translate(-410 -220)`);
      for (const gg of G) {
        const u = cl(k * 1.6 - gg.f * 0.6);
        gg.e.setAttribute('opacity', (Math.sin(Math.PI * u) * 0.95).toFixed(2));
        gg.e.setAttribute('transform', `translate(${gg.x} ${gg.y - 120 * (1 - u)}) scale(${(0.6 + 0.6 * u).toFixed(2)})`);
      }
    },
    destello(k) { const b = s.querySelector('.brillo'); b.setAttribute('x', (-200 + 1100 * k).toFixed(0)); b.setAttribute('opacity', (Math.sin(Math.PI * cl(k)) * 0.8).toFixed(2)); },
  };
}

// Corte de fibra muscular visto en lupa: círculo con fascículos llenos de fibras (para «dentro del músculo»).
export function corteFibra(padre, { x = 540, y = 800, ancho = 520, semilla = 2, css = '' } = {}) {
  const s = lienzo(padre, { x, y, ancho, vb: [520, 520], css }), id = uid('cf'), q = azar(semilla);
  const C = [];
  for (let i = 0; i < 600 && C.length < 38; i++) {
    const rr = 26 + q() * 34, a = q() * 6.28, d = q() * (205 - rr), cx = 260 + Math.cos(a) * d, cy = 260 + Math.sin(a) * d;
    if (C.every((c) => Math.hypot(c.x - cx, c.y - cy) > c.r + rr + 5)) C.push({ x: cx, y: cy, r: rr });
  }
  let fas = '', fib = '';
  C.forEach((c, i) => {
    fas += `<circle class="fa" data-i="${i}" cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="${c.r.toFixed(1)}"/>`;
    for (let k = 0; k < c.r * c.r / 70; k++) { const a = q() * 6.28, d = Math.sqrt(q()) * (c.r - 6); fib += `<circle cx="${(c.x + Math.cos(a) * d).toFixed(1)}" cy="${(c.y + Math.sin(a) * d).toFixed(1)}" r="${(2.5 + q() * 2.5).toFixed(1)}"/>`; }
  });
  s.innerHTML = `<defs><clipPath id="${id}c"><circle cx="260" cy="260" r="222"/></clipPath></defs>
    <circle cx="260" cy="260" r="250" fill="url(#rLima)" opacity=".35"/>
    <circle cx="260" cy="260" r="224" fill="#121417"/>
    <g clip-path="url(#${id}c)">
      <g class="fas" fill="#1E2227" stroke="rgba(212,255,63,.55)" stroke-width="2.5">${fas}</g>
      <g class="fib" fill="rgba(255,255,255,.18)">${fib}</g>
    </g>
    <circle cx="260" cy="260" r="224" fill="none" stroke="url(#gPlata)" stroke-width="14"/>
    <circle cx="260" cy="260" r="232" fill="none" stroke="#D4FF3F" stroke-width="3" filter="url(#neon)"/>`;
  const fasEl = [...s.querySelectorAll('.fa')];
  return { el: s, energia(k) { fasEl.forEach((f, i) => { const u = cl(k * 1.5 - i / fasEl.length * 0.5); f.setAttribute('fill', `rgba(212,255,63,${(0.08 + 0.5 * u).toFixed(3)})`); }); } };
}

// =============================================================================================================
// BATERÍA vertical (viewBox 300 × 560). nivel(k), color 'lima' | 'rojo' | 'ambar'.
// =============================================================================================================
export function bateria(padre, { x = 540, y = 820, alto = 560, segmentos = 10, css = '' } = {}) {
  const s = lienzo(padre, { x, y, ancho: alto * 300 / 560, vb: [300, 560], css }), id = uid('ba');
  let segs = '';
  const h = (452 - (segmentos - 1) * 8) / segmentos;
  for (let i = 0; i < segmentos; i++) segs += `<rect class="sg" x="46" y="${(526 - (i + 1) * h - i * 8).toFixed(1)}" width="208" height="${h.toFixed(1)}" rx="8"/>`;
  s.innerHTML = `<defs><linearGradient id="${id}b" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1A1D21"/><stop offset=".5" stop-color="#2A2F36"/><stop offset="1" stop-color="#121418"/></linearGradient></defs>
    <ellipse class="aura" cx="150" cy="300" rx="190" ry="300" fill="url(#rLima)" opacity=".4"/>
    <rect x="108" y="12" width="84" height="44" rx="10" fill="url(#gPlata)"/>
    <rect x="20" y="46" width="260" height="504" rx="40" fill="url(#${id}b)" stroke="url(#gPlata)" stroke-width="9"/>
    <g class="segs" fill="#202328">${segs}</g>
    <rect x="34" y="60" width="26" height="470" rx="13" fill="#fff" opacity=".08"/>
    <path class="rayo" d="M170,180 L112,312 L150,312 L128,420 L196,268 L156,268 L178,180Z" fill="#0B0B0B" opacity=".85"/>
    <rect x="20" y="46" width="260" height="504" rx="40" fill="none" class="borde" stroke="#D4FF3F" stroke-width="3" filter="url(#neon)" opacity=".8"/>`;
  const sg = [...s.querySelectorAll('.sg')], col = { lima: ['#D4FF3F', 'url(#rLima)'], rojo: ['#FF3B30', 'url(#rRojo)'], ambar: ['#FFB020', 'url(#rLima)'] };
  return {
    el: s,
    nivel(k, color = 'lima', t = 0) {
      const [c] = col[color], n = sg.length;
      sg.forEach((e, i) => {
        const u = cl(k * n - i);
        e.setAttribute('fill', u > 0 ? c : '#202328'); e.setAttribute('opacity', u > 0 ? (0.35 + 0.65 * u).toFixed(2) : 1);
        e.setAttribute('filter', u >= 1 && i === Math.min(n - 1, Math.floor(k * n - 0.001)) ? 'url(#neon)' : '');
      });
      s.querySelector('.borde').setAttribute('stroke', c);
      s.querySelector('.aura').setAttribute('fill', col[color][1]);
      s.querySelector('.aura').setAttribute('opacity', (0.15 + 0.45 * k * (0.85 + 0.15 * Math.sin(t * 6))).toFixed(2));
    },
  };
}

// =============================================================================================================
// RIÑONES con aorta, vena cava, uréteres y vejiga (viewBox 640 × 560). filtrar(t, k): partículas que fluyen.
// =============================================================================================================
export function rinones(padre, { x = 540, y = 820, ancho = 680, css = '' } = {}) {
  const s = lienzo(padre, { x, y, ancho, vb: [640, 560], css }), id = uid('ri');
  const frijol = [[-10, -160], [55, -150], [92, -110], [100, -50], [74, -22], [64, 0], [74, 22], [100, 50], [92, 110], [55, 150], [-10, 160], [-70, 130], [-104, 60], [-110, 0], [-104, -60], [-70, -130]];
  const ri = (cx, cy, sx) => {
    const P = frijol.map(([a, b]) => [cx + a * sx, cy + b]), Pi = frijol.map(([a, b]) => [cx + a * sx * 0.78 - 8 * sx, cy + b * 0.8]);
    let pir = '';
    for (let i = 0; i < 7; i++) {
      const a = (-1.1 + i * 0.37), ex = cx - Math.cos(a) * 82 * sx, ey = cy + Math.sin(a) * 118, bx = cx + 20 * sx, by = cy;
      const nx = -Math.sin(a) * 20, ny = -Math.cos(a) * 20 * 0.4;
      pir += `<path d="M${(ex + nx).toFixed(1)},${(ey + ny).toFixed(1)} L${(ex - nx).toFixed(1)},${(ey - ny).toFixed(1)} L${lerp(ex, bx, 0.62).toFixed(1)},${lerp(ey, by, 0.62).toFixed(1)}Z"/>`;
    }
    const pelvis = `M${cx + 64 * sx},${cy} C${cx + 30 * sx},${cy - 6} ${cx + 10 * sx},${cy - 40} ${cx - 10 * sx},${cy - 70} M${cx + 64 * sx},${cy} C${cx + 30 * sx},${cy + 6} ${cx + 10 * sx},${cy + 40} ${cx - 10 * sx},${cy + 70} M${cx + 64 * sx},${cy} L${cx - 20 * sx},${cy}`;
    return `<path d="${suave(P)}" fill="url(#${id}k)"/>
      <path d="${suave(Pi)}" fill="rgba(0,0,0,.28)" stroke="rgba(255,255,255,.18)" stroke-width="2"/>
      <g fill="rgba(212,255,63,.28)" stroke="rgba(212,255,63,.6)" stroke-width="2">${pir}</g>
      <path d="${pelvis}" fill="none" stroke="#F2FFB8" stroke-width="7" stroke-linecap="round" opacity=".75"/>
      <path class="contorno" d="${suave(P)}" fill="none" stroke="#D4FF3F" stroke-width="4.5" filter="url(#neon)"/>
      <path d="${suave(P)}" fill="none" stroke="#F6FFD8" stroke-width="1.5" opacity=".8"/>`;
  };
  s.innerHTML = `<defs><radialGradient id="${id}k" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#3B4120"/><stop offset=".6" stop-color="#1B1F10"/><stop offset="1" stop-color="#0D0F08"/></radialGradient></defs>
    <ellipse class="aura" cx="320" cy="240" rx="330" ry="240" fill="url(#rLima)" opacity=".3"/>
    <path d="M300,0 V520" stroke="#FF5A4E" stroke-width="22" stroke-linecap="round" opacity=".85"/>
    <path d="M342,0 V520" stroke="#5E8CFF" stroke-width="24" stroke-linecap="round" opacity=".7"/>
    <path class="arteriaI" d="M300,214 C260,210 236,214 214,224" stroke="#FF5A4E" stroke-width="12" fill="none" stroke-linecap="round"/>
    <path class="arteriaD" d="M300,214 C350,206 400,212 426,224" stroke="#FF5A4E" stroke-width="12" fill="none" stroke-linecap="round"/>
    <path d="M342,240 C300,236 250,240 214,248 M342,240 C380,236 404,240 426,248" stroke="#5E8CFF" stroke-width="12" fill="none" stroke-linecap="round" opacity=".8"/>
    <path class="ureterI" d="M196,250 C200,330 236,420 290,486" stroke="#F2FFB8" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/>
    <path class="ureterD" d="M444,250 C440,330 404,420 350,486" stroke="#F2FFB8" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/>
    <ellipse cx="320" cy="508" rx="62" ry="40" fill="#14170C" stroke="#D4FF3F" stroke-width="3.5"/>
    ${ri(150, 238, 1)}${ri(490, 238, -1)}
    <g class="flujo"></g>`;
  const f = s.querySelector('.flujo'), q = azar(4);
  const rutas = ['.arteriaI', '.arteriaD', '.ureterI', '.ureterD'].map((c) => s.querySelector(c));
  const P = Array.from({ length: 28 }, (_, i) => ({ ru: rutas[i % 4], f: q(), e: el(f, 'circle', { r: 0, fill: i % 4 < 2 ? '#FFD2CC' : '#EFFF9A', filter: 'url(#neon)' }) }));
  return {
    el: s,
    filtrar(t, k = 1) {
      for (const p of P) {
        const u = (t * 0.55 + p.f) % 1, L = p.ru.getTotalLength(), pt = p.ru.getPointAtLength(L * u);
        p.e.setAttribute('cx', pt.x.toFixed(1)); p.e.setAttribute('cy', pt.y.toFixed(1)); p.e.setAttribute('r', (k * 5.5 * Math.sin(Math.PI * u) ** 0.5).toFixed(2));
      }
    },
    aura(k, rojo = false) { const a = s.querySelector('.aura'); a.setAttribute('opacity', k.toFixed(2)); a.setAttribute('fill', rojo ? 'url(#rRojo)' : 'url(#rLima)'); },
  };
}

// =============================================================================================================
// ATLETA de neón (de frente) haciendo press militar con barra. viewBox 600 × 1200. pose(k): 0 = barra abajo, 1 = arriba.
// =============================================================================================================
export function atleta(padre, { x = 540, y = 880, alto = 1000, css = '' } = {}) {
  const s = lienzo(padre, { x, y, ancho: alto * 600 / 1200, vb: [600, 1200], css }), id = uid('at');
  const capsula = (cls) => `<g class="${cls}"><path class="o" fill="none" stroke="#D4FF3F" stroke-width="50" stroke-linecap="round" filter="url(#neon)"/>
      <path class="i" fill="none" stroke="url(#${id}v)" stroke-width="40" stroke-linecap="round"/><path class="h" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="6" stroke-linecap="round"/></g>`;
  s.innerHTML = `<defs><linearGradient id="${id}v" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2B3036"/><stop offset=".5" stop-color="#16191D"/><stop offset="1" stop-color="#0C0D10"/></linearGradient></defs>
    <ellipse cx="300" cy="1150" rx="240" ry="34" fill="url(#rLima)" opacity=".6"/>
    ${capsula('mI1')}${capsula('mI2')}${capsula('mD1')}${capsula('mD2')}
    <path class="torso" d="M196,262 C250,246 350,246 404,262 C420,330 398,430 376,520 L360,606 L240,606 L224,520 C202,430 180,330 196,262Z" fill="url(#${id}v)" stroke="#D4FF3F" stroke-width="5" filter="url(#neon)"/>
    <path d="M300,290 V560 M240,330 C270,360 330,360 360,330 M262,420 H338 M266,470 H334 M268,520 H332" fill="none" stroke="rgba(212,255,63,.45)" stroke-width="3"/>
    ${capsula('pI1')}${capsula('pI2')}${capsula('pD1')}${capsula('pD2')}
    <path d="M196,1074 h64 v24 h-80Z M340,1074 h64 l16,24 h-80Z" fill="#16191D" stroke="#D4FF3F" stroke-width="4"/>
    <rect x="278" y="188" width="44" height="60" rx="16" fill="#16191D" stroke="#D4FF3F" stroke-width="4"/>
    <circle cx="300" cy="150" r="56" fill="url(#${id}v)" stroke="#D4FF3F" stroke-width="5" filter="url(#neon)"/>
    <g class="barra">
      <rect class="bar" x="40" y="-7" width="520" height="14" rx="7" fill="url(#gPlata)"/>
      <rect x="10" y="-62" width="34" height="124" rx="8" fill="#16191D" stroke="#D4FF3F" stroke-width="4"/><rect x="-18" y="-48" width="30" height="96" rx="8" fill="#16191D" stroke="#D4FF3F" stroke-width="4"/>
      <rect x="556" y="-62" width="34" height="124" rx="8" fill="#16191D" stroke="#D4FF3F" stroke-width="4"/><rect x="588" y="-48" width="30" height="96" rx="8" fill="#16191D" stroke="#D4FF3F" stroke-width="4"/>
    </g>
    <g class="manos" fill="#16191D" stroke="#D4FF3F" stroke-width="4"><circle class="mi" r="22"/><circle class="md" r="22"/></g>`;
  const L = (cls, a, b) => { for (const k of ['o', 'i', 'h']) s.querySelector(`.${cls} .${k}`).setAttribute('d', `M${a[0].toFixed(1)},${a[1].toFixed(1)} L${b[0].toFixed(1)},${b[1].toFixed(1)}`); };
  // piernas fijas
  L('pI1', [252, 600], [244, 830]); L('pI2', [244, 830], [232, 1066]); L('pD1', [348, 600], [356, 830]); L('pD2', [356, 830], [368, 1066]);
  const U = 142, F = 150;
  const ik = (h, w, lado) => {   // codo con dos huesos; el codo se abre hacia afuera
    const dx = w[0] - h[0], dy = w[1] - h[1], d = Math.min(U + F - 0.5, Math.hypot(dx, dy)), a = Math.atan2(dy, dx);
    const b = Math.acos(cl((U * U + d * d - F * F) / (2 * U * d), -1, 1)), ang = a + lado * b;
    return [h[0] + U * Math.cos(ang), h[1] + U * Math.sin(ang)];
  };
  return {
    el: s,
    pose(k) {
      const yb = lerp(236, 8, eio(cl(k))), wi = [152, yb], wd = [448, yb], hi = [204, 272], hd = [396, 272];
      const ei = ik(hi, wi, -1), ed = ik(hd, wd, 1);
      L('mI1', hi, ei); L('mI2', ei, wi); L('mD1', hd, ed); L('mD2', ed, wd);
      s.querySelector('.barra').setAttribute('transform', `translate(0 ${yb.toFixed(1)})`);
      s.querySelector('.mi').setAttribute('cx', 152); s.querySelector('.mi').setAttribute('cy', yb.toFixed(1));
      s.querySelector('.md').setAttribute('cx', 448); s.querySelector('.md').setAttribute('cy', yb.toFixed(1));
    },
  };
}

// =============================================================================================================
// CARRO deportivo de lado (viewBox 900 × 380): armar(k) junta las piezas; nitro(t, k) enciende la flama.
// =============================================================================================================
export function carro(padre, { x = 540, y = 820, ancho = 900, css = '' } = {}) {
  const s = lienzo(padre, { x, y, ancho, vb: [900, 380], css }), id = uid('ca');
  const rueda = (cx) => {
    let rayos = ''; for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283; rayos += `<path d="M${cx + Math.cos(a) * 14},${282 + Math.sin(a) * 14} L${cx + Math.cos(a + 0.18) * 40},${282 + Math.sin(a + 0.18) * 40}"/>`; }
    return `<g class="rueda" data-cx="${cx}"><circle cx="${cx}" cy="282" r="64" fill="#0C0D0F" stroke="#3A3F46" stroke-width="10"/>
      <circle cx="${cx}" cy="282" r="44" fill="url(#gPlata)"/><circle cx="${cx}" cy="282" r="44" fill="none" stroke="#D4FF3F" stroke-width="3" filter="url(#neon)"/>
      <g stroke="#2A2E34" stroke-width="7" stroke-linecap="round">${rayos}</g><circle cx="${cx}" cy="282" r="11" fill="#D4FF3F"/></g>`;
  };
  s.innerHTML = `<defs><linearGradient id="${id}p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A3F46"/><stop offset=".45" stop-color="#1B1E22"/><stop offset="1" stop-color="#0B0C0E"/></linearGradient>
      <linearGradient id="${id}n" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="#F2FFB8"/><stop offset=".6" stop-color="#D4FF3F" stop-opacity=".8"/><stop offset="1" stop-color="#D4FF3F" stop-opacity="0"/></linearGradient></defs>
    <ellipse cx="460" cy="350" rx="420" ry="22" fill="#000" opacity=".55"/>
    <g class="nitro" opacity="0"><path class="fl1" d="M870,258 C820,236 700,244 600,258 C700,272 820,280 870,258Z" fill="url(#${id}n)" filter="url(#neon)" transform="translate(1736 0) scale(-1 1)"/>
      <path class="fl2" d="M870,258 C840,248 780,250 730,258 C780,266 840,268 870,258Z" fill="#fff" opacity=".9" transform="translate(1736 0) scale(-1 1)"/>
      <g class="lineas" stroke="#D4FF3F" stroke-width="3" stroke-linecap="round" opacity=".7"><path d="M-80,150 H-10"/><path d="M-140,200 H-30"/><path d="M-60,110 H0"/><path d="M-120,330 H-20"/></g></g>
    <g class="pz" data-dx="-60" data-dy="-160" data-r="-12"><path d="M40,262 L40,238 C44,216 70,206 130,200 L300,180 C340,152 390,124 450,118 L580,116 C630,118 668,142 700,172 L822,186 C852,190 866,204 868,228 L868,262 L792,262 C786,226 760,206 726,206 C692,206 664,226 658,262 L282,262 C276,226 250,206 216,206 C182,206 154,226 148,262Z" fill="url(#${id}p)" stroke="#D4FF3F" stroke-width="4.5" filter="url(#neon)"/>
      <path d="M60,240 C200,226 520,224 850,232" stroke="rgba(255,255,255,.25)" stroke-width="3" fill="none"/></g>
    <g class="pz" data-dx="40" data-dy="-200" data-r="10"><path d="M330,180 C365,154 400,134 450,130 L548,128 L560,178Z M572,128 L590,128 C620,132 648,150 670,174 L582,178Z" fill="rgba(170,210,255,.18)" stroke="#E6ECF2" stroke-width="3"/>
      <path d="M350,176 L420,138" stroke="#fff" stroke-width="4" opacity=".4"/></g>
    <g class="pz" data-dx="120" data-dy="-120" data-r="20"><path d="M700,172 L770,150 L830,150 L838,168 L822,186Z" fill="#16191D" stroke="#D4FF3F" stroke-width="4"/></g>
    <g class="pz" data-dx="-40" data-dy="120" data-r="0"><path d="M420,186 V258 M560,184 V258" stroke="rgba(212,255,63,.5)" stroke-width="3"/><path d="M450,214 h40" stroke="#D4FF3F" stroke-width="5" stroke-linecap="round"/></g>
    <g class="pz" data-dx="-80" data-dy="0" data-r="0"><path d="M46,226 C60,214 92,210 118,212 L112,226Z" fill="#F2FFB8" filter="url(#neon)"/></g>
    <g class="pz" data-dx="80" data-dy="0" data-r="0"><path d="M862,204 L846,206 L846,222 L866,222Z" fill="#FF3B30" filter="url(#neon)"/><rect x="858" y="240" width="22" height="12" rx="5" fill="url(#gPlata)"/></g>
    <g class="pz" data-dx="-120" data-dy="160" data-r="-180">${rueda(216)}</g>
    <g class="pz" data-dx="140" data-dy="160" data-r="180">${rueda(726)}</g>`;
  const pz = [...s.querySelectorAll('.pz')];
  return {
    el: s,
    armar(k) {
      pz.forEach((p, i) => {
        const u = eo(cl(k * 1.6 - i / pz.length * 0.6)), dx = +p.dataset.dx * 3, dy = +p.dataset.dy * 2, rr = +p.dataset.r;
        p.setAttribute('transform', `translate(${(dx * (1 - u)).toFixed(1)} ${(dy * (1 - u)).toFixed(1)}) rotate(${(rr * (1 - u)).toFixed(1)} 450 220)`);
        p.setAttribute('opacity', cl(u * 3).toFixed(2));
      });
    },
    faltan(k) { [6, 7, 1].forEach((i) => pz[i].setAttribute('opacity', (1 - k * 0.92).toFixed(2))); },
    nitro(t, k) {
      const n = s.querySelector('.nitro'); n.setAttribute('opacity', k.toFixed(2));
      const f = 1 + 0.18 * Math.sin(t * 47) + 0.1 * Math.sin(t * 31);
      for (const c of ['.fl1', '.fl2']) s.querySelector(c).setAttribute('transform', `translate(1736 0) scale(-1 1) translate(870 258) scale(${(k * f).toFixed(3)} ${(0.8 + 0.25 * Math.sin(t * 53)).toFixed(3)}) translate(-870 -258)`);
      s.querySelector('.lineas').setAttribute('transform', `translate(${(-((t * 900) % 200)).toFixed(0)} 0)`);
    },
    ruedas(t, v = 1) { for (const r0 of s.querySelectorAll('.rueda')) r0.setAttribute('transform', `rotate(${(t * 720 * v) % 360} ${r0.dataset.cx} 282)`); },
  };
}

// =============================================================================================================
// CABEZA de perfil con pelo (viewBox 520 × 620), para granos y caída de pelo.
// =============================================================================================================
export function cabeza(padre, { x = 540, y = 820, ancho = 520, css = '' } = {}) {
  const s = lienzo(padre, { x, y, ancho, vb: [520, 620], css }), id = uid('ca');
  const perfil = [[160, 610], [150, 520], [118, 440], [102, 330], [118, 220], [170, 130], [250, 82], [340, 80], [412, 118], [444, 190], [452, 250],
    [470, 290], [500, 332], [482, 352], [470, 362], [474, 384], [466, 396], [472, 416], [456, 448], [420, 470], [380, 480], [366, 520], [368, 610]];
  const pelo = [[128, 250], [120, 190], [150, 120], [220, 70], [320, 56], [400, 84], [446, 140], [452, 186], [420, 168], [380, 150], [300, 150], [230, 168], [182, 220], [160, 300], [132, 360]];
  const q = azar(21); let mechones = '';
  for (let i = 0; i < 26; i++) { const u = i / 26, a = lerp(3.4, 6.0, u), cx = 290 + Math.cos(a) * 170, cy = 230 + Math.sin(a) * 150; mechones += `<path d="M${cx.toFixed(0)},${cy.toFixed(0)} q${(-20 + q() * 40).toFixed(0)},${(30 + q() * 30).toFixed(0)} ${(-10 + q() * 20).toFixed(0)},${(60 + q() * 40).toFixed(0)}"/>`; }
  s.innerHTML = `<defs><linearGradient id="${id}p" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2A2F36"/><stop offset="1" stop-color="#0E1013"/></linearGradient></defs>
    <ellipse class="aura" cx="290" cy="320" rx="280" ry="300" fill="url(#rLima)" opacity=".25"/>
    <path d="${suave(perfil, false)}" fill="url(#${id}p)"/>
    <path d="M250,330 C230,300 236,270 262,268 C292,268 300,300 288,330 C282,350 262,356 250,330Z" fill="none" stroke="rgba(212,255,63,.6)" stroke-width="4"/>
    <path d="M456,270 C440,262 428,264 418,270" stroke="rgba(212,255,63,.5)" stroke-width="4" fill="none" stroke-linecap="round"/>
    <g class="pelo"><path d="${suave(pelo)}" fill="#1C2026" stroke="#C9CFD7" stroke-width="3"/>
      <g fill="none" stroke="rgba(201,207,215,.55)" stroke-width="2.5" stroke-linecap="round">${mechones}</g></g>
    <path class="contorno" d="${suave(perfil, false)}" fill="none" stroke="#D4FF3F" stroke-width="5" filter="url(#neon)"/>
    <path d="${suave(perfil, false)}" fill="none" stroke="#F6FFD8" stroke-width="1.6" opacity=".8"/>
    <g class="granos" fill="#FF3B30" filter="url(#neon)"></g>
    <g class="caen" stroke="#C9CFD7" stroke-width="3" fill="none" stroke-linecap="round"></g>`;
  const gr = s.querySelector('.granos'), ca = s.querySelector('.caen');
  const GR = [[400, 200], [380, 236], [420, 240], [360, 300], [392, 330], [340, 420], [410, 410]].map(([a, b], i) => ({ e: el(gr, 'circle', { cx: a, cy: b, r: 0 }), i }));
  const CA = Array.from({ length: 9 }, (_, i) => ({ x: 170 + q() * 230, y: 90 + q() * 120, f: q(), e: el(ca, 'path', { d: `M0,0 q${-12 + q() * 24},18 ${-6 + q() * 12},40`, opacity: 0 }) }));
  return {
    el: s,
    granos(k) { GR.forEach((g0) => { const u = cl(k * 1.5 - g0.i / GR.length * 0.5); g0.e.setAttribute('r', (u * 9).toFixed(1)); }); },
    caer(k) { for (const c of CA) { const u = cl(k * 1.4 - c.f * 0.4); c.e.setAttribute('opacity', (u > 0 ? 1 - u : 0).toFixed(2)); c.e.setAttribute('transform', `translate(${c.x - 30 * u} ${c.y + 520 * u * u}) rotate(${u * 120})`); } },
    aura(k, rojo) { const a = s.querySelector('.aura'); a.setAttribute('opacity', k.toFixed(2)); a.setAttribute('fill', rojo ? 'url(#rRojo)' : 'url(#rLima)'); },
  };
}

// =============================================================================================================
// BARRERA del cerebro: pared de hexágonos de luz; las partículas llegan desde la izquierda, casi todas rebotan y
// solo unas cuantas pasan (se vuelven ámbar al cruzar). upd(t, k): k = visibilidad; t0 = cuándo empiezan a llegar.
// =============================================================================================================
export function barrera(padre, { x = 540, y = 720, ancho = 1080, alto = 640, xPared = 0.6, pasan = 6, t0 = 0 } = {}) {
  const s = lienzo(padre, { x, y, ancho, vb: [ancho, alto] }), xp = ancho * xPared;
  let hex = '';
  const filas = Math.floor(alto / 50);
  for (let j = 0; j < filas; j++) for (let i = 0; i < 2; i++) { const cx = xp + i * 34 + (j % 2) * 17, cy = 30 + j * 50; hex += `<path d="M${cx},${cy - 22} l19,11 v22 l-19,11 l-19,-11 v-22Z"/>`; }
  s.innerHTML = `<rect class="pared" x="${xp - 22}" y="0" width="84" height="${alto}" fill="url(#rLima)" opacity="0"/><g class="hex" fill="rgba(212,255,63,.08)" stroke="#D4FF3F" stroke-width="2.5" opacity="0" filter="url(#neon)">${hex}</g><g class="pp"></g>`;
  const q = azar(31), pp = s.querySelector('.pp');
  const PS = Array.from({ length: 34 }, (_, i) => ({ f: q(), y: 40 + q() * (alto - 80), pasa: i % pasan === 0, e: el(pp, 'circle', { r: 0, fill: '#D4FF3F', filter: 'url(#neon)' }) }));
  const xa = xp - 260, xb = xp + 150;
  return {
    el: s,
    upd(t, k) {
      s.querySelector('.hex').setAttribute('opacity', (k * (0.75 + 0.25 * Math.sin(t * 9))).toFixed(2));
      s.querySelector('.pared').setAttribute('opacity', (k * 0.5).toFixed(2));
      for (const p of PS) {
        if (k <= 0) { p.e.setAttribute('r', 0); continue; }
        const u = ((t - t0) * 0.8 + p.f) % 1;
        let xx, a = 1;
        if (p.pasa) xx = lerp(xa, xb, u);
        else { xx = u < 0.6 ? lerp(xa, xp - 30, u / 0.6) : lerp(xp - 30, xa + 90, (u - 0.6) / 0.4); a = u < 0.6 ? 1 : 1 - (u - 0.6) / 0.4; }
        p.e.setAttribute('cx', xx.toFixed(1)); p.e.setAttribute('cy', p.y.toFixed(1)); p.e.setAttribute('r', (5 * a * k).toFixed(2));
        p.e.setAttribute('fill', p.pasa && xx > xp ? '#FFB020' : '#D4FF3F');
      }
    },
  };
}

// =============================================================================================================
// SILUETA de frente, mujer u hombre (viewBox 600 × 1300). forma(inflado, volumen): inflado = se infla como globo,
// volumen = hombros y brazos más grandes. nivel(k, t): «músculo» lima que llena la figura desde abajo.
// =============================================================================================================
const MITAD_MUJER = [[0, 40], [34, 46], [54, 76], [57, 114], [51, 150], [36, 178], [27, 198], [30, 222], [70, 236], [108, 246], [134, 264], [148, 302],
  [156, 362], [164, 432], [174, 502], [186, 580], [196, 650], [204, 716], [214, 760], [212, 806], [196, 830], [180, 822], [174, 778], [168, 724],
  [156, 654], [144, 582], [132, 508], [122, 438], [114, 372], [108, 344], [110, 408], [100, 462], [88, 516], [96, 566], [120, 626], [136, 686],
  [138, 746], [132, 826], [120, 906], [110, 976], [114, 1046], [104, 1124], [84, 1202], [90, 1246], [100, 1270], [60, 1282], [30, 1278], [32, 1230],
  [40, 1142], [38, 1062], [34, 992], [26, 892], [14, 800], [0, 762]];
const MITAD_PELO = [[0, 20], [50, 28], [74, 64], [80, 124], [82, 186], [92, 248], [106, 306], [84, 318], [62, 266], [54, 204], [58, 150], [60, 108], [52, 72], [26, 54], [0, 52]];
export function silueta(padre, { x = 540, y = 900, alto = 1000, tipo = 'mujer', css = '' } = {}) {
  const ancho = alto * 600 / 1300, s = lienzo(padre, { x, y, ancho, vb: [600, 1300], css: 'overflow:visible;' + css }), id = uid('si');
  const base = tipo === 'mujer' ? MITAD_MUJER : MITAD_CUERPO;
  let scan = ''; for (let yy = 30; yy < 1300; yy += 12) scan += `<rect x="-200" y="${yy}" width="1000" height="2.2"/>`;
  s.innerHTML = `<defs><clipPath id="${id}c"><path class="clip"/></clipPath>
      <linearGradient id="${id}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D4FF3F" stop-opacity=".18"/><stop offset="1" stop-color="#D4FF3F" stop-opacity=".07"/></linearGradient>
      <linearGradient id="${id}n" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#86B000" stop-opacity=".95"/><stop offset=".85" stop-color="#D4FF3F" stop-opacity=".8"/><stop offset="1" stop-color="#F2FFB8"/></linearGradient></defs>
    <ellipse class="aura" cx="300" cy="680" rx="360" ry="640" fill="url(#rLima)" opacity=".25"/>
    <ellipse cx="300" cy="1288" rx="200" ry="22" fill="url(#rLima)" opacity=".7"/>
    ${tipo === 'mujer' ? `<path class="pelo" d="${suave(espejo(MITAD_PELO, 300))}" fill="#1C2026" stroke="#C9CFD7" stroke-width="3"/>` : ''}
    <path class="relleno" fill="url(#${id}f)"/>
    <g clip-path="url(#${id}c)"><g fill="rgba(212,255,63,.07)">${scan}</g>
      <rect class="nivel" x="-200" y="1300" width="1000" height="1400" fill="url(#${id}n)"/><path class="ola" fill="#F2FFB8" opacity="0"/></g>
    <path class="contorno" fill="none" stroke="#D4FF3F" stroke-width="5" filter="url(#neon)"/>
    <path class="filo" fill="none" stroke="#F4FFD0" stroke-width="1.5" opacity=".8"/>`;
  const q = (c) => s.querySelector(c), paths = ['.clip', '.relleno', '.contorno', '.filo'].map(q);
  const o = {
    el: s,
    forma(inflado = 0, volumen = 0, t = 0) {
      const P = base.map(([dx, yy]) => {
        if (dx === 0) return [dx, yy];
        const cuerpo = yy > 200 ? 1 : 0, sup = yy > 220 && yy < 860 ? Math.sin(Math.PI * (yy - 220) / 640) : 0;
        const globo = cuerpo * inflado * (46 + 0.32 * dx) * (1 + 0.04 * Math.sin(t * 9 + yy / 60));
        return [dx + globo + volumen * sup * (0.22 * dx + 18), yy];
      });
      const d = suave(espejo(P, 300));
      paths.forEach((e) => e.setAttribute('d', d));
    },
    nivel(k, t = 0) {
      const yy = 1290 - 1270 * k; q('.nivel').setAttribute('y', yy.toFixed(1));
      const P = Array.from({ length: 30 }, (_, i) => [-100 + i / 29 * 800, yy + 9 * Math.sin(i * 0.8 + t * 4)]);
      q('.ola').setAttribute('d', suave(P, false) + `L700,${yy + 8}L-100,${yy + 8}Z`); q('.ola').setAttribute('opacity', k > 0.01 && k < 0.99 ? 0.8 : 0);
    },
    color(rojo) {
      const c = rojo ? '#FF3B30' : '#D4FF3F'; q('.contorno').setAttribute('stroke', c);
      q('.aura').setAttribute('fill', rojo ? 'url(#rRojo)' : 'url(#rLima)');
    },
    aura(k) { q('.aura').setAttribute('opacity', k.toFixed(2)); },
  };
  o.forma(0, 0); o.nivel(0);
  return o;
}
