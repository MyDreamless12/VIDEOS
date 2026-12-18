// V14 «Esto pasa en tu cuerpo desde el segundo en que te tomas la creatina» (referencia 14: minuto a minuto).
import { Motor, nodo, ver, entra, r, cl, lerp, eo, eio, back } from '../../comun/motor.js';
import { cuerpo, enjambre, bateria, atleta } from '../../comun/ilustra.js';
import { lineaTiempo, lineas, anillo, tanque, barras, cronometro } from '../../comun/graficas.js';
import { fuente, chipAnim, final } from '../../comun/bloques.js';
import { icono } from '../../comun/iconos.js';

const M = new Motor();
const P = (e, w, n) => M.P(e, w, n), P1 = (e, w, n) => M.P1(e, w, n);
const verTag = (e, t, t0, op = {}) => { const a = entra(t, t0, { desde: 0.7, ...op }); ver(e, a.o, `translateX(-50%) scale(${a.s.toFixed(3)})`); };

// reloj de la historia: línea de tiempo arriba + marcador grande (MINUTO 0, 1 HORA…)
const ETAPAS = ['MIN 0', '1 H', 'MÚSCULO', 'SEMANAS', 'MESES'];
function cabecera(el, i, txt, t0) {
  const lt = lineaTiempo(el, { x: 540, y: 196, ancho: 960, nodos: ETAPAS });
  const mc = nodo(el, `<div class="abs" style="left:0;right:0;top:360px;text-align:center"><div class="num" style="display:inline-block;padding:10px 34px 4px;border-radius:18px;background:rgba(212,255,63,.1);border:3px solid rgba(212,255,63,.6);font-size:92px;color:#D4FF3F;text-shadow:0 0 30px rgba(212,255,63,.5)">${txt}</div></div>`);
  M.sfx(t0 + 0.1, 'bip', -12);
  return (t) => { lt.upd(lerp(i - 0.6, i, eo(r(t, t0, t0 + 0.5)))); const a = entra(t, t0 + 0.05, { desde: 1.4 }); ver(mc, a.o, `scale(${a.s.toFixed(3)})`); };
}

// 1. Gancho: esto pasa en tu cuerpo desde el segundo en que te tomas la creatina.
M.escena('gancho', 0, { subs: false, luz: 1.15 }, (el) => {
  const tCu = P('gancho', 'cuerpo'), tSe = P('gancho', 'segundo'), tTo = P('gancho', 'tomas');
  const tit = M.titular(el, 'gancho', [{ txt: 'ESTO PASA EN', tam: 104 }, { txt: 'TU *CUERPO*', tam: 150 }, { txt: 'DESDE EL *SEGUNDO*', tam: 104 }, { txt: 'EN QUE TE LA TOMAS', tam: 84 }], { top: 150 });
  const cr = cronometro(el, { x: 540, y: 1000, r: 230 });
  M.sfx(tSe, 'tic', -8); M.sfx(tSe + 0.5, 'tic', -10); M.sfx(tTo, 'tic', -8);
  return (t) => {
    tit(t);
    const a = entra(t, tCu - 0.2, { desde: 0.6 }); ver(cr.el, a.o, `scale(${a.s.toFixed(3)})`); ver(cr.texto, a.o, null);
    const s = Math.max(0, t - tSe);
    cr.set((s * 0.25) % 1, `00:00:${String(Math.floor(s * 10) % 60).padStart(2, '0')}`);
  };
});

