// Motor común de la serie «Creatina CM Nutrition» para redes (9:16, 1080 × 1920, 30 cuadros/s).
//
// Cada video (vNN-…/animacion/video.js) crea un Motor, registra sus escenas con M.escena(...) y llama a M.arrancar().
// Todo se sincroniza con los tiempos por palabra de la locución (window.TIEMPOS, en datos.js): si se graba otra toma,
// basta con volver a alinear y regenerar datos.js.
//
// Capas, de abajo arriba: fondo (canvas: degradado, retícula y brillo del color del tema) · escenas (DOM + SVG; cada
// escena puede pintar el frasco 3D o la molécula 3D en su propio canvas) · partículas · viñeta · subtítulos · logo ·
// leyenda · barrido / destello · grano. render_video.js llama a window.renderFrame(t) cuadro por cuadro.
//
// Los efectos de sonido se anotan con M.sfx(t, tipo, dB) y quedan en window.CUES; comun/cues.js los guarda en
// audio/cues.json y comun/sonido.py arma la mezcla con ellos.
import * as THREE from 'three';
import { crearFrasco3D } from '../../marca/frasco3d.js';
export { THREE };

export const W = 1080, H = 1920, LIMA = '#D4FF3F', ROJO = '#FF3B30', PLATA = '#C9CFD7';
export const MARCA = '../../../marca/';               // relativo a vNN-…/animacion/index.html

// ---------- utilidades ----------
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const r = (t, a, b) => cl((t - a) / (b - a));
export const lerp = (a, b, x) => a + (b - a) * x;
export const eo = (x) => 1 - Math.pow(1 - x, 3);
export const eo5 = (x) => 1 - Math.pow(1 - x, 5);
export const ei = (x) => x * x * x;
export const eio = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
export const back = (x, c = 1.7) => 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2);
export const resorte = (x) => (x >= 1 ? 1 : 1 - Math.exp(-6 * x) * Math.cos(11 * x));
export function azar(semilla) { let a = semilla >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9%.]/g, '').replace(/\.$/, '');
export function entra(t, t0, { d = 0.28, desde = 1.3, sale = Infinity, ds = 0.22 } = {}) {
  const x = r(t, t0, t0 + d), y = sale === Infinity ? 0 : r(t, sale, sale + ds);
  return { o: (x > 0 ? cl(x * 3.5) : 0) * (1 - y), s: lerp(desde, 1, back(x)) * lerp(1, 0.9, y), x, y };
}
export function ver(el, o, tr = '') {
  el.style.opacity = o.toFixed(3); el.style.visibility = o > 0.001 ? 'visible' : 'hidden';
  if (tr !== null) el.style.transform = tr;
}
export function nodo(padre, html, css = '') {
  const d = document.createElement('div'); d.innerHTML = html.trim(); const n = d.firstElementChild;
  if (css) n.style.cssText += css; padre.appendChild(n); return n;
}
// canvas 2D a pantalla completa dentro de una escena (para el frasco o la molécula 3D)
export function capa2D(padre) { return nodo(padre, `<canvas class="abs" width="${W}" height="${H}" style="left:0;top:0"></canvas>`).getContext('2d'); }
export const $ = (el, s) => el.querySelector(s);
export const $$ = (el, s) => [...el.querySelectorAll(s)];
// trazos que se dibujan solos: los <path class="tz" pathLength="1"> de un elemento (k de 0 a 1; escalonados si hay varios)
export function trazar(el, k, solape = 0.5) {
  const ps = el.matches && el.matches('.tz') ? [el] : $$(el, '.tz'), n = ps.length;
  const D = 1 / (1 + (n - 1) * (1 - solape));
  ps.forEach((p, i) => {
    const u = cl((k - i * D * (1 - solape)) / D);
    p.style.strokeDasharray = '1 1'; p.style.strokeDashoffset = (1 - eo(u)).toFixed(4);
  });
}
export const cuenta = (t, t0, d, a, b) => lerp(a, b, eo(r(t, t0, t0 + d)));
export const fmt = (n, dec = 0) => n.toFixed(dec);

const TEMAS = { lima: [212, 255, 63], rojo: [255, 59, 48], azul: [80, 150, 255], plata: [225, 232, 240], ambar: [255, 176, 32] };
const TR_SONIDO = { latigo: 'whoosh', zoom: 'zoom', sube: 'whoosh', barra: 'barrido', destello: 'impacto', glitch: 'glitch' };

