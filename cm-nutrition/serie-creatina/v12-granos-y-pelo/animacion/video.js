// V12 «¿La creatina te saca granos… o te tira el pelo?» (referencia 12: el mito y de dónde salió).
import { Motor, nodo, ver, entra, r, cl, lerp, eo, eio, back } from '../../comun/motor.js';
import { cabeza } from '../../comun/ilustra.js';
import { estudio } from '../../comun/graficas.js';
import { fuente, sello, chipAnim, final } from '../../comun/bloques.js';
import { icono } from '../../comun/iconos.js';

const M = new Motor({ etiqueta: 'MITO 1/3' });
const P = (e, w, n) => M.P(e, w, n), P1 = (e, w, n) => M.P1(e, w, n);
const verTag = (e, t, t0, op = {}) => { const a = entra(t, t0, { desde: 0.7, ...op }); ver(e, a.o, `translateX(-50%) scale(${a.s.toFixed(3)})`); };

// 1. Gancho: ¿te saca granos o te tira el pelo?
M.escena('gancho', 0, { subs: false, luz: 1.1, tema: 'rojo' }, (el) => {
  const tG = P('gancho', 'granos'), tT = P('gancho', 'tira'), tP = P('gancho', 'pelo');
  const tit = M.titular(el, 'gancho', [{ txt: '¿LA CREATINA', tam: 100 }, { txt: 'TE SACA !GRANOS…!', tam: 112 }, { txt: 'O TE TIRA', tam: 100 }, { txt: 'EL !PELO?!', tam: 150 }], { top: 150 });
  const ca = cabeza(el, { x: 540, y: 1000, ancho: 470 });
  const q = nodo(el, '<div class="abs num" style="left:780px;top:760px;font-size:200px;color:#FF3B30;text-shadow:0 0 50px rgba(255,59,48,.7)">?</div>');
  M.sfx(tG, 'pop', -8); M.sfx(tG + 0.15, 'pop', -10); M.sfx(tT, 'caida', -10); M.golpe(tP, 10);
  return (t) => {
    tit(t);
    ver(ca.el, r(t, 0.1, 0.5), `translateY(${lerp(80, 0, eo(r(t, 0.1, 0.7))).toFixed(1)}px)`);
    ca.granos(r(t, tG - 0.1, tG + 0.6)); ca.caer(r(t, tT, tT + 1.6)); ca.aura(0.15 + 0.35 * r(t, tG, tG + 0.4), true);
    const a = entra(t, tP, { desde: 2 }); ver(q, a.o, `scale(${a.s.toFixed(3)}) rotate(${(10 * Math.sin(t * 4)).toFixed(1)}deg)`);
  };
});

// 2. El rumor: estudio de 2009 con jugadores de rugby; con dosis de carga, la DHT subió 56 %.
M.escena('rugby', M.ini('rugby'), { tr: 'latigo' }, (el) => {
  const t0 = M.ini('rugby'), tE = P('rugby', 'estudio'), tJ = P('rugby', 'jugadores'), tC = P('rugby', 'carga'), tH = P('rugby', 'hormona'), tD = P('rugby', 'dht'), t56 = P('rugby', '56');
  const tg = nodo(el, `<div class="tag rojo" style="left:540px;top:200px;font-size:56px">${icono('alerta', { tam: 56, color: '#fff', grosor: 8, brillo: false })} DE DÓNDE SALIÓ EL RUMOR</div>`);
  const card = estudio(el, { y: 560, revista: 'CLIN J SPORT MED', anio: '2009', titulo: 'Creatina en jugadores universitarios de rugby', n: 'van der Merwe y cols. · 20 jugadores · 3 semanas' });
  const rb = nodo(el, `<div class="abs" style="left:800px;top:790px;transform:rotate(-14deg)">${icono('rugby', { tam: 170, color: '#D4FF3F' })}</div>`);
  const ca = chipAnim(el, M, { n: '25 g', t: 'DOSIS DE CARGA', sub: 'al día, la primera semana', icon: 'cuchara', x: 540, y: 860 }, tC - 0.1, { sale: tH - 0.2 });
  const big = nodo(el, `<div class="abs" style="left:0;right:0;top:820px;text-align:center">
      <div class="bc" style="font-size:60px;color:rgba(255,255,255,.75)">HORMONA <span style="color:#fff">DHT</span></div>
      <div class="num" style="font-size:250px;color:#FF3B30;text-shadow:0 0 60px rgba(255,59,48,.55);line-height:1"></div></div>`);
  const fu = fuente(el, 'van der Merwe y cols., 2009 · <b>Clinical Journal of Sport Medicine</b>', { y: 1236, t0: tE });
  M.sfx(tE - 0.1, 'papel', -8); M.sfx(tJ, 'swing', -12); M.sfx(tD, 'alerta', -12); M.sfx(t56 - 0.2, 'subida', -10, { d: 0.6 }); M.sfx(t56 + 0.4, 'impacto', -8); M.golpe(t56 + 0.4, 10);
  return (t) => {
    verTag(tg, t, t0 + 0.05); ca(t); fu(t);
    const c = r(t, tE - 0.2, tE + 0.3); ver(card, cl(c * 3), `translateY(calc(-50% + ${lerp(120, 0, eo(c)).toFixed(1)}px)) rotate(${lerp(6, -1.5, eo(c)).toFixed(2)}deg)`);
    const b = entra(t, tJ - 0.1, { desde: 1.6 }); ver(rb, b.o * (1 - r(t, tH - 0.3, tH)), `rotate(${(-14 + 6 * Math.sin(t * 3)).toFixed(1)}deg) scale(${b.s.toFixed(3)})`);
    ver(big, r(t, tH - 0.2, tH + 0.1), null);
    const k = eo(r(t, t56 - 0.2, t56 + 0.6)); big.lastElementChild.textContent = t < t56 - 0.2 ? '' : `+${Math.round(56 * k)}%`;
  };
});

