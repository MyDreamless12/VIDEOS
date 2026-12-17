// V03 «Aunque nunca la hayas tomado, ya tienes creatina dentro» (referencia 03: de dónde sale y para qué sirve).
import { Motor, nodo, ver, entra, r, cl, lerp, eo, eio, back, azar, capa2D } from '../../comun/motor.js';
import { cuerpo, bateria, enjambre, lienzo, el as svgEl } from '../../comun/ilustra.js';
import { cronometro, tanque } from '../../comun/graficas.js';
import { fuente, chipAnim, final, hud } from '../../comun/bloques.js';
import { icono } from '../../comun/iconos.js';

const M = new Motor();
const P = (e, w, n) => M.P(e, w, n), P1 = (e, w, n) => M.P1(e, w, n);
const verTag = (e, t, t0, op = {}) => { const a = entra(t, t0, { desde: 0.7, ...op }); ver(e, a.o, `translateX(-50%) scale(${a.s.toFixed(3)})`); };

// 1. Gancho: un cuerpo escaneado; la creatina ya está ahí, en los músculos.
M.escena('gancho', 0, { subs: false, luz: 1.2 }, (el) => {
  const h = hud(el, { x: 540, y: 1150, r: 430 });
  const cu = cuerpo(el, { x: 540, y: 1150, alto: 780 });
  const ctx = capa2D(el);
  const tit = M.titular(el, 'gancho', [{ txt: 'AUNQUE NUNCA LA HAYAS TOMADO,', tam: 70 }, { txt: 'YA TIENES', tam: 150 }, { txt: '*CREATINA*', tam: 196 }, { txt: '*DENTRO*', tam: 196 }], { top: 190 });
  const tC = P('gancho', 'creatina'), tD = P('gancho', 'dentro');
  M.golpe(tD, 14); M.destello(tD, 0.3); M.sfx(tD, 'impacto', -10, { v: 0.7 });
  return (t, lt) => {
    h(t, eo(r(t, 0, 0.6)));
    cu.haz((t * 0.5) % 1);
    cu.musculos(eo(r(t, tC, tD + 0.4)) * (0.8 + 0.2 * Math.sin(t * 8)));
    M.molecula(ctx, t, { cx: 540, cy: 1050, escala: 0.38 * eo(r(t, tD - 0.1, tD + 0.4)), giro: 1.4, brillo: 1.6 });
    tit(t);
  };
});

