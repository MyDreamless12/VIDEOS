// V11 «Si solo te alcanza para uno: ¿proteína o creatina?» (referencia 11: el versus con analogía del carro y el nitro).
import { Motor, nodo, ver, entra, r, cl, lerp, eo, eio, back } from '../../comun/motor.js';
import { carro } from '../../comun/ilustra.js';
import { fuente, chipAnim, final } from '../../comun/bloques.js';
import { icono } from '../../comun/iconos.js';

const M = new Motor();
const P = (e, w, n) => M.P(e, w, n), P1 = (e, w, n) => M.P1(e, w, n);
const verTag = (e, t, t0, op = {}) => { const a = entra(t, t0, { desde: 0.7, ...op }); ver(e, a.o, `translateX(-50%) scale(${a.s.toFixed(3)})`); };

// tarjeta grande de un contendiente (proteína en plata, creatina en lima)
const lado = (padre, x, y, ic, nom, lima) => nodo(padre, `<div class="panel" style="left:${x - 230}px;top:${y}px;width:460px;height:560px;${lima ? 'border-color:rgba(212,255,63,.55);box-shadow:0 0 60px rgba(212,255,63,.18)' : ''}">
  <div class="abs" style="left:0;right:0;top:70px;display:flex;justify-content:center">${icono(ic, { tam: 230, color: lima ? '#D4FF3F' : '#E6ECF2' })}</div>
  <div class="abs bc" style="left:0;right:0;top:360px;text-align:center;font-size:76px;color:${lima ? '#D4FF3F' : '#fff'}">${nom}</div>
  <div class="abs in sub" style="left:0;right:0;top:450px;text-align:center;font-size:32px;color:rgba(255,255,255,.6)"></div></div>`);

// 1. Gancho: si solo te alcanza para uno… ¿proteína o creatina?
M.escena('gancho', 0, { subs: false, luz: 1.15 }, (el) => {
  const tP = P('gancho', 'proteína'), tO = P('gancho', 'o'), tC = P('gancho', 'creatina');
  const tit = M.titular(el, 'gancho', [{ txt: 'SI SOLO TE ALCANZA', tam: 100 }, { txt: 'PARA *UNO:*', tam: 150 }], { top: 170 });
  const A = lado(el, 290, 560, 'vaso', 'PROTEÍNA', false), B = lado(el, 790, 560, 'nitro', 'CREATINA', true);
  const vs = nodo(el, '<div class="abs num" style="left:440px;top:720px;width:200px;text-align:center;font-size:170px;color:#fff;font-style:italic;text-shadow:0 0 40px #D4FF3F,0 0 10px #fff">VS</div>');
  const q = nodo(el, '<div class="abs bc" style="left:0;right:0;top:1150px;text-align:center;font-size:64px;color:rgba(255,255,255,.85)">¿CUÁL ELIGES?</div>');
  M.sfx(0.03, 'whoosh', -8); M.sfx(tP, 'golpe', -8, { pan: -0.4 }); M.sfx(tC, 'golpe', -8, { pan: 0.4 }); M.sfx(tO, 'impacto', -8); M.golpe(tO, 14); M.destello(tO, 0.5);
  return (t) => {
    tit(t);
    // las dos tarjetas entran desde el primer cuadro, apagadas; cada una se enciende cuando la voz la nombra
    const e = eo(r(t, 0.03, 0.45)), a = r(t, tP - 0.1, tP + 0.15), b = r(t, tC - 0.1, tC + 0.15);
    const pulso = (tt) => 1 + 0.08 * Math.exp(-Math.max(0, t - tt) * 7) * (t > tt);
    ver(A, e * (0.3 + 0.7 * a), `translateX(${lerp(-600, 0, e).toFixed(1)}px) rotate(${lerp(-8, -2, eo(a)).toFixed(2)}deg) scale(${pulso(tP).toFixed(3)})`);
    ver(B, e * (0.3 + 0.7 * b), `translateX(${lerp(600, 0, e).toFixed(1)}px) rotate(${lerp(8, 2, eo(b)).toFixed(2)}deg) scale(${pulso(tC).toFixed(3)})`);
    A.style.filter = `grayscale(${(1 - a).toFixed(2)})`; B.style.filter = `grayscale(${(1 - b).toFixed(2)})`;
    const v = entra(t, tO - 0.05, { desde: 3 }); ver(vs, v.o, `scale(${(v.s * (1 + 0.04 * Math.sin(t * 14))).toFixed(3)}) rotate(-6deg)`);
    ver(q, r(t, tC + 0.4, tC + 0.7), null);
  };
});

