// V06 «¿Qué le pasa a tu cuerpo si tomas creatina 30 días seguidos?» (referencia 06: día por día).
import { Motor, nodo, ver, entra, r, cl, lerp, eo, eio, back } from '../../comun/motor.js';
import { musculo, atleta, bateria } from '../../comun/ilustra.js';
import { calendario, bascula, lineas, lineaTiempo } from '../../comun/graficas.js';
import { fuente, sello, chipAnim, final } from '../../comun/bloques.js';
import { icono } from '../../comun/iconos.js';

const M = new Motor();
const P = (e, w, n) => M.P(e, w, n), P1 = (e, w, n) => M.P1(e, w, n);
const verTag = (e, t, t0, op = {}) => { const a = entra(t, t0, { desde: 0.7, ...op }); ver(e, a.o, `translateX(-50%) scale(${a.s.toFixed(3)})`); };
const DIAS = ['DÍA 1', 'DÍA 7', 'DÍA 14', 'DÍA 30'];
// encabezado de cada día: línea de tiempo arriba + número de día grande
function dia(el, i, t0) {
  const lt = lineaTiempo(el, { x: 540, y: 196, ancho: 960, nodos: DIAS });
  const n = nodo(el, `<div class="cen num" style="top:330px;font-size:150px;color:#fff">DÍA <span class="lima">${DIAS[i].split(' ')[1]}</span></div>`);
  M.sfx(t0 + 0.2, 'golpe', -9);
  return (t) => { lt.upd(lerp(i - 1, i, eio(r(t, t0, t0 + 0.6)))); const a = entra(t, t0 + 0.15, { desde: 1.5 }); ver(n, a.o, `scale(${a.s.toFixed(3)})`); };
}

// 1. Gancho: un calendario de 30 días que se llena solo.
M.escena('gancho', 0, { subs: false, luz: 1.2 }, (el) => {
  const tit = M.titular(el, 'gancho', [{ txt: '¿QUÉ LE PASA A TU', tam: 100 }, { txt: '*CUERPO* SI TOMAS', tam: 120 }, { txt: '*CREATINA*', tam: 190 }, { txt: '*30* DÍAS SEGUIDOS?', tam: 120 }], { top: 180 });
  const ca = calendario(el, { x: 540, y: 1150, ancho: 880, dias: 30, titulo: '30 DÍAS SEGUIDOS' });
  const t30 = P('gancho', '30');
  for (let i = 0; i < 30; i += 2) M.sfx(lerp(0.4, t30 + 0.5, i / 29), 'tic', -16);
  M.sfx(t30 + 0.5, 'ding', -10);
  return (t) => {
    tit(t);
    ca.upd((i) => { const ti = lerp(0.4, t30 + 0.5, i / 29); return t >= ti + 0.08 ? 'hecho' : t >= ti ? 'hoy' : ''; });
    ver(ca.el, r(t, 0.1, 0.4), `translateY(-50%) scale(${(1 + 0.04 * Math.exp(-Math.max(0, t - t30 - 0.5) * 5) * (t > t30 + 0.5)).toFixed(3)})`);
  };
});

// 2. Día 1: nada mágico; empieza a guardarse en tus músculos.
M.escena('dia1', M.ini('dia1'), { tr: 'latigo' }, (el) => {
  const t0 = M.ini('dia1'), d = dia(el, 0, t0);
  const tN = P('dia1', 'nada'), tE = P('dia1', 'empieza'), tMu = P('dia1', 'músculos');
  const va = nodo(el, `<div class="abs" style="left:390px;top:540px">${icono('varita', { tam: 300, color: '#C9CFD7' })}</div>`);
  const se = sello(el, M, { texto: 'NADA MÁGICO', x: 540, y: 700, t0: tN + 0.1, rot: -8, tam: 100 });
  const mu = musculo(el, { x: 540, y: 960, ancho: 820 });
  const tg = nodo(el, '<div class="tag" style="left:540px;top:1170px;font-size:46px">EMPIEZA A GUARDARSE EN TUS MÚSCULOS</div>');
  return (t) => {
    d(t);
    const sv = r(t, tE - 0.3, tE);
    ver(va, r(t, t0 + 0.3, t0 + 0.6) * (1 - sv), null); se(t, tE - 0.3);
    const km = r(t, tE - 0.2, tE + 0.3); ver(mu.el, km, `translateY(${lerp(60, -120, eo(km)).toFixed(1)}px)`);
    mu.llenar(lerp(0.05, 0.3, eo(r(t, tE, tMu + 0.6))), t);
    verTag(tg, t, tMu - 0.1);
  };
});

