// V01 «Si vas a tomar creatina, primero mira esto» (referencia 01: cuatro datos en fichas numeradas).
import { Motor, nodo, ver, entra, r, cl, lerp, eo, eio, back, capa2D } from '../../comun/motor.js';
import { rinones, musculo } from '../../comun/ilustra.js';
import { lineas, reloj, bascula } from '../../comun/graficas.js';
import { numero, fuente, sello, chipAnim, final } from '../../comun/bloques.js';
import { icono } from '../../comun/iconos.js';

const M = new Motor();
const P = (e, w, n) => M.P(e, w, n), P1 = (e, w, n) => M.P1(e, w, n);

// 1. Gancho: «4 cosas que tienes que saber antes de tu primera cucharada»; la molécula gira detrás del titular.
M.escena('gancho', 0, { subs: false, luz: 1.25 }, (el) => {
  const ctx = capa2D(el);
  const tit = M.titular(el, 'gancho', [{ txt: '*4* COSAS', tam: 210 }, { txt: 'QUE TIENES QUE SABER', tam: 100 }, { txt: 'ANTES DE TU PRIMERA', tam: 100 }, { txt: '*CUCHARADA*', tam: 170 }], { top: 190 });
  const tE = 1.25, tTag = P1('gancho', 'creatina') + 0.05;   // el titular completo ya está a los 1.2 s (gancho rápido)
  const tag = nodo(el, `<div class="tag rojo" style="left:540px;top:1400px;font-size:56px;padding:14px 30px 10px">${icono('alerta', { tam: 60, color: '#fff', grosor: 8, brillo: false })} GUÍA RÁPIDA PARA EMPEZAR</div>`);
  M.golpe(tE, 18); M.chispas(tE, 540, 760, { n: 40 }); M.sfx(tTag, 'alerta', -10);
  return (t, lt) => {
    M.molecula(ctx, t, { cx: 540, cy: 1010, escala: 0.82 + 0.05 * lt, giro: 0.9, brillo: 1 + 1.5 * Math.exp(-Math.max(0, t - tE) * 4) * (t > tE) });
    tit(t);
    const a = entra(t, tTag, { desde: 0.4 }); ver(tag, a.o, `translateX(-50%) scale(${a.s.toFixed(3)})`);
  };
});

// 2. Uno: sin fase de carga (curvas de llenado del músculo).
M.escena('uno', M.ini('uno'), { tr: 'latigo' }, (el) => {
  const num = numero(el, M, { n: '1', titulo: 'SIN FASE DE CARGA', t0: P('uno', 'uno') });
  const g = lineas(el, {
    x: 540, y: 790, ancho: 960, alto: 700, titulo: 'CREATINA EN TU MÚSCULO',
    series: [
      { pts: [[0, 0.04], [0.25, 0.37], [0.5, 0.64], [0.75, 0.84], [1, 0.95]], color: '#D4FF3F', etq: '3–5 g AL DÍA', dy: 112 },
      { pts: [[0, 0.04], [0.07, 0.55], [0.16, 0.88], [0.26, 0.96], [0.5, 0.97], [1, 0.97]], color: '#FFFFFF', etq: 'CON CARGA', guion: true, dy: -6, k: 0.8 },
    ],
    etqX: [[0, 'HOY'], [0.25, 'SEM 1'], [0.5, 'SEM 2'], [0.75, 'SEM 3'], [1, 'SEM 4']], etqY: [[0.04, 'BASE'], [0.95, 'LLENO']],
  });
  const t1a = P('uno', 'con'), t1b = P1('uno', 'semanas'), t2a = P('uno', 'carga', 2) - 0.1, t2b = P1('uno', 'rápido');
  const meta = nodo(el, '<div class="tag" style="left:540px;top:1080px;font-size:44px">MISMO NIVEL, SOLO MÁS RÁPIDO</div>');
  const fu = fuente(el, 'Hultman y cols., 1996 · <b>Journal of Applied Physiology</b>', { y: 1190, t0: t1a });
  M.sfx(t1a, 'trazo', -12, { d: t1b - t1a }); M.sfx(t2a, 'trazo', -14, { d: 0.8 }); M.sfx(t2b - 0.1, 'ding', -12);
  return (t) => {
    num(t); fu(t);
    g.upd([r(t, t1a, t1b), r(t, t2a, t2a + 0.9)]);
    const a = entra(t, t2b - 0.1, { desde: 0.7 }); ver(meta, a.o, `translateX(-50%) scale(${a.s.toFixed(3)})`);
  };
});

