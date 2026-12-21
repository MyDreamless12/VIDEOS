// V16 «Si eres vegetariano, la creatina te sirve más» (tema nuevo: vegetarianos).
import { Motor, nodo, ver, entra, r, cl, lerp, eo, eio, back, capa2D } from '../../comun/motor.js';
import { cuerpo, cerebro, atleta } from '../../comun/ilustra.js';
import { barras } from '../../comun/graficas.js';
import { fuente, sello, chipAnim, final } from '../../comun/bloques.js';
import { icono } from '../../comun/iconos.js';

const M = new Motor();
const P = (e, w, n) => M.P(e, w, n), P1 = (e, w, n) => M.P1(e, w, n);
const verTag = (e, t, t0, op = {}) => { const a = entra(t, t0, { desde: 0.7, ...op }); ver(e, a.o, `translateX(-50%) scale(${a.s.toFixed(3)})`); };

// 1. Gancho: si eres vegetariano, la creatina te sirve más.
M.escena('gancho', 0, { subs: false, luz: 1.15 }, (el) => {
  const tV = P('gancho', 'vegetariano'), tC = P('gancho', 'creatina'), tMa = P('gancho', 'más');
  const hoja = nodo(el, `<div class="abs" style="left:${540 - 330}px;top:${1010 - 330}px;opacity:0">${icono('hoja', { tam: 660, color: '#D4FF3F', grosor: 3 })}</div>`);
  const ctx = capa2D(el);
  const tit = M.titular(el, 'gancho', [{ txt: 'SI ERES *VEGETARIANO,*', tam: 100 }, { txt: 'LA CREATINA', tam: 110 }, { txt: 'TE SIRVE *MÁS*', tam: 170 }], { top: 175 });
  const fl = nodo(el, `<div class="abs" style="left:780px;top:760px;opacity:0">${['', '', ''].map((_, i) => `<div class="num" style="position:absolute;left:${i * 60}px;top:${i * 40}px;font-size:120px;color:#D4FF3F;text-shadow:0 0 30px rgba(212,255,63,.7)">↑</div>`).join('')}</div>`);
  M.sfx(0.05, 'brillo', -12); M.sfx(tC, 'electrico', -12, { d: 0.5 }); M.sfx(tMa, 'subida', -8, { d: 0.4 }); M.golpe(tMa + 0.1, 10); M.destello(tMa + 0.05, 0.5);
  M.chispas(tMa + 0.05, 540, 1010, { n: 30 });
  return (t) => {
    tit(t);
    const h = r(t, 0, 0.35); ver(hoja, h * 0.55, `scale(${lerp(0.8, 1, eo(h)).toFixed(3)}) rotate(${(4 * Math.sin(t * 1.5)).toFixed(2)}deg)`);
    const k = 1 + 0.25 * Math.exp(-Math.max(0, t - tMa) * 5) * (t > tMa);
    M.molecula(ctx, t, { cx: 540, cy: 1010, escala: lerp(0.4, 0.6, eo(r(t, 0, 0.8))) * k, giro: 1.2, brillo: 1 + 1.4 * Math.exp(-Math.max(0, t - tMa) * 4) * (t > tMa) });
    const f = r(t, tMa - 0.05, tMa + 0.2); ver(fl, f, `translateY(${(-40 * ((t * 1.5) % 1)).toFixed(1)}px)`);
    void tV;
  };
});

