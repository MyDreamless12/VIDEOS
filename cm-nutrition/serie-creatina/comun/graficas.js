// Gráficas, contadores y objetos de la serie «Creatina CM Nutrition» (barras, líneas, anillos, calendario, reloj,
// cronómetro, báscula, tarjeta de estudio, línea de tiempo, vaso, cuchara, detector de humo, comal, tubo de ensayo,
// espejo y pirámide). Cada función devuelve { el, ... } con métodos para animar.
import { nodo, cl, lerp, eo, eio, back, azar, r, ver } from './motor.js';
import { lienzo, suave, el, defs } from './ilustra.js';
import { icono } from './iconos.js';

const f0 = (n, d = 0) => n.toFixed(d);

// ---------- barras verticales comparadas ----------
// datos: [{ v, etq, sub, color: 'plata' | 'lima' | 'rojo' }]; max: valor de la barra llena; sufijo: '%', ' g'…
export function barras(padre, { x = 540, y = 820, ancho = 820, alto = 660, datos, max, sufijo = '%', prefijo = '+', dec = 0, titulo = '' }) {
  defs();
  const P = nodo(padre, `<div class="panel" style="left:${x - ancho / 2}px;top:${y - alto / 2}px;width:${ancho}px;height:${alto}px"></div>`);
  if (titulo) nodo(P, `<div class="hud" style="left:40px;top:30px">${titulo}</div>`);
  const base = alto - 120, top = titulo ? 120 : 70, hmax = base - top - 60;
  for (let i = 0; i <= 4; i++) nodo(P, `<div class="abs" style="left:40px;right:40px;top:${base - hmax * i / 4}px;height:2px;background:rgba(255,255,255,${i ? 0.07 : 0.25})"></div>`);
  const n = datos.length, bw = Math.min(200, (ancho - 120) / n - 60);
  const COL = { plata: ['linear-gradient(180deg,#F2F4F6,#8C939C)', 'rgba(255,255,255,.25)', '#fff'], lima: ['linear-gradient(180deg,#F2FFB8,#D4FF3F 40%,#8DB800)', 'rgba(212,255,63,.55)', '#D4FF3F'], rojo: ['linear-gradient(180deg,#FF8A80,#FF3B30 50%,#A3140C)', 'rgba(255,59,48,.5)', '#FF3B30'] };
  const B = datos.map((d, i) => {
    const cx = ancho / 2 + (i - (n - 1) / 2) * (bw + 90), c = COL[d.color || 'lima'];
    const b = nodo(P, `<div class="abs" style="left:${cx - bw / 2}px;width:${bw}px;bottom:${alto - base}px;height:0;border-radius:14px 14px 4px 4px;background:${c[0]};box-shadow:0 0 50px ${c[1]}"></div>`);
    const v = nodo(P, `<div class="abs num" style="left:${cx - 150}px;width:300px;text-align:center;font-size:104px;color:${c[2]}"></div>`);
    nodo(P, `<div class="abs bc" style="left:${cx - 170}px;width:340px;text-align:center;top:${base + 18}px;font-size:44px;color:#fff;line-height:1">${d.etq}${d.sub ? `<div class="in" style="font-size:24px;font-weight:400;text-transform:none;color:rgba(255,255,255,.6);margin-top:8px;letter-spacing:0">${d.sub}</div>` : ''}</div>`);
    return { b, v, d };
  });
  return {
    el: P,
    // k: avance de cada barra (arreglo o un solo número)
    upd(k) {
      B.forEach(({ b, v, d }, i) => {
        const u = Array.isArray(k) ? k[i] : k, h = hmax * d.v / max * eo(cl(u));
        b.style.height = f0(h, 1) + 'px';
        v.style.top = f0(base - h - 118, 1) + 'px';
        v.textContent = u > 0 ? `${prefijo}${(d.v * eo(cl(u))).toFixed(dec)}${sufijo}` : '';
        ver(v, cl(u * 4), null);
      });
    },
  };
}