// 3. Dos: la hora casi no importa; lo que cuenta es tomarla diario.
M.escena('dos', M.ini('dos'), { tr: 'latigo' }, (el) => {
  const num = numero(el, M, { n: '2', titulo: 'LA HORA CASI NO IMPORTA', t0: P('dos', 'dos') });
  const rj = reloj(el, { x: 540, y: 720, r: 230 });
  const tA = P('dos', 'antes'), tD = P('dos', 'después'), tT = P('dos', 'todos');
  const antes = chipAnim(el, M, { t: 'ANTES', sub: 'de entrenar', icon: 'check', x: 245, y: 990 }, tA);
  const desp = chipAnim(el, M, { t: 'DESPUÉS', sub: 'de entrenar', icon: 'check', x: 835, y: 990 }, tD);
  const fila = nodo(el, '<div class="abs" style="left:90px;width:900px;top:1124px;display:flex;justify-content:space-between"></div>');
  const D = ['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d) => nodo(fila, `<div class="badge" style="position:relative;width:104px;height:104px;font-size:52px;background:#16181C;color:rgba(255,255,255,.5);box-shadow:none;border:3px solid rgba(255,255,255,.2)">${d}</div>`));
  const tF = P1('dos', 'días');
  D.forEach((_, i) => M.sfx(lerp(tT, tF, i / 6), 'tic', -12));
  return (t, lt) => {
    num(t); antes(t); desp(t);
    rj.set(1.5 + lt * 2.4 + 6 * eo(r(t, tA, tD + 0.6)));
    const vf = r(t, tT - 0.3, tT);
    ver(fila, vf, null);
    D.forEach((d, i) => {
      const on = t >= lerp(tT, tF, i / 6);
      d.style.background = on ? '#D4FF3F' : '#16181C'; d.style.color = on ? '#0B0B0B' : 'rgba(255,255,255,.5)'; d.style.borderColor = on ? '#F2FFB8' : 'rgba(255,255,255,.2)';
      d.style.boxShadow = on ? '0 0 30px rgba(212,255,63,.6)' : 'none';
      const k = r(t, lerp(tT, tF, i / 6), lerp(tT, tF, i / 6) + 0.2); d.style.transform = on ? `scale(${lerp(1.3, 1, back(k)).toFixed(3)})` : '';
    });
  };
});

// 4. Tres: riñones sanos, pero la creatinina del análisis puede subir.
M.escena('tres', M.ini('tres'), { tr: 'latigo' }, (el) => {
  const num = numero(el, M, { n: '3', titulo: 'TUS RIÑONES', t0: P('tres', 'tres') });
  const ri = rinones(el, { x: 540, y: 740, ancho: 700 });
  const tN = P('tres', 'no'), tC = P('tres', 'creatinina'), tA = P('tres', 'avísale');
  const ok = chipAnim(el, M, { t: 'SIN DAÑO', sub: 'en personas sanas', icon: 'check', x: 540, y: 1140 }, tN, { sale: tA - 0.1 });
  const lab = nodo(el, `<div class="chip" style="left:800px;top:440px;padding:18px 26px;border-color:rgba(255,176,32,.7)">${icono('tubo', { tam: 70, color: '#FFB020' })}<div class="t">CREATININA<small style="color:#FFB020">puede subir ↑</small></div></div>`);
  const doc = chipAnim(el, M, { t: 'AVÍSALE A TU MÉDICO', sub: 'antes de un análisis', icon: 'doctor', x: 540, y: 1140 }, tA);
  const fu = fuente(el, 'Antonio y cols., 2021 · <b>Journal of the International Society of Sports Nutrition</b>', { y: 1236, t0: tN });
  M.sfx(tC, 'bip', -10);
  return (t, lt) => {
    num(t); ok(t); doc(t); fu(t);
    ri.filtrar(t, eo(r(lt, 0.2, 1)));
    ri.aura(0.25 + 0.3 * r(t, tN, tN + 0.4), false);
    const a = entra(t, tC - 0.05, { desde: 0.5 }); ver(lab, a.o, `translate(-50%,-50%) scale(${(a.s * (1 + 0.04 * Math.sin(t * 9) * (t > tC))).toFixed(3)})`);
  };
});

// 5. Cuatro: la báscula sube un poco = agua dentro del músculo, no grasa.
M.escena('cuatro', M.ini('cuatro'), { tr: 'latigo' }, (el) => {
  const num = numero(el, M, { n: '4', titulo: 'PESO EXTRA = AGUA', t0: P('cuatro', 'cuatro') });
  const caja = nodo(el, '<div class="abs" style="left:0;top:0;width:1080px;height:1920px;transform-origin:540px 760px"></div>');
  const ba = bascula(caja, { x: 540, y: 760, ancho: 640 });
  const kg = nodo(caja, '<div class="abs bc" style="left:690px;top:640px;font-size:40px;color:rgba(212,255,63,.8)">KG</div>');
  const mu = musculo(el, { x: 540, y: 1010, ancho: 860 });
  const tB = P('cuatro', 'báscula'), tI = P1('cuatro', 'inicio'), tAg = P('cuatro', 'agua'), tG = P('cuatro', 'grasa');
  const gota = nodo(el, `<div class="tag" style="left:540px;top:1180px;font-size:50px">${icono('gota', { tam: 56, color: '#0B0B0B', grosor: 8, brillo: false })} AGUA DENTRO DEL MÚSCULO</div>`);
  const se = sello(el, M, { texto: 'NO ES GRASA', x: 540, y: 850, t0: tG, rot: -8, tam: 96 });
  const fu = fuente(el, 'Número de ejemplo · Kreider y cols., 2017 · <b>JISSN</b>', { y: 1250, t0: tB });
  for (let i = 0; i < 8; i++) M.sfx(lerp(tB, tI, i / 7), 'tic', -14);
  M.sfx(tAg, 'burbujas', -10);
  return (t, lt) => {
    num(t); se(t); fu(t);
    ba.set((70 + 0.8 * eo(r(t, tB, tI))).toFixed(1));
    const sube = eio(r(t, tAg - 0.3, tAg + 0.3));
    caja.style.transform = `translateY(${lerp(0, -150, sube).toFixed(1)}px) scale(${lerp(1, 0.72, sube).toFixed(3)})`;
    ba.texto.style.transform = '';
    const am = r(t, tAg - 0.2, tAg + 0.2); ver(mu.el, am, `translateY(${lerp(80, 0, eo(am)).toFixed(1)}px)`);
    mu.agua(r(t, tAg, tAg + 1.4), t); mu.llenar(0.35 + 0.1 * Math.sin(t), t);
    const a = entra(t, tAg + 0.1, { desde: 0.7 }); ver(gota, a.o, `translateX(-50%) scale(${a.s.toFixed(3)})`);
    ver(kg, 1, null);
  };
});

// 6. Producto y cierre.
final(M, {
  chips: [
    { w: 'monohidratada', n: '', t: 'MONOHIDRATADA', sub: 'la forma más estudiada', icon: 'matraz' },
    { w: 'solo', n: '1', t: 'INGREDIENTE', sub: 'nada más' },
    { w: '99.5', n: '99.5%', t: 'PUREZA', sub: 'HPLC, por lote' },
    { w: 'pureza', n: '60', t: 'PORCIONES', sub: 'de 5 g' },
  ],
  cta: { icono: 'guardar', texto: 'GUÁRDALO', sub: 'ANTES DE TU PRIMERA CUCHARADA' },
});

M.arrancar();