// 3. Día 7: la báscula puede subir un poquito: es agua dentro del músculo, no grasa.
M.escena('dia7', M.ini('dia7'), { tr: 'latigo' }, (el) => {
  const t0 = M.ini('dia7'), d = dia(el, 1, t0);
  const tB = P('dia7', 'báscula'), tP = P1('dia7', 'poquito'), tA = P('dia7', 'agua'), tG = P('dia7', 'grasa');
  const ba = bascula(el, { x: 540, y: 690, ancho: 560 });
  const mu = musculo(el, { x: 540, y: 1000, ancho: 760 });
  const tg = nodo(el, `<div class="tag" style="left:540px;top:1170px;font-size:48px">${icono('gota', { tam: 52, color: '#0B0B0B', grosor: 8, brillo: false })} AGUA DENTRO DEL MÚSCULO</div>`);
  const se = sello(el, M, { texto: 'NO ES GRASA', x: 540, y: 860, t0: tG, rot: 6, tam: 90 });
  for (let i = 0; i < 6; i++) M.sfx(lerp(tB, tP, i / 5), 'tic', -14);
  M.sfx(tA, 'agua', -12, { d: 1.2 });
  return (t) => {
    d(t); se(t);
    ba.set((70 + 0.6 * eo(r(t, tB, tP))).toFixed(1)); ver(ba.el, r(t, t0 + 0.3, t0 + 0.6), null); ver(ba.texto, r(t, t0 + 0.3, t0 + 0.6), null);
    const km = r(t, tA - 0.3, tA + 0.1); ver(mu.el, km, null); mu.llenar(0.35, t); mu.agua(eo(r(t, tA, tA + 1.2)), t);
    verTag(tg, t, tA);
  };
});

// 4. Día 14: en series pesadas te puede ayudar a sacar una repetición más.
M.escena('dia14', M.ini('dia14'), { tr: 'latigo' }, (el) => {
  const t0 = M.ini('dia14'), d = dia(el, 2, t0);
  const tS = P('dia14', 'series'), tR = P('dia14', 'repetición'), tM = P('dia14', 'más');
  const at = atleta(el, { x: 400, y: 950, alto: 760 });
  const rep = nodo(el, '<div class="panel" style="left:690px;top:600px;width:320px;height:290px"><div class="hud" style="left:30px;top:24px">REPS</div><div class="abs num n" style="left:0;right:0;top:74px;text-align:center;font-size:180px">7</div></div>');
  const rn = rep.querySelector('.n');
  const mas = nodo(el, '<div class="abs num" style="left:760px;top:930px;font-size:120px;color:#D4FF3F;text-shadow:0 0 30px #D4FF3F">+1</div>');
  const reps = [tS - 0.4, tS + 0.9, tS + 2.2, tR - 0.2];
  reps.forEach((x, i) => M.sfx(x + 0.45, i === 3 ? 'golpe' : 'pesa', i === 3 ? -8 : -15));
  return (t) => {
    d(t);
    const i = reps.findLastIndex((x) => t >= x), u = i < 0 ? 0 : r(t, reps[i], reps[i] + 0.9);
    at.pose(Math.sin(Math.PI * u));
    const n = 7 + reps.filter((x) => t >= x + 0.45).length; rn.textContent = String(Math.min(n, 10)); rn.style.color = t >= reps[3] + 0.45 ? '#D4FF3F' : '#fff';
    ver(rep, r(t, tS - 0.5, tS - 0.2), null);
    const a = entra(t, tM - 0.1, { desde: 1.8 }); ver(mas, a.o, `scale(${a.s.toFixed(3)})`);
  };
});

// 5. Día 30: reservas casi al máximo; de aquí solo hay que mantenerlas con 3–5 g diarios.
M.escena('dia30', M.ini('dia30'), { tr: 'latigo' }, (el) => {
  const t0 = M.ini('dia30'), d = dia(el, 3, t0);
  const tR = P('dia30', 'reservas'), tMx = P1('dia30', 'máximo'), tMa = P('dia30', 'mantenerlas'), t3 = P('dia30', '3');
  const ba = bateria(el, { x: 540, y: 760, alto: 520 });
  const tg = nodo(el, '<div class="tag" style="left:540px;top:1050px;font-size:56px">CASI AL MÁXIMO</div>');
  const ch = chipAnim(el, M, { n: '3–5 g', t: 'DIARIOS', sub: 'para mantenerlas', icon: 'cuchara', x: 540, y: 1110 }, t3);
  M.sfx(tR, 'subida', -10, { d: 0.9 }); M.sfx(tMx, 'ding', -10);
  return (t) => {
    d(t); ch(t);
    ba.nivel(lerp(0.4, 0.95, eo(r(t, tR, tMx))), 'lima', t);
    ver(ba.el, 1, `scale(${(1 + 0.06 * Math.exp(-Math.max(0, t - tMx) * 5) * (t > tMx)).toFixed(3)})`);
    verTag(tg, t, tMx - 0.2, { sale: tMa - 0.2 });
  };
});

