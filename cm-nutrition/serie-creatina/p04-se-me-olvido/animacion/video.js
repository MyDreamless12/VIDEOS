// P04 «POV: se te olvidó tomar tu creatina ayer» (solo texto, sin voz).
// Pánico («¿¿PERDÍ TODO??», la pila se vacía en rojo) → tranqui: tus reservas no se vacían en un día; si la dejas del todo
// tardan de 4 a 6 semanas en volver a lo normal (V06) → hoy tus 5 g de siempre, sin tomar doble; lo que sí cuenta es no tomarla a ratos
// (V09) → frasco y «Mándaselo al que siempre se le olvida».
import { Motor, nodo, ver, entra, r, lerp, eo } from '../../comun/motor.js';
import { tiempos, encabezado, dato, fondoGancho } from '../../comun/pov.js';
import { bateria } from '../../comun/ilustra.js';
import { calendario } from '../../comun/graficas.js';
import { final } from '../../comun/bloques.js';
import { icono } from '../../comun/iconos.js';

const T = { sube: 1.8, panico: 2.0, calma: 6.0, hoy: 10.2, producto: 14.1, cierre: 15.5, fin: 16.4 };
tiempos([
  ['gancho', 0.12, 'se te olvidó tomar tu creatina ayer', 0.12],
  ['panico', T.panico + 0.2, 'esta semana'],
  ['panico', 3.0, 'perdí todo', 0.25],
  ['calma', T.calma + 0.2, 'tranqui', 0.1],
  ['calma', 6.9, 'tus reservas no se vacían en un día', 0.09],
  ['hoy', T.hoy + 0.2, 'hoy tus 5 g de siempre', 0.1],
  ['producto', T.producto + 0.2, 'creatina monohidratada CM Nutrition'],
  ['cierre', T.cierre + 0.2, 'mándaselo al que siempre se le olvida'],
], { fin: T.fin });
const M = new Motor({ cola: 1.6 });

// 1. Gancho.
M.escena('gancho', 0, { subs: false, luz: 1.2, empuje: 0 }, (el) => {
  const f = fondoGancho(el, '', { opacidad: 0.18, desenfoque: 3 });
  const ca = calendario(f.el, { x: 540, y: 1000, ancho: 980, dias: 7, titulo: 'ESTA SEMANA' });
  ca.upd((i) => (i < 4 ? 'hecho' : i === 4 ? 'falta' : ''));
  encabezado(M, [{ txt: 'SE TE *OLVIDÓ*', tam: 140 }, { txt: 'TOMAR TU *CREATINA*', tam: 116 }, { txt: '!AYER!', tam: 150 }], { tSube: T.sube, tSale: T.producto });
  return (t) => f(t);
});

// 2. Pánico: el día que falta y la pila que «se vacía».
M.escena('panico', T.panico, { tr: 'corte', tema: 'rojo', subs: false, empuje: 0.015 }, (el) => {
  const ca = calendario(el, { x: 540, y: 660, ancho: 900, dias: 7, titulo: 'ESTA SEMANA' });
  // ✕ roja sobre el quinto día (columna 5 de 7): centro en x ≈ 661, y ≈ 676
  const X = nodo(el, `<div class="abs" style="left:606px;top:621px;transform-origin:50% 50%">${icono('cruz', { tam: 110, color: '#FF3B30', grosor: 12 })}</div>`);
  const tit = M.titular(el, 'panico', [{ txt: '¿¿PERDÍ !TODO!??', tam: 150 }], { top: 860 });
  const ba = bateria(el, { x: 540, y: 1260, alto: 400 });
  const tX = 2.55, tB = 3.7;
  M.sfx(tX, 'error', -10); M.sfx(3.05, 'alarma', -14); M.sfx(tB, 'caida', -8, { d: 1.2 }); M.golpe(3.05, 14);
  return (t) => {
    ca.upd((i) => (i < 4 ? 'hecho' : i === 4 ? (t >= tX ? 'falta' : 'hoy') : i === 5 ? 'hoy' : ''));
    ver(ca.el, r(t, T.panico, T.panico + 0.25), 'translateY(-50%)');
    const a = entra(t, tX, { desde: 2.2, d: 0.22 });
    ver(X, a.o, `scale(${a.s.toFixed(3)})`);
    tit(t);
    const k = 0.95 - 0.9 * eo(r(t, tB, tB + 1.2));
    ba.nivel(k, t >= tB ? 'rojo' : 'lima', t);
    ver(ba.el, r(t, 3.3, 3.6), `scale(${(1 + 0.04 * Math.sin(t * 30) * r(t, tB, tB + 1.2) * (1 - r(t, tB + 1.2, tB + 1.4))).toFixed(3)})`);
  };
});

// 3. Tranqui: las reservas no se vacían en un día.
M.escena('calma', T.calma, { tr: 'latigo', subs: false, empuje: 0.015 }, (el) => {
  const tit = M.titular(el, 'calma', [{ txt: '*TRANQUI.*', tam: 150 }, { txt: 'TUS RESERVAS NO SE', tam: 96 }, { txt: 'VACÍAN EN *UN* *DÍA*', tam: 112 }], { top: 500 });
  const ba = bateria(el, { x: 540, y: 1100, alto: 330 });
  const d1 = dato(el, M, { y: 1390, icon: 'calendario', txt: 'TARDAN <span class="l">4 A 6 SEMANAS</span><br>EN BAJAR', sub: 'a lo normal, y eso si la dejas del todo', t0: 8.5, tam: 60 });
  M.sfx(7.6, 'subida', -10, { d: 0.6 }); M.sfx(8.1, 'ding', -11);
  return (t) => {
    tit(t);
    ba.nivel(lerp(0.05, 0.95, eo(r(t, 7.5, 8.1))), 'lima', t);
    ver(ba.el, r(t, 7.3, 7.5), null);
    d1(t);
  };
});

// 4. Hoy: tus 5 g de siempre, sin tomar doble; el error es tomarla a ratos.
M.escena('hoy', T.hoy, { tr: 'barra', subs: false, empuje: 0.015 }, (el) => {
  const tit = M.titular(el, 'hoy', [{ txt: '*HOY:*', tam: 150 }, { txt: 'TUS *5* *g* DE SIEMPRE', tam: 120 }], { top: 500 });
  el.querySelectorAll('.titular .w').forEach((w) => { if (w.textContent === 'g') w.classList.add('min'); });   // gramos en minúscula
  const d1 = dato(el, M, { y: 1000, icon: 'cuchara', txt: 'SIN TOMAR <span class="l">DOBLE</span>', sub: 'no hace falta reponer el de ayer', t0: 11.4 });
  const d2 = dato(el, M, { y: 1230, icon: 'alerta', rojo: true, txt: 'EL ERROR ES<br><span class="r">TOMARLA A RATOS</span>', sub: 'si te saltas días seguido, tus reservas no se llenan', t0: 12.5, tam: 60 });
  return (t) => { tit(t); d1(t); d2(t); };
});

// 5. Frasco y cierre.
final(M, { cta: { icono: 'compartir', texto: 'MÁNDASELO', sub: 'AL QUE SIEMPRE SE LE OLVIDA' } });

M.arrancar();