export class Motor {
  // cola: segundos de imagen después de la última palabra. etiqueta: texto fijo junto al logo (p. ej. «MITO 1/3»).
  constructor({ cola = 1.2, etiqueta = null } = {}) {
    const TI = window.TIEMPOS;
    this.etiqueta = etiqueta;
    this.PAL = TI.palabras;
    this.DUR = +(TI.duracion + cola).toFixed(2);
    window.DURACION = this.DUR;
    this.ESC = {}; this.ORDEN = [];
    for (const p of this.PAL) { if (!this.ESC[p.escena]) { this.ESC[p.escena] = { pal: [] }; this.ORDEN.push(p.escena); } this.ESC[p.escena].pal.push(p); }
    for (const e of this.ORDEN) { const s = this.ESC[e]; s.t0 = s.pal[0].t0; s.t1 = s.pal.at(-1).t1; }
    this.escenas = []; this.cues = []; this.golpes = []; this.chispazos = []; this.destellos = []; this.fijos = [];
    this.montarDOM();
  }

  // ---------- tiempos de la voz ----------
  ini(e) { return this.ORDEN[0] === e ? 0 : this.ESC[e].t0 - 0.2; }          // dónde empieza a verse la escena de voz e
  fin(e) { const i = this.ORDEN.indexOf(e); return i < this.ORDEN.length - 1 ? this.ini(this.ORDEN[i + 1]) : this.DUR; }
  palabra(e, w, n = 1) {
    let k = 0;
    for (const p of this.ESC[e].pal) if (norm(p.w) === norm(w) && ++k === n) return p;
    console.error('no está la palabra', e, w, n); return this.ESC[e].pal[0];
  }
  tiene(e, w) { return !!this.ESC[e] && this.ESC[e].pal.some((p) => norm(p.w) === norm(w)); }   // ¿la voz dice esa palabra en esa escena?
  P(e, w, n) { return this.palabra(e, w, n).t0; }     // cuándo empieza la palabra
  P1(e, w, n) { return this.palabra(e, w, n).t1; }    // cuándo termina

  // ---------- escenas ----------
  // op: { tr: 'corte'|'latigo'|'zoom'|'sube'|'destello'|'barra'|'glitch', dtr, tema: 'lima'|'rojo'|'azul'|'plata'|'ambar',
  //       subs: true|false, subsY, empuje (acercamiento lento de cámara), luz (brillo del fondo, 1 por omisión) }
  escena(id, t0, op, crear) { this.escenas.push({ id, t0, op: { tr: 'latigo', dtr: 0.3, tema: 'lima', subs: true, empuje: 0.03, luz: 1, ...op }, crear }); }
  sfx(t, tipo, db = 0, x = {}) { this.cues.push({ t: +t.toFixed(3), tipo, db, ...x }); }
  golpe(t, k = 14) { this.golpes.push([t, k]); }
  destello(t, k = 0.8, d = 0.16) { this.destellos.push([t, k, d]); }
  chispas(t, x, y, { n = 26, color = '212,255,63', v = 900, vida = 0.7, semilla = 1 } = {}) {
    const q = azar(semilla + Math.round(t * 1000)), ps = [];
    for (let i = 0; i < n; i++) { const a = q() * Math.PI * 2, s = v * (0.3 + 0.7 * q()); ps.push({ vx: Math.cos(a) * s, vy: Math.sin(a) * s, r: 2 + q() * 4, v: vida * (0.6 + 0.4 * q()) }); }
    this.chispazos.push({ t, x, y, color, ps });
  }