// 2. La creatina de tu comida viene de la carne y el pescado. Si no los comes, solo tienes la que fabrica tu cuerpo.
M.escena('comida', M.ini('comida'), { tr: 'latigo' }, (el) => {
  const tCo = P('comida', 'comida'), tCa = P('comida', 'carne'), tPe = P('comida', 'pescado'), tSi = P('comida', 'si'), tNo = P('comida', 'no'), tFa = P('comida', 'fabrica'), tCu = P('comida', 'cuerpo');
  const tg = nodo(el, `<div class="tag oscuro" style="left:540px;top:200px;font-size:54px">LA CREATINA DE TU <span class="lima">COMIDA</span></div>`);
  const pl = nodo(el, `<div class="panel" style="left:70px;top:400px;width:470px;height:330px;text-align:center">
      <div style="display:flex;justify-content:center;gap:20px;margin-top:40px"><span class="ic1">${icono('carne', { tam: 150 })}</span><span class="ic2">${icono('pescado', { tam: 150 })}</span></div>
      <div class="bc" style="font-size:52px;color:#fff;margin-top:14px">CARNE Y PESCADO</div><div class="in" style="font-size:28px;color:rgba(255,255,255,.6)">≈1 g al día si los comes</div></div>`);
  const eq = nodo(el, `<div class="abs" style="left:${305 - 120}px;top:${565 - 120}px">${icono('cruz', { tam: 240, color: '#FF3B30', grosor: 7 })}</div>`);
  const cu = cuerpo(el, { x: 800, y: 790, alto: 840 });
  const fab = chipAnim(el, M, { n: '≈1 g', t: 'AL DÍA', sub: 'lo que fabrica tu cuerpo', x: 305, y: 900 }, tFa);
  const so = nodo(el, '<div class="tag" style="left:305px;top:1020px;font-size:50px">SOLO ESO</div>');
  const fu = fuente(el, 'Wyss y Kaddurah-Daouk, 2000 · <b>Physiological Reviews</b>', { y: 1236, t0: tCa });
  const ic1 = pl.querySelector('.ic1'), ic2 = pl.querySelector('.ic2');
  M.sfx(tCa, 'pop', -9); M.sfx(tPe, 'pop', -9); M.sfx(tNo, 'error', -9); M.golpe(tNo, 8); M.sfx(tFa, 'brillo', -10);
  return (t, lt) => {
    verTag(tg, t, M.ini('comida') + 0.1); fab(t); fu(t);
    const a = r(t, tCo - 0.2, tCo + 0.1); ver(pl, a * (1 - 0.6 * r(t, tNo, tNo + 0.3)), `translateY(${lerp(60, 0, eo(a)).toFixed(1)}px)`);
    ic1.style.opacity = r(t, tCa - 0.1, tCa + 0.1); ic2.style.opacity = r(t, tPe - 0.1, tPe + 0.1);
    const e = entra(t, tNo - 0.05, { desde: 1.8 }); ver(eq, e.o, `scale(${e.s.toFixed(3)})`);
    ver(cu.el, r(t, tCo - 0.1, tCo + 0.3), null); cu.haz((lt * 0.3) % 1);
    const o = r(t, tFa - 0.1, tFa + 0.3) * (0.8 + 0.2 * Math.sin(t * 6));
    cu.organo('higado', o); cu.organo('rinones', o); cu.organo('pancreas', o);
    verTag(so, t, tCu);
    void tSi;
  };
});

// 3. Por eso tus músculos guardan menos: en un estudio, los vegetarianos empezaron con 10 % menos.
M.escena('reservas', M.ini('reservas'), { tr: 'latigo' }, (el) => {
  const tGu = P('reservas', 'guardan'), tMe = P('reservas', 'menos'), tEs = P('reservas', 'estudio'), tVe = P('reservas', 'vegetarianos'), t10 = P('reservas', '10'), tMe2 = P('reservas', 'menos', 2);
  const tit = M.titular(el, 'reservas', [{ txt: 'TUS MÚSCULOS', tam: 100 }, { txt: 'GUARDAN *MENOS*', tam: 130 }], { top: 180, sale: t10 - 0.35 });
  const g = barras(el, { x: 540, y: 820, ancho: 860, alto: 620, max: 140, sufijo: '', prefijo: '', titulo: 'CREATINA EN EL MÚSCULO · mmol/kg',
    datos: [{ v: 130, etq: 'COMEN CARNE', color: 'plata' }, { v: 117, etq: 'VEGETARIANOS', color: 'lima' }] });
  const di = nodo(el, '<div class="cen" style="top:190px;line-height:.9"><div class="num" style="font-size:180px;color:#FF3B30;text-shadow:0 0 40px rgba(255,59,48,.6)">−10%</div><div class="bc" style="font-size:46px;color:#fff">EMPEZARON CON MENOS</div></div>');
  const fu = fuente(el, 'Burke y cols., 2003 · <b>Medicine &amp; Science in Sports &amp; Exercise</b>', { y: 1236, t0: tEs });
  M.sfx(tGu - 0.2, 'whoosh', -12); M.sfx(tMe - 0.1, 'trazo', -11, { d: 0.7 }); M.sfx(tEs, 'trazo', -10, { d: 0.8 }); M.sfx(t10, 'impacto', -8); M.golpe(t10, 9);
  return (t) => {
    tit(t); fu(t);
    const k = r(t, tGu - 0.3, tGu + 0.1); ver(g.el, k, `translateY(${lerp(60, 0, eo(k)).toFixed(1)}px)`);
    g.upd([r(t, tMe - 0.1, tMe + 0.7), r(t, tEs, tEs + 0.8)]);
    const a = entra(t, t10 - 0.05, { desde: 1.8 }); ver(di, a.o, `scale(${a.s.toFixed(3)})`);
    void tVe; void tMe2;
  };
});

