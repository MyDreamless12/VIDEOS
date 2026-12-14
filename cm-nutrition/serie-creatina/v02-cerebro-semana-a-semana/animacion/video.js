// V02 «Esto le pasa a tu cerebro cuando empiezas a tomar creatina» (referencia 02: el cerebro semana a semana).
import { Motor, nodo, ver, entra, r, cl, lerp, eo, eio, back, azar } from '../../comun/motor.js';
import { cerebro, cuerpo, bateria, enjambre, lienzo, el as svgEl } from '../../comun/ilustra.js';
import { anillo, lineaTiempo } from '../../comun/graficas.js';
import { fuente, sello, chipAnim, final, hud } from '../../comun/bloques.js';
import { icono } from '../../comun/iconos.js';

const M = new Motor();
const P = (e, w, n) => M.P(e, w, n), P1 = (e, w, n) => M.P1(e, w, n);
const ETAPAS = ['DÍA 1', 'SEMANAS', 'MESES'];
// línea de tiempo de arriba: entra en la escena con el nodo anterior y avanza al suyo
function etapas(el, t0, de, a) {
  const lt = lineaTiempo(el, { x: 540, y: 196, ancho: 900, nodos: ETAPAS });
  M.sfx(t0 + 0.25, 'bip', -14, { f: 1500 });
  return (t) => lt.upd(lerp(de, a, eio(r(t, t0, t0 + 0.6))));
}
const tagC = (el, html, y, css = '') => nodo(el, `<div class="tag ${css}" style="left:540px;top:${y}px">${html}</div>`);
const verTag = (e, t, t0, op = {}) => { const a = entra(t, t0, { desde: 0.7, ...op }); ver(e, a.o, `translateX(-50%) scale(${a.s.toFixed(3)})`); };

// 1. Gancho: el cerebro en un escáner, se enciende con la palabra «creatina».
M.escena('gancho', 0, { subs: false, luz: 1.2 }, (el) => {
  const h = hud(el, { x: 540, y: 1060, r: 420 });
  const ce = cerebro(el, { x: 540, y: 1060, ancho: 740, semilla: 8 });
  const tit = M.titular(el, 'gancho', [{ txt: 'ESTO LE PASA A TU', tam: 104 }, { txt: '*CEREBRO*', tam: 210 }, { txt: 'CUANDO EMPIEZAS A', tam: 92 }, { txt: 'TOMAR *CREATINA*', tam: 128 }], { top: 190 });
  const tC = P('gancho', 'creatina');
  const scan = nodo(el, '<div class="abs" style="left:150px;width:780px;height:6px;background:linear-gradient(90deg,rgba(212,255,63,0),#EFFFB0,rgba(212,255,63,0));box-shadow:0 0 30px #D4FF3F"></div>');
  M.golpe(tC, 14); M.chispas(tC, 540, 1060, { n: 46 }); M.destello(tC, 0.35); M.sfx(tC, 'electrico', -12);
  return (t, lt) => {
    h(t, eo(r(t, 0, 0.6)));
    const k = 0.25 + 0.75 * eo(r(t, tC - 0.1, tC + 0.5));
    ce.energia(k * (0.9 + 0.1 * Math.sin(t * 7))); ce.chispas(t, k);
    ver(ce.el, 1, `scale(${(lerp(0.9, 1, eo(r(t, 0, 0.7))) * (1 + 0.05 * Math.exp(-Math.max(0, t - tC) * 5) * (t > tC))).toFixed(3)})`);
    const u = (t * 0.55) % 1; ver(scan, Math.sin(Math.PI * u) * 0.8, `translateY(${lerp(790, 1330, u).toFixed(1)}px)`);
    tit(t);
  };
});

