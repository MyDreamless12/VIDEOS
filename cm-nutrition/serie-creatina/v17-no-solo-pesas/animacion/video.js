// V17 «¿Juegas fut, básquet o haces crossfit? La creatina no es solo para las pesas» (tema nuevo: sprints repetidos).
import { Motor, nodo, ver, entra, r, cl, lerp, eo, eio, back } from '../../comun/motor.js';
import { bateria, lienzo, el as svgEl } from '../../comun/ilustra.js';
import { lineas, estudio, cronometro } from '../../comun/graficas.js';
import { fuente, chipAnim, final } from '../../comun/bloques.js';
import { icono } from '../../comun/iconos.js';

const M = new Motor();
const P = (e, w, n) => M.P(e, w, n), P1 = (e, w, n) => M.P1(e, w, n);
const verTag = (e, t, t0, op = {}) => { const a = entra(t, t0, { desde: 0.7, ...op }); ver(e, a.o, `translateX(-50%) scale(${a.s.toFixed(3)})`); };
const DEP = [['balon', 'FUT'], ['basquet', 'BÁSQUET'], ['kettlebell', 'CROSSFIT']];

// círculo con el ícono de un deporte
function disco(padre, x, y, ic, txt, tam = 250) {
  return nodo(padre, `<div class="abs" style="left:${x - tam / 2}px;top:${y - tam / 2}px;width:${tam}px;text-align:center">
    <div style="width:${tam}px;height:${tam}px;border-radius:50%;background:radial-gradient(circle,rgba(212,255,63,.18),rgba(11,11,11,.9) 70%);border:5px solid #D4FF3F;box-shadow:0 0 40px rgba(212,255,63,.45);display:flex;align-items:center;justify-content:center">${icono(ic, { tam: tam * 0.62 })}</div>
    <div class="bc" style="font-size:${tam * 0.2}px;color:#fff;margin-top:14px">${txt}</div>
    <div class="ok abs" style="right:-6px;top:-6px;opacity:0">${icono('check', { tam: tam * 0.36, color: '#D4FF3F', grosor: 9 })}</div></div>`);
}

// 1. Gancho: ¿juegas fut, básquet o haces crossfit? La creatina no es solo para las pesas.
M.escena('gancho', 0, { subs: false, luz: 1.15 }, (el) => {
  const tF = P('gancho', 'fut'), tB = P('gancho', 'básquet'), tC = P('gancho', 'crossfit'), tLa = P('gancho', 'la'), tSo = P('gancho', 'solo'), tPe = P('gancho', 'pesas');
  const t1 = M.titular(el, 'gancho', [{ txt: '¿JUEGAS *FUT,*', tam: 130 }, { txt: '*BÁSQUET* O HACES', tam: 110 }, { txt: '*CROSSFIT?*', tam: 150 }], { top: 175, sale: tLa - 0.3 });
  const t2 = M.titular(el, 'gancho', [{ txt: 'LA CREATINA', tam: 120 }, { txt: '!NO! ES SOLO PARA', tam: 110 }, { txt: 'LAS *PESAS*', tam: 150 }], { top: 175, desde: tLa });
  const D = DEP.map(([ic, txt], i) => disco(el, 200 + i * 340, 880, ic, txt, 280));
  const T = [tF, tB, tC];
  T.forEach((tt) => { M.sfx(tt - 0.03, 'boing', -12); M.golpe(tt, 5); });
  M.sfx(tSo, 'check', -10); M.sfx(tPe, 'impacto', -9); M.golpe(tPe, 9);
  return (t) => {
    t1(t); t2(t);
    D.forEach((d, i) => {
      const t0 = i ? T[i] - 0.12 : 0.02, a = entra(t, t0, { desde: 0.3, d: 0.35 });
      const bote = Math.abs(Math.sin((t - t0) * 5)) * 30 * Math.exp(-Math.max(0, t - t0) * 2.2);
      ver(d, i ? a.o : Math.max(a.o, 0.0), `translateY(${(-bote).toFixed(1)}px) scale(${a.s.toFixed(3)})`);
      ver(d.querySelector('.ok'), r(t, tSo + i * 0.15, tSo + i * 0.15 + 0.2), null);
    });
  };
});