  montarDOM() {
    const E = this.escenaEl = document.getElementById('escena');
    const C = (id, w = W, h = H, css = '') => { const c = document.createElement('canvas'); c.id = id; c.width = w; c.height = h; if (css) c.style.cssText = css; E.appendChild(c); return c; };
    this.fondo = C('fondo').getContext('2d');
    this.capas = nodo(E, '<div id="capas"></div>');
    this.fx = C('fx').getContext('2d');
    nodo(E, '<div id="vineta" class="capa"></div>');
    this.subsEl = nodo(E, '<div id="subs"></div>');
    this.marcaEl = nodo(E, `<img id="marca" src="${MARCA}logo-cm-nutrition.svg">`);
    if (this.etiqueta) this.etqEl = nodo(E, `<div id="etiqueta">${this.etiqueta}</div>`);
    this.leyEl = nodo(E, '<div id="leyenda"><b>SUPLEMENTO ALIMENTICIO.</b> Este producto no es un medicamento. El consumo de este producto es responsabilidad de quien lo recomienda y de quien lo usa.</div>');
    ver(this.leyEl, 0);
    this.barridoEl = nodo(E, '<div id="barrido"></div>');
    this.destelloEl = nodo(E, '<div id="destello" class="capa"></div>');
    this.granoC = C('grano', 540, 960, 'width:1080px;height:1920px').getContext('2d');
    this.RUIDO = Array.from({ length: 4 }, (_, k) => {
      const d = this.granoC.createImageData(540, 960), q = azar(100 + k);
      for (let i = 0; i < d.data.length; i += 4) { const v = 128 + (q() - 0.5) * 90; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; }
      return d;
    });
    // retícula del fondo (se dibuja una vez y se desliza despacio)
    const g = document.createElement('canvas'); g.width = W; g.height = H + 60; const c = g.getContext('2d');
    for (let x = 0; x <= W; x += 60) { c.fillStyle = x % 300 === 0 ? 'rgba(255,255,255,.075)' : 'rgba(255,255,255,.04)'; c.fillRect(x, 0, 1.5, H + 60); }
    for (let y = 0; y <= H + 60; y += 60) { c.fillStyle = y % 300 === 0 ? 'rgba(255,255,255,.075)' : 'rgba(255,255,255,.04)'; c.fillRect(0, y, W, 1.5); }
    c.fillStyle = 'rgba(255,255,255,.16)';
    for (let x = 0; x <= W; x += 300) for (let y = 0; y <= H + 60; y += 300) { c.fillRect(x - 6, y, 13.5, 1.5); c.fillRect(x, y - 6, 1.5, 13.5); }
    c.globalCompositeOperation = 'destination-in';
    const m = c.createRadialGradient(W / 2, 880, 120, W / 2, 880, 1150); m.addColorStop(0, 'rgba(0,0,0,1)'); m.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = m; c.fillRect(0, 0, W, H + 60);
    this.reticula = g;
    // motas de polvo
    const q = azar(9);
    this.MOTAS = Array.from({ length: 90 }, () => ({ x: q() * W, y: q() * H, vy: -10 - q() * 26, vx: -6 + q() * 12, s: 0.8 + q() * 2.4, a: 0.12 + q() * 0.4, f: q() * 6.28, lima: q() < 0.35 }));
    this.BOKEH = Array.from({ length: 7 }, () => ({ x: q() * W, y: q() * H, vy: -14 - q() * 12, s: 26 + q() * 50, a: 0.035 + q() * 0.04, f: q() * 6.28 }));
  }

  // ---------- subtítulos: bloques de hasta 3 palabras, sin cruzar los cortes de escena ----------
  armarSubs() {
    const B = this.BLOQUES = []; let b = null; const L = [];
    this.PAL.forEach((p) => {
      const q = L.at(-1);
      if (q && (q.w === 'CM' || p.w === '%')) { L[L.length - 1] = { ...q, w: q.w + ' ' + p.w, t1: p.t1 }; return; }
      L.push({ ...p });
    });
    const cortes = this.escenas.map((s) => s.t0).filter((x) => x > 0);
    const cortaEn = (t) => cortes.find((c) => c > t + 0.05) ?? 1e9;
    L.forEach((p, i) => {
      const prev = L[i - 1], largo = b ? b.pal.reduce((n, x) => n + x.w.length + 1, 0) : 0;
      const nuevo = !b || p.escena !== b.esc || b.pal.length >= 3 || largo + p.w.length > 19 || /[.,:;?!…]$/.test(prev.w) || p.t0 - prev.t1 > 0.3 || cortaEn(prev.t1) < p.t0;
      if (nuevo) { b = { esc: p.escena, pal: [] }; B.push(b); }
      b.pal.push(p);
    });
    B.forEach((b, i) => { b.t0 = b.pal[0].t0 - 0.04; b.t1 = Math.min(B[i + 1] ? B[i + 1].pal[0].t0 - 0.04 : 1e9, b.pal.at(-1).t1 + 0.45, cortaEn(b.pal.at(-1).t1)); });
    this.bloqueActual = -1;
  }
  subtitulos(t, s) {
    let k = s && s.op.subs === false ? -1 : this.BLOQUES.findIndex((b) => t >= b.t0 && t < b.t1);
    if (k >= 0 && s && s.op.sinSubsAntes && this.BLOQUES[k].pal[0].t0 < s.op.sinSubsAntes) k = -1;
    if (k !== this.bloqueActual) {
      this.bloqueActual = k;
      this.subsEl.innerHTML = k < 0 ? '' : `<div class="linea">${this.BLOQUES[k].pal.map((q) => `<span>${q.w.replace(/^[¿¡«“"]+/, '').replace(/[?!,.:;…»”"]+$/, '')}</span>`).join(' ')}</div>`;
    }
    this.subsEl.style.top = ((s && s.op.subsY) || 1300) + 'px';
    ver(this.subsEl, k < 0 ? 0 : 1, null);
    if (k < 0) return;
    const b = this.BLOQUES[k], linea = this.subsEl.firstChild, x = r(t, b.t0, b.t0 + 0.12);
    linea.style.transform = `scale(${lerp(0.84, 1, back(x)).toFixed(3)})`;
    [...linea.children].forEach((sp, j) => {
      const on = t >= b.pal[j].t0 && (j === b.pal.length - 1 || t < b.pal[j + 1].t0);
      sp.classList.toggle('on', on);
      const y = on ? r(t, b.pal[j].t0, b.pal[j].t0 + 0.1) : 1;
      sp.style.transform = on ? `scale(${lerp(1.12, 1.06, y).toFixed(3)})` : '';
    });
  }

