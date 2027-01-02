// Bloques de escena que comparten los 14 videos: el cierre con el producto (frasco 3D girando, datos, logo y llamada
// a la acción), el encabezado numerado y las notas de fuente.
import { nodo, ver, entra, r, cl, lerp, eo, eio, back, W, H, MARCA } from './motor.js';
import { lienzo } from './ilustra.js';
import { icono } from './iconos.js';

// Nota de fuente (texto chico) que aparece en t0 y se va en t1.
export function fuente(padre, texto, { y = 1250, t0 = 0, t1 = Infinity } = {}) {
  const e = nodo(padre, `<div class="fuente" style="top:${y}px">${texto}</div>`);
  return (t) => ver(e, r(t, t0, t0 + 0.3) * (t1 === Infinity ? 1 : 1 - r(t, t1 - 0.2, t1)), null);
}

// Encabezado «01 · TÍTULO»: el número entra con golpe y la etiqueta se desliza.
export function numero(padre, M, { n, titulo, y = 200, t0, color = 'lima' }) {
  const b = nodo(padre, `<div class="badge" style="left:${540 - 380}px;top:${y}px;width:132px;height:132px;font-size:84px;${color === 'rojo' ? 'background:#FF3B30;color:#fff;box-shadow:0 0 0 8px rgba(255,59,48,.2),0 0 50px rgba(255,59,48,.5)' : ''}">${n}</div>`);
  const tg = nodo(padre, `<div class="tag ${color === 'rojo' ? 'rojo' : ''}" style="left:${540 - 220}px;top:${y + 30}px;font-size:58px;padding:12px 26px 8px">${titulo}</div>`);
  M.sfx(t0, 'golpe', -8); M.sfx(t0 + 0.12, 'whoosh', -14);
  return (t) => {
    const a = entra(t, t0, { desde: 2.2, d: 0.3 }), c = r(t, t0 + 0.12, t0 + 0.45);
    ver(b, a.o, `scale(${a.s.toFixed(3)}) rotate(${lerp(-90, 0, eo(a.x)).toFixed(1)}deg)`);
    ver(tg, cl(c * 3), `translateX(${lerp(-60, 0, eo(c)).toFixed(1)}px)`);
  };
}

// Sello que cae con golpe (MITO, FALSO, NO, OK…).
export function sello(padre, M, { texto, x = 540, y = 900, t0, rot = -10, color = 'rojo', tam = 110, sonido = true }) {
  const s = nodo(padre, `<div class="sello ${color === 'lima' ? 'lima' : ''}" style="left:${x}px;top:${y}px;font-size:${tam}px;transform-origin:0 0">${texto}</div>`);
  if (sonido) { M.sfx(t0, 'sello', -4); M.golpe(t0, 12); }
  return (t, sale = Infinity) => {
    const a = entra(t, t0 - 0.06, { desde: 2.6, d: 0.18, sale, ds: 0.2 });
    ver(s, a.o, `translate(-50%,-50%) rotate(${rot}deg) scale(${a.s.toFixed(3)})`);
  };
}

// Chip con número grande y texto.
export function chip(padre, { n, t, sub = '', x = 540, y = 900, ancho = null, icon = null, rojo = false }) {
  return nodo(padre, `<div class="chip" style="left:${x}px;top:${y}px;${ancho ? `width:${ancho}px;` : ''}transform-origin:0 0">
    ${icon ? icono(icon, { tam: 92, color: rojo ? '#FF3B30' : '#D4FF3F' }) : ''}${n ? `<div class="n${rojo ? ' rojo' : ''}">${n}</div>` : ''}<div class="t">${t}${sub ? `<small>${sub}</small>` : ''}</div></div>`);
}
// coloca un chip centrado en (x, y) con entrada; devuelve upd(t)
export function chipAnim(padre, M, op, t0, { sale = Infinity, desde = 0.6, sonido = true } = {}) {
  const c = chip(padre, op);
  if (sonido) M.sfx(t0, 'pop', -10);
  return (t) => { const a = entra(t, t0 - 0.05, { desde, sale }); ver(c, a.o, `translate(-50%,-50%) scale(${a.s.toFixed(3)})`); };
}

