// V15 «¿La creatina te hace ver más grande… o te hincha?» (tema nuevo: creatina en mujeres).
import { Motor, nodo, ver, entra, r, cl, lerp, eo, eio, back, azar } from '../../comun/motor.js';
import { silueta, bateria, atleta, lienzo, el as svgEl } from '../../comun/ilustra.js';
import { estudio } from '../../comun/graficas.js';
import { fuente, sello, chipAnim, final } from '../../comun/bloques.js';
import { icono } from '../../comun/iconos.js';

const M = new Motor({ etiqueta: 'MITO 2/3' });
const P = (e, w, n) => M.P(e, w, n), P1 = (e, w, n) => M.P1(e, w, n);
const verTag = (e, t, t0, op = {}) => { const a = entra(t, t0, { desde: 0.7, ...op }); ver(e, a.o, `translateX(-50%) scale(${a.s.toFixed(3)})`); };

// Corte de piel → debajo de la piel → músculo (viewBox 900 × 620). gotas(k): el agua cae y se queda en el músculo.
function corte(padre, { x = 540, y = 820, ancho = 900 } = {}) {
  const s = lienzo(padre, { x, y, ancho, vb: [900, 620], css: 'overflow:visible' }), q = azar(15);
  let burb = '', fib = '';
  for (let i = 0; i < 40; i++) { const rr = 14 + q() * 16; burb += `<circle cx="${(30 + q() * 840).toFixed(0)}" cy="${(64 + q() * 112).toFixed(0)}" r="${rr.toFixed(0)}"/>`; }
  for (let j = 0; j < 6; j++) {
    const yy = 214 + j * 66;
    fib += `<rect class="fb" x="22" y="${yy}" width="856" height="56" rx="28"/>`;
    for (let i = 0; i < 40; i++) fib += `<path d="M${50 + i * 21},${yy + 8} q4,20 0,40" stroke="rgba(0,0,0,.35)" stroke-width="2" fill="none"/>`;
  }
  s.innerHTML = `<defs><clipPath id="corteC"><rect x="0" y="0" width="900" height="620" rx="34"/></clipPath></defs>
    <g clip-path="url(#corteC)">
      <rect x="0" y="0" width="900" height="620" fill="#0F1114"/>
      <rect x="0" y="0" width="900" height="44" fill="url(#gPlataV)"/>
      <rect x="0" y="44" width="900" height="152" fill="#17140F"/>
      <g fill="rgba(255,176,32,.07)" stroke="rgba(255,176,32,.32)" stroke-width="2.5">${burb}</g>
      <g class="fibs" fill="rgba(212,255,63,.07)" stroke="rgba(212,255,63,.55)" stroke-width="2.5">${fib}</g>
      <rect class="banda" x="0" y="44" width="900" height="152" fill="#FF3B30" opacity="0"/>
    </g>
    <rect x="0" y="0" width="900" height="620" rx="34" fill="none" stroke="url(#gPlata)" stroke-width="8"/>
    <text x="26" y="32" font-family="Barlow Condensed" font-weight="800" font-size="30" fill="#0B0B0B" letter-spacing="2">PIEL</text>
    <text x="26" y="184" font-family="Barlow Condensed" font-weight="800" font-size="34" fill="rgba(255,190,90,.9)" letter-spacing="2">DEBAJO DE LA PIEL</text>
    <text x="26" y="604" font-family="Barlow Condensed" font-weight="800" font-size="34" fill="#D4FF3F" letter-spacing="2">DENTRO DEL MÚSCULO</text>
    <g class="gotas"></g>
    <g class="equis" opacity="0" transform="translate(720 120)"><circle r="50" fill="rgba(255,59,48,.2)" stroke="#FF3B30" stroke-width="7" filter="url(#neon)"/>
      <path d="M-22,-22 L22,22 M22,-22 L-22,22" stroke="#fff" stroke-width="9" stroke-linecap="round"/></g>
    <g class="palomita" opacity="0" transform="translate(720 410)"><circle r="56" fill="rgba(212,255,63,.25)" stroke="#D4FF3F" stroke-width="7" filter="url(#neon)"/>
      <path d="M-24,2 L-6,20 L26,-18" stroke="#fff" stroke-width="9" stroke-linecap="round" fill="none"/></g>`;
  const go = s.querySelector('.gotas'), fb = [...s.querySelectorAll('.fb')];
  const G = Array.from({ length: 30 }, () => ({ x: 60 + q() * 560, ty: 230 + q() * 360, f: q(), e: svgEl(go, 'path', { d: 'M0,-16 C7,-5 12,2 12,7 A12,12 0 0 1 -12,7 C-12,2 -7,-5 0,-16Z', fill: 'url(#gAgua)', opacity: 0 }) }));
  return {
    el: s,
    gotas(k, t) {
      for (const g0 of G) {
        const u = cl(k * 1.7 - g0.f * 0.7), yy = lerp(-160, g0.ty, eio(u));
        g0.e.setAttribute('opacity', u > 0 ? '0.95' : '0');
        g0.e.setAttribute('transform', `translate(${(g0.x + 4 * Math.sin(t * 3 + g0.f * 9)).toFixed(1)} ${yy.toFixed(1)}) scale(${(u >= 1 ? 1.25 : 1).toFixed(2)})`);
      }
    },
    musculo(k) { fb.forEach((f, i) => f.setAttribute('fill', `rgba(212,255,63,${(0.07 + 0.3 * cl(k * 1.4 - i * 0.07)).toFixed(3)})`)); },
    equis(k) { const e = s.querySelector('.equis'); e.setAttribute('opacity', k.toFixed(2)); e.setAttribute('transform', `translate(720 120) scale(${lerp(1.8, 1, eo(k)).toFixed(3)})`); s.querySelector('.banda').setAttribute('opacity', (0.14 * k).toFixed(3)); },
    palomita(k) { const e = s.querySelector('.palomita'); e.setAttribute('opacity', k.toFixed(2)); e.setAttribute('transform', `translate(720 410) scale(${lerp(1.8, 1, eo(k)).toFixed(3)})`); },
  };
}