  // ---------- titular cinético: cada palabra entra cuando la dice la voz ----------
  // lineas: textos; *palabra* = verde lima, !palabra! = rojo, ~palabra~ = solo contorno. Opcional por línea: {txt, tam}.
  // Devuelve una función upd(t). sale: momento en que se va (sube y se desvanece).
  titular(padre, esc, lineas, { top = 300, tam = 150, sale = Infinity, sonido = true, desde = 0 } = {}) {
    const el = nodo(padre, `<div class="titular" style="top:${top}px"></div>`);
    const pal = this.ESC[esc].pal.filter((p) => p.t0 >= desde - 0.01); let i = 0, tPrev = pal[0] ? pal[0].t0 : 0;
    const ws = [];
    for (const ln of lineas) {
      const { txt, tam: tl } = typeof ln === 'string' ? { txt: ln, tam } : { tam, ...ln };
      const L = nodo(el, `<span class="ln" style="font-size:${tl}px"></span>`);
      for (const tok of txt.split(' ')) {
        // «*PALABRA*» lima, «!PALABRA!» rojo, «~PALABRA~» contorno; la puntuación puede ir dentro o fuera de las marcas
        const m0 = tok.match(/^([*!~]?)(.*?)([*!~]?)([,.;:?…]*)$/), m = [m0[0], m0[1], m0[2] + m0[4]], cls = { '*': 'l', '!': 'r', '~': 'o' }[m[1]] || '';
        const limpio = norm(m[2]); let tw = null;
        for (let j = i; j < pal.length; j++) if (norm(pal[j].w) === limpio) { tw = pal[j].t0; i = j + 1; break; }
        if (tw === null) tw = tPrev + 0.06;
        tPrev = tw;
        const w = nodo(L, `<span class="w ${cls}">${m[2]}</span>`);
        ws.push({ w, tw, cls });
      }
    }
    // titular del gancho (primera escena, desde el arranque): todo el texto queda en pantalla en ≤ 1.2 s aunque la voz
    // siga hablando; quien ve sin sonido entiende el gancho de inmediato.
    if (esc === this.ORDEN[0] && ws.length > 1 && ws[0].tw < 1) {
      const a = ws[0].tw, span = ws.at(-1).tw - a, f = span > 1.2 ? 1.2 / span : 1;
      for (const x of ws) x.tw = a + (x.tw - a) * f;
    }
    if (sonido) for (const { tw, cls } of ws) this.sfx(tw - 0.02, cls ? 'golpe' : 'tic', cls ? -9 : -17);
    return (t) => {
      const y = sale === Infinity ? 0 : r(t, sale, sale + 0.3);
      for (const { w, tw, cls } of ws) {
        const k = r(t, tw - 0.05, tw + 0.22), p = cls ? 1 + 0.1 * Math.exp(-(t - tw) * 6) * (t > tw) : 1;
        ver(w, cl(k * 4) * (1 - y), `translateY(${lerp(50, 0, eo(k)) - 80 * eo(y)}px) scale(${(lerp(cls ? 1.8 : 1.45, 1, back(k)) * p).toFixed(3)})`);
      }
      el.style.visibility = y >= 1 ? 'hidden' : 'visible';
    };
  }

