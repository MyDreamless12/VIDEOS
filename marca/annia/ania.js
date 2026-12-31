// Doctora Ania articulada: cabeza original del diseñador (ojos y bocas para hablar) + cuerpo vectorial animable.
// Uso: const a = Ania(svgPadre, { sprites: 'ruta/a/marca/annia/sprites/' }); a.pose({...}); a.place(x, y, escala)
// Medidas de diseño = píxeles del sprite pose3 (1720 × 2480). (x, y) en place() es el punto entre los pies.
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const FUR = '#928F8B', FUR2 = '#807C78', FUR3 = '#726F6D', COAT = '#F4F6F8', LINE = '#4E4E4E', LINING = '#CCDCED';
  const TOP = '#4680CE', TOP2 = '#3A6FB6', PANT = '#245AA8', PANT2 = '#1C5292', PANTL = '#163A70', SHOE = '#FC4E56', SHOE2 = '#BE3C46', GREY = '#D2D6DA';
  const st = (w = 5) => `stroke="${LINE}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const OJOS = ['abiertos', 'medio', 'cerrados', 'guino'];

  const PIN = (s = 1) => `<g transform="scale(${s})"><path d="M0,26 C-14,10 -22,0 -22,-10 C-22,-23 -12,-32 0,-32 C12,-32 22,-23 22,-10 C22,0 14,10 0,26Z" fill="#FC4E56"/><path d="M0,26 C8,14 16,4 20,-6 C10,6 -6,8 -18,4 C-12,12 -6,18 0,26Z" fill="#245AA8"/><rect x="-3.5" y="-22" width="7" height="20" rx="2" fill="#fff"/><rect x="-10" y="-15.5" width="20" height="7" rx="2" fill="#fff"/></g>`;
  const BOLSA = `<path d="M-120,40 L120,30 L132,330 L-108,342Z" fill="${GREY}"/><path d="M-62,60 C-62,30 62,26 62,56 C62,80 -62,86 -62,60Z" fill="#fff"/><g transform="translate(6 170)">${PIN(1.9)}</g>
    <text x="10" y="262" font-size="34" font-weight="800" fill="#245AA8" text-anchor="middle" font-family="Inter,sans-serif">Farmacias</text><text x="10" y="294" font-size="34" font-weight="800" fill="#245AA8" text-anchor="middle" font-family="Inter,sans-serif">24 horas</text><text x="10" y="326" font-size="34" font-weight="800" fill="#4680CE" text-anchor="middle" font-family="Inter,sans-serif">Contigo</text>`;

  // Patitas en el estilo de los dibujos originales: dedos redondeados, uñitas oscuras, almohadillas y contorno fino.
  // Marco local: origen en la muñeca, +y hacia la punta de los dedos.
  const silueta = (formas, encima = '') => `<g fill="${LINE}" stroke="${LINE}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round">${formas}</g><g fill="${FUR}">${formas}</g>${encima}`;
  const cap = (x, y, a, L, r) => `<rect x="${-r}" y="0" width="${2 * r}" height="${L}" rx="${r}" transform="translate(${x} ${y}) rotate(${a})"/>`;
  const una = (x, y, a, L) => `<path d="M-3.4,-3 L0,8 L3.4,-3Z" fill="#3A3A3A" transform="translate(${x} ${y}) rotate(${a}) translate(0 ${L - 2})"/>`;
  const yema = (x, y, a, L) => `<ellipse cx="0" cy="${L - 10}" rx="6.5" ry="6" fill="${FUR3}" transform="translate(${x} ${y}) rotate(${a})"/>`;
  // ---------- manos articuladas ----------
  const cl01 = v => Math.max(0, Math.min(1, v));
  // Cada mano es un conjunto de números (palma, 4 dedos y pulgar), calcados de las patitas dibujadas en el estilo de los originales. Al cambiar de mano cada
  // número viaja con un resorte: los dedos se doblan o se estiran poco a poco, en vez de cambiar de dibujo de golpe.
  //   w, yb: medio ancho y fondo de la palma · d: 4 dedos [x, y, ángulo, largo, grosor, estirado 0..1] (de izquierda a derecha)
  //   p: pulgar [x, y, ángulo, largo, grosor, estirado 0..1, al frente 0..1] · pad: almohadilla de la palma
  //   ray: rayitas entre dedos doblados · nud: línea de los nudillos · bolsa: lleva la bolsa de la farmacia
  const MANOS_P = {
    abierta: { w: 36, yb: 74, d: [[-26, 62, 16, 44, 10.5, 1], [-9, 66, 5, 52, 10.5, 1], [9, 66, -5, 52, 10.5, 1], [26, 62, -16, 44, 10.5, 1]], p: [-34, 24, 58, 40, 11, 1, 0], pad: 1 },
    suave: { w: 36, yb: 72, d: [[-25, 58, 9, 36, 11, .55], [-9, 60, 3, 41, 11, .5], [8, 60, -3, 39, 11, .45], [24, 58, -9, 32, 11, .4]], p: [-33, 22, 46, 36, 11, .8, 0], pad: .3, ray: .35, nud: .3 },
    relajada: { w: 35, yb: 84, d: [[-20, 60, 3, 42, 11, .2], [-6, 64, 1, 44, 11, .2], [8, 64, -1, 44, 11, .2], [21, 60, -3, 41, 11, .2]], p: [30, 22, -22, 40, 10, .6, 0], ray: .8 },
    puno: { w: 38, yb: 60, d: [[-24, 51.5, 0, 25, 12.5, 0], [-8, 51.5, 0, 25, 12.5, 0], [8, 51.5, 0, 25, 12.5, 0], [24, 51.5, 0, 25, 12.5, 0]], p: [-40, 19, -90, 58, 15, .2, 1], ray: 1, nud: 1 },
    senala: { w: 36, yb: 56, d: [[-20, 36, 0, 96, 11, 1], [-2, 48.5, 0, 23, 11.5, 0], [14, 48.5, 0, 23, 11.5, 0], [28, 48.5, 0, 23, 11.5, 0]], p: [-35, 2, -24, 42, 9, 0, .5], ray: 1, nud: .8 },
    pulgar: { w: 37, yb: 70, d: [[-26, 53.5, 0, 26, 9.5, 0], [-10, 59.5, 0, 26, 9.5, 0], [6, 59.5, 0, 26, 9.5, 0], [22, 53.5, 0, 26, 9.5, 0]], p: [24, 16, -90, 56, 12.5, 1, 0], ray: 1 },
    dos: { w: 36, yb: 56, d: [[-22, 40, 12, 84, 11, 1], [-5, 40, -2, 90, 11, 1], [12, 48.5, 0, 23, 11.5, 0], [27, 48.5, 0, 23, 11.5, 0]], p: [0, 28, -82, 40, 11, .3, 1], ray: 1, nud: .6 },
    tres: { w: 36, yb: 58, d: [[-24, 40, 14, 80, 10.5, 1], [-8, 40, 3, 88, 10.5, 1], [8, 40, -6, 84, 10.5, 1], [25, 48.5, 0, 23, 11.5, 0]], p: [12, 30, -82, 30, 10, .3, 1], ray: 1, nud: .4 },
    cuatro: { w: 36, yb: 74, d: [[-26, 62, 16, 44, 10.5, 1], [-9, 66, 5, 52, 10.5, 1], [9, 66, -5, 52, 10.5, 1], [26, 62, -16, 44, 10.5, 1]], p: [-14, 30, -78, 36, 11, .3, 1], pad: .3 }
  };
  MANOS_P.uno = MANOS_P.senala; MANOS_P.cinco = MANOS_P.abierta; MANOS_P.bolsa = { ...MANOS_P.puno, bolsa: 1 };
  // Dibujo de una mano con los números q (mismo estilo: silueta con contorno, yemas, uñitas, rayitas y almohadilla).
  function dibujoMano(q) {
    const palma = `<path d="M${-q.w},-5 C${-q.w - 6},20 ${-q.w - 6},${q.yb - 18} ${-q.w + 6},${q.yb} C${-q.w * .4},${q.yb + 8} ${q.w * .4},${q.yb + 8} ${q.w - 6},${q.yb} C${q.w + 6},${q.yb - 18} ${q.w + 6},20 ${q.w},-5 C${q.w * .55},-13 ${-q.w * .55},-13 ${-q.w},-5Z"/>`;
    const P = q.p, fr = cl01(P[6]), dedos = q.d.map(d => cap(d[0], d[1], d[2], d[3], d[4])).join('');
    let det = '';
    if (q.pad > .02) det += `<path d="M0,30 C14,30 24,40 24,52 C24,64 14,68 0,64 C-14,68 -24,64 -24,52 C-24,40 -14,30 0,30Z" fill="${FUR3}" opacity="${cl01(q.pad).toFixed(2)}"/>`;
    det += `<path d="M24,0 C30,20 30,42 26,58 C34,44 36,20 32,-2Z" fill="${FUR2}" opacity="${(.7 * (1 - cl01(q.pad))).toFixed(2)}"/>`;
    for (let j = 0; j < 3; j++) {   // rayitas entre dedos doblados
      const a = q.d[j], b = q.d[j + 1], o = (q.ray || 0) * (1 - Math.max(a[5], b[5]));
      if (o < .03) continue;
      const x = (a[0] + b[0]) / 2, y1 = Math.min(a[1] + a[3], b[1] + b[3]) - 3;
      det += `<path d="M${x.toFixed(1)},${(y1 - 28).toFixed(1)} L${x.toFixed(1)},${y1.toFixed(1)}" fill="none" stroke="${FUR3}" stroke-width="3.5" stroke-linecap="round" opacity="${o.toFixed(2)}"/>`;
    }
    const dob = q.d.filter(d => d[5] < .5);
    if ((q.nud || 0) > .03 && dob.length) {   // línea de los nudillos sobre los dedos doblados
      const x0 = Math.min(...dob.map(d => d[0])) - 10, x1 = Math.max(...dob.map(d => d[0])) + 10, y0 = Math.min(...dob.map(d => d[1])) - 13;
      det += `<path d="M${x0.toFixed(1)},${y0.toFixed(1)} C${(x0 + (x1 - x0) * .33).toFixed(1)},${(y0 + 8).toFixed(1)} ${(x0 + (x1 - x0) * .66).toFixed(1)},${(y0 + 8).toFixed(1)} ${x1.toFixed(1)},${y0.toFixed(1)}" fill="none" stroke="${FUR3}" stroke-width="3" stroke-linecap="round" opacity="${cl01(q.nud).toFixed(2)}"/>`;
    }
    for (const d of q.d) if (d[5] > .03) det += `<g opacity="${cl01(d[5]).toFixed(2)}">${yema(d[0], d[1], d[2], d[3])}${una(d[0], d[1], d[2], d[3])}</g>`;
    let encima = '';
    const pulgar = cap(P[0], P[1], P[2], P[3], P[4]), pdet = P[5] > .03 ? `<g opacity="${cl01(P[5]).toFixed(2)}">${yema(P[0], P[1], P[2], P[3])}${una(P[0], P[1], P[2], P[3])}</g>` : '';
    if (fr > .03) encima = `<g opacity="${fr.toFixed(2)}"><g fill="${FUR}" stroke="${LINE}" stroke-width="3.5" stroke-linejoin="round">${pulgar}</g>${pdet}</g>`;
    return silueta(palma + dedos + (fr < .97 ? pulgar : ''), det + (fr < .5 ? pdet : '')) + encima;
  }
  // ---------- utilidades de curvas ----------
  const dir = a => { const r = a * Math.PI / 180; return [-Math.sin(r), Math.cos(r)]; };
  function hermite(P0, T0, P1, T1, n, out, u0, u1) {
    for (let i = 0; i <= n; i++) {
      if (out.length && i === 0) continue;
      const s = i / n, s2 = s * s, s3 = s2 * s;
      const h00 = 2 * s3 - 3 * s2 + 1, h10 = s3 - 2 * s2 + s, h01 = -2 * s3 + 3 * s2, h11 = s3 - s2;
      const d00 = 6 * s2 - 6 * s, d10 = 3 * s2 - 4 * s + 1, d01 = -6 * s2 + 6 * s, d11 = 3 * s2 - 2 * s;
      const p = [h00 * P0[0] + h10 * T0[0] + h01 * P1[0] + h11 * T1[0], h00 * P0[1] + h10 * T0[1] + h01 * P1[1] + h11 * T1[1]];
      let t = [d00 * P0[0] + d10 * T0[0] + d01 * P1[0] + d11 * T1[0], d00 * P0[1] + d10 * T0[1] + d01 * P1[1] + d11 * T1[1]];
      const L = Math.hypot(t[0], t[1]) || 1; t = [t[0] / L, t[1] / L];
      out.push({ p, t, n: [-t[1], t[0]], u: u0 + (u1 - u0) * s });
    }
  }
  // Curva suave que pasa por la raíz, la articulación y el extremo (sin bisagra visible).
  function extremidad(S, E, W, L1, L2, n = 12) {
    const T0 = [(E[0] - S[0]) * .9, (E[1] - S[1]) * .9], T1 = [(W[0] - S[0]) * .5, (W[1] - S[1]) * .5], T2 = [(W[0] - E[0]) * .9, (W[1] - E[1]) * .9];
    const out = [], k = L1 / (L1 + L2);
    hermite(S, T0, E, T1, n, out, 0, k); hermite(E, T1, W, T2, n, out, k, 1);
    return out;
  }
  const f1 = v => v.toFixed(1);
  function contorno(C, ancho, tapa = true) {
    const L = C.map(c => { const w = ancho(c.u); return [c.p[0] + c.n[0] * w, c.p[1] + c.n[1] * w]; });
    const R = C.map(c => { const w = ancho(c.u); return [c.p[0] - c.n[0] * w, c.p[1] - c.n[1] * w]; });
    let d = `M${f1(L[0][0])},${f1(L[0][1])}` + L.slice(1).map(q => ` L${f1(q[0])},${f1(q[1])}`).join('') + R.reverse().map(q => ` L${f1(q[0])},${f1(q[1])}`).join('');
    if (tapa) { const c = C[0], w = ancho(0); for (let i = 1; i < 12; i++) { const ph = Math.PI * (1 - i / 12); d += ` L${f1(c.p[0] + w * (c.n[0] * Math.cos(ph) - c.t[0] * Math.sin(ph)))},${f1(c.p[1] + w * (c.n[1] * Math.cos(ph) - c.t[1] * Math.sin(ph)))}`; } }
    return d + 'Z';
  }
  const linea = (C, u0, u1, off) => { const P = C.filter(c => c.u >= u0 && c.u <= u1); return P.map((c, i) => `${i ? 'L' : 'M'}${f1(c.p[0] + c.n[0] * off(c.u))},${f1(c.p[1] + c.n[1] * off(c.u))}`).join(' '); };
  const lerp = (a, b, u) => a + (b - a) * u;
  const ANCHO_BRAZO = u => u < .5 ? lerp(52, 45, u / .5) : u < .88 ? lerp(45, 38, (u - .5) / .38) : lerp(38, 42, (u - .88) / .12);
  const ANCHO_PIERNA = u => u < .5 ? 54 + 66 * (1 - Math.pow(u / .5, 1.6)) : u < .58 ? lerp(54, 50, (u - .5) / .08) : u < .7 ? lerp(50, 52, (u - .58) / .12) : lerp(52, 31, Math.pow((u - .7) / .3, 1.1));

  function brazo(lado) {
    const g = document.createElementNS(NS, 'g');
    g.innerHTML = `<path class="manga" fill="${COAT}" ${st()}/><path class="forro" fill="none" stroke="${LINING}" stroke-width="11" stroke-linecap="round" opacity=".7"/><path class="puno" fill="none" ${st(4)}/>
      <g class="mano"><g class="mbolsa" style="display:none"><g ${lado < 0 ? 'transform="scale(-1 1)"' : ''}><g transform="translate(0 24)">${BOLSA}</g></g></g><g class="mdib"></g></g>`;
    return g;
  }
  function pierna() {
    const g = document.createElementNS(NS, 'g');
    g.innerHTML = `<path class="pant" fill="${PANT}" stroke="${PANTL}" stroke-width="5" stroke-linejoin="round"/><path class="somb" fill="none" stroke="${PANT2}" stroke-width="30" stroke-linecap="round" opacity=".9"/>
      <g class="zap"><path d="M-62,-12 C-88,18 -100,58 -92,96 L84,96 C92,58 82,18 58,-12 C30,-28 -32,-28 -62,-12Z" fill="${SHOE}" stroke="#9C2E37" stroke-width="5" stroke-linejoin="round"/><path d="M34,-16 C60,8 74,46 70,84 L80,96 C86,60 76,20 56,-10Z" fill="${SHOE2}"/><path d="M-88,72 L82,72 L80,98 L-86,98Z" fill="${SHOE2}"/><path d="M-30,10 L-6,24 M-34,32 L-10,46" stroke="${SHOE2}" stroke-width="9" stroke-linecap="round"/></g>`;
    return g;
  }

  const BRAZOS = {
    abajo: [17, -22, 'relajada', 0], saludo: [95, 75, 'abierta', 182], senalar: [84, 6, 'senala', 90], presenta: [58, 32, 'abierta', 118],
    pulgar: [28, -124, 'pulgar', -96], cadera: [40, -86, 'puno', -40], bolsa: [6, -4, 'bolsa', 0], celebra: [150, 20, 'puno', 172], explica: [24, -128, 'abierta', 172], pensar: [26, -150, 'puno', 170]
  };
  const PIERNAS = { de_pie: [6, -5, 1], paso: [4, -26, .88], sentado: [18, -20, .3], cuclillas: [14, -28, .74], cruzada: [-10, 6, 1] };

  // Orejas en el dibujo original: [recorte de la oreja, recorte un poco más amplio para rellenar la base], pivote.
  const OREJA_I = ['M520,277 L717,195 L790,160 L790,-20 L520,-20Z', 'M520,289 L660,231 L690,207.5 L717,195 L790,160 L790,-20 L520,-20Z'], PIV_I = [660, 225];
  const OREJA_D = ['M830,150 L892,175 L1130,280 L1130,-20 L830,-20Z', 'M830,150 L892,175 L990,218.5 L1010,236 L1130,292 L1130,-20 L830,-20Z'], PIV_D = [980, 212];
  // Base de cada oreja que se queda fija debajo de la oreja que se mueve (la oreja parece doblarse desde su base).
  const BASES = 'M520,277 L717,195 L790,160 L790,122 L717,157 L520,239Z M830,150 L892,175 L1130,280 L1130,242 L892,137 L830,112Z';
  let CONTADOR = 0;
  const CUELLO = 50;   // la cabeza baja 50 unidades sobre el cuerpo: cuello corto como en los dibujos originales
  // Bocas originales (sprites/bocas/), su caja en la cabeza y cuánto abren (para el asentimiento al hablar).
  const BOCAS = ['cerrada', 'dientes', 'dientes-2', 'dientes-chica', 'o', 'lengua-1', 'lengua-2', 'lengua-3', 'abierta', 'abierta-2', 'muy-abierta'];
  const BOCA_CAJA = [600, 440, 960, 660];
  const APERTURA = { cerrada: 0, 'dientes-chica': 1, dientes: 1.5, 'dientes-2': 2, o: 2, 'lengua-1': 1.5, 'lengua-2': 1.5, 'lengua-3': 1.5, abierta: 2.5, 'abierta-2': 3, 'muy-abierta': 4 };
  const BOCA_NUM = ['cerrada', 'lengua-1', 'abierta', 'abierta-2', 'muy-abierta'];
  // Tics de las orejas: momentos fijos, distintos para cada oreja (se ven naturales, no periódicos).
  const TICS = [[], []]; { for (let i = 0; i < 2; i++) { let t = i ? 2.6 : 1.4, k = 0; while (t < 400) { TICS[i].push(t); t += 2.4 + ((k++ * (i ? 1.37 : .83)) % 2.9); } } }
  const tic = (i, t) => { for (const a of TICS[i]) { if (t >= a && t < a + .09) return 1; if (a > t) break; } return 0; };

  window.Ania = function (parent, opts = {}) {
    const SPR = opts.sprites || '../../marca/annia/sprites/';
    const root = document.createElementNS(NS, 'g'); parent.appendChild(root);
    const body = document.createElementNS(NS, 'g'); body.setAttribute('transform', 'translate(-850 -2430)'); root.appendChild(body);
    body.innerHTML = `<ellipse class="sombra" cx="850" cy="2426" rx="330" ry="30" fill="#000" opacity=".12"/>
      <g class="cola"><path class="c1" d="" fill="${FUR}" stroke="#6E6A66" stroke-width="4" stroke-linejoin="round"/><path class="c2" d="" fill="none" stroke="${FUR2}" stroke-width="11" stroke-linecap="round" opacity=".9"/></g>
      <g class="pierna-izq"></g><g class="pierna-der"></g>
      <g class="caderas"><path d="M752,1320 C718,1372 666,1416 648,1482 C660,1520 700,1540 742,1546 C784,1552 812,1560 830,1580 C848,1560 876,1552 918,1546 C960,1540 1000,1520 1012,1482 C994,1416 942,1372 908,1320Z" fill="${PANT}"/><path d="M906,1330 C938,1372 988,1418 1004,1482 C996,1506 980,1522 958,1530 C960,1464 938,1392 906,1330Z" fill="${PANT2}" opacity=".8"/></g>
      <g class="sup">
      <path d="M736,780 C720,900 716,1000 742,1120 C758,1190 768,1240 762,1290 C754,1340 746,1380 742,1414 C800,1430 860,1430 918,1414 C914,1380 906,1340 898,1290 C892,1240 902,1190 918,1120 C944,1000 940,900 924,780Z" fill="${TOP}"/>
      <path d="M904,800 C928,920 926,1030 908,1130 C896,1190 890,1240 896,1290 C902,1340 912,1380 918,1414 C914,1380 906,1340 898,1290 C892,1240 902,1190 918,1120 C944,1000 940,900 924,780Z" fill="${TOP2}"/><path d="M764,1268 C800,1252 860,1252 896,1268" fill="none" stroke="${TOP2}" stroke-width="7" stroke-linecap="round"/>
      <path d="M752,630 C756,680 748,740 732,790 L830,930 L928,790 C912,740 904,680 908,630Z" fill="${FUR}"/>
      <path d="M880,620 C884,690 900,740 932,786 L900,840 C890,770 878,700 868,640Z" fill="${FUR2}"/>
      <path d="M760,800 L830,940 L900,800 L912,830 L830,1000 L748,830Z" fill="${TOP}"/>
      <g class="bata">
        <path d="M728,786 C708,800 690,812 668,828 C640,846 630,876 634,916 C642,1000 668,1100 688,1180 C698,1224 696,1262 684,1310 C660,1370 612,1470 590,1612 C646,1624 692,1618 718,1604 C740,1530 770,1440 796,1380 C792,1250 788,1120 790,1000 C774,930 752,860 728,786Z" fill="${COAT}" ${st()}/>
        <path d="M932,786 C952,800 970,812 992,828 C1020,846 1030,876 1026,916 C1018,1000 992,1100 972,1180 C962,1224 964,1262 976,1310 C1000,1370 1048,1470 1070,1612 C1014,1624 968,1618 942,1604 C920,1530 890,1440 864,1380 C868,1250 872,1120 870,1000 C886,930 908,860 932,786Z" fill="${COAT}" ${st()}/>
        <path d="M728,786 L700,850 L728,862 L742,960 C760,900 772,850 744,800Z" fill="${COAT}" ${st(4.5)}/><path d="M932,786 L960,850 L932,862 L918,960 C900,900 888,850 916,800Z" fill="${COAT}" ${st(4.5)}/>
        <path d="M782,1010 C778,1140 784,1280 792,1390" stroke="${LINING}" stroke-width="12" fill="none" stroke-linecap="round" opacity=".8"/><path d="M878,1010 C882,1140 876,1280 868,1390" stroke="${LINING}" stroke-width="12" fill="none" stroke-linecap="round" opacity=".8"/>
        <path d="M690,1330 C672,1410 650,1490 632,1590 M970,1330 C988,1410 1010,1490 1028,1590" stroke="${LINING}" stroke-width="10" fill="none" stroke-linecap="round" opacity=".6"/><path d="M692,1198 C714,1208 734,1212 754,1212 M968,1198 C946,1208 926,1212 906,1212" fill="none" stroke="${LINE}" stroke-width="3.5" stroke-linecap="round" opacity=".55"/>
        <g class="gafete" transform="translate(952 1050)"><rect x="-50" y="-76" width="100" height="152" rx="14" fill="${GREY}"/><g transform="translate(0 -18)">${PIN(1.25)}</g><text x="0" y="50" font-size="21" font-weight="800" fill="#245AA8" text-anchor="middle" font-family="Inter,sans-serif">Dra. Ania</text></g>
      </g>
      <g class="esteto" style="display:none"><path d="M760,780 C700,880 700,980 760,1060 M900,780 C930,860 920,960 880,1000" fill="none" stroke="#1E1E1E" stroke-width="16" stroke-linecap="round"/><path d="M760,1060 C770,1110 800,1130 820,1150" fill="none" stroke="#1E1E1E" stroke-width="12" stroke-linecap="round"/><circle cx="830" cy="1160" r="24" fill="#9AA3AD" stroke="#1E1E1E" stroke-width="8"/></g>
      <g class="brazos"></g>
      <g class="cabeza"></g></g>`;
    const head = body.querySelector('.cabeza'), sup = body.querySelector('.sup');
    const imgs = {};
    // Orejas recortadas del dibujo original para que se muevan; la cara se dibuja sin ellas encima.
    const id = ++CONTADOR, H0 = `${SPR}pose3-cabeza-abiertos-0.png`;
    head.innerHTML = `<defs><clipPath id="aoi${id}"><path d="${OREJA_I[1]}"/></clipPath><clipPath id="aod${id}"><path d="${OREJA_D[1]}"/></clipPath>
        <clipPath id="abase${id}"><path d="${BASES}"/></clipPath>
        <clipPath id="acara${id}"><path clip-rule="evenodd" d="M-200,-200 H1920 V900 H-200Z ${OREJA_I[0]} ${OREJA_D[0]}"/></clipPath></defs>
      <image href="${H0}" width="1720" height="682" clip-path="url(#abase${id})"/>
      <g class="oi"><image href="${H0}" width="1720" height="682" clip-path="url(#aoi${id})"/></g><g class="od"><image href="${H0}" width="1720" height="682" clip-path="url(#aod${id})"/></g>
      <g class="cara" clip-path="url(#acara${id})"></g>`;
    const cara = head.querySelector('.cara'), orejas = [head.querySelector('.oi'), head.querySelector('.od')];
    // Lentes (opcional, Ania({ lentes: true })): modelo de marca/annia/referencias/lentes/ — armazón rectangular grueso en el rojo
    // de la marca, micas transparentes con un velo blanco, puente recto y bajo, y patitas hacia las orejas. Van encima de la cara.
    if (opts.lentes) head.insertAdjacentHTML('beforeend', `<g class="lentes">
      <path d="M552,330 L520,318 M1068,318 L1104,306" stroke="#E23E48" stroke-width="18" stroke-linecap="round"/>
      <rect x="556" y="302" width="214" height="178" rx="26" fill="#fff" fill-opacity=".16"/><rect x="842" y="288" width="226" height="184" rx="26" fill="#fff" fill-opacity=".16"/>
      <path d="M590,330 L640,318 M878,316 L930,304" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".45"/>
      <rect x="556" y="302" width="214" height="178" rx="26" fill="none" stroke="#FD4C56" stroke-width="26"/><rect x="842" y="288" width="226" height="184" rx="26" fill="none" stroke="#FD4C56" stroke-width="26"/>
      <path d="M770,398 C792,390 820,388 842,392" fill="none" stroke="#FD4C56" stroke-width="22" stroke-linecap="round"/>
      <path d="M572,312 L752,312 M858,298 L1050,298" stroke="#FF7A82" stroke-width="5" stroke-linecap="round" opacity=".7"/></g>`);
    // Gorrito de fiesta (opcional, Ania({ gorro: true })), para Año Nuevo y celebraciones: cono rojo de la marca con franjas amarillas,
    // puntitos, borde esponjado y pompón; va entre las orejas y se inclina con la cabeza.
    if (opts.gorro) head.insertAdjacentHTML('beforeend', `<g class="gorro" transform="translate(835 178) rotate(9)">
      <path d="M-150,40 L0,-330 L150,40Z" fill="#FD4E57" stroke="#4E4E4E" stroke-width="12" stroke-linejoin="round"/>
      <path d="M-89,-110 L89,-110 L109,-60 L-109,-60Z M-45,-220 L45,-220 L61,-180 L-61,-180Z" fill="#FFD43B"/>
      ${[[-60, -10], [40, 0], [-10, -150], [20, -260], [70, -90]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="#fff"/>`).join('')}
      <path d="M-150,40 L0,-330 L150,40Z" fill="none" stroke="#4E4E4E" stroke-width="12" stroke-linejoin="round"/>
      <ellipse cx="0" cy="44" rx="170" ry="34" fill="#fff" stroke="#4E4E4E" stroke-width="10"/>${[-120, -60, 0, 60, 120].map(x => `<circle cx="${x}" cy="44" r="26" fill="#fff"/>`).join('')}
      <circle cx="0" cy="-338" r="46" fill="#FFD43B" stroke="#4E4E4E" stroke-width="10"/><circle cx="-14" cy="-352" r="13" fill="#fff" opacity=".7"/></g>`);
    for (const o of OJOS) for (let m = 0; m < 1; m++) { const i = document.createElementNS(NS, 'image'); i.setAttribute('href', `${SPR}pose3-cabeza-${o}-${m}.png`); i.setAttribute('width', 1720); i.setAttribute('height', 682); i.style.visibility = 'hidden'; cara.appendChild(i); imgs[o + '-' + m] = i; }
    // Bocas sacadas de los videos originales de Ania (colmillos y lengua): se ponen sobre la cara con la boca cerrada original.
    const bocas = {};
    for (const b of BOCAS) { const i = document.createElementNS(NS, 'image'); i.setAttribute('href', `${SPR}bocas/${b}.png`); i.setAttribute('x', BOCA_CAJA[0]); i.setAttribute('y', BOCA_CAJA[1]); i.setAttribute('width', BOCA_CAJA[2] - BOCA_CAJA[0]); i.setAttribute('height', BOCA_CAJA[3] - BOCA_CAJA[1]); i.style.visibility = 'hidden'; cara.appendChild(i); bocas[b] = i; }
    let bocaCur = null;
    const legs = [pierna(), pierna()];
    legs.forEach((L, i) => { L.setAttribute('transform', `translate(${i ? 912 : 748} 1470) scale(${i ? -1 : 1} 1)`); body.querySelector(i ? '.pierna-der' : '.pierna-izq').appendChild(L); });
    const arms = [brazo(1), brazo(-1)];
    arms.forEach(a => body.querySelector('.brazos').appendChild(a));
    const cache = {}; let cur = null;
    const set = (k, v, f) => { if (cache[k] !== v) { cache[k] = v; f(v); } };
    // ---------- resortes: inercia y asentamiento suave ----------
    const RS = {}; let dt = null, tPrev = null;
    function res(nombre, meta, f, z) {
      const s = RS[nombre]; if (!s || dt == null) { RS[nombre] = { x: meta, v: 0 }; return meta; }
      const w = 2 * Math.PI * f, n = Math.max(1, Math.ceil(dt * 240)), h = dt / n;
      for (let i = 0; i < n; i++) { const a = w * w * (meta - s.x) - 2 * z * w * s.v; s.v += a * h; s.x += s.v * h; }
      return s.x;
    }
    function ponBrazo(i, spec, wig = 0) {
      let [s, e, m, h] = typeof spec === 'string' ? BRAZOS[spec] : spec, a = arms[i];
      s = res('s' + i, s + wig * .3, 3.2, .55); e = res('e' + i, e + wig, 3.6, .5);
      // la mano se queda un poco atrás cuando el antebrazo gira rápido (arrastre de la muñeca) y luego se acomoda
      const w = (RS['s' + i] ? RS['s' + i].v : 0) + (RS['e' + i] ? RS['e' + i].v : 0), arrastre = Math.max(-14, Math.min(14, -.045 * w));
      h = res('h' + i, h + wig * .6 + arrastre, 4, .55);
      const respira = cache.resp || 0;
      a.setAttribute('transform', `translate(${i ? 990 : 670} ${(866 - respira * 6).toFixed(1)}) scale(${i ? -1 : 1} 1)`);
      const d1 = dir(s), d2 = dir(s + e), S = [0, 0], E = [d1[0] * 320, d1[1] * 320], W = [E[0] + d2[0] * 290, E[1] + d2[1] * 290];
      const C = extremidad(S, E, W, 320, 290);
      a.querySelector('.manga').setAttribute('d', contorno(C, ANCHO_BRAZO));
      a.querySelector('.forro').setAttribute('d', linea(C, .05, .86, u => ANCHO_BRAZO(u) * .5));
      const cu = C.find(c => c.u >= .9) || C[C.length - 1], wc = ANCHO_BRAZO(cu.u);
      a.querySelector('.puno').setAttribute('d', `M${f1(cu.p[0] - cu.n[0] * wc)},${f1(cu.p[1] - cu.n[1] * wc)} L${f1(cu.p[0] + cu.n[0] * wc)},${f1(cu.p[1] + cu.n[1] * wc)}`);
      const mano = a.querySelector('.mano'); mano.setAttribute('transform', `translate(${f1(W[0])} ${f1(W[1])}) rotate(${h.toFixed(2)}) scale(1.3)`);
      // forma de la mano: cada número con su resorte (los dedos se doblan poco a poco) y un leve movimiento de los dedos
      const M = MANOS_P[m] || MANOS_P.relajada, tt = est.t || 0, vivo = cache.vivo ? 1 : 0, q = { d: [] };
      q.w = res(`m${i}w`, M.w, 5.5, .8); q.yb = res(`m${i}yb`, M.yb, 5.5, .8);
      for (const k of ['pad', 'ray', 'nud', 'bolsa']) q[k] = res(`m${i}${k}`, M[k] || 0, 5.5, .8);
      M.d.forEach((d, j) => {
        const os = vivo * Math.sin(tt * 1.1 + j * 1.9 + i * 2.3) * d[5];
        q.d.push(d.map((v, k) => res(`m${i}d${j}_${k}`, v + (k === 2 ? 1.6 * os : k === 3 ? -1.8 * Math.max(0, os) : 0), 5.5 + j * .3, .8)));
      });
      q.p = M.p.map((v, k) => res(`m${i}p${k}`, v, 5.2, .8));
      const dib = dibujoMano(q);
      set('md' + i, dib, v => { mano.querySelector('.mdib').innerHTML = v; });
      set('mb' + i, q.bolsa > .5, v => { mano.querySelector('.mbolsa').style.display = v ? '' : 'none'; });
    }
    function ponPierna(i, spec) {
      let [hh, k, m] = typeof spec === 'string' ? PIERNAS[spec] : spec, L = legs[i];
      hh = res('ph' + i, hh, 4.5, .7); k = res('pk' + i, k, 4.5, .7); m = res('pm' + i, m ?? 1, 4.5, .7);
      // la cadera se mece con el cuerpo (y la bata encima); el pie se queda en su lugar
      const cad = est.cad || 0; hh += (i ? -cad : cad) / 860 * 57.3;
      L.setAttribute('transform', `translate(${(i ? 912 : 748) + cad} 1470) scale(${i ? -1 : 1} 1)`);
      const d1 = dir(hh), d2 = dir(hh + k), H = [0, 0], K = [d1[0] * 430 * m, d1[1] * 430 * m], A = [K[0] + d2[0] * 430, K[1] + d2[1] * 430];
      const C = extremidad(H, K, A, 430 * m, 430);
      L.querySelector('.pant').setAttribute('d', contorno(C, ANCHO_PIERNA));
      L.querySelector('.somb').setAttribute('d', linea(C, .08, .97, u => ANCHO_PIERNA(u) * .62));
      L.querySelector('.zap').setAttribute('transform', `translate(${f1(A[0])} ${f1(A[1])}) rotate(${((hh + k) * .35).toFixed(2)}) scale(.84)`);
    }
    function cola(t = 0, amp = 1, lag = 0) {
      const base = [30, 8, -20, -48, -72, -88, -92, -80, -40, 18, 76], L = 64;
      let x = 990, y = 1420; const P = [[x, y]];
      base.forEach((b, i) => { const a = (b + amp * 9 * Math.sin(t * 2.2 - i * .45) * (i / base.length) - lag * (i / base.length)) * Math.PI / 180; x += Math.cos(a) * L * (i > 8 ? .7 : 1); y += Math.sin(a) * L * (i > 8 ? .7 : 1); P.push([x, y]); });
      let d = `M${P[0][0].toFixed(1)},${P[0][1].toFixed(1)}`;
      for (let i = 0; i < P.length - 1; i++) { const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)]; d += ` C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)},${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)},${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`; }
      // muestreo suave de la curva (de la punta a la base) y contorno que se afina hacia la punta
      const Q = P.slice().reverse(), C = [];
      for (let i = 0; i < Q.length - 1; i++) {
        const p0 = Q[Math.max(0, i - 1)], p1 = Q[i], p2 = Q[i + 1], p3 = Q[Math.min(Q.length - 1, i + 2)];
        for (let k = (i ? 1 : 0); k <= 6; k++) {
          const u = k / 6, u2 = u * u, u3 = u2 * u;
          const px = .5 * (2 * p1[0] + (-p0[0] + p2[0]) * u + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * u2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * u3);
          const py = .5 * (2 * p1[1] + (-p0[1] + p2[1]) * u + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * u2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * u3);
          let tx = .5 * ((-p0[0] + p2[0]) + 2 * (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * u + 3 * (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * u2);
          let ty = .5 * ((-p0[1] + p2[1]) + 2 * (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * u + 3 * (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * u2);
          const L = Math.hypot(tx, ty) || 1; tx /= L; ty /= L;
          C.push({ p: [px, py], t: [tx, ty], n: [-ty, tx], u: (i + u) / (Q.length - 1) });
        }
      }
      const ANCHO_COLA = u => lerp(14, 27, Math.pow(u, .7));
      body.querySelector('.cola .c1').setAttribute('d', contorno(C, ANCHO_COLA));
      body.querySelector('.cola .c2').setAttribute('d', linea(C, .04, .98, u => -ANCHO_COLA(u) * .5));
    }
    let est = { sway: 0, cad: 0, t: 0, amp: 1 }, xPrev = null, yPrev = null, sPrev = 1;
    const r = {
      g: root,
      // p: { ojos: abiertos|medio|cerrados|guino, boca: nombre de boca (Ania.BOCAS; con el motor, bocaAt(t)) o 0..4, tilt, izq, der (postura o [hombro, codo, mano, ángulo]), wigI, wigD,
      //      pIzq, pDer (postura o [cadera, rodilla, escala del muslo]), t (segundos: activa respiración, inercia y cola),
      //      cola (amplitud), cadera (desplazamiento lateral de la cadera), giro (balanceo del torso), estetoscopio, gafete, sombra,
      //      enfasis (0..1: asiente con la cabeza al remarcar una palabra), orejas (grados hacia afuera, o [izq, der]; negativo = hacia adentro),
      //      estira (1 = normal; >1 se estira, <1 se aplasta, p. ej. al agacharse antes de brincar), piernas (false = ocultarlas, p. ej. sentada en la motoneta) }
      pose(p = {}) {
        const t = p.t; dt = (t != null && tPrev != null && t > tPrev && t - tPrev < .2) ? t - tPrev : null; if (t != null) tPrev = t;
        // boca: nombre de una boca original (BOCAS) o número 0..4 (compatibilidad: 0 cerrada … 4 muy abierta)
        const bo = typeof p.boca === 'string' ? (BOCAS.includes(p.boca) ? p.boca : 'cerrada') : (BOCA_NUM[Math.round(p.boca ?? 0)] || 'cerrada');
        const k = (p.ojos || 'abiertos') + '-0';
        if (cur !== k) { if (cur) imgs[cur].style.visibility = 'hidden'; imgs[k].style.visibility = 'visible'; cur = k; }
        const kb = bo === 'cerrada' ? null : bo;
        if (bocaCur !== kb) { if (bocaCur) bocas[bocaCur].style.visibility = 'hidden'; if (kb) bocas[kb].style.visibility = 'visible'; bocaCur = kb; }
        const tt = t || 0;
        cache.resp = t != null ? (Math.sin(tt * 2.1) + 1) / 2 : 0; cache.vivo = t != null;
        const idle = t != null ? 1.1 * Math.sin(tt * .9) + .5 * Math.sin(tt * 1.7 + 1) : 0;
        est.sway = (p.giro || 0) + idle * (p.quieta === false ? 0 : 1); est.cad = p.cadera || 0; est.t = tt; est.amp = p.cola ?? 1;
        est.tilt = res('tilt', (p.tilt || 0) - est.sway * .6, 2.2, .42);
        est.nod = res('nod', (APERTURA[bo] || 0) * 1.6 + (p.enfasis || 0) * 16, 5, .55);
        est.orejas = p.orejas || 0; est.estira = p.estira || 1;
        ponBrazo(0, p.izq || 'abajo', p.wigI || 0); ponBrazo(1, p.der || 'abajo', p.wigD || 0);
        ponPierna(0, p.pIzq || 'de_pie'); ponPierna(1, p.pDer || 'de_pie');
        set('est', !!p.estetoscopio, v => body.querySelector('.esteto').style.display = v ? '' : 'none');
        set('gaf', p.gafete !== false, v => body.querySelector('.gafete').style.display = v ? '' : 'none');
        set('som', p.sombra !== false, v => body.querySelector('.sombra').style.display = v ? '' : 'none');
        set('pier', p.piernas !== false, v => { for (const L of legs) L.style.display = v ? '' : 'none'; });
        return r;
      },
      place(x, y, s = 1, o = 1, rot = 0) {
        const vx = dt && xPrev != null ? (x - xPrev) / (s * dt) : 0; xPrev = x; sPrev = s;
        const vy = dt && yPrev != null ? (y - yPrev) / (s * dt) : 0; yPrev = y;
        const cl = (v, a, b) => Math.max(a, Math.min(b, v));
        // la cabeza sigue al cuerpo con un leve retraso (y rebota al detenerse)
        const yd = y / s, lagY = cl(res('hy', yd, 3, .45) - yd, -35, 35);
        head.setAttribute('transform', `translate(0 ${(CUELLO + lagY * .7 + (est.nod || 0)).toFixed(2)}) rotate(${((est.tilt || 0) + (est.nod || 0) * .12).toFixed(2)} 850 680) translate(850 680) scale(1.06) translate(-850 -680)`);
        // orejas: tics de gato, reaccionan al movimiento vertical y a p.orejas (grados hacia afuera)
        [0, 1].forEach(i => {
          const meta = (est.t != null ? 7 * tic(i, est.t) : 0) + cl(-vy * .004, -5, 7) + (Array.isArray(est.orejas) ? est.orejas[i] : (est.orejas || 0));
          const a = res('or' + i, meta, 5.5, .28), [px, py] = i ? PIV_D : PIV_I;
          orejas[i].setAttribute('transform', `rotate(${(i ? a : -a).toFixed(2)} ${px} ${py})`);
        });
        // estirar al moverse rápido en vertical y aplastar al aterrizar
        const st = res('st', (1 + cl(Math.abs(vy) * .00005, 0, .09)) * (est.estira || 1), 4, .3);
        // la bata se queda atrás al desplazarse y se mece con la cadera
        const kb = res('bata', cl(-vx * .0006, -1.2, 1.2) - (est.cad || 0) * .02, 2, .3);
        body.querySelector('.bata').setAttribute('transform', `translate(830 800) skewX(${kb.toFixed(2)}) translate(-830 -800)`);
        const lean = res('lean', Math.max(-5, Math.min(5, vx * .0022)), 1.5, .6);
        const ang = est.sway + lean, br = 1 + .007 * (cache.resp || 0);
        body.querySelector('.caderas').setAttribute('transform', `translate(${est.cad.toFixed(1)} 0)`);
        sup.setAttribute('transform', `translate(${est.cad.toFixed(1)} 0) rotate(${ang.toFixed(2)} 830 1480) translate(830 1480) scale(1 ${br.toFixed(4)}) translate(-830 -1480)`);
        cola(est.t, est.amp, res('colalag', lean * 6, 1.2, .35));
        root.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(2)}) scale(${(s / Math.sqrt(st)).toFixed(4)} ${(s * st).toFixed(4)})`);
        root.setAttribute('opacity', Math.max(0, Math.min(1, o)).toFixed(3)); root.style.display = o <= .001 ? 'none' : '';
        return r;
      },
      mano(i, x = 0, y = 0) { const m = arms[i].querySelector('.mano').getCTM(); return { x: m.a * x + m.c * y + m.e, y: m.b * x + m.d * y + m.f }; },
      cabeza(x = 850, y = 380) { const m = head.getCTM(); return { x: m.a * x + m.c * y + m.e, y: m.b * x + m.d * y + m.f }; }
    };
    r.pose();
    return r;
  };
  // Ciclo de caminata de frente con vaivén de cadera y hombros. fase en ciclos (1 = dos pasos).
  window.Ania.caminar = (fase, braceo = 1) => {
    const a = fase * Math.PI * 2, s = Math.sin(a), l = Math.max(0, s), rr = Math.max(0, -s), c = Math.cos(a);
    return {
      pIzq: [5 + 5 * l, -4 - 38 * l, 1 - .17 * l], pDer: [5 + 5 * rr, -4 - 38 * rr, 1 - .17 * rr],
      izq: [16 + 16 * braceo * s, -20 - 16 * braceo * Math.max(0, s), 'relajada', 2 + 10 * s], der: [16 - 16 * braceo * s, -20 - 16 * braceo * Math.max(0, -s), 'relajada', 2 - 10 * s],
      bob: -Math.abs(c) * 30 + 8, tilt: 3 * s, cadera: 14 * s, giro: -2.2 * s, quieta: false
    };
  };
  window.Ania.BRAZOS = BRAZOS;
  window.Ania.PIERNAS = PIERNAS;
  // Rutas de las 20 imágenes de la cabeza, para precargarlas antes de renderizar.
  window.Ania.imagenes = (spr = '../../marca/annia/sprites/') => [...OJOS.map(o => `${spr}pose3-cabeza-${o}-0.png`), ...BOCAS.map(b => `${spr}bocas/${b}.png`)];
  window.Ania.BOCAS = BOCAS;
})();