// 2. No hacen lo mismo. La proteína = las piezas del carro: arma y repara el músculo.
M.escena('piezas', M.ini('piezas'), { tr: 'latigo' }, (el) => {
  const tPr = P('piezas', 'proteína'), tPi = P('piezas', 'piezas'), tCa = P('piezas', 'carro'), tAr = P('piezas', 'arma'), tMu = P1('piezas', 'músculo');
  const tit = M.titular(el, 'piezas', [{ txt: 'NO HACEN', tam: 110 }, { txt: '!LO MISMO!', tam: 140 }], { top: 190, sale: tPr - 0.25 });
  const eq = nodo(el, `<div class="cen" style="top:230px;display:flex;align-items:center;justify-content:center;gap:28px">${icono('vaso', { tam: 120, color: '#E6ECF2' })}
      <div class="bc" style="font-size:96px;color:#fff;line-height:.9">PROTEÍNA<div style="font-size:60px;color:rgba(255,255,255,.6)">= LAS <span class="lima">PIEZAS</span></div></div></div>`);
  const ca = carro(el, { x: 540, y: 800, ancho: 960, css: 'overflow:visible' });
  const ll = nodo(el, `<div class="abs" style="left:110px;top:520px">${icono('piezas', { tam: 120, color: '#D4FF3F' })}</div>`);
  const tg = nodo(el, '<div class="tag" style="left:540px;top:1060px;font-size:54px">ARMA Y REPARA EL MÚSCULO</div>');
  M.sfx(tPi, 'clic', -8); M.sfx(tPi + 0.4, 'clic', -10); M.sfx(tCa, 'clic', -8); M.sfx(tCa + 0.5, 'golpe', -10); M.sfx(tAr, 'pesa', -10);
  return (t) => {
    tit(t);
    const e = entra(t, tPr - 0.1, { desde: 0.7 }); ver(eq, e.o, `scale(${e.s.toFixed(3)})`);
    ca.armar(r(t, tPi - 0.2, tMu)); ca.ruedas(t * r(t, tMu - 0.5, tMu + 0.5), 0.3); ca.nitro(t, 0);
    ver(ca.el, r(t, tPi - 0.3, tPi), null);
    ver(ll, r(t, tPi - 0.2, tPi + 0.1) * (1 - r(t, tCa + 0.6, tCa + 1)), `rotate(${(t * 40 % 360).toFixed(1)}deg)`);
    verTag(tg, t, tAr - 0.1);
  };
});