  // ---------- 3D: frasco y molécula, pintados en el canvas 2D de la escena ----------
  async cargar3D() {
    this.gl = document.createElement('canvas'); this.gl.width = 1080; this.gl.height = 1920;
    const F = this.F = await crearFrasco3D(THREE, { canvas: this.gl, base: MARCA, fondo: false });
    F.sombra.visible = false;
    F.camara.fov = 20; F.camara.updateProjectionMatrix();
    this.molEscena = crearMolecula(F);
    this.molCam = new THREE.PerspectiveCamera(26, 1080 / 1920, 1, 200); this.molCam.position.set(0, 0, 30); this.molCam.lookAt(0, 0, 0);
  }
  // El frasco gira siempre (pedido del cliente). cx, cy: centro en pantalla; alto: alto en píxeles; ry: giro (si no, gira solo).
  frasco(ctx, t, { cx = 540, cy = 900, alto = 900, ry = null, giro = -0.9, rx = 0, rz = 0, limpiar = true, fase = 0 } = {}) {
    const F = this.F;
    F.frasco.rotation.set(rx, ry ?? giro * t + fase, rz);
    F.camara.position.set(0, 10.5, 53); F.camara.lookAt(0, 5.75, 0);
    F.render();
    if (limpiar) ctx.clearRect(0, 0, W, H);
    const s = alto / 1150, dw = W * s, dh = H * s;            // el frasco ocupa unos 1150 px de alto en el lienzo 3D
    ctx.drawImage(this.gl, cx - dw / 2, cy - dh / 2, dw, dh);
  }
  molecula(ctx, t, { cx = 540, cy = 900, escala = 1, ry = null, giro = 0.6, rx = 0.25, limpiar = true, brillo = 1 } = {}) {
    const m = this.molEscena;
    m.grupo.rotation.set(rx + 0.12 * Math.sin(t * 0.7), ry ?? giro * t, 0.08 * Math.sin(t * 0.5));
    m.luz.intensity = 260 * brillo;
    this.F.renderer.render(m.escena, this.molCam);
    if (limpiar) ctx.clearRect(0, 0, W, H);
    const dw = W * escala, dh = H * escala;
    ctx.drawImage(this.gl, cx - dw / 2, cy - dh / 2, dw, dh);
  }

