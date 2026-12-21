// V09 «4 errores que hacen que desperdicies tu creatina» (referencia 09: lista de errores numerados).
import { Motor, nodo, ver, entra, r, cl, lerp, eo, eio, back, azar } from '../../comun/motor.js';
import { calendario, cuchara, vaso } from '../../comun/graficas.js';
import { numero, fuente, sello, chipAnim, final } from '../../comun/bloques.js';
import { icono } from '../../comun/iconos.js';

const M = new Motor();
const P = (e, w, n) => M.P(e, w, n), P1 = (e, w, n) => M.P1(e, w, n);
const verTag = (e, t, t0, op = {}) => { const a = entra(t, t0, { desde: 0.7, ...op }); ver(e, a.o, `translateX(-50%) scale(${a.s.toFixed(3)})`); };
// barra horizontal con etiqueta (reservas, semanas…)
function barra(el, { y, titulo, marcas = [] }) {
  const B = nodo(el, `<div class="abs" style="left:110px;top:${y}px;width:860px">
      <div class="hud" style="position:relative;margin-bottom:14px">${titulo}</div>
      <div style="position:relative;height:54px;border-radius:27px;background:rgba(255,255,255,.07);border:2px solid rgba(255,255,255,.16);overflow:hidden"><div class="b" style="height:100%;width:0;border-radius:27px"></div></div>
      <div style="position:relative;height:40px">${marcas.map(([u, t]) => `<div class="bc" style="position:absolute;left:${u * 100}%;top:10px;transform:translateX(-50%);white-space:nowrap;font-size:30px;color:rgba(255,255,255,.6)">${t}</div>`).join('')}</div></div>`);
  const b = B.querySelector('.b');
  return { el: B, set(k, col) { b.style.width = `${(cl(k) * 100).toFixed(1)}%`; b.style.background = col === 'rojo' ? 'linear-gradient(90deg,#B3261E,#FF3B30)' : col === 'ambar' ? 'linear-gradient(90deg,#B37400,#FFB020)' : 'linear-gradient(90deg,#8DB800,#D4FF3F)'; b.style.boxShadow = `0 0 24px ${col === 'rojo' ? 'rgba(255,59,48,.6)' : col === 'ambar' ? 'rgba(255,176,32,.6)' : 'rgba(212,255,63,.6)'}`; } };
}

// 1. Gancho: la cucharada se tira; 4 errores.
M.escena('gancho', 0, { subs: false, luz: 1.15, tema: 'rojo' }, (el) => {
  const tD = P('gancho', 'desperdicies');
  const cu = cuchara(el, { x: 520, y: 1110, ancho: 560 });
  const tit = M.titular(el, 'gancho', [{ txt: '*4* !ERRORES!', tam: 220 }, { txt: 'QUE HACEN QUE', tam: 100 }, { txt: '!DESPERDICIES!', tam: 150 }, { txt: 'TU *CREATINA*', tam: 130 }], { top: 180 });
  const cv = nodo(el, '<canvas class="abs" width="1080" height="1920" style="left:0;top:0"></canvas>').getContext('2d');
  const q = azar(9), PO = Array.from({ length: 160 }, () => ({ x: (q() - 0.5) * 120, v: 80 + q() * 220, d: q() * 1.2, s: 1.5 + q() * 3 }));
  M.sfx(tD - 0.1, 'caida', -12, { d: 0.8 }); M.golpe(0.05, 14);
  return (t) => {
    tit(t);
    const inc = eo(r(t, tD - 0.3, tD + 0.4));
    ver(cu.el, 1, `rotate(${lerp(-4, 38, inc).toFixed(1)}deg)`);
    cv.clearRect(0, 0, 1080, 1920);
    for (const p of PO) {
      const u = t - tD - p.d * 0.6; if (u <= 0 || inc < 0.5) continue;
      const x = 640 + p.x + p.v * 0.3 * u, y = 1110 + 0.5 * 1500 * u * u, a = cl(1 - u / 1.4);
      cv.fillStyle = `rgba(255,255,255,${(a * 0.85).toFixed(2)})`; cv.beginPath(); cv.arc(x, y, p.s, 0, 6.283); cv.fill();
    }
  };
});