// 3. La creatina es el nitro: un empujón de unos segundos para tus esfuerzos más fuertes.
M.escena('nitro', M.ini('nitro'), { tr: 'zoom' }, (el, M2) => {
  const t0 = M.ini('nitro'), tN = P('nitro', 'nitro'), tE = P('nitro', 'empujón'), tS = P('nitro', 'segundos'), tF = P('nitro', 'fuertes');
  const eq = nodo(el, `<div class="cen" style="top:230px;display:flex;align-items:center;justify-content:center;gap:28px">${icono('nitro', { tam: 120, color: '#D4FF3F' })}
      <div class="bc" style="font-size:96px;color:#D4FF3F;line-height:.9">CREATINA<div style="font-size:60px;color:rgba(255,255,255,.6)">= EL <span style="color:#fff">NITRO</span></div></div></div>`);
  const pista = nodo(el, '<div class="abs" style="left:0;top:930px;width:1080px;height:8px;background:repeating-linear-gradient(90deg,rgba(212,255,63,.7) 0 80px,transparent 80px 160px)"></div>');
  const ca = carro(el, { x: 470, y: 800, ancho: 800, css: 'overflow:visible' });
  const se = nodo(el, `<div class="chip" style="left:540px;top:1080px">${icono('reloj', { tam: 70 })}<div class="t"><span class="num" style="font-size:64px;color:#D4FF3F">0.0 s</span><small>un empujón de unos segundos</small></div></div>`);
  const tg = nodo(el, '<div class="tag" style="left:540px;top:1210px;font-size:46px">TUS ESFUERZOS MÁS FUERTES</div>');
  M.sfx(tN - 0.1, 'nitro', -6, { d: 1.6 }); M.golpe(tN, 10); M.sfx(tS, 'bip', -12); M.sfx(tF, 'impacto', -10);
  return (t) => {
    const e = entra(t, t0, { desde: 0.7 }); ver(eq, e.o, `scale(${e.s.toFixed(3)})`);
    ca.armar(1); const k = r(t, tN - 0.15, tN + 0.2) * (1 - 0.6 * r(t, tS + 0.8, tF + 0.3)); ca.nitro(t, k); ca.ruedas(t, 0.4 + 2.5 * k);
    const vib = k * 4 * Math.sin(t * 61);
    ca.el.style.transform = `translate(${lerp(0, -40, k).toFixed(1)}px, ${vib.toFixed(1)}px)`;
    pista.style.backgroundPosition = `${((t * (300 + 1800 * k)) % 160).toFixed(0)}px 0`;
    const c = entra(t, tE - 0.1, { desde: 0.6 }); ver(se, c.o, `translate(-50%,-50%) scale(${c.s.toFixed(3)})`);
    se.querySelector('.num').textContent = `${Math.min(10, 10 * r(t, tE, tS + 0.5)).toFixed(1)} s`;
    verTag(tg, t, P('nitro', 'esfuerzos') - 0.1);
  };
});

// 4. ¿Cuál primero? Peso × 1.6 → 70 kg × 1.6 = 112 g de proteína al día.
M.escena('calcula', M.ini('calcula'), { tr: 'latigo' }, (el) => {
  const tMu = P('calcula', 'multiplica'), t16 = P('calcula', '1.6'), t70 = P('calcula', '70'), t112 = P('calcula', '112'), tDi = P('calcula', 'día');
  const tit = M.titular(el, 'calcula', ['¿CUÁL *PRIMERO?*'], { top: 190, tam: 130 });
  const cal = nodo(el, `<div class="panel" style="left:150px;top:400px;width:780px;height:700px">
      <div class="abs" style="left:40px;right:40px;top:40px;height:250px;border-radius:20px;background:linear-gradient(180deg,#0E1408,#070A04);border:2px solid rgba(212,255,63,.35);box-shadow:inset 0 0 40px rgba(212,255,63,.12)">
        <div class="abs bc ec" style="right:36px;top:30px;font-size:58px;color:rgba(212,255,63,.65);white-space:nowrap"></div>
        <div class="abs num res" style="right:36px;top:105px;font-size:130px;color:#D4FF3F;text-shadow:0 0 30px rgba(212,255,63,.6)"></div></div>
      <div class="abs" style="left:40px;right:40px;top:320px;display:grid;grid-template-columns:repeat(4,1fr);gap:18px">${['7', '8', '9', '×', '4', '5', '6', '−', '1', '2', '3', '='].map((c) => `<div class="bc tecla" style="height:96px;border-radius:16px;background:${c === '=' ? '#D4FF3F' : 'rgba(255,255,255,.07)'};color:${c === '=' ? '#0B0B0B' : '#fff'};font-size:54px;display:flex;align-items:center;justify-content:center">${c}</div>`).join('')}</div></div>`);
  const ec = cal.querySelector('.ec'), res = cal.querySelector('.res'), igual = [...cal.querySelectorAll('.tecla')][11];
  const tg = nodo(el, '<div class="tag" style="left:540px;top:1140px;font-size:50px">DE PROTEÍNA AL DÍA</div>');
  const fu = fuente(el, 'Morton y cols., 2018 · <b>British Journal of Sports Medicine</b>', { y: 1236, t0: t16 });
  M.sfx(t16, 'clic', -8); M.sfx(t70, 'clic', -8); M.sfx(t112 - 0.15, 'clic', -6); M.sfx(t112, 'moneda', -10); M.sfx(tDi, 'ding', -10);
  return (t) => {
    tit(t); fu(t);
    const c = entra(t, tMu - 0.2, { desde: 0.8 }); ver(cal, c.o, `scale(${c.s.toFixed(3)})`);
    ec.textContent = t < t70 - 0.1 ? (t < t16 - 0.05 ? 'TU PESO ×' : 'TU PESO × 1.6') : (t < t112 - 0.15 ? '70 kg × 1.6' : '70 kg × 1.6 =');
    const k = eo(r(t, t112 - 0.15, t112 + 0.6)); res.textContent = t < t112 - 0.15 ? (t < t16 ? '' : 'g/kg') : `${Math.round(112 * k)} g`;
    res.style.fontSize = t < t112 - 0.15 ? '80px' : '130px';
    igual.style.transform = `scale(${(1 - 0.12 * Math.exp(-Math.max(0, t - t112 + 0.15) * 10) * (t > t112 - 0.15)).toFixed(3)})`;
    verTag(tg, t, P('calcula', 'proteína') - 0.1);
  };
});

