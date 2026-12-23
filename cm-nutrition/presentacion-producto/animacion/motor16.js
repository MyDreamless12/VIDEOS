// Motor 16:9 (1920 × 1080, 30 cuadros/s) del video de presentación del producto CM Nutrition.
//
// Sale del motor de la serie de redes (../../serie-creatina/comun/motor.js) y usa sus utilidades, pero el lienzo es
// horizontal, no lleva subtítulos (es para juntas, con sonido) y el 3D se pinta a pantalla completa: un solo lienzo
// WebGL de 1920 × 1080 con una cámara fija; cada escena acomoda el frasco y sus piezas (extras3d.js) en el mundo.
//
// Capas, de abajo arriba: fondo (degradado, retícula y brillo del color del tema) · escenas (DOM + canvas 2D donde se
// pinta el 3D) · partículas · viñeta · capas fijas (línea de pasos del proceso) · logo · leyenda · barrido / destello · grano.
// render_video.js llama a window.renderFrame(t) cuadro por cuadro. Todo se sincroniza con window.TIEMPOS (datos.js).
// Los efectos de sonido se anotan con M.sfx(t, tipo, dB) y quedan en window.CUES (cues.js → audio/cues.json → sonido.py).
import * as THREE from 'three';
import { crearFrasco3D } from '../../marca/frasco3d.js';
import { extras3D } from './extras3d.js';
import { cl, r, lerp, eo, eio, ei, back, azar, norm, ver, nodo } from '../../serie-creatina/comun/motor.js';
export { cl, r, lerp, eo, eo5, ei, eio, back, resorte, azar, norm, ver, nodo, $, $$, trazar, cuenta } from '../../serie-creatina/comun/motor.js';
export { THREE };

export const W = 1920, H = 1080, LIMA = '#D4FF3F', ROJO = '#FF3B30';
export const MARCA = '../../marca/';                    // relativo a presentacion-producto/animacion/index.html
export function capa2D(padre) { return nodo(padre, `<canvas class="abs" width="${W}" height="${H}" style="left:0;top:0"></canvas>`).getContext('2d'); }
export function entra(t, t0, { d = 0.32, desde = 1.25, sale = Infinity, ds = 0.25 } = {}) {
  const x = r(t, t0, t0 + d), y = sale === Infinity ? 0 : r(t, sale, sale + ds);
  return { o: (x > 0 ? cl(x * 3.5) : 0) * (1 - y), s: lerp(desde, 1, back(x)) * lerp(1, 0.94, y), x, y };
}

const TEMAS = { lima: [212, 255, 63], rojo: [255, 59, 48], azul: [80, 150, 255], plata: [225, 232, 240], ambar: [255, 150, 40] };
const TR_SONIDO = { latigo: 'whoosh', zoom: 'zoom', sube: 'whoosh', barra: 'barrido', destello: 'impacto' };

// cámara fija del 3D: a 60 cm del origen, sin inclinación; 1 cm del mundo en el plano z = 0 mide K píxeles
const FOV = 22, DIST = 60, K = H / (2 * DIST * Math.tan((FOV / 2) * Math.PI / 180));

export class Motor {
  constructor({ cola = 1.4 } = {}) {
    const TI = window.TIEMPOS;
    this.PAL = TI.palabras;
    this.DUR = +(TI.duracion + cola).toFixed(2);
    window.DURACION = this.DUR;
    this.ESC = {}; this.ORDEN = [];
    for (const p of this.PAL) { if (!this.ESC[p.escena]) { this.ESC[p.escena] = { pal: [] }; this.ORDEN.push(p.escena); } this.ESC[p.escena].pal.push(p); }
    for (const e of this.ORDEN) { const s = this.ESC[e]; s.t0 = s.pal[0].t0; s.t1 = s.pal.at(-1).t1; }
    this.escenas = []; this.cues = []; this.golpes = []; this.destellos = []; this.fijos = []; this.chispazos = [];
    this.montarDOM();
  }

