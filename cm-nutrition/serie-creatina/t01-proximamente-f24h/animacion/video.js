// T01 · Teaser «Próximamente en Farmacias 24 Horas» (redes, 9:16). Idea 1 que eligió el cliente (29 dic 2026):
// un anaquel de Farmacias 24 Horas con un hueco «APARTADO»; cae el frasco girando, aparece la etiqueta de precio ($250)
// y cierra con «Espérala muy pronto en Farmacias 24 Horas» y «Guárdalo para cuando llegue».
//
// Todo el anaquel es una sola toma: va en una capa fija (M.fijo) con su propia cámara (acercamiento y sacudida). Las dos
// escenas del motor quedan vacías y solo marcan las secciones de la música: «gancho» (intro filtrada) y «final» (desde que
// aterriza el frasco, con platillo y el motivo completo).
// La versión con voz DULA PRO (../../t01-proximamente-f24h-dula/) usa este mismo archivo con sus propios tiempos (datos.js).
import { Motor, nodo, ver, entra, r, cl, lerp, eo, eio, back, azar, W, H } from '../../comun/motor.js';
import { icono } from '../../comun/iconos.js';

const M = new Motor({ cola: 1.2 });
const P = (e, w, n) => M.P(e, w, n);
const F24H = '../../../../marca/logos/';
const LIMA = '212,255,63';

// ---------- tiempos (de la voz) ----------
const tCre = P('producto', 'creatina');
const tCae = tCre - 0.4, tAt = tCre + 0.02;           // el frasco cae y aterriza cuando empieza «Creatina»
const tMono = P('producto', 'monohidratada'), tCM = P('producto', 'cm'), t60 = P('producto', '60'), tPre = P('producto', '250');
const tDue = P('gancho', 'dueno'), tFar0 = P('gancho', 'farmacias');
const tEsp = P('pronto', 'esperala'), tPro = P('pronto', 'pronto'), tFar = P('pronto', 'farmacias');
const tGu = P('cierre', 'guardalo');

// ---------- geometría del anaquel (coordenadas del «mundo», antes de la cámara) ----------
const BASE = 1150;                     // repisa donde se para el frasco
const JAR = { cx: 540, alto: 470 };
const FOCO = [540, 900];               // punto fijo del acercamiento

M.escena('gancho', 0, { tr: 'corte', subs: false, luz: 0.9, empuje: 0 }, () => null);
M.escena('final', tAt, { tr: 'corte', subs: false, luz: 1.25, empuje: 0 }, () => null);
M.leyenda(tAt + 0.5);
M.leyEl.style.top = '1566px';

