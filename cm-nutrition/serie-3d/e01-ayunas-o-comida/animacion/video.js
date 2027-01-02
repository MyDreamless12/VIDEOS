// Serie en 3D · e01 «¿La creatina se toma en ayunas o con comida?»
// Base: el video de referencia del cliente (explicativo en 3D, una metáfora por idea). Guion, escenas y personajes propios.
// Textos, colores y transiciones: los de la serie de creatina (lima, negro, plata; rojo para la sangre y los errores).
import { Motor3D, nodo, capa2D, ver, entra, r, cl, lerp, eo, eio, back, LIMA } from '../../comun/serie3d.js';
import { fuente as nota } from '../../../serie-creatina/comun/bloques.js';
import { icono } from '../../../serie-creatina/comun/iconos.js';
import { integra, pozoAyunas, pozoComida } from './elevadores.js';
import { escBalanza, escTinaco, escFutbolito, escRollos, escToma, escPodio, escAmigo } from './escenas.js';

const M = new Motor3D({ cola: 1.2 });
const P = (e, w, n) => M.P(e, w, n), P1 = (e, w, n) => M.P1(e, w, n);
// etiqueta que entra con golpe; x, y es su centro. tipo: '' lima · 'rojo' · 'oscuro' · 'plata'
function tag(el, txt, t0, { x = 540, y = 1180, tam = 58, tipo = '', sale = Infinity, son = 'pop', mueve = null } = {}) {
  const e = nodo(el, `<div class="tag ${tipo === 'plata' ? '' : tipo}" style="left:${x}px;top:${y}px;font-size:${tam}px;padding:14px 26px 10px;transform-origin:0 0;${tipo === 'plata' ? 'background:#E9EDF2;box-shadow:0 10px 30px rgba(0,0,0,.45),0 0 30px rgba(233,237,242,.25)' : ''}">${txt}</div>`);
  if (son) M.sfx(t0, son, -10);
  return (t) => { const a = entra(t, t0 - .04, { desde: .6, sale }); if (mueve) { const q = mueve(t); e.style.left = q[0] + 'px'; e.style.top = q[1] + 'px'; } ver(e, a.o, `scale(${a.s.toFixed(3)}) translate(-50%,-50%)`); };
}
// fuente del estudio, sobre una placa oscura para que se lea encima del 3D
const fuente = (el, txt, o) => nota(el, `<span style="display:inline-block;background:rgba(6,7,8,.74);padding:9px 20px;border-radius:12px;font-size:25px;color:rgba(255,255,255,.82)">${txt}</span>`, o);
// degradado oscuro arriba y abajo para que se lean los titulares y los subtítulos encima del 3D
const franja = (el, css) => nodo(el, `<div class="abs" style="left:0;width:1080px;${css}"></div>`);
const sombras = (el) => { franja(el, 'bottom:0;height:690px;background:linear-gradient(0deg,rgba(4,4,5,.6) 0,rgba(4,4,5,.34) 55%,rgba(4,4,5,0) 100%)'); return franja(el, 'top:0;height:640px;background:linear-gradient(180deg,rgba(4,4,5,.66) 0,rgba(4,4,5,.42) 60%,rgba(4,4,5,0) 100%)'); };