// 2. Error 1: tomarla a ratos. Si te saltas días las reservas nunca se llenan: tómala diario, entrenes o no.
M.escena('e1', M.ini('e1'), { tr: 'latigo', tema: 'rojo' }, (el) => {
  const num = numero(el, M, { n: '1', titulo: 'TOMARLA A RATOS', t0: P('e1', 'error'), color: 'rojo' });
  const tS = P('e1', 'saltas'), tR = P('e1', 'reservas'), tLl = P('e1', 'llenan'), tT = P('e1', 'tómala'), tE = P('e1', 'entrenes');
  const ca = calendario(el, { x: 540, y: 600, ancho: 860, dias: 14, titulo: 'TUS DÍAS' });
  const FALTA = [2, 3, 6, 8, 9, 12];
  const ba = barra(el, { y: 830, titulo: 'RESERVAS EN TUS MÚSCULOS', marcas: [[0.02, 'VACÍO'], [0.96, 'LLENO']] });
  const nunca = nodo(el, '<div class="tag rojo" style="left:540px;top:1000px;font-size:46px">NUNCA SE LLENAN</div>');
  const ok = chipAnim(el, M, { t: 'TÓMALA DIARIO', sub: 'entrenes o no', icon: 'check', x: 540, y: 1060 }, tT);
  for (let i = 0; i < 14; i++) M.sfx(lerp(tS - 0.3, tR, i / 13), FALTA.includes(i) ? 'error' : 'tic', FALTA.includes(i) ? -22 : -16);
  for (let i = 0; i < 14; i++) M.sfx(lerp(tT, tE, i / 13), 'tic', -16);
  return (t) => {
    num(t);
    ver(ca.el, r(t, M.ini('e1') + 0.3, M.ini('e1') + 0.6), null);
    ca.upd((i) => {
      if (t >= tT) return t >= lerp(tT, tE, i / 13) ? 'hecho' : FALTA.includes(i) ? 'falta' : 'hecho';
      return t >= lerp(tS - 0.3, tR, i / 13) ? (FALTA.includes(i) ? 'falta' : 'hecho') : '';
    });
    ver(ba.el, r(t, tR - 0.3, tR), null);
    ba.set(t < tT ? 0.55 * eo(r(t, tR, tLl)) + 0.02 * Math.sin(t * 5) : lerp(0.55, 1, eo(r(t, tT, tE + 0.6))), t < tT ? 'ambar' : 'lima');
    verTag(nunca, t, tLl - 0.1, { sale: tT - 0.2 }); ok(t);
  };
});

// 3. Error 2: esperar magia en una semana. No es cafeína: tarda 3–4 semanas y muchos la dejan antes.
M.escena('e2', M.ini('e2'), { tr: 'latigo', tema: 'rojo' }, (el) => {
  const num = numero(el, M, { n: '2', titulo: 'ESPERAR MAGIA EN 1 SEMANA', t0: P('e2', 'error'), color: 'rojo' });
  const tM = P('e2', 'magia'), tC = P('e2', 'cafeína'), tTa = P('e2', 'tarda'), tS = P1('e2', 'semanas'), tMu = P1('e2', 'músculos'), tD = P('e2', 'dejan'), tA = P1('e2', 'antes');
  const va = nodo(el, `<div class="abs" style="left:150px;top:400px;width:320px;text-align:center">${icono('varita', { tam: 240, color: '#C9CFD7' })}<div class="bc" style="font-size:46px;color:#fff">MAGIA</div></div>`);
  const ca = nodo(el, `<div class="abs" style="left:610px;top:400px;width:320px;text-align:center">${icono('cafe', { tam: 240, color: '#FFB020' })}<div class="bc" style="font-size:46px;color:#fff">CAFEÍNA</div></div>`);
  const x1 = nodo(el, `<div class="abs" style="left:230px;top:430px">${icono('cruz', { tam: 160, color: '#FF3B30' })}</div>`);
  const x2 = nodo(el, `<div class="abs" style="left:690px;top:430px">${icono('cruz', { tam: 160, color: '#FF3B30' })}</div>`);
  const ba = barra(el, { y: 820, titulo: 'TIEMPO PARA LLENAR TUS MÚSCULOS', marcas: [[0.25, 'SEM 1'], [0.5, 'SEM 2'], [0.75, 'SEM 3'], [1, 'SEM 4']].map(([u, t]) => [u - 0.06, t]) });
  const aqui = nodo(el, `<div class="abs" style="left:250px;top:960px;transform-origin:0 0"><div class="tag rojo" style="position:relative;font-size:40px">${icono('alerta', { tam: 44, color: '#fff', grosor: 8, brillo: false })} MUCHOS LA DEJAN AQUÍ</div></div>`);
  const tg = nodo(el, '<div class="tag" style="left:540px;top:1080px;font-size:50px">3 A 4 SEMANAS</div>');
  M.sfx(tM + 0.2, 'error', -14); M.sfx(tC + 0.2, 'error', -14); M.sfx(tTa, 'trazo', -12, { d: tMu - tTa }); M.sfx(tD, 'alerta', -14);
  return (t) => {
    num(t);
    const a = entra(t, tM - 0.1, { desde: 0.7 }); ver(va, a.o, `scale(${a.s.toFixed(3)})`);
    const b = entra(t, tC - 0.1, { desde: 0.7 }); ver(ca, b.o, `scale(${b.s.toFixed(3)})`);
    const c1 = entra(t, tM + 0.2, { desde: 2 }); ver(x1, c1.o, `scale(${c1.s.toFixed(3)})`);
    const c2 = entra(t, tC + 0.2, { desde: 2 }); ver(x2, c2.o, `scale(${c2.s.toFixed(3)})`);
    ver(ba.el, r(t, tTa - 0.3, tTa), null); ba.set(eo(r(t, tTa, tMu)), 'lima');
    verTag(tg, t, tS - 0.2);
    const d = entra(t, tD - 0.05, { desde: 1.4 }); ver(aqui, d.o, `scale(${d.s.toFixed(3)})`);
  };
});

