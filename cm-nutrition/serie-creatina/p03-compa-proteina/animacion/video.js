// P03 «POV: tu compa del gym cree que la creatina es proteína» (solo texto, sin voz).
// El compa: «¿no es lo mismo?» → la proteína son las piezas del carro, la creatina es el nitro, y sin carro el nitro no
// empuja nada (la comparación de V11) → «las dos se pueden tomar juntas» → frasco y «Etiqueta a tu compa».
import { Motor, nodo, ver, entra, r, lerp } from '../../comun/motor.js';
import { tiempos, encabezado, globo, dato, fondoGancho } from '../../comun/pov.js';
import { carro } from '../../comun/ilustra.js';
import { sello, final } from '../../comun/bloques.js';
import { icono } from '../../comun/iconos.js';

const T = { sube: 1.8, compa: 2.0, piezas: 5.5, nitro: 7.9, sin: 10.3, remate: 12.5, producto: 14.9, cierre: 16.3, fin: 17.2 };
tiempos([
  ['gancho', 0.12, 'tu compa del gym cree que la creatina es proteína', 0.1],
  ['compa', T.compa + 0.2, 'no es lo mismo las dos son polvito no son lo mismo'],
  ['piezas', T.piezas + 0.2, 'la proteína son las piezas del carro'],
  ['nitro', T.nitro + 0.2, 'la creatina es el nitro'],
  ['sin', T.sin + 0.2, 'sin carro el nitro no empuja nada'],
  ['remate', T.remate + 0.2, 'entonces cuál las dos se pueden tomar juntas'],
  ['producto', T.producto + 0.2, 'creatina monohidratada CM Nutrition'],
  ['cierre', T.cierre + 0.2, 'etiqueta a tu compa'],
], { fin: T.fin });
const M = new Motor({ cola: 1.5 });
const tag = (padre, html, { y, rojo = false, tam = 52 }) => nodo(padre, `<div class="tag${rojo ? ' rojo' : ''}" style="left:540px;top:${y}px;font-size:${tam}px">${html}</div>`);
const verTag = (e, t, t0, op = {}) => { const a = entra(t, t0, { desde: 0.7, ...op }); ver(e, a.o, `translateX(-50%) scale(${a.s.toFixed(3)})`); };

// 1. Gancho.
M.escena('gancho', 0, { subs: false, luz: 1.2, empuje: 0 }, (el) => {
  const f = fondoGancho(el, `<div class="abs" style="left:190px;top:560px">${icono('mancuerna', { tam: 700, color: '#D4FF3F' })}</div>`, { opacidad: 0.16, desenfoque: 3 });
  encabezado(M, [{ txt: 'TU COMPA DEL GYM', tam: 116 }, { txt: 'CREE QUE LA *CREATINA*', tam: 112 }, { txt: 'ES *PROTEÍNA*', tam: 150 }], { tSube: T.sube, tSale: T.producto });
  return (t) => f(t);
});

// 2. El compa pregunta.
M.escena('compa', T.compa, { tr: 'corte', subs: false, empuje: 0.012 }, (el) => {
  const pe = nodo(el, `<div class="abs" style="left:110px;top:950px">${icono('hombre', { tam: 260, color: '#C9CFD7' })}</div>`);
  const g1 = globo(el, M, { x: 470, y: 590, quien: 'TU COMPA', texto: '¿NO ES LO MISMO?', t0: 2.45, cola: 'izq', tam: 78 });
  const g2 = globo(el, M, { x: 560, y: 790, texto: 'LAS DOS SON POLVITO…', t0: 3.45, cola: 'izq', tam: 70 });
  const se = sello(el, M, { texto: 'NO SON LO MISMO', x: 600, y: 1330, t0: 4.4, rot: -8, tam: 100 });
  return (t) => {
    const a = entra(t, T.compa + 0.1, { desde: 0.8 }); ver(pe, a.o, `scale(${a.s.toFixed(3)})`);
    g1(t); g2(t); se(t);
  };
});

