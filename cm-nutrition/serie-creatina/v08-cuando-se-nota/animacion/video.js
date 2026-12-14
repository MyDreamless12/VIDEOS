// V08 «Tomas creatina… y en el espejo sigues igual. ¿Cuándo se nota?» (referencia 08: qué esperar y cuándo).
import { Motor, nodo, ver, entra, r, cl, lerp, eo, eio, back } from '../../comun/motor.js';
import { musculo, atleta, bateria } from '../../comun/ilustra.js';
import { espejo, anillo, lineas, lineaTiempo } from '../../comun/graficas.js';
import { fuente, sello, chipAnim, final, hud } from '../../comun/bloques.js';
import { icono } from '../../comun/iconos.js';

const M = new Motor();
const P = (e, w, n) => M.P(e, w, n), P1 = (e, w, n) => M.P1(e, w, n);
const verTag = (e, t, t0, op = {}) => { const a = entra(t, t0, { desde: 0.7, ...op }); ver(e, a.o, `translateX(-50%) scale(${a.s.toFixed(3)})`); };
const ETAPAS = ['SEMANAS 1–2', 'SEMANAS 3–4', 'MESES'];
function etapa(el, de, a, t0) { const lt = lineaTiempo(el, { x: 540, y: 196, ancho: 960, nodos: ETAPAS }); M.sfx(t0 + 0.25, 'bip', -14, { f: 1500 }); return (t) => lt.upd(lerp(de, a, eio(r(t, t0, t0 + 0.6)))); }

// 1. Gancho: el espejo no cambia… ¿cuándo se nota?
M.escena('gancho', 0, { subs: false, luz: 1.15 }, (el) => {
  const tE = P('gancho', 'espejo'), tI = P('gancho', 'igual'), tC = P('gancho', 'cuándo');
  const es = espejo(el, { x: 540, y: 1170, alto: 640 });
  // contador de días que corre desde el primer cuadro y se frena en rojo en «igual»
  const dia = nodo(el, '<div class="tag oscuro" style="left:540px;top:790px;font-size:46px;white-space:nowrap">DÍA 1</div>');
  const tit = M.titular(el, 'gancho', [{ txt: 'TOMAS *CREATINA…*', tam: 116 }, { txt: 'Y EN EL ESPEJO', tam: 116 }, { txt: 'SIGUES !IGUAL!', tam: 150 }, { txt: '¿CUÁNDO SE *NOTA?*', tam: 130 }], { top: 180 });
  const q = nodo(el, '<div class="abs num" style="left:700px;top:820px;font-size:200px;color:#D4FF3F;text-shadow:0 0 40px #D4FF3F">?</div>');
  M.sfx(0.05, 'whoosh', -10); M.sfx(0.15, 'rodar', -16, { d: tI - 0.2 }); M.sfx(tI, 'error', -12); M.golpe(tC, 10);
  return (t) => {
    tit(t);
    const a = entra(t, 0.02, { desde: 0.85 }); ver(es.el, a.o, `scale(${a.s.toFixed(3)}) translateY(${lerp(60, 0, eo(r(t, 0.02, 0.5))).toFixed(1)}px)`);
    dia.textContent = `DÍA ${1 + Math.floor(20 * eo(r(t, 0.15, tI)))}`;
    const rojo = t >= tI; dia.style.background = rojo ? '#FF3B30' : ''; dia.style.color = rojo ? '#fff' : '';
    verTag(dia, t, 0.1);
    es.el.querySelector('.reflejo').setAttribute('transform', `translate(0 ${(((t * 160) % 900) - 300).toFixed(1)})`);
    const b = entra(t, tC, { desde: 2 }); ver(q, b.o, `scale(${b.s.toFixed(3)}) rotate(${(10 * Math.sin(t * 3)).toFixed(1)}deg)`);
  };
});

// 2. Semanas 1 y 2: se guarda creatina y agua; te ves un poco más lleno, pero todavía no es músculo nuevo.
M.escena('semana1', M.ini('semana1'), { tr: 'latigo' }, (el) => {
  const t0 = M.ini('semana1'), et = etapa(el, -0.6, 0, t0);
  const tG = P('semana1', 'guardar'), tA = P('semana1', 'agua'), tLl = P('semana1', 'lleno'), tN = P('semana1', 'nuevo');
  const mu = musculo(el, { x: 540, y: 700, ancho: 900 });
  const c1 = chipAnim(el, M, { t: 'CREATINA', sub: 'se guarda', icon: 'matraz', x: 290, y: 1010 }, tG);
  const c2 = chipAnim(el, M, { t: 'AGUA', sub: 'dentro del músculo', icon: 'gota', x: 790, y: 1010 }, tA);
  const se = sello(el, M, { texto: 'NO ES MÚSCULO NUEVO', x: 540, y: 420, t0: tN, rot: -5, tam: 80 });
  M.sfx(tA, 'agua', -12, { d: 1.2 });
  return (t) => {
    et(t); c1(t); c2(t); se(t);
    mu.llenar(lerp(0.1, 0.45, eo(r(t, tG, tA + 0.5))), t); mu.agua(eo(r(t, tA, tLl + 0.4)), t);
    ver(mu.el, 1, `scale(${lerp(1, 1.06, eo(r(t, tA, tLl + 0.4))).toFixed(3)})`);
  };
});