  // ---------- fondo ----------
  pintarFondo(t, rgb, luz) {
    const c = this.fondo;
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0B0C0E'); g.addColorStop(0.55, '#070708'); g.addColorStop(1, '#040405');
    c.globalCompositeOperation = 'source-over'; c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.globalAlpha = 0.9; c.drawImage(this.reticula, 0, -((t * 9) % 60)); c.globalAlpha = 1;
    c.globalCompositeOperation = 'lighter';
    const [R, G, B] = rgb, a = 0.15 * luz * (1 + 0.08 * Math.sin(t * 1.3));
    const rg = c.createRadialGradient(540, 860, 0, 540, 860, 980);
    rg.addColorStop(0, `rgba(${R},${G},${B},${a})`); rg.addColorStop(0.45, `rgba(${R},${G},${B},${a * 0.32})`); rg.addColorStop(1, `rgba(${R},${G},${B},0)`);
    c.fillStyle = rg; c.fillRect(0, 0, W, H);
    const rb = c.createRadialGradient(540, 1960, 0, 540, 1960, 900);
    rb.addColorStop(0, `rgba(${R},${G},${B},${a * 0.5})`); rb.addColorStop(1, `rgba(${R},${G},${B},0)`);
    c.fillStyle = rb; c.fillRect(0, 900, W, H - 900);
    c.globalCompositeOperation = 'source-over';
  }
  particulas(t, rgb) {
    const c = this.fx; c.clearRect(0, 0, W, H);
    c.save(); c.globalCompositeOperation = 'lighter';
    for (const m of this.MOTAS) {
      const x = ((m.x + m.vx * t + 14 * Math.sin(m.f + t * 0.5)) % W + W) % W, y = ((m.y + m.vy * t) % H + H) % H;
      const a = m.a * (0.6 + 0.4 * Math.sin(m.f + t * 2));
      c.fillStyle = m.lima ? `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${a})` : `rgba(255,255,255,${a * 0.7})`;
      c.beginPath(); c.arc(x, y, m.s, 0, 6.283); c.fill();
    }
    for (const b of this.BOKEH) {
      const x = b.x + 30 * Math.sin(b.f + t * 0.3), y = ((b.y + b.vy * t) % (H + 200) + H + 200) % (H + 200) - 100;
      const g = c.createRadialGradient(x, y, 0, x, y, b.s); g.addColorStop(0, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${b.a})`); g.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = g; c.fillRect(x - b.s, y - b.s, b.s * 2, b.s * 2);
    }
    for (const z of this.chispazos) {
      const u = t - z.t; if (u < 0 || u > 1.2) continue;
      for (const p of z.ps) {
        const k = u / p.v; if (k > 1) continue;
        const d = 1 - Math.exp(-u * 3.2), x = z.x + p.vx * d / 3.2, y = z.y + p.vy * d / 3.2 + 160 * u * u;
        c.fillStyle = `rgba(${z.color},${(1 - k) * 0.95})`; c.beginPath(); c.arc(x, y, p.r * (1 - 0.5 * k), 0, 6.283); c.fill();
      }
    }
    c.restore();
  }

  // ---------- un cuadro ----------
  async renderFrame(t) {
    t = Math.min(t, this.DUR - 1e-3);
    const S = this.escenas; let k = 0;
    S.forEach((s, i) => { if (t >= s.t0) k = i; });
    const vis = new Map([[k, { tr: '', f: '' }]]);
    // transición de entrada de la escena k (o de la siguiente si ya empezó su mitad «antes del corte»)
    const enTr = (i) => { const s = S[i]; if (!s || i === 0) return null; const d = s.op.dtr; const x = r(t, s.t0 - d / 2, s.t0 + d / 2); return (t >= s.t0 - d / 2 && t < s.t0 + d / 2) ? x : null; };
    for (const i of [k, k + 1]) {
      const x = enTr(i); if (x === null) continue;
      const tipo = S[i].op.tr, e = eio(x), bl = Math.sin(Math.PI * x);
      let a = '', b = '', fa = '', fb = '', ma = true, mb = true;
      if (tipo === 'latigo') { a = `translateX(${-W * e}px)`; b = `translateX(${W * (1 - e)}px)`; fa = fb = `blur(${(26 * bl).toFixed(1)}px)`; }
      else if (tipo === 'sube') { a = `translateY(${-H * 0.5 * e}px)`; b = `translateY(${H * (1 - e)}px)`; fa = fb = `blur(${(18 * bl).toFixed(1)}px)`; }
      else if (tipo === 'zoom') { a = `scale(${1 + 1.4 * ei(x)})`; b = `scale(${lerp(0.55, 1, eo(x))})`; fa = `blur(${(20 * x).toFixed(1)}px) opacity(${(1 - x).toFixed(2)})`; fb = `blur(${(16 * (1 - x)).toFixed(1)}px) opacity(${x.toFixed(2)})`; }
      else if (tipo === 'glitch') { const j = Math.round(Math.sin(t * 97) * 18); fa = fb = `drop-shadow(${j}px 0 0 rgba(255,40,40,.8)) drop-shadow(${-j}px 0 0 rgba(40,220,255,.8))`; a = b = `translateX(${Math.round(Math.sin(t * 71) * 14)}px)`; ma = x < 0.5; mb = x >= 0.5; }
      else { ma = x < 0.5; mb = x >= 0.5; }       // corte, destello, barra: cambio seco a la mitad
      if (ma) vis.set(i - 1, { tr: a, f: fa }); else vis.delete(i - 1);
      if (mb) vis.set(i, { tr: b, f: fb }); else vis.delete(i);
    }
    // escenas: mostrar, actualizar y mover
    for (let i = 0; i < S.length; i++) {
      const s = S[i], v = vis.get(i);
      if (!v) { if (s.vista) { s.el.style.display = 'none'; s.vista = false; } continue; }
      if (!s.vista) { s.el.style.display = 'block'; s.vista = true; }
      const lt = t - s.t0, emp = 1 + s.op.empuje * cl(lt / Math.max(1, s.t1 - s.t0)) + (s.op.tr === 'destello' || s.op.tr === 'barra' ? 0.05 * (1 - eo(r(lt, 0, 0.45))) : 0);
      s.el.style.transform = `${v.tr} scale(${emp.toFixed(4)})`;
      s.el.style.filter = v.f || '';
      await s.upd(t, lt, s);
    }
    // fondo con el color del tema (se funde en medio segundo)
    const s = S[k], prev = S[k - 1], u = eo(r(t, s.t0, s.t0 + 0.5));
    const c0 = TEMAS[(prev || s).op.tema], c1 = TEMAS[s.op.tema], rgb = c0.map((v, j) => Math.round(lerp(v, c1[j], u)));
    this.pintarFondo(t, rgb, lerp((prev || s).op.luz, s.op.luz, u));
    this.particulas(t, rgb);
    // barrido verde lima
    let bar = null;
    for (const z of S) if (z.op.tr === 'barra' && t >= z.t0 - z.op.dtr / 2 && t < z.t0 + z.op.dtr / 2) bar = r(t, z.t0 - z.op.dtr / 2, z.t0 + z.op.dtr / 2);
    if (bar !== null) { this.barridoEl.style.visibility = 'visible'; this.barridoEl.style.transform = `translateX(${lerp(-1700, 1700, eio(bar))}px) skewX(-16deg)`; }
    else this.barridoEl.style.visibility = 'hidden';
    // destellos
    let fl = 0;
    for (const z of S) if (z.op.tr === 'destello') fl = Math.max(fl, 1 - Math.abs(t - z.t0) / 0.15);
    for (const [tz, kz, dz] of this.destellos) fl = Math.max(fl, kz * (1 - Math.abs(t - tz) / dz));
    this.destelloEl.style.opacity = (cl(fl) * 0.85).toFixed(3);
    // sacudida de cámara
    let sx = 0, sy = 0;
    for (const [tg, kg] of this.golpes) { const v = t - tg; if (v >= 0 && v < 0.5) { const a = kg * Math.exp(-v * 9); sx += a * Math.sin(v * 95); sy += a * Math.cos(v * 77); } }
    this.capas.style.transform = sx || sy ? `translate(${sx.toFixed(1)}px,${sy.toFixed(1)}px)` : '';
    this.subtitulos(t, s);
    for (const f of this.fijos) f(t, s);
    ver(this.leyEl, Math.max(this.leyDesde !== undefined ? r(t, this.leyDesde, this.leyDesde + 0.3) : 0, this.leyHasta0 ? 1 - r(t, this.leyHasta0 - 0.3, this.leyHasta0) : 0), null);
    ver(this.marcaEl, s.op.marca === false ? 0 : 0.92, null);
    if (this.etqEl) ver(this.etqEl, s.op.marca === false ? 0 : 1, null);
    this.granoC.putImageData(this.RUIDO[Math.floor(t * 30) % 4], 0, 0);
  }
  // desde: segundo en que aparece (y se queda); hasta0: también se muestra al principio, de 0 a hasta0 (cuando el frasco sale en el gancho)
  leyenda(desde, { hasta0 = 0 } = {}) { this.leyDesde = desde; this.leyHasta0 = hasta0; }
  // Capa fija encima de las escenas (debajo de subtítulos y logo): no cambia con los cortes ni con la sacudida de cámara.
  // upd(t, escena) se llama en cada cuadro. Los videos POV la usan para el encabezado «POV: …».
  fijo(html, upd) { const n = nodo(this.escenaEl, html); this.escenaEl.insertBefore(n, this.subsEl); if (upd) this.fijos.push(upd); return n; }

  async arrancar() {
    try {
      await document.fonts.ready;
      await Promise.all(['800 40px "Barlow Condensed"', '700 40px "Barlow Condensed"', '400 20px Inter', '600 20px Inter', '700 20px Inter'].map((f) => document.fonts.load(f)));
      await this.cargar3D();
      this.escenas.sort((a, b) => a.t0 - b.t0);
      this.escenas.forEach((s, i) => { s.t1 = this.escenas[i + 1] ? this.escenas[i + 1].t0 : this.DUR; });
      for (const s of this.escenas) {
        s.el = nodo(this.capas, `<div class="esc" data-id="${s.id}"></div>`);
        s.upd = (await s.crear(s.el, this, s)) || (() => {});
        if (s.t0 > 0 && TR_SONIDO[s.op.tr]) this.sfx(s.t0 - (s.op.tr === 'destello' || s.op.tr === 'glitch' ? 0.02 : s.op.dtr / 2 + 0.05), TR_SONIDO[s.op.tr], -8);
      }
      this.armarSubs();
      await Promise.all([...document.images].map((i) => i.decode().catch(() => {})));
      window.CUES = { duracion: this.DUR, cues: this.cues.sort((a, b) => a.t - b.t), escenas: this.escenas.map((s) => ({ id: s.id, t0: +s.t0.toFixed(3), tema: s.op.tema })) };
      window.renderFrame = (t) => this.renderFrame(t);
      await this.renderFrame(0);
      window.READY = true;
    } catch (err) { console.error('error al iniciar: ' + (err && err.stack || err)); }
  }
}

// ---------- molécula de creatina en 3D (bolas y palitos) ----------
// H2N–C(=NH)–N(CH3)–CH2–COOH. Coordenadas aproximadas en Å (para verse bien, no para cristalografía).
function crearMolecula(F) {
  const escena = new THREE.Scene(); escena.environment = F.escena.environment;
  const grupo = new THREE.Group(); escena.add(grupo);
  const A = {
    C1: [0, 0, 0, 'C'], N1: [-1.15, 0.72, 0.05, 'N'], N2: [-0.05, -1.3, -0.08, 'N'], N3: [1.2, 0.62, 0.02, 'N'], C2: [1.22, 2.08, 0.25, 'C'],
    C3: [2.45, -0.12, -0.15, 'C'], C4: [3.72, 0.66, 0.28, 'C'], O1: [3.78, 1.88, 0.62, 'O'], O2: [4.82, -0.06, 0.18, 'O'],
    H1: [-2.06, 0.22, 0.14, 'H'], H2: [-1.2, 1.72, -0.18, 'H'], H3: [-0.95, -1.76, 0.06, 'H'], H4: [0.3, 2.48, 0.62, 'H'], H5: [1.55, 2.5, -0.72, 'H'],
    H6: [2.0, 2.36, 0.92, 'H'], H7: [2.4, -0.82, -0.98, 'H'], H8: [2.55, -0.74, 0.72, 'H'], H9: [5.62, 0.48, 0.36, 'H'],
  };
  const ENL = [['C1', 'N1'], ['C1', 'N2', 2], ['C1', 'N3'], ['N3', 'C2'], ['N3', 'C3'], ['C3', 'C4'], ['C4', 'O1', 2], ['C4', 'O2'],
    ['N1', 'H1'], ['N1', 'H2'], ['N2', 'H3'], ['C2', 'H4'], ['C2', 'H5'], ['C2', 'H6'], ['C3', 'H7'], ['C3', 'H8'], ['O2', 'H9']];
  const cx = Object.values(A).reduce((s, a) => s + a[0], 0) / 18, cy = Object.values(A).reduce((s, a) => s + a[1], 0) / 18;
  const MAT = {
    C: new THREE.MeshPhysicalMaterial({ color: 0x24272c, metalness: 0.2, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.08 }),
    N: new THREE.MeshPhysicalMaterial({ color: 0xD4FF3F, metalness: 0, roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.06, emissive: 0x5a7a00, emissiveIntensity: 0.45 }),
    O: new THREE.MeshPhysicalMaterial({ color: 0xE9EDF2, metalness: 0.1, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.05 }),
    H: new THREE.MeshPhysicalMaterial({ color: 0x9aa1aa, metalness: 0.6, roughness: 0.22, clearcoat: 1 }),
  };
  const RAD = { C: 0.42, N: 0.4, O: 0.4, H: 0.24 };
  const P = {};
  for (const [k, [x, y, z, e]] of Object.entries(A)) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(RAD[e], 48, 32), MAT[e]);
    m.position.set(x - cx, y - cy, z); grupo.add(m); P[k] = m.position;
  }
  const palo = new THREE.MeshPhysicalMaterial({ color: 0xb9c0c9, metalness: 0.85, roughness: 0.18, clearcoat: 1 });
  for (const [a, b, n = 1] of ENL) {
    const pa = P[a], pb = P[b], d = new THREE.Vector3().subVectors(pb, pa), L = d.length();
    const off = new THREE.Vector3(0, 0, 1).cross(d).normalize().multiplyScalar(0.13);
    for (let i = 0; i < n; i++) {
      const c = new THREE.Mesh(new THREE.CylinderGeometry(n > 1 ? 0.07 : 0.1, n > 1 ? 0.07 : 0.1, L, 20), palo);
      c.position.copy(pa).add(pb).multiplyScalar(0.5); if (n > 1) c.position.addScaledVector(off, i ? 1 : -1);
      c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize()); grupo.add(c);
    }
  }
  const luz = new THREE.PointLight(0xD4FF3F, 1, 40); luz.position.set(-6, 4, 8); escena.add(luz);
  const blanca = new THREE.DirectionalLight(0xffffff, 1.4); blanca.position.set(4, 6, 10); escena.add(blanca);
  return { escena, grupo, luz };
}
