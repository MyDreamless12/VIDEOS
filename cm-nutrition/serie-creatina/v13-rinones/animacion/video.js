// V13 «¿La creatina daña tus riñones?» (referencia 13: el susto del análisis y la analogía de la alarma).
import { Motor, nodo, ver, entra, r, cl, lerp, eo, eio, back } from '../../comun/motor.js';
import { rinones } from '../../comun/ilustra.js';
import { detector, comal, tubo, lineaTiempo } from '../../comun/graficas.js';
import { fuente, sello, chipAnim, final } from '../../comun/bloques.js';
import { icono } from '../../comun/iconos.js';

const M = new Motor({ etiqueta: 'MITO 3/3' });
const P = (e, w, n) => M.P(e, w, n), P1 = (e, w, n) => M.P1(e, w, n);
const verTag = (e, t, t0, op = {}) => { const a = entra(t, t0, { desde: 0.7, ...op }); ver(e, a.o, `translateX(-50%) scale(${a.s.toFixed(3)})`); };

// 1. Gancho: ¿la creatina daña tus riñones?
M.escena('gancho', 0, { subs: false, luz: 1.1, tema: 'rojo' }, (el) => {
  const tD = P('gancho', 'daña'), tR = P('gancho', 'riñones');
  const tit = M.titular(el, 'gancho', [{ txt: '¿LA CREATINA', tam: 110 }, { txt: '!DAÑA!', tam: 200 }, { txt: 'TUS *RIÑONES?*', tam: 130 }], { top: 170 });
  const ri = rinones(el, { x: 540, y: 1000, ancho: 640 });
  const al = nodo(el, `<div class="abs" style="left:440px;top:720px">${icono('alerta', { tam: 200, color: '#FF3B30' })}</div>`);
  M.sfx(tD, 'alarma', -14, { d: 1.2 }); M.golpe(tR, 10);
  return (t) => {
    tit(t);
    ver(ri.el, r(t, 0.1, 0.5), `scale(${lerp(0.85, 1, eo(r(t, 0.1, 0.8))).toFixed(3)})`);
    ri.filtrar(t, 0.6); ri.aura(0.3 + 0.4 * r(t, tD, tD + 0.3) * (0.6 + 0.4 * Math.sin(t * 12)), true);
    const a = entra(t, tR, { desde: 2 }); ver(al, a.o * (0.7 + 0.3 * ((t * 4) % 1 < 0.5)), `scale(${a.s.toFixed(3)})`);
  };
});

// 2. El susto viene de un análisis de sangre: la creatinina.
M.escena('susto', M.ini('susto'), { tr: 'latigo' }, (el) => {
  const t0 = M.ini('susto'), tAn = P('susto', 'análisis'), tCr = P('susto', 'creatinina');
  const tit = M.titular(el, 'susto', [{ txt: 'EL *SUSTO*', tam: 140 }, { txt: 'VIENE DEL ANÁLISIS', tam: 90 }], { top: 190 });
  const tb = tubo(el, { x: 250, y: 800, alto: 560 });
  const hoja = nodo(el, `<div class="abs" style="left:420px;top:540px;width:560px;padding:34px 36px;border-radius:22px;background:linear-gradient(180deg,#FBFAF6,#ECE9E0);color:#16181C;box-shadow:0 40px 90px rgba(0,0,0,.7);font-family:Inter,Arial">
      <div class="bc" style="font-size:34px;letter-spacing:.08em;color:#6B7078">ANÁLISIS DE SANGRE</div>
      ${['GLUCOSA', 'UREA'].map((x) => `<div style="display:flex;justify-content:space-between;font-size:34px;font-weight:600;margin-top:22px;color:#555B63"><span>${x}</span><span>normal</span></div>`).join('')}
      <div class="fila" style="display:flex;justify-content:space-between;align-items:center;font-size:40px;font-weight:800;margin-top:22px;padding:12px 16px;border-radius:12px"><span>CREATININA</span><span class="fl" style="color:#FF3B30">↑ ALTA</span></div></div>`);
  const fila = hoja.querySelector('.fila');
  M.sfx(tAn - 0.1, 'papel', -8); M.sfx(tCr, 'alerta', -8); M.golpe(tCr, 8);
  return (t) => {
    tit(t);
    const a = r(t, t0 + 0.1, t0 + 0.5); ver(tb.el, a, `translateY(${lerp(80, 0, eo(a)).toFixed(1)}px) rotate(${(-8 + 2 * Math.sin(t * 2)).toFixed(1)}deg)`);
    const h = r(t, tAn - 0.2, tAn + 0.3); ver(hoja, cl(h * 3), `translateY(${lerp(140, 0, eo(h)).toFixed(1)}px) rotate(${lerp(8, 2, eo(h)).toFixed(2)}deg)`);
    const k = r(t, tCr - 0.1, tCr + 0.2);
    fila.style.background = `rgba(255,59,48,${(0.18 * k * (0.7 + 0.3 * Math.sin(t * 10))).toFixed(3)})`;
    fila.querySelector('.fl').style.opacity = k.toFixed(2);
  };
});