// ---------- gráfica de líneas (curvas que se dibujan) ----------
// series: [{ pts: [[x 0..1, y 0..1]], color, etq, guion }]; etqX / etqY: etiquetas de los ejes.
export function lineas(padre, { x = 540, y = 820, ancho = 900, alto = 640, series, etqX = [], etqY = [], titulo = '' }) {
  const s = lienzo(padre, { x, y, ancho, vb: [ancho, alto] }), m = { l: 90, r: 40, t: titulo ? 90 : 40, b: 90 };
  const X = (u) => m.l + u * (ancho - m.l - m.r), Y = (v) => alto - m.b - v * (alto - m.t - m.b);
  let rej = `<rect x="0" y="0" width="${ancho}" height="${alto}" rx="28" fill="url(#gVidrio)" stroke="rgba(255,255,255,.12)" stroke-width="2"/>`;
  for (let i = 0; i <= 4; i++) rej += `<path d="M${m.l},${Y(i / 4)} H${ancho - m.r}" stroke="rgba(255,255,255,${i ? 0.07 : 0.3})" stroke-width="2"/>`;
  etqX.forEach(([u, t]) => { rej += `<text x="${X(u)}" y="${alto - 38}" fill="rgba(255,255,255,.7)" font-family="Barlow Condensed" font-weight="800" font-size="34" text-anchor="middle">${t}</text>`; });
  etqY.forEach(([v, t]) => { rej += `<text x="${m.l - 16}" y="${Y(v) + 10}" fill="rgba(255,255,255,.55)" font-family="Barlow Condensed" font-weight="800" font-size="30" text-anchor="end">${t}</text>`; });
  if (titulo) rej += `<text x="${m.l - 40}" y="56" fill="rgba(212,255,63,.8)" font-family="Inter" font-weight="600" font-size="26" letter-spacing="5">${titulo}</text>`;
  s.innerHTML = rej;
  const S = series.map((se) => {
    const d = suave(se.pts.map(([u, v]) => [X(u), Y(v)]), false, se.k ?? 1);
    const area = el(s, 'path', { d: `${d} L${X(se.pts.at(-1)[0])},${Y(0)} L${X(se.pts[0][0])},${Y(0)}Z`, fill: se.color, opacity: 0 });
    const p = el(s, 'path', { d, fill: 'none', stroke: se.color, 'stroke-width': se.grosor || 7, 'stroke-linecap': 'round', filter: 'url(#neon)', pathLength: 1, 'stroke-dasharray': se.guion ? '0.012 0.018' : '1 1' });
    const pm = el(s, 'path', { d, fill: 'none', stroke: 'none' });
    const c = el(s, 'circle', { r: 0, fill: '#fff', stroke: se.color, 'stroke-width': 6, filter: 'url(#neon)' });
    let t;
    if (se.etq) t = el(s, 'text', { fill: se.color, 'font-family': 'Barlow Condensed', 'font-weight': 800, 'font-size': 44, 'text-anchor': 'end', opacity: 0 });
    if (t) t.textContent = se.etq;
    return { se, p, pm, c, area, t };
  });
  return {
    el: s, X, Y,
    upd(k) {
      S.forEach(({ se, p, pm, c, area, t }, i) => {
        const u = Array.isArray(k) ? k[i] : k, L = pm.getTotalLength(), pt = pm.getPointAtLength(L * cl(u));
        if (se.guion) p.setAttribute('opacity', cl(u * 3).toFixed(2));
        else p.style.strokeDashoffset = f0(1 - cl(u), 4);
        c.setAttribute('cx', f0(pt.x, 1)); c.setAttribute('cy', f0(pt.y, 1)); c.setAttribute('r', u > 0 && u < 1.2 ? 11 : 0);
        area.setAttribute('opacity', f0(0.12 * cl(u), 3));
        if (t) { t.setAttribute('x', f0(pt.x - 18, 1)); t.setAttribute('y', f0(pt.y - 26 + (se.dy || 0), 1)); t.setAttribute('opacity', cl(u * 3 - 2).toFixed(2)); }
      });
    },
  };
}

// ---------- anillo (gauge circular con marcas) ----------
export function anillo(padre, { x = 540, y = 820, r: R = 230, grosor = 34, color = '#D4FF3F', inicio = -90 } = {}) {
  const s = lienzo(padre, { x, y, ancho: R * 2 + 120, vb: [R * 2 + 120, R * 2 + 120] }), c = R + 60;
  let marcas = '';
  for (let i = 0; i < 60; i++) { const a = i / 60 * 6.283, l = i % 5 ? 10 : 22, r1 = R + grosor / 2 + 14; marcas += `<path d="M${c + Math.cos(a) * r1},${c + Math.sin(a) * r1} L${c + Math.cos(a) * (r1 + l)},${c + Math.sin(a) * (r1 + l)}"/>`; }
  s.innerHTML = `<circle cx="${c}" cy="${c}" r="${R + 50}" fill="url(#rLima)" opacity=".25" class="aura"/>
    <circle cx="${c}" cy="${c}" r="${R - grosor / 2 - 6}" fill="url(#gVidrio)"/>
    <g class="marcas" stroke="rgba(255,255,255,.35)" stroke-width="3">${marcas}</g>
    <circle cx="${c}" cy="${c}" r="${R}" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="${grosor}"/>
    <circle class="arco" cx="${c}" cy="${c}" r="${R}" fill="none" stroke="${color}" stroke-width="${grosor}" stroke-linecap="round" pathLength="1" stroke-dasharray="0 1" transform="rotate(${inicio} ${c} ${c})" filter="url(#neon)"/>
    <circle class="arco2" cx="${c}" cy="${c}" r="${R}" fill="none" stroke="#fff" stroke-width="${grosor}" stroke-linecap="round" pathLength="1" stroke-dasharray="0 1" opacity=".9" transform="rotate(${inicio} ${c} ${c})"/>`;
  const a = s.querySelector('.arco'), a2 = s.querySelector('.arco2'), mk = s.querySelector('.marcas');
  return {
    el: s,
    // k: fracción llena; k0: dónde empieza el tramo nuevo (se ve en blanco), giro de las marcas con t
    upd(k, t = 0, k0 = null, col = null) {
      a.setAttribute('stroke-dasharray', `${f0(cl(k), 4)} 1`);
      if (col) a.setAttribute('stroke', col);
      if (k0 !== null) { a2.setAttribute('stroke-dasharray', `0 ${f0(k0, 4)} ${f0(Math.max(0, k - k0), 4)} 1`); a2.setAttribute('stroke', col || '#fff'); a2.setAttribute('opacity', 0.55); }
      mk.setAttribute('transform', `rotate(${f0(t * 6, 2)} ${c} ${c})`);
    },
  };
}