// 3. La proteína: las piezas del carro.
M.escena('piezas', T.piezas, { tr: 'latigo', subs: false, empuje: 0.015 }, (el) => {
  const tit = M.titular(el, 'piezas', [{ txt: 'LA *PROTEÍNA* SON', tam: 112 }, { txt: 'LAS PIEZAS DEL CARRO', tam: 100 }], { top: 520 });
  const ca = carro(el, { x: 540, y: 1010, ancho: 900, css: 'overflow:visible' });
  const tg = tag(el, 'ARMA Y REPARA EL MÚSCULO', { y: 1240, tam: 54 });
  M.sfx(6.1, 'clic', -8); M.sfx(6.5, 'clic', -10); M.sfx(6.9, 'clic', -9); M.sfx(7.2, 'golpe', -10);
  return (t) => { tit(t); ca.armar(r(t, 5.9, 7.3)); ca.ruedas(0); ca.nitro(t, 0); ver(ca.el, r(t, 5.8, 6.0), null); verTag(tg, t, 7.0); };
});

// 4. La creatina: el nitro.
M.escena('nitro', T.nitro, { tr: 'zoom', subs: false, empuje: 0.015 }, (el) => {
  const tit = M.titular(el, 'nitro', [{ txt: 'LA *CREATINA*', tam: 130 }, { txt: 'ES EL *NITRO*', tam: 130 }], { top: 520 });
  const ca = carro(el, { x: 470, y: 1010, ancho: 820, css: 'overflow:visible' });
  const d1 = dato(el, M, { y: 1330, icon: 'rayo', txt: 'UN EMPUJÓN DE <span class="l">SEGUNDOS</span>', sub: 'para tus esfuerzos más fuertes', t0: 9.2, tam: 60 });
  const tN = 8.5; M.sfx(tN - 0.1, 'nitro', -6, { d: 1.4 }); M.golpe(tN, 10);
  return (t) => {
    tit(t); ca.armar(1);
    const k = r(t, tN - 0.15, tN + 0.2); ca.nitro(t, k); ca.ruedas(t, 0.4 + 2.5 * k);
    ca.el.style.transform = `translate(${lerp(0, -40, k).toFixed(1)}px, ${(k * 4 * Math.sin(t * 61)).toFixed(1)}px)`;
    d1(t);
  };
});

// 5. Sin carro, el nitro no empuja nada.
M.escena('sin', T.sin, { tr: 'glitch', tema: 'rojo', subs: false, empuje: 0.015 }, (el) => {
  const tit = M.titular(el, 'sin', [{ txt: 'SIN CARRO, EL NITRO', tam: 108 }, { txt: '!NO! !EMPUJA! !NADA!', tam: 124 }], { top: 520 });
  const ca = carro(el, { x: 540, y: 1040, ancho: 900, css: 'overflow:visible' });
  const tg = tag(el, 'PRIMERO TU PROTEÍNA DEL DÍA', { y: 1270, rojo: true, tam: 52 });
  M.sfx(10.9, 'caida', -8); M.sfx(11.4, 'error', -12);
  return (t) => {
    tit(t); ca.armar(1); ca.faltan(r(t, 10.8, 11.2));
    ca.nitro(t, r(t, 10.9, 11.0) * (0.35 + 0.35 * Math.max(0, Math.sin(t * 9)))); ca.ruedas(0);
    verTag(tg, t, 11.5);
  };
});

// 6. Remate: el compa entiende.
M.escena('remate', T.remate, { tr: 'latigo', subs: false, empuje: 0.01 }, (el) => {
  const pe = nodo(el, `<div class="abs" style="left:110px;top:950px">${icono('hombre', { tam: 260, color: '#C9CFD7' })}</div>`);
  const g1 = globo(el, M, { x: 400, y: 600, quien: 'TU COMPA', texto: '¿ENTONCES CUÁL?', t0: 12.75, cola: 'izq', tam: 78 });
  const g2 = globo(el, M, { x: 600, y: 820, quien: 'TÚ', texto: 'LAS DOS: <span class="l">SE PUEDEN JUNTAS</span>', t0: 13.6, cola: 'der', tam: 66 });
  return (t) => { ver(pe, 1, null); g1(t); g2(t); };
});

// 7. Frasco y cierre.
final(M, { cta: { icono: 'comentar', texto: 'ETIQUETA', sub: 'A TU COMPA DEL GYM' } });

M.arrancar();