// ---------- 1 · gancho: pantalla dividida, dos elevadores ----------
M.escena('gancho', 0, { tema: 'lima', empuje: 0, sinSubsAntes: P('gancho', 'una') - .05 }, (el) => {
  const tA = P('gancho', 'ayunas'), tC = P('gancho', 'comida'), tU = P('gancho', 'una'), tD = P('gancho', 'directo'), tO = P('gancho', 'otra'), tPa = P('gancho', 'para'), tPi = P('gancho', 'piso'), tG = P('gancho', 'cuál');
  const C1 = M.piezas(), C2 = M.piezas();
  const Y1 = integra((t) => 17 + 42 * r(t, tU, tU + .5) * (1 - .75 * r(t, tO - .2, tO + .3)), -.1, 8);
  // se para en cada piso: dos paradas secas mientras lo dice
  const par = [[tPa - .05, tPa + .5], [tPi - .05, tPi + .6]];
  const Y2 = integra((t) => { let v = 5.2 * (1 - r(t, tU, tU + .4) * .4); for (const [a, b] of par) if (t > a - .28 && t < b) v = t < a ? 30 * (1 - r(t, a - .28, a)) : 0; return v; }, -.1, 8);
  const pu = (t) => Math.max(...par.map(([a, b]) => r(t, a + .03, a + .16) * (1 - r(t, b - .14, b))));
  const A = pozoAyunas(C1, { Y: Y1 }), B = pozoComida(C2, { Y: Y2, puertas: pu, entradas: { pollo: -2, arroz: -2, aguacate: -2 } });
  const libre = (t) => t > tU + .2 && t < tG - .1;                         // los letreros de arriba solo se ven cuando no hay titular encima
  A.cab.tablero.userData.pon('SIN PARADAS', { color: '#D4FF3F' }); B.cab.tablero.userData.pon('CON PARADAS');
  const ctx = capa2D(el), som = sombras(el);
  const lin = nodo(el, '<svg class="abs" width="1080" height="1920" style="left:0;top:0"><line stroke="#fff" stroke-width="9"/></svg>').firstElementChild;
  // dónde va la línea que divide la pantalla (0 a 1): le da más lugar al que está hablando
  const div = (t) => .5 + .17 * (eio(r(t, tU - .1, tU + .35)) - 2 * eio(r(t, tO - .15, tO + .3))) + .17 * eio(r(t, tG - .15, tG + .2));
  const tit = M.titular(el, 'gancho', [{ txt: '¿CREATINA EN *AYUNAS*', tam: 116 }, { txt: 'O CON *COMIDA?*', tam: 172 }], { top: 185, sale: tU + .1, ya: -.7 });
  const tit2 = M.titular(el, 'gancho', [{ txt: '¿CUÁL *GANA?*', tam: 190 }], { top: 240, desde: tG - .05 });
  const ta = tag(el, 'AYUNAS', tA, { y: 1205, tam: 64, mueve: (t) => [1080 * (div(t) - .012) / 2, 1205] }), tb = tag(el, 'COMIDA', tC, { y: 1205, tam: 64, tipo: 'plata', mueve: (t) => [1080 * ((1 + div(t)) / 2), 1205] });
  const vs = nodo(el, '<div class="badge" style="width:170px;height:170px;left:455px;top:835px;font-size:104px">VS</div>');
  M.sfx(0, 'impacto', -8); M.sfx(tU, 'nitro', -12, { d: 1.2 }); for (const [a] of par) { M.sfx(a, 'ding', -12); M.golpe(a, 10); } M.sfx(tG, 'golpe', -6); M.golpe(.02, 10);
  return (t) => {
    const d = div(t), inc = .035, x0 = d - inc, x1 = d + inc;
    A.E.corte = { x0, x1, lado: -1 }; B.E.corte = { x0, x1, lado: 1 }; A.E.dx = .5 - d / 2; B.E.dx = -d / 2;
    A.cab.tablero.visible = B.cab.tablero.visible = B.arriba.v = libre(t); som.style.opacity = 1 - .75 * r(t, tU + .1, tU + .4) * (1 - r(t, tG - .3, tG));
    const za = lerp(27, 21, r(d, .5, .67)) + 3 * r(d, .5, .33), zb = lerp(27, 21, r(d, .5, .33)) + 3 * r(d, .5, .67);
    A.E.camara.position.set(0, -1.6, za); A.E.camara.lookAt(0, 2.1, 0); B.E.camara.position.set(0, 3.4, zb); B.E.camara.lookAt(0, 2.25, 0); A.E.foco = za; B.E.foco = zb;
    const sac = (tt) => par.reduce((s, [a]) => s + (tt > a ? .22 * Math.exp(-(tt - a) * 9) * Math.sin((tt - a) * 40) : 0), 0);
    M.pinta3D(ctx, t, [{ E: A.E, actualiza: (tt) => A.act(tt), recorte: (R) => R.setScissorTest(false) }, { E: B.E, actualiza: (tt) => { B.act(tt); B.cab.g.position.y = sac(tt); } }], { bloom: .55 });
    lin.setAttribute('x1', x0 * 1080); lin.setAttribute('y1', 1920); lin.setAttribute('x2', x1 * 1080); lin.setAttribute('y2', 0);
    tit(t); tit2(t); ta(t); tb(t);
    const v = entra(t, tG, { desde: 2.2, d: .22 }); ver(vs, v.o, `scale(${(v.s * (1 + .05 * Math.sin(t * 16))).toFixed(3)})`);
  };
});