// productos genéricos, sin marca ni texto (solo siluetas de farmacia)
function producto({ x, w, h, base, tipo, c, b }) {
  const y = base - h;
  if (tipo === 'caja') return `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${c}"/>
    <rect x="${x}" y="${y + h * 0.36}" width="${w}" height="${h * 0.2}" fill="${b}"/>
    <circle cx="${x + w / 2}" cy="${y + h * 0.19}" r="${w * 0.13}" fill="${b}" opacity=".85"/>
    <rect x="${x + w * 0.2}" y="${y + h * 0.66}" width="${w * 0.6}" height="7" rx="3.5" fill="#000" opacity=".16"/>
    <rect x="${x + w * 0.2}" y="${y + h * 0.66 + 16}" width="${w * 0.42}" height="7" rx="3.5" fill="#000" opacity=".12"/>
    <rect x="${x + w * 0.8}" y="${y}" width="${w * 0.2}" height="${h}" rx="7" fill="#000" opacity=".2"/>
    <rect x="${x + 4}" y="${y + 3}" width="${w - 8}" height="4" rx="2" fill="#fff" opacity=".35"/></g>`;
  const cu = h * 0.2, cw = w * 0.56;   // frasco con tapa
  return `<g><rect x="${x + (w - cw) / 2}" y="${y}" width="${cw}" height="${cu}" rx="6" fill="${b}"/>
    <rect x="${x}" y="${y + cu - 4}" width="${w}" height="${h - cu + 4}" rx="${w * 0.2}" fill="${c}"/>
    <rect x="${x}" y="${y + h * 0.42}" width="${w}" height="${h * 0.3}" fill="${b}" opacity=".9"/>
    <rect x="${x + w * 0.18}" y="${y + h * 0.52}" width="${w * 0.64}" height="7" rx="3.5" fill="#fff" opacity=".5"/>
    <rect x="${x + w * 0.76}" y="${y + cu}" width="${w * 0.24}" height="${h - cu}" rx="${w * 0.12}" fill="#000" opacity=".2"/>
    <rect x="${x + w * 0.12}" y="${y + cu + 10}" width="7" height="${h * 0.6}" rx="3.5" fill="#fff" opacity=".3"/></g>`;
}
const ARRIBA = [
  { x: -90, w: 160, h: 300, tipo: 'caja', c: '#E9EDF1', b: '#8FB0D4' },
  { x: 82, w: 116, h: 360, tipo: 'frasco', c: '#F2F2F0', b: '#9CCFB8' },
  { x: 210, w: 112, h: 250, tipo: 'caja', c: '#D5CCE8', b: '#F4F1FA' },
  { x: 762, w: 120, h: 280, tipo: 'caja', c: '#F0D9C8', b: '#FFFFFF' },
  { x: 894, w: 118, h: 380, tipo: 'frasco', c: '#DCE8F3', b: '#5F8FC4' },
  { x: 1026, w: 170, h: 320, tipo: 'caja', c: '#F3F3F3', b: '#E07B7B' },
].map((p) => ({ ...p, base: BASE }));
const ABAJO = [
  { x: -60, w: 210, h: 420, tipo: 'caja', c: '#DCE8F3', b: '#FFFFFF' },
  { x: 166, w: 140, h: 470, tipo: 'frasco', c: '#F3F3F3', b: '#8FB0D4' },
  { x: 322, w: 190, h: 380, tipo: 'caja', c: '#BFE3D6', b: '#F7FFFB' },
  { x: 528, w: 150, h: 450, tipo: 'frasco', c: '#F0D9C8', b: '#C98E6B' },
  { x: 694, w: 176, h: 400, tipo: 'caja', c: '#E9EDF1', b: '#9C8FD0' },
  { x: 886, w: 132, h: 460, tipo: 'frasco', c: '#D5CCE8', b: '#FFFFFF' },
  { x: 1034, w: 190, h: 410, tipo: 'caja', c: '#F3F3F3', b: '#7FB8A0' },
].map((p) => ({ ...p, base: 1760 }));
const etiquetas = (lst, y) => lst.map((p) => `<g transform="translate(${p.x + p.w / 2 - 38},${y})"><rect width="76" height="24" rx="3" fill="#E8ECEF" opacity=".9"/>
  <rect x="8" y="7" width="40" height="4" rx="2" fill="#8a9098"/><rect x="8" y="14" width="26" height="4" rx="2" fill="#a9aeb5"/></g>`).join('');

M.fijo('<div id="t01" class="capa"></div>', null);
const ROOT = document.getElementById('t01');
const MUNDO = nodo(ROOT, '<div class="capa" style="transform-origin:540px 900px"></div>');
const PANT = nodo(ROOT, '<div class="capa"></div>');