// 2. Esos deportes tienen algo en común: arrancones cortos y explosivos, uno tras otro.
M.escena('comun', M.ini('comun'), { tr: 'latigo' }, (el) => {
  const t0 = M.ini('comun'), tCo = P('comun', 'común'), tAr = P('comun', 'arrancones'), tCor = P('comun', 'cortos'), tEx = P('comun', 'explosivos'), tUn = P('comun', 'uno');
  const fila = nodo(el, `<div class="abs" style="left:0;right:0;top:200px;display:flex;justify-content:center;gap:40px">${DEP.map(([ic]) => `<div style="width:120px;height:120px;border-radius:50%;border:4px solid #D4FF3F;display:flex;align-items:center;justify-content:center;background:rgba(11,11,11,.8)">${icono(ic, { tam: 78 })}</div>`).join('')}</div>`);
  const tg = nodo(el, '<div class="tag oscuro" style="left:540px;top:360px;font-size:54px">LO QUE TIENEN EN <span class="lima">COMÚN</span></div>');
  // gráfica de esfuerzo: picos (arrancones) con pausas cortas
  const s = lienzo(el, { x: 540, y: 800, ancho: 960, vb: [960, 560] });
  const base = 470, picos = [120, 250, 380, 510, 640, 770];
  let d = `M40,${base}`;
  picos.forEach((px) => { d += ` L${px - 26},${base} L${px - 10},150 L${px + 12},${base - 6} L${px + 30},${base}`; });
  d += ` L920,${base}`;
  s.innerHTML = `<rect x="0" y="0" width="960" height="560" rx="28" fill="url(#gVidrio)" stroke="rgba(255,255,255,.12)" stroke-width="2"/>
    <path d="M40,${base} H920" stroke="rgba(255,255,255,.3)" stroke-width="2"/>
    <text x="40" y="60" fill="rgba(212,255,63,.85)" font-family="Inter" font-weight="600" font-size="26" letter-spacing="5">ESFUERZO DURANTE EL JUEGO</text>
    <text x="920" y="526" fill="rgba(255,255,255,.55)" font-family="Barlow Condensed" font-weight="800" font-size="30" text-anchor="end">TIEMPO →</text>
    <path class="area" d="${d} Z" fill="rgba(212,255,63,.1)" opacity="0"/>
    <path class="linea" d="${d}" fill="none" stroke="#D4FF3F" stroke-width="7" stroke-linejoin="round" filter="url(#neon)" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1"/>
    <g class="rayos"></g>`;
  const R = picos.map((px) => svgEl(s.querySelector('.rayos'), 'path', { d: 'M8,-28 L-10,4 H2 L-6,28 L12,-6 H0Z', fill: '#F2FFB8', transform: `translate(${px - 10} 116)`, opacity: 0, filter: 'url(#neon)' }));
  const tags = [['CORTOS', tCor, 330, 1095], ['EXPLOSIVOS', tEx, 730, 1095], ['UNO TRAS OTRO', tUn, 540, 1180]].map(([x, tt, px, py]) => [nodo(el, `<div class="tag" style="left:${px}px;top:${py}px;font-size:48px">${x}</div>`), tt]);
  M.sfx(tAr, 'trazo', -10, { d: 2.4 });
  picos.forEach((_, i) => M.sfx(tAr + 0.15 + i * 0.42, 'whoosh', -14, { d: 0.25 }));
  return (t) => {
    ver(fila, r(t, t0 + 0.05, t0 + 0.35), null); verTag(tg, t, tCo - 0.2);
    const ks = r(t, t0 + 0.25, t0 + 0.6); ver(s, ks, `translateY(${lerp(50, 0, eo(ks)).toFixed(1)}px)`);
    const k = r(t, tAr - 0.1, tUn + 0.5); s.querySelector('.linea').setAttribute('stroke-dashoffset', (1 - k).toFixed(4)); s.querySelector('.area').setAttribute('opacity', k.toFixed(2));
    R.forEach((e, i) => e.setAttribute('opacity', r(t, tAr + 0.15 + i * 0.42, tAr + 0.3 + i * 0.42).toFixed(2)));
    tags.forEach(([e, tt]) => verTag(e, t, tt - 0.05));
  };
});