// ---------- 2 · en ayunas: sube directo hasta la sangre ----------
M.escena('ayunas', M.ini('ayunas'), { tr: 'zoom', tema: 'lima', empuje: 0 }, (el) => {
  const t0 = M.ini('ayunas'), tN = P('ayunas', 'nadie'), tS = P('ayunas', 'sube'), tSa = P('ayunas', 'sangre'), C = M.piezas();
  const v = (t) => 20 + 60 * r(t, tS - .1, tS + .25) * (1 - eo(r(t, tSa - .1, tSa + .45))) - 20 * eo(r(t, tSa - .1, tSa + .45)) + 1.5 * r(t, tSa, tSa + .4), Y = integra(v, t0 - .4, t0 + 5);
  const A = pozoAyunas(C, { Y, rojoDesde: Y(tSa - .12), frente: 8.5 }); const ctx = capa2D(el); sombras(el);
  A.cab.tablero.visible = false;
  const tit = M.titular(el, 'ayunas', [{ txt: 'NADIE *MÁS*', tam: 180 }, { txt: '*ADENTRO*', tam: 150 }], { top: 200, desde: tN - .05, sale: tS - .1 }), tit2 = M.titular(el, 'ayunas', [{ txt: 'SUBE *DIRECTO*', tam: 165 }], { top: 230, desde: tS - .05, sale: tSa - .25 });
  const ts = tag(el, 'TU SANGRE', tSa + .1, { y: 300, tam: 110, tipo: 'rojo', son: 'golpe' });
  M.sfx(tS - .1, 'nitro', -8, { d: 1.1 }); M.sfx(tSa + .1, 'latido', -4); M.golpe(tSa + .1, 16); M.destello(tSa + .05, .22, .12);
  return (t) => {
    const k = eio(r(t, t0, tS)), k2 = eo(r(t, tSa - .1, tSa + .5)), a = lerp(-.5, .28, k) * (1 - k2), d = lerp(15.5, 19, k) + 2 * k2, h = lerp(-3.6, -1.4, k) + 3.4 * k2, sh = .05 * r(t, tS, tS + .3) * (1 - k2);
    A.E.camara.position.set(Math.sin(a) * d + sh * Math.sin(t * 61), h + sh * Math.cos(t * 53), Math.cos(a) * d); A.E.camara.lookAt(0, lerp(2.7, 2.3, k), 0); A.E.foco = d; A.E.lente = .09;
    M.pinta3D(ctx, t, [{ E: A.E, actualiza: (tt) => A.act(tt) }], { bloom: .6, obturador: .7 }); tit(t); tit2(t); ts(t);
  };
});

// ---------- 3 · con comida: se sube todo mundo ----------
M.escena('comida', M.ini('comida'), { tr: 'latigo', tema: 'plata', empuje: 0 }, (el) => {
  const t0 = M.ini('comida'), tp = P('comida', 'pollo'), ta = P('comida', 'arroz'), tg = P('comida', 'aguacate'), tL = P('comida', 'llega'), tD = P('comida', 'despacio'), C = M.piezas();
  const Y = integra((t) => 2.1 * r(t, tL - .05, tL + .2) * (1 + .35 * Math.sin(t * 15)), t0 - .4, t0 + 6.5), pu = (t) => r(t, t0 + .05, t0 + .4) * (1 - r(t, tL - .28, tL - .08));
  const B = pozoComida(C, { Y, puertas: pu, entradas: { pollo: tp - .38, arroz: ta - .3, aguacate: tg - .3 }, frente: 13.4 }); B.cab.tablero.visible = B.arriba.v = false; const ctx = capa2D(el); sombras(el);
  const tit = M.titular(el, 'comida', [{ txt: 'SE SUBEN', tam: 104 }, { txt: '*TODOS*', tam: 172 }], { top: 180, desde: P('comida', 'se') - .05, sale: tL - .1 }), tit2 = M.titular(el, 'comida', [{ txt: 'LLEGA MÁS', tam: 104 }, { txt: '*DESPACIO*', tam: 172 }], { top: 180, desde: tL - .05 });
  M.sfx(t0 + .1, 'ding', -12); for (const x of [tp, ta, tg]) { M.sfx(x - .25, 'swing', -12); M.sfx(x + .28, 'golpe', -9); M.golpe(x + .28, 7); } M.sfx(tL - .1, 'pesa', -10); M.sfx(tL + .1, 'motor', -14, { d: 1.2 });
  return (t) => {
    const k = eio(r(t, t0, tg + .3)), d = lerp(21.5, 18.2, k), a = lerp(.24, -.1, k);
    B.E.camara.position.set(Math.sin(a) * d, lerp(3.6, 3.0, k), Math.cos(a) * d); B.E.camara.lookAt(0, 2.55, 0); B.E.foco = d - .6; B.E.lente = .1;
    const pes = (tt) => [tp, ta, tg].reduce((s, x) => s - (tt > x + .26 ? .2 * Math.exp(-(tt - x - .26) * 7) * Math.sin((tt - x - .26) * 24) : 0), 0);
    M.pinta3D(ctx, t, [{ E: B.E, actualiza: (tt) => { B.act(tt); B.cab.g.position.y = pes(tt) + .035 * Math.sin(tt * 29) * r(tt, tL, tL + .2); } }], { bloom: .45 }); tit(t); tit2(t);
  };
});