// fondo del anaquel: panel perforado, cabecera, repisas y productos
nodo(MUNDO, `<svg class="abs" style="left:-140px;top:0" width="1360" height="2140" viewBox="-140 0 1360 2140">
  <defs>
    <pattern id="peg" width="36" height="36" patternUnits="userSpaceOnUse"><rect width="36" height="36" fill="#121418"/><circle cx="18" cy="18" r="3.2" fill="#060708"/></pattern>
    <linearGradient id="cab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22262c"/><stop offset=".5" stop-color="#15181c"/><stop offset="1" stop-color="#0d0f12"/></linearGradient>
    <linearGradient id="met" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4f57"/><stop offset=".18" stop-color="#2c3036"/><stop offset="1" stop-color="#15171b"/></linearGradient>
    <linearGradient id="somb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".7"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
    <linearGradient id="osc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset=".3" stop-color="#000" stop-opacity=".62"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></linearGradient>
    <linearGradient id="haz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset="1" stop-color="#fff" stop-opacity=".02"/></linearGradient>
    <radialGradient id="piso"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
  </defs>
  <rect x="-140" y="420" width="1360" height="1720" fill="url(#peg)"/>
  <rect x="-140" y="640" width="1360" height="70" fill="url(#somb)"/>
  <polygon class="haz" points="430,612 650,612 790,${BASE} 290,${BASE}" fill="url(#haz)"/>
  <ellipse class="piso" cx="540" cy="${BASE - 6}" rx="330" ry="40" fill="url(#piso)"/>
  <g style="filter:brightness(.58) saturate(.75)">${ARRIBA.map(producto).join('')}${ABAJO.map(producto).join('')}</g>
  <rect x="-140" y="${BASE}" width="1360" height="50" fill="url(#met)"/>
  <rect x="-140" y="${BASE + 16}" width="1360" height="30" fill="#30343b"/>
  <rect x="-140" y="${BASE}" width="1360" height="2" fill="#7a808a" opacity=".7"/>
  <g style="filter:brightness(.7)">${etiquetas(ARRIBA, BASE + 19)}</g>
  <rect x="-140" y="${BASE + 50}" width="1360" height="60" fill="url(#somb)"/>
  <rect x="-140" y="1760" width="1360" height="50" fill="url(#met)"/>
  <rect x="-140" y="${BASE + 50}" width="1360" height="${2140 - BASE - 50}" fill="url(#osc)"/>
  <rect x="-140" y="420" width="1360" height="196" fill="url(#cab)"/>
  <rect x="-140" y="420" width="1360" height="2" fill="#5a6069" opacity=".8"/>
  <rect x="-140" y="606" width="1360" height="6" fill="#D4FF3F" style="filter:drop-shadow(0 0 10px rgba(212,255,63,.9))"/>
  <rect x="-140" y="612" width="1360" height="30" fill="url(#met)"/>
</svg>`);
const HAZ = MUNDO.querySelector('.haz'), PISO = MUNDO.querySelector('.piso');

// hueco apartado: contorno punteado que brilla
const HUECO = nodo(MUNDO, `<svg class="abs" style="left:0;top:0;filter:drop-shadow(0 0 14px rgba(212,255,63,.75))" width="1080" height="1920" viewBox="0 0 1080 1920">
  <rect x="338" y="664" width="404" height="478" rx="18" fill="rgba(212,255,63,.05)" stroke="#D4FF3F" stroke-width="5" stroke-dasharray="24 16"/></svg>`);
const HUECOr = HUECO.querySelector('rect');
const HALO = nodo(MUNDO, `<div class="abs" style="left:190px;top:560px;width:700px;height:700px;border-radius:50%;
  background:radial-gradient(circle,rgba(212,255,63,.34) 0,rgba(212,255,63,.1) 42%,rgba(212,255,63,0) 70%)"></div>`);
const SOMBRA = nodo(MUNDO, `<div class="abs" style="left:360px;top:${BASE - 22}px;width:360px;height:40px;border-radius:50%;background:radial-gradient(closest-side,rgba(0,0,0,.75),rgba(0,0,0,0))"></div>`);
// cabecera con el logo de Farmacias 24 Horas
const PLACA = nodo(MUNDO, `<div id="placa"><img src="${F24H}logo-1-color-recortado.png"><div class="aro"></div></div>`);
const ARO = PLACA.querySelector('.aro');
// frasco 3D y partículas (polvo y chispas al aterrizar)
const cv = nodo(MUNDO, `<canvas class="abs" width="${W}" height="${H}" style="left:0;top:0"></canvas>`), ctx = cv.getContext('2d');
const APARTADO = nodo(MUNDO, '<div id="apartado"><span>APARTADO</span></div>');
const PROX = nodo(MUNDO, '<div id="proximo"><span>PRÓXIMAMENTE</span></div>');
// etiqueta de precio que cuelga de la repisa
const PRECIO = nodo(MUNDO, `<div id="precio"><div class="gancho"></div><div class="tira">CM NUTRITION · 300 g · SIN SABOR</div>
  <div class="cuerpo"><div class="porc"><div class="n">60</div><div class="t">porciones<small>de 5 g cada una</small></div></div>
  <div class="pre"><b>$???</b><div class="brillo"></div></div></div></div>`);