// 3. Tu cuerpo convierte creatina en creatinina todos los días. Si la tomas, ese número puede subir un poco.
M.escena('convierte', M.ini('convierte'), { tr: 'latigo' }, (el) => {
  const tCo = P('convierte', 'convierte'), tCr = P('convierte', 'creatinina'), tTo = P('convierte', 'todos'), tSi = P('convierte', 'si'), tSu = P('convierte', 'subir'), tPo = P('convierte', 'poco');
  const caja = (x, txt, lima) => nodo(el, `<div class="panel" style="left:${x - 200}px;top:420px;width:400px;height:200px;display:flex;align-items:center;justify-content:center;${lima ? 'border-color:rgba(212,255,63,.55)' : 'border-color:rgba(255,176,32,.55)'}">
      <div class="bc" style="font-size:60px;color:${lima ? '#D4FF3F' : '#FFB020'}">${txt}</div></div>`);
  const A = caja(290, 'CREATINA', true), B = caja(790, 'CREATININA', false);
  const fl = nodo(el, '<div class="abs" style="left:490px;top:470px;width:100px;height:100px"><svg viewBox="0 0 100 100" width="100" height="100"><path d="M10,50 H80 M58,26 L84,50 L58,74" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></div>');
  const di = nodo(el, `<div class="chip" style="left:540px;top:700px">${icono('calendario', { tam: 70 })}<div class="t">TODOS LOS DÍAS<small>aunque no la tomes</small></div></div>`);
  // medidor del número del análisis: sube un poco
  const me = nodo(el, `<div class="panel" style="left:140px;top:820px;width:800px;height:330px">
      <div class="hud" style="left:40px;top:30px">CREATININA EN TU ANÁLISIS</div>
      <div class="abs" style="left:50px;right:50px;top:150px;height:40px;border-radius:20px;background:linear-gradient(90deg,rgba(212,255,63,.25),rgba(212,255,63,.25) 70%,rgba(255,176,32,.3) 70%)"></div>
      <div class="abs mk" style="left:0;top:118px;width:8px;height:104px;border-radius:4px;background:#fff;box-shadow:0 0 20px #fff"></div>
      <div class="abs bc" style="left:50px;top:220px;font-size:32px;color:rgba(255,255,255,.6)">NORMAL</div>
      <div class="abs bc sub" style="right:50px;top:220px;font-size:40px;color:#FFB020">SUBE UN POCO ↑</div></div>`);
  const mk = me.querySelector('.mk'), sub = me.querySelector('.sub');
  M.sfx(tCo, 'whoosh', -10); M.sfx(tCr, 'pop', -8); M.sfx(tTo, 'pop', -10); M.sfx(tSu, 'subida', -12, { d: 0.6 });
  return (t) => {
    ver(A, r(t, M.ini('convierte') + 0.1, M.ini('convierte') + 0.4), null);
    const f = r(t, tCo, tCo + 0.4); ver(fl, f, `translateX(${(lerp(-30, 0, eo(f)) + 8 * Math.sin(t * 6)).toFixed(1)}px)`);
    const b = entra(t, tCr - 0.1, { desde: 0.6 }); ver(B, b.o, `scale(${b.s.toFixed(3)})`);
    const d = entra(t, tTo - 0.1, { desde: 0.6 }); ver(di, d.o, `translate(-50%,-50%) scale(${d.s.toFixed(3)})`);
    ver(me, r(t, tSi - 0.2, tSi + 0.2), `translateY(${lerp(60, 0, eo(r(t, tSi - 0.2, tSi + 0.3))).toFixed(1)}px)`);
    mk.style.left = `${(50 + 700 * lerp(0.42, 0.62, eo(r(t, tSu - 0.1, tPo + 0.3)))).toFixed(1)}px`;
    ver(sub, r(t, tPo - 0.1, tPo + 0.2), null);
  };
});