// 1. Gancho: ¿la creatina te hace ver más grande… o te hincha?
M.escena('gancho', 0, { subs: false, luz: 1.15 }, (el) => {
  const tGr = P('gancho', 'grande'), tO = P('gancho', 'o'), tHi = P('gancho', 'hincha');
  const tit = M.titular(el, 'gancho', [{ txt: '¿LA CREATINA TE HACE', tam: 88 }, { txt: 'VER MÁS *GRANDE…*', tam: 124 }, { txt: 'O TE !HINCHA?!', tam: 156 }], { top: 175 });
  const si = silueta(el, { x: 540, y: 1000, alto: 800, tipo: 'mujer' });
  const qm = nodo(el, '<div class="abs num" style="left:790px;top:760px;font-size:210px;color:#FF3B30;text-shadow:0 0 50px rgba(255,59,48,.7)">?</div>');
  M.sfx(0.05, 'brillo', -12); M.sfx(tGr - 0.05, 'subida', -10, { d: 0.5 }); M.sfx(tHi, 'boing', -8); M.golpe(tHi + 0.1, 10);
  return (t) => {
    tit(t);
    ver(si.el, r(t, 0, 0.25), `translateY(${lerp(60, 0, eo(r(t, 0, 0.6))).toFixed(1)}px)`);
    const vol = eo(r(t, tGr - 0.05, tGr + 0.35)) * (1 - eo(r(t, tO, tHi - 0.05)));
    const inf = back(r(t, tHi - 0.05, tHi + 0.45));
    si.forma(inf, vol, t); si.color(t > tHi - 0.05); si.aura(0.25 + 0.3 * vol + 0.3 * cl(inf));
    si.nivel((0.25 + 0.5 * vol + 0.05 * Math.sin(t * 3)) * (1 - cl(inf)), t);
    const a = entra(t, tHi + 0.15, { desde: 2 }); ver(qm, a.o, `scale(${a.s.toFixed(3)}) rotate(${(10 * Math.sin(t * 4)).toFixed(1)}deg)`);
  };
});

