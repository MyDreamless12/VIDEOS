// V18 «Después de los 40, tu músculo se va yendo… sin hacer ruido» (tema nuevo: adultos de 40 a 60). Sin decir que previene ni trata nada.
import { Motor, nodo, ver, entra, r, cl, lerp, eo, eio, back, azar, capa2D } from '../../comun/motor.js';
import { silueta, lienzo } from '../../comun/ilustra.js';
import { estudio } from '../../comun/graficas.js';
import { fuente, chipAnim, final } from '../../comun/bloques.js';
import { icono } from '../../comun/iconos.js';

const M = new Motor();
const P = (e, w, n) => M.P(e, w, n), P1 = (e, w, n) => M.P1(e, w, n);
const verTag = (e, t, t0, op = {}) => { const a = entra(t, t0, { desde: 0.7, ...op }); ver(e, a.o, `translateX(-50%) scale(${a.s.toFixed(3)})`); };

// 1. Gancho: después de los 40, tu músculo se va yendo… sin hacer ruido.
M.escena('gancho', 0, { subs: false, luz: 1.1 }, (el) => {
  const t40 = P('gancho', '40'), tMu = P('gancho', 'músculo'), tYe = P('gancho', 'yendo'), tSi = P('gancho', 'sin'), tRu = P('gancho', 'ruido');
  const tit = M.titular(el, 'gancho', [{ txt: 'DESPUÉS DE LOS *40,*', tam: 112 }, { txt: 'TU MÚSCULO SE VA !YENDO…!', tam: 88 }, { txt: '~SIN~ ~HACER~ ~RUIDO~', tam: 120 }], { top: 175 });
  const ed = nodo(el, '<div class="abs" style="left:0;right:0;top:600px;text-align:center"><span class="bc" style="font-size:46px;color:rgba(255,255,255,.6);letter-spacing:.1em">EDAD </span><span class="num" style="font-size:96px;color:#fff"></span></div>');
  const sM = silueta(el, { x: 335, y: 1090, alto: 720, tipo: 'mujer' }), sH = silueta(el, { x: 745, y: 1090, alto: 720, tipo: 'hombre' });
  const ctx = capa2D(el), q = azar(9);
  const PT = Array.from({ length: 70 }, () => ({ x: (q() < 0.5 ? 335 : 745) + (q() - 0.5) * 220, y: 820 + q() * 560, f: q(), v: 60 + q() * 90, r: 2 + q() * 4 }));
  M.sfx(0.05, 'latido', -12); M.sfx(t40, 'golpe', -9); M.sfx(tYe - 0.2, 'caida', -12, { d: 1.2 }); M.sfx(tRu, 'subgrave', -10);
  return (t) => {
    tit(t);
    const a = r(t, 0, 0.3); ver(sM.el, a, null); ver(sH.el, a, null);
    const k = 0.85 - 0.38 * eio(r(t, tMu, tRu + 0.4));
    sM.nivel(k, t); sH.nivel(k, t); sM.forma(0, 0); sH.forma(0, 0);
    const edad = Math.round(lerp(40, 60, eio(r(t, t40, tRu + 0.4))));
    ver(ed, r(t, t40 - 0.1, t40 + 0.2), null); ed.lastElementChild.textContent = String(edad);
    ctx.clearRect(0, 0, 1080, 1920);
    const sale = r(t, tMu, tRu + 0.6);
    for (const p of PT) {
      const u = ((t - tMu) * p.v / 400 + p.f) % 1;
      if (t < tMu || sale <= 0) continue;
      ctx.globalAlpha = Math.sin(Math.PI * u) * 0.8 * Math.min(1, sale * 2);
      ctx.fillStyle = '#D4FF3F'; ctx.shadowColor = '#D4FF3F'; ctx.shadowBlur = 12;
      ctx.beginPath(); ctx.arc(p.x + 12 * Math.sin(t * 2 + p.f * 9), p.y - u * 260, p.r, 0, 6.283); ctx.fill();
    }
    ctx.globalAlpha = 1; ctx.shadowBlur = 0;
    void tSi;
  };
});