// 3. Cada arrancón gasta tu fosfocreatina, la batería rápida del músculo; en una pausa de segundos no alcanza a llenarse.
M.escena('bateria', M.ini('bateria'), { tr: 'latigo' }, (el) => {
  const tAr = P('bateria', 'arrancón'), tGa = P('bateria', 'gasta'), tFo = P('bateria', 'fosfocreatina'), tBa = P('bateria', 'batería'), tPa = P('bateria', 'pausa'), tSe = P('bateria', 'segundos'), tNo = P('bateria', 'no'), tOt = P1('bateria', 'vez');
  const fc = nodo(el, '<div class="abs bc" style="left:0;right:0;top:200px;text-align:center;font-size:110px;color:#fff;line-height:.9">FOSFO<span class="lima">CREATINA</span><div class="sub" style="font-size:50px;color:rgba(255,255,255,.75)">LA BATERÍA <span class="lima">RÁPIDA</span> DEL MÚSCULO</div></div>');
  const ba = bateria(el, { x: 770, y: 800, alto: 600 });
  const co = nodo(el, `<div class="abs" style="left:110px;top:520px;width:380px;text-align:center">${icono('corredor', { tam: 300 })}
      <div class="bc" style="font-size:64px;color:#fff;margin-top:10px">SPRINT <span class="num lima" style="font-size:90px"></span></div></div>`);
  const pa = chipAnim(el, M, { t: 'PAUSA', sub: 'de unos segundos', icon: 'reloj', x: 300, y: 1060 }, tPa - 0.05);
  const no = nodo(el, '<div class="tag rojo" style="left:770px;top:1130px;font-size:46px">NO ALCANZA A LLENARSE</div>');
  // arrancones cada 1.4 s desde «arrancón»; cada uno gasta 0.2 y la pausa solo devuelve 0.07
  const S = Array.from({ length: 6 }, (_, i) => tAr + i * 1.25);
  S.forEach((s0) => { M.sfx(s0, 'whoosh', -12, { d: 0.3 }); M.sfx(s0 + 0.2, 'caida', -18, { d: 0.4 }); });
  M.sfx(tNo, 'alerta', -12);
  return (t) => {
    const a = entra(t, tFo - 0.1, { desde: 0.8 }); ver(fc, a.o, `scale(${a.s.toFixed(3)})`); ver(fc.querySelector('.sub'), r(t, tBa - 0.1, tBa + 0.2), null);
    ver(ba.el, r(t, M.ini('bateria'), M.ini('bateria') + 0.3), null);
    let n = 1; for (const s0 of S) n += -0.19 * eo(r(t, s0, s0 + 0.3)) + 0.06 * eo(r(t, s0 + 0.5, s0 + 1.2));
    ba.nivel(cl(n), n > 0.6 ? 'lima' : n > 0.4 ? 'ambar' : 'rojo', t);
    const i = S.filter((s0) => t >= s0).length;
    ver(co, r(t, tAr - 0.3, tAr), `translateX(${(i ? 18 * Math.exp(-(t - S[i - 1]) * 6) : 0).toFixed(1)}px)`);
    co.querySelector('.num').textContent = i ? String(i) : '';
    pa(t); verTag(no, t, tNo - 0.05);
    void tGa; void tSe; void tOt;
  };
});