// 2. La fabricas: hígado, riñones y páncreas (~1 g/día) + ~1 g de carne y pescado.
M.escena('fabrica', M.ini('fabrica'), { tr: 'latigo' }, (el) => {
  const cu = cuerpo(el, { x: 330, y: 770, alto: 960 });
  const tH = P('fabrica', 'hígado'), tR = P('fabrica', 'riñones'), tPa = P('fabrica', 'páncreas'), tF = P('fabrica', 'fabrican'), t1 = P('fabrica', '1'), tO = P('fabrica', 'otro'), tC = P('fabrica', 'carne'), tPe = P('fabrica', 'pescado');
  const fila = (txt, y) => nodo(el, `<div class="abs bc" style="left:600px;top:${y}px;font-size:58px;color:#fff;display:flex;align-items:center;gap:16px"><span style="width:26px;height:26px;border-radius:50%;background:#D4FF3F;box-shadow:0 0 20px #D4FF3F"></span>${txt}</div>`);
  const F = [[fila('HÍGADO', 330), tH], [fila('RIÑONES', 420), tR], [fila('PÁNCREAS', 510), tPa]];
  const lin = lienzo(el, { x: 540, y: 960, ancho: 1080, vb: [1080, 1920] });
  lin.style.top = '0px'; lin.style.left = '0px'; lin.setAttribute('width', 1080); lin.setAttribute('height', 1920);
  // líneas desde cada órgano (coordenadas del cuerpo: x = 330 + (vx − 300)·0.738, y = 290 + vy·0.738) hasta su etiqueta
  const k = 960 / 1300, ox = 330 - 300 * k, oy = 770 - 480;
  const O = [[280, 480], [340, 570], [320, 545]].map(([vx, vy], i) => svgEl(lin, 'path', { d: `M${ox + vx * k},${oy + vy * k} C${560},${oy + vy * k} ${560},${365 + i * 90} 596,${365 + i * 90}`, fill: 'none', stroke: '#D4FF3F', 'stroke-width': 3, 'pathLength': 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1, filter: 'url(#neon)' }));
  const fab = chipAnim(el, M, { n: '≈1 g', t: 'AL DÍA', sub: 'lo fabricas tú', x: 790, y: 720 }, t1);
  const com = nodo(el, `<div class="chip" style="left:790px;top:900px;transform-origin:0 0">${icono('carne', { tam: 80 })}${icono('pescado', { tam: 80 })}<div class="n">+1 g</div></div>`);
  const sub = nodo(el, '<div class="abs in" style="left:600px;width:380px;top:972px;text-align:center;font-size:28px;color:rgba(255,255,255,.65)">de la carne y el pescado</div>');
  const fu = fuente(el, 'Wyss y Kaddurah-Daouk, 2000 · <b>Physiological Reviews</b>', { y: 1236, t0: tF });
  M.sfx(tC, 'pop', -10);
  return (t, lt) => {
    fab(t); fu(t);
    cu.organo('higado', r(t, tH - 0.1, tH + 0.2) * (0.8 + 0.2 * Math.sin(t * 6)));
    cu.organo('rinones', r(t, tR - 0.1, tR + 0.2) * (0.8 + 0.2 * Math.sin(t * 6 + 1)));
    cu.organo('pancreas', r(t, tPa - 0.1, tPa + 0.2) * (0.8 + 0.2 * Math.sin(t * 6 + 2)));
    cu.musculos(0.25 * r(t, tF, tF + 0.6) + 0.35 * r(t, tO, tPe));
    cu.haz((lt * 0.3) % 1);
    F.forEach(([e, tt], i) => { const a = r(t, tt - 0.1, tt + 0.2); ver(e, a, `translateX(${lerp(40, 0, eo(a)).toFixed(1)}px)`); O[i].setAttribute('stroke-dashoffset', (1 - eo(r(t, tt - 0.15, tt + 0.3))).toFixed(3)); });
    const a = entra(t, tC - 0.1, { desde: 0.6 }); ver(com, a.o, `translate(-50%,-50%) scale(${a.s.toFixed(3)})`); ver(sub, r(t, tPe, tPe + 0.3), null);
  };
});

