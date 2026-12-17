// V07 «¿La creatina sirve si no vas al gym? Sí… pero no para lo que crees» (referencia 07: con y sin entrenar).
import { Motor, nodo, ver, entra, r, cl, lerp, eo, eio, back } from '../../comun/motor.js';
import { bateria, atleta, musculo, cerebro, rinones } from '../../comun/ilustra.js';
import { estudio } from '../../comun/graficas.js';
import { fuente, sello, chipAnim, final, hud } from '../../comun/bloques.js';
import { icono } from '../../comun/iconos.js';

const M = new Motor();
const P = (e, w, n) => M.P(e, w, n), P1 = (e, w, n) => M.P1(e, w, n);
const verTag = (e, t, t0, op = {}) => { const a = entra(t, t0, { desde: 0.7, ...op }); ver(e, a.o, `translateX(-50%) scale(${a.s.toFixed(3)})`); };

// 1. Gancho: la mancuerna tachada… y la respuesta.
M.escena('gancho', 0, { subs: false, luz: 1.2 }, (el) => {
  const tG = P('gancho', 'gym'), tS = P('gancho', 'sí'), tC = P('gancho', 'crees');
  const h = hud(el, { x: 540, y: 1110, r: 330 });
  const mc = nodo(el, `<div class="abs" style="left:340px;top:910px">${icono('mancuerna', { tam: 400 })}</div>`);
  const x = nodo(el, '<div class="abs" style="left:300px;top:1095px;width:480px;height:26px;border-radius:13px;background:#FF3B30;box-shadow:0 0 30px rgba(255,59,48,.8);transform-origin:50% 50%"></div>');
  const tit = M.titular(el, 'gancho', [{ txt: '¿LA *CREATINA* SIRVE', tam: 116 }, { txt: 'SI !NO! VAS AL *GYM?*', tam: 116 }, { txt: '*SÍ…*', tam: 220 }, { txt: 'PERO NO PARA LO QUE ~CREES~', tam: 78 }], { top: 180 });
  M.sfx(tG + 0.1, 'error', -12); M.golpe(tS, 12); M.sfx(tC, 'impacto', -12, { v: 0.6 });
  return (t) => {
    h(t, eo(r(t, 0, 0.6))); tit(t);
    ver(mc, 1, `rotate(${(-12 + 4 * Math.sin(t * 2)).toFixed(1)}deg)`);
    const k = r(t, tG + 0.1, tG + 0.3); ver(x, k, `rotate(-35deg) scaleX(${eo(k).toFixed(3)})`);
  };
});

// 2. La guardas como una batería de energía rápida; al levantar algo pesado se vacía en segundos.
M.escena('bateria', M.ini('bateria'), { tr: 'latigo' }, (el) => {
  const tGu = P('bateria', 'guardan'), tR = P('bateria', 'rápida'), tL = P('bateria', 'levantas'), tV = P('bateria', 'vacía'), tSe = P1('bateria', 'segundos');
  const ba = bateria(el, { x: 300, y: 740, alto: 560 });
  const tg = nodo(el, `<div class="tag" style="left:300px;top:1060px;font-size:46px">${icono('rayo', { tam: 50, color: '#0B0B0B', grosor: 8, brillo: false })} ENERGÍA RÁPIDA</div>`);
  const at = atleta(el, { x: 790, y: 800, alto: 760 });
  const tSeg = nodo(el, '<div class="abs num" style="left:600px;width:380px;top:300px;text-align:center;font-size:120px;color:#FF3B30"></div>');
  M.sfx(tGu, 'subida', -10, { d: 0.8 }); M.sfx(tL + 0.4, 'pesa', -12); M.sfx(tV, 'error', -14);
  return (t) => {
    const k = t < tL ? lerp(0.1, 0.95, eo(r(t, tGu, tR + 0.3))) : lerp(0.95, 0.06, eo(r(t, tV - 0.4, tSe + 0.1)));
    ba.nivel(k, k < 0.3 ? 'rojo' : 'lima', t);
    verTag(tg, t, tR - 0.2);
    const ka = r(t, tL - 0.3, tL); ver(at.el, ka, null);
    at.pose(t < tL ? 0 : 0.5 + 0.5 * Math.sin((t - tL) * 2.4 - Math.PI / 2));
    tSeg.textContent = t < tV - 0.4 ? '' : `${(3 * r(t, tV - 0.4, tSe + 0.1)).toFixed(1)} s`; ver(tSeg, r(t, tV - 0.5, tV - 0.3), null);
  };
});