// ---------- calendario de días ----------
export function calendario(padre, { x = 540, y = 820, ancho = 860, dias = 30, cols = 7, titulo = 'DÍAS' } = {}) {
  const P = nodo(padre, `<div class="panel" style="left:${x - ancho / 2}px;top:${y}px;width:${ancho}px;transform:translateY(-50%)"></div>`);
  const pad = 34, cw = (ancho - pad * 2 - (cols - 1) * 14) / cols, filas = Math.ceil(dias / cols);
  P.style.height = `${pad * 2 + 70 + filas * (cw * 0.82 + 14)}px`;
  nodo(P, `<div class="abs" style="left:0;right:0;top:0;height:62px;border-radius:28px 28px 0 0;background:linear-gradient(90deg,#D4FF3F,#B8E61E)"></div>`);
  nodo(P, `<div class="abs bc" style="left:34px;top:12px;font-size:42px;color:#0B0B0B">${titulo}</div>`);
  const C = [];
  for (let i = 0; i < dias; i++) {
    const cx = pad + (i % cols) * (cw + 14), cy = 92 + Math.floor(i / cols) * (cw * 0.82 + 14);
    const c = nodo(P, `<div class="abs" style="left:${cx}px;top:${cy}px;width:${cw}px;height:${cw * 0.82}px;border-radius:14px;background:rgba(255,255,255,.05);border:1.5px solid rgba(255,255,255,.1);
      display:flex;align-items:center;justify-content:center;font-family:'Barlow Condensed';font-weight:800;font-size:${cw * 0.42}px;color:rgba(255,255,255,.55)">${i + 1}</div>`);
    C.push(c);
  }
  return {
    el: P, celdas: C,
    // estado(i) → 'hecho' | 'falta' | 'hoy' | ''
    upd(estado) {
      C.forEach((c, i) => {
        const e = estado(i);
        c.style.background = e === 'hecho' ? 'linear-gradient(180deg,#E6FF8A,#B9E61E)' : e === 'falta' ? 'rgba(255,59,48,.16)' : e === 'hoy' ? 'rgba(212,255,63,.12)' : 'rgba(255,255,255,.05)';
        c.style.color = e === 'hecho' ? '#0B0B0B' : e === 'falta' ? '#FF3B30' : e === 'hoy' ? '#D4FF3F' : 'rgba(255,255,255,.55)';
        c.style.borderColor = e === 'hoy' ? '#D4FF3F' : e === 'falta' ? 'rgba(255,59,48,.8)' : 'rgba(255,255,255,.1)';
        c.style.boxShadow = e === 'hoy' ? '0 0 30px rgba(212,255,63,.6)' : e === 'hecho' ? '0 0 18px rgba(212,255,63,.25)' : 'none';
      });
    },
  };
}

// ---------- reloj de manecillas ----------
export function reloj(padre, { x = 540, y = 820, r: R = 240 } = {}) {
  const s = lienzo(padre, { x, y, ancho: R * 2 + 40, vb: [R * 2 + 40, R * 2 + 40] }), c = R + 20;
  let m = '';
  for (let i = 0; i < 60; i++) { const a = i / 60 * 6.283, l = i % 5 ? 12 : 30; m += `<path d="M${c + Math.cos(a) * (R - 30)},${c + Math.sin(a) * (R - 30)} L${c + Math.cos(a) * (R - 30 - l)},${c + Math.sin(a) * (R - 30 - l)}" stroke-width="${i % 5 ? 3 : 7}"/>`; }
  s.innerHTML = `<circle cx="${c}" cy="${c}" r="${R + 10}" fill="url(#rLima)" opacity=".3"/>
    <circle cx="${c}" cy="${c}" r="${R}" fill="url(#gVidrio)" stroke="url(#gPlata)" stroke-width="16"/>
    <circle cx="${c}" cy="${c}" r="${R - 8}" fill="none" stroke="#D4FF3F" stroke-width="3" filter="url(#neon)"/>
    <g stroke="rgba(255,255,255,.7)" stroke-linecap="round">${m}</g>
    <path class="hh" d="M${c},${c + 20} V${c - R * 0.48}" stroke="#fff" stroke-width="16" stroke-linecap="round"/>
    <path class="mm" d="M${c},${c + 26} V${c - R * 0.72}" stroke="#D4FF3F" stroke-width="10" stroke-linecap="round" filter="url(#neon)"/>
    <circle cx="${c}" cy="${c}" r="16" fill="#D4FF3F"/>`;
  return { el: s, set(horas) { s.querySelector('.hh').setAttribute('transform', `rotate(${f0(horas * 30, 2)} ${c} ${c})`); s.querySelector('.mm').setAttribute('transform', `rotate(${f0(horas * 360, 2)} ${c} ${c})`); } };
}

