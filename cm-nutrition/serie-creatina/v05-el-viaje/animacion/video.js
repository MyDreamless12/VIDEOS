// V05 «Esto hacen 5 gramos de creatina desde que te los tomas» (referencia 05: el viaje de la creatina por el cuerpo).
import { Motor, nodo, ver, entra, r, cl, lerp, eo, eio, back, azar } from '../../comun/motor.js';
import { cuerpo, enjambre, corteFibra, atleta, bateria, musculo } from '../../comun/ilustra.js';
import { cuchara, lineaTiempo, barras } from '../../comun/graficas.js';
import { fuente, chipAnim, final, hud } from '../../comun/bloques.js';
import { icono } from '../../comun/iconos.js';

const M = new Motor();
const P = (e, w, n) => M.P(e, w, n), P1 = (e, w, n) => M.P1(e, w, n);
const verTag = (e, t, t0, op = {}) => { const a = entra(t, t0, { desde: 0.7, ...op }); ver(e, a.o, `translateX(-50%) scale(${a.s.toFixed(3)})`); };
const PASOS = ['ESTÓMAGO', 'INTESTINO', 'SANGRE', 'MÚSCULO'];

// 1. Gancho: una cucharada de 5 g que suelta su polvo; empieza el viaje.
M.escena('gancho', 0, { subs: false, luz: 1.2 }, (el) => {
  const h = hud(el, { x: 540, y: 1080, r: 400 });
  const cu = cuchara(el, { x: 560, y: 1080, ancho: 620 });
  const tit = M.titular(el, 'gancho', [{ txt: 'ESTO HACEN', tam: 130 }, { txt: '*5* *GRAMOS*', tam: 230 }, { txt: 'DE CREATINA', tam: 130 }, { txt: 'DESDE QUE TE LOS TOMAS', tam: 80 }], { top: 190 });
  const t5 = P('gancho', '5'), tC = P('gancho', 'creatina');
  const cv = nodo(el, '<canvas class="abs" width="1080" height="1920" style="left:0;top:0"></canvas>').getContext('2d');
  const q = azar(5), PO = Array.from({ length: 140 }, () => ({ a: -Math.PI / 2 + (q() - 0.5) * 2.4, v: 200 + q() * 700, s: 1.5 + q() * 3.5, l: q() < 0.3 }));
  M.chispas(tC, 520, 1000, { n: 30, color: '255,255,255' }); M.sfx(tC, 'whoosh', -10); M.golpe(t5, 10);
  return (t) => {
    h(t, eo(r(t, 0, 0.6)));
    ver(cu.el, 1, `rotate(${(-6 * Math.sin(t * 2)).toFixed(2)}deg) translateY(${(10 * Math.sin(t * 3)).toFixed(1)}px)`);
    tit(t);
    cv.clearRect(0, 0, 1080, 1920);
    const u = t - tC;
    if (u > 0) for (const p of PO) {
      const x = 520 + Math.cos(p.a) * p.v * u, y = 1010 + Math.sin(p.a) * p.v * u + 420 * u * u, a = cl(1 - u / 1.4);
      cv.fillStyle = p.l ? `rgba(212,255,63,${a})` : `rgba(255,255,255,${a * 0.85})`; cv.beginPath(); cv.arc(x, y, p.s, 0, 6.283); cv.fill();
    }
  };
});