// 2. Minuto 0: cruza tu estómago casi sin cambiar y pasa a tu sangre.
M.escena('min0', M.ini('min0'), { tr: 'zoom' }, (el) => {
  const t0 = M.ini('min0'), tE = P('min0', 'estómago'), tCa = P('min0', 'casi'), tPa = P('min0', 'pasa'), tS = P('min0', 'sangre');
  const cab = cabecera(el, 0, 'MINUTO 0', t0);
  const cu = cuerpo(el, { x: 540, y: 920, alto: 860 });
  const boca = enjambre(cu.capaParticulas, cu.ruta('boca'), { n: 20, r0: 6, semilla: 2, color: '#F4F6F8' });
  const inte = enjambre(cu.capaParticulas, cu.ruta('intestino'), { n: 20, r0: 6, semilla: 3 });
  const san = enjambre(cu.capaParticulas, cu.ruta('sangre'), { n: 22, r0: 6, semilla: 4, color: '#FF6B5E' });
  const tg = nodo(el, '<div class="tag oscuro" style="left:540px;top:1230px;font-size:44px">CASI SIN CAMBIAR</div>');
  M.sfx(tE, 'burbujas', -14, { d: 1.0 }); M.sfx(tS, 'latido', -8);
  return (t) => {
    cab(t);
    cu.organo('estomago', r(t, tE - 0.2, tE + 0.2) * (1 - 0.6 * r(t, tPa - 0.2, tPa + 0.2)));
    cu.organo('intestino', r(t, tPa - 0.2, tPa + 0.2));
    cu.venas(r(t, tS - 0.3, tS + 0.2));
    boca(r(t, t0 + 0.2, tE + 0.6), 1); inte(r(t, tPa - 0.3, tS + 0.2), 1);
    san(((t - tS) * 0.7) % 1, t > tS - 0.2 ? 1 : 0);
    cu.haz((t * 0.3) % 1);
    verTag(tg, t, tCa - 0.1, { sale: tPa - 0.1 });
  };
});

// 3. Una hora después: su nivel en la sangre llega a lo más alto (curva en sangre).
M.escena('hora1', M.ini('hora1'), { tr: 'latigo' }, (el) => {
  const t0 = M.ini('hora1'), tN = P('hora1', 'nivel'), tL = P('hora1', 'llega'), tA = P1('hora1', 'alto');
  const cab = cabecera(el, 1, '1 HORA DESPUÉS', t0);
  const g = lineas(el, {
    x: 540, y: 850, ancho: 960, alto: 640, titulo: 'CREATINA EN TU SANGRE',
    series: [{ pts: [[0, 0.03], [0.1, 0.45], [0.2, 0.85], [0.27, 0.94], [0.36, 0.84], [0.55, 0.52], [0.75, 0.28], [1, 0.12]], color: '#FF6B5E', etq: '', dy: 0 }],
    etqX: [[0, '0'], [0.25, '1 H'], [0.5, '2 H'], [0.75, '3 H'], [1, '4 H']], etqY: [],
  });
  const pi = nodo(el, '<div class="tag rojo" style="left:760px;top:650px;font-size:44px">PICO EN SANGRE</div>');
  const fu = fuente(el, 'Harris y cols., 1992 · <b>Clinical Science</b> · dosis de 5 g', { y: 1236, t0: tN });
  M.sfx(tN - 0.1, 'trazo', -12, { d: 1.2 }); M.sfx(tA, 'ding', -10);
  return (t) => {
    cab(t); fu(t);
    ver(g.el, r(t, t0 + 0.2, t0 + 0.5), null);
    g.upd([r(t, tN - 0.2, tA + 0.8)]);
    verTag(pi, t, tA - 0.1);
    void tL;
  };
});