// ---------- 4 · balanza ----------
M.escena('balanza', M.ini('balanza'), { tr: 'latigo', tema: 'lima', empuje: 0 }, (el) => {
  const t0 = M.ini('balanza'), tF = P('balanza', 'final'), tL = P('balanza', 'llega'), tMi = P('balanza', 'misma'); const S = escBalanza(M.piezas(), { t0, tA: t0 + .25, tC: tF - .1, tFin: tMi }); const ctx = capa2D(el); sombras(el);
  const tit = M.titular(el, 'balanza', [{ txt: 'CASI LA *MISMA*', tam: 150 }, { txt: 'CANTIDAD', tam: 150 }], { top: 205, desde: P('balanza', 'casi') - .05 });
  const a = tag(el, 'AYUNAS', t0 + .2, { x: 262, y: 1195, tam: 54 }), b = tag(el, 'COMIDA', tF - .1, { x: 818, y: 1195, tam: 54, tipo: 'plata' });
  const fu = fuente(el, 'Harris y cols., 2002 · Journal of Sports Sciences · 5 personas: creatina disuelta en agua comparada con la de la carne', { y: 1500, t0: tL });
  M.sfx(t0 + .25, 'agua', -18, { d: .7 }); M.sfx(tF - .1, 'agua', -18, { d: .7 }); M.sfx(tMi, 'check', -8); M.destello(tMi, .12, .12);
  return (t) => { S.camara(t); M.pinta3D(ctx, t, [{ E: S.E, actualiza: S.act }], { bloom: .5 }); tit(t); a(t); b(t); fu(t); };
});

// ---------- 5 · tinaco ----------
M.escena('tinaco', M.ini('tinaco'), { tr: 'sube', tema: 'lima', empuje: 0 }, (el) => {
  const t0 = M.ini('tinaco'), tMu = P('tinaco', 'músculo'), tGu = P('tinaco', 'guarda'), tTi = P('tinaco', 'tinaco'), tE = P('tinaco', 'ese'), tCu = P('tinaco', 'cuatro'), tLl = P('tinaco', 'llenarse'), tPr = P('tinaco', 'primero'), tCa = P('tinaco', 'cambia'), tNa = P('tinaco', 'nada');
  const S = escTinaco(M.piezas(), { t0, tGu, tE, tLl, tPr }); const ctx = capa2D(el); sombras(el);
  const tit = M.titular(el, 'tinaco', [{ txt: 'TU *MÚSCULO*', tam: 180 }, { txt: 'NO LA GASTA', tam: 120 }], { top: 200, desde: P('tinaco', 'tu') - .05, sale: tGu - .3 }), tit2 = M.titular(el, 'tinaco', [{ txt: 'LA *GUARDA*', tam: 180 }, { txt: 'COMO UN *TINACO*', tam: 120 }], { top: 200, desde: tGu - .05, sale: tCu - .32 });
  const tit3 = M.titular(el, 'tinaco', [{ txt: '*4* SEMANAS', tam: 190 }, { txt: 'PARA LLENARSE', tam: 110 }], { top: 200, desde: tCu - .05, sale: P('tinaco', 'llegar') - .32 }), tit4 = M.titular(el, 'tinaco', [{ txt: 'LLEGAR PRIMERO', tam: 112 }, { txt: 'NO CAMBIA *CASI* *NADA*', tam: 112 }], { top: 215, desde: P('tinaco', 'llegar') - .05 });
  const fu = fuente(el, 'Con 3 a 5 g al día · Hultman y cols., 1996 · Journal of Applied Physiology', { y: 525, t0: tCu, t1: P('tinaco', 'llegar') - .3 });
  M.sfx(tGu, 'zoom', -12, { d: .6 }); M.sfx(tTi, 'golpe', -8); M.sfx(tE, 'agua', -16, { d: tLl - tE }); for (let i = 0; i < 4; i++) M.sfx(lerp(tCu - .6, tLl + .1, i / 3), 'bip', -12, { f: 900 + i * 180 }); M.sfx(tLl + .35, 'brillo', -12); M.sfx(tPr - .1, 'pop', -10); M.sfx(tCa, 'pop', -12);
  return (t) => { S.camara(t); M.pinta3D(ctx, t, [{ E: S.E, actualiza: S.act }], { bloom: .55 }); tit(t); tit2(t); tit3(t); tit4(t); fu(t); };
});