// 4. Como el detector de humo con la tortilla quemada: suena la alarma… pero no hay incendio.
M.escena('alarma', M.ini('alarma'), { tr: 'zoom' }, (el) => {
  const tDe = P('alarma', 'detector'), tQu = P('alarma', 'quema'), tTo = P('alarma', 'tortilla'), tSu = P('alarma', 'suena'), tPe = P('alarma', 'pero'), tIn = P('alarma', 'incendio');
  const de = detector(el, { x: 540, y: 380, ancho: 420 });
  const co = comal(el, { x: 540, y: 960, ancho: 640 });
  const tl = nodo(el, '<div class="abs bc" style="left:0;right:0;top:1150px;text-align:center;font-size:44px;color:rgba(255,255,255,.7)">SE TE QUEMA UNA TORTILLA</div>');
  const ig = nodo(el, `<div class="abs" style="left:0;right:0;top:560px;text-align:center"><div class="bc" style="display:inline-block;padding:20px 40px;border-radius:24px;background:rgba(11,11,11,.88);border:3px solid #D4FF3F;font-size:96px;line-height:1;color:#fff;box-shadow:0 0 60px rgba(212,255,63,.4)">ALARMA <span class="lima">≠</span> INCENDIO</div></div>`);
  M.sfx(tDe - 0.1, 'pop', -10); M.sfx(tQu, 'burbujas', -14, { d: 1.2 }); M.sfx(tSu, 'alarma', -10, { d: 1.2 }); M.sfx(tIn, 'impacto', -8); M.golpe(tIn, 10);
  return (t) => {
    const d = entra(t, tDe - 0.15, { desde: 0.6 }); ver(de.el, d.o, `scale(${d.s.toFixed(3)})`);
    de.sonar(t, r(t, tSu - 0.1, tSu + 0.1) * (1 - 0.7 * r(t, tIn, tIn + 0.5)));
    ver(co.el, r(t, tQu - 0.5, tQu - 0.1), null); co.humo(t, r(t, tQu - 0.1, tTo + 0.4));
    ver(tl, r(t, tQu, tQu + 0.3) * (1 - r(t, tPe - 0.2, tPe)), null);
    const i = entra(t, tIn - 0.1, { desde: 1.8 }); ver(ig, i.o, `scale(${i.s.toFixed(3)})`);
  };
});