// 4. Al tomarla con pesas por 8 semanas, subieron más su creatina, su músculo y su rendimiento que quienes comen carne.
M.escena('responden', M.ini('responden'), { tr: 'barra' }, (el) => {
  const tTo = P('responden', 'tomarla'), tPe = P('responden', 'pesas'), t8 = P('responden', '8'), tSu = P('responden', 'subieron'),
    tCr = P('responden', 'creatina'), tMu = P('responden', 'músculo'), tRe = P('responden', 'rendimiento'), tCa = P('responden', 'carne');
  const at = atleta(el, { x: 290, y: 470, alto: 500 });
  const sem = chipAnim(el, M, { n: '8', t: 'SEMANAS', sub: 'de pesas', icon: 'calendario', x: 770, y: 440 }, t8 - 0.1);
  const fila = (txt, sub, y) => nodo(el, `<div class="panel" style="left:150px;top:${y}px;width:780px;height:116px;display:flex;align-items:center;gap:26px;padding:0 34px;border-color:rgba(212,255,63,.5)">
      ${icono('check', { tam: 76, color: '#D4FF3F' })}<div class="bc" style="font-size:60px;color:#fff">MÁS <span class="lima">${txt}</span></div>
      <div class="in" style="margin-left:auto;font-size:28px;color:rgba(255,255,255,.6)">${sub}</div></div>`);
  const F = [[fila('CREATINA', 'en el músculo', 730), tCr], [fila('MÚSCULO', 'masa magra', 862), tMu], [fila('RENDIMIENTO', 'trabajo total', 994), tRe]];
  const tg = nodo(el, `<div class="tag oscuro" style="left:540px;top:1140px;font-size:46px">${icono('hoja', { tam: 48, color: '#D4FF3F', grosor: 8, brillo: false })} VEGETARIANOS <span class="lima">VS.</span> QUIENES COMEN CARNE</div>`);
  const fu = fuente(el, 'Burke y cols., 2003 · <b>Medicine &amp; Science in Sports &amp; Exercise</b> · 42 personas', { y: 1236, t0: t8 });
  M.sfx(tPe, 'pesa', -9); F.forEach(([, tt]) => M.sfx(tt - 0.05, 'check', -9)); M.sfx(tCa, 'ding', -11);
  return (t) => {
    sem(t); fu(t);
    ver(at.el, r(t, tTo - 0.3, tTo), null); at.pose(t < tPe ? 0 : 0.5 - 0.5 * Math.cos((t - tPe) * 3.4));
    F.forEach(([e, tt]) => { const a = r(t, tt - 0.15, tt + 0.15); ver(e, a, `translateX(${lerp(-80, 0, eo(a)).toFixed(1)}px)`); });
    verTag(tg, t, tCa - 0.6);
    void tSu;
  };
});

// 5. Hasta en la memoria: en otro estudio, la creatina la mejoró en vegetarianas… pero no en las que comen carne.
M.escena('memoria', M.ini('memoria'), { tr: 'zoom', tema: 'azul' }, (el) => {
  const tMe = P('memoria', 'memoria'), tEs = P('memoria', 'estudio'), tMj = P('memoria', 'mejoró'), tVe = P('memoria', 'vegetarianas'), tPe = P('memoria', 'pero'), tCa = P1('memoria', 'carne');
  const tit = M.titular(el, 'memoria', [{ txt: 'HASTA EN LA *MEMORIA*', tam: 120 }], { top: 190 });
  const cA = cerebro(el, { x: 300, y: 640, ancho: 440, semilla: 3 }), cB = cerebro(el, { x: 790, y: 640, ancho: 440, semilla: 8 });
  const col = (x, ic, txt, res, ok) => nodo(el, `<div class="abs" style="left:${x - 230}px;width:460px;top:840px;text-align:center">
      <div class="bc" style="font-size:50px;color:#fff;display:flex;align-items:center;justify-content:center;gap:12px">${icono(ic, { tam: 60, color: ok ? '#D4FF3F' : '#C9CFD7' })}${txt}</div>
      <div class="res bc" style="margin-top:22px;font-size:56px;color:${ok ? '#D4FF3F' : 'rgba(255,255,255,.7)'};display:flex;align-items:center;justify-content:center;gap:12px">${icono(ok ? 'check' : 'cruz', { tam: 64, color: ok ? '#D4FF3F' : '#C9CFD7' })}${res}</div></div>`);
  const A = col(300, 'hoja', 'VEGETARIANAS', 'MEJORÓ', true), B = col(790, 'carne', 'COMEN CARNE', 'SIN CAMBIO', false);
  const fu = fuente(el, 'Benton y Donohoe, 2011 · <b>British Journal of Nutrition</b> · 121 mujeres jóvenes', { y: 1236, t0: tEs });
  M.sfx(tMe, 'brillo', -10); M.sfx(tMj, 'electrico', -10, { d: 0.6 }); M.sfx(tVe, 'check', -8); M.sfx(tPe + 0.3, 'error', -14);
  return (t) => {
    tit(t); fu(t);
    const a = r(t, tMe - 0.1, tMe + 0.3); ver(cA.el, a, null); ver(cB.el, a * lerp(1, 0.55, r(t, tPe, tPe + 0.4)), null);
    cA.energia(0.15 + 0.85 * eo(r(t, tMj - 0.1, tVe + 0.3)) * (0.85 + 0.15 * Math.sin(t * 7))); cB.energia(0.15);
    ver(A, r(t, tMe + 0.3, tMe + 0.6), null); ver(B, r(t, tMe + 0.3, tMe + 0.6), null);
    ver(A.querySelector('.res'), r(t, tVe - 0.1, tVe + 0.2), null); ver(B.querySelector('.res'), r(t, tPe + 0.3, tPe + 0.6), null);
    void tCa;
  };
});

