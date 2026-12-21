// V10 «Casi todos en el gym toman creatina. ¿De verdad la necesitas?» (referencia 10: la respuesta honesta).
import { Motor, nodo, ver, entra, r, cl, lerp, eo, eio, back } from '../../comun/motor.js';
import { cuerpo, bateria } from '../../comun/ilustra.js';
import { fuente, sello, chipAnim, final } from '../../comun/bloques.js';
import { icono } from '../../comun/iconos.js';

const M = new Motor();
const P = (e, w, n) => M.P(e, w, n), P1 = (e, w, n) => M.P1(e, w, n);
const verTag = (e, t, t0, op = {}) => { const a = entra(t, t0, { desde: 0.7, ...op }); ver(e, a.o, `translateX(-50%) scale(${a.s.toFixed(3)})`); };

// 1. Gancho: en el gym todos la toman… ¿de verdad la necesitas?
M.escena('gancho', 0, { subs: false, luz: 1.15 }, (el) => {
  const tT = P('gancho', 'toman'), tC = P('gancho', 'creatina'), tV = P('gancho', 'verdad'), tN = P('gancho', 'necesitas');
  const tit = M.titular(el, 'gancho', [{ txt: 'CASI TODOS EN EL *GYM*', tam: 104 }, { txt: 'TOMAN *CREATINA.*', tam: 120 }, { txt: '¿DE VERDAD', tam: 150 }, { txt: 'LA *NECESITAS?*', tam: 160 }], { top: 180 });
  const G = nodo(el, '<div class="abs" style="left:110px;top:880px;width:860px;display:grid;grid-template-columns:repeat(5,1fr);gap:26px 10px;justify-items:center"></div>');
  const PE = Array.from({ length: 15 }, (_, i) => nodo(G, `<div style="position:relative">${icono(i === 7 ? 'persona' : 'persona', { tam: 140, color: '#C9CFD7' })}</div>`));
  const q = nodo(el, '<div class="abs num" style="left:470px;top:950px;font-size:330px;color:#D4FF3F;text-shadow:0 0 60px #D4FF3F">?</div>');
  PE.forEach((_, i) => { if (i % 3 === 0) M.sfx(lerp(tT, tC + 0.4, i / 14), 'pop', -16, { f: 800 + i * 40 }); });
  M.golpe(tN, 12); M.sfx(tN, 'impacto', -12, { v: 0.6 });
  return (t) => {
    tit(t);
    PE.forEach((p, i) => {
      const on = t >= lerp(tT, tC + 0.4, i / 14), dim = r(t, tV - 0.2, tV + 0.3);
      ver(p, r(t, 0.1 + i * 0.03, 0.3 + i * 0.03) * (1 - 0.75 * dim), null);
      p.querySelector('svg').style.filter = on ? 'drop-shadow(0 0 14px #D4FF3F) hue-rotate(0deg)' : '';
      p.style.color = on ? '#D4FF3F' : '';
      p.querySelectorAll('[stroke]').forEach((s) => s.setAttribute('stroke', on ? '#D4FF3F' : '#C9CFD7'));
    });
    const a = entra(t, tN - 0.1, { desde: 2.2 }); ver(q, a.o, `scale(${a.s.toFixed(3)}) rotate(${(8 * Math.sin(t * 3)).toFixed(1)}deg)`);
  };
});