// ---------- cronómetro ----------
export function cronometro(padre, { x = 540, y = 820, r: R = 260 } = {}) {
  const s = lienzo(padre, { x, y, ancho: R * 2 + 60, vb: [R * 2 + 60, R * 2 + 140] }), c = R + 30, cy = R + 110;
  let m = '';
  for (let i = 0; i < 60; i++) { const a = i / 60 * 6.283 - Math.PI / 2, l = i % 5 ? 12 : 26; m += `<path d="M${c + Math.cos(a) * (R - 26)},${cy + Math.sin(a) * (R - 26)} L${c + Math.cos(a) * (R - 26 - l)},${cy + Math.sin(a) * (R - 26 - l)}" stroke-width="${i % 5 ? 3 : 6}"/>`; }
  s.innerHTML = `<rect x="${c - 34}" y="10" width="68" height="56" rx="12" fill="url(#gPlata)"/><rect x="${c - 14}" y="60" width="28" height="40" fill="url(#gPlataV)"/>
    <path d="M${c + R * 0.72},${cy - R * 0.86} l34,-30 l24,26 l-34,30Z" fill="url(#gPlata)"/>
    <circle cx="${c}" cy="${cy}" r="${R + 14}" fill="url(#rLima)" opacity=".28"/>
    <circle cx="${c}" cy="${cy}" r="${R}" fill="url(#gVidrio)" stroke="url(#gPlata)" stroke-width="18"/>
    <circle class="arco" cx="${c}" cy="${cy}" r="${R - 14}" fill="none" stroke="#D4FF3F" stroke-width="10" pathLength="1" stroke-dasharray="0 1" transform="rotate(-90 ${c} ${cy})" filter="url(#neon)"/>
    <g stroke="rgba(255,255,255,.7)" stroke-linecap="round">${m}</g>
    <path class="aguja" d="M${c},${cy + 30} V${cy - R * 0.78}" stroke="#D4FF3F" stroke-width="9" stroke-linecap="round" filter="url(#neon)"/>
    <circle cx="${c}" cy="${cy}" r="18" fill="#D4FF3F"/>`;
  const tx = nodo(padre, `<div class="abs num" style="left:${x - 260}px;width:520px;top:${y + 40}px;text-align:center;font-size:92px;color:#fff"></div>`);
  return {
    el: s, texto: tx,
    set(k, texto = '') {
      s.querySelector('.arco').setAttribute('stroke-dasharray', `${f0(cl(k), 4)} 1`);
      s.querySelector('.aguja').setAttribute('transform', `rotate(${f0(k * 360, 2)} ${c} ${cy})`);
      tx.textContent = texto;
    },
  };
}

// ---------- báscula digital ----------
export function bascula(padre, { x = 540, y = 860, ancho = 640 } = {}) {
  const s = lienzo(padre, { x, y, ancho, vb: [640, 420] });
  s.innerHTML = `<ellipse cx="320" cy="400" rx="300" ry="20" fill="#000" opacity=".6"/>
    <path d="M40,120 C40,70 70,40 120,40 H520 C570,40 600,70 600,120 V330 C600,370 570,390 530,390 H110 C70,390 40,370 40,330Z" fill="url(#gVidrio)" stroke="url(#gPlata)" stroke-width="10"/>
    <path d="M40,120 C40,70 70,40 120,40 H520 C570,40 600,70 600,120 V330 C600,370 570,390 530,390 H110 C70,390 40,370 40,330Z" fill="none" stroke="#D4FF3F" stroke-width="3" filter="url(#neon)"/>
    <rect x="180" y="86" width="280" height="120" rx="16" fill="#0A0D04" stroke="rgba(212,255,63,.6)" stroke-width="3"/>
    <path d="M120,260 C200,300 440,300 520,260" stroke="rgba(255,255,255,.12)" stroke-width="40" fill="none" stroke-linecap="round"/>`;
  const tx = nodo(padre, `<div class="abs num" style="left:${x - 140}px;width:280px;top:${y - 108 * ancho / 640}px;line-height:1;text-align:center;font-size:${96 * ancho / 640}px;color:#D4FF3F;text-shadow:0 0 24px rgba(212,255,63,.7)"></div>`);
  return { el: s, texto: tx, set(t) { tx.textContent = t; } };
}

// ---------- tarjeta de estudio (papel) ----------
export function estudio(padre, { x = 540, y = 820, ancho = 840, revista = '', anio = '', titulo = '', dato = '', n = '', css = '' } = {}) {
  return nodo(padre, `<div class="abs" style="left:${x - ancho / 2}px;top:${y}px;width:${ancho}px;transform:translateY(-50%);padding:42px 48px 40px;border-radius:22px;
    background:linear-gradient(180deg,#FBFAF6,#ECE9E0);color:#16181C;box-shadow:0 40px 90px rgba(0,0,0,.7);font-family:Inter,Arial;${css}">
    <div style="display:flex;justify-content:space-between;align-items:center">
      <div class="bc" style="font-size:34px;letter-spacing:.08em;color:#6B7078">${revista}</div>
      <div class="bc" style="font-size:40px;padding:6px 18px 2px;background:#0B0B0B;color:#D4FF3F;border-radius:10px">${anio}</div></div>
    <div style="font-size:40px;line-height:1.22;font-weight:700;margin:22px 0 20px">${titulo}</div>
    <div style="height:12px;border-radius:6px;background:#D3D0C6;margin:0 0 14px"></div><div style="height:12px;width:82%;border-radius:6px;background:#D3D0C6;margin:0 0 24px"></div>
    ${dato ? `<div class="dato" style="font-size:44px;line-height:1.25;font-weight:700;padding:16px 22px;border-left:10px solid #9BC90A;background:rgba(212,255,63,.28)">${dato}</div>` : ''}
    ${n ? `<div style="margin-top:22px;font-size:28px;color:#555B63">${n}</div>` : ''}
  </div>`);
}