// 3. La DHT se relaciona con piel grasa y caída del pelo… pero nadie les revisó ni la piel ni el pelo.
M.escena('nadie', M.ini('nadie'), { tr: 'latigo' }, (el) => {
  const tPi = P('nadie', 'piel'), tCa = P('nadie', 'caída'), tPe = P('nadie', 'pero'), tN = P('nadie', 'nadie'), tR = P('nadie', 'revisó'), tFin = P1('nadie', 'pelo', 2);
  const tit = M.titular(el, 'nadie', [{ txt: 'LA DHT SE', tam: 100 }, { txt: 'RELACIONA CON…', tam: 100 }], { top: 190, sale: tPe - 0.2 });
  const A = chipAnim(el, M, { t: 'PIEL GRASA', sub: 'y granos', icon: 'gota', x: 540, y: 520 }, tPi, { sale: tPe - 0.1 });
  const B = chipAnim(el, M, { t: 'CAÍDA DEL PELO', sub: 'en quien ya tiene tendencia', icon: 'alerta', x: 540, y: 690 }, tCa, { sale: tPe - 0.1 });
  const pe = nodo(el, '<div class="cen bc" style="top:200px;font-size:120px;color:#fff;line-height:.95">PERO <span class="rojo">NADIE</span><div style="font-size:84px">LES REVISÓ…</div></div>');
  const ca = cabeza(el, { x: 540, y: 860, ancho: 420 });
  const lu = nodo(el, `<div class="abs" style="left:0;top:0">${icono('lupa', { tam: 200, color: '#D4FF3F' })}</div>`);
  const no = nodo(el, `<div class="abs" style="left:300px;top:1090px;width:480px;display:flex;justify-content:space-around">
      <div class="bc" style="font-size:52px;color:#fff;display:flex;align-items:center;gap:10px">${icono('cruz', { tam: 60, color: '#FF3B30' })} PIEL</div>
      <div class="bc" style="font-size:52px;color:#fff;display:flex;align-items:center;gap:10px">${icono('cruz', { tam: 60, color: '#FF3B30' })} PELO</div></div>`);
  const se = sello(el, M, { texto: 'NO LO MIDIERON', x: 540, y: 860, t0: tFin - 0.05, rot: -8, tam: 100 });
  M.sfx(tN, 'golpe', -8); M.sfx(tR, 'trazo', -12, { d: 1 });
  return (t) => {
    tit(t); A(t); B(t);
    const a = entra(t, tPe - 0.05, { desde: 0.8 }); ver(pe, a.o, `scale(${a.s.toFixed(3)})`);
    ver(ca.el, r(t, tPe, tPe + 0.4), null); ca.aura(0.2, false); ca.granos(0); ca.caer(0);
    const u = r(t, tR - 0.3, tFin), ang = u * 6.28 * 1.2;
    ver(lu, r(t, tR - 0.3, tR) * (1 - r(t, tFin, tFin + 0.2)), `translate(${(440 + 120 * Math.cos(ang)).toFixed(1)}px, ${(700 + 110 * Math.sin(ang)).toFixed(1)}px)`);
    ver(no, r(t, P('nadie', 'ni') - 0.1, P('nadie', 'ni') + 0.2), null);
    se(t);
  };
});