// 2. No es un esteroide: tu cuerpo la fabrica y viene en la carne; su nombre viene del griego «kreas»: carne.
M.escena('natural', M.ini('natural'), { tr: 'latigo' }, (el) => {
  const tE = P('natural', 'esteroide'), tCu = P('natural', 'cuerpo'), tCa = P('natural', 'carne'), tSu = P('natural', 'su'), tK = P('natural', 'kreas'), tC2 = P('natural', 'carne', 2);
  const se = sello(el, M, { texto: 'NO ES UN ESTEROIDE', x: 540, y: 600, t0: tE, rot: -6, tam: 96 });
  const cu = cuerpo(el, { x: 330, y: 760, alto: 820 });
  const ca = nodo(el, `<div class="abs" style="left:640px;top:560px;width:320px;text-align:center">${icono('carne', { tam: 240, color: '#FF7A6E' })}<div class="bc" style="font-size:48px;color:#fff">TAMBIÉN EN LA CARNE</div></div>`);
  const fa = nodo(el, '<div class="tag" style="left:330px;top:1110px;font-size:46px">TU CUERPO LA FABRICA</div>');
  const gr = nodo(el, `<div class="panel" style="left:140px;top:420px;width:800px;height:600px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px">
      <div class="hud" style="position:relative">DEL GRIEGO</div>
      <div style="font-family:Inter,serif;font-weight:700;font-size:200px;color:#fff;line-height:1.1">κρέας</div>
      <div class="bc" style="font-size:44px;color:rgba(255,255,255,.6);letter-spacing:.3em">«KREAS»</div>
      <div class="num" style="font-size:150px;color:#D4FF3F;text-shadow:0 0 40px rgba(212,255,63,.5)">= CARNE</div></div>`);
  M.sfx(tCu, 'whoosh', -12); M.sfx(tCa, 'pop', -10); M.sfx(tK, 'papel', -8); M.sfx(tC2, 'ding', -10);
  return (t) => {
    se(t, tCu - 0.3);
    const B = r(t, tCu - 0.2, tCu + 0.2) * (1 - r(t, tSu - 0.3, tSu));
    ver(cu.el, B, null); cu.organo('higado', B); cu.organo('rinones', B); cu.organo('pancreas', B); cu.haz((t * 0.4) % 1);
    verTag(fa, t, P('natural', 'fabrica'), { sale: tSu - 0.3 });
    const c = entra(t, tCa - 0.1, { desde: 0.6, sale: tSu - 0.3 }); ver(ca, c.o, `scale(${c.s.toFixed(3)})`);
    const g = entra(t, tSu, { desde: 0.8 }); ver(gr, g.o, `scale(${g.s.toFixed(3)})`);
    ver(gr.lastElementChild, r(t, tC2 - 0.1, tC2 + 0.2), `scale(${lerp(1.3, 1, eo(r(t, tC2 - 0.1, tC2 + 0.3))).toFixed(3)})`);
  };
});

// 3. ¿Es magia? No. Ventaja pequeña pero real en fuerza y masa muscular… si entrenas con pesas.
M.escena('modesta', M.ini('modesta'), { tr: 'glitch' }, (el) => {
  const tN = P('modesta', 'no'), tV = P('modesta', 'ventaja'), tF = P('modesta', 'fuerza'), tM = P('modesta', 'masa'), tSi = P('modesta', 'si'), tPe = P('modesta', 'pesas');
  const tit = M.titular(el, 'modesta', [{ txt: '¿ES ~MAGIA?~', tam: 150 }, { txt: '!NO.!', tam: 150 }], { top: 200, sale: tV - 0.2 });
  const fila = (y, txt) => nodo(el, `<div class="abs" style="left:110px;top:${y}px;width:860px">
      <div class="bc" style="font-size:56px;color:#fff;margin-bottom:12px">${txt}</div>
      <div style="display:flex;align-items:center;gap:16px;margin-bottom:12px"><div class="bc" style="width:220px;font-size:32px;color:rgba(255,255,255,.6)">SOLO ENTRENAR</div><div style="flex:1;height:40px;border-radius:20px;background:rgba(255,255,255,.06)"><div class="a" style="height:100%;width:0;border-radius:20px;background:linear-gradient(90deg,#8C939C,#F2F4F6)"></div></div></div>
      <div style="display:flex;align-items:center;gap:16px"><div class="bc" style="width:220px;font-size:32px;color:#D4FF3F">+ CREATINA</div><div style="flex:1;height:40px;border-radius:20px;background:rgba(255,255,255,.06)"><div class="b" style="height:100%;width:0;border-radius:20px;background:linear-gradient(90deg,#8DB800,#D4FF3F);box-shadow:0 0 20px rgba(212,255,63,.5)"></div></div></div></div>`);
  const F = fila(330, 'FUERZA'), Mm = fila(640, 'MASA MUSCULAR');
  const tg = nodo(el, '<div class="tag" style="left:540px;top:960px;font-size:54px">PEQUEÑA, PERO REAL</div>');
  const il = nodo(el, '<div class="abs in" style="left:820px;top:920px;font-size:24px;color:rgba(255,255,255,.5)">Ilustrativo</div>');
  const pe = chipAnim(el, M, { t: 'SI ENTRENAS CON PESAS', sub: 'sin entrenar no pasa', icon: 'pesa', x: 540, y: 1120 }, tSi);
  M.sfx(tN, 'error', -12); M.sfx(tF, 'trazo', -12, { d: 0.8 }); M.sfx(tM, 'trazo', -12, { d: 0.8 });
  return (t) => {
    tit(t); pe(t);
    [[F, tF], [Mm, tM]].forEach(([e, tt], i) => {
      ver(e, r(t, tV - 0.2 + i * 0.2, tV + 0.1 + i * 0.2), null);
      e.querySelector('.a').style.width = `${(66 * eo(r(t, tt - 0.3, tt + 0.5))).toFixed(1)}%`;
      e.querySelector('.b').style.width = `${(76 * eo(r(t, tt - 0.1, tt + 0.8))).toFixed(1)}%`;
    });
    verTag(tg, t, P('modesta', 'real') - 0.1); ver(il, r(t, tF, tF + 0.3), null);
  };
});

