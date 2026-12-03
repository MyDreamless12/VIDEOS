// Anuncio «Genérico o de patente»: dibujos compartidos por las dos versiones (redes 9:16 y sala 16:9).
// Estilo plano de Ania: contorno #3A3A3A, sombras planas. Cada función devuelve texto SVG en coordenadas locales.
// Idea tomada de un video de referencia de otra farmacia (balanza, patente con candado, pruebas, sangre, lo de fuera);
// los dibujos y el guion son propios.
(() => {
  const OL = '#3A3A3A', NAVY = '#245AA7', NAVY2 = '#17295A', RED = '#FD4E57', YE = '#FFD43B', OK = '#20B26B';
  const CIAN = '#7FF3FF', CIAN2 = '#1BB8D0', ORO = '#F6C54E', ORO2 = '#DDA23A', ORO3 = '#A9741C', MOR = '#5B3FA0', MOR2 = '#432D7E', MOR3 = '#7B5FC4';
  const FONT = 'font-family="Inter,sans-serif"';
  const st = (w = 6, c = OL) => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const tx = (s, x, y, size, fill, w = 900, anchor = 'middle', extra = '') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${w}" fill="${fill}" text-anchor="${anchor}" dominant-baseline="middle" ${FONT} ${extra}>${s}</text>`;
  const f1 = v => (+v).toFixed(1);

  // ---------- cajas de medicamento (apoyadas en (0,0), centradas) ----------
  function caja(tipo, w = 200, h = 150) {
    const g = tipo === 'generico', d = Math.round(w * .13);
    const cF = g ? '#FFFFFF' : MOR, cT = g ? '#EEF3FA' : MOR3, cS = g ? '#CBD8EA' : MOR2, banda = g ? NAVY : ORO, tB = g ? '#fff' : NAVY2, sub = g ? NAVY2 : '#fff';
    return `<path d="M${-w / 2},${-h} L${-w / 2 + d},${-h - d * .7} L${w / 2 + d},${-h - d * .7} L${w / 2},${-h}Z" fill="${cT}" ${st(5)}/>
      <path d="M${w / 2},${-h} L${w / 2 + d},${-h - d * .7} L${w / 2 + d},${-d * .7} L${w / 2},0Z" fill="${cS}" ${st(5)}/>
      <rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" rx="6" fill="${cF}"/>
      <rect x="${-w / 2}" y="${f1(-h * .64)}" width="${w}" height="${f1(h * .34)}" fill="${banda}"/>
      ${g ? `<rect x="${-w / 2}" y="${f1(-h * .25)}" width="${w}" height="${f1(h * .05)}" fill="#8FD0FF"/>` : `<path d="M${f1(w * .26)},${f1(-h * .9)} l${f1(w * .03)},${f1(h * .06)} l${f1(w * .06)},${f1(h * .015)} l${f1(-w * .045)},${f1(h * .045)} l${f1(w * .012)},${f1(h * .065)} l${f1(-w * .057)},${f1(-h * .03)} l${f1(-w * .057)},${f1(h * .03)} l${f1(w * .012)},${f1(-h * .065)} l${f1(-w * .045)},${f1(-h * .045)} l${f1(w * .06)},${f1(-h * .015)}Z" fill="${ORO}"/>`}
      ${tx(g ? 'GENÉRICO' : 'PATENTE', 0, f1(-h * .47), f1(h * .19), tB)}
      ${tx('Tabletas', 0, f1(-h * .12), f1(h * .1), sub, 700)}
      <rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" rx="6" fill="none" ${st(5)}/>`;
  }
  // la misma caja vista «por rayos X»: contorno brillante y el blíster de pastillas por dentro
  function cajaRayos(tipo, w = 200, h = 150) {
    const c = tipo === 'generico' ? '#BDF7FF' : '#D8CCFF', d = Math.round(w * .13);
    let s = `<path d="M${-w / 2},${-h} L${-w / 2 + d},${-h - d * .7} L${w / 2 + d},${-h - d * .7} L${w / 2 + d},${-d * .7} L${w / 2},0 L${-w / 2},0Z" fill="${c}" opacity=".22"/>
      <path d="M${-w / 2},${-h} L${-w / 2 + d},${-h - d * .7} L${w / 2 + d},${-h - d * .7} L${w / 2 + d},${-d * .7} L${w / 2},0 L${-w / 2},0Z M${-w / 2},${-h} L${w / 2},${-h} L${w / 2},0 M${w / 2},${-h} L${w / 2 + d},${-h - d * .7}" fill="none" stroke="${CIAN}" stroke-width="5" stroke-linejoin="round"/>
      <rect x="${f1(-w * .38)}" y="${f1(-h * .82)}" width="${f1(w * .76)}" height="${f1(h * .62)}" rx="14" fill="#E6F2FA" opacity=".9" stroke="${CIAN2}" stroke-width="4"/>`;
    for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) s += `<circle cx="${f1(-w * .27 + i * w * .18)}" cy="${f1(-h * .66 + r * h * .3)}" r="${f1(h * .1)}" fill="#fff" stroke="#8FA4BC" stroke-width="3"/><circle cx="${f1(-w * .27 + i * w * .18)}" cy="${f1(-h * .66 + r * h * .3)}" r="${f1(h * .14)}" fill="${CIAN}" opacity=".25"/>`;
    return s;
  }
  // etiqueta de precio que cuelga de un hilo (el agujero está en (0,0))
  function etiqueta(texto, w = 120, h = 70, fondo = RED) {
    return `<path d="M0,-12 L${w / 2},10 L${w / 2},${h} L${-w / 2},${h} L${-w / 2},10Z" fill="${fondo}" ${st(5)}/><circle cx="0" cy="4" r="7" fill="#fff" ${st(3)}/>${tx(texto, 0, f1(h * .62), f1(h * .5), '#fff', 900)}`;
  }
  const moneda = (r = 26) => `<circle r="${r}" fill="${ORO}" stroke="${ORO3}" stroke-width="${f1(r * .14)}"/><circle r="${f1(r * .7)}" fill="none" stroke="${ORO2}" stroke-width="${f1(r * .1)}"/>${tx('$', 0, f1(r * .06), f1(r * 1.05), ORO3, 900)}`;

  // ---------- molécula (la sustancia activa), brillante ----------
  function molecula(k = 1, c = CIAN) {
    const R = 40 * k, P = [];
    for (let i = 0; i < 6; i++) { const a = Math.PI / 6 + i * Math.PI / 3; P.push([R * Math.cos(a), R * Math.sin(a)]); }
    const ramas = [[4, [0, -84 * k], RED], [2, [-76 * k, 44 * k], '#6E9BFF'], [0, [76 * k, 44 * k], '#FFFFFF']];
    let s = `<circle r="${f1(125 * k)}" fill="url(#gnGlow)"/>`;
    s += `<path d="M${P.map(p => p.map(f1).join(',')).join(' L')}Z" fill="none" stroke="#fff" stroke-width="${f1(7 * k)}" stroke-linejoin="round"/>`;
    s += `<path d="M${f1(P[0][0] * .7)},${f1(P[0][1] * .7)} L${f1(P[1][0] * .7)},${f1(P[1][1] * .7)} M${f1(P[2][0] * .7)},${f1(P[2][1] * .7)} L${f1(P[3][0] * .7)},${f1(P[3][1] * .7)} M${f1(P[4][0] * .7)},${f1(P[4][1] * .7)} L${f1(P[5][0] * .7)},${f1(P[5][1] * .7)}" stroke="#fff" stroke-width="${f1(4 * k)}" stroke-linecap="round" opacity=".8"/>`;
    for (const [i, [x, y]] of ramas) s += `<path d="M${f1(P[i][0])},${f1(P[i][1])} L${f1(x)},${f1(y)}" stroke="#fff" stroke-width="${f1(7 * k)}" stroke-linecap="round"/>`;
    for (const [x, y] of P) s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(12 * k)}" fill="${c}" stroke="#fff" stroke-width="${f1(3.5 * k)}"/>`;
    for (const [, [x, y], col] of ramas) s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(16 * k)}" fill="${col}" stroke="#fff" stroke-width="${f1(4 * k)}"/>`;
    return s;
  }

  // ---------- balanza dorada ----------
  const BAL = { py: -175, L: 280, c: 205 };
  const balanzaBase = () => `<ellipse cx="0" cy="314" rx="180" ry="30" fill="${ORO3}" opacity=".55"/>
    <path d="M-165,312 C-150,276 150,276 165,312Z" fill="${ORO2}" ${st(5)}/>
    <rect x="-62" y="248" width="124" height="42" rx="12" fill="${ORO}" ${st(5)}/>
    <rect x="-17" y="${BAL.py}" width="34" height="${262 - BAL.py}" rx="10" fill="${ORO}" ${st(5)}/><rect x="-7" y="${BAL.py + 14}" width="8" height="${236 - BAL.py}" rx="4" fill="#FFE7A3" opacity=".85"/>
    <path d="M0,${BAL.py - 74} L20,${BAL.py - 44} L0,${BAL.py - 14} L-20,${BAL.py - 44}Z" fill="${ORO}" ${st(5)}/>`;
  const viga = () => `<rect x="${-BAL.L - 14}" y="-13" width="${2 * BAL.L + 28}" height="26" rx="13" fill="${ORO}" ${st(5)}/><path d="M${-BAL.L + 10},-4 L${BAL.L - 10},-4" stroke="#FFE7A3" stroke-width="5" stroke-linecap="round"/><circle r="27" fill="${ORO}" ${st(5)}/><circle r="9" fill="${ORO3}"/>`;
  const platillo = () => { const c = BAL.c; return `<path d="M0,0 L-120,${c} M0,0 L120,${c}" stroke="${ORO3}" stroke-width="5"/><circle r="11" fill="${ORO}" ${st(4)}/><path d="M-142,${c} C-120,${c + 56} 120,${c + 56} 142,${c}Z" fill="${ORO2}" ${st(5)}/><ellipse cx="0" cy="${c}" rx="142" ry="15" fill="${ORO}" ${st(5)}/>`; };

  // ---------- fondos de pantalla completa ----------
  function estantes(W, H, rnd, colores, op = .4, paso = 175) {
    let s = '';
    for (let y = 40; y < H; y += paso) {
      let x = -10;
      while (x < W) { const w = 26 + rnd() * 46, h = 46 + rnd() * (paso - 90); s += `<rect x="${f1(x)}" y="${f1(y + paso - 34 - h)}" width="${f1(w)}" height="${f1(h)}" rx="4" fill="${colores[Math.floor(rnd() * colores.length)]}" opacity="${op}"/>`; x += w + 4 + rnd() * 10; }
      s += `<rect x="0" y="${y + paso - 34}" width="${W}" height="16" fill="#071A2B" opacity=".6"/>`;
    }
    return s;
  }
  const fondo = {
    farmacia: (W, H, rnd) => `<rect width="${W}" height="${H}" fill="url(#gnFar)"/>${estantes(W, H, rnd, ['#2C6E8F', '#3E8FB0', '#245AA7', '#5BA3C9', '#7B5FC4', '#1FA5A0', '#E2EEF7'])}<rect width="${W}" height="${H}" fill="url(#gnVineta)"/>`,
    morado: (W, H) => `<rect width="${W}" height="${H}" fill="url(#gnMor)"/>${[-1, 1].map(d => `<path d="M${W / 2 + d * W * .38},-40 L${W / 2 + d * W * .08},${H} L${W / 2 + d * W * .3},${H}Z" fill="#B8A2FF" opacity=".08"/>`).join('')}<rect width="${W}" height="${H}" fill="url(#gnVineta)"/>`,
    boveda: (W, H, rnd, cx, cy) => `<rect width="${W}" height="${H}" fill="url(#gnBov)"/>${[1, 2, 3, 4, 5].map(i => `<circle cx="${cx}" cy="${cy}" r="${i * 150}" fill="none" stroke="#4A7BD8" stroke-width="3" opacity="${(.28 - i * .04).toFixed(2)}"/>`).join('')}<rect width="${W}" height="${H}" fill="url(#gnVineta)"/>`,
    lab: (W, H) => `<rect width="${W}" height="${H}" fill="url(#gnLab)"/>${Array.from({ length: Math.ceil(W / 90) }, (_, i) => `<rect x="${i * 90}" y="0" width="2" height="${H}" fill="#9FF4EC" opacity=".07"/>`).join('')}${Array.from({ length: Math.ceil(H / 90) }, (_, i) => `<rect x="0" y="${i * 90}" width="${W}" height="2" fill="#9FF4EC" opacity=".07"/>`).join('')}<rect width="${W}" height="${H}" fill="url(#gnVineta)"/>`,
    sangre: (W, H) => `<rect width="${W}" height="${H}" fill="url(#gnSan)"/><rect width="${W}" height="${H}" fill="url(#gnVineta)"/>`,
    azul: (W, H, rnd) => `<rect width="${W}" height="${H}" fill="url(#gnAzul)"/>${Array.from({ length: 40 }, () => `<circle cx="${f1(rnd() * W)}" cy="${f1(rnd() * H)}" r="${f1(1.5 + rnd() * 3)}" fill="#fff" opacity="${(.15 + rnd() * .35).toFixed(2)}"/>`).join('')}<rect width="${W}" height="${H}" fill="url(#gnVineta)"/>`,
    calma: (W, H) => `<rect width="${W}" height="${H}" fill="url(#gnCalma)"/><rect width="${W}" height="${H}" fill="url(#gnVineta)"/>`
  };
  // glóbulos rojos que flotan (cada uno es un <g> que se mueve en el cuadro)
  const globulo = r => `<ellipse rx="${r}" ry="${f1(r * .8)}" fill="#D9263F"/><ellipse rx="${f1(r * .55)}" ry="${f1(r * .4)}" fill="#A8152B" opacity=".7"/>`;
  const mostrador = (y = 300, w = 2600) => `<rect x="${-w / 2}" y="${y}" width="${w}" height="900" fill="#167E86"/><rect x="${-w / 2}" y="${y}" width="${w}" height="24" fill="#7FE3D8"/><rect x="${-w / 2}" y="${y + 24}" width="${w}" height="10" fill="#0F5F66"/>${Array.from({ length: 30 }, (_, i) => `<rect x="${-w / 2 + i * 180}" y="${y + 60}" width="160" height="240" rx="10" fill="#1A8F98" opacity=".7"/>`).join('')}`;

  // ---------- investigación, pruebas con pacientes y publicidad ----------
  const matraz = () => `<path d="M-28,-170 L28,-170 L28,-70 L120,92 C130,112 118,124 98,124 L-98,124 C-118,124 -130,112 -120,92 L-28,-70Z" fill="#EAF7FF" fill-opacity=".85" ${st(6)}/>
    <path d="M-70,20 L70,20 L112,96 C118,108 110,116 98,116 L-98,116 C-110,116 -118,108 -112,96Z" fill="${CIAN2}"/><path d="M-70,20 C-30,30 30,10 70,20" fill="none" stroke="${CIAN}" stroke-width="6"/>
    <circle class="burbuja" cx="-30" cy="70" r="10" fill="#fff" opacity=".7"/><circle class="burbuja" cx="20" cy="90" r="7" fill="#fff" opacity=".7"/><circle class="burbuja" cx="40" cy="50" r="12" fill="#fff" opacity=".6"/>
    <rect x="-38" y="-184" width="76" height="20" rx="8" fill="#fff" ${st(5)}/><path d="M-12,-150 L-12,-90" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".8"/>`;
  const portapapeles = () => `<rect x="-120" y="-160" width="240" height="320" rx="18" fill="#B7793E" ${st(6)}/><rect x="-98" y="-128" width="196" height="268" rx="8" fill="#fff" ${st(4)}/>
    <rect x="-44" y="-176" width="88" height="40" rx="10" fill="#9AA6B8" ${st(5)}/>
    <path d="M-76,-20 L-40,-50 L-6,-34 L30,-80 L74,-96" fill="none" stroke="${CIAN2}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
    ${[20, 66, 112].map(y => `<rect x="-78" y="${y - 14}" width="28" height="28" rx="6" fill="none" stroke="#9AA6B8" stroke-width="4"/><path d="M-72,${y} L-64,${y + 8} L-50,${y - 10}" fill="none" stroke="${OK}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><rect x="-36" y="${y - 6}" width="110" height="12" rx="6" fill="#C9D3E3"/>`).join('')}`;
  const pacientes = () => [[-95, '#E8A27B', '#4680CF'], [0, '#C98A5E', RED], [95, '#F0C3A0', OK]].map(([x, piel, ropa]) => `<g transform="translate(${x} 0)"><path d="M-44,70 C-44,20 44,20 44,70Z" fill="${ropa}" ${st(5)}/><circle cx="0" cy="-2" r="30" fill="${piel}" ${st(5)}/></g>`).join('');
  const espectacular = () => `<rect x="-14" y="60" width="18" height="120" fill="#6B7A90" ${st(4)}/><rect x="70" y="60" width="18" height="120" fill="#6B7A90" ${st(4)}/>
    <rect x="-170" y="-130" width="340" height="200" rx="16" fill="${MOR3}" ${st(6)}/><rect x="-150" y="-112" width="300" height="164" rx="10" fill="#2B1B5A"/>
    ${Array.from({ length: 8 }, (_, i) => `<path d="M0,-30 L${f1(Math.cos(i * Math.PI / 4) * 200)},${f1(-30 + Math.sin(i * Math.PI / 4) * 200)}" stroke="#FFE7A3" stroke-width="18" opacity=".1"/>`).join('')}
    <g transform="translate(-10 30) scale(.62)">${caja('patente')}</g>
    ${tx('¡NUEVO!', 96, -82, 26, YE, 900, 'middle', 'transform="rotate(12 96 -82)"')}
    ${Array.from({ length: 12 }, (_, i) => { const u = i / 11; return `<circle class="foco" cx="${f1(-160 + 320 * u)}" cy="-122" r="7" fill="${YE}" ${st(2)}/>`; }).join('')}`;

  // ---------- patente: vitrina, candado, calendario ----------
  const pedestalVitrina = () => `<rect x="-160" y="150" width="320" height="56" rx="12" fill="${ORO2}" ${st(6)}/>${tx('PATENTE', 0, 179, 30, NAVY2)}`;
  const vitrina = () => `<rect x="-136" y="-196" width="272" height="346" rx="16" fill="#AEE6FF" fill-opacity=".14" stroke="${ORO}" stroke-width="10"/>
    <path d="M-100,-170 L-60,-170 L-120,-60 L-120,-110Z M60,120 L100,40 L100,90 L80,120Z" fill="#fff" opacity=".16"/>
    <rect x="-150" y="-214" width="300" height="30" rx="10" fill="${ORO}" ${st(6)}/>`;
  const candadoCuerpo = () => `<rect x="-46" y="-6" width="92" height="76" rx="16" fill="${ORO}" ${st(6)}/><rect x="-46" y="-6" width="92" height="20" rx="8" fill="#FFE7A3" opacity=".6"/><circle cx="0" cy="26" r="11" fill="${ORO3}"/><rect x="-5" y="28" width="10" height="26" rx="4" fill="${ORO3}"/>`;
  const candadoArco = () => `<path d="M-28,0 L-28,-34 C-28,-72 28,-72 28,-34 L28,0" fill="none" stroke="${OL}" stroke-width="22" stroke-linecap="round"/><path d="M-28,0 L-28,-34 C-28,-72 28,-72 28,-34 L28,0" fill="none" stroke="#C9D3E3" stroke-width="13" stroke-linecap="round"/>`;
  const calendario = () => `<rect x="-78" y="-84" width="156" height="178" rx="18" fill="#fff" ${st(6)}/><path d="M-78,-36 L-78,-66 C-78,-76 -70,-84 -60,-84 L60,-84 C70,-84 78,-76 78,-66 L78,-36Z" fill="${RED}" ${st(6)}/>
    <rect x="-46" y="-100" width="14" height="34" rx="7" fill="#C9D3E3" ${st(4)}/><rect x="32" y="-100" width="14" height="34" rx="7" fill="#C9D3E3" ${st(4)}/>
    <text class="num" x="0" y="18" font-size="80" font-weight="900" fill="${NAVY2}" text-anchor="middle" dominant-baseline="middle" ${FONT}>1</text>${tx('años', 0, 70, 26, '#71809A', 800)}`;

  // ---------- brazo de laboratorio (robot), con articulaciones .s1, .s2 y .pinza ----------
  const BR_L1 = 230, BR_L2 = 210;
  function brazoRobot(color) {
    const seg = L => `<rect x="-20" y="-20" width="${L + 40}" height="40" rx="20" fill="${color}" ${st(6)}/><rect x="6" y="-8" width="${L - 12}" height="8" rx="4" fill="#fff" opacity=".45"/>`;
    return `<path d="M-64,46 L64,46 L48,4 L-48,4Z" fill="#5C6B80" ${st(6)}/>
      <g class="s1">${seg(BR_L1)}<circle r="30" fill="#E9EEF6" ${st(6)}/><circle r="10" fill="#5C6B80"/>
        <g class="s2">${seg(BR_L2)}<circle r="25" fill="#E9EEF6" ${st(6)}/><circle r="8" fill="#5C6B80"/>
          <g class="pinza"><circle r="18" fill="#E9EEF6" ${st(5)}/><path class="dedoA" d="M8,-10 L42,-26 L58,-12" fill="none" stroke="${OL}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/><path class="dedoA2" d="M8,-10 L42,-26 L58,-12" fill="none" stroke="#C9D3E3" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
            <path class="dedoB" d="M8,10 L42,26 L58,12" fill="none" stroke="${OL}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/><path class="dedoB2" d="M8,10 L42,26 L58,12" fill="none" stroke="#C9D3E3" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>
        </g></g>`;
  }
  // cinemática inversa de dos segmentos: ángulos (grados) para que la pinza llegue a (tx, ty) desde la base (0, 0)
  function ik(tx_, ty, codo = 1) {
    let d = Math.hypot(tx_, ty); d = Math.min(d, BR_L1 + BR_L2 - 2); d = Math.max(d, Math.abs(BR_L1 - BR_L2) + 2);
    const th = Math.atan2(ty, tx_), c2 = (d * d - BR_L1 * BR_L1 - BR_L2 * BR_L2) / (2 * BR_L1 * BR_L2), a2 = codo * Math.acos(Math.max(-1, Math.min(1, c2)));
    const a1 = th - Math.atan2(BR_L2 * Math.sin(a2), BR_L1 + BR_L2 * Math.cos(a2));
    return [a1 * 180 / Math.PI, a2 * 180 / Math.PI, th * 180 / Math.PI];
  }

  // ---------- banda, arco de pruebas, tubos de ensayo, cronómetro ----------
  const banda = (w = 1100) => `<rect x="${-w / 2}" y="0" width="${w}" height="46" rx="23" fill="#2E3A4E" ${st(6)}/><path class="cinta" d="M${-w / 2 + 24},8 L${w / 2 - 24},8" stroke="#6F7E96" stroke-width="6" stroke-dasharray="26 22"/>${Array.from({ length: Math.floor(w / 110) }, (_, i) => `<circle cx="${f1(-w / 2 + 55 + i * 110)}" cy="26" r="12" fill="#8A97AB" ${st(4)}/>`).join('')}`;
  const arco = () => `<rect x="-170" y="-230" width="44" height="430" rx="14" fill="#DDE6F0" ${st(6)}/><rect x="126" y="-230" width="44" height="430" rx="14" fill="#DDE6F0" ${st(6)}/>
    <rect x="-190" y="-266" width="380" height="64" rx="22" fill="#C9D3E3" ${st(6)}/><rect x="-150" y="-250" width="300" height="12" rx="6" fill="#fff" opacity=".6"/>
    <circle class="foco" cx="0" cy="-292" r="24" fill="${RED}" ${st(5)}/><circle class="halo" cx="0" cy="-292" r="70" fill="${RED}" opacity=".25"/>
    <rect class="haz" x="-126" y="-190" width="252" height="12" rx="6" fill="${CIAN}" opacity=".75"/>`;
  const tuboForma = 'M-56,-215 L-56,150 C-56,226 56,226 56,150 L56,-215Z';
  const tubo = (id) => `<path d="${tuboForma}" fill="#2A0710" fill-opacity=".35"/>
    <g clip-path="url(#${id})"><rect x="-70" y="-150" width="140" height="380" fill="#B3122E"/>${[[-26, -100], [20, -60], [-20, -10], [26, 30], [-28, 70], [18, 110], [-6, 160], [30, 190], [-30, 190]].map(([x, y]) => `<g transform="translate(${x} ${y})">${globulo(17)}</g>`).join('')}
      <g class="med"><rect x="-70" y="0" width="140" height="400" fill="${CIAN}" opacity=".9"/><path d="M-70,0 C-40,-12 -20,12 0,0 C20,-12 40,12 70,0" fill="none" stroke="#fff" stroke-width="6"/></g></g>
    <path d="${tuboForma}" fill="none" stroke="#fff" stroke-width="7"/><path d="M-34,-180 L-34,120" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".35"/>
    <rect x="-72" y="-232" width="144" height="22" rx="10" fill="#fff" ${st(5)}/>`;
  const cronometro = () => `<rect x="-14" y="-100" width="28" height="26" rx="6" fill="#C9D3E3" ${st(5)}/><rect x="-26" y="-112" width="52" height="16" rx="6" fill="#C9D3E3" ${st(5)}/>
    <circle r="78" fill="#fff" ${st(8)}/>${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<path d="M${f1(Math.cos(a) * 60)},${f1(Math.sin(a) * 60)} L${f1(Math.cos(a) * 68)},${f1(Math.sin(a) * 68)}" stroke="${OL}" stroke-width="${i % 3 ? 3 : 6}" stroke-linecap="round"/>`; }).join('')}
    <g class="aguja"><path d="M0,10 L0,-56" stroke="${RED}" stroke-width="8" stroke-linecap="round"/></g><circle r="9" fill="${OL}"/>`;

  // ---------- pastillas y sabores ----------
  function pastilla(forma, c1 = '#FFFFFF', c2 = '#E3EAF3') {
    if (forma === 'capsula') return `<rect x="-104" y="-48" width="208" height="96" rx="48" fill="${c1}" ${st(6)}/><path d="M0,-48 L56,-48 C82,-48 104,-26 104,0 C104,26 82,48 56,48 L0,48Z" fill="${c2}" ${st(6)}/><rect x="-82" y="-34" width="70" height="16" rx="8" fill="#fff" opacity=".6"/>`;
    if (forma === 'ovalada') return `<ellipse rx="100" ry="60" fill="${c1}" ${st(6)}/><path d="M-60,0 L60,0" stroke="${c2}" stroke-width="7" stroke-linecap="round"/><ellipse cx="-30" cy="-30" rx="36" ry="12" fill="#fff" opacity=".6"/>`;
    return `<circle r="78" fill="${c1}" ${st(6)}/><circle r="62" fill="none" stroke="${c2}" stroke-width="6"/><path d="M-46,0 L46,0" stroke="${c2}" stroke-width="7" stroke-linecap="round"/><ellipse cx="-24" cy="-38" rx="30" ry="11" fill="#fff" opacity=".7"/>`;
  }
  const igual = (w = 90) => `<rect x="${-w / 2}" y="-34" width="${w}" height="24" rx="12" fill="#fff" ${st(6, NAVY2)}/><rect x="${-w / 2}" y="10" width="${w}" height="24" rx="12" fill="#fff" ${st(6, NAVY2)}/>`;
  const fresa = () => `<path d="M0,-30 C40,-34 56,-6 46,22 C36,50 14,66 0,72 C-14,66 -36,50 -46,22 C-56,-6 -40,-34 0,-30Z" fill="#F0344A" ${st(5)}/>${[[-20, -6], [8, -10], [26, 10], [-8, 18], [14, 36], [-26, 26], [0, 52]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="3.5" ry="5" fill="#FFE27A"/>`).join('')}
    <path d="M0,-30 L-26,-46 L-10,-34 L-14,-58 L0,-38 L14,-58 L10,-34 L26,-46Z" fill="#3BB54A" ${st(4)}/>`;
  const pedestal = (texto, c = NAVY) => `<ellipse cx="0" cy="40" rx="160" ry="26" fill="#0B1E4A" opacity=".5"/><rect x="-140" y="-30" width="280" height="70" rx="16" fill="#E9EEF6" ${st(6)}/><ellipse cx="0" cy="-30" rx="140" ry="18" fill="#fff" ${st(6)}/>${tx(texto, 0, 14, 32, c, 900)}`;

  // ---------- receta, lupa, ingredientes, registro sanitario, estetoscopio ----------
  const receta = () => `<rect x="-150" y="-200" width="300" height="400" rx="18" fill="#fff" ${st(6)}/><rect x="-150" y="-200" width="300" height="70" rx="18" fill="${NAVY}" ${st(6)}/>${tx('Receta médica', 0, -164, 30, '#fff', 800)}
    ${tx('Rx', -88, -82, 56, NAVY2, 900)}${[-90, -50, -10, 30, 70].map((y, i) => `<rect x="${i < 2 ? -36 : -110}" y="${y + 10}" width="${[150, 120, 220, 190, 160][i]}" height="12" rx="6" fill="#C9D3E3"/>`).join('')}
    <path d="M-20,150 C0,120 20,170 40,140 C56,118 70,150 96,136" fill="none" stroke="${NAVY}" stroke-width="5" stroke-linecap="round"/><rect x="-40" y="164" width="150" height="4" rx="2" fill="#9AA6B8"/>`;
  const lupa = (r = 74) => `<path d="M${f1(r * .68)},${f1(r * .68)} L${f1(r * 1.6)},${f1(r * 1.6)}" stroke="${OL}" stroke-width="30" stroke-linecap="round"/><path d="M${f1(r * .72)},${f1(r * .72)} L${f1(r * 1.56)},${f1(r * 1.56)}" stroke="#8A5634" stroke-width="20" stroke-linecap="round"/>
    <circle r="${r}" fill="#CDEBFF" fill-opacity=".35" stroke="${OL}" stroke-width="14"/><circle r="${r}" fill="none" stroke="#C9D3E3" stroke-width="7"/><path d="M${f1(-r * .5)},${f1(-r * .2)} C${f1(-r * .45)},${f1(-r * .5)} ${f1(-r * .2)},${f1(-r * .55)} 0,${f1(-r * .55)}" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".8"/>`;
  const ingredientes = () => `<rect x="-230" y="-160" width="460" height="320" rx="20" fill="#fff" ${st(6)}/>${tx('Ingredientes', -200, -112, 36, NAVY2, 900, 'start')}
    ${[-50, 0, 50, 100].map((y, i) => `<rect class="${i === 2 ? 'resalta' : ''}" x="-206" y="${y - 20}" width="412" height="40" rx="10" fill="${i === 2 ? YE : 'none'}" opacity="${i === 2 ? 0 : 1}"/><rect x="-196" y="${y - 7}" width="${[300, 250, 330, 210][i]}" height="14" rx="7" fill="#C9D3E3"/>`).join('')}`;
  const documento = () => `<rect x="-170" y="-220" width="340" height="440" rx="20" fill="#fff" ${st(6)}/><rect x="-170" y="-220" width="340" height="96" rx="20" fill="${NAVY}" ${st(6)}/>${tx('Registro', 0, -188, 34, '#fff', 900)}${tx('sanitario', 0, -148, 34, '#fff', 900)}
    ${[-80, -40, 0, 40].map((y, i) => `<rect x="-130" y="${y}" width="${[260, 210, 240, 180][i]}" height="14" rx="7" fill="#C9D3E3"/>`).join('')}
    <g class="sello" transform="translate(56 128) rotate(-12)"><circle r="66" fill="none" stroke="${OK}" stroke-width="10"/><circle r="52" fill="none" stroke="${OK}" stroke-width="4"/><path d="M-26,2 L-6,22 L30,-20" fill="none" stroke="${OK}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  const estetoscopio = () => `<path d="M-60,-90 C-70,-20 -40,30 0,30 C40,30 70,-20 60,-90" fill="none" stroke="#4A5568" stroke-width="12" stroke-linecap="round"/><circle cx="-60" cy="-96" r="10" fill="#C9D3E3" ${st(4)}/><circle cx="60" cy="-96" r="10" fill="#C9D3E3" ${st(4)}/>
    <path d="M0,30 L0,70 C0,110 50,110 60,80" fill="none" stroke="#4A5568" stroke-width="12" stroke-linecap="round"/><circle cx="66" cy="66" r="30" fill="#C9D3E3" ${st(6)}/><circle cx="66" cy="66" r="16" fill="#9AA6B8"/>`;
  const flechasCambio = () => `<path d="M-70,-20 C-60,-70 40,-80 70,-30" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round"/><path d="M70,-30 L76,-70 M70,-30 L34,-40" stroke="#fff" stroke-width="12" stroke-linecap="round"/>
    <path d="M70,20 C60,70 -40,80 -70,30" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round"/><path d="M-70,30 L-76,70 M-70,30 L-34,40" stroke="#fff" stroke-width="12" stroke-linecap="round"/>`;

  // ---------- estante de genéricos de la farmacia ----------
  function estanteGenericos(w = 880) {
    let s = `<rect x="${-w / 2}" y="-300" width="${w}" height="640" rx="22" fill="#F3F6FB" ${st(7)}/><rect x="${-w / 2 + 20}" y="-280" width="${w - 40}" height="600" rx="12" fill="#DDE7F3"/>`;
    for (const y of [-100, 110, 320]) s += `<rect x="${-w / 2 + 10}" y="${y}" width="${w - 20}" height="22" rx="6" fill="#B9C6D8" ${st(5)}/>`;
    s += `<g class="cajitas">`;
    [-100, 110, 320].forEach((y, r) => { const n = 5; for (let i = 0; i < n; i++) s += `<g class="cj" transform="translate(${f1(-w / 2 + 100 + i * (w - 200) / (n - 1))} ${y}) scale(.6)">${caja('generico')}</g>`; });
    s += `</g><g class="letrero"><rect x="-270" y="-410" width="540" height="110" rx="28" fill="${OK}" ${st(7)}/>${tx('GENÉRICOS', 0, -353, 66, '#fff', 900)}</g>`;
    return s;
  }

  // gradientes compartidos (una sola vez por página), centrados en el «escenario» de cada formato
  function defs(W, H, CX, CY) {
    const r = Math.hypot(W, H) * .75, rg = (id, a, b, c) => `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${CX}" cy="${CY}" r="${r}"><stop offset="0" stop-color="${a}"/><stop offset=".5" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`;
    return `<defs>${rg('gnFar', '#1F5C7A', '#123E5C', '#08203A')}${rg('gnMor', '#6A4CC0', '#3A2780', '#170F3A')}${rg('gnBov', '#244B9A', '#142C64', '#081633')}${rg('gnLab', '#1C8C8C', '#0F5C66', '#062E36')}
      ${rg('gnSan', '#8E1530', '#5A0B1F', '#2A040E')}${rg('gnAzul', '#3463C9', '#1D3D8C', '#0B1A46')}${rg('gnCalma', '#2E6DB8', '#1B4686', '#0C2350')}
      <radialGradient id="gnVineta" gradientUnits="userSpaceOnUse" cx="${CX}" cy="${CY}" r="${r * .9}"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></radialGradient>
      <radialGradient id="gnGlow"><stop offset="0" stop-color="#C9FBFF" stop-opacity=".85"/><stop offset=".35" stop-color="#5FE9FF" stop-opacity=".45"/><stop offset="1" stop-color="#5FE9FF" stop-opacity="0"/></radialGradient>
      <radialGradient id="gnFoco"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".22"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient>
      <clipPath id="gnTubo"><path d="${tuboForma}"/></clipPath></defs>`;
  }

  window.GenDib = { OL, NAVY, NAVY2, RED, YE, OK, CIAN, CIAN2, ORO, ORO2, ORO3, MOR, MOR2, MOR3, st, tx, caja, cajaRayos, etiqueta, moneda, molecula, BAL, balanzaBase, viga, platillo, fondo, globulo, mostrador,
    matraz, portapapeles, pacientes, espectacular, vitrina, pedestalVitrina, igual, candadoCuerpo, candadoArco, calendario, brazoRobot, ik, BR_L1, BR_L2, banda, arco, tubo, cronometro, pastilla, fresa, pedestal,
    receta, lupa, ingredientes, documento, estetoscopio, flechasCambio, estanteGenericos, defs };
})();
