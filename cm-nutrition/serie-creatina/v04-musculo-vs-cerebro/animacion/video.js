// V04 «La creatina sí llega a tu cerebro… pero muy poquita» (referencia 04: músculo contra cerebro).
import { Motor, nodo, ver, entra, r, cl, lerp, eo, eio, back } from '../../comun/motor.js';
import { cerebro, barrera } from '../../comun/ilustra.js';
import { anillo, barras, estudio, medidor, calendario } from '../../comun/graficas.js';
import { fuente, chipAnim, final, hud } from '../../comun/bloques.js';
import { icono } from '../../comun/iconos.js';

const M = new Motor();
const P = (e, w, n) => M.P(e, w, n), P1 = (e, w, n) => M.P1(e, w, n);
const verTag = (e, t, t0, op = {}) => { const a = entra(t, t0, { desde: 0.7, ...op }); ver(e, a.o, `translateX(-50%) scale(${a.s.toFixed(3)})`); };

// 1. Gancho (dic 2026): el cerebro pesa el 2 % del cuerpo y gasta el 20 % de la energía. El titular sale completo en 1.2 s.
M.escena('energia', 0, { subs: false, luz: 1.2 }, (el) => {
  const t2 = P('energia', '2'), t20 = P('energia', '20');
  const A = anillo(el, { x: 290, y: 850, r: 165, grosor: 36, color: '#C9CFD7' }), B = anillo(el, { x: 790, y: 850, r: 165, grosor: 36 });
  const nA = nodo(el, '<div class="abs num" style="left:140px;width:300px;top:790px;text-align:center;font-size:120px;color:#fff"></div>');
  const nB = nodo(el, '<div class="abs num" style="left:640px;width:300px;top:790px;text-align:center;font-size:120px;color:#D4FF3F"></div>');
  const eA = nodo(el, '<div class="abs bc" style="left:90px;width:400px;top:1110px;text-align:center;font-size:56px;color:#fff">DE TU PESO</div>');
  const eB = nodo(el, '<div class="abs bc" style="left:590px;width:400px;top:1110px;text-align:center;font-size:56px;color:#D4FF3F">DE TU ENERGÍA</div>');
  const tit = M.titular(el, 'energia', [{ txt: 'TU *CEREBRO*', tam: 150 }, { txt: 'GASTA EL *20* *%*', tam: 130 }, { txt: 'DE TU ENERGÍA', tam: 96 }], { top: 150 });
  const tg = nodo(el, '<div class="tag" style="left:540px;top:1250px;font-size:50px">PESA POCO, GASTA MUCHO</div>');
  const fu = fuente(el, 'Raichle y Gusnard, 2002 · <b>PNAS</b>', { y: 1370, t0: t2 });
  M.sfx(t2, 'trazo', -12, { d: 0.6 }); M.sfx(t20, 'trazo', -10, { d: 1.0 }); M.sfx(t20 + 1, 'golpe', -9);
  return (t) => {
    fu(t); tit(t);
    const kA = 0.02 * eo(r(t, t2 - 0.1, t2 + 0.5)), kB = 0.2 * eo(r(t, t20 - 0.1, t20 + 0.9));
    A.upd(kA, t); B.upd(kB, t);
    nA.textContent = `${Math.round(kA * 100)}%`; nB.textContent = `${Math.round(kB * 100)}%`;
    ver(A.el, r(t, t2 - 0.4, t2), null); ver(nA, r(t, t2 - 0.2, t2), null); ver(eA, r(t, t2, t2 + 0.3), null);
    ver(B.el, r(t, t20 - 0.6, t20 - 0.2), null); ver(nB, r(t, t20 - 0.2, t20), null); ver(eB, r(t, t20 + 0.3, t20 + 0.6), null);
    verTag(tg, t, P('energia', 'energía') + 0.2);
  };
});

// 2. El cerebro en el escáner: le llega creatina, pero muy poquita.
M.escena('gancho', M.ini('gancho'), { tr: 'zoom', subs: false, luz: 1.2 }, (el) => {
  const h = hud(el, { x: 540, y: 1020, r: 400 });
  const ce = cerebro(el, { x: 540, y: 1020, ancho: 660, semilla: 12 });
  const tit = M.titular(el, 'gancho', [{ txt: 'LA *CREATINA* SÍ LLEGA', tam: 108 }, { txt: 'A TU *CEREBRO…*', tam: 150 }, { txt: '!PERO! MUY !POQUITA!', tam: 120 }], { top: 190 });
  const tP = P('gancho', 'poquita');
  const med = nodo(el, `<div class="abs" style="left:190px;top:1350px;width:700px">
      <div class="hud" style="position:relative;margin-bottom:12px">CREATINA QUE ENTRA AL CEREBRO</div>
      <div style="height:34px;border-radius:17px;background:rgba(255,255,255,.08);border:2px solid rgba(255,255,255,.18);overflow:hidden"><div class="b" style="height:100%;width:0;background:#FFB020;box-shadow:0 0 24px #FFB020"></div></div></div>`);
  M.sfx(tP, 'error', -14);
  return (t) => {
    h(t, eo(r(t, M.ini('gancho'), M.ini('gancho') + 0.6)));
    ce.energia(0.25 + 0.15 * Math.sin(t * 4)); ce.chispas(t, 0.3);
    tit(t);
    ver(med, r(t, tP - 0.3, tP), null); med.querySelector('.b').style.width = `${(9 * eo(r(t, tP, tP + 0.5))).toFixed(1)}%`;
  };
});