// ---------- línea de tiempo horizontal ----------
export function lineaTiempo(padre, { x = 540, y = 420, ancho = 920, nodos }) {
  const P = nodo(padre, `<div class="abs" style="left:${x - ancho / 2}px;top:${y}px;width:${ancho}px;height:140px"></div>`);
  nodo(P, `<div class="abs" style="left:40px;right:40px;top:44px;height:8px;border-radius:4px;background:rgba(255,255,255,.12)"></div>`);
  const barra = nodo(P, `<div class="abs" style="left:40px;top:44px;height:8px;width:0;border-radius:4px;background:#D4FF3F;box-shadow:0 0 20px rgba(212,255,63,.8)"></div>`);
  const n = nodos.length, paso = (ancho - 80) / (n - 1);
  const N = nodos.map((t, i) => {
    const d = nodo(P, `<div class="abs" style="left:${40 + i * paso - 24}px;top:24px;width:48px;height:48px;border-radius:50%;background:#14161A;border:5px solid rgba(255,255,255,.3)"></div>`);
    const e = nodo(P, `<div class="abs bc" style="left:${40 + i * paso - 110}px;width:220px;top:86px;text-align:center;font-size:38px;line-height:1;color:rgba(255,255,255,.5)">${t}</div>`);
    return { d, e };
  });
  return {
    el: P,
    upd(k) {      // k: posición continua 0..n-1
      barra.style.width = `${f0(cl(k / (n - 1)) * (ancho - 80), 1)}px`;
      N.forEach(({ d, e }, i) => {
        const on = k >= i - 0.02, act = on && k < i + 1 - 0.02;
        d.style.background = on ? '#D4FF3F' : '#14161A'; d.style.borderColor = on ? '#F2FFB8' : 'rgba(255,255,255,.3)';
        d.style.boxShadow = act ? '0 0 0 10px rgba(212,255,63,.2),0 0 40px rgba(212,255,63,.9)' : 'none';
        d.style.transform = act ? `scale(${f0(1 + 0.12 * back(cl((k - i) * 6)), 3)})` : '';
        e.style.color = act ? '#D4FF3F' : on ? '#fff' : 'rgba(255,255,255,.45)';
      });
    },
  };
}

// ---------- vaso con agua y polvo que se disuelve ----------
export function vaso(padre, { x = 540, y = 860, alto = 640 } = {}) {
  const s = lienzo(padre, { x, y, ancho: alto * 420 / 640, vb: [420, 640] }), q = azar(12);
  const P = Array.from({ length: 70 }, () => ({ x: 150 + q() * 120, f: q(), s: 2 + q() * 4, e: null }));
  s.innerHTML = `<defs><clipPath id="vasoC"><path d="M64,80 L356,80 L326,600 C324,616 312,624 296,624 H124 C108,624 96,616 94,600Z"/></clipPath>
      <linearGradient id="vasoA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFE4FF" stop-opacity=".35"/><stop offset="1" stop-color="#5DA9FF" stop-opacity=".22"/></linearGradient></defs>
    <ellipse cx="210" cy="626" rx="170" ry="16" fill="#000" opacity=".6"/>
    <g clip-path="url(#vasoC)"><rect class="agua" x="0" y="210" width="420" height="440" fill="url(#vasoA)"/>
      <path class="sup" d="" fill="none" stroke="#DDF3FF" stroke-width="4" opacity=".8"/>
      <g class="remolino" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="4" stroke-linecap="round"></g>
      <g class="polvo" fill="#F4F6F8"></g><g class="grumos" fill="#E8EAED"></g></g>
    <path d="M64,80 L356,80 L326,600 C324,616 312,624 296,624 H124 C108,624 96,616 94,600Z" fill="none" stroke="url(#gPlata)" stroke-width="8"/>
    <path d="M64,80 L356,80" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".7"/>
    <path d="M100,110 L124,580" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".18"/>`;
  const pol = s.querySelector('.polvo'), rem = s.querySelector('.remolino'), gru = s.querySelector('.grumos');
  P.forEach((p) => { p.e = el(pol, 'circle', { r: 0 }); });
  for (let i = 0; i < 5; i++) el(rem, 'ellipse', { cx: 210, cy: 300 + i * 60, rx: 120 - i * 14, ry: 14, opacity: 0 });
  const G = Array.from({ length: 9 }, () => el(gru, 'circle', { cx: 120 + q() * 180, cy: 240 + q() * 40, r: 0 }));
  return {
    el: s,
    // caer: polvo cayendo (0..1); mezcla: remolino y disolución (0..1); grumos: grumos flotando (0..1)
    upd(t, { caer = 0, mezcla = 0, grumos = 0 } = {}) {
      P.forEach((p) => {
        const u = cl(caer * 1.4 - p.f * 0.4), yy = lerp(-40, 250 + p.f * 300, u * u);
        p.e.setAttribute('cx', f0(p.x + 30 * Math.sin(p.f * 9 + t * 3) * u, 1)); p.e.setAttribute('cy', f0(yy, 1));
        p.e.setAttribute('r', f0(u > 0 ? p.s * (1 - mezcla) : 0, 2));
      });
      const Psup = Array.from({ length: 21 }, (_, i) => [64 + i * 14.6, 210 + 6 * Math.sin(i * 0.8 + t * 5) * (0.3 + mezcla)]);
      s.querySelector('.sup').setAttribute('d', suave(Psup, false));
      [...rem.children].forEach((e, i) => { e.setAttribute('opacity', f0(mezcla * (1 - mezcla * 0.5) * 0.8, 2)); e.setAttribute('transform', `rotate(${f0(Math.sin(t * 6 + i) * 6, 1)} 210 ${300 + i * 60})`); });
      s.querySelector('.agua').setAttribute('fill', mezcla > 0.01 || caer > 0 ? 'url(#vasoA)' : 'url(#vasoA)');
      G.forEach((e, i) => e.setAttribute('r', f0(grumos * (8 + (i % 3) * 5), 1)));
    },
  };
}