// 2. Cruzan el estómago casi sin cambiar, se absorben en el intestino y llegan a la sangre.
M.escena('estomago', M.ini('estomago'), { tr: 'latigo' }, (el) => {
  const tE = P('estomago', 'estómago'), tI = P('estomago', 'intestino'), tS = P('estomago', 'sangre');
  const lt = lineaTiempo(el, { x: 540, y: 196, ancho: 960, nodos: PASOS });
  const cu = cuerpo(el, { x: 540, y: 790, alto: 960 });
  const boca = enjambre(cu.capaParticulas, cu.ruta('boca'), { n: 20, r0: 6, semilla: 2, color: '#F4F6F8' });
  const inte = enjambre(cu.capaParticulas, cu.ruta('intestino'), { n: 20, r0: 6, semilla: 3 });
  const san = enjambre(cu.capaParticulas, cu.ruta('sangre'), { n: 20, r0: 6, semilla: 4, color: '#FF6B5E' });
  const tg = nodo(el, '<div class="tag oscuro" style="left:540px;top:1140px;font-size:44px">CASI SIN CAMBIAR</div>');
  M.sfx(tE, 'burbujas', -14, { d: 1.0 }); M.sfx(tI, 'pop', -10); M.sfx(tS, 'latido', -8);
  return (t) => {
    lt.upd(t < tI ? lerp(-0.4, 0, eo(r(t, M.ini('estomago'), tE))) : t < tS ? lerp(0, 1, eo(r(t, tI - 0.2, tI + 0.3))) : lerp(1, 2, eo(r(t, tS - 0.2, tS + 0.3))));
    cu.organo('estomago', r(t, tE - 0.2, tE + 0.2) * (1 - 0.6 * r(t, tI - 0.2, tI + 0.2)));
    cu.organo('intestino', r(t, tI - 0.2, tI + 0.2) * (1 - 0.6 * r(t, tS - 0.2, tS + 0.2)));
    cu.venas(r(t, tS - 0.2, tS + 0.3));
    boca(r(t, M.ini('estomago'), tE + 0.6), 1);
    inte(r(t, tI - 0.3, tS), 1);
    san(((t - tS) * 0.7) % 1, t > tS - 0.1 ? 1 : 0);
    cu.haz((t * 0.3) % 1);
    verTag(tg, t, P('estomago', 'casi'), { sale: tI - 0.2 });
  };
});

// 3. Viajan por todo el cuerpo hasta los músculos (ahí vive el 95 %), donde se guardan como fosfocreatina.
M.escena('musculo', M.ini('musculo'), { tr: 'latigo' }, (el) => {
  const t0 = M.ini('musculo'), t95 = P('musculo', '95'), tMu = P('musculo', 'músculos'), tA = P('musculo', 'ahí'), tF = P('musculo', 'fosfocreatina');
  const lt = lineaTiempo(el, { x: 540, y: 196, ancho: 960, nodos: PASOS });
  const A = nodo(el, '<div class="abs" style="left:0;top:0;width:1080px;height:1920px;transform-origin:700px 640px"></div>');
  const cu = cuerpo(A, { x: 380, y: 790, alto: 960 });
  const bz = enjambre(cu.capaParticulas, cu.ruta('brazo'), { n: 18, r0: 6, semilla: 5 }), pi = enjambre(cu.capaParticulas, cu.ruta('pierna'), { n: 18, r0: 6, semilla: 6 });
  const num = nodo(A, '<div class="abs num" style="left:600px;width:440px;top:560px;text-align:center;font-size:210px;color:#D4FF3F;text-shadow:0 0 40px rgba(212,255,63,.5)"></div>');
  const sub = nodo(A, '<div class="abs bc" style="left:600px;width:440px;top:760px;text-align:center;font-size:50px;line-height:1;color:#fff">DE TU CREATINA VIVE EN TUS <span class="lima">MÚSCULOS</span></div>');
  const fi = corteFibra(el, { x: 540, y: 720, ancho: 640 });
  const tg = nodo(el, '<div class="tag" style="left:540px;top:1110px;font-size:52px">SE GUARDA COMO FOSFOCREATINA</div>');
  M.sfx(t95, 'rodar', -14, { d: 0.6 }); M.sfx(t95 + 0.6, 'ding', -12); M.sfx(tA - 0.1, 'zoom', -8);
  return (t) => {
    lt.upd(lerp(2, 3, eio(r(t, t0, tMu))));
    const z = eio(r(t, tA - 0.3, tA + 0.3));
    ver(A, 1 - z, `scale(${lerp(1, 2.2, z).toFixed(3)})`);
    cu.venas(0.6); cu.musculos(eo(r(t, t0 + 0.5, tMu + 0.3)) * (0.8 + 0.2 * Math.sin(t * 6)));
    bz(((t - t0) * 0.7) % 1, 1); pi(((t - t0) * 0.7 + 0.5) % 1, 1);
    num.textContent = `${Math.round(95 * eo(r(t, t95 - 0.1, t95 + 0.5)))}%`; ver(num, r(t, t95 - 0.2, t95), null); ver(sub, r(t, tMu - 0.4, tMu), null);
    const kf = r(t, tA, tA + 0.5);
    ver(fi.el, kf, `scale(${lerp(0.6, 1, eo(kf)).toFixed(3)}) rotate(${(t * 6).toFixed(1)}deg)`); fi.energia(eo(r(t, tF - 0.3, tF + 0.8)));
    verTag(tg, t, tF);
  };
});