// 2. El miedo es verte inflada. Pero el agua se guarda dentro del músculo, no debajo de la piel.
M.escena('agua', M.ini('agua'), { tr: 'latigo', tema: 'azul' }, (el) => {
  const tPe = P('agua', 'pero'), tAg = P('agua', 'agua'), tJa = P('agua', 'jala'), tDe = P('agua', 'dentro'), tMu = P('agua', 'músculo'), tNo = P('agua', 'no'), tPi = P('agua', 'piel');
  const tit = M.titular(el, 'agua', [{ txt: 'EL MIEDO:', tam: 100 }, { txt: 'VERTE !INFLADA!', tam: 140 }], { top: 190, sale: tPe - 0.2 });
  const tg = nodo(el, `<div class="tag" style="left:540px;top:250px;font-size:56px">${icono('gota', { tam: 56, color: '#0B0B0B', grosor: 8, brillo: false })} ¿A DÓNDE VA EL AGUA?</div>`);
  const co = corte(el, { x: 540, y: 820, ancho: 900 });
  const si = nodo(el, `<div class="abs bc" style="left:640px;top:1150px;font-size:50px;color:#D4FF3F;display:flex;align-items:center;gap:12px">${icono('check', { tam: 58, color: '#D4FF3F' })} ADENTRO</div>`);
  const no = nodo(el, `<div class="abs bc" style="left:120px;top:1150px;font-size:50px;color:#FF3B30;display:flex;align-items:center;gap:12px">${icono('cruz', { tam: 58, color: '#FF3B30' })} BAJO LA PIEL</div>`);
  const fu = fuente(el, 'Antonio y cols., 2021 · <b>Journal of the International Society of Sports Nutrition</b>', { y: 1236, t0: tDe });
  M.sfx(tJa - 0.1, 'agua', -10, { d: 1.4 }); M.sfx(tMu, 'check', -8); M.sfx(tNo, 'error', -10);
  return (t) => {
    tit(t); fu(t); verTag(tg, t, tPe - 0.05);
    const a = r(t, tAg - 0.4, tAg); ver(co.el, a, `translateY(${lerp(80, 0, eo(a)).toFixed(1)}px)`);
    co.gotas(r(t, tJa - 0.2, tMu + 0.2), t); co.musculo(r(t, tDe, tMu + 0.6));
    co.palomita(r(t, tMu - 0.05, tMu + 0.25)); co.equis(r(t, tNo - 0.05, tNo + 0.25));
    ver(si, r(t, tMu, tMu + 0.25), null); ver(no, r(t, tNo, tNo + 0.25), null);
    void tPi;
  };
});