// ---------- cuchara medidora con polvo (5 g) ----------
export function cuchara(padre, { x = 540, y = 820, ancho = 520 } = {}) {
  const s = lienzo(padre, { x, y, ancho, vb: [520, 300] });
  s.innerHTML = `<ellipse cx="200" cy="270" rx="190" ry="18" fill="#000" opacity=".55"/>
    <path d="M330,150 H500 C510,150 514,162 506,170 L496,178 H330Z" fill="url(#gPlata)"/>
    <path d="M40,120 C40,90 60,80 90,80 H300 C330,80 345,90 345,120 V170 C345,230 300,258 240,258 H140 C80,258 40,230 40,170Z" fill="#14161A" stroke="url(#gPlata)" stroke-width="9"/>
    <path class="polvo" d="M58,112 C90,40 290,30 330,112 C300,124 90,126 58,112Z" fill="#F4F6F8"/>
    <path d="M70,104 C120,60 250,54 310,100" stroke="#fff" stroke-width="5" fill="none" opacity=".7"/>
    <path d="M40,120 C40,90 60,80 90,80 H300 C330,80 345,90 345,120 V170 C345,230 300,258 240,258 H140 C80,258 40,230 40,170Z" fill="none" stroke="#D4FF3F" stroke-width="3" filter="url(#neon)"/>`;
  return { el: s };
}

// ---------- detector de humo (alarma) ----------
export function detector(padre, { x = 540, y = 600, ancho = 460 } = {}) {
  const s = lienzo(padre, { x, y, ancho, vb: [460, 300] });
  let ranuras = ''; for (let i = 0; i < 7; i++) ranuras += `<rect x="${120 + i * 32}" y="150" width="14" height="60" rx="7"/>`;
  s.innerHTML = `<path class="ondas" d="" fill="none"/>
    <g class="arcos" fill="none" stroke="#FF3B30" stroke-width="8" stroke-linecap="round" filter="url(#neon)"></g>
    <ellipse cx="230" cy="90" rx="210" ry="40" fill="url(#gPlataV)"/>
    <path d="M20,90 V170 C20,230 120,262 230,262 C340,262 440,230 440,170 V90" fill="url(#gVidrio)" stroke="url(#gPlata)" stroke-width="8"/>
    <g fill="#060708">${ranuras}</g>
    <circle class="led" cx="230" cy="232" r="12" fill="#FF3B30" filter="url(#neon)"/>`;
  const A = s.querySelector('.arcos');
  for (let i = 0; i < 3; i++) for (const sg of [-1, 1]) el(A, 'path', { d: `M${230 + sg * (250 + i * 46)},${120 - 60 - i * 20} C${230 + sg * (280 + i * 56)},${170} ${230 + sg * (280 + i * 56)},${190} ${230 + sg * (250 + i * 46)},${250 + i * 20}`, opacity: 0, 'data-i': i });
  return {
    el: s,
    sonar(t, k) {
      [...A.children].forEach((p) => { const i = +p.dataset.i, u = (t * 2.2 - i * 0.18) % 1; p.setAttribute('opacity', f0(k * (u < 0.5 ? 1 : 0) * (1 - i * 0.25), 2)); });
      s.querySelector('.led').setAttribute('opacity', k > 0 && (t * 4) % 1 < 0.5 ? 1 : 0.25);
    },
  };
}

// ---------- comal con tortilla quemándose ----------
export function comal(padre, { x = 540, y = 1060, ancho = 620 } = {}) {
  const s = lienzo(padre, { x, y, ancho, vb: [620, 420] });
  s.innerHTML = `<g class="humo" fill="none" stroke="rgba(220,220,225,.55)" stroke-linecap="round"></g>
    <ellipse cx="310" cy="330" rx="290" ry="70" fill="#0A0B0C" stroke="url(#gPlata)" stroke-width="8"/>
    <ellipse cx="310" cy="318" rx="250" ry="52" fill="#16181B"/>
    <ellipse cx="310" cy="312" rx="190" ry="40" fill="#E9D3A2" stroke="#B88F4B" stroke-width="4"/>
    <g class="quemado" fill="#2A1A0C" opacity="0"><ellipse cx="250" cy="306" rx="28" ry="9"/><ellipse cx="330" cy="318" rx="34" ry="10"/><ellipse cx="380" cy="300" rx="18" ry="6"/><ellipse cx="290" cy="326" rx="16" ry="5"/></g>
    <path d="M600,320 h40" stroke="url(#gPlata)" stroke-width="16" stroke-linecap="round"/>`;
  const H = s.querySelector('.humo'), q = azar(5);
  const W = Array.from({ length: 7 }, (_, i) => ({ x: 200 + i * 36, f: q(), e: el(H, 'path', { 'stroke-width': 10 + q() * 10, opacity: 0 }) }));
  return {
    el: s,
    humo(t, k) {
      s.querySelector('.quemado').setAttribute('opacity', f0(k, 2));
      for (const w of W) {
        const u = (t * 0.45 + w.f) % 1, P = Array.from({ length: 7 }, (_, j) => [w.x + 22 * Math.sin(j * 0.9 + t * 2 + w.f * 6), 300 - j * 50 - u * 60]);
        w.e.setAttribute('d', suave(P, false)); w.e.setAttribute('opacity', f0(k * 0.7 * Math.sin(Math.PI * u), 2));
      }
    },
  };
}