// 4. En 2025, un estudio de 12 semanas con 45 hombres lo midió directo: ni la DHT ni el pelo cambiaron.
M.escena('estudio', M.ini('estudio'), { tr: 'barra' }, (el) => {
  const t0 = M.ini('estudio'), t25 = P('estudio', '2025'), t12 = P('estudio', '12'), t45 = P('estudio', '45'), tMi = P('estudio', 'midió'), tNi = P('estudio', 'ni'), tCam = P('estudio', 'cambiaron');
  const card = estudio(el, { y: 520, revista: 'JISSN', anio: '2025', titulo: '¿La creatina causa caída del pelo? Ensayo aleatorizado de 12 semanas', n: '5 g al día contra placebo · hombres que entrenan' });
  const st = nodo(el, `<div class="abs" style="left:110px;top:780px;width:860px;display:flex;gap:30px">
      <div class="panel" style="position:relative;flex:1;height:200px;text-align:center"><div class="num" style="font-size:110px;color:#D4FF3F;margin-top:20px">12</div><div class="bc" style="font-size:40px;color:#fff">SEMANAS</div></div>
      <div class="panel" style="position:relative;flex:1;height:200px;text-align:center"><div class="num" style="font-size:110px;color:#D4FF3F;margin-top:20px">45</div><div class="bc" style="font-size:40px;color:#fff">HOMBRES</div></div></div>`);
  const res = nodo(el, `<div class="abs" style="left:110px;top:1020px;width:860px;display:flex;gap:30px">${['DHT', 'PELO'].map((x) => `<div class="panel" style="position:relative;flex:1;height:150px;display:flex;align-items:center;justify-content:center;gap:18px;border-color:rgba(212,255,63,.5)">
      ${icono('check', { tam: 80, color: '#D4FF3F' })}<div class="bc" style="font-size:52px;color:#fff;line-height:.95">${x}<div style="font-size:30px;color:#D4FF3F">SIN CAMBIOS</div></div></div>`).join('')}</div>`);
  const fu = fuente(el, 'Ensayo aleatorizado con placebo, 2025 · <b>Journal of the International Society of Sports Nutrition</b>', { y: 1236, t0: t25 });
  const S = [...st.children], R = [...res.children];
  M.sfx(t25 - 0.1, 'papel', -8); M.sfx(t12, 'pop', -10); M.sfx(t45, 'pop', -10); M.sfx(tNi, 'check', -8); M.sfx(tCam - 0.2, 'check', -8); M.sfx(tCam + 0.3, 'ding', -10);
  return (t) => {
    fu(t);
    const c = r(t, t0, t0 + 0.5); ver(card, cl(c * 3), `translateY(calc(-50% + ${lerp(120, 0, eo(c)).toFixed(1)}px)) rotate(${lerp(-5, 1, eo(c)).toFixed(2)}deg)`);
    [t12, t45].forEach((tt, i) => { const a = entra(t, tt - 0.1, { desde: 0.6 }); ver(S[i], a.o, `scale(${a.s.toFixed(3)})`); });
    [tNi, tCam - 0.2].forEach((tt, i) => { const a = entra(t, tt - 0.05, { desde: 0.6 }); ver(R[i], a.o, `scale(${a.s.toFixed(3)})`); });
    void tMi;
  };
});