// 5. ¿No llegas con tu comida? Primero la proteína: sin carro, el nitro no tiene nada que empujar.
M.escena('no_llegas', M.ini('no_llegas'), { tr: 'glitch', tema: 'rojo' }, (el) => {
  const tCo = P('no_llegas', 'comida'), tPr = P('no_llegas', 'primero'), tSin = P('no_llegas', 'sin'), tNi = P('no_llegas', 'nitro'), tEm = P('no_llegas', 'empujar');
  const tit = M.titular(el, 'no_llegas', [{ txt: '¿NO !LLEGAS!', tam: 120 }, { txt: 'CON TU COMIDA?', tam: 96 }], { top: 190, sale: tPr - 0.2 });
  const pl = nodo(el, `<div class="abs" style="left:370px;top:520px;width:340px;text-align:center">${icono('plato', { tam: 300, color: '#C9CFD7' })}</div>`);
  const pr = nodo(el, '<div class="cen bc" style="top:220px;font-size:120px;color:#fff;line-height:.92">PRIMERO LA<div class="lima" style="font-size:150px">PROTEÍNA</div></div>');
  const ca = carro(el, { x: 540, y: 820, ancho: 900, css: 'overflow:visible' });
  const tg = nodo(el, '<div class="tag rojo" style="left:540px;top:1080px;font-size:48px">SIN CARRO, EL NITRO NO EMPUJA NADA</div>');
  M.sfx(tCo, 'error', -12); M.sfx(tSin, 'caida', -8); M.sfx(tNi, 'nitro', -12, { d: 0.6 });
  return (t) => {
    tit(t);
    ver(pl, r(t, tCo - 0.3, tCo) * (1 - r(t, tPr - 0.3, tPr)), `translateY(${(8 * Math.sin(t * 3)).toFixed(1)}px)`);
    const a = entra(t, tPr - 0.05, { desde: 0.8 }); ver(pr, a.o, `scale(${a.s.toFixed(3)})`);
    ver(ca.el, r(t, tSin - 0.3, tSin), null); ca.armar(1); ca.faltan(r(t, tSin, tSin + 0.4));
    ca.nitro(t, r(t, tNi - 0.1, tNi + 0.1) * (0.35 + 0.35 * Math.max(0, Math.sin(t * 9)))); ca.ruedas(0);
    verTag(tg, t, tEm - 0.4);
  };
});