// 4. Error 3: a la carrera y mal disuelta. Mézclala bien y tómala con comida: los carbohidratos ayudan a guardar más.
M.escena('e3', M.ini('e3'), { tr: 'latigo', tema: 'rojo' }, (el) => {
  const num = numero(el, M, { n: '3', titulo: 'A LA CARRERA Y MAL DISUELTA', t0: P('e3', 'error'), color: 'rojo' });
  const tC = P('e3', 'carrera'), tMa = P('e3', 'mal'), tMe = P('e3', 'mézclala'), tB = P1('e3', 'bien'), tCo = P('e3', 'comida'), tCa = P('e3', 'carbohidratos'), tG = P1('e3', 'más');
  const va = vaso(el, { x: 330, y: 720, alto: 600 });
  const gr = nodo(el, '<div class="tag rojo" style="left:330px;top:1040px;font-size:42px">GRUMOS</div>');
  const pl = chipAnim(el, M, { t: 'CON UNA COMIDA', sub: 'no a la carrera', icon: 'plato', x: 790, y: 560 }, tCo);
  const ca = chipAnim(el, M, { t: 'CARBOHIDRATOS', sub: 'ayudan a guardar más', icon: 'rayo', x: 790, y: 760 }, tCa);
  const fu = fuente(el, 'Green y cols., 1996 · <b>American Journal of Physiology</b>', { y: 1236, t0: tCa });
  M.sfx(tC, 'agua', -14, { d: 0.6 }); M.sfx(tMa, 'error', -14); M.sfx(tMe, 'agua', -10, { d: tB - tMe + 0.6 });
  return (t) => {
    num(t); pl(t); ca(t); fu(t);
    va.upd(t, { caer: r(t, tC - 0.2, tC + 0.6), grumos: r(t, tMa, tMa + 0.3) * (1 - r(t, tMe, tB + 0.4)), mezcla: r(t, tMe, tB + 0.4) });
    verTag(gr, t, tMa, { sale: tMe });
  };
});