// 5. Cuando miden directo qué tan bien filtran los riñones de personas sanas, no empeora. Estudios de hasta 5 años.
M.escena('estudios', M.ini('estudios'), { tr: 'barra' }, (el) => {
  const t0 = M.ini('estudios'), tMi = P('estudios', 'miden'), tFi = P('estudios', 'filtran'), tSa = P('estudios', 'sanas'), tNo = P('estudios', 'no'), tHa = P('estudios', 'hay'), t5 = P('estudios', '5'), tA = P1('estudios', 'años');
  const tit = M.titular(el, 'estudios', [{ txt: 'CUANDO LO *MIDEN*', tam: 110 }, { txt: '*DIRECTO…*', tam: 140 }], { top: 180, sale: tHa - 0.3 });
  const ri = rinones(el, { x: 540, y: 690, ancho: 620 });
  const sa = chipAnim(el, M, { t: 'PERSONAS SANAS', sub: 'filtración medida directo', icon: 'persona', x: 540, y: 990 }, tSa - 0.1, { sale: tNo - 0.1 });
  const se = sello(el, M, { texto: 'NO EMPEORA', x: 540, y: 990, t0: tNo, rot: -5, color: 'lima', tam: 110 });
  const lt = lineaTiempo(el, { x: 540, y: 220, ancho: 900, nodos: ['AÑO 1', '2', '3', '4', '5'] });
  const ha = nodo(el, '<div class="abs bc" style="left:0;right:0;top:390px;text-align:center;font-size:64px;color:#fff">ESTUDIOS DE HASTA <span class="lima num" style="font-size:96px">5 AÑOS</span></div>');
  const fu = fuente(el, 'Poortmans y Francaux, 1999 · <b>Med Sci Sports Exerc</b> · Antonio y cols., 2021 · <b>JISSN</b>', { y: 1236, t0: tNo });
  M.sfx(tFi, 'agua', -12, { d: 1.2 }); M.sfx(tHa, 'trazo', -12, { d: 0.8 }); M.sfx(tA, 'ding', -10);
  return (t) => {
    tit(t); sa(t); fu(t);
    const k = r(t, t0, t0 + 0.4); ver(ri.el, k, `translateY(${lerp(0, 120, eo(r(t, tHa - 0.4, tHa))).toFixed(1)}px) scale(${lerp(1, 0.85, eo(r(t, tHa - 0.4, tHa))).toFixed(3)})`);
    ri.filtrar(t, eo(r(t, tFi - 0.3, tFi + 0.4))); ri.aura(0.2 + 0.4 * r(t, tNo, tNo + 0.4), false);
    se(t, M.ini('consulta') + 1);
    ver(lt.el, r(t, tHa - 0.3, tHa), null); lt.upd(4 * eo(r(t, tHa - 0.1, t5 + 0.3)));
    ver(ha, r(t, t5 - 0.1, t5 + 0.2), null);
  };
});

// 6. Si ya tienes algún problema de riñón, primero tu médico. Y avísale que tomas creatina antes de tu análisis.
M.escena('consulta', M.ini('consulta'), { tr: 'latigo', tema: 'ambar' }, (el) => {
  const tPr = P('consulta', 'problema'), tMe = P('consulta', 'médico'), tAv = P('consulta', 'avísale'), tAn = P('consulta', 'análisis');
  const tit = M.titular(el, 'consulta', [{ txt: '¿YA TIENES', tam: 100 }, { txt: 'ALGÚN *PROBLEMA*', tam: 110 }, { txt: 'DE RIÑÓN?', tam: 110 }], { top: 180 });
  const doc = nodo(el, `<div class="abs" style="left:390px;top:560px">${icono('doctor', { tam: 300, color: '#D4FF3F' })}</div>`);
  const pm = chipAnim(el, M, { t: 'PRIMERO TU MÉDICO', sub: 'antes de tomarla', icon: 'doctor', x: 540, y: 960 }, tMe - 0.2);
  const av = chipAnim(el, M, { t: 'AVÍSALE QUE LA TOMAS', sub: 'antes de tu análisis de sangre', icon: 'documento', x: 540, y: 1120 }, tAv);
  M.sfx(tPr, 'alerta', -14);
  return (t) => {
    tit(t); pm(t); av(t);
    const d = entra(t, tMe - 0.4, { desde: 0.6 }); ver(doc, d.o, `scale(${d.s.toFixed(3)}) translateY(${(6 * Math.sin(t * 3)).toFixed(1)}px)`);
    void tAn;
  };
});

// 7. Producto y cierre.
final(M, {
  chips: [
    { w: 'cm', n: '1', t: 'INGREDIENTE', sub: 'nada más' },
    { w: 'nutrition', n: '99.5%', t: 'PUREZA', sub: 'HPLC, por lote' },
    { w: 'forma', n: '', t: 'LA MÁS ESTUDIADA', sub: 'creatina monohidratada', icon: 'matraz' },
    { w: 'estudiada', n: '60', t: 'PORCIONES', sub: 'de 5 g' },
  ],
  cta: { icono: 'comentar', texto: 'COMENTA', sub: '¿QUÉ OTRA DUDA TIENES?' },
});

M.arrancar();