// ---------- tubo de ensayo con sangre y etiqueta ----------
export function tubo(padre, { x = 540, y = 820, alto = 700 } = {}) {
  const s = lienzo(padre, { x, y, ancho: alto * 240 / 700, vb: [240, 700] });
  s.innerHTML = `<rect x="40" y="0" width="160" height="70" rx="12" fill="#5E8CFF"/>
    <path d="M56,64 V600 C56,650 92,680 120,680 C148,680 184,650 184,600 V64" fill="rgba(255,255,255,.06)" stroke="url(#gPlata)" stroke-width="8"/>
    <path class="sangre" d="M62,280 V600 C62,642 92,672 120,672 C148,672 178,642 178,600 V280Z" fill="url(#gRojo)"/>
    <rect x="62" y="330" width="116" height="170" rx="6" fill="#F4F2EC"/>
    <path d="M76,360 H164 M76,390 H150 M76,420 H160" stroke="#9A9FA6" stroke-width="7" stroke-linecap="round"/>
    <path d="M76,460 H120" stroke="#D4FF3F" stroke-width="10" stroke-linecap="round"/>
    <path d="M74,90 V560" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".25"/>`;
  return { el: s };
}

// ---------- espejo con silueta ----------
export function espejo(padre, { x = 540, y = 820, alto = 900 } = {}) {
  const s = lienzo(padre, { x, y, ancho: alto * 520 / 900, vb: [520, 900] });
  s.innerHTML = `<defs><clipPath id="espC"><rect x="60" y="40" width="400" height="760" rx="200"/></clipPath>
      <linearGradient id="espV" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2A3038"/><stop offset=".5" stop-color="#14171B"/><stop offset="1" stop-color="#1F242A"/></linearGradient></defs>
    <rect x="60" y="40" width="400" height="760" rx="200" fill="url(#espV)"/>
    <g clip-path="url(#espC)"><path class="sil" d="M260,180 a48,52 0 1 1 0.1,0 M180,330 C180,290 220,270 260,270 C300,270 340,290 340,330 L356,520 H320 L310,800 H210 L200,520 H164Z" fill="rgba(212,255,63,.18)" stroke="#D4FF3F" stroke-width="4"/>
      <path class="reflejo" d="M60,300 L460,100 V180 L60,380Z" fill="#fff" opacity=".07"/></g>
    <rect x="60" y="40" width="400" height="760" rx="200" fill="none" stroke="url(#gPlata)" stroke-width="18"/>
    <rect x="60" y="40" width="400" height="760" rx="200" fill="none" stroke="#D4FF3F" stroke-width="3" filter="url(#neon)"/>
    <path d="M200,800 L170,880 M320,800 L350,880" stroke="url(#gPlata)" stroke-width="14" stroke-linecap="round"/>`;
  return { el: s };
}

// ---------- tanque de vidrio con líquido (reservas de creatina) ----------
// upd(nivel 0..1, t, { banda: [a, b] (rango marcado a la izquierda), rebose: 0..1 (gotas que se salen), color })
export function tanque(padre, { x = 540, y = 820, alto = 760 } = {}) {
  const s = lienzo(padre, { x, y, ancho: alto * 440 / 760, vb: [440, 760] }), id = 'tq' + Math.round(Math.random() * 1e6);
  const top = 80, bot = 700, H = bot - top;
  let marcas = '';
  for (let i = 0; i <= 10; i++) { const yy = bot - H * i / 10; marcas += `<path d="M330,${yy} h${i % 5 ? 14 : 26}" stroke="rgba(255,255,255,${i % 5 ? 0.35 : 0.7})" stroke-width="3"/>`; if (i % 2 === 0) marcas += `<text x="372" y="${yy + 9}" fill="rgba(255,255,255,.55)" font-family="Barlow Condensed" font-weight="800" font-size="28">${i * 10}</text>`; }
  s.innerHTML = `<defs><clipPath id="${id}c"><rect x="74" y="${top}" width="252" height="${H}" rx="30"/></clipPath>
      <linearGradient id="${id}l" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8DB800"/><stop offset=".45" stop-color="#D4FF3F"/><stop offset="1" stop-color="#7AA300"/></linearGradient></defs>
    <ellipse class="aura" cx="200" cy="420" rx="230" ry="380" fill="url(#rLima)" opacity=".3"/>
    <rect x="60" y="${top - 14}" width="280" height="${H + 28}" rx="42" fill="url(#gVidrio)" stroke="url(#gPlata)" stroke-width="10"/>
    <g clip-path="url(#${id}c)">
      <path class="liq" fill="url(#${id}l)" opacity=".92"/>
      <path class="ola" fill="none" stroke="#F4FFC8" stroke-width="5"/>
      <g class="burb" fill="rgba(255,255,255,.55)"></g>
    </g>
    <rect x="88" y="${top + 10}" width="22" height="${H - 20}" rx="11" fill="#fff" opacity=".12"/>
    <rect x="60" y="${top - 14}" width="280" height="${H + 28}" rx="42" fill="none" stroke="#D4FF3F" stroke-width="3" filter="url(#neon)" opacity=".7"/>
    ${marcas}
    <g class="banda" opacity="0"><path class="bp" fill="none" stroke="#D4FF3F" stroke-width="6" filter="url(#neon)"/><rect class="br" x="74" width="252" fill="rgba(255,255,255,.14)"/></g>
    <g class="gotas" fill="#D4FF3F" filter="url(#neon)"></g>`;
  const liq = s.querySelector('.liq'), ola = s.querySelector('.ola'), bnd = s.querySelector('.banda'), go = s.querySelector('.gotas'), bu = s.querySelector('.burb');
  const q = azar(41);
  const B = Array.from({ length: 14 }, () => ({ x: 90 + q() * 220, f: q(), v: 0.25 + q() * 0.4, r: 3 + q() * 6, e: el(bu, 'circle', { r: 0 }) }));
  const G = Array.from({ length: 22 }, (_, i) => ({ lado: i % 2, f: q(), e: el(go, 'circle', { r: 0 }) }));
  return {
    el: s,
    upd(nivel, t = 0, { banda = null, rebose = 0, color = null } = {}) {
      const yl = bot - H * cl(nivel, 0, 1.02);
      let d = `M60,${bot + 20} L60,${yl}`;
      for (let xx = 60; xx <= 340; xx += 10) d += ` L${xx},${(yl + 7 * Math.sin(xx / 26 + t * 4) + 4 * Math.sin(xx / 13 - t * 6)).toFixed(1)}`;
      liq.setAttribute('d', d + ` L340,${bot + 20}Z`);
      ola.setAttribute('d', d.replace(`M60,${bot + 20} L60,${yl}`, `M60,${yl}`));
      if (color) liq.setAttribute('fill', color);
      for (const b of B) { const u = (t * b.v + b.f) % 1, yy = lerp(bot - 10, yl + 10, u); b.e.setAttribute('cx', (b.x + 6 * Math.sin(t * 3 + b.f * 9)).toFixed(1)); b.e.setAttribute('cy', yy.toFixed(1)); b.e.setAttribute('r', (yy > yl + 8 ? b.r * Math.sin(Math.PI * u) : 0).toFixed(1)); }
      if (banda) {
        const [a, b2] = banda, ya = bot - H * a, yb = bot - H * b2;
        bnd.setAttribute('opacity', 1); bnd.querySelector('.bp').setAttribute('d', `M50,${ya} h-24 V${yb} h24`);
        const br = bnd.querySelector('.br'); br.setAttribute('y', yb); br.setAttribute('height', ya - yb);
      } else bnd.setAttribute('opacity', 0);
      for (const g0 of G) {
        const u = (t * 0.9 + g0.f) % 1, xx = g0.lado ? 348 + 30 * u : 52 - 30 * u, yy = top - 10 + u * u * 820;
        g0.e.setAttribute('cx', xx.toFixed(1)); g0.e.setAttribute('cy', yy.toFixed(1)); g0.e.setAttribute('r', (rebose * 7 * (1 - u * 0.5)).toFixed(1));
      }
    },
  };
}