  // ---------- tiempos de la voz ----------
  ini(e) { return this.ORDEN[0] === e ? 0 : this.ESC[e].t0 - 0.3; }
  fin(e) { const i = this.ORDEN.indexOf(e); return i < this.ORDEN.length - 1 ? this.ini(this.ORDEN[i + 1]) : this.DUR; }
  palabra(e, w, n = 1) {
    let k = 0;
    for (const p of this.ESC[e].pal) if (norm(p.w) === norm(w) && ++k === n) return p;
    console.error('no está la palabra', e, w, n); return this.ESC[e].pal[0];
  }
  P(e, w, n) { return this.palabra(e, w, n).t0; }
  P1(e, w, n) { return this.palabra(e, w, n).t1; }

  // ---------- escenas ----------
  // op: { tr: 'corte'|'latigo'|'zoom'|'sube'|'destello'|'barra', dtr, tema, empuje, luz, foco: [x, y] del brillo, leyenda: bool }
  escena(id, t0, op, crear) { this.escenas.push({ id, t0, op: { tr: 'latigo', dtr: 0.45, tema: 'lima', empuje: 0.02, luz: 1, foco: [1300, 520], leyenda: false, ...op }, crear }); }
  sfx(t, tipo, db = 0, x = {}) { this.cues.push({ t: +t.toFixed(3), tipo, db, ...x }); }
  golpe(t, k = 8) { this.golpes.push([t, k]); }
  destello(t, k = 0.6, d = 0.18) { this.destellos.push([t, k, d]); }
  chispas(t, x, y, { n = 26, color = '212,255,63', v = 700, vida = 0.8, semilla = 1 } = {}) {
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
    this.fijosEl = nodo(E, '<div id="fijos" class="capa"></div>');
    this.marcaEl = nodo(E, `<img id="marca" src="${MARCA}logo-cm-nutrition.svg">`);
    this.leyEl = nodo(E, '<div id="leyenda"><b>SUPLEMENTO ALIMENTICIO.</b> Este producto no es un medicamento. El consumo de este producto es responsabilidad de quien lo recomienda y de quien lo usa.</div>');
    this.barridoEl = nodo(E, '<div id="barrido"></div>');
    this.destelloEl = nodo(E, '<div id="destello" class="capa"></div>');
    this.granoC = C('grano', 960, 540, `width:${W}px;height:${H}px`).getContext('2d');
    this.RUIDO = Array.from({ length: 4 }, (_, k) => {
      const d = this.granoC.createImageData(960, 540), q = azar(100 + k);
      for (let i = 0; i < d.data.length; i += 4) { const v = 128 + (q() - 0.5) * 80; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; }
      return d;
    });
    const g = document.createElement('canvas'); g.width = W + 60; g.height = H; const c = g.getContext('2d');
    for (let x = 0; x <= W + 60; x += 60) { c.fillStyle = x % 300 === 0 ? 'rgba(255,255,255,.07)' : 'rgba(255,255,255,.035)'; c.fillRect(x, 0, 1.5, H); }
    for (let y = 0; y <= H; y += 60) { c.fillStyle = y % 300 === 0 ? 'rgba(255,255,255,.07)' : 'rgba(255,255,255,.035)'; c.fillRect(0, y, W + 60, 1.5); }
    c.fillStyle = 'rgba(255,255,255,.15)';
    for (let x = 0; x <= W + 60; x += 300) for (let y = 0; y <= H; y += 300) { c.fillRect(x - 6, y, 13.5, 1.5); c.fillRect(x, y - 6, 1.5, 13.5); }
    c.globalCompositeOperation = 'destination-in';
    const m = c.createRadialGradient(W / 2, H / 2, 100, W / 2, H / 2, 1150); m.addColorStop(0, 'rgba(0,0,0,1)'); m.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = m; c.fillRect(0, 0, W + 60, H);
    this.reticula = g;
    const q = azar(9);
    this.MOTAS = Array.from({ length: 110 }, () => ({ x: q() * W, y: q() * H, vy: -8 - q() * 20, vx: -5 + q() * 10, s: 0.8 + q() * 2.2, a: 0.1 + q() * 0.35, f: q() * 6.28, lima: q() < 0.3 }));
    this.BOKEH = Array.from({ length: 8 }, () => ({ x: q() * W, y: q() * H, vy: -10 - q() * 10, s: 30 + q() * 60, a: 0.03 + q() * 0.035, f: q() * 6.28 }));
  }