// 2. Día 1: llega a la sangre en ~1 hora, pero los músculos se quedan con casi toda.
M.escena('dia1', M.ini('dia1'), { tr: 'latigo' }, (el) => {
  const et = etapas(el, M.ini('dia1'), -0.6, 0);
  const cu = cuerpo(el, { x: 540, y: 790, alto: 900 });
  const sangre = enjambre(cu.capaParticulas, cu.ruta('sangre'), { n: 22, color: '#FF6B5E', r0: 6, semilla: 4 });
  const brazo = enjambre(cu.capaParticulas, cu.ruta('brazo'), { n: 16, r0: 6, semilla: 5 });
  const pierna = enjambre(cu.capaParticulas, cu.ruta('pierna'), { n: 16, r0: 6, semilla: 6 });
  const cere = enjambre(cu.capaParticulas, cu.ruta('cerebro'), { n: 3, r0: 6, semilla: 7, cola: 0.1 });
  const tS = P('dia1', 'sangre'), tH = P('dia1', 'hora'), tM = P('dia1', 'músculos'), tT = P('dia1', 'toda');
  const hora = chipAnim(el, M, { t: '≈ 1 HORA', sub: 'pico en la sangre', icon: 'reloj', x: 820, y: 560 }, tH);
  const mus = chipAnim(el, M, { n: '≈ 95%', t: 'en tus', sub: 'músculos', x: 260, y: 980 }, tT);
  const fu = fuente(el, 'Harris y cols., 1992 · <b>Clinical Science</b>', { y: 1236, t0: tH });
  M.sfx(tS, 'latido', -8); M.sfx(tM - 0.1, 'subida', -12, { d: 0.5 });
  return (t, lt) => {
    et(t); hora(t); mus(t); fu(t);
    cu.venas(0.25 + 0.75 * eo(r(t, tS - 0.1, tS + 0.4)) * (1 - 0.6 * r(t, tM, tM + 0.5)));
    sangre(((t - tS) * 0.55) % 1, r(t, tS - 0.1, tS + 0.2));
    const km = r(t, tM - 0.1, tT);
    brazo(((t - tM) * 0.6) % 1, km > 0 ? 1 : 0); pierna(((t - tM) * 0.6 + 0.4) % 1, km > 0 ? 1 : 0); cere(((t - tM) * 0.3) % 1, km > 0 ? 0.6 : 0);
    cu.musculos(eo(km) * (0.85 + 0.15 * Math.sin(t * 6)));
    cu.organo('cerebro', 0.35 + 0.15 * Math.sin(t * 3));
    cu.haz(((lt) * 0.35) % 1);
  };
});

// 3. Primeras semanas: los músculos se llenan primero; al cerebro le llega poco por la barrera.
M.escena('semanas', M.ini('semanas'), { tr: 'latigo' }, (el) => {
  const t0 = M.ini('semanas');
  const et = etapas(el, t0, 0, 1);
  const bM = bateria(el, { x: 250, y: 720, alto: 520 }), bC = bateria(el, { x: 830, y: 720, alto: 520 });
  const eM = nodo(el, `<div class="abs bc" style="left:70px;width:360px;top:1000px;text-align:center;font-size:54px;color:#fff">${icono('musculo', { tam: 70 })}<br>MÚSCULOS</div>`);
  const eC = nodo(el, `<div class="abs bc" style="left:650px;width:360px;top:1000px;text-align:center;font-size:54px;color:#fff">${icono('cerebro', { tam: 70 })}<br>CEREBRO</div>`);
  // la barrera: una pared de hexágonos de luz; las partículas rebotan y solo unas cuantas pasan
  const s = lienzo(el, { x: 540, y: 720, ancho: 1080, vb: [1080, 640] });
  let hex = '';
  for (let j = 0; j < 12; j++) for (let i = 0; i < 2; i++) { const cx = 640 + i * 34 + (j % 2) * 17, cy = 30 + j * 50; hex += `<path d="M${cx},${cy - 22} l19,11 v22 l-19,11 l-19,-11 v-22Z"/>`; }
  s.innerHTML = `<rect class="pared" x="618" y="0" width="84" height="640" fill="url(#rLima)" opacity="0"/><g class="hex" fill="rgba(212,255,63,.08)" stroke="#D4FF3F" stroke-width="2.5" opacity="0" filter="url(#neon)">${hex}</g><g class="pp"></g>`;
  const q = azar(31), pp = s.querySelector('.pp');
  const PS = Array.from({ length: 34 }, (_, i) => ({ f: q(), y: 60 + q() * 520, pasa: i % 6 === 0, e: svgEl(pp, 'circle', { r: 0, fill: '#D4FF3F', filter: 'url(#neon)' }) }));
  const tMu = P('semanas', 'músculos'), tPr = P1('semanas', 'primero'), tCe = P('semanas', 'cerebro'), tB = P('semanas', 'barrera'), tPo = P('semanas', 'poco');
  const lB = nodo(el, `<div class="tag oscuro" style="left:540px;top:400px;font-size:40px">${icono('escudo', { tam: 46, grosor: 8, brillo: false })} BARRERA DEL CEREBRO</div>`);
  const rap = nodo(el, '<div class="tag" style="left:250px;top:1140px;font-size:42px">RÁPIDO</div>');
  const len = nodo(el, '<div class="tag rojo" style="left:830px;top:1140px;font-size:42px">LENTO</div>');
  M.sfx(tMu, 'trazo', -12, { d: tPr - tMu + 0.4 }); M.sfx(tB, 'electrico', -10); M.sfx(tPo, 'error', -16);
  return (t) => {
    et(t);
    const kM = eo(r(t, tMu, tPr + 0.5)), kC = 0.22 * eo(r(t, tCe, t0 + 7.5));
    bM.nivel(0.12 + 0.86 * kM, 'lima', t); bC.nivel(0.12 + kC, 'ambar', t);
    ver(eM, 1, null); ver(eC, 1, null);
    verTag(rap, t, tPr - 0.2); verTag(len, t, P('semanas', 'lento') - 0.1);
    const kb = r(t, tB - 0.1, tB + 0.3);
    s.querySelector('.hex').setAttribute('opacity', (kb * (0.75 + 0.25 * Math.sin(t * 9))).toFixed(2));
    s.querySelector('.pared').setAttribute('opacity', (kb * 0.5).toFixed(2));
    verTag(lB, t, tB);
    for (const p of PS) {
      if (kb <= 0) { p.e.setAttribute('r', 0); continue; }
      const u = ((t - tB) * 0.8 + p.f) % 1;
      let x, a = 1;
      if (p.pasa) x = lerp(380, 760, u);
      else { x = u < 0.6 ? lerp(380, 610, u / 0.6) : lerp(610, 470, (u - 0.6) / 0.4); a = u < 0.6 ? 1 : 1 - (u - 0.6) / 0.4; }
      p.e.setAttribute('cx', x.toFixed(1)); p.e.setAttribute('cy', p.y.toFixed(1)); p.e.setAttribute('r', (5 * a * kb).toFixed(2));
      p.e.setAttribute('fill', p.pasa && x > 640 ? '#FFB020' : '#D4FF3F');
    }
  };
});

