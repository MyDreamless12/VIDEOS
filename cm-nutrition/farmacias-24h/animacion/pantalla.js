// Pantalla 16:9 (1920 × 1080, 30 cuadros/s) de la colaboración CM Nutrition × Farmacias 24 Horas.
//
// El video vertical de CM Nutrition va tal cual en el centro (608 × 1080, de x = 656 a 1264): no lo pinta esta página,
// lo encima producir.sh con ffmpeg hasta el corte. Esta página pinta todo lo demás:
//   - durante el video: a la izquierda el logotipo de CM Nutrition, el frasco 3D girando (pedido del cliente: el frasco
//     siempre gira) y el nombre del producto; a la derecha «Disponible en», la placa blanca con el logo de Farmacias
//     24 Horas (el logo a color elegido para los videos, sobre blanco) y tres datos de la etiqueta;
//   - en el corte: el último cuadro del video (cuadros/<id>.png) se aleja y se apaga, el frasco y las placas se acomodan
//     y entra el cierre a pantalla completa, sincronizado con la voz: «Encuéntrala en Farmacias 24 Horas: sesenta
//     porciones, por solo doscientos veinticinco pesos», con la leyenda de suplemento alimenticio.
// Tiempos en window.VIDEOS[window.VID] (datos.js, lo escribe preparar.py). render_video.js llama a window.renderFrame(t).
import * as THREE from 'three';
import { crearFrasco3D } from '../../marca/frasco3d.js';
import { cl, r, lerp, eo, eio, back, azar, ver, nodo, norm } from '../../serie-creatina/comun/motor.js';

const W = 1920, H = 1080, VX = 656, VW = 608;
const MARCA = '../../marca/', LOGOS = '../../../marca/logos/';
const D = window.VIDEOS[window.VID];
const T0 = D.corte, A0 = D.a0, DUR = D.dur;
window.DURACION = DUR;
const P = (w, n = 1) => { let k = 0; for (const p of D.palabras) if (norm(p.w) === norm(w) && ++k === n) return p; console.error('falta la palabra', w); return D.palabras[0]; };
const tFar = P('Farmacias').t0, tSes = P('sesenta').t0, tPor = P('por').t0, tDos = P('doscientos').t0, tPes = P('pesos').t1;

// Dos acomodos: durante el video (paneles) y el cierre. k va de 0 a 1 en la transición.
const PANEL = { logo: { cx: 328, cy: 128, s: 1 }, frasco: { cx: 328, cy: 528, alto: 480 }, placa: { cx: 1592, cy: 340, s: 0.735 } };
const CIERRE = { logo: { cx: 560, cy: 112, s: 0.9 }, frasco: { cx: 560, cy: 560, alto: 600 }, placa: { cx: 1420, cy: 330, s: 1 } };
const kTr = (t) => eio(r(t, T0 + 0.12, T0 + 1.05));
const L = (a, b, k) => lerp(a, b, k);

// ---------- DOM ----------
const E = document.getElementById('escena');
const lienzo = (id) => { const c = document.createElement('canvas'); c.id = id; c.width = W; c.height = H; E.appendChild(c); return c.getContext('2d'); };
const ctx = lienzo('fondo');
const bordeI = nodo(E, '<div class="borde"></div>', `left:${VX - 4}px`);
const bordeD = nodo(E, '<div class="borde"></div>', `left:${VX + VW}px`);
const logo = nodo(E, `<img src="${MARCA}logo-cm-nutrition.svg" style="width:400px;height:auto">`);
const prod = nodo(E, '<div id="prod" class="bc">Creatina <span class="lima">monohidratada</span><small>300 g · SIN SABOR</small></div>', 'left:28px;top:878px');
const disp = nodo(E, '<div id="disp" class="bc">Disponible en</div>', 'left:1292px;top:152px');
const placa = nodo(E, `<div id="placa"><div class="aro"></div><img src="${LOGOS}logo-1-color-recortado.png" alt="Farmacias 24 Horas"></div>`);
const aro = placa.querySelector('.aro');
const CHIPS = [['60', 'PORCIONES', 'de 5 g cada una'], ['1', 'INGREDIENTE', 'creatina monohidratada'], ['99.5%', 'PUREZA', 'HPLC, por lote']]
  .map(([n, t, s], i) => nodo(E, `<div class="chip"><div class="n">${n}</div><div class="t">${t}<small>${s}</small></div></div>`, `left:1357px;top:${526 + i * 130}px`));