const PORCn = PRECIO.querySelector('.porc .n'), PORCt = PRECIO.querySelector('.porc .t'), PREb = PRECIO.querySelector('.pre b'), BRILLO = PRECIO.querySelector('.brillo');

// textos en pantalla (no se mueven con la cámara)
const titG = M.titular(PANT, 'gancho', [{ txt: 'ESTE LUGAR', tam: 110 }, { txt: 'YA TIENE *DUEÑO*', tam: 132 }], { top: 150, sale: tCae });
const TITP = nodo(PANT, `<div class="cen bc" style="top:158px;line-height:.9"><div class="a" style="font-size:112px;color:#fff;text-shadow:0 10px 30px rgba(0,0,0,.6)">CREATINA</div>
  <div class="b" style="font-size:80px;color:#D4FF3F;letter-spacing:.06em;text-shadow:0 0 30px rgba(212,255,63,.5)">MONOHIDRATADA</div></div>`);
const TPa = TITP.querySelector('.a'), TPb = TITP.querySelector('.b');
const titE = M.titular(PANT, 'pronto', [{ txt: 'ESPÉRALA', tam: 106 }, { txt: 'MUY *PRONTO*', tam: 136 }], { top: 146 });
const CTA = nodo(PANT, `<div id="cta">${icono('guardar', { tam: 96, color: '#0B0B0B', grosor: 8, brillo: false })}
  <div class="bc">GUÁRDALO<div>PARA CUANDO LLEGUE</div></div></div>`);

// partículas del aterrizaje
const q = azar(41);
const POLVO = Array.from({ length: 46 }, () => { const lado = q() < 0.5 ? -1 : 1; return { x: 540 + lado * (60 + q() * 110), vx: lado * (120 + q() * 520), vy: -(40 + q() * 170), s: 4 + q() * 10, v: 0.6 + q() * 0.6 }; });
const CHISPAS = Array.from({ length: 30 }, () => { const a = -Math.PI / 2 + (q() - 0.5) * 2.6, v = 400 + q() * 900; return { vx: Math.cos(a) * v, vy: Math.sin(a) * v, s: 2 + q() * 3.5, v: 0.45 + q() * 0.4 }; });
const CHISPAS2 = Array.from({ length: 26 }, () => { const a = q() * Math.PI * 2, v = 300 + q() * 700; return { vx: Math.cos(a) * v, vy: Math.sin(a) * v, s: 2 + q() * 3, v: 0.4 + q() * 0.4 }; });
function particulas(t) {
  const u = t - tAt;
  if (u > 0 && u < 1.3) {
    for (const p of POLVO) {
      const k = u / p.v; if (k > 1) continue;
      const d = 1 - Math.exp(-u * 4), x = p.x + p.vx * d / 4, y = BASE - 8 + p.vy * d / 4 + 90 * u * u;
      ctx.fillStyle = `rgba(200,205,212,${(0.5 * (1 - k)).toFixed(3)})`; ctx.beginPath(); ctx.arc(x, y, p.s * (1 + k * 1.6), 0, 6.283); ctx.fill();
    }
    for (const p of CHISPAS) {
      const k = u / p.v; if (k > 1) continue;
      const d = 1 - Math.exp(-u * 3.4), x = 540 + p.vx * d / 3.4, y = BASE - 20 + p.vy * d / 3.4 + 300 * u * u;
      ctx.fillStyle = `rgba(${LIMA},${(1 - k).toFixed(3)})`; ctx.beginPath(); ctx.arc(x, y, p.s * (1 - 0.5 * k), 0, 6.283); ctx.fill();
    }
  }
  const w = t - tPre;     // chispas alrededor del precio
  if (w > 0 && w < 1) for (const p of CHISPAS2) {
    const k = w / p.v; if (k > 1) continue;
    const d = 1 - Math.exp(-w * 3.4), x = 715 + p.vx * d / 3.4, y = 1334 + p.vy * d / 3.4 + 200 * w * w;
    ctx.fillStyle = `rgba(${LIMA},${(1 - k).toFixed(3)})`; ctx.beginPath(); ctx.arc(x, y, p.s * (1 - 0.5 * k), 0, 6.283); ctx.fill();
  }
}