// 3. ¿Y verte grande? Años de pesas pesadas y comer de más. 5 gramos al día no lo hacen solos.
M.escena('grande', M.ini('grande'), { tr: 'latigo' }, (el) => {
  const tEs = P('grande', 'eso'), tA = P('grande', 'años'), tPe = P('grande', 'pesas'), tCo = P('grande', 'comer'), t5 = P('grande', '5'), tNo = P('grande', 'no'), tSo = P('grande', 'solos');
  const tit = M.titular(el, 'grande', [{ txt: '¿Y VERTE *GRANDE?*', tam: 130 }], { top: 190 });
  const tarj = (x, ic, t1, t2) => nodo(el, `<div class="panel" style="left:${x}px;top:420px;width:300px;height:330px;text-align:center">
      <div style="margin-top:34px">${icono(ic, { tam: 130, color: '#D4FF3F' })}</div>
      <div class="bc" style="font-size:52px;color:#fff;line-height:.95;margin-top:16px">${t1}<div style="font-size:34px;color:rgba(255,255,255,.6)">${t2}</div></div></div>`);
  const T = [tarj(60, 'calendario', 'AÑOS', 'de constancia'), tarj(390, 'mancuerna', 'PESAS', 'pesadas'), tarj(720, 'plato', 'COMER', 'de más')];
  const anios = nodo(T[0], '<div class="abs num" style="left:0;right:0;top:66px;font-size:64px;color:#0B0B0B;text-align:center"></div>');
  const cu = nodo(el, `<div class="panel" style="left:190px;top:820px;width:700px;height:210px;display:flex;align-items:center;gap:34px;padding:0 50px">
      ${icono('cuchara', { tam: 140, color: '#D4FF3F' })}<div class="num" style="font-size:150px;color:#D4FF3F;line-height:1">5 g</div>
      <div class="bc" style="font-size:52px;color:#fff;line-height:.95">AL<br>DÍA</div></div>`);
  const no = nodo(el, '<div class="tag rojo" style="left:540px;top:1090px;font-size:56px">NO LO HACEN SOLOS</div>');
  [tA, tPe, tCo].forEach((tt) => M.sfx(tt - 0.05, 'pop', -9)); M.sfx(t5 - 0.05, 'golpe', -9); M.sfx(tNo, 'error', -11);
  return (t) => {
    tit(t);
    [tA, tPe, tCo].forEach((tt, i) => { const a = entra(t, tt - 0.12, { desde: 0.6 }); ver(T[i], a.o, `scale(${a.s.toFixed(3)})`); });
    const n = Math.min(5, 1 + Math.floor(Math.max(0, t - tA) * 6)); anios.textContent = t > tA - 0.1 ? String(n) : '';
    const c = entra(t, t5 - 0.1, { desde: 0.7 }); ver(cu, c.o, `scale(${c.s.toFixed(3)})`);
    verTag(no, t, tNo - 0.05);
    void tEs; void tSo;
  };
});