// 3. Con creatina la batería está más llena: rindes un poco más en cada serie, y serie tras serie se suma.
M.escena('serie', M.ini('serie'), { tr: 'latigo' }, (el) => {
  const tC = P('serie', 'creatina'), tLl = P('serie', 'llena'), tS = P('serie', 'serie'), tTr = P('serie', 'serie', 2), tSu = P('serie', 'suma');
  const bS = bateria(el, { x: 330, y: 560, alto: 330 }), bC = bateria(el, { x: 750, y: 560, alto: 330 });
  const eS = nodo(el, '<div class="abs bc" style="left:180px;width:300px;top:740px;text-align:center;font-size:44px;color:rgba(255,255,255,.75)">SIN CREATINA</div>');
  const eC = nodo(el, '<div class="abs bc" style="left:600px;width:300px;top:740px;text-align:center;font-size:44px;color:#D4FF3F">CON CREATINA</div>');
  const G = nodo(el, '<div class="panel" style="left:100px;top:830px;width:880px;height:380px"><div class="hud" style="left:40px;top:26px">TRABAJO EN CADA SERIE</div></div>');
  const B = [];
  for (let i = 0; i < 5; i++) {
    const x = 70 + i * 160;
    B.push([nodo(G, `<div class="abs" style="left:${x}px;bottom:70px;width:56px;height:0;border-radius:8px 8px 2px 2px;background:linear-gradient(180deg,#F2F4F6,#8C939C)"></div>`),
      nodo(G, `<div class="abs" style="left:${x + 64}px;bottom:70px;width:56px;height:0;border-radius:8px 8px 2px 2px;background:linear-gradient(180deg,#F2FFB8,#D4FF3F 40%,#8DB800);box-shadow:0 0 24px rgba(212,255,63,.5)"></div>`),
      nodo(G, `<div class="abs bc" style="left:${x - 10}px;width:140px;bottom:22px;text-align:center;font-size:30px;color:rgba(255,255,255,.6)">SERIE ${i + 1}</div>`)]);
  }
  const tot = nodo(el, '<div class="tag" style="left:540px;top:1100px;font-size:52px">+ UN POCO MÁS · CADA SERIE · SE SUMA</div>');
  const tB = (i) => lerp(tS - 0.3, tSu, i / 4);
  for (let i = 0; i < 5; i++) M.sfx(tB(i), 'pop', -12, { f: 700 + i * 90 });
  M.sfx(tSu, 'ding', -10);
  return (t) => {
    bS.nivel(0.7, 'lima', t); bC.nivel(lerp(0.7, 0.97, eo(r(t, tC, tLl + 0.3))), 'lima', t);
    ver(bS.el, 1, null); ver(eS, 1, null); ver(eC, 1, null);
    ver(G, r(t, tS - 0.6, tS - 0.3), null);
    B.forEach(([s, c, l], i) => { const k = eo(r(t, tB(i), tB(i) + 0.4)); s.style.height = `${(200 * k).toFixed(1)}px`; c.style.height = `${(222 * k).toFixed(1)}px`; ver(l, cl(k * 3), null); });
    verTag(tot, t, tSu - 0.1);
  };
});

