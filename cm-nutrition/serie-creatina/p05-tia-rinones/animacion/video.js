// P05 «POV: tu tía ve tu creatina en la comida familiar» (solo texto, sin voz).
// La familia opina («¿eso no te daña los riñones?») → en personas sanas, a dosis normales, los riñones filtran igual; hay
// estudios de hasta 5 años (V13) → si ya tienes algo de riñón, primero tu médico, y avísale antes de tu análisis (V13) →
// remate de la tía → frasco y «Mándaselo a tu tía». No dice que la creatina prevenga ni trate nada.
import { Motor, nodo, ver, entra, r, capa2D } from '../../comun/motor.js';
import { tiempos, encabezado, globo, dato, fondoGancho } from '../../comun/pov.js';
import { rinones } from '../../comun/ilustra.js';
import { final } from '../../comun/bloques.js';
import { icono } from '../../comun/iconos.js';

const T = { sube: 1.8, mesa: 2.0, dato: 6.4, ojo: 10.4, remate: 13.3, producto: 15.0, cierre: 16.4, fin: 17.3 };
tiempos([
  ['gancho', 0.12, 'tu tía ve tu creatina en la comida familiar', 0.11],
  ['mesa', T.mesa + 0.2, 'y eso no te daña los riñones'],
  ['dato', T.dato + 0.2, 'en personas sanas a dosis normales', 0.1],
  ['ojo', T.ojo + 0.2, 'ya tienes algo de riñón', 0.1],
  ['remate', T.remate + 0.2, 'ah y me pasas la salsa'],
  ['producto', T.producto + 0.2, 'creatina monohidratada CM Nutrition'],
  ['cierre', T.cierre + 0.2, 'mándaselo a tu tía'],
], { fin: T.fin });
const M = new Motor({ cola: 1.5 });

// la mesa: línea de luz, un plato, un vaso y tu frasco girando
function mesa(el, { conFrasco = true } = {}) {
  nodo(el, `<div class="abs" style="left:90px;top:1468px;width:900px;height:6px;border-radius:3px;background:#D4FF3F;box-shadow:0 0 30px #D4FF3F"></div>
    <div class="abs" style="left:90px;top:1474px;width:900px;height:120px;background:linear-gradient(180deg,rgba(212,255,63,.14),rgba(212,255,63,0))"></div>
    <div class="abs" style="left:120px;top:1300px">${icono('plato', { tam: 190, color: '#C9CFD7' })}</div>
    <div class="abs" style="left:330px;top:1290px">${icono('vaso', { tam: 180, color: '#C9CFD7' })}</div>`);
  const ctx = conFrasco ? capa2D(el) : null;
  return (t) => { if (ctx) M.frasco(ctx, t, { cx: 760, cy: 1330, alto: 300 }); };
}

// 1. Gancho.
M.escena('gancho', 0, { subs: false, luz: 1.2, empuje: 0 }, (el) => {
  const f = fondoGancho(el, '', { opacidad: 0.22, desenfoque: 3 });
  const m = mesa(f.el);
  encabezado(M, [{ txt: 'TU *TÍA* VE TU', tam: 124 }, { txt: '*CREATINA* EN LA', tam: 116 }, { txt: 'COMIDA FAMILIAR', tam: 116 }], { tSube: T.sube, tSale: T.producto });
  return (t) => { f(t); m(t); };
});

// 2. La familia opina.
M.escena('mesa', T.mesa, { tr: 'corte', subs: false, empuje: 0.012 }, (el) => {
  const m = mesa(el);
  const g1 = globo(el, M, { x: 520, y: 560, ancho: 860, quien: 'TU TÍA', texto: '¿Y ESO NO TE DAÑA<br>LOS <span class="r">RIÑONES</span>?', t0: 2.45, cola: 'izq', tam: 80 });
  const g2 = globo(el, M, { x: 700, y: 850, quien: 'TU ABUE', texto: '¿Y ESO QUÉ ES?', t0: 3.7, cola: 'der', tam: 72 });
  const g3 = globo(el, M, { x: 330, y: 1060, quien: 'TU MAMÁ', texto: '¡YO LE DIJE!', t0: 4.8, cola: 'izq', tam: 72 });
  M.sfx(2.47, 'golpe', -10); M.golpe(2.47, 8);
  return (t) => { m(t); g1(t); g2(t); g3(t); };
});

// 3. El dato: en personas sanas, los riñones filtran igual.
M.escena('dato', T.dato, { tr: 'glitch', subs: false, empuje: 0.015 }, (el) => {
  const tit = M.titular(el, 'dato', [{ txt: 'EN PERSONAS *SANAS*,', tam: 108 }, { txt: 'A DOSIS NORMALES', tam: 100 }], { top: 520 });
  const ri = rinones(el, { x: 540, y: 960, ancho: 560 });
  const d1 = dato(el, M, { y: 1330, icon: 'check', txt: 'LOS RIÑONES<br><span class="l">FILTRAN IGUAL</span>', sub: 'hay estudios de hasta 5 años', t0: 8.1 });
  M.sfx(7.4, 'agua', -14, { d: 1.6 }); M.sfx(8.1, 'check', -10);
  return (t) => { tit(t); ver(ri.el, r(t, 7.1, 7.4), null); ri.filtrar(t, r(t, 7.2, 7.6)); ri.aura(0.35); d1(t); };
});

// 4. Ojo: si ya tienes algo de riñón.
M.escena('ojo', T.ojo, { tr: 'latigo', tema: 'ambar', subs: false, empuje: 0.015 }, (el) => {
  const tit = M.titular(el, 'ojo', [{ txt: '¿YA TIENES ALGO', tam: 112 }, { txt: 'DE *RIÑÓN?*', tam: 140 }], { top: 520 });
  const d1 = dato(el, M, { y: 1000, icon: 'doctor', txt: 'PRIMERO<br><span class="l">TU MÉDICO</span>', t0: 11.3, tam: 70 });
  const d2 = dato(el, M, { y: 1240, icon: 'tubo', txt: 'Y AVÍSALE<br><span class="l">QUE LA TOMAS</span>', sub: 'antes de tu análisis de sangre', t0: 12.1, tam: 62 });
  return (t) => { tit(t); d1(t); d2(t); };
});

// 5. Remate: la tía cambia de tema.
M.escena('remate', T.remate, { tr: 'latigo', subs: false, empuje: 0.01 }, (el) => {
  const m = mesa(el);
  const g = globo(el, M, { x: 500, y: 700, ancho: 820, quien: 'TU TÍA', texto: 'AH…<br>¿Y ME PASAS LA SALSA?', t0: 13.7, cola: 'izq', tam: 80 });
  return (t) => { m(t); g(t); };
});

// 6. Frasco y cierre.
final(M, { cta: { icono: 'compartir', texto: 'MÁNDASELO', sub: 'A TU TÍA' } });

M.arrancar();