// 4. Luego viaja a donde vive casi toda la creatina de tu cuerpo: tus músculos. Ahí está el 95 %.
M.escena('musculos', M.ini('musculos'), { tr: 'latigo' }, (el) => {
  const t0 = M.ini('musculos'), tMu = P('musculos', 'músculos'), tAh = P('musculos', 'ahí'), t95 = P('musculos', '95');
  const cab = cabecera(el, 2, 'MINUTOS A HORAS', t0);
  const cu = cuerpo(el, { x: 330, y: 930, alto: 860 });
  const bz = enjambre(cu.capaParticulas, cu.ruta('brazo'), { n: 18, r0: 6, semilla: 5 }), pi = enjambre(cu.capaParticulas, cu.ruta('pierna'), { n: 18, r0: 6, semilla: 6 });
  const an = anillo(el, { x: 790, y: 900, r: 190, grosor: 30 });
  const num = nodo(el, '<div class="abs num" style="left:590px;width:400px;top:830px;text-align:center;font-size:130px;color:#D4FF3F"></div>');
  const sub = nodo(el, '<div class="abs bc" style="left:590px;width:400px;top:1110px;text-align:center;font-size:44px;line-height:1;color:#fff">DE TU CREATINA, EN TUS <span class="lima">MÚSCULOS</span></div>');
  const fu = fuente(el, 'Wyss y Kaddurah-Daouk, 2000 · <b>Physiological Reviews</b>', { y: 1236, t0: t95 });
  M.sfx(tMu, 'electrico', -12, { d: 0.6 }); M.sfx(t95 - 0.4, 'rodar', -14, { d: 0.6 }); M.sfx(t95 + 0.3, 'ding', -10);
  return (t) => {
    cab(t); fu(t);
    cu.venas(0.5); cu.musculos(eo(r(t, tMu - 0.3, tMu + 0.4)) * (0.8 + 0.2 * Math.sin(t * 6)));
    bz(((t - t0) * 0.7) % 1, 1); pi(((t - t0) * 0.7 + 0.5) % 1, 1);
    const k = eo(r(t, tAh, t95 + 0.3));
    ver(an.el, r(t, tAh - 0.3, tAh), null); an.upd(0.95 * k, t);
    num.textContent = t < tAh ? '' : `${Math.round(95 * k)}%`; ver(sub, r(t, t95 - 0.1, t95 + 0.2), null);
  };
});

// 5. Dentro se vuelve fosfocreatina: una batería que recarga tu energía al instante cuando levantas pesado.
M.escena('bateria', M.ini('bateria'), { tr: 'latigo' }, (el) => {
  const t0 = M.ini('bateria'), tF = P('bateria', 'fosfocreatina'), tB = P('bateria', 'batería'), tR = P('bateria', 'recarga'), tI = P('bateria', 'instante'), tL = P('bateria', 'levantas');
  const cab = cabecera(el, 2, 'DENTRO DEL MÚSCULO', t0);
  const fc = nodo(el, '<div class="abs bc" style="left:0;right:0;top:500px;text-align:center;font-size:96px;color:#fff">FOSFO<span class="lima">CREATINA</span></div>');
  const at = atleta(el, { x: 330, y: 980, alto: 640 });
  const ba = bateria(el, { x: 800, y: 950, alto: 420 });
  const rc = nodo(el, '<div class="tag" style="left:800px;top:1180px;font-size:42px">RECARGA AL INSTANTE</div>');
  M.sfx(tF, 'brillo', -10); M.sfx(tB, 'electrico', -10, { d: 0.5 }); M.sfx(tL, 'pesa', -8); M.sfx(tL + 0.9, 'subida', -12, { d: 0.4 });
  return (t) => {
    cab(t);
    const a = entra(t, tF - 0.1, { desde: 0.7 }); ver(fc, a.o, `scale(${a.s.toFixed(3)})`);
    const rep = t < tL - 0.3 ? 0 : 0.5 - 0.5 * Math.cos((t - tL + 0.3) * 4);
    ver(at.el, r(t, tB - 0.4, tB), null); at.pose(rep);
    ver(ba.el, r(t, tB - 0.2, tB + 0.1), null);
    const nivel = t < tL - 0.3 ? 0.9 : 0.9 - 0.45 * Math.max(0, Math.sin((t - tL + 0.3) * 2)) ** 2;
    ba.nivel(nivel, 'lima', t);
    verTag(rc, t, tR - 0.1);
    void tI;
  };
});