// 3. Semanas 3 y 4: con 3–5 g diarios las reservas llegan cerca de su máximo.
M.escena('semana3', M.ini('semana3'), { tr: 'latigo' }, (el) => {
  const t0 = M.ini('semana3'), et = etapa(el, 0, 1, t0);
  const t3 = P('semana3', '3', 2), tR = P('semana3', 'reservas'), tMx = P1('semana3', 'máximo');
  const an = anillo(el, { x: 540, y: 660, r: 240, grosor: 48 });
  const n = nodo(el, '<div class="cen num" style="top:590px;font-size:150px;color:#fff"></div>');
  const s = nodo(el, '<div class="cen bc" style="top:960px;font-size:56px;color:#D4FF3F">CERCA DEL MÁXIMO</div>');
  const ch = chipAnim(el, M, { n: '3–5 g', t: 'DIARIOS', sub: 'sin pausas', icon: 'cuchara', x: 540, y: 1100 }, t3);
  M.sfx(tR, 'trazo', -10, { d: tMx - tR + 0.3 }); M.sfx(tMx, 'ding', -10);
  return (t) => {
    et(t); ch(t);
    const k = lerp(0.55, 0.95, eo(r(t, tR - 0.2, tMx + 0.2)));
    an.upd(k, t, 0.55); n.textContent = `${Math.round(k * 100)}%`; ver(n, 1, null);
    ver(s, r(t, tMx - 0.2, tMx + 0.1), null);
  };
});

// 4. Desde ahí se nota en el gym: aguantas mejor las series pesadas y repetidas.
M.escena('series', M.ini('series'), { tr: 'zoom' }, (el) => {
  const tN = P('series', 'nota'), tAg = P('series', 'aguantas'), tP = P('series', 'pesadas'), tR = P1('series', 'repetidas');
  const h = hud(el, { x: 400, y: 820, r: 380 });
  const at = atleta(el, { x: 400, y: 840, alto: 820 });
  const S = nodo(el, '<div class="abs" style="left:760px;top:420px;width:260px"></div>');
  const SE = Array.from({ length: 4 }, (_, i) => nodo(S, `<div class="panel" style="position:relative;margin-bottom:22px;height:120px;display:flex;align-items:center;justify-content:center;font-family:'Barlow Condensed';font-weight:800;font-size:56px;color:#fff">SERIE ${i + 1}</div>`));
  const tg = nodo(el, '<div class="tag" style="left:540px;top:1120px;font-size:46px">AGUANTAS MEJOR SERIES PESADAS Y REPETIDAS</div>');
  const tS = (i) => lerp(tN - 0.2, tR, i / 3);
  for (let i = 0; i < 4; i++) M.sfx(tS(i) + 0.4, 'pesa', -14);
  return (t) => {
    h(t, 1);
    at.pose(0.5 + 0.5 * Math.sin((t - tN) * 4 - Math.PI / 2));
    SE.forEach((e, i) => { const on = t >= tS(i) + 0.4; ver(e, r(t, tS(i), tS(i) + 0.2), null); e.style.background = on ? 'linear-gradient(180deg,#E6FF8A,#B9E61E)' : ''; e.style.color = on ? '#0B0B0B' : '#fff'; });
    verTag(tg, t, tAg);
  };
});