// 4. ¿A quién le ayuda más? A quien come poca carne (reservas bajas) y a los adultos mayores (+~1.4 kg de masa magra).
M.escena('quien', M.ini('quien'), { tr: 'latigo' }, (el) => {
  const tQ = P('quien', 'quien', 2), tCa = P('quien', 'carne'), tB = P('quien', 'bajas'), tAd = P('quien', 'adultos'), t22 = P('quien', '22'), tG = P('quien', 'ganaron'), tMg = P1('quien', 'magra');
  const tit = M.titular(el, 'quien', ['¿A QUIÉN LE', 'AYUDA *MÁS?*'], { top: 190, tam: 130 });
  const card = (x, ic, tt) => nodo(el, `<div class="panel" style="left:${x - 220}px;top:500px;width:440px;height:640px"><div class="abs" style="left:0;right:0;top:40px;display:flex;justify-content:center">${icono(ic, { tam: 170 })}</div>
      <div class="abs bc" style="left:0;right:0;top:230px;text-align:center;font-size:58px;color:#fff">${tt}</div></div>`);
  const A = card(290, 'hoja', 'POCA CARNE'), B = card(790, 'mayor', 'ADULTOS MAYORES');
  const ba = bateria(A, { x: 220, y: 460, alto: 230 });
  const bl = nodo(A, '<div class="abs bc" style="left:0;right:0;top:590px;text-align:center;font-size:36px;color:#FFB020">RESERVAS MÁS BAJAS</div>');
  const kg = nodo(B, '<div class="abs num" style="left:0;right:0;top:330px;text-align:center;font-size:130px;color:#D4FF3F;text-shadow:0 0 40px rgba(212,255,63,.5)"></div>');
  const sb = nodo(B, '<div class="abs in" style="left:30px;right:30px;top:470px;text-align:center;font-size:30px;line-height:1.3;color:rgba(255,255,255,.75)">de masa magra<br><b style="color:#fff">22 estudios con pesas</b></div>');
  const fu = fuente(el, 'Burke y cols., 2003 · Chilibeck y cols., 2017 · <b>Open Access Journal of Sports Medicine</b>', { y: 1200, t0: tCa });
  M.sfx(tCa, 'pop', -10); M.sfx(tAd, 'pop', -10); M.sfx(tG, 'rodar', -14, { d: 0.9 }); M.sfx(tMg, 'ding', -10);
  return (t) => {
    tit(t); fu(t);
    const a = entra(t, tCa - 0.3, { desde: 0.8 }); ver(A, a.o, `scale(${a.s.toFixed(3)})`);
    ba.nivel(0.3 + 0.05 * Math.sin(t * 3), 'ambar', t); ver(bl, r(t, tB - 0.2, tB + 0.1), null);
    const b = entra(t, tAd - 0.1, { desde: 0.8 }); ver(B, b.o, `scale(${b.s.toFixed(3)})`);
    const k = eo(r(t, tG, tMg)); kg.textContent = `+${(1.37 * k).toFixed(1)} kg`; ver(kg, r(t, tG - 0.1, tG + 0.1), null); ver(sb, r(t, t22 - 0.1, t22 + 0.2), null);
  };
});

// 5. Pero primero lo básico: entrenar con constancia y comer suficiente proteína (la pirámide).
M.escena('basico', M.ini('basico'), { tr: 'latigo' }, (el) => {
  const tE = P('basico', 'entrenar'), tP = P('basico', 'proteína'), tB = P('basico', 'básico');
  const tit = M.titular(el, 'basico', ['PRIMERO VA', 'LO *BÁSICO*'], { top: 190, tam: 130 });
  const piso = (y, w, h, txt, col, fs) => nodo(el, `<div class="abs bc" style="left:${540 - w / 2}px;top:${y}px;width:${w}px;height:${h}px;display:flex;align-items:center;justify-content:center;text-align:center;
      clip-path:polygon(12% 0,88% 0,100% 100%,0 100%);background:${col};font-size:${fs}px;color:#0B0B0B;line-height:.95">${txt}</div>`);
  const T = piso(530, 360, 170, 'CREATINA', 'linear-gradient(180deg,#F2FFB8,#D4FF3F)', 54);
  const Mi = piso(710, 620, 190, 'SUFICIENTE<br>PROTEÍNA', 'linear-gradient(180deg,#F2F4F6,#9AA1AA)', 62);
  const Ba = piso(910, 900, 210, 'ENTRENAR CON<br>CONSTANCIA', 'linear-gradient(180deg,#FFFFFF,#C9CFD7)', 72);
  T.style.clipPath = 'polygon(30% 0,70% 0,100% 100%,0 100%)';
  M.sfx(tE, 'golpe', -8); M.sfx(tP, 'golpe', -8); M.sfx(P1('basico', 'proteína') + 0.2, 'brillo', -10);
  return (t) => {
    tit(t);
    [[Ba, tE], [Mi, tP], [T, P1('basico', 'proteína') + 0.2]].forEach(([e, tt]) => { const k = r(t, tt - 0.15, tt + 0.2); ver(e, k, `translateY(${lerp(-200, 0, eo(k)).toFixed(1)}px)`); });
    T.style.boxShadow = ''; T.style.filter = `drop-shadow(0 0 ${(20 + 10 * Math.sin(t * 5)).toFixed(1)}px rgba(212,255,63,.7))`;
  };
});

