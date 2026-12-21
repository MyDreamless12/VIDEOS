// P02 «POV: llevas 3 días con creatina y ya te checas en el espejo» (solo texto, sin voz).
// Espejo: «¿ya?», «¿y ahora?», escaneo… «SIN CAMBIOS» → el dato (las reservas se llenan en 3 a 4 semanas con 3–5 g
// diarios, como en V08 y V09) → remate «DÍA 4: ¿Y YA?» → frasco y «Comenta en qué día vas».
import { Motor, nodo, ver, entra, r, lerp, eo } from '../../comun/motor.js';
import { tiempos, encabezado, globo, dato, fondoGancho } from '../../comun/pov.js';
import { espejo, calendario } from '../../comun/graficas.js';
import { sello, final } from '../../comun/bloques.js';

const T = { sube: 1.8, espejo: 2.0, dato: 7.9, remate: 12.5, producto: 14.5, cierre: 15.9, fin: 16.8 };
tiempos([
  ['gancho', 0.12, 'llevas 3 días con creatina y ya te checas en el espejo', 0.1],
  ['espejo', T.espejo + 0.2, 'ya y ahora y ahorita sin cambios'],
  ['dato', T.dato + 0.2, 'tus reservas se llenan en 3 a 4 semanas'],
  ['remate', T.remate + 0.2, 'día 4 y ya'],
  ['producto', T.producto + 0.2, 'creatina monohidratada CM Nutrition'],
  ['cierre', T.cierre + 0.2, 'comenta en qué día vas'],
], { fin: T.fin });
const M = new Motor({ cola: 1.5 });
const tag = (padre, html, { y, rojo = false, tam = 52 }) => nodo(padre, `<div class="tag${rojo ? ' rojo' : ''}" style="left:540px;top:${y}px;font-size:${tam}px">${html}</div>`);
const verTag = (e, t, t0, op = {}) => { const a = entra(t, t0, { desde: 0.7, ...op }); ver(e, a.o, `translateX(-50%) scale(${a.s.toFixed(3)})`); };

// espejo con su día arriba; el vidrio va de x 371 a 709 y de y 614 a 1255 (alto 760, centro en y = 960)
function conEspejo(el, dia) {
  const es = espejo(el, { x: 540, y: 960, alto: 760 });
  const d = tag(el, dia, { y: 500, tam: 58 });
  return { es, d };
}

// 1. Gancho.
M.escena('gancho', 0, { subs: false, luz: 1.2, empuje: 0 }, (el) => {
  const f = fondoGancho(el, '', { opacidad: 0.2, desenfoque: 4 });
  espejo(f.el, { x: 540, y: 960, alto: 1200 });
  encabezado(M, [{ txt: 'LLEVAS *3* *DÍAS* CON', tam: 116 }, { txt: '*CREATINA* Y YA TE', tam: 116 }, { txt: 'CHECAS EN EL ESPEJO', tam: 116 }], { tSube: T.sube, tSale: T.producto });
  return (t) => f(t);
});

// 2. Frente al espejo: preguntas, escaneo y «SIN CAMBIOS».
M.escena('espejo', T.espejo, { tr: 'corte', subs: false, empuje: 0.012 }, (el) => {
  const { es, d } = conEspejo(el, 'DÍA 3');
  const g1 = globo(el, M, { x: 830, y: 560, texto: '¿YA?', t0: 2.6, cola: 'izq', tam: 76 });
  const g2 = globo(el, M, { x: 250, y: 720, texto: '¿Y AHORA?', t0: 3.3, cola: 'der', tam: 76 });
  const g3 = globo(el, M, { x: 760, y: 870, texto: '¿¿Y AHORITA??', t0: 4.0, cola: 'izq', tam: 72 });
  const linea = nodo(el, '<div class="abs" style="left:371px;width:338px;height:8px;top:614px;background:#D4FF3F;box-shadow:0 0 30px #D4FF3F,0 0 80px rgba(212,255,63,.6)"></div>');
  const lec = tag(el, 'ANALIZANDO MÚSCULO… <span class="n">0</span>%', { y: 1300, tam: 50 }), n = lec.querySelector('.n');
  const se = sello(el, M, { texto: 'SIN CAMBIOS', x: 540, y: 930, t0: 6.55, rot: -9, tam: 116 });
  const tE = 4.85, tF = 6.35;
  for (let k = 0; k < 6; k++) M.sfx(tE + k * 0.25, 'bip', -18, { f: 1500 + k * 120 });
  M.sfx(6.6, 'error', -10);
  return (t) => {
    const a = entra(t, T.espejo + 0.1, { desde: 0.85 }); ver(es.el, a.o, `scale(${a.s.toFixed(3)})`); verTag(d, t, T.espejo + 0.25);
    const sale = tE - 0.2; g1(t, sale); g2(t, sale); g3(t, sale);
    const u = r(t, tE, tF);
    ver(linea, u > 0 && u < 1 ? 1 : 0, `translateY(${(641 * (0.5 - 0.5 * Math.cos(Math.PI * 2 * u))).toFixed(1)}px)`);
    verTag(lec, t, tE - 0.1, { sale: 6.5 }); n.textContent = Math.round(100 * eo(u));
    se(t);
  };
});

// 3. El dato: 3 a 4 semanas.
M.escena('dato', T.dato, { tr: 'latigo', subs: false, empuje: 0.015 }, (el) => {
  const tit = M.titular(el, 'dato', [{ txt: 'TUS RESERVAS SE LLENAN', tam: 92 }, { txt: 'EN *3* *A* *4* *SEMANAS*', tam: 124 }], { top: 520 });
  const ca = calendario(el, { x: 540, y: 1010, ancho: 760, dias: 28, titulo: '4 SEMANAS' });
  const d1 = dato(el, M, { y: 1370, icon: 'cuchara', txt: 'CON <span class="l min">3–5 g</span> DIARIOS', sub: 'diario, entrenes o no', t0: 10.9 });
  const tA = 8.9, tB = 10.5;
  for (let i = 0; i < 28; i += 2) M.sfx(lerp(tA, tB, i / 27), 'tic', -17);
  M.sfx(tB + 0.05, 'ding', -10);
  return (t) => {
    tit(t);
    ca.upd((i) => { if (i < 3) return 'hecho'; const ti = lerp(tA, tB, i / 27); return t >= ti + 0.06 ? 'hecho' : t >= ti ? 'hoy' : i === 3 && t < tA ? 'hoy' : ''; });
    ver(ca.el, r(t, T.dato + 0.5, T.dato + 0.8), 'translateY(-50%)');
    d1(t);
  };
});

// 4. Remate: un día después.
M.escena('remate', T.remate, { tr: 'latigo', subs: false, empuje: 0.01 }, (el) => {
  const { es, d } = conEspejo(el, 'DÍA 4');
  const g = globo(el, M, { x: 800, y: 600, texto: '¿Y YA?', t0: 12.95, cola: 'izq', tam: 84 });
  return (t) => { ver(es.el, 1, null); verTag(d, t, T.remate + 0.1); g(t); };
});

// 5. Frasco y cierre.
final(M, { cta: { icono: 'comentar', texto: 'COMENTA', sub: 'EN QUÉ DÍA VAS' } });

M.arrancar();