// 4. Con creatina esa batería empieza más llena: tu último sprint se parece más al primero.
M.escena('llena', M.ini('llena'), { tr: 'barra' }, (el) => {
  const t0 = M.ini('llena'), tCr = P('llena', 'creatina'), tBa = P('llena', 'batería'), tLl = P('llena', 'llena'), tAs = P('llena', 'así'), tUl = P('llena', 'último'), tPr = P('llena', 'primero');
  const bS = bateria(el, { x: 330, y: 680, alto: 520 }), bC = bateria(el, { x: 750, y: 680, alto: 520 });
  const etq = (x, txt, lima) => nodo(el, `<div class="abs bc" style="left:${x - 200}px;width:400px;top:960px;text-align:center;font-size:56px;color:${lima ? '#D4FF3F' : '#fff'}">${txt}</div>`);
  const eS = etq(330, 'SIN CREATINA', false), eC = etq(750, 'CON CREATINA', true);
  const ml = nodo(el, '<div class="tag" style="left:750px;top:1060px;font-size:48px">EMPIEZA MÁS LLENA</div>');
  const g = lineas(el, { x: 540, y: 720, ancho: 940, alto: 700, titulo: 'POTENCIA EN CADA SPRINT · ILUSTRATIVO',
    series: [
      { pts: [[0, 0.92], [0.2, 0.82], [0.4, 0.72], [0.6, 0.63], [0.8, 0.56], [1, 0.5]], color: '#C9CFD7', etq: 'SIN', dy: 70 },
      { pts: [[0, 0.95], [0.2, 0.9], [0.4, 0.85], [0.6, 0.8], [0.8, 0.76], [1, 0.73]], color: '#D4FF3F', etq: 'CON', dy: 0 },
    ],
    etqX: [[0, 'SPRINT 1'], [0.2, '2'], [0.4, '3'], [0.6, '4'], [0.8, '5'], [1, 'ÚLTIMO']] });
  const pa = nodo(el, '<div class="tag" style="left:540px;top:1130px;font-size:46px">EL ÚLTIMO SE PARECE MÁS AL PRIMERO</div>');
  M.sfx(tBa, 'electrico', -11, { d: 0.6 }); M.sfx(tLl, 'ding', -10); M.sfx(tAs - 0.1, 'whoosh', -10); M.sfx(tUl, 'trazo', -10, { d: 1.6 });
  return (t) => {
    const sale = r(t, tAs - 0.35, tAs - 0.05);
    const a = r(t, t0 + 0.1, t0 + 0.4) * (1 - sale);
    [bS.el, bC.el, eS, eC].forEach((e) => ver(e, a, null));
    bS.nivel(lerp(0, 0.65, eo(r(t, t0 + 0.2, t0 + 0.9))), 'lima', t);
    bC.nivel(lerp(0, 0.65, eo(r(t, t0 + 0.2, t0 + 0.9))) + 0.35 * eo(r(t, tBa, tLl + 0.2)), 'lima', t);
    const m = entra(t, tLl - 0.1, { desde: 0.7, sale: tAs - 0.35 }); ver(ml, m.o, `translateX(-50%) scale(${m.s.toFixed(3)})`);
    ver(g.el, r(t, tAs - 0.1, tAs + 0.2), null); g.upd([r(t, tAs, tUl + 0.9), r(t, tAs + 0.2, tUl + 1.1)]);
    verTag(pa, t, tPr - 0.3);
    void tCr;
  };
});

// 5. En futbolistas de alto nivel, 6 días de creatina mejoraron sus sprints repetidos y frenaron la caída de sus saltos.
M.escena('estudio', M.ini('estudio'), { tr: 'latigo' }, (el) => {
  const t0 = M.ini('estudio'), tFu = P('estudio', 'futbolistas'), t6 = P('estudio', '6'), tMe = P('estudio', 'mejoraron'), tRe = P('estudio', 'repetidos'), tFr = P('estudio', 'frenaron'), tSa = P('estudio', 'saltos');
  const card = estudio(el, { y: 500, revista: 'MED SCI SPORTS EXERC', anio: '2000', titulo: 'Creatina y sprints en futbolistas', n: 'Mujika y cols. · 17 futbolistas de alto nivel · 6 sprints de 15 m con 30 s de pausa' });
  const di = chipAnim(el, M, { n: '6', t: 'DÍAS', sub: 'dosis de carga, 20 g al día', icon: 'calendario', x: 540, y: 800 }, t6 - 0.1);
  const res = (txt, sub, y) => nodo(el, `<div class="panel" style="left:150px;top:${y}px;width:780px;height:120px;display:flex;align-items:center;gap:24px;padding:0 34px;border-color:rgba(212,255,63,.5)">
      ${icono('check', { tam: 78, color: '#D4FF3F' })}<div class="bc" style="font-size:56px;color:#fff;line-height:.95">${txt}<div style="font-size:30px;color:#D4FF3F">${sub}</div></div></div>`);
  const A = res('SPRINTS REPETIDOS', 'MEJORARON', 900), B = res('SALTOS', 'MENOS CAÍDA AL FINAL', 1040);
  const fu = fuente(el, 'Mujika y cols., 2000 · <b>Medicine &amp; Science in Sports &amp; Exercise</b>', { y: 1236, t0: tFu });
  M.sfx(tFu - 0.1, 'papel', -8); M.sfx(tMe, 'check', -8); M.sfx(tFr, 'check', -8); M.sfx(tSa + 0.2, 'ding', -10);
  return (t) => {
    fu(t); di(t);
    const c = r(t, t0, t0 + 0.5); ver(card, cl(c * 3), `translateY(calc(-50% + ${lerp(120, 0, eo(c)).toFixed(1)}px)) rotate(${lerp(-5, 1, eo(c)).toFixed(2)}deg)`);
    [[A, tMe], [B, tFr]].forEach(([e, tt]) => { const a = r(t, tt - 0.15, tt + 0.15); ver(e, a, `translateX(${lerp(-80, 0, eo(a)).toFixed(1)}px)`); });
    void tRe;
  };
});