// 4. Pero si no entrenas, ese extra no se vuelve músculo: la creatina sola no construye nada.
M.escena('sin', M.ini('sin'), { tr: 'glitch', tema: 'rojo' }, (el) => {
  const tE = P('sin', 'entrenas'), tX = P('sin', 'extra'), tMu = P('sin', 'músculo'), tCo = P('sin', 'construye');
  const tit = M.titular(el, 'sin', ['PERO SI !NO!', '*ENTRENAS…*'], { top: 200, tam: 150 });
  const so = nodo(el, `<div class="abs" style="left:150px;top:560px">${icono('sillon', { tam: 320, color: '#FF7A6E' })}</div>`);
  const mu = musculo(el, { x: 700, y: 720, ancho: 560 });
  const cruz = nodo(el, `<div class="abs" style="left:620px;top:640px">${icono('cruz', { tam: 160, color: '#FF3B30' })}</div>`);
  const se = sello(el, M, { texto: 'SOLA NO CONSTRUYE NADA', x: 540, y: 1010, t0: tCo, rot: -5, tam: 76 });
  M.sfx(tMu, 'error', -12);
  return (t) => {
    tit(t); se(t);
    const a = entra(t, tE, { desde: 0.6 }); ver(so, a.o, `scale(${a.s.toFixed(3)})`);
    ver(mu.el, r(t, tX - 0.3, tX), null); mu.llenar(0.3 + 0.1 * Math.sin(t * 4), t);
    const c = entra(t, tMu, { desde: 2 }); ver(cruz, c.o, `scale(${c.s.toFixed(3)})`);
  };
});

// 5. ¿Para qué te sirve? Para el cerebro: en 16 estudios la memoria mejoró un poco, sobre todo en adultos mayores.
M.escena('cerebro', M.ini('cerebro'), { tr: 'zoom' }, (el) => {
  const tP = P('cerebro', 'para', 2), tG = P('cerebro', 'gasta'), tCe = P('cerebro', 'cerebro'), t16 = P('cerebro', '16'), tMe = P('cerebro', 'mejoró'), tA = P('cerebro', 'adultos');
  const tit = M.titular(el, 'cerebro', ['¿PARA QUÉ', 'TE *SIRVE?*'], { top: 200, tam: 140, sale: tP - 0.1 });
  const A = nodo(el, '<div class="abs" style="left:0;top:0;width:1080px;height:1920px;transform-origin:540px 700px"></div>');
  const h = hud(A, { x: 540, y: 720, r: 340 });
  const ce = cerebro(A, { x: 540, y: 720, ancho: 600, semilla: 15 });
  const lab = nodo(A, '<div class="cen bc" style="top:330px;font-size:60px;color:#fff">GASTA ENERGÍA <span class="lima">SIN PARAR</span></div>');
  const card = estudio(el, { y: 900, revista: 'FRONTIERS IN NUTRITION', anio: '2024', titulo: '16 estudios controlados sobre creatina y memoria', dato: 'La memoria mejoró un poco', n: 'Xu y cols. · el efecto fue mayor en adultos mayores' });
  const may = chipAnim(el, M, { t: 'ADULTOS MAYORES', sub: 'donde más se vio', icon: 'mayor', x: 540, y: 1180 }, tA);
  M.sfx(tCe, 'electrico', -12); M.sfx(t16, 'papel', -8); M.sfx(tMe, 'trazo', -14, { d: 0.6 });
  return (t) => {
    tit(t); may(t);
    const sube = eio(r(t, t16 - 0.4, t16 + 0.1));
    ver(A, r(t, tP - 0.2, tP + 0.2), `translateY(${lerp(0, -290, sube).toFixed(1)}px) scale(${lerp(1, 0.62, sube).toFixed(3)})`);
    h(t, 1); ce.energia(0.3 + 0.7 * eo(r(t, tG, tCe + 0.3))); ce.chispas(t, r(t, tG, tCe));
    ver(lab, r(t, tG, tG + 0.3) * (1 - sube), null);
    const k = r(t, t16 - 0.1, t16 + 0.3); ver(card, k, `translateY(-50%) translateY(${lerp(80, 0, eo(k)).toFixed(1)}px)`);
    card.querySelector('.dato').style.opacity = r(t, tMe - 0.1, tMe + 0.2);
  };
});