// 6. ¿Ya llegas? Entonces la creatina es de los extras más baratos: 5 g al día.
M.escena('si_llegas', M.ini('si_llegas'), { tr: 'latigo' }, (el) => {
  const t0 = M.ini('si_llegas'), tEn = P('si_llegas', 'entonces'), tEx = P('si_llegas', 'extras'), tBa = P('si_llegas', 'baratos'), t5 = P('si_llegas', '5');
  const tit = M.titular(el, 'si_llegas', [{ txt: '¿YA *LLEGAS?*', tam: 140 }], { top: 190 });
  const ok = nodo(el, `<div class="abs" style="left:440px;top:380px">${icono('check', { tam: 200, color: '#D4FF3F' })}</div>`);
  const ca = carro(el, { x: 480, y: 760, ancho: 820, css: 'overflow:visible' });
  const ex = chipAnim(el, M, { t: 'DE LOS EXTRAS MÁS BARATOS', sub: 'y de los más estudiados', icon: 'precio', x: 540, y: 1000 }, tEx);
  const c5 = chipAnim(el, M, { n: '5 g', t: 'AL DÍA', sub: 'una cucharada', icon: 'cuchara', x: 540, y: 1160 }, t5);
  M.sfx(t0 + 0.4, 'check', -8); M.sfx(tEn, 'nitro', -8, { d: 1.2 });
  return (t) => {
    tit(t); ex(t); c5(t);
    const o = entra(t, t0 + 0.35, { desde: 1.8 }); ver(ok, o.o * (1 - r(t, tEn - 0.2, tEn + 0.1)), `scale(${o.s.toFixed(3)})`);
    ver(ca.el, r(t, tEn - 0.3, tEn), null); ca.armar(1);
    const k = r(t, tEn, tEn + 0.3); ca.nitro(t, k); ca.ruedas(t, 2.5 * k);
    ca.el.style.transform = `translate(${(-20 + 3 * Math.sin(t * 50) * k).toFixed(1)}px, ${(2 * Math.sin(t * 61) * k).toFixed(1)}px)`;
  };
});

// 7. Y sí: se pueden tomar juntas.
M.escena('juntas', M.ini('juntas'), { tr: 'barra' }, (el) => {
  const tS = P('juntas', 'sí'), tJ = P('juntas', 'juntas');
  const tit = M.titular(el, 'juntas', [{ txt: 'Y *SÍ:*', tam: 150 }, { txt: 'SE PUEDEN TOMAR', tam: 90 }, { txt: '*JUNTAS*', tam: 170 }], { top: 200 });
  const A = nodo(el, `<div class="abs" style="left:150px;top:780px;width:300px;text-align:center">${icono('vaso', { tam: 240, color: '#E6ECF2' })}<div class="bc" style="font-size:52px;color:#fff">PROTEÍNA</div></div>`);
  const B = nodo(el, `<div class="abs" style="left:630px;top:780px;width:300px;text-align:center">${icono('nitro', { tam: 240, color: '#D4FF3F' })}<div class="bc" style="font-size:52px;color:#D4FF3F">CREATINA</div></div>`);
  const mas = nodo(el, '<div class="abs num" style="left:440px;top:800px;width:200px;text-align:center;font-size:200px;color:#fff;text-shadow:0 0 40px #D4FF3F">+</div>');
  M.sfx(tJ, 'impacto', -8); M.golpe(tJ, 10);
  return (t) => {
    tit(t);
    const j = eo(r(t, tJ - 0.2, tJ + 0.15));
    ver(A, r(t, tS - 0.2, tS + 0.1), `translateX(${lerp(-60, 40, j).toFixed(1)}px)`);
    ver(B, r(t, tS - 0.2, tS + 0.1), `translateX(${lerp(60, -40, j).toFixed(1)}px)`);
    const m = entra(t, tJ - 0.05, { desde: 2.2 }); ver(mas, m.o, `scale(${m.s.toFixed(3)}) rotate(${(lerp(-90, 0, eo(r(t, tJ - 0.05, tJ + 0.4)))).toFixed(1)}deg)`);
  };
});

// 8. Producto y cierre.
final(M, {
  chips: [
    { w: 'nitro', n: '5 g', t: 'POR PORCIÓN', sub: 'una cucharada', icon: 'cuchara' },
    { w: 'creatina', n: '60', t: 'PORCIONES', sub: 'frasco de 300 g' },
    { w: 'cm', n: '1', t: 'INGREDIENTE', sub: 'nada más' },
    { w: 'nutrition', n: '99.5%', t: 'PUREZA', sub: 'HPLC, por lote' },
  ],
  cta: { icono: 'comentar', texto: 'COMENTA', sub: '¿PROTEÍNA, CREATINA O LAS DOS?' },
});

M.arrancar();