// 4. Con el tiempo sube 5–10 %; parece poco, pero el cerebro gasta el 20 % de tu energía.
M.escena('sube', M.ini('sube'), { tr: 'latigo' }, (el) => {
  const t0 = M.ini('sube');
  const et = etapas(el, t0, 1, 2);
  const tCr = P('sube', 'creatina'), t5 = P('sube', '5'), t10 = P('sube', '10'), tPe = P('sube', 'pero'), t20 = P('sube', '20');
  const A = nodo(el, '<div class="abs" style="left:0;top:0;width:1080px;height:1920px;transform-origin:540px 700px"></div>');
  const ce = cerebro(A, { x: 540, y: 640, ancho: 640, semilla: 8 });
  const num = nodo(A, '<div class="cen num" style="top:930px;font-size:230px;color:#D4FF3F;text-shadow:0 0 50px rgba(212,255,63,.5)"></div>');
  const sub = nodo(A, '<div class="cen bc" style="top:1150px;font-size:50px;color:#fff;letter-spacing:.04em">MÁS CREATINA EN TU CEREBRO</div>');
  const B = nodo(el, '<div class="abs" style="left:0;top:0;width:1080px;height:1920px"></div>');
  const an = anillo(B, { x: 540, y: 720, r: 250, grosor: 46 });
  const cIc = nodo(B, `<div class="abs" style="left:440px;top:560px">${icono('cerebro', { tam: 200, color: '#D4FF3F' })}</div>`);
  const pct = nodo(B, '<div class="cen num" style="top:1035px;font-size:170px;color:#fff"></div>');
  const de = nodo(B, '<div class="cen bc" style="top:1185px;font-size:48px;color:#D4FF3F">DE LA ENERGÍA DE TU CUERPO</div>');
  const fu = fuente(el, 'Dechent y cols., 1999 · <b>American Journal of Physiology</b>', { y: 1236, t0: t5, t1: tPe });
  M.sfx(t5, 'rodar', -12, { d: t10 - t5 + 0.3 }); M.sfx(t10 + 0.3, 'ding', -12);
  M.sfx(tPe - 0.15, 'whoosh', -10); M.sfx(t20 - 0.1, 'trazo', -10, { d: 0.9 }); M.sfx(t20 + 0.8, 'golpe', -8);
  return (t) => {
    et(t); fu(t);
    const sale = eio(r(t, tPe - 0.2, tPe + 0.3));
    ver(A, 1 - sale, `scale(${lerp(1, 0.7, sale).toFixed(3)}) translateY(${lerp(0, -200, sale).toFixed(1)}px)`);
    ce.energia(0.3 + 0.55 * eo(r(t, tCr, t10 + 0.4))); ce.chispas(t, 0.5 + 0.5 * r(t, t5, t10));
    const v = t < t10 ? lerp(0, 5, eo(r(t, t5, t5 + 0.35))) : 10;
    num.textContent = t < t5 - 0.05 ? '' : t < t10 ? `+${Math.round(v)}%` : '+5–10%';
    ver(num, r(t, t5 - 0.1, t5 + 0.1), `scale(${(1 + 0.12 * Math.exp(-Math.max(0, t - t10) * 6) * (t > t10)).toFixed(3)})`);
    ver(sub, r(t, t10, t10 + 0.3), null);
    const kb = r(t, tPe - 0.1, tPe + 0.3);
    ver(B, kb, `scale(${lerp(1.15, 1, eo(kb)).toFixed(3)})`);
    const k20 = 0.2 * eo(r(t, t20 - 0.1, t20 + 0.8));
    an.upd(k20, t);
    ver(cIc, kb, null);
    pct.textContent = `${Math.round(k20 * 100)}%`; ver(pct, r(t, t20 - 0.2, t20), null);
    ver(de, r(t, t20 + 0.3, t20 + 0.6), null);
  };
});

