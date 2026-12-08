// Video «¿Tronarte los dedos da artritis?»: dibujos propios de este video (estilo plano de Ania, contorno #3A3A3A).
// Usa además los dibujos comunes de genericos/comun/dibujos.js (GenDib: fondos, gradientes, calendario, cronómetro,
// lupa, estetoscopio) y la fachada de la sucursal de nocturno/comun/noche.js (Noche.sucursal).
(() => {
  const OL = '#3A3A3A', NAVY = '#245AA7', NAVY2 = '#17295A', RED = '#FD4E57', YE = '#FFD43B', OK = '#20B26B';
  const PIEL = '#E8B48F', PIEL2 = '#C98E68', HUESO = '#F4EBD8', CART = '#9FD8F0', CAPS = '#E58FA3', LIQ = '#FFE7A8';
  const FONT = 'font-family="Inter,sans-serif"';
  const st = (w = 6, c = OL) => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const tx = (s, x, y, size, fill, w = 900, anchor = 'middle', extra = '') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${w}" fill="${fill}" text-anchor="${anchor}" dominant-baseline="middle" ${FONT} ${extra}>${s}</text>`;
  const f1 = v => (+v).toFixed(1);

  // ---------- mano vista por el dorso, dedos hacia arriba; (0,0) = muñeca ----------
  const DEDOS = [[-74, 132, 40], [-26, 160, 42], [22, 152, 42], [66, 118, 38]];   // x, largo, ancho
  function mano(piel = PIEL, piel2 = PIEL2) {
    let s = `<path d="M-62,40 L-60,0 L62,0 L64,40Z" fill="${piel}" ${st(6)}/>`;
    s += `<path d="M-118,-96 C-150,-118 -168,-150 -150,-168 C-136,-182 -114,-170 -96,-148 L-74,-118Z" fill="${piel}" ${st(6)}/>`;   // pulgar
    s += `<g class="dedos">${DEDOS.map(([x, L, w], i) => `<g class="dedo" data-i="${i}" transform="translate(${x} -200)"><rect x="${-w / 2}" y="${-L}" width="${w}" height="${L + 30}" rx="${w / 2}" fill="${piel}" ${st(6)}/><path d="M${-w * .25},${f1(-L * .45)} q${f1(w * .25)},-6 ${f1(w * .5)},0 M${-w * .25},${f1(-L * .78)} q${f1(w * .25)},-5 ${f1(w * .5)},0" fill="none" stroke="${piel2}" stroke-width="4" stroke-linecap="round"/><ellipse cx="0" cy="${-L + 16}" rx="${w * .28}" ry="${w * .2}" fill="#F7D6C1" stroke="${piel2}" stroke-width="3"/></g>`).join('')}</g>`;
    s += `<path d="M-100,0 L-108,-170 C-110,-196 -94,-212 -68,-212 L78,-212 C104,-212 116,-196 112,-170 L100,0Z" fill="${piel}" ${st(6)}/>`;
    s += DEDOS.map(([x]) => `<path d="M${x - 12},-196 q12,-10 24,0" fill="none" stroke="${piel2}" stroke-width="4" stroke-linecap="round"/>`).join('');
    s += `<path d="M-60,-150 C-30,-120 30,-120 60,-150" fill="none" stroke="${piel2}" stroke-width="4" stroke-linecap="round" opacity=".6"/>`;
    return s;
  }
  // la misma mano en radiografía (huesos claros sobre azul oscuro)
  function manoRayos() {
    const H = '#EAF6FF', g = `fill="${H}" opacity=".95"`;
    let s = `<path d="M-100,0 L-108,-170 C-110,-196 -94,-212 -68,-212 L78,-212 C104,-212 116,-196 112,-170 L100,0Z M-62,40 L-60,0 L62,0 L64,40Z" fill="#9FC7FF" opacity=".12"/>`;
    s += DEDOS.map(([x, L, w]) => `<rect x="${x - w / 2}" y="${-200 - L}" width="${w}" height="${L + 30}" rx="${w / 2}" fill="#9FC7FF" opacity=".12"/>`).join('');
    for (const [x, L] of DEDOS) {
      s += `<rect x="${x - 8}" y="-188" width="16" height="150" rx="8" ${g}/>`;   // metacarpo
      const seg = [L * .42, L * .3, L * .22]; let y = -204;
      seg.forEach((d, k) => { s += `<rect x="${x - 9 + k}" y="${f1(y - d)}" width="${18 - 2 * k}" height="${f1(d - 6)}" rx="8" ${g}/><circle cx="${x}" cy="${f1(y - 2)}" r="7" fill="${H}" opacity=".55"/>`; y -= d; });
    }
    s += `<rect x="-108" y="-150" width="16" height="70" rx="8" ${g} transform="rotate(-38 -100 -115)"/><rect x="-140" y="-176" width="15" height="50" rx="7" ${g} transform="rotate(-38 -132 -150)"/>`;
    s += [[-40, -24], [-10, -20], [20, -24], [48, -20], [-26, 4], [6, 6], [36, 4]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="13" ${g}/>`).join('');
    s += `<rect x="-22" y="20" width="16" height="40" rx="7" ${g}/><rect x="8" y="20" width="16" height="40" rx="7" ${g}/>`;
    return s;
  }
  const manoMini = () => `<g transform="scale(.13)">${manoRayos()}</g>`;

  // estallido cómico con texto («¡CRACK!», «¡POP!»)
  function estallido(texto, r = 90, fondo = YE, color = RED) {
    let d = ''; for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2, k = i % 2 ? r * .7 : r; d += `${i ? 'L' : 'M'}${f1(Math.cos(a) * k * 1.35)},${f1(Math.sin(a) * k)}`; }
    return `<path d="${d}Z" fill="${fondo}" ${st(7)}/>${tx(texto, 0, 4, r * .52, color, 900, 'middle', `stroke="#fff" stroke-width="8" paint-order="stroke"`)}`;
  }
  // globo de diálogo (texto en una o dos líneas); la colita apunta hacia (cx, cy) relativo
  function globo(lineas, w, h, colita = [-60, 1]) {
    const [cx, lado] = colita;
    return `<path d="M${-w / 2 + 24},${-h / 2} L${w / 2 - 24},${-h / 2} Q${w / 2},${-h / 2} ${w / 2},${-h / 2 + 24} L${w / 2},${h / 2 - 24} Q${w / 2},${h / 2} ${w / 2 - 24},${h / 2} L${cx + 30},${h / 2} L${cx - 10 * lado},${h / 2 + 46} L${cx},${h / 2} L${-w / 2 + 24},${h / 2} Q${-w / 2},${h / 2} ${-w / 2},${h / 2 - 24} L${-w / 2},${-h / 2 + 24} Q${-w / 2},${-h / 2} ${-w / 2 + 24},${-h / 2}Z" fill="#fff" ${st(6)}/>` +
      lineas.map((l, i) => tx(l, 0, f1((i - (lineas.length - 1) / 2) * 50 + 2), 40, NAVY2, 900)).join('');
  }
  const tarjeta = (titulo, sub, w = 520) => `<rect x="${-w / 2}" y="-70" width="${w}" height="140" rx="26" fill="#fff" ${st(7)}/><rect x="${-w / 2}" y="-70" width="26" height="140" rx="12" fill="${NAVY}"/>${tx(titulo, 12, -18, 44, NAVY2, 900)}${tx(sub, 12, 34, 28, '#71809A', 800)}`;

  // ---------- la sala de doña Lupita y el sillón del señor Rodrigo ----------
  function fondoSala(W, H, piso) {
    let s = `<defs><linearGradient id="trPared" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F8E1C2"/><stop offset="1" stop-color="#EDC39A"/></linearGradient></defs>
      <rect width="${W}" height="${H}" fill="url(#trPared)"/>${Array.from({ length: Math.ceil(W / 80) }, (_, i) => `<rect x="${i * 80}" y="0" width="34" height="${piso}" fill="#F3D2AE" opacity=".6"/>`).join('')}
      <rect y="${piso}" width="${W}" height="${H - piso}" fill="#B9794A"/>${Array.from({ length: 8 }, (_, i) => `<rect y="${piso + 30 + i * 60}" width="${W}" height="6" fill="#9C6238"/>`).join('')}<rect y="${piso - 16}" width="${W}" height="20" fill="#FFF3E0" ${st(4)}/>`;
    return s;
  }
  const ventana = () => `<rect x="-150" y="-130" width="300" height="260" rx="12" fill="#BFE6FF" ${st(6)}/><circle cx="60" cy="-50" r="34" fill="#FFE27A"/><rect x="-6" y="-130" width="12" height="260" fill="#fff"/><rect x="-150" y="-6" width="300" height="12" fill="#fff"/>
    <path d="M-180,-150 L-90,-150 C-110,-40 -110,60 -96,150 L-180,150Z M180,-150 L90,-150 C110,-40 110,60 96,150 L180,150Z" fill="#E2504A" ${st(5)}/>`;
  const cuadro = () => `<rect x="-90" y="-70" width="180" height="140" rx="8" fill="#8A5634" ${st(6)}/><rect x="-72" y="-52" width="144" height="104" fill="#BDE3C6"/><path d="M-72,52 L-20,-4 L14,30 L40,8 L72,40 L72,52Z" fill="#3E8E5E"/><circle cx="40" cy="-24" r="14" fill="#FFE27A"/>`;
  const sillonAtras = () => `<path d="M-200,-60 C-200,-230 200,-230 200,-60 L200,60 L-200,60Z" fill="#2E8C8C" ${st(7)}/><path d="M-150,-60 C-150,-180 150,-180 150,-60" fill="none" stroke="#257272" stroke-width="10"/>`;
  const sillonFrente = () => `<rect x="-215" y="20" width="430" height="110" rx="30" fill="#36A2A2" ${st(7)}/><rect x="-260" y="-60" width="90" height="200" rx="40" fill="#2E8C8C" ${st(7)}/><rect x="170" y="-60" width="90" height="200" rx="40" fill="#2E8C8C" ${st(7)}/>
    <rect x="-230" y="130" width="30" height="40" fill="#6B4226"/><rect x="200" y="130" width="30" height="40" fill="#6B4226"/>`;

  // el mismo sillón en piezas, para sentar al señor Rodrigo sobre el cojín: respaldo → cojín → personaje → descansabrazos
  const sillonCojin = () => `<rect x="-215" y="20" width="430" height="110" rx="30" fill="#36A2A2" ${st(7)}/><rect x="-230" y="130" width="30" height="40" fill="#6B4226"/><rect x="200" y="130" width="30" height="40" fill="#6B4226"/>`;
  const sillonBrazos = () => `<rect x="-260" y="-60" width="90" height="200" rx="40" fill="#2E8C8C" ${st(7)}/><rect x="170" y="-60" width="90" height="200" rx="40" fill="#2E8C8C" ${st(7)}/>`;

  // ---------- la articulación por dentro ----------
  // hueso horizontal con su cabeza redondeada en (0,0) (hacia la derecha) y cartílago azul claro
  const hueso = () => `<path d="M-560,-78 L-130,-78 C-62,-78 -10,-48 -10,0 C-10,48 -62,78 -130,78 L-560,78Z" fill="${HUESO}" ${st(7)}/>
    <path d="M-500,-30 L-200,-30 M-460,22 L-240,22" stroke="#E3D5B8" stroke-width="8" stroke-linecap="round"/>
    <path d="M-110,-74 C-52,-70 -16,-40 -16,0 C-16,40 -52,70 -110,74" fill="none" stroke="${CART}" stroke-width="18" stroke-linecap="round"/>`;
  const capsula = () => `<ellipse class="liq" rx="200" ry="150" fill="${LIQ}" opacity=".75"/><ellipse rx="200" ry="150" fill="none" stroke="${CAPS}" stroke-width="12"/><ellipse rx="200" ry="150" fill="none" stroke="#fff" stroke-width="4" opacity=".5" stroke-dasharray="20 18"/>`;
  const burbuja = (r = 46) => `<circle r="${r}" fill="#E9FBFF" fill-opacity=".85" stroke="#5FCFE6" stroke-width="6"/><ellipse cx="${-r * .32}" cy="${-r * .34}" rx="${r * .28}" ry="${r * .16}" fill="#fff"/>`;
  const gota = () => `<path d="M0,-50 C16,-24 34,-2 34,18 C34,38 18,52 0,52 C-18,52 -34,38 -34,18 C-34,-2 -16,-24 0,-50Z" fill="${YE}" ${st(5)}/><path d="M-14,10 C-14,0 -8,-8 -2,-12" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`;
  const flechaJalon = d => `<path d="M${d * 40},0 L${d * 150},0 M${d * 120},-26 L${d * 150},0 L${d * 120},26" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>`;
  const manometro = () => `<circle r="86" fill="#fff" ${st(7)}/><path d="M-60,40 A72,72 0 1 1 60,40" fill="none" stroke="#E3E8EF" stroke-width="16"/><path d="M-60,40 A72,72 0 0 1 -72,-6" fill="none" stroke="${CART}" stroke-width="16"/><path d="M60,40 A72,72 0 0 0 72,-6" fill="none" stroke="${RED}" stroke-width="16"/>
    <g class="aguja"><path d="M0,8 L0,-62" stroke="${OL}" stroke-width="8" stroke-linecap="round"/></g><circle r="11" fill="${OL}"/>${tx('Presión', 0, 52, 22, NAVY2, 800)}`;
  // resonancia magnética: la máquina y una pantalla
  const resonancia = () => `<rect x="-260" y="-190" width="520" height="380" rx="80" fill="#E9EEF6" ${st(8)}/><circle cx="0" cy="-10" r="120" fill="#5C6B80" ${st(7)}/><circle cx="0" cy="-10" r="92" fill="#2A3346"/>
    <rect x="-330" y="70" width="660" height="40" rx="18" fill="#C9D3E3" ${st(6)}/><rect x="-200" y="160" width="400" height="40" rx="10" fill="#9AA6B8" ${st(5)}/>${tx('RM', 0, -150, 36, NAVY, 900)}`;
  const pantalla = () => `<rect x="-190" y="-130" width="380" height="260" rx="18" fill="#1B2436" ${st(7)}/><rect x="-170" y="-110" width="340" height="220" rx="8" fill="#0B1222"/><g class="img" transform="scale(.3)">${hueso()}<g transform="scale(-1 1)">${hueso()}</g></g><circle class="bur" r="18" fill="#fff" opacity=".9"/>${tx('2015', -120, -86, 26, '#7FF3FF', 900)}`;

  // ---------- premio Ig Nobel (trofeo genérico) ----------
  const trofeo = () => `<path d="M-120,-200 L120,-200 C120,-60 60,10 0,10 C-60,10 -120,-60 -120,-200Z" fill="#F6C54E" ${st(7)}/><path d="M-120,-170 C-190,-170 -190,-80 -110,-70 M120,-170 C190,-170 190,-80 110,-70" fill="none" stroke="${OL}" stroke-width="20" stroke-linecap="round"/><path d="M-120,-170 C-190,-170 -190,-80 -110,-70 M120,-170 C190,-170 190,-80 110,-70" fill="none" stroke="#F6C54E" stroke-width="10" stroke-linecap="round"/>
    <rect x="-24" y="8" width="48" height="70" fill="#DDA23A" ${st(6)}/><rect x="-110" y="74" width="220" height="80" rx="12" fill="#5C3A1E" ${st(6)}/>${tx('Ig Nobel', 0, 102, 34, '#F6C54E', 900)}${tx('2009', 0, 136, 26, '#F6C54E', 800)}
    <path d="M-70,-170 C-60,-90 -30,-40 -10,-26" fill="none" stroke="#FFE7A3" stroke-width="10" stroke-linecap="round" opacity=".8"/>`;
  const caritaRisa = () => `<circle r="56" fill="${YE}" ${st(6)}/><path d="M-30,-14 q10,-12 20,0 M10,-14 q10,-12 20,0" fill="none" stroke="${OL}" stroke-width="6" stroke-linecap="round"/><path d="M-30,10 Q0,50 30,10Z" fill="#6A2E2E" ${st(5)}/>`;
  const caritaPiensa = () => `<circle r="56" fill="${YE}" ${st(6)}/><circle cx="-18" cy="-12" r="7" fill="${OL}"/><circle cx="20" cy="-14" r="7" fill="${OL}"/><path d="M-30,-34 l20,6 M12,-32 l22,-4" stroke="${OL}" stroke-width="6" stroke-linecap="round"/><path d="M-16,24 L20,20" stroke="${OL}" stroke-width="6" stroke-linecap="round"/><circle cx="34" cy="40" r="16" fill="${PIEL}" ${st(5)}/>`;

  // ---------- avisos: dolor, hinchazón, enrojecimiento, se traba; cuello ----------
  const rayo = () => `<path d="M10,-60 L-34,6 L-4,6 L-16,60 L34,-10 L4,-10Z" fill="${RED}" ${st(5)}/>`;
  const candado = () => `<path d="M-24,-6 L-24,-30 C-24,-60 24,-60 24,-30 L24,-6" fill="none" stroke="${OL}" stroke-width="16" stroke-linecap="round"/><path d="M-24,-6 L-24,-30 C-24,-60 24,-60 24,-30 L24,-6" fill="none" stroke="#C9D3E3" stroke-width="8" stroke-linecap="round"/><rect x="-40" y="-8" width="80" height="62" rx="12" fill="${YE}" ${st(5)}/><circle cx="0" cy="18" r="8" fill="${OL}"/>`;
  const silueta = () => `<path d="M-150,250 C-150,150 -90,110 -40,100 L-30,40 C-90,20 -100,-60 -90,-110 C-80,-170 80,-170 90,-110 C100,-60 90,20 30,40 L40,100 C90,110 150,150 150,250Z" fill="#9FC7FF" opacity=".35" ${st(6, '#DDEBFA')}/>
    <path d="M0,40 L0,250" stroke="#fff" stroke-width="10" stroke-dasharray="16 10" stroke-linecap="round"/>`;
  const zigzag = () => `<path d="M-60,-10 L-36,-30 L-12,-6 L12,-30 L36,-6 L60,-26" fill="none" stroke="${RED}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`;

  window.TrDib = { OL, NAVY, NAVY2, RED, YE, OK, PIEL, PIEL2, HUESO, CART, CAPS, LIQ, st, tx, mano, manoRayos, manoMini, estallido, globo, tarjeta, fondoSala, ventana, cuadro, sillonAtras, sillonFrente, sillonCojin, sillonBrazos,
    hueso, capsula, burbuja, gota, flechaJalon, manometro, resonancia, pantalla, trofeo, caritaRisa, caritaPiensa, rayo, candado, silueta, zigzag };
})();