// 2. Si no lo entrenas, desde los 30 puedes perder de 3 a 5 % de músculo cada década.
M.escena('dato', M.ini('dato'), { tr: 'latigo', tema: 'rojo' }, (el) => {
  const t0 = M.ini('dato'), tEn = P('dato', 'entrenas'), t30 = P('dato', '30'), t3 = P('dato', '3'), t5 = P('dato', '5'), tDe = P('dato', 'década');
  const tg = nodo(el, '<div class="tag rojo" style="left:540px;top:200px;font-size:56px">SI NO LO ENTRENAS</div>');
  const big = nodo(el, `<div class="abs" style="left:0;right:0;top:320px;text-align:center;line-height:.9">
      <div class="num" style="font-size:190px;color:#FF3B30;text-shadow:0 0 50px rgba(255,59,48,.55)"></div>
      <div class="bc" style="font-size:54px;color:#fff">DE MÚSCULO <span style="color:#FF3B30">CADA DÉCADA</span></div></div>`);
  const D = [30, 40, 50, 60, 70].map((d, i) => nodo(el, `<div class="abs" style="left:${140 + i * 200 - 100}px;width:200px;top:740px;text-align:center">
      <div style="height:200px;display:flex;align-items:center;justify-content:center"><div class="m" style="transform-origin:50% 50%">${icono('musculo', { tam: 160, color: '#D4FF3F' })}</div></div>
      <div class="num" style="font-size:72px;color:#fff;margin-top:8px">${d}</div><div class="bc" style="font-size:30px;color:rgba(255,255,255,.55)">AÑOS</div></div>`));
  const fl = nodo(el, '<div class="abs" style="left:60px;width:960px;top:1080px;height:6px;border-radius:3px;background:linear-gradient(90deg,#D4FF3F,#FF3B30);box-shadow:0 0 20px rgba(255,59,48,.5);transform-origin:0 50%"></div>');
  const il = nodo(el, '<div class="abs bc" style="left:0;right:0;top:1110px;text-align:center;font-size:30px;color:rgba(255,255,255,.45);letter-spacing:.1em">ILUSTRATIVO</div>');
  const fu = fuente(el, 'Harvard Health Publishing · personas inactivas, desde los 30 años', { y: 1236, t0: t3 });
  M.sfx(tEn, 'alerta', -12); M.sfx(t3 - 0.1, 'caida', -10, { d: 0.8 }); M.sfx(t5 + 0.3, 'impacto', -8); M.golpe(t5 + 0.3, 8);
  return (t) => {
    verTag(tg, t, t0 + 0.1); fu(t);
    const b = r(t, t3 - 0.15, t3 + 0.1); ver(big, b, null);
    big.firstElementChild.textContent = t < t5 - 0.05 ? '−3%' : '−3 a 5%';
    big.firstElementChild.style.transform = `scale(${(1 + 0.15 * Math.exp(-Math.max(0, t - t5) * 6) * (t > t5)).toFixed(3)})`;
    D.forEach((d, i) => {
      const ti = tEn + i * ((tDe + 0.3 - tEn) / 5), a = r(t, ti - 0.1, ti + 0.2);
      ver(d, a, `translateY(${lerp(40, 0, eo(a)).toFixed(1)}px)`);
      const m = d.querySelector('.m'); m.style.transform = `scale(${(1 - 0.075 * i).toFixed(3)})`; m.style.opacity = (1 - 0.13 * i).toFixed(2);
    });
    ver(fl, r(t, tEn, tEn + 0.2), `scaleX(${eo(r(t, tEn, tDe + 0.4)).toFixed(3)})`); ver(il, r(t, tDe, tDe + 0.3), null);
  };
});

// 3. Es el músculo que te levanta de la silla, carga las bolsas del súper y te sostiene en la escalera.
M.escena('importa', M.ini('importa'), { tr: 'barra' }, (el) => {
  const t0 = M.ini('importa'), tLe = P('importa', 'levanta'), tCa = P('importa', 'carga'), tSo = P('importa', 'sostiene'), tEs = P('importa', 'escalera');
  const tg = nodo(el, '<div class="tag oscuro" style="left:540px;top:200px;font-size:54px">ES EL <span class="lima">MÚSCULO</span> QUE…</div>');
  const fila = (y, ic, a, b) => nodo(el, `<div class="panel" style="left:120px;top:${y}px;width:840px;height:230px;display:flex;align-items:center;gap:40px;padding:0 50px">
      <div class="ic">${icono(ic, { tam: 170, color: '#D4FF3F' })}</div><div class="bc" style="font-size:72px;color:#fff;line-height:.95">${a}<div class="lima" style="font-size:56px">${b}</div></div></div>`);
  const F = [[fila(360, 'silla', 'TE LEVANTA', 'DE LA SILLA'), tLe], [fila(630, 'bolsa', 'CARGA LAS BOLSAS', 'DEL SÚPER'), tCa], [fila(900, 'escalera', 'TE SOSTIENE', 'EN LA ESCALERA'), tSo]];
  F.forEach(([, tt]) => M.sfx(tt - 0.05, 'pop', -9));
  return (t) => {
    verTag(tg, t, t0 + 0.1);
    F.forEach(([e, tt], i) => {
      const a = entra(t, tt - 0.12, { desde: 0.7 }); ver(e, a.o, `scale(${a.s.toFixed(3)})`);
      e.querySelector('.ic').style.transform = `translateY(${(-10 * Math.abs(Math.sin((t - tt) * 3)) * (t > tt)).toFixed(1)}px)`;
      void i;
    });
    void tEs;
  };
});