// 4. Al levantar, el ATP se vacía en segundos; la fosfocreatina lo recarga y te ayuda a sacar 1–2 repeticiones más.
M.escena('atp', M.ini('atp'), { tr: 'zoom' }, (el) => {
  const tL = P('atp', 'levantas'), tG = P('atp', 'gasta'), tV = P('atp', 'vacía'), tSe = P1('atp', 'segundos'), tF = P('atp', 'fosfocreatina'), tI = P1('atp', 'instante'), tU = P('atp', 'una'), tD = P('atp', 'dos'), tM = P('atp', 'más');
  const at = atleta(el, { x: 340, y: 800, alto: 940 });
  const ba = bateria(el, { x: 830, y: 560, alto: 380 });
  const eB = nodo(el, '<div class="abs bc" style="left:680px;width:300px;top:770px;text-align:center;font-size:50px;color:#fff">ATP</div>');
  const rep = nodo(el, `<div class="panel" style="left:650px;top:860px;width:360px;height:300px">
      <div class="hud" style="left:34px;top:26px">REPETICIONES</div>
      <div class="abs num n" style="left:0;right:0;top:80px;text-align:center;font-size:190px">8</div></div>`);
  const rn = rep.querySelector('.n');
  const extra = nodo(el, '<div class="abs num" style="left:880px;top:1172px;font-size:96px;color:#D4FF3F;text-shadow:0 0 30px #D4FF3F;transform-origin:0 50%"></div>');
  const tg = nodo(el, `<div class="tag" style="left:540px;top:300px;font-size:50px">${icono('rayo', { tam: 54, color: '#0B0B0B', grosor: 8, brillo: false })} RECARGA AL INSTANTE</div>`);
  // repeticiones: 1 cada ~1.3 s mientras habla; las extra caen en «una» y «dos»
  const reps = [tL, tL + 1.3, tL + 2.6, tL + 3.9, tL + 5.2, tF + 0.2, tF + 1.6, tU - 0.5, tD - 0.3];
  reps.forEach((x, i) => M.sfx(x + 0.45, i >= 7 ? 'golpe' : 'pesa', i >= 7 ? -8 : -16));
  M.sfx(tV, 'error', -14); M.sfx(tF, 'electrico', -12, { d: 0.6 }); M.sfx(tF + 0.1, 'subida', -10, { d: 0.5 });
  return (t) => {
    const i = reps.findLastIndex((x) => t >= x), u = i < 0 ? 0 : r(t, reps[i], reps[i] + 0.9);
    at.pose(Math.sin(Math.PI * u));
    const kA = t < tF ? lerp(1, 0.08, eo(r(t, tG, tSe))) : lerp(0.08, 0.95, eo(r(t, tF, tI)));
    ba.nivel(kA, kA < 0.3 ? 'rojo' : 'lima', t);
    ver(ba.el, 1, `scale(${(1 + 0.08 * Math.exp(-Math.max(0, t - tI) * 5) * (t > tI)).toFixed(3)})`); ver(eB, 1, null);
    const n = 8 + reps.filter((x) => t >= x + 0.45).length - 7;
    rn.textContent = String(Math.max(8, n)); rn.style.color = n > 8 ? '#D4FF3F' : '#fff';
    ver(rep, r(t, tL, tL + 0.3), null);
    extra.textContent = t >= tD ? '+2' : '+1'; const a = entra(t, tU - 0.1, { desde: 1.6 }); ver(extra, a.o, `scale(${a.s.toFixed(3)})`);
    verTag(tg, t, tF + 0.1, { sale: tU - 0.4 });
  };
});