// 5. ¿Cuándo se nota? En los días pesados (dormiste mal): ahí los estudios vieron más diferencia.
M.escena('dias', M.ini('dias'), { tr: 'zoom', tema: 'azul' }, (el) => {
  const tit = M.titular(el, 'dias', ['¿CUÁNDO SE *NOTA?*'], { top: 200, tam: 140, sale: P('dias', 'ahí') - 0.3 });
  const tD = P('dias', 'días'), tDo = P('dias', 'dormiste'), tCa = P('dias', 'cabeza'), tMa = P('dias', 'más', 1), tA = P('dias', 'ahí'), tE = P('dias', 'estudios'), tDi = P('dias', 'diferencia');
  const noche = nodo(el, `<div class="panel" style="left:150px;top:400px;width:780px;height:360px;overflow:hidden">
      <div class="abs" style="left:46px;top:48px">${icono('luna', { tam: 210, color: '#9CC2FF' })}</div>
      <div class="abs num" style="left:300px;top:70px;font-size:170px;color:#fff;text-shadow:0 0 40px rgba(120,170,255,.6)">3:47</div>
      <div class="abs bc" style="left:306px;top:236px;font-size:52px;color:#9CC2FF;letter-spacing:.08em">AM · 4 H DE SUEÑO</div>
      <div class="abs zz" style="left:220px;top:40px">${icono('zzz', { tam: 90, color: '#9CC2FF' })}</div></div>`);
  const ba = bateria(el, { x: 540, y: 1000, alto: 330 });
  const ce = nodo(el, `<div class="abs" style="left:640px;top:900px">${icono('cerebro', { tam: 170, color: '#FF3B30' })}</div>`);
  // efecto de la creatina según el día: barras horizontales cualitativas
  const G = nodo(el, `<div class="panel" style="left:110px;top:420px;width:860px;height:560px">
      <div class="hud" style="left:44px;top:36px">EFECTO DE LA CREATINA EN LA MENTE</div>
      <div class="abs bc" style="left:44px;top:120px;font-size:56px;color:#fff">${icono('luna', { tam: 56, color: '#fff' })} DESCANSADO</div>
      <div class="abs" style="left:44px;top:200px;width:772px;height:70px;border-radius:14px;background:rgba(255,255,255,.06)"><div class="b1" style="height:100%;width:0;border-radius:14px;background:linear-gradient(90deg,#8DB800,#D4FF3F)"></div></div>
      <div class="abs bc" style="left:44px;top:320px;font-size:56px;color:#fff">${icono('zzz', { tam: 56, color: '#fff' })} DESVELADO</div>
      <div class="abs" style="left:44px;top:400px;width:772px;height:70px;border-radius:14px;background:rgba(255,255,255,.06)"><div class="b2" style="height:100%;width:0;border-radius:14px;background:linear-gradient(90deg,#8DB800,#D4FF3F);box-shadow:0 0 30px rgba(212,255,63,.6)"></div></div>
      <div class="abs in" style="right:44px;top:490px;font-size:24px;color:rgba(255,255,255,.5)">Ilustrativo</div></div>`);
  const b1 = G.querySelector('.b1'), b2 = G.querySelector('.b2');
  const mas = nodo(el, '<div class="tag" style="left:540px;top:1040px;font-size:54px">MÁS DIFERENCIA CUANDO NO DORMISTE</div>');
  const fu = fuente(el, 'Gordji-Nejad y cols., 2024 · <b>Scientific Reports</b> · McMorris y cols., 2006', { y: 1150, t0: tE });
  M.sfx(tDo, 'alarma', -16); M.sfx(tCa, 'error', -14); M.sfx(tE, 'trazo', -12, { d: 1.0 }); M.sfx(tDi, 'ding', -12);
  return (t) => {
    tit(t); fu(t);
    const salA = r(t, tA - 0.3, tA);
    { const a = entra(t, tD - 0.1, { desde: 0.8 }); ver(noche, a.o * (1 - salA), `scale(${a.s.toFixed(3)})`); noche.querySelector('.zz').style.transform = `translateY(${(-12 * Math.sin(t * 3)).toFixed(1)}px)`; }
    const kb = r(t, tCa - 0.2, tCa + 0.1) * (1 - salA);
    ver(ba.el, kb, null); ver(ce, kb * (0.7 + 0.3 * Math.sin(t * 10)), null);
    ba.nivel(lerp(0.5, 0.1, eo(r(t, tCa, tMa + 0.4))), r(t, tCa, tMa) > 0.5 ? 'rojo' : 'ambar', t);
    ver(G, r(t, tA - 0.1, tA + 0.25), `translateY(${lerp(40, 0, eo(r(t, tA - 0.1, tA + 0.3))).toFixed(1)}px)`);
    b1.style.width = `${(30 * eo(r(t, tE, tE + 0.7))).toFixed(1)}%`;
    b2.style.width = `${(78 * eo(r(t, tE + 0.4, tDi + 0.3))).toFixed(1)}%`;
    verTag(mas, t, tDi);
  };
});