// 4. Revisión de 2021 sobre creatina en la salud de la mujer: esos miedos no tienen base; las mujeres suelen tener menos creatina guardada.
M.escena('revision', M.ini('revision'), { tr: 'barra' }, (el) => {
  const t0 = M.ini('revision'), tRe = P('revision', 'revisión'), tBa = P('revision', 'base'), tSe = P('revision', 'señala'), tNa = P('revision', 'nadie'),
    tMu = P('revision', 'mujeres'), tMe = P('revision', 'menos'), tGu = P('revision', 'guardada'), tHo = P('revision', 'hombres');
  const card = estudio(el, { y: 560, revista: 'NUTRIENTS', anio: '2021', titulo: 'Creatina en la salud de la mujer, a lo largo de la vida', dato: 'El miedo a subir de peso o a efectos adversos: <b>en general, sin base</b>', n: 'Smith-Ryan y cols. · revisión' });
  const tEs = P('revision', 'esos'), tMi = P('revision', 'miedos'), tNo = P('revision', 'no');
  // «Esos miedos»: los dos del inicio, que se tachan en «no tienen base» y reciben el sello encima.
  const hd = nodo(el, '<div class="tag oscuro" style="left:540px;top:868px;font-size:46px">ESOS <span class="rojo">MIEDOS</span></div>');
  const fila = (txt) => nodo(el, `<div class="abs bc" style="left:540px;top:0;transform-origin:0 0;display:flex;align-items:center;gap:20px;padding:12px 44px 10px 30px;border-radius:60px;background:rgba(255,59,48,.12);border:3px solid rgba(255,59,48,.65);font-size:72px;color:#fff;white-space:nowrap">${icono('cruz', { tam: 70, color: '#FF3B30' })}<span>${txt}</span><i style="position:absolute;left:22px;right:22px;top:48%;height:9px;border-radius:5px;background:#D4FF3F;box-shadow:0 0 18px rgba(212,255,63,.75);transform-origin:0 50%;transform:scaleX(0)"></i></div>`);
  const filas = [[fila('VERTE INFLADA'), 1004, tMi], [fila('VERTE GRANDE'), 1126, tMi + 0.25]];
  const se = sello(el, M, { texto: 'SIN BASE', x: 560, y: 1066, t0: tBa, rot: -8, color: 'lima', tam: 120 });
  M.sfx(tEs, 'whoosh', -12); M.sfx(tMi, 'pop', -10); M.sfx(tMi + 0.25, 'pop', -10); M.sfx(tNo, 'trazo', -9);
  const tg = nodo(el, '<div class="tag oscuro" style="left:540px;top:210px;font-size:54px">LO QUE CASI <span class="lima">NADIE CUENTA</span></div>');
  const baM = bateria(el, { x: 330, y: 700, alto: 440 }), baH = bateria(el, { x: 750, y: 700, alto: 440 });
  const etq = (x, ic, txt) => nodo(el, `<div class="abs bc" style="left:${x - 160}px;width:320px;top:940px;text-align:center;font-size:52px;color:#fff">${icono(ic, { tam: 76, color: '#D4FF3F' })}<div>${txt}</div></div>`);
  const eM = etq(330, 'mujer', 'MUJERES'), eH = etq(750, 'hombre', 'HOMBRES');
  const gu = nodo(el, '<div class="tag" style="left:540px;top:1110px;font-size:52px">MENOS CREATINA GUARDADA</div>');
  const il = nodo(el, '<div class="abs bc" style="left:0;right:0;top:470px;text-align:center;font-size:30px;color:rgba(255,255,255,.5);letter-spacing:.1em">ILUSTRATIVO</div>');
  const fu = fuente(el, 'Smith-Ryan y cols., 2021 · <b>Nutrients</b>', { y: 1236, t0: tRe });
  M.sfx(tRe - 0.1, 'papel', -8); M.sfx(tSe, 'whoosh', -10); M.sfx(tSe + 0.2, 'electrico', -12, { d: 0.8 }); M.sfx(tMu, 'pop', -10); M.sfx(tMe, 'caida', -12, { d: 0.6 }); M.sfx(tGu, 'ding', -12);
  return (t) => {
    fu(t);
    const c = r(t, t0, t0 + 0.5), sa = r(t, tSe - 0.2, tSe + 0.2);
    ver(card, cl(c * 3) * (1 - sa), `translateY(calc(-50% + ${(lerp(120, 0, eo(c)) - 160 * eo(sa)).toFixed(1)}px)) rotate(${lerp(-5, 1, eo(c)).toFixed(2)}deg)`);
    se(t, tSe - 0.2);
    verTag(hd, t, tEs, { sale: tSe - 0.2 });
    filas.forEach(([f, y, t1], i) => {
      const a = entra(t, t1 - 0.05, { desde: 0.6, sale: tSe - 0.2 }), k = eo(r(t, tNo + i * 0.15, tNo + i * 0.15 + 0.3));
      ver(f, a.o, `translate(-50%,-50%) translateY(${y}px) scale(${a.s.toFixed(3)})`);
      f.lastElementChild.style.transform = `scaleX(${k.toFixed(3)})`; f.children[1].style.opacity = (1 - 0.45 * k).toFixed(2);
    });
    verTag(tg, t, tSe + 0.15);
    const b = r(t, tSe + 0.1, tSe + 0.4); ver(baM.el, b, null); ver(baH.el, b, null); ver(eM, b, null); ver(eH, b, null); ver(il, b * 0.9, null);
    const llena = eo(r(t, tSe + 0.2, tNa + 0.4)), baja = eo(r(t, tMe - 0.1, tMe + 0.5));
    baM.nivel(lerp(0, 0.85, llena) - 0.27 * baja, 'lima', t); baH.nivel(lerp(0, 0.85, llena), 'lima', t);
    verTag(gu, t, tGu - 0.1);
    void tHo;
  };
});