// ---------- efectos de sonido (los tics y golpes de los titulares los pone M.titular) ----------
M.sfx(tDue, 'brillo', -12);
M.sfx(tCae - 0.05, 'caida', -6, { d: 0.45 }); M.sfx(tCae, 'whoosh', -10);
M.sfx(tAt, 'impacto', -3); M.sfx(tAt, 'subgrave', -6); M.sfx(tAt + 0.03, 'swing', -11, { d: 0.5 });
M.golpe(tAt, 16); M.destello(tAt, 0.35, 0.07);
M.sfx(tMono - 0.05, 'tic', -14);
M.sfx(tCM - 0.12, 'papel', -10); M.sfx(tCM - 0.02, 'clic', -12);
M.sfx(t60 - 0.05, 'pop', -8);
M.sfx(tPre - 0.03, 'impacto', -5); M.sfx(tPre + 0.02, 'moneda', -8); M.golpe(tPre, 8);
M.sfx(tEsp - 0.4, 'whoosh', -11);
M.sfx(tPro - 0.05, 'boing', -9);
M.sfx(tFar0, 'ding', -15); M.sfx(tFar, 'ding', -10); M.sfx(tFar + 0.1, 'brillo', -13);
M.sfx(tGu - 0.1, 'whoosh', -12); M.sfx(tGu + 0.15, 'pop', -8);
const SACUDIDAS = [[tAt, 16], [tPre, 8]];