// 6. Sin exagerar: no te vuelve un genio; es energía de reserva cuando más la necesitas.
M.escena('honesto', M.ini('honesto'), { tr: 'glitch' }, (el) => {
  const tG = P('honesto', 'genio'), tE = P('honesto', 'energía'), tR = P('honesto', 'reserva'), tN = P('honesto', 'necesita');
  const tit = M.titular(el, 'honesto', ['!NO! TE VUELVE', 'UN ~GENIO~'], { top: 250, tam: 170, sale: tE - 0.25 });
  const raya = nodo(el, '<div class="abs" style="left:180px;top:470px;width:720px;height:22px;background:#FF3B30;box-shadow:0 0 30px rgba(255,59,48,.7);transform-origin:0 50%"></div>');
  const ce = cerebro(el, { x: 540, y: 690, ancho: 560, semilla: 3 });
  const ba = bateria(el, { x: 540, y: 1020, alto: 240 });
  const tg = nodo(el, `<div class="tag" style="left:540px;top:300px;font-size:76px;padding:16px 34px 10px">${icono('rayo', { tam: 80, color: '#0B0B0B', grosor: 8, brillo: false })} ENERGÍA DE RESERVA</div>`);
  M.sfx(tG + 0.3, 'error', -12); M.sfx(tR, 'subida', -10, { d: 0.5 }); M.sfx(tR + 0.5, 'impacto', -10);
  return (t) => {
    tit(t);
    const kr = r(t, tG + 0.3, tG + 0.55); ver(raya, kr * (1 - r(t, tE - 0.25, tE)), `scaleX(${eo(kr).toFixed(3)}) rotate(-4deg)`);
    const k = r(t, tE - 0.2, tE + 0.3);
    ver(ce.el, k, `scale(${lerp(0.8, 1, eo(k)).toFixed(3)})`); ce.energia(0.3 + 0.7 * eo(r(t, tR, tN))); ce.chispas(t, r(t, tR, tN));
    ver(ba.el, k, null); ba.nivel(lerp(0.2, 0.9, eo(r(t, tR, tR + 0.9))), 'lima', t);
    verTag(tg, t, tR - 0.05);
  };
});

// 7. Producto y cierre.
final(M, {
  chips: [
    { w: 'monohidratada', n: '', t: 'MONOHIDRATADA', sub: 'la forma más estudiada', icon: 'matraz' },
    { w: '5', n: '5 g', t: 'AL DÍA', sub: 'una cucharada' },
    { w: 'entrenes', n: '', t: 'ENTRENES O NO', sub: 'diario, sin pausas', icon: 'calendario' },
    { w: 'no', n: '99.5%', t: 'PUREZA', sub: 'HPLC, por lote' },
  ],
  cta: { icono: 'compartir', texto: 'MÁNDASELO', sub: 'A QUIEN SIEMPRE ANDA DESVELADO' },
});

M.arrancar();