// Anillos de interfaz (HUD) que giran alrededor de algo: arcos punteados, marcas y dos cuñas. Devuelve upd(t, a).
export function hud(padre, { x = 540, y = 800, r: R = 360, color = '212,255,63' } = {}) {
  const s = lienzo(padre, { x, y, ancho: R * 2 + 80, vb: [R * 2 + 80, R * 2 + 80] }), c = R + 40;
  let m = '';
  for (let i = 0; i < 72; i++) { const a = i / 72 * 6.283, l = i % 6 ? 8 : 20; m += `<path d="M${(c + Math.cos(a) * R).toFixed(1)},${(c + Math.sin(a) * R).toFixed(1)} L${(c + Math.cos(a) * (R - l)).toFixed(1)},${(c + Math.sin(a) * (R - l)).toFixed(1)}"/>`; }
  const arco = (rr, a0, a1) => `M${(c + Math.cos(a0) * rr).toFixed(1)},${(c + Math.sin(a0) * rr).toFixed(1)} A${rr},${rr} 0 0 1 ${(c + Math.cos(a1) * rr).toFixed(1)},${(c + Math.sin(a1) * rr).toFixed(1)}`;
  s.innerHTML = `<g class="g1" stroke="rgba(${color},.45)" stroke-width="2.5">${m}</g>
    <circle class="g2" cx="${c}" cy="${c}" r="${R - 40}" fill="none" stroke="rgba(${color},.35)" stroke-width="2" stroke-dasharray="3 14"/>
    <g class="g3" fill="none" stroke="rgba(${color},.9)" stroke-width="6" stroke-linecap="round" filter="url(#neon)">
      <path d="${arco(R + 22, -0.5, 0.35)}"/><path d="${arco(R + 22, 2.64, 3.49)}"/></g>
    <circle cx="${c}" cy="${c}" r="${R + 22}" fill="none" stroke="rgba(${color},.12)" stroke-width="2"/>`;
  const g1 = s.querySelector('.g1'), g2 = s.querySelector('.g2'), g3 = s.querySelector('.g3');
  return (t, a = 1) => {
    ver(s, a, `scale(${lerp(0.85, 1, eo(cl(a))).toFixed(3)})`);
    g1.setAttribute('transform', `rotate(${(t * 10).toFixed(2)} ${c} ${c})`);
    g2.setAttribute('transform', `rotate(${(-t * 18).toFixed(2)} ${c} ${c})`);
    g3.setAttribute('transform', `rotate(${(t * 40).toFixed(2)} ${c} ${c})`);
  };
}

// Pedestal con anillos de luz bajo el frasco y rayos de luz detrás.
function escenario(padre, cx, cyBase) {
  const rayos = nodo(padre, `<div class="abs" style="left:${cx - 700}px;top:${cyBase - 1180}px;width:1400px;height:1400px;border-radius:50%;
    background:repeating-conic-gradient(from 0deg,rgba(212,255,63,.10) 0deg 6deg,rgba(212,255,63,0) 6deg 18deg);
    -webkit-mask-image:radial-gradient(circle,rgba(0,0,0,1) 0,rgba(0,0,0,.6) 30%,rgba(0,0,0,0) 62%);mask-image:radial-gradient(circle,rgba(0,0,0,1) 0,rgba(0,0,0,.6) 30%,rgba(0,0,0,0) 62%)"></div>`);
  const halo = nodo(padre, `<div class="abs" style="left:${cx - 520}px;top:${cyBase - 900}px;width:1040px;height:1040px;border-radius:50%;
    background:radial-gradient(circle,rgba(212,255,63,.32) 0,rgba(212,255,63,.10) 40%,rgba(212,255,63,0) 70%)"></div>`);
  const ped = lienzo(padre, { x: cx, y: cyBase + 10, ancho: 900, vb: [900, 240] });
  ped.innerHTML = `<ellipse cx="450" cy="120" rx="420" ry="96" fill="url(#rLima)" opacity=".55"/>
    <ellipse cx="450" cy="120" rx="360" ry="70" fill="#0B0C0D" stroke="url(#gPlata)" stroke-width="6"/>
    <ellipse cx="450" cy="112" rx="340" ry="60" fill="#121417"/>
    <ellipse class="an1" cx="450" cy="112" rx="300" ry="50" fill="none" stroke="#D4FF3F" stroke-width="5" filter="url(#neon)"/>
    <ellipse class="an2" cx="450" cy="112" rx="220" ry="34" fill="none" stroke="#D4FF3F" stroke-width="3" opacity=".6" stroke-dasharray="14 18"/>`;
  return (t, a = 1) => {
    rayos.style.transform = `rotate(${(t * 8).toFixed(2)}deg)`; ver(rayos, a, null); ver(halo, a * (0.85 + 0.15 * Math.sin(t * 2)), null);
    ver(ped, a, null); ped.querySelector('.an2').setAttribute('stroke-dashoffset', (-t * 60).toFixed(1));
  };
}