// 6. Ojo: si no entrenas, tampoco hace magia.
M.escena('ojo', M.ini('ojo'), { tr: 'glitch', tema: 'rojo' }, (el) => {
  const tE = P('ojo', 'entrenas'), tM = P('ojo', 'magia');
  const tit = M.titular(el, 'ojo', [{ txt: 'PERO SI !NO!', tam: 120 }, { txt: '*ENTRENAS,*', tam: 170 }, { txt: 'TAMPOCO HACE', tam: 110 }, { txt: '~MAGIA~', tam: 190 }], { top: 200 });
  const so = nodo(el, `<div class="abs" style="left:340px;top:930px">${icono('sillon', { tam: 400, color: '#FF7A6E' })}</div>`);
  M.sfx(tM, 'error', -12);
  return (t) => { tit(t); const a = entra(t, tE, { desde: 0.6 }); ver(so, a.o, `scale(${a.s.toFixed(3)})`); };
});

// 7. ¿Y si la dejas? En 4–6 semanas regresas a tu nivel; lo ganado entrenando no desaparece de golpe.
M.escena('dia31', M.ini('dia31'), { tr: 'zoom' }, (el) => {
  const tD = P('dia31', 'dejas'), t4 = P('dia31', '4'), tN = P1('dia31', 'normal'), tG = P('dia31', 'ganaste'), tGo = P1('dia31', 'golpe');
  const tit = M.titular(el, 'dia31', ['¿Y SI LA *DEJAS?*'], { top: 200, tam: 140 });
  const g = lineas(el, {
    x: 540, y: 770, ancho: 960, alto: 640, titulo: 'DESPUÉS DE DEJARLA',
    series: [
      { pts: [[0, 0.92], [0.2, 0.85], [0.45, 0.72], [0.75, 0.6], [1, 0.58]], color: '#D4FF3F', etq: 'CREATINA EN TU MÚSCULO', dy: 70 },
      { pts: [[0, 0.8], [0.3, 0.79], [0.6, 0.77], [1, 0.75]], color: '#FFFFFF', etq: 'LO QUE GANASTE', guion: true, dy: -30 },
    ],
    etqX: [[0, 'DÍA 31'], [0.33, 'SEM 2'], [0.66, 'SEM 4'], [1, 'SEM 6']], etqY: [[0.58, 'NORMAL'], [0.92, 'LLENO']],
  });
  const tg = nodo(el, '<div class="tag" style="left:540px;top:1110px;font-size:48px">NO DESAPARECE DE GOLPE</div>');
  const fu = fuente(el, 'Hultman y cols., 1996 · Vandenberghe y cols., 1997 · <b>Journal of Applied Physiology</b>', { y: 1200, t0: t4 });
  M.sfx(t4 - 0.2, 'trazo', -12, { d: tN - t4 + 0.4 }); M.sfx(tG, 'trazo', -14, { d: 1.0 }); M.sfx(tGo - 0.1, 'ding', -12);
  return (t) => {
    tit(t); fu(t);
    g.upd([r(t, t4 - 0.2, tN + 0.2), r(t, tG - 0.1, tG + 1.1)]);
    ver(g.el, r(t, tD - 0.2, tD + 0.2), null);
    verTag(tg, t, tGo - 0.4);
  };
});

// 8. Producto y cierre.
final(M, {
  chips: [
    { w: 'empieza', n: '', t: 'TU DÍA 1', sub: 'empieza hoy', icon: 'calendario' },
    { w: '1', n: '5 g', t: 'AL DÍA', sub: 'una cucharada' },
    { w: 'cm', n: '60', t: 'PORCIONES', sub: 'de 5 g' },
    { w: 'nutrition', n: '99.5%', t: 'PUREZA', sub: 'HPLC, por lote' },
  ],
  cta: { icono: 'guardar', texto: 'GUÁRDALO', sub: 'PARA TU DÍA 30' },
});

M.arrancar();