// 6. ¿Y los riñones? En personas sanas, los estudios no han encontrado daño.
M.escena('rinones', M.ini('rinones'), { tr: 'latigo' }, (el) => {
  const tS = P('rinones', 'sanas'), tD = P('rinones', 'daño');
  const tit = M.titular(el, 'rinones', ['¿Y LOS *RIÑONES?*'], { top: 200, tam: 140 });
  const ri = rinones(el, { x: 540, y: 720, ancho: 680 });
  const ok = chipAnim(el, M, { t: 'SIN DAÑO', sub: 'en personas sanas', icon: 'check', x: 540, y: 1080 }, tD);
  const fu = fuente(el, 'Antonio y cols., 2021 · <b>Journal of the International Society of Sports Nutrition</b>', { y: 1180, t0: tS });
  M.sfx(tD + 0.1, 'check', -10);
  return (t, lt) => { tit(t); ok(t); fu(t); ri.filtrar(t, eo(r(lt, 0.3, 1.2))); ri.aura(0.2 + 0.4 * r(t, tD, tD + 0.4), false); };
});

// 7. Resumen: el músculo la aprovecha si entrenas; el cerebro, entrenes o no.
M.escena('resumen', M.ini('resumen'), { tr: 'barra' }, (el) => {
  const tM = P('resumen', 'músculo'), tSi = P('resumen', 'entrenas'), tC = P('resumen', 'cerebro'), tE = P('resumen', 'entrenes');
  const col = (x, ic, tt, sub, t0) => nodo(el, `<div class="panel" style="left:${x}px;top:420px;width:440px;height:680px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:30px">
      ${icono(ic, { tam: 260 })}<div class="bc" style="font-size:80px;color:#fff;line-height:1">${tt}</div>
      <div class="tag" style="position:relative;font-size:44px">${icono('check', { tam: 46, color: '#0B0B0B', grosor: 9, brillo: false })} ${sub}</div></div>`);
  const A = col(70, 'musculo', 'MÚSCULO', 'SI ENTRENAS', tM), B = col(570, 'cerebro', 'CEREBRO', 'ENTRENES O NO', tC);
  M.sfx(tM, 'pop', -10); M.sfx(tC, 'pop', -10); M.sfx(tSi, 'check', -12); M.sfx(tE, 'check', -12);
  return (t) => {
    const a = entra(t, tM - 0.1, { desde: 0.8 }); ver(A, a.o, `scale(${a.s.toFixed(3)})`);
    const b = entra(t, tC - 0.1, { desde: 0.8 }); ver(B, b.o, `scale(${b.s.toFixed(3)})`);
    ver(A.querySelector('.tag'), r(t, tSi - 0.1, tSi + 0.2), null); ver(B.querySelector('.tag'), r(t, tE - 0.1, tE + 0.2), null);
  };
});

// 8. Producto y cierre.
final(M, {
  chips: [
    { w: 'nutrition', n: '', t: 'MONOHIDRATADA', sub: 'la forma más estudiada', icon: 'matraz' },
    { w: 'solo', n: '1', t: 'INGREDIENTE', sub: 'nada más' },
    { w: '5', n: '5 g', t: 'AL DÍA', sub: 'una cucharada' },
    { w: 'día', n: '99.5%', t: 'PUREZA', sub: 'HPLC, por lote' },
  ],
  cta: { icono: 'compartir', texto: 'MÁNDASELO', sub: 'A QUIEN CREE QUE ES SOLO PARA EL GYM' },
});

M.arrancar();
