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
  // Nombres de las 11 bocas originales (sprites/bocas/, sacadas de sus videos): siguen sirviendo como nombres de visema.
  const BOCAS = ['cerrada', 'dientes', 'dientes-2', 'dientes-chica', 'o', 'lengua-1', 'lengua-2', 'lengua-3', 'abierta', 'abierta-2', 'muy-abierta'];
  const BOCA_NUM = ['cerrada', 'lengua-1', 'abierta', 'abierta-2', 'muy-abierta'];
  // Tics de las orejas: momentos fijos, distintos para cada oreja (se ven naturales, no periódicos).
  const TICS = [[], []]; { for (let i = 0; i < 2; i++) { let t = i ? 2.6 : 1.4, k = 0; while (t < 400) { TICS[i].push(t); t += 2.4 + ((k++ * (i ? 1.37 : .83)) % 2.9); } } }
  const tic = (i, t) => { for (const a of TICS[i]) { if (t >= a && t < a + .09) return 1; if (a > t) break; } return 0; };

  // ================= boca articulada =================
  // Calcada de la boca original del diseñador (línea en «W», su sombra y la marca de la barbilla, medidas píxel por píxel)
  // y de las 11 bocas de sus videos (interior oscuro, colmillos, dientes y lengua rosa, con sus mismos colores).
  // Se controla con números, así que puede tomar cualquier forma intermedia:
  //   ab abre la mandíbula (0 cerrada … 1 muy abierta) · an ancho (−1 trompita/redonda … 0 normal … 1 sonrisa estirada)
  //   ds dientes de arriba · di dientes de abajo · ly altura de la lengua (0 abajo … 1 tocando arriba) · lx lengua a un lado
  //   lf punta de la lengua entre los dientes · la lengua recogida al fondo · lb labio de abajo bajo los dientes (f)
  //   ap labios apretados (m, b, p) · so sonrisa de las comisuras (−1 seria … 1 sonriente)
  const B_LIN = '#383736', B_SOM = '#7C7A77', B_HUE = '#1E1E1E', B_LEN = '#F893A5', B_LEN2 = '#EC8399';
  const LAB_I = [[688, 497.5], [692, 512], [700, 527], [712, 537], [726, 542.5], [738, 543.8], [750, 541.5], [762, 535.5], [771, 527], [779, 518]];
  const GR_I = [2.5, 4, 5, 5.5, 6.5, 7, 7.5, 9, 11, 13];
  const LAB_D = [[779, 518], [790, 523.5], [804, 531.5], [818, 535.5], [834, 536.2], [848, 534], [862, 528.5], [874, 521], [884, 511], [893, 501], [901, 497.6], [907.5, 497]];
  const GR_D = [13, 14, 13.5, 14, 14.5, 14.5, 14.5, 14, 13.5, 9, 4, 0.8];
  // Bigotes medidos en el dibujo original (marca/annia/limpiar_cabeza.py): [x, y, grosor] de la raíz a la punta.
  const BIGOTES = { ia: [[606.4, 450.9, 7.2], [597.4, 449.7, 7.2], [588.6, 448.2, 7.2], [579.9, 445.3, 7.2], [571.2, 443, 6.8], [562.5, 440.7, 6], [553.6, 439, 5.5], [544.8, 437.5, 5.2], [535.8, 436.7, 4.4], [526.8, 435.7, 3.5], [517.7, 435.5, 2.4], [508.6, 435.6, 1.4], [505.4, 436.2, 1]],
    ib: [[607.1, 478.9, 3.5], [598.3, 481.1, 5], [589.3, 483, 6.1], [580.4, 485.1, 6.9], [571.8, 487.7, 7.2], [563.1, 490.4, 7.2], [554.6, 493.5, 7], [546.2, 496.6, 6.2], [537.9, 500, 5.6], [529.5, 503.5, 5.5], [521.4, 507.4, 5.2], [513.6, 511.9, 4.6], [505.4, 515.9, 4.2], [497.7, 520.6, 3.5], [490, 525.4, 2.8], [482.4, 530.6, 2.1], [475, 536.2, 1.5], [469.9, 539.5, 1]],
    da: [[1030, 417.8, 6.2], [1038.5, 414.5, 7], [1047.1, 411.4, 7.2], [1055.8, 409.1, 6.9], [1064.5, 406.7, 6.3], [1073.3, 404.6, 5.5], [1082.2, 403.2, 5], [1091.1, 402.2, 4.2], [1100.2, 401.4, 3.4], [1109.3, 401.2, 2.5], [1118.4, 401, 1.6], [1124.5, 401.2, 1]],
    db: [[1030.5, 446.8, 5.5], [1039.6, 448.6, 6.3], [1048.5, 450.8, 7], [1057.3, 453.2, 7.2], [1065.9, 456, 7.2], [1074.4, 459, 6.9], [1082.9, 462.2, 6.4], [1091.2, 465.6, 5.7], [1099.5, 469.2, 5.1], [1107.5, 473.2, 4.8], [1115.5, 477.4, 4.2], [1123.5, 481.6, 3.9], [1131.3, 486.2, 3.4], [1138.9, 491.1, 2.8], [1146.6, 496, 2.2], [1154, 501.5, 1.6], [1161.3, 507.2, 1]] };
  const cl01 = v => Math.max(0, Math.min(1, v)), sstep = (a, b, x) => { const u = cl01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
  // muestras de una curva Catmull-Rom por los puntos P, con su grosor interpolado
  function muestras(P, Gr, n = 48) {
    const m = P.length - 1, out = [];
    for (let k = 0; k <= n; k++) {
      const u = k / n * m, i = Math.min(m - 1, Math.floor(u)), f = u - i, p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(m, i + 2)];
      const c = j => .5 * (2 * p1[j] + (-p0[j] + p2[j]) * f + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * f * f + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * f * f * f);
      out.push([c(0), c(1), Gr[i] + (Gr[i + 1] - Gr[i]) * f]);
    }
    return out;
  }
  const M_I = muestras(LAB_I, GR_I), M_D = muestras(LAB_D, GR_D);
  const enS = (M, s) => { const u = cl01(s) * (M.length - 1), i = Math.min(M.length - 2, Math.floor(u)), f = u - i; return [0, 1, 2].map(j => M[i][j] + (M[i + 1][j] - M[i][j]) * f); };
  const pth = (P, cerrar = true) => P.map((q, i) => `${i ? 'L' : 'M'}${q[0].toFixed(1)},${q[1].toFixed(1)}`).join('') + (cerrar ? 'Z' : '');
  // Un arco del labio de arriba entre s0 y s1, deformado: devuelve centro, grosor y borde de abajo de cada punto.
  function arco(M, s0, s1, despl, gros, n = 30) {
    const C = [];
    for (let k = 0; k <= n; k++) { const s = s0 + (s1 - s0) * k / n, [x, y, w] = enS(M, s), [dx, dy] = despl(s); C.push({ s, p: [x + dx, y + dy], w: Math.max(.6, w * gros(s, k / n)) }); }
    C.forEach((c, i) => { const a = C[Math.max(0, i - 1)].p, b = C[Math.min(C.length - 1, i + 1)].p, L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; c.n = [-(b[1] - a[1]) / L, (b[0] - a[0]) / L]; });
    return C;
  }
  const bordeArco = C => pth([...C.map(c => [c.p[0] - c.n[0] * c.w / 2, c.p[1] - c.n[1] * c.w / 2]), ...C.slice().reverse().map(c => [c.p[0] + c.n[0] * c.w / 2, c.p[1] + c.n[1] * c.w / 2])]);
  const abajo = c => [c.p[0] + c.n[0] * c.w / 2, c.p[1] + c.n[1] * c.w / 2];
  function bigote(P) {   // trazo afinado de un bigote
    const C = P.map((q, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return { p: q, n: [-(b[1] - a[1]) / L, (b[0] - a[0]) / L] }; });
    const L = C.map(c => [c.p[0] + c.n[0] * c.p[2] / 2, c.p[1] + c.n[1] * c.p[2] / 2]), R = C.map(c => [c.p[0] - c.n[0] * c.p[2] / 2, c.p[1] - c.n[1] * c.p[2] / 2]);
    return pth([...L, ...R.reverse()]);
  }
  // Dibuja la boca con los valores q dentro del grupo g (piezas creadas en crearBoca).
  function crearBoca(g, id) {
    g.innerHTML = `<defs><clipPath id="ahue${id}"><path class="hc"/></clipPath></defs>
      <g class="bigotes">${Object.entries(BIGOTES).map(([k, P]) => `<path class="bg-${k}" d="${bigote(P)}" fill="${B_LIN}"/>`).join('')}</g>
      <path class="sombra" fill="${B_SOM}"/><path class="aprieta" fill="none" stroke="${B_SOM}" stroke-width="4.5" stroke-linecap="round"/>
      <path class="hueco" fill="${B_HUE}"/>
      <g clip-path="url(#ahue${id})"><path class="lengua" fill="${B_LEN}"/><path class="surco" fill="none" stroke="${B_LEN2}" stroke-width="3" stroke-linecap="round"/>
        <path class="dinf" fill="#fff"/><path class="zinf" fill="none" stroke="${B_SOM}" stroke-width="2" stroke-linejoin="round"/>
        <path class="dsup" fill="#fff"/><path class="zsup" fill="none" stroke="${B_SOM}" stroke-width="2" stroke-linejoin="round"/>
        <path class="colm" fill="#fff" stroke="${B_SOM}" stroke-linejoin="round"/></g>
      <path class="punta" fill="${B_LEN}"/><path class="labinf" fill="none" stroke="${B_LIN}" stroke-width="3.2" stroke-linecap="round"/>
      <path class="labio" fill="${B_LIN}"/><path class="pico" fill="${B_LIN}"/>
      <path class="filtro" d="M779.6,507.5 L779.6,517" stroke="${B_LIN}" stroke-width="5.5" stroke-linecap="round"/>
      <path class="barbilla" fill="${B_LIN}"/>`;
    const e = {}; for (const k of ['hc', 'sombra', 'aprieta', 'hueco', 'lengua', 'surco', 'dinf', 'zinf', 'dsup', 'zsup', 'colm', 'punta', 'labinf', 'labio', 'pico', 'barbilla']) e[k] = g.querySelector('.' + k);
    e.big = Object.keys(BIGOTES).map(k => [k, g.querySelector('.bg-' + k)]);
    return e;
  }
  function dibujarBoca(e, q, t = 0) {
    const ab = cl01(q.ab || 0), an = Math.max(-1, Math.min(1, q.an || 0)), r = Math.max(0, -an), w = Math.max(0, an);
    const ds = cl01(q.ds || 0), di = cl01(q.di || 0), ly = cl01(q.ly || 0), lx = Math.max(-1, Math.min(1, q.lx || 0)), lf = cl01(q.lf || 0), la = cl01(q.la || 0), lb = cl01(q.lb || 0), ap = cl01(q.ap || 0);
    const so = Math.max(-1, Math.min(1, q.so || 0)), sp = Math.max(0, so), sn = Math.max(0, -so);
    // labio de arriba: con la boca redonda las comisuras se recogen hacia el centro; al sonreír suben y se estiran
    const sI0 = .32 * r, sD1 = 1 - .6 * r;
    const cI = [-6 * w - 3 * sp + 2 * sn, -5.5 * w - 12 * sp + 12 * sn + 3 * r], cD = [6.5 * w + 3 * sp - 2 * sn, -6 * w - 12 * sp + 12 * sn + 3 * r];
    const LI = arco(M_I, sI0, 1, s => { const k = Math.pow(1 - s, 2); return [cI[0] * k, cI[1] * k - 3 * ap * Math.sin(Math.PI * s)]; },
      (s, u) => (1 + .15 * ap) * (1 - .5 * r * (1 - s)) * (sI0 > .01 ? sstep(0, .2, u) * .85 + .15 : 1));
    const LD = arco(M_D, 0, sD1, s => { const k = s * s; return [cD[0] * k, cD[1] * k - 3 * ap * Math.sin(Math.PI * s)]; },
      (s, u) => (1 + .15 * ap) * (1 - .55 * r * s) * (sD1 < .99 ? sstep(1, .8, u) * .85 + .15 : 1));
    e.labio.setAttribute('d', bordeArco(LI) + bordeArco(LD));
    // borde de abajo del labio (techo del hueco): izquierda hasta el centro y luego derecha
    const T = [...LI.filter(c => c.s > .25).map(abajo).filter(p => p[0] < 780), ...LD.map(abajo).filter(p => p[0] > 780)];
    const topAt = x => { if (x <= T[0][0]) return T[0][1]; for (let i = 1; i < T.length; i++) if (x <= T[i][0]) { const a = T[i - 1], b = T[i], f = (x - a[0]) / ((b[0] - a[0]) || 1); return a[1] + (b[1] - a[1]) * f; } return T[T.length - 1][1]; };
    // sombras bajo cada lóbulo
    const somI = LI.filter(c => c.s > .25 && c.s < .97), somD = LD.filter(c => c.s > .04);
    const hSI = c => 7 * Math.sin(Math.PI * cl01((c.s - .25) / .72)), hSD = c => 3 + 14 * sstep(0, .85, c.s) * (1 - .45 * sstep(.92, 1, c.s));
    e.sombra.setAttribute('d', (somI.length > 1 ? pth([...somI.map(abajo), ...somI.slice().reverse().map(c => { const p = abajo(c), h = hSI(c); return [p[0] + c.n[0] * h, p[1] + c.n[1] * h]; })]) : '') +
      (somD.length > 1 ? pth([...somD.map(abajo), ...somD.slice().reverse().map(c => { const p = abajo(c), h = hSD(c) * (1 - .5 * r); return [p[0] + c.n[0] * h, p[1] + c.n[1] * h]; })]) : ''));
    e.aprieta.setAttribute('d', `M754,${(551 - 2 * ap).toFixed(1)} Q782,${(559 - 2 * ap).toFixed(1)} 813,${(549 - 2 * ap).toFixed(1)}`); e.aprieta.setAttribute('opacity', (ap * .9).toFixed(3));
    // hueco: entre el labio de arriba y la curva de la mandíbula
    const xc = 784, eW = cl01(ab * 1.6 + w * .3);
    let xl = xc - (14 + 44 * eW) * (1 - .45 * r), xr = xc + (30 + 58 * eW) * (1 - .6 * r);
    xl = Math.max(xl, T[0][0] + 3); xr = Math.min(xr, T[T.length - 1][0] - 3);
    const dep = (ab > .001 ? 1.5 + 70 * Math.pow(ab, .75) : 0) + lb * 4, abierta = dep > 2.2;
    const xb = (xl + xr) / 2 + 3, yb = topAt(xb) + dep, EL = [xl, topAt(xl)], ER = [xr, topAt(xr)], hx = .5 - .42 * r;
    const C1 = [xl + (xb - xl) * hx - 12 * r, EL[1] + (yb - EL[1]) / .75], C2 = [xr - (xr - xb) * hx + 12 * r, ER[1] + (yb - ER[1]) / .75];
    const B = []; for (let k = 0; k <= 24; k++) { const u = k / 24, v = 1 - u; B.push([v * v * v * EL[0] + 3 * v * v * u * C1[0] + 3 * v * u * u * C2[0] + u * u * u * ER[0], v * v * v * EL[1] + 3 * v * v * u * C1[1] + 3 * v * u * u * C2[1] + u * u * u * ER[1]]); }
    const botAt = x => { let best = B[0]; for (const p of B) if (Math.abs(p[0] - x) < Math.abs(best[0] - x)) best = p; return best[1]; };
    const top = []; for (let x = xl; x <= xr + .01; x += Math.max(1, (xr - xl) / 30)) top.push([x, topAt(x)]);
    const hue = abierta ? pth([...top, ...B.slice().reverse()]) : '';
    e.hueco.setAttribute('d', hue); e.hc.setAttribute('d', hue || 'M0,0Z');
    // dientes: banda de arriba colgando del labio y banda de abajo sobre la mandíbula, con su línea en zigzag
    // (si las dos bandas se juntan, se encuentran en una sola línea en zigzag, como en las bocas «dientes» originales)
    const hU = ds * (6 + 12 * Math.min(1, ab / .35)), hD = di * dep * .62, junta = hU + hD >= dep - 1.5;
    const zig = (f, sgn) => { const P = []; let k = 0; for (let x = xr; x >= xl - .01; x -= 6, k++) P.push([x, f(x) + sgn * (k % 2 ? -1.8 : 1.3)]); return P; };
    const linSup = junta ? x => topAt(x) + (botAt(x) - topAt(x)) * hU / (hU + hD) : x => topAt(x) + hU;
    const zs = zig(linSup, 1), zi = junta ? zs : zig(x => botAt(x) - hD, -1);
    e.dsup.setAttribute('d', abierta && ds > .05 ? pth([...top.map(p => [p[0], p[1] - 3]), ...zs]) : '');
    e.zsup.setAttribute('d', abierta && ds > .05 ? pth(zs, false) : '');
    e.dinf.setAttribute('d', abierta && di > .05 ? pth([...B.map(p => [p[0], p[1] + 3]), ...zi.slice().reverse()]) : '');
    e.zinf.setAttribute('d', abierta && di > .05 && !junta ? pth(zi, false) : '');
    // colmillos de arriba (siempre que la boca abre) y de abajo (con la boca bien abierta)
    let colm = '';
    if (abierta) {
      const L = (9 + 6 * Math.min(1, ab / .5)) * (1 - r);
      if (L > 3) for (const x of [xb - 32, xb + 28]) if (x > xl + 6 && x < xr - 6) colm += `M${(x - 4.5).toFixed(1)},${(topAt(x - 4.5) - 3).toFixed(1)}L${(x + 4.5).toFixed(1)},${(topAt(x + 4.5) - 3).toFixed(1)}L${(x + .8).toFixed(1)},${(topAt(x) + L).toFixed(1)}Z`;
      const oi = cl01((ab - .25) * 5) * (1 - di) * (1 - r);
      if (oi > .3) for (const x of [xb - 24, xb + 22]) if (x > xl + 8 && x < xr - 8) colm += `M${(x - 3.5).toFixed(1)},${(botAt(x) + 3).toFixed(1)}L${(x + 3.5).toFixed(1)},${(botAt(x) + 3).toFixed(1)}L${x.toFixed(1)},${(botAt(x) - 7 * oi).toFixed(1)}Z`;
    }
    e.colm.setAttribute('d', colm); e.colm.setAttribute('stroke-width', ds > .3 || di > .3 ? 1.6 : 0);
    // lengua: en reposo es un montículo abajo; sube hasta tocar arriba (l, n, t, r), se recoge al fondo (k, g, j)
    if (abierta) {
      // (con la boca redonda, con los dientes juntos o con la f, la lengua queda atrás y casi no se ve)
      const cx = xb + 2 + lx * 14, base = yb + 14, y0 = yb - (7 + 20 * Math.min(1, ab / .6)) + 16 * r + 20 * Math.max(lb, Math.min(ds, di)), y1 = topAt(cx) + 4 + hU * .6;
      let yt = y0 + (Math.min(y0, y1) - y0) * ly; yt += (Math.min(yt, yb - dep * .55) - yt) * la;
      const hw = (34 - 17 * ly) * (1 + .3 * la);
      const kk = (base - yt) * (.25 + .3 * ly), ka = hw * (.8 - .25 * ly);
      e.lengua.setAttribute('d', `M${(cx - hw * 1.5).toFixed(1)},${base.toFixed(1)}C${(cx - hw * 1.5).toFixed(1)},${(yt + kk).toFixed(1)} ${(cx - ka).toFixed(1)},${yt.toFixed(1)} ${cx.toFixed(1)},${yt.toFixed(1)}C${(cx + ka).toFixed(1)},${yt.toFixed(1)} ${(cx + hw * 1.5).toFixed(1)},${(yt + kk).toFixed(1)} ${(cx + hw * 1.5).toFixed(1)},${base.toFixed(1)}Z`);
      e.surco.setAttribute('d', ly > .3 ? `M${cx.toFixed(1)},${(yt + 7).toFixed(1)}L${(cx + lx * 2).toFixed(1)},${(yt + 7 + (base - yt) * .35).toFixed(1)}` : ''); e.surco.setAttribute('opacity', (cl01((ly - .3) * 2) * .7).toFixed(2));
      const yp = botAt(cx);
      e.punta.setAttribute('d', lf > .02 ? `M${(cx - 12).toFixed(1)},${(yp - 3).toFixed(1)}C${(cx - 11).toFixed(1)},${(yp + 6 * lf).toFixed(1)} ${(cx + 11).toFixed(1)},${(yp + 6 * lf).toFixed(1)} ${(cx + 12).toFixed(1)},${(yp - 3).toFixed(1)}Z` : '');
    } else { e.lengua.setAttribute('d', ''); e.surco.setAttribute('d', ''); e.punta.setAttribute('d', ''); }
    e.labinf.setAttribute('d', abierta && lb > .02 ? pth(B, false) : ''); e.labinf.setAttribute('opacity', lb.toFixed(3));
    // pico bajo el centro de la «W» (solo con la boca cerrada)
    const pk = enS(M_D, .27), po = cl01(1 - (dep - 1.5) / 6);
    e.pico.setAttribute('d', po > .02 ? `M${(pk[0] - 9).toFixed(1)},${(pk[1] + 4).toFixed(1)}L${(pk[0] + 7).toFixed(1)},${(pk[1] + 4).toFixed(1)}L${(pk[0] + 1).toFixed(1)},${(pk[1] + 20 - 3 * ap).toFixed(1)}Z` : '');
    e.pico.setAttribute('opacity', po.toFixed(3));
    // barbilla: baja con la mandíbula
    const bx = 790 + (xb - 786) * .4, by = 568 + Math.max(0, dep - 6) * .95 - 3 * ap - 2 * lb;
    e.barbilla.setAttribute('d', `M${(bx - 19).toFixed(1)},${(by + 1).toFixed(1)}C${(bx - 10).toFixed(1)},${(by - 7).toFixed(1)} ${(bx + 9).toFixed(1)},${(by - 8).toFixed(1)} ${(bx + 19).toFixed(1)},${(by - 3).toFixed(1)}C${(bx + 9).toFixed(1)},${(by + 6).toFixed(1)} ${(bx - 9).toFixed(1)},${(by + 7).toFixed(1)} ${(bx - 19).toFixed(1)},${(by + 1).toFixed(1)}Z`);
    // bigotes: suben al sonreír o al estirar la boca, bajan y se juntan con la boca redonda; un leve vaivén al hablar
    const th = 3.2 * w + 2.8 * sp - 2 * sn - 2.6 * r - 1.4 * ab;
    for (const [k, el] of e.big) {
      const izq = k[0] === 'i', ab2 = k[1] === 'b', P = BIGOTES[k][0], a = (th * (ab2 ? 1.2 : 1) + .5 * Math.sin(t * 1.3 + (ab2 ? 1 : 0) + (izq ? 0 : 2))) * (izq ? 1 : -1);
      el.setAttribute('transform', `rotate(${a.toFixed(2)} ${P[0]} ${P[1]})`);
    }
  }
  // ---------- de la voz a la boca: coarticulación ----------
  // Cada sonido tiene un objetivo (valores de la boca) y una «dominancia» por valor: la m, b y p mandan en cerrar los labios,
  // la l, n, t y r en subir la lengua, las vocales en abrir. En cada instante la boca es el promedio de los sonidos cercanos
  // pesado por su dominancia y su cercanía (modelo de Cohen y Massaro): así anticipa la vocal que viene, pasa por posiciones
  // intermedias y nunca salta de golpe.
  const PARAMS = ['ab', 'an', 'ds', 'di', 'ly', 'lx', 'lf', 'la', 'lb', 'ap'];
  const VISEMAS = {
    silencio: {}, respiro: { ab: .05, ds: .35 },
    a: { ab: .6, an: .1 }, e: { ab: .42, an: .45, ds: .85, di: .6, ly: .15 }, i: { ab: .3, an: .7, ds: .9, di: .8, ly: .2 },
    o: { ab: .6, an: -.9 }, u: { ab: .34, an: -1 },
    m: { ap: 1 }, f: { ab: .05, an: .1, ds: 1, lb: 1 }, s: { ab: .07, an: .35, ds: 1, di: 1 }, ch: { ab: .1, an: -.35, ds: 1, di: 1 },
    y: { ab: .18, an: .25, ds: .6, di: .3, ly: .85 }, l: { ab: .3, ly: 1 }, n: { ab: .2, ds: .2, ly: .95 },
    d: { ab: .16, ds: .5, ly: .6, lf: 1 }, r: { ab: .24, ly: .9 }, k: { ab: .26, ds: .2, la: 1 },
    // las 11 bocas originales, para los anuncios que las piden por nombre
    cerrada: {}, dientes: { ab: .38, an: .35, ds: .9, di: .8 }, 'dientes-2': { ab: .45, an: .45, ds: .9, di: .8 }, 'dientes-chica': { ab: .08, an: .3, ds: 1, di: 1 },
    'lengua-1': { ab: .36, ly: 1, lx: -.5 }, 'lengua-2': { ab: .42, ly: 1, lx: .1 }, 'lengua-3': { ab: .36, ly: .9, lx: .55 },
    abierta: { ab: .5, an: .1 }, 'abierta-2': { ab: .68, an: .05 }, 'muy-abierta': { ab: 1, an: -.4 }
  };
  const DOM = {
    m: { ab: 12, ap: 12, an: 2, ds: 3, di: 3, lb: 3, ly: .2, lx: .2, lf: .2, la: .2 }, f: { ab: 6, lb: 8, ds: 6, an: 1, ly: .3, lf: .3, la: .3 },
    s: { ab: 1.6, ds: 4, di: 4, an: 1.2, ly: .4, lf: 1, la: .4 }, ch: { ab: 1.6, ds: 4, di: 4, an: 2, ly: .4, lf: 1, la: .4 }, y: { ly: 4, ab: .8, ds: 2, di: 1 },
    l: { ly: 5, lf: 5, lx: 3, ab: .5, an: .4, ds: 1 }, k: { la: 3, ab: .3, an: .25, ds: .3, di: .3, ly: .3 },
    vocal: { ab: 1.6, an: 1.2 }
  };
  DOM.n = DOM.d = DOM.r = DOM.l;
  const claseDe = (s, prev) => 'aeiou'.includes(s) ? s : 'bpm'.includes(s) ? 'm' : s === 'f' ? 'f' : s === 'ch' ? 'ch' : s === 'y' ? 'y' : s === 'l' ? 'l' :
    s === 'n' || s === 't' ? 'n' : s === 'd' ? (prev && 'aeiour'.includes(prev) ? 'd' : 'n') : s === 'r' || s === 'rr' ? 'r' : 'kgj'.includes(s) ? 'k' : 's';
  const VOC_ = 'aeiou';
  function segmentos(D) {
    if (D._segBoca) return D._segBoca;
    const F = (D.fonemas || []).slice().sort((a, b) => a.t0 - b.t0), E = D.boca || [], S = [];
    const ener = f => { if (f.e != null) return f.e; let s = 0, n = 0; for (let k = Math.floor(f.t0 * 30); k <= Math.ceil(f.t1 * 30) && k < E.length; k++) { s += E[k] || 0; n++; } return n ? s / n : .5; };
    const sil = (t0, t1, largo) => { if (t1 - t0 < .04) return; if (largo && t1 - t0 > .3) { S.push({ k: 'silencio', t0, t1: t1 - .17, tau: .07 }); S.push({ k: 'respiro', t0: t1 - .17, t1: t1 - .03, tau: .05 }); } else S.push({ k: largo ? 'silencio' : 'respiro', t0, t1, tau: .06 }); };
    if (F.length) sil(-5, F[0].t0, true);
    F.forEach((f, i) => {
      const prev = i ? F[i - 1] : null, k = claseDe(f.f, prev && prev.t1 > f.t0 - .08 ? prev.f : null), base = VISEMAS[k], v = {};
      let h1 = Math.sin(i * 12.9898) * 43758.5453; h1 -= Math.floor(h1); let h2 = Math.sin(i * 78.233) * 12543.11; h2 -= Math.floor(h2);
      for (const p of PARAMS) v[p] = base[p] || 0;
      if (VOC_.includes(k)) {
        const e = ener(f), fuerte = cl01((e - .72) / .22);
        v.ab = Math.min(1, v.ab * (.7 + .6 * e) * (f.tonica ? 1.18 : 1) * (1 + .08 * (h1 * 2 - 1)));
        if (k === 'a') { v.ab = Math.min(1, v.ab + .3 * fuerte); v.an += -.45 * fuerte; }
        if (k === 'o') v.ab = Math.min(1, v.ab + .2 * fuerte);
        v.an += .06 * (h2 * 2 - 1);
      }
      if ('lnrdy'.includes(k)) v.lx = .55 * (h2 * 2 - 1);
      S.push({ k, v, dom: DOM[k] || (VOC_.includes(k) ? DOM.vocal : {}), t0: f.t0, t1: Math.max(f.t1, f.t0 + .03), tau: VOC_.includes(k) ? .055 : .045, rr: f.f === 'rr' });
      const sig = F[i + 1]; if (sig) sil(f.t1, sig.t0, sig.t0 - f.t1 > .45); else sil(f.t1, f.t1 + 30, true);
    });
    return (D._segBoca = S);
  }
  function hablar(D, t, adelanto = .04) {
    const S = segmentos(D), te = t + adelanto, num = {}, den = {};
    for (const p of PARAMS) { num[p] = 0; den[p] = 0; }
    let mejor = null, gm = 0, rr = 0;
    for (const s of S) {
      if (s.t1 < te - .5 || s.t0 > te + .5) continue;
      const c = (s.t0 + s.t1) / 2, h = (s.t1 - s.t0) / 2, d = Math.max(0, Math.abs(te - c) - .5 * h), g = Math.exp(-(d / s.tau) * (d / s.tau));
      const v = s.v || VISEMAS[s.k], dm = s.dom || {}, base = s.k === 'silencio' ? 2.5 : s.k === 'respiro' ? 1.5 : 1;
      for (const p of PARAMS) { const wgt = g * (dm[p] ?? base); num[p] += wgt * (v[p] || 0); den[p] += wgt; }
      if (g > gm) { gm = g; mejor = s.k; }
      if (s.rr && te >= s.t0 && te < s.t1) rr = 1;
    }
    const o = { voz: 1, nombre: mejor || 'silencio' };
    for (const p of PARAMS) o[p] = den[p] > 1e-6 ? num[p] / den[p] : 0;
    if (rr) { const k = Math.round(te * 30) % 3; o.ly = Math.min(1, o.ly + [0, .14, -.12][k]); o.lx += [-.35, .3, 0][k]; }   // la rr vibra (ciclo de 3 cuadros)
    return o;
  }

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
    // cabeza sin boca ni bigotes (sprites/cabeza-limpia/): la boca y los bigotes se dibujan en vector encima
    const id = ++CONTADOR, CL = `${SPR}cabeza-limpia/`, H0 = `${CL}pose3-cabeza-abiertos-0.png`;
    head.innerHTML = `<defs><clipPath id="aoi${id}"><path d="${OREJA_I[1]}"/></clipPath><clipPath id="aod${id}"><path d="${OREJA_D[1]}"/></clipPath>
        <clipPath id="abase${id}"><path d="${BASES}"/></clipPath>
        <clipPath id="acara${id}"><path clip-rule="evenodd" d="M-200,-200 H1920 V900 H-200Z ${OREJA_I[0]} ${OREJA_D[0]}"/></clipPath></defs>
      <image href="${H0}" width="1720" height="682" clip-path="url(#abase${id})"/>
      <g class="oi"><image href="${H0}" width="1720" height="682" clip-path="url(#aoi${id})"/></g><g class="od"><image href="${H0}" width="1720" height="682" clip-path="url(#aod${id})"/></g>
      <g class="cara" clip-path="url(#acara${id})"></g>`;
    const cara = head.querySelector('.cara'), orejas = [head.querySelector('.oi'), head.querySelector('.od')];
    for (const o of OJOS) for (let m = 0; m < 1; m++) { const i = document.createElementNS(NS, 'image'); i.setAttribute('href', `${CL}pose3-cabeza-${o}-${m}.png`); i.setAttribute('width', 1720); i.setAttribute('height', 682); i.style.visibility = 'hidden'; cara.appendChild(i); imgs[o + '-' + m] = i; }
    // Boca articulada y bigotes, en vector sobre la cara (ver «boca articulada» arriba).
    const gBoca = document.createElementNS(NS, 'g'); cara.appendChild(gBoca);
    const boca = crearBoca(gBoca, id); let bocaClave = null;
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
      // p: { ojos: abiertos|medio|cerrados|guino, boca: con el motor, bocaAt(t) (o un visema de Ania.VISEMAS, o valores {ab, an, …}),
      //      sonrisa (−1 seria … 0 como el dibujo … 1 sonriente; se suma a la boca), tilt, izq, der (postura o [hombro, codo, mano, ángulo]), wigI, wigD,
      //      pIzq, pDer (postura o [cadera, rodilla, escala del muslo]), t (segundos: activa respiración, inercia y cola),
      //      cola (amplitud), cadera (desplazamiento lateral de la cadera), giro (balanceo del torso), estetoscopio, gafete, sombra,
      //      enfasis (0..1: asiente con la cabeza al remarcar una palabra), orejas (grados hacia afuera, o [izq, der]; negativo = hacia adentro),
      //      estira (1 = normal; >1 se estira, <1 se aplasta, p. ej. al agacharse antes de brincar), piernas (false = ocultarlas, p. ej. sentada en la motoneta) }
      pose(p = {}) {
        const t = p.t; dt = (t != null && tPrev != null && t > tPrev && t - tPrev < .2) ? t - tPrev : null; if (t != null) tPrev = t;
        const k = (p.ojos || 'abiertos') + '-0';
        if (cur !== k) { if (cur) imgs[cur].style.visibility = 'hidden'; imgs[k].style.visibility = 'visible'; cur = k; }
        // boca: valores de la boca articulada (Ania.hablar o bocaAt del motor), nombre de un visema (Ania.VISEMAS, que incluye
        // las 11 bocas originales) o número 0..4 (compatibilidad: 0 cerrada … 4 muy abierta)
        const bIn = p.boca, q = {};
        const obj = bIn && typeof bIn === 'object' ? bIn : VISEMAS[typeof bIn === 'string' ? bIn : BOCA_NUM[Math.round(bIn ?? 0)]] || {};
        for (const kk of PARAMS) q[kk] = obj[kk] || 0;
        // las bocas por nombre cambian de golpe: un resorte rápido les da posiciones intermedias (la que viene de la voz ya es suave)
        if (!obj.voz) for (const kk of PARAMS) q[kk] = res('b' + kk, q[kk], 9, .8);
        q.so = res('bso', (p.sonrisa ?? 0) + (obj.so || 0), 3, .8);
        dibujarBoca(boca, q, t || 0);
        const tt = t || 0;
        cache.resp = t != null ? (Math.sin(tt * 2.1) + 1) / 2 : 0; cache.vivo = t != null;
        const idle = t != null ? 1.1 * Math.sin(tt * .9) + .5 * Math.sin(tt * 1.7 + 1) : 0;
        est.sway = (p.giro || 0) + idle * (p.quieta === false ? 0 : 1); est.cad = p.cadera || 0; est.t = tt; est.amp = p.cola ?? 1;
        est.tilt = res('tilt', (p.tilt || 0) - est.sway * .6, 2.2, .42);
        est.nod = res('nod', q.ab * 6.4 + (p.enfasis || 0) * 16, 5, .55);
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
  window.Ania.imagenes = (spr = '../../marca/annia/sprites/') => OJOS.map(o => `${spr}cabeza-limpia/pose3-cabeza-${o}-0.png`);
  window.Ania.BOCAS = BOCAS;
  window.Ania.VISEMAS = VISEMAS;
  window.Ania.PARAMS_BOCA = PARAMS;
  // Boca de cada instante a partir de la voz (TIEMPOS con «fonemas» de herramientas/visemas.py); el motor la usa en bocaAt(t).
  window.Ania.hablar = hablar;
})();