// 5. En mujeres que empezaban con pesas, la fuerza subió de 20 a 25 % más con creatina que sin ella.
M.escena('fuerza', M.ini('fuerza'), { tr: 'latigo' }, (el) => {
  const tEm = P('fuerza', 'empezaban'), tPe = P('fuerza', 'pesas'), tFu = P('fuerza', 'fuerza'), t20 = P('fuerza', '20'), t25 = P('fuerza', '25'), tMa = P('fuerza', 'más'), tEl = P1('fuerza', 'ella');
  const tg = nodo(el, '<div class="tag oscuro" style="left:540px;top:200px;font-size:52px">MUJERES QUE EMPEZABAN CON <span class="lima">PESAS</span></div>');
  const at = atleta(el, { x: 300, y: 690, alto: 600 });
  const A = chipAnim(el, M, { n: '10', t: 'SEMANAS', sub: 'de pesas', x: 770, y: 520 }, tEm);
  const B = chipAnim(el, M, { n: '19', t: 'MUJERES', sub: 'creatina o placebo', x: 770, y: 700 }, tPe);
  const big = nodo(el, `<div class="abs" style="left:0;right:0;top:990px;text-align:center">
      <div class="num" style="font-size:200px;line-height:.9;color:#D4FF3F;text-shadow:0 0 50px rgba(212,255,63,.5)"></div>
      <div class="bc" style="font-size:52px;color:#fff">MÁS FUERZA <span class="lima">CON CREATINA</span> QUE SIN ELLA</div></div>`);
  const fu = fuente(el, 'Vandenberghe y cols., 1997 · <b>Journal of Applied Physiology</b>', { y: 1236, t0: tEm });
  M.sfx(tPe + 0.2, 'pesa', -8); M.sfx(t20 - 0.2, 'subida', -10, { d: 0.6 }); M.sfx(tMa, 'impacto', -8); M.golpe(tMa, 8);
  return (t) => {
    verTag(tg, t, M.ini('fuerza') + 0.1); A(t); B(t); fu(t);
    ver(at.el, r(t, tEm - 0.4, tEm), null);
    at.pose(t < tPe ? 0 : 0.5 - 0.5 * Math.cos((t - tPe) * 3.2));
    ver(big, r(t, t20 - 0.2, t20 + 0.1), null);
    const a = eo(r(t, t20 - 0.1, t20 + 0.4)), b = eo(r(t, t25 - 0.1, t25 + 0.4));
    big.firstElementChild.textContent = t < t20 - 0.1 ? '' : t < t25 - 0.1 ? `+${Math.round(20 * a)}%` : `+20–${Math.round(lerp(20, 25, b))}%`;
    big.lastElementChild.style.opacity = r(t, tMa - 0.1, tMa + 0.2).toFixed(2);
    void tFu; void tEl;
  };
});

// 6. Producto y cierre.
final(M, {
  titulo: ['SIN MIEDO', 'MONOHIDRATADA'],
  chips: [
    { w: 'monohidratada', n: '', t: 'MONOHIDRATADA', sub: 'la forma más estudiada', icon: 'matraz' },
    { w: 'cm', n: '5 g', t: 'AL DÍA', sub: 'sin sabor', icon: 'cuchara' },
    { w: 'ingrediente', n: '1', t: 'INGREDIENTE', sub: 'nada más' },
    { w: '99.5', n: '99.5%', t: 'PUREZA', sub: 'HPLC, por lote' },
  ],
  cta: { icono: 'comentar', texto: 'ETIQUETA', sub: 'A LA AMIGA QUE LE TIENE MIEDO' },
});

M.arrancar();