const cong = nodo(E, `<img id="cong" src="cuadros/${window.VID}.png">`, `left:${VX}px;top:0`);
const encu = nodo(E, '<div id="encu" class="bc">Encuéntrala <span class="lima">en</span></div>', 'left:970px;top:86px');
const porc = nodo(E, '<div id="porc" class="bc"><span class="n">60</span><span class="t">porciones</span></div>', 'left:970px;top:528px');
const porcSub = nodo(E, '<div id="porcSub">de 5 g cada una · bote de 300 g</div>', 'left:970px;top:668px');
const precio = nodo(E, '<div id="precio"><div id="porSolo" class="bc">Por<br>solo</div><div id="cifra" class="bc">$225</div></div>', 'left:970px;top:724px');
const porSolo = precio.querySelector('#porSolo'), cifra = precio.querySelector('#cifra');
const leyenda = nodo(E, '<div id="leyenda"><b>SUPLEMENTO ALIMENTICIO.</b> Este producto no es un medicamento. El consumo de este producto es responsabilidad de quien lo recomienda y de quien lo usa.</div>', 'left:210px;top:1008px');
const fx = lienzo('fx');
const destello = nodo(E, '<div id="destello"></div>');
for (const el of [cong, encu, porc, porcSub, porSolo, cifra, leyenda]) ver(el, 0);

// retícula del fondo (como la serie), con brillo hacia el centro
const ret = document.createElement('canvas'); ret.width = W; ret.height = H + 60;
{
  const c = ret.getContext('2d');
  for (let x = 0; x <= W; x += 60) { c.fillStyle = x % 300 === 0 ? 'rgba(255,255,255,.07)' : 'rgba(255,255,255,.035)'; c.fillRect(x, 0, 1.5, H + 60); }
  for (let y = 0; y <= H + 60; y += 60) { c.fillStyle = y % 300 === 0 ? 'rgba(255,255,255,.07)' : 'rgba(255,255,255,.035)'; c.fillRect(0, y, W, 1.5); }
  c.globalCompositeOperation = 'destination-in';
  const m = c.createRadialGradient(W / 2, H / 2, 200, W / 2, H / 2, 1250); m.addColorStop(0, 'rgba(0,0,0,1)'); m.addColorStop(1, 'rgba(0,0,0,.15)');
  c.fillStyle = m; c.fillRect(0, 0, W, H + 60);
}