// 4. Lo primero: pesas y suficiente proteína. Eso va antes que cualquier suplemento.
M.escena('base', M.ini('base'), { tr: 'latigo' }, (el) => {
  const tPr = P('base', 'primero'), tPe = P('base', 'pesas'), tPro = P('base', 'proteína'), tAn = P('base', 'antes'), tSu = P('base', 'suplemento');
  const tit = M.titular(el, 'base', [{ txt: 'LO *PRIMERO*', tam: 140 }], { top: 190 });
  const s = lienzo(el, { x: 540, y: 820, ancho: 900, vb: [900, 720] });
  const capa = (cls, d, txt, y, col, tam) => `<g class="${cls}" opacity="0"><path d="${d}" fill="${col === 'lima' ? 'rgba(212,255,63,.16)' : 'rgba(201,207,215,.1)'}" stroke="${col === 'lima' ? '#D4FF3F' : '#C9CFD7'}" stroke-width="5" filter="url(#neon)"/>
      <text x="450" y="${y}" text-anchor="middle" font-family="Barlow Condensed" font-weight="800" font-size="${tam}" fill="${col === 'lima' ? '#fff' : '#C9CFD7'}" letter-spacing="2">${txt}</text></g>`;
  s.innerHTML = capa('c1', 'M40,700 L860,700 L740,480 L160,480Z', 'PESAS', 620, 'lima', 92)
    + capa('c2', 'M172,460 L728,460 L620,262 L280,262Z', 'PROTEÍNA', 390, 'lima', 80)
    + capa('c3', 'M292,242 L608,242 L450,20Z', 'SUPLEMENTOS', 200, 'plata', 46);
  const an = nodo(el, '<div class="tag" style="left:540px;top:1210px;font-size:46px">ANTES QUE CUALQUIER SUPLEMENTO</div>');
  M.sfx(tPe, 'golpe', -8); M.sfx(tPro, 'golpe', -9); M.sfx(tSu, 'pop', -12);
  const G = ['.c1', '.c2', '.c3'].map((c) => s.querySelector(c));
  return (t) => {
    tit(t);
    [tPe, tPro, tSu].forEach((tt, i) => { const a = r(t, tt - 0.15, tt + 0.15); G[i].setAttribute('opacity', a.toFixed(2)); G[i].setAttribute('transform', `translate(0 ${lerp(-60, 0, eo(a)).toFixed(1)})`); });
    verTag(an, t, tAn - 0.1);
    void tPr;
  };
});

// 5. Sumando creatina a las pesas, adultos mayores ganaron más músculo y fuerza que solo con pesas; hasta se levantaban más veces de la silla en 30 s.
M.escena('creatina', M.ini('creatina'), { tr: 'barra' }, (el) => {
  const t0 = M.ini('creatina'), tSu = P('creatina', 'sumando'), tAd = P('creatina', 'adultos'), tGa = P('creatina', 'ganaron'), tMu = P('creatina', 'músculo'), tFu = P('creatina', 'fuerza'),
    tHa = P('creatina', 'hasta'), tSi = P('creatina', 'silla'), t30 = P('creatina', '30'), tSe = P1('creatina', 'segundos');
  const tg = nodo(el, `<div class="tag" style="left:540px;top:190px;font-size:54px">PESAS ${icono('mancuerna', { tam: 50, color: '#0B0B0B', grosor: 8, brillo: false })} + CREATINA</div>`);
  const card = estudio(el, { y: 480, revista: 'MED SCI SPORTS EXERC', anio: '2014', titulo: 'Creatina con pesas en adultos mayores: metaanálisis', n: 'Devries y Phillips · 357 adultos · edad promedio 64 · unas 12 semanas' });
  const fila = (txt, sub, y) => nodo(el, `<div class="panel" style="left:150px;top:${y}px;width:780px;height:116px;display:flex;align-items:center;gap:24px;padding:0 34px;border-color:rgba(212,255,63,.5)">
      ${icono('check', { tam: 74, color: '#D4FF3F' })}<div class="bc" style="font-size:58px;color:#fff">MÁS <span class="lima">${txt}</span></div>
      <div class="in" style="margin-left:auto;font-size:28px;color:rgba(255,255,255,.6)">${sub}</div></div>`);
  const A = fila('MÚSCULO', 'masa magra', 740), B = fila('FUERZA', 'pecho y pierna', 870);
  const si = nodo(el, `<div class="panel" style="left:150px;top:1000px;width:780px;height:150px;display:flex;align-items:center;gap:26px;padding:0 34px;border-color:rgba(212,255,63,.7);box-shadow:0 0 40px rgba(212,255,63,.25)">
      <div class="ic">${icono('silla', { tam: 100 })}</div><div class="bc" style="font-size:52px;color:#fff;line-height:.95">MÁS VECES DE PIE<div style="font-size:34px;color:#D4FF3F">PRUEBA DE LA SILLA</div></div>
      <div class="num" style="margin-left:auto;font-size:96px;color:#D4FF3F">30 s</div></div>`);
  const fu = fuente(el, 'Devries y Phillips, 2014 · <b>Medicine &amp; Science in Sports &amp; Exercise</b>', { y: 1236, t0: tAd });
  M.sfx(tSu, 'papel', -8); M.sfx(tMu, 'check', -8); M.sfx(tFu, 'check', -8); M.sfx(tHa, 'pop', -9); M.sfx(t30, 'tic', -8); M.sfx(tSe, 'ding', -9);
  return (t) => {
    verTag(tg, t, t0 + 0.1); fu(t);
    const c = r(t, tSu, tSu + 0.4); ver(card, cl(c * 3), `translateY(calc(-50% + ${lerp(120, 0, eo(c)).toFixed(1)}px)) rotate(${lerp(-5, 1, eo(c)).toFixed(2)}deg)`);
    [[A, tMu], [B, tFu]].forEach(([e, tt]) => { const a = r(t, tt - 0.15, tt + 0.15); ver(e, a, `translateX(${lerp(-80, 0, eo(a)).toFixed(1)}px)`); });
    const a = entra(t, tHa - 0.05, { desde: 0.7 }); ver(si, a.o, `scale(${a.s.toFixed(3)})`);
    si.querySelector('.ic').style.transform = `translateY(${(-12 * Math.abs(Math.sin((t - tHa) * 4)) * (t > tHa)).toFixed(1)}px)`;
    void tGa; void tSi;
  };
});