// 6. Eso sí: no les dio más resistencia para correr todo el partido. Lo suyo son los esfuerzos que se repiten.
M.escena('honesto', M.ini('honesto'), { tr: 'barra', tema: 'ambar' }, (el) => {
  const t0 = M.ini('honesto'), tRe = P('honesto', 'resistencia'), tPa = P('honesto', 'partido'), tLo = P('honesto', 'lo'), tEs = P('honesto', 'esfuerzos'), tRp = P('honesto', 'repiten');
  const tg = nodo(el, `<div class="tag" style="left:540px;top:200px;font-size:60px;background:#FFB020">${icono('alerta', { tam: 60, color: '#0B0B0B', grosor: 8, brillo: false })} ESO SÍ</div>`);
  const cr = cronometro(el, { x: 540, y: 560, r: 190 });
  const no = nodo(el, `<div class="panel" style="left:150px;top:860px;width:780px;height:130px;display:flex;align-items:center;gap:24px;padding:0 34px;border-color:rgba(255,176,32,.6)">
      ${icono('cruz', { tam: 80, color: '#FFB020' })}<div class="bc" style="font-size:54px;color:#fff;line-height:.95">MÁS RESISTENCIA<div style="font-size:30px;color:#FFB020">PARA CORRER TODO EL PARTIDO: NO</div></div></div>`);
  const si = nodo(el, `<div class="panel" style="left:150px;top:1020px;width:780px;height:130px;display:flex;align-items:center;gap:24px;padding:0 34px;border-color:rgba(212,255,63,.6)">
      ${icono('check', { tam: 80, color: '#D4FF3F' })}<div class="bc" style="font-size:54px;color:#fff;line-height:.95">ESFUERZOS QUE SE REPITEN<div style="font-size:30px;color:#D4FF3F">AHÍ ES DONDE AYUDA</div></div></div>`);
  M.sfx(tRe, 'error', -12); M.sfx(tEs, 'check', -8);
  return (t) => {
    verTag(tg, t, t0 + 0.1);
    ver(cr.el, r(t, t0 + 0.1, t0 + 0.4), null); ver(cr.texto, r(t, t0 + 0.1, t0 + 0.4), null);
    const k = eo(r(t, tRe - 0.3, tPa + 0.5)); cr.set(k, `${Math.round(90 * k)}'`);
    const a = r(t, tRe - 0.15, tRe + 0.15); ver(no, a, `translateX(${lerp(-80, 0, eo(a)).toFixed(1)}px)`);
    const b = r(t, tEs - 0.15, tEs + 0.15); ver(si, b, `translateX(${lerp(-80, 0, eo(b)).toFixed(1)}px)`);
    void tLo; void tRp;
  };
});

// 7. Producto y cierre.
final(M, {
  titulo: ['NO SOLO', 'PARA LAS PESAS'],
  chips: [
    { w: 'monohidratada', n: '', t: 'MONOHIDRATADA', sub: 'la forma más estudiada', icon: 'matraz' },
    { w: 'nutrition', n: '99.5%', t: 'PUREZA', sub: 'HPLC, por lote' },
    { w: '5', n: '5 g', t: 'AL DÍA', sub: 'una cucharada', icon: 'cuchara' },
    { w: 'juegues', n: '', t: 'DIARIO', sub: 'juegues o descanses', icon: 'calendario' },
  ],
  cta: { icono: 'guardar', texto: 'GUÁRDALO', sub: 'PARA TU PRÓXIMO PARTIDO' },
});

M.arrancar();