  // ---------- titular: cada palabra entra cuando la dice la voz ----------
  // lineas: textos; *palabra* = verde lima, ~palabra~ = contorno. Opcional por línea: {txt, tam}.
  titular(padre, esc, lineas, { x = 110, y = 300, tam = 110, sale = Infinity, sonido = true, desde = 0, alin = 'left', ancho = 900, cada = null } = {}) {
    const el = nodo(padre, `<div class="titular" style="left:${x}px;top:${y}px;width:${ancho}px;text-align:${alin}"></div>`);
    const pal = this.ESC[esc].pal.filter((p) => p.t0 >= desde - 0.01); let i = 0, tPrev = cada ?? (pal[0] ? pal[0].t0 : 0);
    const ws = [];
    for (const ln of lineas) {
      const { txt, tam: tl } = typeof ln === 'string' ? { txt: ln, tam } : { tam, ...ln };
      const L = nodo(el, `<span class="ln" style="font-size:${tl}px"></span>`);
      for (const tok of txt.split(' ')) {
        const m0 = tok.match(/^([*~]?)(.*?)([*~]?)([,.;:?…]*)$/), cls = { '*': 'l', '~': 'o' }[m0[1]] || '';
        let tw = null;
        if (cada !== null) tw = tPrev + (ws.length ? cada : 0);
        else { const limpio = norm(m0[2]); for (let j = i; j < pal.length; j++) if (norm(pal[j].w) === limpio) { tw = pal[j].t0; i = j + 1; break; } }
        if (tw === null) tw = tPrev + 0.06;
        tPrev = tw;
        ws.push({ w: nodo(L, `<span class="w ${cls}">${m0[2] + m0[4]}</span>`), tw, cls });
      }
    }
    if (sonido) for (const { tw, cls } of ws) this.sfx(tw - 0.02, cls ? 'golpe' : 'tic', cls ? -14 : -22);
    const upd = (t) => {
      const yy = sale === Infinity ? 0 : r(t, sale, sale + 0.3);
      for (const { w, tw, cls } of ws) {
        const k = r(t, tw - 0.05, tw + 0.24), p = cls ? 1 + 0.06 * Math.exp(-(t - tw) * 6) * (t > tw) : 1;
        ver(w, cl(k * 4) * (1 - yy), `translateY(${lerp(34, 0, eo(k)) - 40 * eo(yy)}px) scale(${(lerp(cls ? 1.35 : 1.18, 1, back(k)) * p).toFixed(3)})`);
      }
      el.style.visibility = yy >= 1 ? 'hidden' : 'visible';
    };
    upd.el = el; upd.t0 = ws.length ? ws[0].tw : 0; upd.t1 = ws.length ? ws.at(-1).tw : 0;
    return upd;
  }