// 6. ¿Y viene de animales? No: la creatina de suplemento se fabrica por síntesis, no se saca de la carne.
M.escena('origen', M.ini('origen'), { tr: 'latigo' }, (el) => {
  const tAn = P('origen', 'animales'), tNo = P('origen', 'no'), tSu = P('origen', 'suplemento'), tFa = P('origen', 'fabrica'), tSi = P('origen', 'síntesis'), tNo2 = P('origen', 'no', 2), tCa = P('origen', 'carne');
  const tit = M.titular(el, 'origen', [{ txt: '¿VIENE DE', tam: 110 }, { txt: '!ANIMALES?!', tam: 150 }], { top: 190, sale: tSu - 0.2 });
  const se = sello(el, M, { texto: 'NO', x: 540, y: 660, t0: tNo, rot: -10, color: 'lima', tam: 220 });
  const ctx = capa2D(el);
  const ma = nodo(el, `<div class="abs" style="left:110px;top:520px">${icono('matraz', { tam: 300, color: '#D4FF3F', grosor: 4 })}</div>`);
  const si = nodo(el, '<div class="abs bc" style="left:0;right:0;top:250px;text-align:center;font-size:130px;color:#fff;line-height:.9">SE FABRICA POR<div class="lima" style="font-size:170px">SÍNTESIS</div></div>');
  const ca = nodo(el, `<div class="panel" style="left:220px;top:1000px;width:640px;height:150px;display:flex;align-items:center;justify-content:center;gap:24px;border-color:rgba(255,59,48,.5)">
      <span style="position:relative">${icono('carne', { tam: 100, color: '#C9CFD7' })}<span style="position:absolute;left:-6px;top:-6px">${icono('cruz', { tam: 112, color: '#FF3B30' })}</span></span>
      <div class="bc" style="font-size:54px;color:#fff">NO SE SACA DE LA <span style="color:#FF3B30">CARNE</span></div></div>`);
  M.sfx(tSu, 'whoosh', -10); M.sfx(tFa, 'burbujas', -12, { d: 1.2 }); M.sfx(tSi, 'brillo', -9); M.sfx(tNo2, 'error', -12);
  return (t) => {
    tit(t); se(t, tSu - 0.2);
    const a = entra(t, tSu + 0.2, { desde: 0.8 }); ver(si, a.o, `scale(${a.s.toFixed(3)})`);
    ver(ma, r(t, tFa - 0.2, tFa + 0.1), `rotate(${(6 * Math.sin(t * 3)).toFixed(1)}deg)`);
    const m = r(t, tFa - 0.1, tSi + 0.3);
    if (m > 0) M.molecula(ctx, t, { cx: 690, cy: 720, escala: 0.42 * eo(m), giro: 1.1, brillo: 1.3 });
    else ctx.clearRect(0, 0, 1080, 1920);
    const c = entra(t, tNo2 - 0.1, { desde: 0.7 }); ver(ca, c.o, `scale(${c.s.toFixed(3)})`);
    void tAn; void tCa;
  };
});

// 7. Producto y cierre.
final(M, {
  chips: [
    { w: 'monohidratada', n: '', t: 'MONOHIDRATADA', sub: 'hecha por síntesis', icon: 'matraz' },
    { w: 'cm', n: '5 g', t: 'AL DÍA', sub: 'sin sabor', icon: 'cuchara' },
    { w: 'ingrediente', n: '1', t: 'INGREDIENTE', sub: 'nada más' },
    { w: '99.5', n: '99.5%', t: 'PUREZA', sub: 'HPLC, por lote' },
  ],
  cta: { icono: 'compartir', texto: 'MÁNDASELO', sub: 'A TU AMIGO QUE NO COME CARNE' },
});

M.arrancar();