// ---------- 6a · pasarte (rojo) ----------
M.escena('pasarte', P('estudio', 'lo') - .1, { tr: 'glitch', tema: 'rojo', empuje: 0 }, (el) => {
  const t0 = P('estudio', 'lo') - .1, tP = P('estudio', 'pasarte'); const S = escTinaco(M.piezas(), { t0, tP, rojo: true }); const ctx = capa2D(el); sombras(el);
  const tit = M.titular(el, 'estudio', [{ txt: 'LO QUE SÍ CAMBIA', tam: 112 }, { txt: 'ES !PASARTE!', tam: 190 }], { top: 200 });
  M.sfx(tP - .2, 'caida', -8, { d: .6 }); M.sfx(tP + .2, 'alerta', -12); M.golpe(tP, 16);
  return (t) => { S.camara(t); M.pinta3D(ctx, t, [{ E: S.E, actualiza: S.act }], { bloom: .55 }); tit(t); };
});

// ---------- 6b · estudio con futbolistas: futbolito ----------
M.escena('estudio', P('estudio', 'en') - .15, { tr: 'latigo', tema: 'rojo', empuje: 0 }, (el) => {
  const t0 = P('estudio', 'en') - .15, tDi = P('estudio', 'diez'), tV = P('estudio', 'vez'), tMa = P('estudio', 'más'), tDr = P('estudio', 'diarrea'), tCo = P('estudio', 'con', 3); const S = escFutbolito(M.piezas(), { t0, tDi, tMa }); const ctx = capa2D(el); sombras(el);
  const tit = M.titular(el, 'estudio', [{ txt: 'ESTUDIO CON', tam: 120 }, { txt: '*FUTBOLISTAS*', tam: 170 }], { top: 200, desde: P('estudio', 'estudio') - .05, sale: tDi - .3 }), tit2 = M.titular(el, 'estudio', [{ txt: '!10! !GRAMOS!', tam: 185 }, { txt: 'DE UNA SOLA VEZ', tam: 112 }], { top: 200, desde: tDi - .05, sale: tMa - .3 }), tit3 = M.titular(el, 'estudio', [{ txt: 'MÁS DE LA !MITAD!', tam: 128 }, { txt: 'TUVO !DIARREA!', tam: 150 }], { top: 200, desde: tMa - .05 });
  M.sfx(tDi, 'golpe', -6); M.sfx(tMa - .05, 'rodar', -10, { d: .7 }); M.sfx(tMa + .5, 'error', -10); M.golpe(tMa + .45, 12); M.sfx(tDr, 'boing', -12);
  return (t) => { S.camara(t); M.pinta3D(ctx, t, [{ E: S.E, actualiza: S.act }], { bloom: .45 }); tit(t); tit2(t); tit3(t); };
});
// ---------- 6c · con tomas de 5 g: torres de papel ----------
M.escena('mitad', P('estudio', 'con', 3) - .15, { tr: 'latigo', tema: 'lima', empuje: 0 }, (el) => {
  const t0 = P('estudio', 'con', 3) - .15, tCi = P('estudio', 'cinco'), tMi = P('estudio', 'mitad', 2); const S = escRollos(M.piezas(), { t0, tCi }); const ctx = capa2D(el); sombras(el);
  const tit = M.titular(el, 'estudio', [{ txt: 'CON *5* *GRAMOS*', tam: 140 }, { txt: 'FUE LA *MITAD*', tam: 160 }], { top: 200, desde: t0 + .1 });
  const a = tag(el, '10 <span class="min">g</span>&nbsp;DE GOLPE', t0 + .12, { x: 300, y: 1222, tam: 48, tipo: 'rojo' }), b = tag(el, '5 <span class="min">g</span>&nbsp;POR TOMA', tCi - .1, { x: 780, y: 1222, tam: 48 });
  const n = [[300, '55.6%', 'r', t0 + .6, 'rojo'], [780, '28.6%', 'l', tCi + .32, 'lima']].map(([x, v, , tt, c]) => { const e = nodo(el, `<div class="num ${c}" style="position:absolute;left:${x}px;top:0;font-size:120px;transform-origin:0 0;text-shadow:0 8px 30px rgba(0,0,0,.8)">${v}</div>`); return (t) => { const q = entra(t, tt, { desde: .6 }); e.style.top = S.cima(x < 540 ? 0 : 1, t) + 'px'; ver(e, q.o, `scale(${q.s.toFixed(3)}) translate(-50%,-100%)`); }; });
  const fu = fuente(el, 'Personas con diarrea en 28 días · placebo: 35.0 % · 59 futbolistas<br>Ostojic y Ahmetovic, 2008 · Research in Sports Medicine', { y: 1490, t0: t0 + .2 });
  for (let i = 0; i < 6; i++) { M.sfx(t0 + .1 + i * .06, 'tic', -14); M.sfx(tCi - .15 + i * .06, 'tic', -12); } M.sfx(tMi, 'check', -8);
  return (t) => { S.camara(t); M.pinta3D(ctx, t, [{ E: S.E, actualiza: S.act }], { bloom: .45 }); tit(t); a(t); b(t); n.forEach((f) => f(t)); fu(t); };
});