// 5. Además jala agua hacia dentro del músculo: se ve más lleno.
M.escena('agua', M.ini('agua'), { tr: 'latigo', tema: 'azul' }, (el) => {
  const tJ = P('agua', 'jala'), tLl = P('agua', 'lleno');
  const mu = musculo(el, { x: 540, y: 720, ancho: 900 });
  const tg = nodo(el, `<div class="tag" style="left:540px;top:1000px;font-size:54px">${icono('gota', { tam: 58, color: '#0B0B0B', grosor: 8, brillo: false })} AGUA DENTRO DEL MÚSCULO</div>`);
  const ll = nodo(el, '<div class="cen bc" style="top:320px;font-size:110px;color:#fff">SE VE MÁS <span class="lima">LLENO</span></div>');
  M.sfx(tJ, 'agua', -10, { d: 1.6 });
  return (t) => {
    mu.llenar(0.55, t); mu.agua(eo(r(t, tJ, tLl)), t);
    ver(mu.el, 1, `scale(${lerp(1, 1.08, eo(r(t, tJ, tLl + 0.3))).toFixed(3)})`);
    verTag(tg, t, P('agua', 'agua'));
    const a = entra(t, tLl - 0.1, { desde: 1.3 }); ver(ll, a.o, `scale(${a.s.toFixed(3)})`);
  };
});

// 6. Reservas hasta +40 %; en 22 estudios con pesas la fuerza subió 20 % con creatina contra 12 % sin ella.
M.escena('datos', M.ini('datos'), { tr: 'barra' }, (el) => {
  const t40 = P('datos', '40'), t22 = P('datos', '22'), tF = P('datos', 'fuerza'), t20 = P('datos', '20'), t12 = P('datos', '12'), tE = P('datos', 'ella');
  const A = nodo(el, '<div class="abs" style="left:0;top:0;width:1080px;height:1920px"></div>');
  const ba = bateria(A, { x: 330, y: 700, alto: 480 });
  const n40 = nodo(A, '<div class="abs num" style="left:520px;width:480px;top:560px;text-align:center;font-size:200px;color:#D4FF3F;text-shadow:0 0 40px rgba(212,255,63,.5)"></div>');
  const s40 = nodo(A, '<div class="abs bc" style="left:520px;width:480px;top:750px;text-align:center;font-size:52px;color:#fff">MÁS RESERVAS</div>');
  const g = barras(el, { x: 540, y: 720, ancho: 860, alto: 760, max: 23, titulo: 'FUERZA · 22 ESTUDIOS CON PESAS',
    datos: [{ v: 12, etq: 'SIN', sub: 'creatina', color: 'plata' }, { v: 20, etq: 'CON', sub: 'creatina', color: 'lima' }] });
  const fu = fuente(el, 'Rawson y Volek, 2003 · <b>Journal of Strength and Conditioning Research</b>', { y: 1236, t0: t22 });
  M.sfx(t40 - 0.4, 'subida', -10, { d: 0.5 }); M.sfx(t40 + 0.1, 'golpe', -8); M.sfx(t20 - 0.2, 'trazo', -10, { d: 0.8 }); M.sfx(t12 - 0.2, 'trazo', -14, { d: 0.6 }); M.sfx(tE, 'ding', -12);
  return (t) => {
    fu(t);
    const sal = r(t, t22 - 0.4, t22);
    ver(A, 1 - sal, `translateY(${lerp(0, -120, eo(sal)).toFixed(1)}px)`);
    ba.nivel(lerp(0.6, 1, eo(r(t, M.ini('datos') + 0.3, t40 + 0.4))), 'lima', t);
    n40.textContent = `+${Math.round(40 * eo(r(t, M.ini('datos') + 0.3, t40 + 0.4)))}%`; ver(n40, 1, null); ver(s40, r(t, t40, t40 + 0.3), null);
    const kg = r(t, t22 - 0.2, t22 + 0.3);
    ver(g.el, kg, `translateY(${lerp(60, 0, eo(kg)).toFixed(1)}px)`);
    g.upd([r(t, t12 - 0.2, t12 + 0.6), r(t, t20 - 0.2, t20 + 0.8)]);
  };
});

// 7. Producto y cierre.
final(M, {
  chips: [
    { w: '5', n: '5 g', t: 'DIARIOS', sub: 'sin fase de carga' },
    { w: 'nutrition', n: '99.5%', t: 'PUREZA', sub: 'HPLC, por lote' },
    { w: 'entrenar', n: '', t: '+ ENTRENAR', sub: 'duro y constante', icon: 'pesa' },
    { w: 'duro', n: '', t: 'MONOHIDRATADA', sub: 'la forma más estudiada', icon: 'matraz' },
  ],
  cta: { icono: 'guardar', texto: 'GUÁRDALO', sub: 'Y COMPÁRTELO CON TU COMPA' },
});

M.arrancar();