// ---------- medidor de gasolina (semicírculo) ----------
// set(k 0..1, t): la aguja va de VACÍO a LLENO.
export function medidor(padre, { x = 540, y = 820, ancho = 760 } = {}) {
  const s = lienzo(padre, { x, y, ancho, vb: [600, 400] }), c = 300, cy = 320, R = 250;
  const arc = (a0, a1, rr) => `M${c + Math.cos(a0) * rr},${cy + Math.sin(a0) * rr} A${rr},${rr} 0 0 1 ${c + Math.cos(a1) * rr},${cy + Math.sin(a1) * rr}`;
  let m = '';
  for (let i = 0; i <= 20; i++) { const a = Math.PI + Math.PI * i / 20, l = i % 5 ? 14 : 30; m += `<path d="M${c + Math.cos(a) * (R - 40)},${cy + Math.sin(a) * (R - 40)} L${c + Math.cos(a) * (R - 40 - l)},${cy + Math.sin(a) * (R - 40 - l)}" stroke-width="${i % 5 ? 3 : 6}"/>`; }
  s.innerHTML = `<path d="${arc(Math.PI, 2 * Math.PI, R + 34)} L${c + R + 34},${cy + 40} L${c - R - 34},${cy + 40}Z" fill="url(#gVidrio)" stroke="url(#gPlata)" stroke-width="8"/>
    <path d="${arc(Math.PI, Math.PI * 1.25, R)}" fill="none" stroke="#FF3B30" stroke-width="26"/>
    <path d="${arc(Math.PI * 1.25, Math.PI * 1.5, R)}" fill="none" stroke="#FFB020" stroke-width="26"/>
    <path d="${arc(Math.PI * 1.5, Math.PI * 2, R)}" fill="none" stroke="#D4FF3F" stroke-width="26" filter="url(#neon)"/>
    <g stroke="rgba(255,255,255,.7)">${m}</g>
    <text x="${c - R + 20}" y="${cy + 6}" fill="#FF3B30" font-family="Barlow Condensed" font-weight="800" font-size="44">E</text>
    <text x="${c + R - 44}" y="${cy + 6}" fill="#D4FF3F" font-family="Barlow Condensed" font-weight="800" font-size="44">F</text>
    <g class="aguja"><path d="M${c - 10},${cy} L${c},${cy - R + 50} L${c + 10},${cy}Z" fill="#fff" filter="url(#neon)"/></g>
    <circle cx="${c}" cy="${cy}" r="26" fill="url(#gPlata)"/><circle cx="${c}" cy="${cy}" r="10" fill="#0B0B0B"/>`;
  const ag = s.querySelector('.aguja');
  return { el: s, set(k, t = 0) { ag.setAttribute('transform', `rotate(${f0(-90 + 180 * cl(k) + 1.2 * Math.sin(t * 13), 2)} ${c} ${cy})`); } };
}