// 3. La barrera deja pasar poca creatina: músculos hasta +40 %, cerebro +5–10 %.
M.escena('barrera', M.ini('barrera'), { tr: 'latigo' }, (el) => {
  const tB = P('barrera', 'barrera'), tT = P('barrera', 'tus'), t40 = P('barrera', '40'), tC = P('barrera', 'cerebro'), t5 = P('barrera', '5'), t10 = P('barrera', '10');
  const A = nodo(el, '<div class="abs" style="left:0;top:0;width:1080px;height:1920px"></div>');
  const ba = barrera(A, { x: 540, y: 720, alto: 560, xPared: 0.58, pasan: 7, t0: tB });
  const ce = nodo(A, `<div class="abs" style="left:800px;top:620px">${icono('cerebro', { tam: 200, color: '#FFB020' })}</div>`);
  const lB = nodo(A, `<div class="tag oscuro" style="left:540px;top:330px;font-size:44px">${icono('escudo', { tam: 50, grosor: 8, brillo: false })} BARRERA DEL CEREBRO</div>`);
  const g = barras(el, { x: 540, y: 760, ancho: 840, alto: 700, max: 46, titulo: 'CUÁNTO PUEDEN SUBIR SUS RESERVAS',
    datos: [{ v: 40, etq: 'MÚSCULOS', color: 'lima' }, { v: 10, etq: 'CEREBRO', color: 'plata' }] });
  const nC = g.el.querySelectorAll('.num')[1];
  const fu = fuente(el, 'Kreider y cols., 2017 · <b>JISSN</b> · Dechent y cols., 1999 · <b>Am J Physiol</b>', { y: 1236, t0: t40 });
  M.sfx(tB, 'electrico', -10); M.sfx(t40 - 0.5, 'trazo', -10, { d: 0.9 }); M.sfx(t5, 'trazo', -14, { d: 0.6 }); M.sfx(t10 + 0.3, 'golpe', -10);
  return (t) => {
    fu(t);
    const salA = r(t, tT - 0.3, tT);
    ver(A, 1 - salA, null);
    ba.upd(t, r(t, tB - 0.1, tB + 0.3)); ver(ce, r(t, tB, tB + 0.3), null); verTag(lB, t, tB);
    const kg = r(t, tT - 0.2, tT + 0.2);
    ver(g.el, kg, `translateY(${lerp(50, 0, eo(kg)).toFixed(1)}px)`);
    g.upd([r(t, tT + 0.4, t40 + 0.4), r(t, t5 - 0.2, t10 + 0.3)]);
    if (t > t10) nC.textContent = '+5–10%';
  };
});

// 4. Aun así: 16 estudios (memoria un poco mejor) y una noche sin dormir (dosis alta, pensaron mejor).
M.escena('memoria', M.ini('memoria'), { tr: 'zoom' }, (el) => {
  const t16 = P('memoria', '16'), tM = P('memoria', 'mejoró'), tY = P('memoria', 'y'), tN = P('memoria', 'noche'), tD = P('memoria', 'dosis'), tA = P('memoria', 'ayudó');
  const c1 = estudio(el, { y: 640, revista: 'FRONTIERS IN NUTRITION', anio: '2024', titulo: 'Creatina y funciones mentales: análisis de 16 estudios controlados', dato: 'La memoria mejoró un poco', n: 'Xu y cols. · adultos sanos' });
  const c2 = estudio(el, { y: 830, revista: 'SCIENTIFIC REPORTS', anio: '2024', titulo: 'Una sola dosis alta durante una noche sin dormir', dato: 'Pensaron más rápido y mejor', n: 'Gordji-Nejad y cols. · dosis de investigación, no la diaria' });
  const d1 = c1.querySelector('.dato'), d2 = c2.querySelector('.dato');
  const luna = nodo(el, `<div class="abs" style="left:800px;top:430px">${icono('luna', { tam: 150, color: '#9CC2FF' })}</div>`);
  M.sfx(t16, 'papel', -8); M.sfx(tM, 'trazo', -14, { d: 0.6 }); M.sfx(tY, 'papel', -8); M.sfx(tA, 'trazo', -14, { d: 0.6 }); M.sfx(tN, 'pop', -12);
  return (t) => {
    const a = entra(t, t16 - 0.1, { desde: 0.8 }), sale = eio(r(t, tY - 0.1, tY + 0.4));
    ver(c1, a.o * (1 - 0.6 * sale), `translateY(-50%) translateY(${lerp(0, -300, sale).toFixed(1)}px) scale(${(a.s * lerp(1, 0.82, sale)).toFixed(3)})`);
    d1.style.background = `rgba(212,255,63,${(0.28 * r(t, tM, tM + 0.4)).toFixed(2)})`; d1.style.opacity = r(t, tM - 0.1, tM + 0.2);
    const b = r(t, tY, tY + 0.4);
    ver(c2, b, `translateY(-50%) translateY(${lerp(260, 0, eo(b)).toFixed(1)}px) rotate(${lerp(4, 0, eo(b)).toFixed(2)}deg)`);
    d2.style.opacity = r(t, tA - 0.1, tA + 0.2);
    const l = entra(t, tN - 0.05, { desde: 0.5 }); ver(luna, l.o, `scale(${l.s.toFixed(3)}) rotate(${(8 * Math.sin(t * 2)).toFixed(1)}deg)`);
  };
});