// Cierre de todos los videos: escena «producto» (frasco 3D girando + datos) y luego «cierre» (logo, lema y llamada a
// la acción), en una sola escena para que el frasco no se corte. chips: [{ w: palabra de la voz, n, t, sub }].
// cta: { icono: 'guardar' | 'compartir' | 'comentar' | 'seguir', texto, sub }.
export function final(M, { titulo = ['CREATINA', 'MONOHIDRATADA'], chips = [], cta, tr = 'barra', desdePalabra = null }) {
  const t0 = desdePalabra ? M.P('producto', desdePalabra) - 0.15 : M.ini('producto'), tc = M.ini('cierre');
  M.leyenda(t0 + 0.4);
  M.escena('final', t0, { tr, tema: 'lima', luz: 1.35, subs: false, empuje: 0.015 }, (el) => {
    const cv = nodo(el, `<canvas class="abs" width="${W}" height="${H}" style="left:0;top:0"></canvas>`), ctx = cv.getContext('2d');
    const fondo = nodo(el, '<div class="abs" style="left:0;top:0;width:1080px;height:1920px"></div>');
    el.insertBefore(fondo, cv);
    const esc = escenario(fondo, 540, 1150);
    const tit = nodo(el, `<div class="cen bc" style="top:150px;line-height:.9"><div style="font-size:118px;color:#fff">${titulo[0]}</div><div style="font-size:84px;color:#D4FF3F;letter-spacing:.06em;text-shadow:0 0 30px rgba(212,255,63,.5)">${titulo[1]}</div></div>`);
    // los chips no pasan de x ≈ 960 (a la derecha van los botones de la app). Entran con la palabra de la voz; si esa
    // palabra ya no se dice (cierre recortado), entran escalonados detrás del anterior.
    let tPrev = t0 + 0.2;
    const C = chips.map((c, i) => {
      const x = i % 2 ? 755 : 285, y = 1290 + Math.floor(i / 2) * 132;
      let tt = c.w && M.tiene('producto', c.w) ? M.P('producto', c.w) - 0.1 : tPrev + 0.26;
      tt = Math.max(tt, tPrev + 0.2); tPrev = tt;
      return { e: chip(el, { ...c, x, y, ancho: 470 }), t: tt };
    });
    C.forEach((c) => M.sfx(c.t, 'pop', -9));
    const logo = nodo(el, `<img class="abs" src="${MARCA}logo-cm-nutrition.svg" style="left:${540 - 330}px;top:170px;width:660px">`);
    const lema = nodo(el, '<div class="cen bc" style="top:400px;font-size:76px;color:#fff;letter-spacing:.04em">PARA QUIENES <span class="lima">ENTRENAN</span></div>');
    const ctaEl = nodo(el, `<div class="abs" style="left:140px;width:800px;top:1310px;height:170px;border-radius:85px;background:#D4FF3F;display:flex;align-items:center;gap:26px;padding:0 50px;
      box-shadow:0 0 0 10px rgba(212,255,63,.18),0 0 70px rgba(212,255,63,.5);transform-origin:50% 50%">
      ${icono(cta.icono, { tam: 104, color: '#0B0B0B', grosor: 8, brillo: false })}
      <div class="bc" style="font-size:72px;line-height:.92;color:#0B0B0B">${cta.texto}${cta.sub ? `<div style="font-size:${cta.sub.length > 27 ? 34 : 40}px;letter-spacing:.02em;opacity:.75">${cta.sub}</div>` : ''}</div></div>`);
    M.sfx(t0 + 0.05, 'subida', -8); M.sfx(t0 + 0.35, 'impacto', -6); M.golpe(t0 + 0.35, 10);
    M.sfx(tc, 'whoosh', -10); M.sfx(tc + 0.3, 'brillo', -9); M.sfx(tc + 0.7, 'ding', -9);
    return (t) => {
      const lt = t - t0, ci = eio(r(t, tc - 0.1, tc + 0.6));
      // el frasco entra desde abajo girando rápido y frena; en el cierre baja un poco y se achica
      const sube = eo(r(lt, 0, 0.9));
      const alto = lerp(lerp(560, 740, sube), 590, ci), cy = lerp(lerp(1500, 1150 - 370, sube), 1150 - 275, ci);
      M.frasco(ctx, t, { cx: 540, cy, alto, ry: -0.9 * t + 7 * (1 - eo(r(lt, 0, 1.6))), rx: 0.04 * Math.sin(t * 1.3) });
      esc(t, sube);
      { const a = r(lt, 0.25, 0.7) * (1 - r(t, tc - 0.2, tc + 0.1)); ver(tit, a, `translateY(${lerp(-40, 0, eo(r(lt, 0.25, 0.7))).toFixed(1)}px)`); }
      C.forEach(({ e, t: tt }) => { const a = entra(t, tt, { desde: 0.6, sale: tc + 0.4 }); ver(e, a.o, `translate(-50%,-50%) scale(${(0.92 * a.s).toFixed(3)})`); });
      { const a = entra(t, tc + 0.1, { desde: 0.7, d: 0.4 }); ver(logo, a.o, `scale(${a.s.toFixed(3)})`); }
      { const a = entra(t, tc + 0.45, { desde: 1.2 }); ver(lema, a.o, `scale(${a.s.toFixed(3)})`); }
      { const a = entra(t, tc + 0.7, { desde: 0.5, d: 0.35 }); const lat = 1 + 0.035 * Math.max(0, Math.sin((t - tc) * 5)); ver(ctaEl, a.o, `scale(${(a.s * lat).toFixed(3)})`); }
    };
  });
}