// 5. ¿Y los granos? No hay estudios que los liguen a la creatina. Los pocos casos: batidos de proteína de suero, y mejoraron al dejarlos.
M.escena('granos', M.ini('granos'), { tr: 'latigo' }, (el) => {
  const tNo = P('granos', 'no'), tLi = P('granos', 'liguen'), tCas = P('granos', 'casos'), tBa = P('granos', 'batidos'), tSu = P('granos', 'suero'), tMe = P('granos', 'mejoraron');
  const tit = M.titular(el, 'granos', [{ txt: '¿Y LOS *GRANOS?*', tam: 130 }], { top: 190 });
  const ce = nodo(el, `<div class="panel" style="left:140px;top:400px;width:800px;height:300px;display:flex;align-items:center;gap:40px;padding:0 50px">
      <div class="num" style="font-size:230px;line-height:1;color:#FF3B30;text-shadow:0 0 50px rgba(255,59,48,.5)">0</div>
      <div class="bc" style="font-size:60px;color:#fff;line-height:1">ESTUDIOS QUE LOS LIGUEN A LA <span class="lima">CREATINA</span></div></div>`);
  const ba = nodo(el, `<div class="panel" style="left:140px;top:740px;width:800px;height:300px;display:flex;align-items:center;gap:40px;padding:0 50px;border-color:rgba(255,176,32,.5)">
      ${icono('vaso', { tam: 180, color: '#FFB020' })}
      <div class="bc" style="font-size:44px;color:rgba(255,255,255,.7);line-height:1.05">LOS POCOS CASOS:<div style="font-size:64px;color:#FFB020">BATIDOS DE PROTEÍNA DE SUERO</div></div></div>`);
  const me = chipAnim(el, M, { t: 'MEJORARON AL DEJARLOS', sub: 'los batidos, no la creatina', icon: 'check', x: 540, y: 1120 }, tMe);
  const fu = fuente(el, 'Silverberg, 2012 · <b>Cutis</b> · Cengiz y cols., 2017 · <b>Health Promotion Perspectives</b>', { y: 1236, t0: tCas });
  M.sfx(tNo, 'error', -12); M.sfx(tBa, 'whoosh', -10);
  return (t) => {
    tit(t); me(t); fu(t);
    const a = entra(t, tNo - 0.1, { desde: 0.7 }); ver(ce, a.o, `scale(${a.s.toFixed(3)})`);
    ce.querySelector('.num').style.transform = `scale(${(1 + 0.3 * Math.exp(-Math.max(0, t - tLi) * 6) * (t > tLi)).toFixed(3)})`;
    const b = entra(t, tCas - 0.1, { desde: 0.7 }); ver(ba, b.o, `scale(${b.s.toFixed(3)})`);
    void tSu;
  };
});

// 6. Cada piel es distinta: si te salen, ve con un dermatólogo antes de culpar a la creatina.
M.escena('ojo', M.ini('ojo'), { tr: 'barra', tema: 'ambar' }, (el) => {
  const tD = P('ojo', 'distinta'), tSa = P('ojo', 'salen'), tDe = P('ojo', 'dermatólogo'), tCu = P('ojo', 'culpar');
  const tit = M.titular(el, 'ojo', [{ txt: 'CADA PIEL ES', tam: 110 }, { txt: '*DISTINTA*', tam: 160 }], { top: 190 });
  const ca = cabeza(el, { x: 540, y: 760, ancho: 400 });
  const doc = chipAnim(el, M, { t: 'VE CON UN DERMATÓLOGO', sub: 'si te salen granos', icon: 'doctor', x: 540, y: 1040 }, tDe - 0.1);
  const cu = nodo(el, '<div class="tag" style="left:540px;top:1160px;font-size:44px">ANTES DE CULPAR A LA CREATINA</div>');
  return (t) => {
    tit(t); doc(t);
    ver(ca.el, r(t, M.ini('ojo') + 0.2, M.ini('ojo') + 0.6), null); ca.granos(r(t, tSa - 0.1, tSa + 0.5) * 0.6); ca.caer(0); ca.aura(0.3, false);
    verTag(cu, t, tCu - 0.15);
  };
});

// 7. Producto y cierre.
final(M, {
  chips: [
    { w: 'cm', n: '', t: 'MONOHIDRATADA', sub: 'la forma más estudiada', icon: 'matraz' },
    { w: 'ingrediente', n: '1', t: 'INGREDIENTE', sub: 'nada más' },
    { w: 'nada', n: '', t: 'SIN SABOR', sub: 'mézclala con lo que quieras', icon: 'vaso' },
    { w: 'más', n: '99.5%', t: 'PUREZA', sub: 'HPLC, por lote' },
  ],
  cta: { icono: 'compartir', texto: 'MÁNDASELO', sub: 'A QUIEN LA DEJÓ POR UN RUMOR' },
});

M.arrancar();