// ---------- 7 · la toma: scoop de 5 g, agua y comida ----------
M.escena('toma', M.ini('toma'), { tr: 'barra', tema: 'lima', empuje: 0 }, (el) => {
  const t0 = M.ini('toma'), tSc = P('toma', 'scoop'), tCr = P('toma', 'creatina'), tCi = P('toma', 'cinco'), tAg = P('toma', 'agua'), tY = P('toma', 'y'), tPe = P('toma', 'pesada'), tTo = P('toma', 'tómala'), tCo = P('toma', 'comida');
  const S = escToma(M.piezas(), { t0, tSc, tCr, tCi, tAg, tY, tTo, tCo }); const ctx = capa2D(el); sombras(el);
  const tit = M.titular(el, 'toma', [{ txt: '1 *SCOOP*', tam: 200 }], { top: 215, desde: P('toma', 'un') - .05, sale: tCr - .3 }), tit2 = M.titular(el, 'toma', [{ txt: 'CREATINA', tam: 150 }, { txt: '*MONOHIDRATADA*', tam: 104 }], { top: 205, desde: tCr - .05, sale: tCi - .3 }), tit3 = M.titular(el, 'toma', [{ txt: '*5* *GRAMOS,*', tam: 185 }, { txt: 'CON *AGUA*', tam: 150 }], { top: 200, desde: tCi - .05, sale: tY - .25 }), tit4 = M.titular(el, 'toma', [{ txt: '¿EN AYUNAS', tam: 130 }, { txt: 'TE CAE !PESADA?!', tam: 130 }], { top: 205, desde: P('toma', 'si') - .05, sale: tTo - .3 }), tit5 = M.titular(el, 'toma', [{ txt: 'TÓMALA CON', tam: 130 }, { txt: '*COMIDA*', tam: 200 }], { top: 195, desde: tTo - .05 });
  M.leyenda(tCr, { hasta0: M.ini('balanza') }); M.sfx(tCr - .25, 'whoosh', -10); M.sfx(tCr + .1, 'impacto', -9); M.golpe(tCr + .1, 9); M.sfx(tCi + .3, 'agua', -12, { d: 1.3 }); M.sfx(tAg + .2, 'burbujas', -14, { d: .8 }); for (let i = 0; i < 3; i++) M.sfx(tTo - .1 + i * .17, 'pop', -9);
  return (t) => { S.camara(t); M.pinta3D(ctx, t, [{ E: S.E, actualiza: S.act }], { bloom: .55 }); tit(t); tit2(t); tit3(t); tit4(t); tit5(t); };
});