// 6. No previene ni cura nada, ni reemplaza el ejercicio. Si tomas medicamentos o tienes algo de riñón, primero tu médico.
M.escena('honesto', M.ini('honesto'), { tr: 'barra', tema: 'ambar' }, (el) => {
  const tPv = P('honesto', 'previene'), tCu = P('honesto', 'cura'), tRe = P('honesto', 'reemplaza'), tMe = P('honesto', 'medicamentos'), tRi = P('honesto', 'riñón'), tPr = P('honesto', 'primero'), tMd = P('honesto', 'médico');
  const no = (txt, y) => nodo(el, `<div class="panel" style="left:150px;top:${y}px;width:780px;height:120px;display:flex;align-items:center;gap:26px;padding:0 34px;border-color:rgba(255,176,32,.6)">
      ${icono('cruz', { tam: 76, color: '#FFB020' })}<div class="bc" style="font-size:54px;color:#fff;white-space:nowrap">${txt}</div></div>`);
  const N = [[no('NO PREVIENE', 220), tPv], [no('NO CURA', 360), tCu], [no('NO REEMPLAZA EL EJERCICIO', 500), tRe]];
  const doc = nodo(el, `<div class="panel" style="left:150px;top:720px;width:780px;height:400px;text-align:center;border-color:rgba(212,255,63,.6)">
      <div style="margin-top:40px">${icono('doctor', { tam: 160, color: '#D4FF3F' })}</div>
      <div class="bc" style="font-size:80px;color:#fff;line-height:.95">PRIMERO <span class="lima">TU MÉDICO</span></div>
      <div class="in" style="font-size:32px;color:rgba(255,255,255,.7);margin-top:12px">si tomas medicamentos o tienes algo de riñón</div></div>`);
  N.forEach(([, tt]) => M.sfx(tt - 0.05, 'error', -14)); M.sfx(tMe, 'pop', -10); M.sfx(tPr, 'ding', -10);
  return (t) => {
    N.forEach(([e, tt]) => { const a = r(t, tt - 0.15, tt + 0.15); ver(e, a, `translateX(${lerp(-80, 0, eo(a)).toFixed(1)}px)`); });
    const a = entra(t, tMe - 0.15, { desde: 0.8 }); ver(doc, a.o, `scale(${a.s.toFixed(3)})`);
    void tRi; void tMd;
  };
});

// 7. Producto y cierre.
final(M, {
  titulo: ['A CUALQUIER EDAD', 'MONOHIDRATADA'],
  chips: [
    { w: 'monohidratada', n: '', t: 'MONOHIDRATADA', sub: 'la forma más estudiada', icon: 'matraz' },
    { w: 'nutrition', n: '99.5%', t: 'PUREZA', sub: 'HPLC, por lote' },
    { w: 'hombres', n: '', t: 'ÉL Y ELLA', sub: 'hombres y mujeres', icon: 'persona' },
    { w: '5', n: '5 g', t: 'AL DÍA', sub: 'con tus pesas', icon: 'cuchara' },
  ],
  cta: { icono: 'compartir', texto: 'MÁNDASELO', sub: 'A TU MAMÁ O A TU PAPÁ' },
});

M.arrancar();