// 5. No te vuelve más listo: le da gasolina cuando se queda corto.
M.escena('gasolina', M.ini('gasolina'), { tr: 'glitch' }, (el) => {
  const tG = P('gasolina', 'gasolina'), tC = P('gasolina', 'corto'), tL = P('gasolina', 'listo');
  const tit = M.titular(el, 'gasolina', ['!NO! TE VUELVE', 'MÁS ~LISTO~'], { top: 220, tam: 160, sale: tG - 0.35 });
  const raya = nodo(el, '<div class="abs" style="left:260px;top:436px;width:560px;height:20px;background:#FF3B30;box-shadow:0 0 30px rgba(255,59,48,.7);transform-origin:0 50%"></div>');
  const md = medidor(el, { x: 540, y: 760, ancho: 800 });
  const tg = nodo(el, `<div class="tag" style="left:540px;top:280px;font-size:70px;padding:16px 30px 10px">${icono('rayo', { tam: 72, color: '#0B0B0B', grosor: 8, brillo: false })} GASOLINA DE RESERVA</div>`);
  const nota = nodo(el, '<div class="cen bc" style="top:1060px;font-size:54px;color:#fff">CUANDO SE QUEDA <span class="lima">CORTO</span></div>');
  M.sfx(tL + 0.25, 'error', -12); M.sfx(tG, 'motor', -14, { d: 1.0 }); M.sfx(tC, 'ding', -12);
  return (t) => {
    tit(t);
    const kr = r(t, tL + 0.25, tL + 0.45); ver(raya, kr * (1 - r(t, tG - 0.35, tG - 0.1)), `scaleX(${eo(kr).toFixed(3)}) rotate(-4deg)`);
    const k = r(t, tG - 0.3, tG);
    ver(md.el, k, `scale(${lerp(0.85, 1, eo(k)).toFixed(3)})`);
    md.set(lerp(0.08, 0.86, eo(r(t, tG, tC + 0.3))), t);
    verTag(tg, t, tG);
    ver(nota, r(t, tC - 0.3, tC), null);
  };
});

// 6. Por eso cuenta la constancia: 3–5 g todos los días, entrenes o no.
M.escena('uso', M.ini('uso'), { tr: 'latigo' }, (el) => {
  const t3 = P('uso', '3'), tTo = P('uso', 'todos'), tDi = P1('uso', 'días'), tE = P('uso', 'entrenes');
  const tit = M.titular(el, 'uso', ['CUENTA LA', '*CONSTANCIA*'], { top: 200, tam: 140 });
  const ca = calendario(el, { x: 540, y: 690, ancho: 860, dias: 14, titulo: 'TUS DÍAS' });
  const ch = chipAnim(el, M, { n: '3–5 g', t: 'AL DÍA', sub: 'a cualquier hora', icon: 'cuchara', x: 540, y: 1010 }, t3);
  const tg = nodo(el, '<div class="tag oscuro" style="left:540px;top:1110px;font-size:52px">ENTRENES O NO</div>');
  for (let i = 0; i < 14; i++) M.sfx(lerp(t3, tDi, i / 13), 'tic', -14);
  return (t) => {
    tit(t); ch(t);
    ver(ca.el, r(t, t3 - 0.5, t3 - 0.2), null);
    ca.upd((i) => (t >= lerp(t3, tDi, i / 13) ? 'hecho' : t >= lerp(t3, tDi, (i - 1) / 13) && t > t3 ? 'hoy' : ''));
    verTag(tg, t, tE);
  };
});

// 7. Producto y cierre.
final(M, {
  chips: [
    { w: 'monohidratada', n: '', t: 'MONOHIDRATADA', sub: 'la forma más estudiada', icon: 'matraz' },
    { w: 'nutrition', n: '99.5%', t: 'PUREZA', sub: 'HPLC, por lote' },
    { w: 'cuerpo', n: '', t: 'EL CUERPO', sub: 'fuerza en tus series', icon: 'musculo' },
    { w: 'cabeza', n: '', t: 'Y LA CABEZA', sub: 'energía de reserva', icon: 'cerebro' },
  ],
  cta: { icono: 'comentar', texto: 'CUÉNTANOS', sub: '¿RINDES IGUAL SI DORMISTE MAL?' },
});

M.arrancar();