// ---------- 8 · podio ----------
M.escena('podio', M.ini('podio'), { tr: 'latigo', tema: 'lima', empuje: 0 }, (el) => {
  const t0 = M.ini('podio'), tA = P('podio', 'ayunas'), tC = P('podio', 'comida'), tG = P('podio', 'gana', 2), tT = P('podio', 'todos'); const S = escPodio(M.piezas(), { t0, tA, tC, tG, tT }); const ctx = capa2D(el); sombras(el);
  const tit = M.titular(el, 'podio', [{ txt: 'NO GANA *AYUNAS*', tam: 135 }, { txt: 'NI *COMIDA*', tam: 150 }], { top: 200, sale: tG - .36 }), tit2 = M.titular(el, 'podio', [{ txt: 'GANA LA DE', tam: 120 }, { txt: '*TODOS* *LOS* *DÍAS*', tam: 156 }], { top: 200, desde: tG - .05 });
  const a = tag(el, 'AYUNAS', t0 + .25, { x: 215, y: 830, tam: 52, sale: tG - .1 }), b = tag(el, 'COMIDA', t0 + .35, { x: 865, y: 830, tam: 52, tipo: 'plata', sale: tG - .1 });
  M.sfx(tA + .1, 'error', -14); M.sfx(tC + .1, 'error', -14); M.sfx(tG - .3, 'subida', -8, { d: .5 }); M.sfx(tG + .15, 'impacto', -7); M.golpe(tG + .15, 14); for (let i = 0; i < 14; i++) M.sfx(lerp(tT - .15, tT + .75, i / 13), 'tic', -14); M.sfx(tT + .8, 'check', -7); M.chispas(tG + .2, 540, 820, { n: 60, v: 1500, vida: 1 });
  return (t) => { S.camara(t); M.pinta3D(ctx, t, [{ E: S.E, actualiza: S.act }], { bloom: .55 }); tit(t); tit2(t); a(t); b(t); };
});

// ---------- 9 · cierre: el amigo del cronómetro ----------
M.escena('cierre', M.ini('cierre'), { tr: 'zoom', tema: 'lima', empuje: 0, subs: false }, (el) => {
  const t0 = M.ini('cierre'), tMa = P('cierre', 'mándaselo'), tTo = P('cierre', 'toma'), tCr = P('cierre', 'creatina'), tCo = P('cierre', 'cronómetro'), tMn = P('cierre', 'mano'); const S = escAmigo(M.piezas(), { t0, tTo, tCr, tCo, tMn, fin: M.DUR }); const ctx = capa2D(el); sombras(el);
  const tit = M.titular(el, 'cierre', [{ txt: 'AL AMIGO QUE LA TOMA', tam: 92 }, { txt: 'CON *CRONÓMETRO*', tam: 140 }], { top: 205, desde: P('cierre', 'amigo') - .05 });
  const cta = nodo(el, `<div class="abs" style="left:140px;width:800px;top:1310px;height:170px;border-radius:85px;background:#D4FF3F;display:flex;align-items:center;gap:26px;padding:0 50px;box-shadow:0 0 0 10px rgba(212,255,63,.18),0 0 70px rgba(212,255,63,.5);transform-origin:50% 50%">${icono('compartir', { tam: 104, color: '#0B0B0B', grosor: 8, brillo: false })}<div class="bc" style="font-size:72px;line-height:.92;color:#0B0B0B">MÁNDASELO<div style="font-size:40px;letter-spacing:.02em;opacity:.75">Y QUE LE BAJE DOS RAYITAS</div></div></div>`);
  M.sfx(tMa, 'pop', -6); for (let i = 0; i < 9; i++) M.sfx(t0 + .3 + i * .33, 'tic', -13, { f: i % 2 ? 2100 : 2700 }); M.sfx(tMn + .05, 'clic', -4); M.sfx(tMn + .3, 'nitro', -14, { d: .5 }); M.sfx(tMa + .7, 'brillo', -12);
  return (t) => { S.camara(t); M.pinta3D(ctx, t, [{ E: S.E, actualiza: S.act }], { bloom: .5 }); tit(t); const a = entra(t, tMa - .05, { desde: .5, d: .35 }); ver(cta, a.o, `scale(${(a.s * (1 + .035 * Math.max(0, Math.sin((t - tMa) * 5)))).toFixed(3)})`); };
});

M.arrancar();