// 5. En los meses siguientes, el extra de cada entrenamiento se va sumando en fuerza y músculo.
M.escena('meses', M.ini('meses'), { tr: 'latigo' }, (el) => {
  const t0 = M.ini('meses'), et = etapa(el, 1, 2, t0);
  const tX = P('meses', 'extra'), tSu = P('meses', 'sumando'), tF = P('meses', 'fuerza'), tMu = P1('meses', 'músculo');
  const g = lineas(el, {
    x: 540, y: 740, ancho: 960, alto: 700, titulo: 'FUERZA Y MÚSCULO CON EL TIEMPO',
    series: [
      { pts: [[0, 0.1], [0.3, 0.36], [0.6, 0.56], [1, 0.72]], color: '#FFFFFF', etq: 'SOLO ENTRENAR', guion: true, dy: 84 },
      { pts: [[0, 0.1], [0.3, 0.44], [0.6, 0.7], [1, 0.9]], color: '#D4FF3F', etq: 'ENTRENAR + CREATINA', dy: -20 },
    ],
    etqX: [[0, 'HOY'], [0.33, 'MES 2'], [0.66, 'MES 4'], [1, 'MES 6']], etqY: [[0.1, 'INICIO']],
  });
  const il = nodo(el, '<div class="abs in" style="left:820px;top:1100px;font-size:24px;color:rgba(255,255,255,.5)">Ilustrativo</div>');
  const fu = fuente(el, 'Rawson y Volek, 2003 · <b>J Strength Cond Res</b> · Kreider y cols., 2017 · <b>JISSN</b>', { y: 1200, t0: tF });
  M.sfx(tX, 'trazo', -12, { d: 1.2 }); M.sfx(tSu, 'trazo', -10, { d: 1.4 }); M.sfx(tMu, 'ding', -10);
  return (t) => { et(t); fu(t); g.upd([r(t, tX - 0.2, tX + 1.2), r(t, tSu - 0.3, tMu)]); ver(il, r(t, tX, tX + 0.3), null); };
});

// 6. Ojo: cada persona responde distinto; quien come mucha carne ya trae reservas altas y nota menos.
M.escena('cada', M.ini('cada'), { tr: 'glitch', tema: 'ambar' }, (el) => {
  const tC = P('cada', 'cada'), tD = P('cada', 'distinto'), tQ = P('cada', 'quien'), tCa = P('cada', 'carne'), tAl = P('cada', 'altas'), tM = P1('cada', 'menos');
  const tit = M.titular(el, 'cada', [{ txt: '!OJO:!', tam: 150 }, { txt: 'CADA PERSONA RESPONDE *DISTINTO*', tam: 78 }], { top: 190 });
  const cols = [{ x: 200, base: 0.45, ic: 'hoja', et: 'POCA CARNE' }, { x: 540, base: 0.6, ic: 'persona', et: 'PROMEDIO' }, { x: 880, base: 0.8, ic: 'carne', et: 'MUCHA CARNE' }];
  const C = cols.map((c, i) => ({
    ...c,
    ic2: nodo(el, `<div class="abs" style="left:${c.x - 80}px;top:470px">${icono(c.ic, { tam: 160, color: i === 2 ? '#FFB020' : '#D4FF3F' })}</div>`),
    b: bateria(el, { x: c.x, y: 840, alto: 320 }),
    e: nodo(el, `<div class="abs bc" style="left:${c.x - 150}px;width:300px;top:1020px;text-align:center;font-size:42px;color:#fff">${c.et}</div>`),
  }));
  const nota = [nodo(el, '<div class="tag" style="left:200px;top:1090px;font-size:40px">NOTA MÁS</div>'), nodo(el, '<div class="tag rojo" style="left:880px;top:1090px;font-size:40px">NOTA MENOS</div>')];
  const fu = fuente(el, 'Burke y cols., 2003 · <b>Medicine & Science in Sports & Exercise</b>', { y: 1180, t0: tQ });
  M.sfx(tD, 'pop', -10); M.sfx(tCa, 'golpe', -10); M.sfx(tM, 'error', -14);
  return (t) => {
    tit(t); fu(t);
    C.forEach((c, i) => {
      const a = entra(t, tC + i * 0.25, { desde: 0.7 }); ver(c.ic2, a.o, `scale(${a.s.toFixed(3)})`); ver(c.b.el, a.o, null); ver(c.e, a.o, null);
      const sube = eo(r(t, tD, tD + 0.9)), tope = 0.97;
      c.b.nivel(lerp(c.base, tope, sube), i === 2 && t > tCa ? 'ambar' : 'lima', t);
    });
    verTag(nota[0], t, tD + 0.6); verTag(nota[1], t, tM - 0.2);
    ver(C[2].ic2, 1, `scale(${(1 + 0.12 * Math.exp(-Math.max(0, t - tCa) * 4) * (t > tCa)).toFixed(3)})`);
  };
});

// 7. Producto y cierre.
final(M, {
  chips: [
    { w: 'constancia', n: '', t: 'CONSTANCIA', sub: 'todos los días', icon: 'calendario' },
    { w: 'entrenamiento', n: '', t: 'ENTRENAMIENTO', sub: 'series pesadas', icon: 'pesa' },
    { w: 'monohidratada', n: '', t: 'MONOHIDRATADA', sub: 'la forma más estudiada', icon: 'matraz' },
    { w: 'nutrition', n: '99.5%', t: 'PUREZA', sub: 'HPLC, por lote' },
  ],
  cta: { icono: 'guardar', texto: 'GUÁRDALO', sub: 'PARA SABER QUÉ ESPERAR' },
});

M.arrancar();