// ---------- frasco 3D (lienzo propio; se pinta en el fondo con su reflejo en el piso) ----------
const GW = 900, GH = 1200, FRAC = 0.599;            // el frasco ocupa ~60 % del alto del lienzo 3D (misma cámara que la serie)
const gl = document.createElement('canvas'); gl.width = GW; gl.height = GH;
const refl = document.createElement('canvas'); refl.width = GW; refl.height = GH; const rc = refl.getContext('2d');
let F = null;
const BASE = GH / 2 + FRAC * GH / 2 + 6;              // dónde queda la base del frasco en el lienzo 3D
function frasco(t, { cx, cy, alto }) {
  F.frasco.rotation.set(0, -0.9 * t, 0);              // gira siempre, como en la serie
  F.render();
  const s = alto / (FRAC * GH), dw = GW * s, dh = GH * s, x = cx - dw / 2, y = cy - dh / 2;
  const yb = y + BASE * s;
  // sombra y aro de luz en el piso
  ctx.save();
  const sg = ctx.createRadialGradient(cx, yb, 0, cx, yb, alto * 0.62);
  sg.addColorStop(0, 'rgba(0,0,0,.75)'); sg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = sg; ctx.setTransform(1, 0, 0, 0.2, 0, yb * 0.8); ctx.beginPath(); ctx.arc(cx, yb, alto * 0.62, 0, Math.PI * 2); ctx.fill();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.strokeStyle = 'rgba(212,255,63,.85)'; ctx.lineWidth = 4; ctx.shadowColor = 'rgba(212,255,63,.9)'; ctx.shadowBlur = 24;
  ctx.beginPath(); ctx.ellipse(cx, yb + 4, alto * 0.47, alto * 0.075, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
  // reflejo: el frasco volteado sobre su base, que se desvanece hacia abajo
  rc.setTransform(1, 0, 0, 1, 0, 0); rc.globalCompositeOperation = 'source-over'; rc.clearRect(0, 0, GW, GH);
  rc.setTransform(1, 0, 0, -1, 0, 2 * BASE); rc.drawImage(gl, 0, 0); rc.setTransform(1, 0, 0, 1, 0, 0);
  rc.globalCompositeOperation = 'destination-in';
  const g = rc.createLinearGradient(0, BASE, 0, BASE + 260); g.addColorStop(0, 'rgba(0,0,0,.3)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  rc.fillStyle = g; rc.fillRect(0, 0, GW, GH);
  ctx.drawImage(refl, x, y, dw, dh);
  ctx.drawImage(gl, x, y, dw, dh);
}

// ---------- chispas del precio ----------
const CHISPAS = (() => { const q = azar(225), ps = []; for (let i = 0; i < 38; i++) { const a = q() * Math.PI * 2, v = 500 + 900 * q(); ps.push({ vx: Math.cos(a) * v, vy: Math.sin(a) * v * 0.7, r: 2 + q() * 4, vida: 0.45 + 0.4 * q() }); } return ps; })();
function chispas(t, t0, x, y) {
  const u = t - t0; if (u < 0 || u > 1) return;
  fx.save(); fx.globalCompositeOperation = 'lighter';
  for (const p of CHISPAS) {
    const k = u / p.vida; if (k >= 1) continue;
    const d = 1 - Math.pow(1 - k, 2.2);
    fx.fillStyle = `rgba(212,255,63,${(1 - k) * 0.9})`;
    fx.beginPath(); fx.arc(x + p.vx * d * p.vida, y + p.vy * d * p.vida + 120 * k * k, p.r * (1 - k * 0.5), 0, Math.PI * 2); fx.fill();
  }
  fx.restore();
}

// ---------- cuadro ----------
const pone = (el, cx, cy, s = 1, o = 1, extra = '') => { el.style.left = '0px'; el.style.top = '0px'; ver(el, o, `translate(${cx - el.offsetWidth / 2}px,${cy - el.offsetHeight / 2}px) scale(${s})${extra}`); };
function renderFrame(t) {
  const k = kTr(t);
  // fondo: degradado, retícula que se desliza y brillos (lima detrás del frasco, blanco suave detrás de la placa)
  ctx.globalCompositeOperation = 'source-over';
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0C0D10'); g.addColorStop(0.6, '#070708'); g.addColorStop(1, '#040405');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.globalAlpha = 0.9; ctx.drawImage(ret, 0, -((t * 9) % 60)); ctx.globalAlpha = 1;
  const fr = { cx: L(PANEL.frasco.cx, CIERRE.frasco.cx, k), cy: L(PANEL.frasco.cy, CIERRE.frasco.cy, k), alto: L(PANEL.frasco.alto, CIERRE.frasco.alto, k) };
  const pl = { cx: L(PANEL.placa.cx, CIERRE.placa.cx, k), cy: L(PANEL.placa.cy, CIERRE.placa.cy, k), s: L(PANEL.placa.s, CIERRE.placa.s, k) };
  ctx.globalCompositeOperation = 'lighter';
  const a = 0.17 * (1 + 0.08 * Math.sin(t * 1.3));
  const rg = ctx.createRadialGradient(fr.cx, fr.cy, 0, fr.cx, fr.cy, fr.alto * 1.25);
  rg.addColorStop(0, `rgba(212,255,63,${a})`); rg.addColorStop(0.45, `rgba(212,255,63,${a * 0.3})`); rg.addColorStop(1, 'rgba(212,255,63,0)');
  ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
  const rb = ctx.createRadialGradient(pl.cx, pl.cy, 0, pl.cx, pl.cy, 620 * pl.s);
  rb.addColorStop(0, 'rgba(150,190,255,.10)'); rb.addColorStop(1, 'rgba(150,190,255,0)');
  ctx.fillStyle = rb; ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'source-over';
  frasco(t, fr);
  // viñeta
  const v = ctx.createRadialGradient(W / 2, H / 2, 500, W / 2, H / 2, 1150); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.55)');
  ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);

  // paneles (se van en la transición)
  const sal = 1 - eo(r(t, T0, T0 + 0.45));
  ver(bordeI, sal); ver(bordeD, sal);
  pone(prod, 328, 922, 1, sal, ` translateY(${30 * (1 - sal)}px)`);
  ver(disp, sal, `translateY(${-20 * (1 - sal)}px)`);
  CHIPS.forEach((c, i) => { const o = 1 - eo(r(t, T0 + i * 0.05, T0 + 0.4 + i * 0.05)); ver(c, o, `translateX(${60 * (1 - o)}px)`); });
  pone(logo, L(PANEL.logo.cx, CIERRE.logo.cx, k), L(PANEL.logo.cy, CIERRE.logo.cy, k), L(PANEL.logo.s, CIERRE.logo.s, k));
  // la placa de Farmacias 24 Horas: late cuando la voz dice «Farmacias»
  const lat = r(t, tFar - 0.05, tFar + 0.45), pulso = lat > 0 && lat < 1 ? Math.sin(Math.PI * lat) : 0;
  pone(placa, pl.cx, pl.cy, pl.s * (1 + 0.06 * pulso));
  aro.style.opacity = (pulso > 0 ? Math.max(pulso, 0) : 0) * 0.95 + (t > tFar + 0.45 ? 0.35 * cl((t - tFar - 0.45) / 0.4) : 0);

  // el último cuadro del video se aleja y se apaga
  if (t >= T0 - 1e-3) {                              // tolerancia: el corte es un cuadro exacto (n / 30)
    const u = r(t, T0, T0 + 0.6);
    ver(cong, 1 - eo(u), `scale(${lerp(1, 0.84, eo(u))})`);
    cong.style.filter = `blur(${(8 * eo(u)).toFixed(2)}px) brightness(${(1 - 0.35 * u).toFixed(3)})`;
  } else ver(cong, 0);
  const dst = r(t, T0 + 0.05, T0 + 0.5);
  destello.style.opacity = (dst > 0 && dst < 1 ? Math.sin(Math.PI * dst) * 0.5 : 0).toFixed(3);

  // cierre: entra cada cosa con su palabra
  const ent = (el, t0, cx, cy, desde = 1.35, d = 0.32) => { const x = r(t, t0, t0 + d); pone(el, cx, cy, lerp(desde, 1, back(x)), cl(x * 3.5)); };
  ent(encu, A0 - 0.08, 1420, 128, 1.25);
  ent(porc, tSes - 0.04, 1420, 590, 1.5);
  ent(porcSub, tSes + 0.25, 1420, 690, 1.1);
  const xs = r(t, tPor - 0.04, tPor + 0.26); ver(porSolo, cl(xs * 3.5), `translateX(${lerp(-40, 0, eo(xs))}px)`);
  const xc = r(t, tDos - 0.04, tDos + 0.34);
  ver(cifra, cl(xc * 4), `scale(${lerp(1.9, 1, back(xc, 2.2)).toFixed(3)})`);
  pone(precio, 1420, 830, 1, 1);
  const xl = r(t, T0 + 0.5, T0 + 0.9); pone(leyenda, 960, 1040, 1, eo(xl));

  fx.clearRect(0, 0, W, H);
  chispas(t, tDos + 0.06, 1525, 840);
}

(async () => {
  F = await crearFrasco3D(THREE, { canvas: gl, base: MARCA, fondo: false });
  F.sombra.visible = false;
  F.camara.fov = 20; F.camara.aspect = GW / GH; F.camara.updateProjectionMatrix();
  F.camara.position.set(0, 10.5, 53); F.camara.lookAt(0, 5.75, 0);
  await document.fonts.ready;
  await Promise.all([...document.images].map((i) => i.complete ? null : new Promise((ok) => { i.onload = ok; i.onerror = ok; })));
  window.renderFrame = renderFrame;
  renderFrame(0);
  window.READY = true;
})();