  // ---------- 3D ----------
  async cargar3D() {
    this.gl = document.createElement('canvas'); this.gl.width = W; this.gl.height = H;
    const F = this.F = await crearFrasco3D(THREE, { canvas: this.gl, base: MARCA, fondo: false });
    F.sombra.visible = false;
    F.camara.fov = FOV; F.camara.aspect = W / H; F.camara.updateProjectionMatrix();
    this.X = extras3D(THREE, F);
    // un lienzo aparte para el reflejo en el piso
    this.refC = document.createElement('canvas'); this.refC.width = W; this.refC.height = H;
  }
  // coloca un objeto (origen en su base) para que en pantalla su centro quede en (x, y) y mida «alto» píxeles
  // (altoMundo: su alto en cm; el frasco mide 11.5). Vale para la cámara fija sin inclinación.
  colocar(obj, { x, y, alto, altoMundo = 11.5, z = 0 }) {
    const s = alto / (altoMundo * K) * (DIST - z) / DIST;
    obj.scale.setScalar(s);
    const k = K * DIST / (DIST - z);
    obj.position.set((x - W / 2) / k, -(y - H / 2) / k - (altoMundo * s) / 2, z);
    return s;
  }
  // coloca una pieza suelta que cuelga de F.frasco para que su centro (en sus propias coordenadas) quede en el píxel (x, y)
  poner(obj, x, y, { rot = [0, 0, 0], centro = [0, 0, 0], esc = 1 } = {}) {
    const G = this.F.frasco; G.updateMatrixWorld(true);
    obj.rotation.set(...rot); obj.scale.setScalar(esc);
    const v = G.worldToLocal(new THREE.Vector3((x - W / 2) / K, -(y - H / 2) / K, 0));
    obj.position.copy(v).sub(new THREE.Vector3(...centro).multiplyScalar(esc).applyEuler(obj.rotation));
  }
  // mueve el frasco (ya girado y escalado) para que el punto local (lx, ly, lz) caiga en el píxel (x, y)
  apuntar(x, y, [lx, ly, lz] = [0, 0, 0]) {
    const G = this.F.frasco;
    for (let i = 0; i < 3; i++) {
      G.updateMatrixWorld(true); const p = G.localToWorld(new THREE.Vector3(lx, ly, lz)), k = K * DIST / (DIST - p.z);
      G.position.x += (x - W / 2) / k - p.x; G.position.y += -(y - H / 2) / k - p.y;
    }
  }
  // pinta el 3D a pantalla completa en el canvas 2D ctx. preparar(F, X) acomoda objetos y cámara antes de pintar.
  // reflejo: { y: línea del piso en px, k: opacidad } dibuja el reflejo del frasco con un degradado.
  pinta3D(ctx, preparar, { limpiar = true, reflejo = null, camara = null } = {}) {
    const F = this.F, X = this.X;
    X.reiniciar();
    F.camara.position.set(0, 0, DIST); F.camara.up.set(0, 1, 0); F.camara.lookAt(0, 0, 0);
    preparar(F, X);
    if (camara) { F.camara.position.set(...camara.pos); F.camara.lookAt(...camara.mira); }
    F.renderer.render(F.escena, F.camara);
    if (limpiar) ctx.clearRect(0, 0, W, H);
    if (reflejo) {
      const R = this.refC.getContext('2d'); R.clearRect(0, 0, W, H);
      R.save(); R.translate(0, 2 * reflejo.y); R.scale(1, -1); R.drawImage(this.gl, 0, 0); R.restore();
      R.globalCompositeOperation = 'destination-in';
      const g = R.createLinearGradient(0, reflejo.y, 0, reflejo.y + (reflejo.largo || 260));
      g.addColorStop(0, `rgba(0,0,0,${reflejo.k ?? 0.32})`); g.addColorStop(1, 'rgba(0,0,0,0)');
      R.fillStyle = g; R.fillRect(0, reflejo.y, W, H - reflejo.y); R.globalCompositeOperation = 'source-over';
      ctx.drawImage(this.refC, 0, 0);
    }
    ctx.drawImage(this.gl, 0, 0);
  }
  // el frasco completo girando (pedido del cliente: siempre se ve girando). x, y: centro en pantalla; alto en px.
  frasco(ctx, t, { x = 1300, y = 540, alto = 700, giro = -0.75, fase = 0, ry = null, rx = 0, rz = 0, etiquetas = true, tapa = true, reflejo = null, limpiar = true } = {}) {
    this.pinta3D(ctx, (F, X) => {
      this.colocar(F.frasco, { x, y, alto });
      F.frasco.rotation.set(rx, ry ?? giro * t + fase, rz);
      F.etiqueta.visible = etiquetas; F.tapa.visible = tapa;
    }, { limpiar, reflejo: reflejo ? { y: y + alto / 2, ...reflejo } : null });
  }