// 6. Si la tomas: monohidratada, 3–5 g al día, a la hora que quieras.
M.escena('uso', M.ini('uso'), { tr: 'latigo' }, (el) => {
  const tM = P('uso', 'monohidratada'), t3 = P('uso', '3'), tH = P('uso', 'hora');
  const tit = M.titular(el, 'uso', ['SI LA *TOMAS:*'], { top: 200, tam: 140 });
  const a = chipAnim(el, M, { t: 'MONOHIDRATADA', sub: 'la forma más estudiada', icon: 'matraz', x: 540, y: 520 }, tM);
  const b = chipAnim(el, M, { n: '3–5 g', t: 'AL DÍA', sub: 'una cucharada', icon: 'cuchara', x: 540, y: 740 }, t3);
  const c = chipAnim(el, M, { t: 'A LA HORA QUE QUIERAS', sub: 'lo que cuenta es la constancia', icon: 'reloj', x: 540, y: 960 }, tH);
  return (t) => { tit(t); a(t); b(t); c(t); };
});

// 7. Veredicto: ¿la necesitas? No. ¿Te puede ayudar? Si entrenas, sí.
M.escena('veredicto', M.ini('veredicto'), { tr: 'barra' }, (el) => {
  const tN = P('veredicto', 'no'), tA = P('veredicto', 'ayudar'), tSi = P('veredicto', 'si'), tS2 = P('veredicto', 'sí');
  const q1 = nodo(el, '<div class="cen bc" style="top:330px;font-size:90px;color:#fff">¿LA NECESITAS?</div>');
  const a1 = nodo(el, '<div class="cen num" style="top:440px;font-size:240px;color:#FF3B30;text-shadow:0 0 50px rgba(255,59,48,.5)">NO.</div>');
  const q2 = nodo(el, '<div class="cen bc" style="top:760px;font-size:90px;color:#fff">¿TE PUEDE AYUDAR?</div>');
  const a2 = nodo(el, '<div class="cen num" style="top:870px;font-size:170px;color:#D4FF3F;text-shadow:0 0 50px rgba(212,255,63,.5)">SI ENTRENAS, SÍ.</div>');
  M.sfx(tN, 'sello', -6); M.golpe(tN, 12); M.sfx(tS2, 'impacto', -8); M.golpe(tS2, 12);
  return (t) => {
    ver(q1, r(t, M.ini('veredicto'), M.ini('veredicto') + 0.3), null);
    const x = entra(t, tN - 0.05, { desde: 2 }); ver(a1, x.o, `scale(${x.s.toFixed(3)})`);
    ver(q2, r(t, P('veredicto', 'te') - 0.1, P('veredicto', 'te') + 0.2), null);
    const y = entra(t, tSi - 0.05, { desde: 1.6 }); ver(a2, y.o, `scale(${(y.s * (1 + 0.08 * Math.exp(-Math.max(0, t - tS2) * 5) * (t > tS2))).toFixed(3)})`);
  };
});

// 8. Producto y cierre.
final(M, {
  chips: [
    { w: 'tomar', n: '', t: 'MONOHIDRATADA', sub: 'la forma más estudiada', icon: 'matraz' },
    { w: 'pura', n: '1', t: 'INGREDIENTE', sub: 'nada más' },
    { w: 'nutrition', n: '60', t: 'PORCIONES', sub: 'de 5 g' },
    { w: '99.5', n: '99.5%', t: 'PUREZA', sub: 'HPLC, por lote' },
  ],
  cta: { icono: 'comentar', texto: 'COMENTA', sub: '¿LA TOMAS? SÍ O NO, Y POR QUÉ' },
});

M.arrancar();