// 6. Comiendo normal la batería está entre 60 y 80 %; tomándola diario, en 3 a 4 semanas sube de 20 a 40 % más.
M.escena('semanas', M.ini('semanas'), { tr: 'latigo' }, (el) => {
  const t0 = M.ini('semanas'), t60 = P('semanas', '60'), t80 = P('semanas', '80'), tTo = P('semanas', 'tomándola'), t3 = P('semanas', '3'), tSu = P('semanas', 'sube'), t20 = P('semanas', '20'), t40 = P('semanas', '40'), tMa = P('semanas', 'más');
  const cab = cabecera(el, 3, '3 A 4 SEMANAS', t0);
  const tq = tanque(el, { x: 300, y: 900, alto: 700 });
  const a = chipAnim(el, M, { n: '60–80%', t: 'COMIENDO', sub: 'normal', x: 770, y: 720 }, t60 - 0.1);
  const d = chipAnim(el, M, { t: 'TOMÁNDOLA DIARIO', sub: '3–5 g', icon: 'calendario', x: 770, y: 900 }, tTo);
  const b = chipAnim(el, M, { n: '+20–40%', t: 'MÁS', sub: 'en 3–4 semanas', x: 770, y: 1080 }, t20 - 0.1);
  const fu = fuente(el, 'Harris y cols., 1992 · Hultman y cols., 1996 · Kreider y cols., 2017 · <b>JISSN</b>', { y: 1236, t0: t60 });
  M.sfx(t60, 'agua', -12, { d: 1.0 }); M.sfx(tSu, 'agua', -10, { d: 1.4 }); M.sfx(tMa, 'ding', -10);
  return (t) => {
    cab(t); a(t); d(t); b(t); fu(t);
    const nivel = lerp(0.1, 0.68, eo(r(t, t0 + 0.2, t80 + 0.3))) + lerp(0, 0.28, eo(r(t, tSu - 0.1, tMa)));
    tq.upd(nivel, t, { banda: t > t60 - 0.2 && t < tSu ? [0.6, 0.8] : null, rebose: 0 });
    void t3; void t40;
  };
});

// 7. Y con meses de pesas: en 22 estudios la fuerza subió 20 % con creatina contra 12 % sin ella.
M.escena('meses', M.ini('meses'), { tr: 'latigo' }, (el) => {
  const t0 = M.ini('meses'), t22 = P('meses', '22'), tF = P('meses', 'fuerza'), t20 = P('meses', '20'), t12 = P('meses', '12'), tE = P1('meses', 'ella');
  const cab = cabecera(el, 4, 'MESES DE PESAS', t0);
  const g = barras(el, { x: 540, y: 860, ancho: 860, alto: 640, max: 23, titulo: 'FUERZA · 22 ESTUDIOS CON PESAS',
    datos: [{ v: 12, etq: 'SIN', sub: 'creatina', color: 'plata' }, { v: 20, etq: 'CON', sub: 'creatina', color: 'lima' }] });
  const fu = fuente(el, 'Rawson y Volek, 2003 · <b>Journal of Strength and Conditioning Research</b>', { y: 1236, t0: t22 });
  M.sfx(t20 - 0.2, 'trazo', -10, { d: 0.8 }); M.sfx(t12 - 0.2, 'trazo', -14, { d: 0.6 }); M.sfx(tE, 'ding', -12);
  return (t) => {
    cab(t); fu(t);
    const k = r(t, t22 - 0.3, t22 + 0.1); ver(g.el, k, `translateY(${lerp(60, 0, eo(k)).toFixed(1)}px)`);
    g.upd([r(t, t12 - 0.2, t12 + 0.6), r(t, t20 - 0.2, t20 + 0.8)]);
    void tF;
  };
});

// 8. Producto y cierre: no es magia, es una batería. Cárgala con CM Nutrition.
final(M, {
  titulo: ['NO ES MAGIA', 'ES UNA BATERÍA'],
  chips: [
    { w: 'batería', n: '1', t: 'INGREDIENTE', sub: 'creatina monohidratada' },
    { w: 'cárgala', n: '5 g', t: 'AL DÍA', sub: 'una cucharada', icon: 'cuchara' },
    { w: 'cm', n: '60', t: 'PORCIONES', sub: 'frasco de 300 g' },
    { w: 'nutrition', n: '99.5%', t: 'PUREZA', sub: 'HPLC, por lote' },
  ],
  cta: { icono: 'compartir', texto: 'MÁNDASELO', sub: 'A QUIEN ESPERA EFECTO EN 5 MINUTOS' },
});

M.arrancar();