  // ---------- fondo ----------
  pintarFondo(t, rgb, luz, foco) {
    const c = this.fondo;
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0B0C0E'); g.addColorStop(0.6, '#070708'); g.addColorStop(1, '#040405');
    c.globalCompositeOperation = 'source-over'; c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.globalAlpha = 0.9; c.drawImage(this.reticula, -((t * 7) % 60), 0); c.globalAlpha = 1;
    c.globalCompositeOperation = 'lighter';
    const [R, G, B] = rgb, a = 0.14 * luz * (1 + 0.07 * Math.sin(t * 1.1));
    const rg = c.createRadialGradient(foco[0], foco[1], 0, foco[0], foco[1], 900);
    rg.addColorStop(0, `rgba(${R},${G},${B},${a})`); rg.addColorStop(0.45, `rgba(${R},${G},${B},${a * 0.3})`); rg.addColorStop(1, `rgba(${R},${G},${B},0)`);
    c.fillStyle = rg; c.fillRect(0, 0, W, H);
    const rb = c.createRadialGradient(W / 2, H + 120, 0, W / 2, H + 120, 900);
    rb.addColorStop(0, `rgba(${R},${G},${B},${a * 0.45})`); rb.addColorStop(1, `rgba(${R},${G},${B},0)`);
    c.fillStyle = rb; c.fillRect(0, H / 2, W, H / 2);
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
    const enTr = (i) => { const s = S[i]; if (!s || i === 0) return null; const d = s.op.dtr; const x = r(t, s.t0 - d / 2, s.t0 + d / 2); return (t >= s.t0 - d / 2 && t < s.t0 + d / 2) ? x : null; };
    for (const i of [k, k + 1]) {
      const x = enTr(i); if (x === null) continue;
      const tipo = S[i].op.tr, e = eio(x), bl = Math.sin(Math.PI * x);
      let a = '', b = '', fa = '', fb = '', ma = true, mb = true;
      if (tipo === 'latigo') { a = `translateX(${-W * 0.6 * e}px)`; b = `translateX(${W * 0.6 * (1 - e)}px)`; fa = `blur(${(22 * bl).toFixed(1)}px) opacity(${(1 - e).toFixed(2)})`; fb = `blur(${(22 * bl).toFixed(1)}px) opacity(${e.toFixed(2)})`; }
      else if (tipo === 'sube') { a = `translateY(${-H * 0.4 * e}px)`; b = `translateY(${H * 0.6 * (1 - e)}px)`; fa = `blur(${(16 * bl).toFixed(1)}px) opacity(${(1 - e).toFixed(2)})`; fb = `blur(${(16 * bl).toFixed(1)}px)`; }
      else if (tipo === 'zoom') { a = `scale(${1 + 0.9 * ei(x)})`; b = `scale(${lerp(0.7, 1, eo(x))})`; fa = `blur(${(16 * x).toFixed(1)}px) opacity(${(1 - x).toFixed(2)})`; fb = `blur(${(12 * (1 - x)).toFixed(1)}px) opacity(${x.toFixed(2)})`; }
      else if (tipo === 'funde') { fa = `opacity(${(1 - e).toFixed(2)})`; fb = `opacity(${e.toFixed(2)})`; }
      else { ma = x < 0.5; mb = x >= 0.5; }
      if (ma) vis.set(i - 1, { tr: a, f: fa }); else vis.delete(i - 1);
      if (mb) vis.set(i, { tr: b, f: fb }); else vis.delete(i);
    }
    for (let i = 0; i < S.length; i++) {
      const s = S[i], v = vis.get(i);
      if (!v) { if (s.vista) { s.el.style.display = 'none'; s.vista = false; } continue; }
      if (!s.vista) { s.el.style.display = 'block'; s.vista = true; }
      const lt = t - s.t0, emp = 1 + s.op.empuje * cl(lt / Math.max(1, s.t1 - s.t0)) + (s.op.tr === 'destello' || s.op.tr === 'barra' ? 0.04 * (1 - eo(r(lt, 0, 0.45))) : 0);
      s.el.style.transform = `${v.tr} scale(${emp.toFixed(4)})`;
      s.el.style.filter = v.f || '';
      await s.upd(t, lt, s);
    }
    const s = S[k], prev = S[k - 1], u = eo(r(t, s.t0, s.t0 + 0.6));
    const c0 = TEMAS[(prev || s).op.tema], c1 = TEMAS[s.op.tema], rgb = c0.map((v, j) => Math.round(lerp(v, c1[j], u)));
    const f0 = (prev || s).op.foco, f1 = s.op.foco;
    this.pintarFondo(t, rgb, lerp((prev || s).op.luz, s.op.luz, u), [lerp(f0[0], f1[0], u), lerp(f0[1], f1[1], u)]);
    this.particulas(t, rgb);
    let bar = null;
    for (const z of S) if (z.op.tr === 'barra' && t >= z.t0 - z.op.dtr / 2 && t < z.t0 + z.op.dtr / 2) bar = r(t, z.t0 - z.op.dtr / 2, z.t0 + z.op.dtr / 2);
    if (bar !== null) { this.barridoEl.style.visibility = 'visible'; this.barridoEl.style.transform = `translateX(${lerp(-2900, 2500, eio(bar))}px) skewX(-16deg)`; }
    else this.barridoEl.style.visibility = 'hidden';
    let fl = 0;
    for (const z of S) if (z.op.tr === 'destello') fl = Math.max(fl, 1 - Math.abs(t - z.t0) / 0.15);
    for (const [tz, kz, dz] of this.destellos) fl = Math.max(fl, kz * (1 - Math.abs(t - tz) / dz));
    this.destelloEl.style.opacity = (cl(fl) * 0.8).toFixed(3);
    let sx = 0, sy = 0;
    for (const [tg, kg] of this.golpes) { const v = t - tg; if (v >= 0 && v < 0.5) { const a = kg * Math.exp(-v * 9); sx += a * Math.sin(v * 95); sy += a * Math.cos(v * 77); } }
    this.capas.style.transform = sx || sy ? `translate(${sx.toFixed(1)}px,${sy.toFixed(1)}px)` : '';
    for (const f of this.fijos) f(t, s);
    // leyenda: en las escenas que la piden (producto, etiquetas y cierre); se funde en 0.4 s
    let ley = 0;
    for (const [a, b] of this.leyTramos) ley = Math.max(ley, r(t, a, a + 0.4) * (1 - r(t, b - 0.4, b)));
    ver(this.leyEl, ley, null);
    ver(this.marcaEl, s.op.marca === false ? 0 : 0.92, null);
    this.granoC.putImageData(this.RUIDO[Math.floor(t * 30) % 4], 0, 0);
  }
  // capa fija encima de las escenas (no cambia con los cortes ni con la sacudida); upd(t, escena) en cada cuadro
  fijo(html, upd) { const n = nodo(this.fijosEl, html); if (upd) this.fijos.push(upd); return n; }