// 5. Error 4: pagar de más por versiones «premium»: ni clorhidrato ni gomitas superan a la monohidratada.
M.escena('e4', M.ini('e4'), { tr: 'latigo', tema: 'rojo' }, (el) => {
  const num = numero(el, M, { n: '4', titulo: 'PAGAR DE MÁS POR «PREMIUM»', t0: P('e4', 'error'), color: 'rojo' });
  const tCl = P('e4', 'clorhidrato'), tG = P('e4', 'gomitas'), tMj = P('e4', 'mejores'), tMo = P('e4', 'monohidratada'), tE = P1('e4', 'estudiada');
  const card = (x, ic, nom, precio, rojo) => nodo(el, `<div class="panel" style="left:${x - 150}px;top:420px;width:300px;height:520px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px">
      ${icono(ic, { tam: 170, color: rojo ? '#FF7A6E' : '#D4FF3F' })}<div class="bc" style="font-size:44px;color:#fff;text-align:center;line-height:1">${nom}</div>
      <div class="num" style="font-size:90px;color:${rojo ? '#FF3B30' : '#D4FF3F'}">${precio}</div></div>`);
  const A = card(200, 'capsula', 'CLORHIDRATO', '$$$', 1), B = card(540, 'gomita', 'GOMITAS', '$$$', 1), C = card(880, 'matraz', 'MONO&shy;HIDRATADA', '$', 0);
  const xA = nodo(el, `<div class="abs" style="left:120px;top:880px">${icono('cruz', { tam: 160, color: '#FF3B30' })}</div>`);
  const xB = nodo(el, `<div class="abs" style="left:460px;top:880px">${icono('cruz', { tam: 160, color: '#FF3B30' })}</div>`);
  const ok = nodo(el, `<div class="abs" style="left:800px;top:880px">${icono('check', { tam: 160, color: '#D4FF3F' })}</div>`);
  const tg = nodo(el, '<div class="tag" style="left:540px;top:1090px;font-size:50px">LA FORMA MÁS ESTUDIADA</div>');
  const fu = fuente(el, 'Jäger y cols., 2011 · <b>Amino Acids</b> · Kreider y cols., 2017 · <b>JISSN</b>', { y: 1200, t0: tMj });
  M.sfx(tMj, 'error', -12); M.sfx(tMo, 'check', -10);
  return (t) => {
    num(t); fu(t);
    [[A, tCl], [B, tG], [C, tMo]].forEach(([c, tt]) => { const a = entra(t, tt - 0.1, { desde: 0.7 }); ver(c, a.o, `scale(${a.s.toFixed(3)})`); });
    C.style.borderColor = t > tMo ? 'rgba(212,255,63,.9)' : ''; C.style.boxShadow = t > tMo ? '0 0 60px rgba(212,255,63,.35)' : '';
    const kx = entra(t, tMj, { desde: 2 }); ver(xA, kx.o, `scale(${kx.s.toFixed(3)})`); ver(xB, kx.o, `scale(${kx.s.toFixed(3)})`);
    const ko = entra(t, tMo + 0.2, { desde: 2 }); ver(ok, ko.o, `scale(${ko.s.toFixed(3)})`);
    verTag(tg, t, tE - 0.4);
  };
});

// 6. Resumen: diario, con paciencia, con comida… y monohidratada.
M.escena('resumen', M.ini('resumen'), { tr: 'barra' }, (el) => {
  const ws = [['diario', 'DIARIO', 'calendario'], ['paciencia', 'CON PACIENCIA', 'reloj'], ['comida', 'CON COMIDA', 'plato'], ['monohidratada', 'MONOHIDRATADA', 'matraz']];
  const L = ws.map(([w, txt, ic], i) => ({ t: P('resumen', w), e: nodo(el, `<div class="panel" style="left:150px;top:${330 + i * 200}px;width:780px;height:160px;display:flex;align-items:center;gap:30px;padding:0 40px">
      <div class="badge" style="position:relative;width:96px;height:96px">${icono('check', { tam: 70, color: '#0B0B0B', grosor: 10, brillo: false })}</div>
      <div class="bc" style="font-size:76px;color:#fff;flex:1">${txt}</div>${icono(ic, { tam: 90 })}</div>`) }));
  L.forEach(({ t }) => M.sfx(t, 'check', -12));
  return (t) => { L.forEach(({ t: tt, e }) => { const a = r(t, tt - 0.15, tt + 0.15); ver(e, a, `translateX(${lerp(-80, 0, eo(a)).toFixed(1)}px)`); }); };
});

// 7. Producto y cierre.
final(M, {
  chips: [
    { w: 'nutrition', n: '', t: 'MONOHIDRATADA', sub: 'la forma más estudiada', icon: 'matraz' },
    { w: 'solo', n: '1', t: 'INGREDIENTE', sub: 'nada más' },
    { w: '99.5', n: '99.5%', t: 'PUREZA', sub: 'HPLC, por lote' },
    { w: 'pureza', n: '60', t: 'PORCIONES', sub: 'de 5 g' },
  ],
  cta: { icono: 'guardar', texto: 'GUÁRDALO', sub: 'PARA NO DESPERDICIAR NI UN GRAMO' },
});

M.arrancar();
