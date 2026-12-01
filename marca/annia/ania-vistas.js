// Doctora Ania de perfil y de espaldas, en el mismo estilo que su dibujo original de frente.
// Requiere ania.js. Uso: Ania.perfil(svgPadre).pose({...}).place(x, y, escala)   (mira hacia la derecha;
// para mirar a la izquierda, place(x, y, -escala)). Ania.espalda(svgPadre).pose({...}).place(x, y, escala).
// Mismas medidas de diseño que la vista de frente: (x, y) es el punto entre los pies; altura ≈ 2430.
(() => {
  const U = window.Ania._u;
  const { NS, FUR, FUR2, FUR3, COAT, LINE, LINING, TOP, PANT, PANT2, SHOE, SHOE2, st, MANOS, dir, extremidad, contorno, linea, f1, ANCHO_BRAZO, ANCHO_PIERNA } = U;
  const DARK = '#363636', IRIS = '#7E8A54', MASK = '#7A7873', BLUSH = '#8A7860', PEACH = '#F4C690';
  const COATF = '#DCE3EB', PANTF = '#1B4A8C', FURF = '#7C7874', SHOEF = '#D63E48';
  let uid = 0;

  function resortes() {
    const RS = {}; let dt = null, tPrev = null;
    return {
      tiempo(t) { dt = (t != null && tPrev != null && t > tPrev && t - tPrev < .2) ? t - tPrev : null; if (t != null) tPrev = t; },
      dt: () => dt,
      res(n, meta, f, z) {
        const s = RS[n]; if (!s || dt == null) { RS[n] = { x: meta, v: 0 }; return meta; }
        const w = 2 * Math.PI * f, k = Math.max(1, Math.ceil(dt * 240)), h = dt / k;
        for (let i = 0; i < k; i++) { const a = w * w * (meta - s.x) - 2 * z * w * s.v; s.v += a * h; s.x += s.v * h; }
        return s.x;
      }
    };
  }
  function trazoCola(el, x, y, base, t, amp, lag) {
    const L = 64, P = [[x, y]];
    base.forEach((b, i) => { const a = (b + amp * 9 * Math.sin(t * 2.2 - i * .45) * (i / base.length) - lag * (i / base.length)) * Math.PI / 180; x += Math.cos(a) * L * (i > 8 ? .7 : 1); y += Math.sin(a) * L * (i > 8 ? .7 : 1); P.push([x, y]); });
    let d = `M${f1(P[0][0])},${f1(P[0][1])}`;
    for (let i = 0; i < P.length - 1; i++) { const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)]; d += ` C${f1(p1[0] + (p2[0] - p0[0]) / 6)},${f1(p1[1] + (p2[1] - p0[1]) / 6)} ${f1(p2[0] - (p3[0] - p1[0]) / 6)},${f1(p2[1] - (p3[1] - p1[1]) / 6)} ${f1(p2[0])},${f1(p2[1])}`; }
    el.querySelectorAll('path').forEach(p => p.setAttribute('d', d));
  }
  const COLA = (cls = 'cola') => `<g class="${cls}"><path fill="none" stroke="${FUR2}" stroke-width="52" stroke-linecap="round" stroke-linejoin="round"/><path fill="none" stroke="${FUR}" stroke-width="38" stroke-linecap="round" stroke-linejoin="round"/></g>`;

  // Brazo con manga curva; lejos = tonos en sombra (lado lejano del perfil).
  function brazoSVG(lejos = false) {
    const g = document.createElementNS(NS, 'g');
    g.innerHTML = `<path class="manga" fill="${lejos ? COATF : COAT}" ${st()}/><path class="forro" fill="none" stroke="${LINING}" stroke-width="11" stroke-linecap="round" opacity="${lejos ? .4 : .7}"/><path class="puno" fill="none" ${st(4)}/>
      <g class="mano"${lejos ? ' opacity=".88"' : ''}>${Object.entries(MANOS).filter(([k]) => k !== 'bolsa').map(([k, v]) => `<g data-m="${k}" style="display:none">${v}</g>`).join('')}</g>`;
    return g;
  }
  function dibujaBrazo(g, R, n, s, e, h, m, cache) {
    s = R.res('s' + n, s, 3.2, .55); e = R.res('e' + n, e, 3.6, .5); h = R.res('h' + n, h, 4, .55);
    const d1 = dir(s), d2 = dir(s + e), E = [d1[0] * 320, d1[1] * 320], W = [E[0] + d2[0] * 290, E[1] + d2[1] * 290];
    const C = extremidad([0, 0], E, W, 320, 290);
    g.querySelector('.manga').setAttribute('d', contorno(C, ANCHO_BRAZO));
    g.querySelector('.forro').setAttribute('d', linea(C, .05, .86, u => ANCHO_BRAZO(u) * .5));
    const cu = C.find(c => c.u >= .9) || C[C.length - 1], wc = ANCHO_BRAZO(cu.u);
    g.querySelector('.puno').setAttribute('d', `M${f1(cu.p[0] - cu.n[0] * wc)},${f1(cu.p[1] - cu.n[1] * wc)} L${f1(cu.p[0] + cu.n[0] * wc)},${f1(cu.p[1] + cu.n[1] * wc)}`);
    const mano = g.querySelector('.mano'); mano.setAttribute('transform', `translate(${f1(W[0])} ${f1(W[1])}) rotate(${h.toFixed(2)}) scale(1.28)`);
    if (cache['m' + n] !== m) { cache['m' + n] = m; mano.querySelectorAll('[data-m]').forEach(x => x.style.display = x.dataset.m === m ? '' : 'none'); }
  }
  // Pierna con pantalón curvo y tenis; perfil: el tenis apunta hacia +x.
  const TENIS_PERFIL = (c1, c2) => `<path d="M-46,-12 C-70,10 -74,56 -66,84 L150,84 C162,60 154,34 126,22 C86,10 40,-6 6,-16Z" fill="${c1}"/><path d="M-50,-8 C-68,14 -72,50 -66,70 L-18,70 C-22,40 -18,10 -8,-12Z" fill="${c2}"/><path d="M-68,64 L156,64 L152,88 L-66,88Z" fill="${c2}"/><path d="M30,2 L46,14 M52,8 L68,20 M74,14 L90,26" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".8"/>`;
  const TENIS_FRENTE = `<path d="M-58,-10 C-80,20 -92,60 -86,96 L80,96 C86,60 76,20 56,-10 C30,-24 -30,-24 -58,-10Z" fill="${SHOE}"/><path d="M34,-16 C60,8 74,46 70,84 L80,96 C86,60 76,20 56,-10Z" fill="${SHOE2}"/><path d="M-88,72 L82,72 L80,98 L-86,98Z" fill="${SHOE2}"/>`;
  function piernaSVG(lejos, zapato) {
    const g = document.createElementNS(NS, 'g');
    g.innerHTML = `<path class="pant" fill="${lejos ? PANTF : PANT}"/><path class="somb" fill="none" stroke="${lejos ? '#173F78' : PANT2}" stroke-width="30" stroke-linecap="round" opacity=".9"/><g class="zap">${zapato}</g>`;
    return g;
  }
  function dibujaPierna(g, R, n, hh, k, m, pie = .35, extra = 0) {
    hh = R.res('ph' + n, hh, 4.5, .7); k = R.res('pk' + n, k, 4.5, .7); m = R.res('pm' + n, m ?? 1, 4.5, .7);
    const d1 = dir(hh), d2 = dir(hh + k), K = [d1[0] * 430 * m, d1[1] * 430 * m], A = [K[0] + d2[0] * 430, K[1] + d2[1] * 430];
    const C = extremidad([0, 0], K, A, 430 * m, 430);
    g.querySelector('.pant').setAttribute('d', contorno(C, ANCHO_PIERNA));
    g.querySelector('.somb').setAttribute('d', linea(C, .08, .97, u => ANCHO_PIERNA(u) * .62));
    g.querySelector('.zap').setAttribute('transform', `translate(${f1(A[0])} ${f1(A[1])}) rotate(${((hh + k) * pie + extra).toFixed(2)})`);
  }

  // ---------- cabeza de perfil (mirando a +x); origen = unión con el cuello ----------
  function cabezaPerfil(id) {
    const ojo = {
      abiertos: `<path d="M128,-392 C170,-420 248,-414 282,-376 C276,-336 260,-306 232,-296 C200,-288 160,-302 140,-332 C132,-346 128,-370 128,-392Z" fill="${DARK}"/><path d="M130,-392 L84,-406 L136,-364Z" fill="${DARK}"/>
        <clipPath id="esc${id}"><path d="M148,-380 C186,-402 244,-396 268,-368 C262,-338 248,-316 226,-308 C198,-302 168,-316 154,-338 C148,-352 146,-366 148,-380Z"/></clipPath>
        <path d="M148,-380 C186,-402 244,-396 268,-368 C262,-338 248,-316 226,-308 C198,-302 168,-316 154,-338 C148,-352 146,-366 148,-380Z" fill="#fff"/>
        <g clip-path="url(#esc${id})"><circle cx="234" cy="-344" r="38" fill="${DARK}"/><circle cx="234" cy="-344" r="26" fill="none" stroke="${IRIS}" stroke-width="9"/><circle cx="234" cy="-344" r="14" fill="#1E1E1E"/><ellipse cx="249" cy="-357" rx="10" ry="5" fill="#EDEDED"/></g>
        <path d="M150,-336 C176,-306 214,-300 240,-302" fill="none" stroke="${DARK}" stroke-width="5" stroke-linecap="round"/>`,
      medio: null, cerrados: `<path d="M132,-352 C176,-322 232,-320 280,-344" fill="none" stroke="${DARK}" stroke-width="9" stroke-linecap="round"/><path d="M134,-352 L92,-362" stroke="${DARK}" stroke-width="7" stroke-linecap="round"/><path d="M168,-330 L160,-312 M204,-322 L200,-304 M240,-324 L242,-306" stroke="${DARK}" stroke-width="5" stroke-linecap="round"/>`
    };
    ojo.medio = ojo.abiertos + `<path d="M126,-394 C170,-422 250,-416 284,-376 L284,-346 C240,-332 180,-334 126,-352Z" fill="${MASK}"/><path d="M130,-352 C180,-336 238,-336 282,-348" fill="none" stroke="${DARK}" stroke-width="8" stroke-linecap="round"/>`;
    ojo.guino = ojo.cerrados;
    const boca = [0, 16, 28, 40, 52].map((d, L) => L === 0
      ? `<path d="M322,-246 C326,-226 318,-210 302,-204 C286,-200 272,-206 260,-214 C254,-206 250,-200 244,-202" fill="none" stroke="${DARK}" stroke-width="5" stroke-linecap="round"/>`
      : `<path d="M320,-236 C320,-218 308,-208 292,-208 C278,-208 266,-212 254,-218 C260,${-218 + d * .7} 274,${-206 + d} 292,${-206 + d} C310,${-206 + d} 318,-222 320,-236Z" fill="#4A2424"/><ellipse cx="288" cy="${-207 + d * .78}" rx="${10 + d * .1}" ry="${d * .22}" fill="#E58A8A"/><path d="M322,-246 C326,-230 320,-216 304,-210 C288,-206 270,-210 254,-218" fill="none" stroke="${DARK}" stroke-width="5" stroke-linecap="round"/>`);
    return `<g class="oreja-lejos" transform="translate(70 18)"><path d="M-170,-430 C-180,-540 -170,-630 -132,-700 C-70,-640 -6,-580 34,-500Z" fill="${FURF}"/></g>
      <path d="M-170,-430 C-180,-540 -170,-630 -132,-700 C-70,-640 -6,-580 34,-500Z" fill="${FUR}"/>
      <path d="M-146,-462 C-154,-546 -146,-616 -124,-660 C-86,-610 -48,-566 -22,-500Z" fill="${PEACH}"/><path d="M-142,-468 L-124,-520 L-112,-478 L-92,-532 L-80,-482 L-60,-520 L-50,-480Z" fill="${FUR}"/>
      <path d="M-50,-20 C-150,-70 -235,-170 -235,-300 C-235,-440 -120,-528 25,-528 C160,-528 250,-460 268,-372 C278,-334 300,-306 332,-288 C356,-276 366,-250 356,-230 C346,-212 328,-204 308,-200 C308,-178 296,-156 276,-146 C266,-128 250,-118 232,-116 C196,-110 150,-98 112,-78 C84,-62 64,-36 56,0 L-50,0Z" fill="${FUR}"/>
      <path d="M-20,-70 L-112,-36 L-86,-86 L-178,-88 L-132,-126 L-228,-158 L-172,-186 L-250,-236 L-192,-248 L-232,-300 L-150,-262 L-80,-160Z" fill="${FUR}"/>
      <path d="M-50,-20 C-100,-50 -150,-90 -182,-140 C-120,-112 -60,-74 0,-62 C30,-44 46,-22 56,0Z" fill="${FUR2}" opacity=".8"/>
      <path d="M60,-526 C82,-480 96,-442 106,-410 C80,-440 52,-480 32,-527Z" fill="${MASK}"/>
      <path d="M110,-420 C170,-446 252,-430 286,-384 C292,-350 280,-310 250,-290 C210,-278 150,-298 116,-338 C100,-364 100,-400 110,-420Z" fill="${MASK}" opacity=".85"/>
      <ellipse cx="176" cy="-256" rx="48" ry="26" fill="${BLUSH}" opacity=".75"/>
      <path d="M112,-462 C160,-500 246,-496 292,-454 C250,-470 176,-476 118,-444Z" fill="${DARK}"/>
      <g transform="translate(206 -350) scale(1.22 1.3) translate(-206 350)">${Object.entries(ojo).map(([k, v]) => `<g data-o="${k}" style="display:none">${v}</g>`).join('')}</g>
      <path d="M326,-292 C352,-292 368,-272 360,-252 C352,-238 334,-242 324,-254 C314,-266 314,-290 326,-292Z" fill="${DARK}"/>
      ${boca.map((v, i) => `<g data-b="${i}" style="display:none">${v}</g>`).join('')}
      <path d="M246,-140 C240,-132 232,-132 226,-138" fill="none" stroke="${DARK}" stroke-width="4" stroke-linecap="round"/>
      <path d="M300,-252 C380,-282 462,-298 548,-302 M304,-240 C390,-248 472,-248 566,-238 M300,-228 C380,-214 452,-196 528,-174" fill="none" stroke="${DARK}" stroke-width="3.5" stroke-linecap="round"/>`;
  }

  // ---------- vista de perfil ----------
  Ania.perfil = function (parent) {
    const id = ++uid, R = resortes(), cache = {};
    const root = document.createElementNS(NS, 'g'); parent.appendChild(root);
    const body = document.createElementNS(NS, 'g'); body.setAttribute('transform', 'translate(-850 -2430)'); root.appendChild(body);
    body.innerHTML = `<ellipse class="sombra" cx="860" cy="2426" rx="300" ry="28" fill="#000" opacity=".12"/>
      <g class="brazo-lejos"></g><g class="pierna-lejos"></g>${COLA()}<g class="pierna-cerca"></g>
      <path d="M770,1380 L936,1380 L940,1566 L762,1566Z" fill="${PANT}"/>
      <g class="sup">
        <path d="M795,560 C800,660 795,740 788,812 L918,812 C908,740 900,660 898,560Z" fill="${FUR}"/><path d="M795,600 C800,680 798,750 790,812 L832,812 C828,740 828,680 824,600Z" fill="${FUR2}"/>
        <path d="M800,800 L900,790 C948,850 972,960 960,1080 C950,1180 940,1300 944,1410 L790,1412 C780,1300 770,1150 772,1000 C774,900 784,840 800,800Z" fill="${TOP}"/>
        <path d="M884,792 L938,828 L904,874Z" fill="${FUR}"/>
        <path d="M795,792 C760,816 742,900 738,1000 C734,1150 744,1260 756,1350 C740,1440 716,1520 700,1606 L912,1612 C910,1520 900,1420 906,1340 C918,1240 930,1120 922,1000 C916,920 902,860 878,812 C860,800 830,792 795,792Z" fill="${COAT}" ${st()}/>
        <path d="M878,812 C902,852 914,902 916,962 C896,922 880,882 862,842Z" fill="${COAT}" ${st(4.5)}/><path d="M795,792 C812,770 842,764 872,778 C852,792 822,798 795,802Z" fill="${COAT}" ${st(4)}/>
        <path d="M756,1350 C748,1420 736,1500 728,1606" fill="none" ${st(3)}/>
        <path d="M762,1300 L860,1296 L858,1382 C830,1390 790,1390 764,1382Z" fill="${COAT}" ${st(4)}/>
        <path d="M908,1010 C912,1130 904,1250 904,1350" fill="none" stroke="${LINING}" stroke-width="12" stroke-linecap="round" opacity=".8"/>
        <g class="brazo-cerca"></g>
        <g class="cabeza" transform="translate(850 700) scale(1.1)">${cabezaPerfil(id)}</g>
      </g>`;
    const sup = body.querySelector('.sup'), head = body.querySelector('.cabeza');
    const arms = [brazoSVG(true), brazoSVG(false)]; body.querySelector('.brazo-lejos').appendChild(arms[0]); body.querySelector('.brazo-cerca').appendChild(arms[1]);
    const legs = [piernaSVG(true, TENIS_PERFIL(SHOEF, '#A8343D')), piernaSVG(false, TENIS_PERFIL(SHOE, SHOE2))];
    body.querySelector('.pierna-lejos').appendChild(legs[0]); body.querySelector('.pierna-cerca').appendChild(legs[1]);
    let est = { sway: 0, t: 0, amp: 1 }, xPrev = null;
    const r = {
      g: root,
      // p: { ojos, boca (0..4), tilt, cerca/lejos (brazos: [hombro, codo, mano, ángulo]; negativo = hacia adelante),
      //      pCerca/pLejos ([cadera, rodilla, escala]; negativo = hacia adelante), t, cola, inclina (grados hacia adelante), sombra }
      pose(p = {}) {
        R.tiempo(p.t); const t = p.t || 0;
        const o = p.ojos || 'abiertos', b = p.boca ?? 0;
        if (cache.o !== o) { cache.o = o; head.querySelectorAll('[data-o]').forEach(x => x.style.display = x.dataset.o === o ? '' : 'none'); }
        if (cache.b !== b) { cache.b = b; head.querySelectorAll('[data-b]').forEach(x => x.style.display = +x.dataset.b === b ? '' : 'none'); }
        const tilt = R.res('tilt', p.tilt || 0, 2.2, .42);
        head.setAttribute('transform', `translate(850 700) rotate(${tilt.toFixed(2)}) scale(1.1)`);
        const resp = p.t != null ? (Math.sin(t * 2.1) + 1) / 2 : 0;
        const [s0, e0, m0, h0] = p.lejos || [-4, 10, 'relajada', 0], [s1, e1, m1, h1] = p.cerca || [-4, 10, 'relajada', 0];
        arms[0].setAttribute('transform', `translate(836 ${(872 - resp * 5).toFixed(1)})`); arms[1].setAttribute('transform', `translate(852 ${(880 - resp * 5).toFixed(1)})`);
        dibujaBrazo(arms[0], R, 0, s0, e0, h0, m0, cache); dibujaBrazo(arms[1], R, 1, s1, e1, h1, m1, cache);
        const [a0, k0, q0, x0] = p.pLejos || [0, 2, 1, 0], [a1, k1, q1, x1] = p.pCerca || [0, 2, 1, 0];
        legs[0].setAttribute('transform', 'translate(836 1478)'); legs[1].setAttribute('transform', 'translate(860 1478)');
        dibujaPierna(legs[0], R, 0, a0, k0, q0, .25, x0 || 0); dibujaPierna(legs[1], R, 1, a1, k1, q1, .25, x1 || 0);
        est = { sway: (p.inclina || 0) + (p.t != null ? .5 * Math.sin(t * .9) : 0), t, amp: p.cola ?? 1, resp };
        body.querySelector('.sombra').style.display = p.sombra === false ? 'none' : '';
        return r;
      },
      place(x, y, s = 1, o = 1, rot = 0) {
        const dt = R.dt(), vx = dt && xPrev != null ? Math.abs(x - xPrev) / (Math.abs(s) * dt) : 0; xPrev = x;
        const lean = R.res('lean', Math.min(5, vx * .0018), 1.5, .6);
        sup.setAttribute('transform', `rotate(${(est.sway + lean).toFixed(2)} 850 1480) translate(850 1480) scale(1 ${(1 + .007 * est.resp).toFixed(4)}) translate(-850 -1480)`);
        trazoCola(body.querySelector('.cola'), 748, 1470, [190, 198, 212, 232, 252, 268, 280, 292, 320, 6, 60], est.t, est.amp, R.res('colalag', -lean * 8, 1.2, .35));
        root.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(2)}) scale(${s.toFixed(4)} ${Math.abs(s).toFixed(4)})`);
        root.setAttribute('opacity', Math.max(0, Math.min(1, o)).toFixed(3)); root.style.display = o <= .001 ? 'none' : '';
        return r;
      }
    };
    r.pose();
    return r;
  };
  // Caminata de perfil: fase en ciclos (1 = dos pasos). Devuelve piernas, brazos y rebote.
  Ania.caminarPerfil = (fase) => {
    const a = fase * Math.PI * 2, pierna = ph => { const s = Math.sin(ph), c = Math.cos(ph), cs = Math.cos(ph - .45); return [-24 * s, 5 + 40 * Math.pow(Math.max(0, cs), 1.5), 1, c > 0 ? -10 * c : 5 * s]; };
    const pc = pierna(a), pl = pierna(a + Math.PI), s = Math.sin(a);
    return { pCerca: pc, pLejos: pl, cerca: [22 * s, -14 - 10 * Math.max(0, -s), 'relajada', 18 * s - 8], lejos: [-22 * s, -14 - 10 * Math.max(0, s), 'relajada', -18 * s - 8], bob: -(1 - Math.abs(s)) * 26, inclina: 2.5 };
  };

  // ---------- vista de espaldas ----------
  Ania.espalda = function (parent) {
    const R = resortes(), cache = {};
    const root = document.createElementNS(NS, 'g'); parent.appendChild(root);
    const body = document.createElementNS(NS, 'g'); body.setAttribute('transform', 'translate(-850 -2430)'); root.appendChild(body);
    body.innerHTML = `<ellipse class="sombra" cx="850" cy="2426" rx="330" ry="30" fill="#000" opacity=".12"/>
      <g class="pierna-izq"></g><g class="pierna-der"></g>
      <path d="M716,1380 L944,1380 C952,1440 950,1500 944,1560 C890,1586 770,1586 716,1560 C710,1500 708,1440 716,1380Z" fill="${PANT}"/>
      <g class="sup">
        <g class="brazos"></g>
        <path d="M742,600 C746,660 742,720 728,786 L932,786 C918,720 914,660 918,600Z" fill="${FUR}"/><path d="M742,640 C790,700 870,700 918,640 L928,760 C870,780 790,780 734,760Z" fill="${FUR2}" opacity=".7"/>
        <path d="M728,786 C690,800 650,815 625,830 C600,850 595,880 600,920 C610,1020 640,1110 646,1220 C648,1290 634,1340 620,1400 C604,1470 594,1540 590,1604 L1070,1604 C1066,1540 1056,1470 1040,1400 C1026,1340 1012,1290 1014,1220 C1020,1110 1050,1020 1060,920 C1065,880 1060,850 1035,830 C1010,815 970,800 932,786 C900,772 760,772 728,786Z" fill="${COAT}" ${st()}/>
        <path d="M830,806 L830,1604" fill="none" ${st(3)}/><path d="M716,1228 L944,1228 L944,1270 L716,1270Z" fill="${COAT}" ${st(4)}/><circle cx="740" cy="1249" r="9" fill="#C9D3E3" ${st(3)}/><circle cx="920" cy="1249" r="9" fill="#C9D3E3" ${st(3)}/>
        <path d="M728,786 C780,760 880,760 932,786 C900,806 760,806 728,786Z" fill="${COAT}" ${st(4.5)}/>
        <path d="M650,1250 C660,1350 640,1450 610,1580 M1010,1250 C1000,1350 1020,1450 1050,1580" fill="none" stroke="${LINING}" stroke-width="12" stroke-linecap="round" opacity=".6"/>
        <g class="cabeza">
          <path d="M590,330 C580,220 600,120 640,40 C700,100 750,170 780,240Z" fill="${FUR}"/><path d="M1080,330 C1090,220 1070,110 1030,30 C970,100 920,170 890,240Z" fill="${FUR}"/>
          <path d="M616,300 C612,220 626,150 646,96 M1054,300 C1058,220 1044,150 1024,96" fill="none" stroke="${FUR2}" stroke-width="16" stroke-linecap="round"/>
          <path d="M480,520 L388,556 M486,540 L400,600 M1180,520 L1272,556 M1174,540 L1260,600" fill="none" stroke="${DARK}" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M600,600 C520,560 480,470 490,380 C500,250 620,170 830,165 C1040,170 1160,250 1170,380 C1180,470 1140,560 1060,600 C990,640 900,660 830,660 C760,660 670,640 600,600Z" fill="${FUR}"/>
          <path d="M520,450 L466,486 L500,506 L452,548 L506,556 L476,604 L566,598Z" fill="${FUR}"/><path d="M1140,450 L1194,486 L1160,506 L1208,548 L1154,556 L1184,604 L1094,598Z" fill="${FUR}"/>
          <path d="M700,630 C760,590 900,590 960,630 C900,664 760,664 700,630Z" fill="${FUR2}" opacity=".8"/><path d="M800,170 C812,240 818,300 822,350 C836,300 842,240 852,168Z" fill="${MASK}" opacity=".6"/>
        </g>
      </g>
      ${COLA()}`;
    const sup = body.querySelector('.sup'), head = body.querySelector('.cabeza');
    const legs = [piernaSVG(false, TENIS_FRENTE), piernaSVG(false, TENIS_FRENTE)];
    legs.forEach((L, i) => { L.setAttribute('transform', `translate(${i ? 905 : 755} 1470) scale(${i ? -1 : 1} 1)`); body.querySelector(i ? '.pierna-der' : '.pierna-izq').appendChild(L); });
    const arms = [brazoSVG(false), brazoSVG(false)]; arms.forEach(a => body.querySelector('.brazos').appendChild(a));
    let est = { sway: 0, t: 0, amp: 1, cad: 0, resp: 0 }, xPrev = null;
    const r = {
      g: root,
      // p: { tilt, izq, der (como en la vista de frente; izq = brazo a la izquierda de la pantalla), pIzq, pDer, t, cola, cadera, giro, sombra }
      pose(p = {}) {
        R.tiempo(p.t); const t = p.t || 0;
        const tilt = R.res('tilt', (p.tilt || 0), 2.2, .42); head.setAttribute('transform', `rotate(${tilt.toFixed(2)} 830 640)`);
        const resp = p.t != null ? (Math.sin(t * 2.1) + 1) / 2 : 0;
        [p.izq, p.der].forEach((sp, i) => { const [s, e, m, h] = typeof sp === 'string' ? Ania.BRAZOS[sp] : (sp || Ania.BRAZOS.abajo); arms[i].setAttribute('transform', `translate(${i ? 1036 : 624} ${(862 - resp * 6).toFixed(1)}) scale(${i ? -1 : 1} 1)`); dibujaBrazo(arms[i], R, i, s, e, h, m === 'bolsa' ? 'puno' : m, cache); });
        [p.pIzq, p.pDer].forEach((sp, i) => { const [hh, k, m] = typeof sp === 'string' ? Ania.PIERNAS[sp] : (sp || Ania.PIERNAS.de_pie); dibujaPierna(legs[i], R, i, hh, k, m); });
        est = { sway: (p.giro || 0) + (p.t != null ? 1.1 * Math.sin(t * .9) : 0), t, amp: p.cola ?? 1, cad: p.cadera || 0, resp };
        body.querySelector('.sombra').style.display = p.sombra === false ? 'none' : '';
        return r;
      },
      place(x, y, s = 1, o = 1, rot = 0) {
        const dt = R.dt(), vx = dt && xPrev != null ? (x - xPrev) / (s * dt) : 0; xPrev = x;
        const lean = R.res('lean', Math.max(-5, Math.min(5, vx * .0022)), 1.5, .6);
        sup.setAttribute('transform', `translate(${est.cad.toFixed(1)} 0) rotate(${(est.sway + lean).toFixed(2)} 830 1480) translate(830 1480) scale(1 ${(1 + .007 * est.resp).toFixed(4)}) translate(-830 -1480)`);
        trazoCola(body.querySelector('.cola'), 830, 1560, [100, 76, 40, 4, -28, -58, -80, -96, -114, -150, 160], est.t, est.amp, R.res('colalag', lean * 6, 1.2, .35));
        root.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(2)}) scale(${s.toFixed(4)})`);
        root.setAttribute('opacity', Math.max(0, Math.min(1, o)).toFixed(3)); root.style.display = o <= .001 ? 'none' : '';
        return r;
      }
    };
    r.pose();
    return r;
  };
})();