M.fijos.push((t) => {
  // cámara: acercamiento lento en el gancho, golpe al aterrizar, se acerca al frasco y se aleja para el cierre
  const sG = lerp(1, 1.04, eio(r(t, 0, tCae)));
  const sP = 0.09 * eio(r(t, tAt + 0.15, tAt + 1.6));
  const punch = t > tAt ? 0.025 * Math.exp(-(t - tAt) * 7) : 0;
  const s = lerp(sG + sP, 1, eio(r(t, tEsp - 0.4, tEsp + 0.5))) - 0.08 * eio(r(t, tGu - 0.5, tGu + 0.4)) + punch;
  let sx = 0, sy = 0;
  for (const [tg, kg] of SACUDIDAS) { const v = t - tg; if (v >= 0 && v < 0.5) { const a = kg * Math.exp(-v * 9); sx += a * Math.sin(v * 95); sy += a * Math.cos(v * 77); } }
  MUNDO.style.transform = `translate(${sx.toFixed(1)}px,${sy.toFixed(1)}px) scale(${s.toFixed(4)})`;

  // hueco apartado: el contorno corre y late; se apaga cuando llega el frasco
  const latido = 0.75 + 0.25 * Math.sin(t * 5) + 0.6 * Math.exp(-Math.max(0, t - tDue) * 4) * (t > tDue);
  HUECOr.setAttribute('stroke-dashoffset', (-t * 40).toFixed(1));
  ver(HUECO, cl(latido) * (1 - r(t, tAt - 0.05, tAt + 0.25)), null);
  HAZ.setAttribute('opacity', (0.8 + 0.2 * Math.sin(t * 7.3) * Math.sin(t * 3.1)).toFixed(3));
  PISO.setAttribute('opacity', lerp(0.7, 1, r(t, tAt, tAt + 0.4)).toFixed(3));

  // letrero «APARTADO»: se mece, brinca en «dueño» y sale volando con el golpe del frasco
  {
    const u = r(t, tAt, tAt + 0.85);
    const hop = t > tDue ? 34 * Math.exp(-(t - tDue) * 5) * Math.abs(Math.sin((t - tDue) * 12)) : 0;
    const x = 620 * u, y = -hop - 460 * u + 760 * u * u, rot = 1.6 * Math.sin(t * 2.3) * (1 - u) + 420 * eo(u);
    ver(APARTADO, 1 - r(u, 0.65, 1), `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${rot.toFixed(1)}deg)`);
  }

  // frasco: cae girando rápido, rebota y se queda girando en su lugar
  const kc = r(t, tCae, tAt);
  if (t >= tCae) {
    const rebote = t > tAt ? 30 * Math.exp(-(t - tAt) * 8) * Math.abs(Math.sin((t - tAt) * 16)) : 0;
    const base = lerp(-80, BASE, kc * kc) - rebote;
    M.frasco(ctx, t, { cx: JAR.cx, cy: base - JAR.alto / 2, alto: JAR.alto, ry: -0.9 * t + 9 * (1 - eo(r(t, tCae, tAt + 1.5))), rz: 0.14 * (1 - kc), rx: 0.03 * Math.sin(t * 1.3) });
  } else ctx.clearRect(0, 0, W, H);
  particulas(t);
  ver(SOMBRA, kc * kc, `scaleX(${lerp(0.4, 1, kc).toFixed(3)})`);
  ver(HALO, eo(r(t, tAt, tAt + 0.6)) * (0.85 + 0.15 * Math.sin(t * 2)), null);

  // cabecera: el aro del logo late cuando la voz dice «Farmacias»
  {
    const a = Math.max(Math.exp(-Math.max(0, t - tFar0) * 3) * (t > tFar0 - 0.05), Math.exp(-Math.max(0, t - tFar) * 2.2) * (t > tFar - 0.05));
    ver(ARO, a, `scale(${lerp(1.12, 1, cl(a)).toFixed(3)})`);
    ver(PLACA, 1, `scale(${(1 + 0.05 * a).toFixed(3)})`);
  }

  // etiqueta de precio: baja de la repisa en «CM», se llenan las porciones y cae el precio
  {
    const k = r(t, tCM - 0.15, tCM + 0.35);
    ver(PRECIO, cl(k * 3), `perspective(900px) rotateX(${lerp(-95, 0, back(k, 2.2)).toFixed(1)}deg)`);
    const p = entra(t, t60 - 0.06, { desde: 0.4, d: 0.3 }), pt = entra(t, t60 + 0.12, { desde: 0.7, d: 0.3 });
    ver(PORCn, p.o, `scale(${p.s.toFixed(3)})`); ver(PORCt, pt.o, `translateX(${lerp(-30, 0, eo(pt.x)).toFixed(1)}px)`);
    if (t < tPre - 0.02) { PREb.textContent = '$???'; PREb.style.opacity = (0.55 + 0.25 * Math.sin(t * 9)).toFixed(3); }
    else { PREb.textContent = '$250'; PREb.style.opacity = '1'; }
    const e = entra(t, tPre - 0.02, { desde: 2.2, d: 0.22 });
    PREb.style.transform = t < tPre - 0.02 ? '' : `scale(${e.s.toFixed(3)}) rotate(${lerp(-8, 0, eo(e.x)).toFixed(1)}deg)`;
    const b = (t - tCM) * 0.9 % 1.6;
    BRILLO.style.left = `${lerp(-120, 420, cl(b)).toFixed(0)}px`;
  }

  // letrero «PRÓXIMAMENTE» que sale de la repisa y se columpia
  {
    const a = entra(t, tPro - 0.08, { desde: 0.2, d: 0.35 });
    const sw = t > tPro ? 9 * Math.exp(-(t - tPro) * 1.6) * Math.sin((t - tPro) * 7) - 5 : -5;
    ver(PROX, a.o, `rotate(${sw.toFixed(2)}deg) scale(${a.s.toFixed(3)})`);
  }

  // textos de arriba
  titG(t);
  {
    const sale = r(t, tEsp - 0.45, tEsp - 0.15);
    const a = entra(t, tCre - 0.06, { desde: 1.5 }), b = entra(t, tMono - 0.06, { desde: 1.5 });
    ver(TITP, 1 - sale, `translateY(${(-80 * eo(sale)).toFixed(1)}px)`);
    ver(TPa, a.o, `scale(${a.s.toFixed(3)})`); ver(TPb, b.o, `scale(${b.s.toFixed(3)})`);
  }
  titE(t);
  {
    const a = entra(t, tGu - 0.05, { desde: 0.5, d: 0.35 }), lat = 1 + 0.035 * Math.max(0, Math.sin((t - tGu) * 5));
    ver(CTA, a.o, `scale(${(a.s * lat).toFixed(3)})`);
  }
});

M.arrancar();