// 3. ¿Para qué? El ATP dura ~2 s a tope; la fosfocreatina lo recarga ~10 s. Por eso descansas entre series.
M.escena('pila', M.ini('pila'), { tr: 'zoom' }, (el) => {
  const tA = P('pila', 'atp'), tAc = P('pila', 'acaba'), t2 = P1('pila', 'segundos'), tF = P('pila', 'fosfocreatina'), tRe = P('pila', 'recarga'), t10 = P1('pila', 'segundos', 2), tD = P('pila', 'descansas'), tS = P1('pila', 'series');
  const tit = M.titular(el, 'pila', ['¿PARA *QUÉ?*'], { top: 200, tam: 150, sale: P('pila', 'tu') - 0.2 });
  const cr = cronometro(el, { x: 540, y: 560, r: 190 });
  const bA = bateria(el, { x: 270, y: 1000, alto: 360 }), bP = bateria(el, { x: 810, y: 1000, alto: 360 });
  const eA = nodo(el, '<div class="abs bc" style="left:70px;width:400px;top:1186px;text-align:center;font-size:52px;color:#fff">ATP</div>');
  const eP = nodo(el, '<div class="abs bc" style="left:560px;width:500px;top:1186px;text-align:center;font-size:52px;color:#fff">FOSFOCREATINA</div>');
  const flujo = lienzo(el, { x: 540, y: 1000, ancho: 1080, vb: [1080, 400] });
  const ruta = svgEl(flujo, 'path', { d: 'M700,200 C620,120 460,120 380,200', fill: 'none' });
  const en = enjambre(flujo, ruta, { n: 16, r0: 7, semilla: 9 });
  const tg = nodo(el, `<div class="tag" style="left:540px;top:520px;font-size:52px;padding:14px 28px 10px">${icono('pesa', { tam: 52, color: '#0B0B0B', grosor: 8, brillo: false })} POR ESO DESCANSAS ENTRE SERIES</div>`);
  M.sfx(tAc, 'rodar', -14, { d: t2 - tAc }); M.sfx(t2, 'error', -14); M.sfx(tF, 'electrico', -12, { d: 0.8 }); M.sfx(t10, 'alerta', -14); M.sfx(tS - 0.2, 'ding', -12);
  return (t) => {
    tit(t);
    const tTu = P('pila', 'tu'), vis = r(t, tTu - 0.1, tTu + 0.25);
    ver(cr.el, vis, null); ver(cr.texto, vis, null);
    // tiempo de esfuerzo: 0 → 2 s mientras se vacía el ATP; 2 → 10 s mientras se vacía la fosfocreatina
    const seg = t < tF ? 2 * r(t, tAc, t2) : 2 + 8 * r(t, tRe, t10);
    cr.set(seg / 10, seg.toFixed(1) + ' s');
    const kA = t < tF ? lerp(1, 0.05, r(t, tAc, t2)) : t < tD ? 0.05 + 0.6 * eo(r(t, tF + 0.2, tRe + 0.4)) * (1 - r(t, t10 - 0.6, t10)) : lerp(0.1, 0.9, eo(r(t, tD, tS + 0.6)));
    ver(bA.el, vis, null); bA.nivel(kA, kA < 0.25 ? 'rojo' : 'lima', t); ver(eA, vis, null);
    const vp = r(t, tF - 0.2, tF + 0.2);
    const kP = t < tD ? lerp(1, 0.06, r(t, tRe, t10)) : lerp(0.1, 0.9, eo(r(t, tD + 0.2, tS + 0.8)));
    ver(bP.el, vp, null); bP.nivel(kP, kP < 0.25 ? 'rojo' : 'lima', t); ver(eP, vp, null);
    en(((t - tRe) * 0.9) % 1, t > tRe && t < t10 ? 1 : 0);
    const sal = r(t, tD - 0.3, tD);
    ver(cr.el, vis * (1 - sal), null); ver(cr.texto, vis * (1 - sal), null);
    verTag(tg, t, tD);
  };
});

// 4. El tanque: comiendo normal está al 60–80 %; la creatina lo sube 20–40 % más; lo que sobra se elimina.
M.escena('tanque', M.ini('tanque'), { tr: 'latigo' }, (el) => {
  const t6 = P('tanque', '60'), t8 = P1('tanque', '80'), tT = P('tanque', 'tomar'), t2 = P('tanque', '20'), t4 = P1('tanque', '40'), tS = P('tanque', 'sobra'), tE = P('tanque', 'elimina');
  const tq = tanque(el, { x: 300, y: 760, alto: 780 });
  const lab = nodo(el, '<div class="hud" style="left:96px;top:300px">RESERVAS EN TU MÚSCULO</div>');
  const a = chipAnim(el, M, { n: '60–80%', t: 'COMIENDO', sub: 'normal', x: 790, y: 760 }, t6, { sale: tT - 0.1 });
  const b = chipAnim(el, M, { n: '+20–40%', t: 'CON', sub: 'creatina', x: 790, y: 520 }, t2);
  const c = nodo(el, `<div class="chip" style="left:790px;top:1010px;transform-origin:0 0;border-color:rgba(255,176,32,.6)">${icono('gota', { tam: 70, color: '#FFB020' })}<div class="t">LO QUE SOBRA<small>se elimina</small></div></div>`);
  const fu = fuente(el, 'Kreider y cols., 2017 · <b>JISSN</b> (posición de la ISSN)', { y: 1236, t0: t6 });
  M.sfx(t6, 'agua', -12, { d: 1.2 }); M.sfx(t2, 'agua', -10, { d: 1.4 }); M.sfx(tS, 'burbujas', -12, { d: 1.2 });
  return (t) => {
    a(t); b(t); fu(t); ver(lab, 1, null);
    const nivel = lerp(0.1, 0.7, eo(r(t, t6 - 0.2, t8))) + lerp(0, 0.28, eo(r(t, t2 - 0.1, t4)));
    tq.upd(nivel, t, { banda: t > t6 - 0.1 && t < tT ? [0.6, 0.8] : null, rebose: r(t, tS - 0.2, tS + 0.3) });
    const e = entra(t, tS, { desde: 0.6 }); ver(c, e.o, `translate(-50%,-50%) scale(${e.s.toFixed(3)})`);
  };
});