  async arrancar() {
    try {
      await document.fonts.ready;
      await Promise.all(['800 40px "Barlow Condensed"', '700 40px "Barlow Condensed"', '400 20px Inter', '600 20px Inter', '700 20px Inter'].map((f) => document.fonts.load(f)));
      await this.cargar3D();
      this.escenas.sort((a, b) => a.t0 - b.t0);
      this.escenas.forEach((s, i) => { s.t1 = this.escenas[i + 1] ? this.escenas[i + 1].t0 : this.DUR; });
      // tramos con leyenda: escenas seguidas que la piden se juntan en uno (la leyenda no parpadea entre ellas)
      this.leyTramos = [];
      for (const s of this.escenas) if (s.op.leyenda) { const u = this.leyTramos.at(-1); if (u && Math.abs(u[1] - s.t0) < 1e-6) u[1] = s.t1; else this.leyTramos.push([s.t0, s.t1]); }
      if (this.leyTramos.length && this.leyTramos.at(-1)[1] === this.DUR) this.leyTramos.at(-1)[1] = this.DUR + 1;
      for (const s of this.escenas) {
        s.el = nodo(this.capas, `<div class="esc" data-id="${s.id}"></div>`);
        s.upd = (await s.crear(s.el, this, s)) || (() => {});
        if (s.t0 > 0 && TR_SONIDO[s.op.tr]) this.sfx(s.t0 - (s.op.tr === 'destello' ? 0.02 : s.op.dtr / 2 + 0.05), TR_SONIDO[s.op.tr], -12);
      }
      await Promise.all([...document.images].map((i) => i.decode().catch(() => {})));
      window.CUES = { duracion: this.DUR, cues: this.cues.sort((a, b) => a.t - b.t), escenas: this.escenas.map((s) => ({ id: s.id, t0: +s.t0.toFixed(3), tema: s.op.tema })) };
      window.renderFrame = (t) => this.renderFrame(t);
      await this.renderFrame(0);
      window.READY = true;
    } catch (err) { console.error('error al iniciar: ' + (err && err.stack || err)); }
  }
}