// 5. ¿Y por qué no solo con comida? Para 5 g tendrías que comer más de un kilo de carne al día.
M.escena('carne', M.ini('carne'), { tr: 'glitch', tema: 'rojo' }, (el) => {
  const tCo = P('carne', 'comida'), t5 = P('carne', '5'), tK = P('carne', 'kilo'), tC = P('carne', 'carne'), tD = P('carne', 'día');
  const tit = M.titular(el, 'carne', [{ txt: '¿Y POR QUÉ NO SOLO', tam: 110 }, { txt: 'CON *COMIDA?*', tam: 150 }], { top: 190 });
  const pila = nodo(el, '<div class="abs" style="left:110px;top:500px;width:460px;height:640px"></div>');
  const C = Array.from({ length: 6 }, (_, i) => nodo(pila, `<div class="abs" style="left:${(i % 2) * 220 + 10}px;bottom:${Math.floor(i / 2) * 190}px">${icono('carne', { tam: 190, color: '#FF7A6E' })}</div>`));
  const kg = nodo(el, '<div class="abs num" style="left:80px;width:520px;top:1170px;text-align:center;font-size:110px;color:#FF3B30;text-shadow:0 0 40px rgba(255,59,48,.5)">+1 KG</div>');
  const vs = nodo(el, '<div class="abs bc" style="left:510px;top:820px;font-size:90px;color:rgba(255,255,255,.5)">VS</div>');
  const cu = nodo(el, `<div class="abs" style="left:640px;top:700px;text-align:center;width:360px">${icono('cuchara', { tam: 300 })}<div class="num" style="font-size:120px;color:#D4FF3F">5 g</div></div>`);
  const fu = fuente(el, '≈ 4–5 g de creatina por kilo de carne cruda · Balsom y cols., 1994 · <b>Sports Medicine</b>', { y: 1236, t0: tK });
  C.forEach((_, i) => M.sfx(lerp(t5, tK, i / 5), 'golpe', -14));
  M.sfx(tC, 'sello', -8);
  return (t) => {
    tit(t); fu(t);
    C.forEach((c, i) => { const ti = lerp(t5, tK, i / 5), k = r(t, ti - 0.15, ti + 0.1); ver(c, k, `translateY(${lerp(-260, 0, eo(k)).toFixed(1)}px) rotate(${((i % 2 ? 1 : -1) * 6).toFixed(1)}deg)`); });
    const a = entra(t, tK, { desde: 1.4 }); ver(kg, a.o, `scale(${a.s.toFixed(3)})`);
    ver(vs, r(t, tC, tC + 0.3), null);
    const b = entra(t, tD - 0.05, { desde: 0.6 }); ver(cu, b.o, `scale(${b.s.toFixed(3)})`);
  };
});

// 6. Producto y cierre.
final(M, {
  chips: [
    { w: 'cucharada', n: '5 g', t: 'UNA CUCHARADA', sub: 'al día' },
    { w: 'solo', n: '1', t: 'INGREDIENTE', sub: 'nada más' },
    { w: '99.5', n: '99.5%', t: 'PUREZA', sub: 'HPLC, por lote' },
    { w: 'pureza', n: '60', t: 'PORCIONES', sub: 'de 5 g' },
  ],
  cta: { icono: 'compartir', texto: 'MÁNDASELO', sub: 'A ESE AMIGO QUE NO SALE DEL GYM' },
});

M.arrancar();
