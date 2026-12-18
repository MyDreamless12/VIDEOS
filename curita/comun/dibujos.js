// Video «La curita se inventó por amor»: dibujos propios (estilo plano de Ania, contorno #3A3A3A).
// Las personas reales de la historia (Josephine y Earle Dickson) solo salen como silueta, sin rasgos. Sin marcas comerciales.
// Usa además UlDib (llama), SeDib (pin del mapa), DiDib (etiquetas), TrDib, GenDib y Noche.
(() => {
  const OL = '#3A3A3A', NAVY = '#245AA7', NAVY2 = '#17295A', RED = '#FD4E57', YE = '#FFD43B', OK = '#20B26B', AZUL = '#4F8FD6';
  const PIEL = '#EDB98F', PIEL2 = '#D99A6C', TIRA = '#F1C59B', TIRA2 = '#DDA674', CARA = '#5B6476';
  const FONT = 'font-family="Inter,sans-serif"';
  const st = (w = 6, c = OL) => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const tx = (s, x, y, size, fill, w = 900, anchor = 'middle', extra = '') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${w}" fill="${fill}" text-anchor="${anchor}" dominant-baseline="middle" ${FONT} ${extra}>${s}</text>`;
  const puntos = (x0, x1, y0, y1, paso, r, c) => { let s = ''; for (let x = x0; x <= x1; x += paso) for (let y = y0; y <= y1; y += paso) s += `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`; return s; };

  // ---------- la curita y sus partes ----------
  const curita = () => `<rect x="-130" y="-42" width="260" height="84" rx="42" fill="${TIRA}" ${st(6)}/>${puntos(-104, -66, -20, 20, 19, 3, TIRA2)}${puntos(66, 104, -20, 20, 19, 3, TIRA2)}
    <rect x="-46" y="-30" width="92" height="60" rx="10" fill="#FFF4E8" ${st(4)}/>${puntos(-32, 32, -16, 16, 16, 2.5, '#F0D9C2')}`;
  // la tira larga (casi medio metro) que había que cortar con tijeras
  const tira = (n = 8) => { const w = n * 110; return `<rect x="${-w / 2}" y="-34" width="${w}" height="68" rx="8" fill="${TIRA}" ${st(6)}/><rect x="${-w / 2 + 10}" y="-16" width="${w - 20}" height="32" fill="#FFF4E8" ${st(3)}/>
    ${Array.from({ length: n - 1 }, (_, i) => `<path d="M${-w / 2 + 110 * (i + 1)},-40 L${-w / 2 + 110 * (i + 1)},40" stroke="${OL}" stroke-width="3" stroke-dasharray="8 8" opacity=".5"/>`).join('')}`; };
  const tijeras = () => `<g class="hoja1"><path d="M0,0 L170,-22 L176,-12 L10,12Z" fill="#C9D3E3" ${st(5)}/><circle cx="-44" cy="-26" r="26" fill="none" stroke="${RED}" stroke-width="12"/><path d="M-22,-14 L0,0" stroke="${RED}" stroke-width="12" stroke-linecap="round"/></g>
    <g class="hoja2"><path d="M0,0 L170,22 L176,12 L10,-12Z" fill="#DDE4EE" ${st(5)}/><circle cx="-44" cy="26" r="26" fill="none" stroke="${RED}" stroke-width="12"/><path d="M-22,14 L0,0" stroke="${RED}" stroke-width="12" stroke-linecap="round"/></g><circle r="7" fill="${OL}"/>`;
  const cinta = () => `<rect x="-200" y="-40" width="400" height="80" rx="8" fill="#F6EAD2" ${st(6)}/><path d="M-190,-26 L190,-26" stroke="#fff" stroke-width="6" opacity=".7"/>`;
  const gasa = () => `<rect x="-34" y="-28" width="68" height="56" rx="6" fill="#fff" ${st(4)}/><path d="M-22,-28 L-22,28 M-6,-28 L-6,28 M10,-28 L10,28 M26,-28 L26,28 M-34,-12 L34,-12 M-34,4 L34,4 M-34,20 L34,20" stroke="#E2E7EE" stroke-width="3"/>`;
  const tela = () => `<rect x="-205" y="-46" width="410" height="92" rx="10" fill="#CFE8F7" opacity=".85" ${st(5)}/>${Array.from({ length: 13 }, (_, i) => `<path d="M${-190 + i * 30},-40 l20,80" stroke="#A9D2EE" stroke-width="4"/>`).join('')}`;
  const venda = () => `<rect x="-60" y="-70" width="120" height="140" rx="14" fill="#fff" ${st(6)}/><ellipse cx="0" cy="-70" rx="60" ry="18" fill="#F4F6FA" ${st(5)}/><ellipse cx="0" cy="-70" rx="20" ry="7" fill="#C9D3E3"/><path d="M60,40 C90,50 110,80 100,120 L70,116 C76,90 70,70 56,64Z" fill="#fff" ${st(5)}/>`;
  const caja = () => `<path d="M-110,-70 L110,-70 L110,90 L-110,90Z" fill="${NAVY}" ${st(6)}/><path d="M-110,-70 L-90,-100 L130,-100 L110,-70Z" fill="#3D74C2" ${st(5)}/><path d="M110,-70 L130,-100 L130,60 L110,90Z" fill="#1C4A8E" ${st(5)}/>
    <g transform="translate(0 0) scale(.62)">${curita()}</g>${tx('×20', 0, 62, 26, '#fff')}`;
  // ---------- la cocina ----------
  const cuchillo = () => `<path d="M-40,-10 L150,-24 C176,-26 186,-10 160,0 L-40,12Z" fill="#DDE4EE" ${st(5)}/><rect x="-140" y="-16" width="104" height="34" rx="12" fill="#8B5A2B" ${st(5)}/><circle cx="-110" cy="1" r="4" fill="#E9C04A"/><circle cx="-70" cy="1" r="4" fill="#E9C04A"/>`;
  const tabla = () => `<rect x="-170" y="-70" width="340" height="140" rx="26" fill="#D9A066" ${st(6)}/><circle cx="140" cy="0" r="12" fill="#B87D45" ${st(4)}/>
    <circle cx="-60" cy="0" r="44" fill="${RED}" ${st(5)}/><path d="M-60,-44 l-10,-12 M-60,-44 l10,-14" stroke="#4E9A4A" stroke-width="7" stroke-linecap="round"/>${[20, 56].map(x => `<ellipse cx="${x}" cy="6" rx="16" ry="40" fill="#F57B7F" ${st(4)}/>`).join('')}`;
  const gota = (c = '#D7263D') => `<path d="M0,-30 C14,-8 22,6 22,14 C22,28 12,36 0,36 C-12,36 -22,28 -22,14 C-22,6 -14,-8 0,-30Z" fill="${c}" ${st(4)}/><ellipse cx="-7" cy="12" rx="5" ry="9" fill="#fff" opacity=".45"/>`;
  const corazon = (c = RED) => `<path d="M0,70 C-90,10 -110,-30 -90,-60 C-70,-90 -20,-86 0,-50 C20,-86 70,-90 90,-60 C110,-30 90,10 0,70Z" fill="${c}" ${st(6)}/><path d="M-62,-52 C-74,-40 -72,-20 -60,-8" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".45"/>`;
  const foco = () => `<g class="rayos">${[-60, -30, 0, 30, 60].map(a => `<path d="M0,-96 L0,-118" stroke="${YE}" stroke-width="10" stroke-linecap="round" transform="rotate(${a} 0 -20)"/>`).join('')}</g>
    <path class="vidrio" d="M-34,20 C-60,-6 -58,-70 0,-74 C58,-70 60,-6 34,20Z" fill="${YE}" ${st(6)}/><rect x="-24" y="20" width="48" height="30" rx="6" fill="#9AA6B8" ${st(5)}/><path d="M-24,32 L24,32" ${st(3)}/>`;
  // ---------- siluetas (sin rasgos) ----------
  // Josephine: vestido de los años veinte, chongo y mandil de cocina
  const dama = () => `<path d="M-64,210 L-44,40 C-44,4 -24,-14 0,-14 C24,-14 44,4 44,40 L64,210Z" fill="#B66A82" ${st(6)}/><path d="M-30,60 L30,60 L44,200 L-44,200Z" fill="#fff" ${st(5)}/><path d="M-30,60 C-20,70 20,70 30,60" fill="none" ${st(4)}/>
    <circle cx="0" cy="-66" r="46" fill="${CARA}" ${st(6)}/><path d="M-46,-74 C-40,-118 40,-118 46,-74 C30,-92 -30,-92 -46,-74Z" fill="#3B4250" ${st(4)}/><circle cx="0" cy="-118" r="20" fill="#3B4250" ${st(4)}/>`;
  // Earle (y el jefe): traje, corbata y sombrero
  const caballero = (traje = '#4A5568', moño = false) => `<path d="M-66,210 L-74,40 C-74,4 -44,-14 0,-14 C44,-14 74,4 74,40 L66,210Z" fill="${traje}" ${st(6)}/><path d="M-22,-12 L0,40 L22,-12Z" fill="#fff" ${st(4)}/>
    ${moño ? `<path d="M-20,-6 L0,4 L20,-6 L20,14 L0,4 L-20,14Z" fill="${RED}" ${st(3)}/>` : `<path d="M0,0 L-9,16 L0,70 L9,16Z" fill="${RED}" ${st(3)}/>`}<path d="M0,40 L0,210" ${st(3)}/>
    <circle cx="0" cy="-66" r="48" fill="${CARA}" ${st(6)}/><path d="M-80,-92 L80,-92 C80,-84 60,-80 46,-80 L-46,-80 C-60,-80 -80,-84 -80,-92Z" fill="#2B2F3A" ${st(4)}/><path d="M-44,-92 C-44,-140 44,-140 44,-92Z" fill="#2B2F3A" ${st(4)}/><rect x="-44" y="-104" width="88" height="12" fill="#6B7A90"/>`;
  const fabrica = () => `<path d="M-220,140 L-220,-20 L-150,-70 L-150,-20 L-80,-70 L-80,-20 L-10,-70 L-10,-20 L60,-70 L60,140Z" fill="#C9D3E3" ${st(6)}/><rect x="80" y="-150" width="60" height="290" fill="#9AA6B8" ${st(6)}/>
    <g class="humo">${[[110, -180, 26], [140, -220, 32], [180, -256, 38]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".85" ${st(4)}/>`).join('')}</g>
    ${[-190, -120, -50].map(x => `<rect x="${x}" y="10" width="44" height="40" rx="4" fill="#BFE6FF" ${st(4)}/>`).join('')}<rect x="-6" y="60" width="50" height="80" fill="#6B7A90" ${st(5)}/><rect x="-240" y="140" width="400" height="14" rx="4" fill="${OL}"/>`;
  // ---------- el dedo con su venda floja / su curita ----------
  const dedo = () => `<path d="M-34,160 L-34,-60 C-34,-100 34,-100 34,-60 L34,160Z" fill="${PIEL}" ${st(6)}/><path d="M-16,-86 C-16,-70 16,-70 16,-86" fill="#F7D2B3" ${st(3)}/>
    <path class="cortada" d="M-20,-20 L18,-30" stroke="#C0353E" stroke-width="8" stroke-linecap="round"/>
    <g class="venda"><path d="M-40,-50 L40,-58 L40,-14 L-40,-6Z" fill="#fff" ${st(5)}/><path d="M40,-40 C80,-30 90,10 70,50 L50,44 C64,10 60,-14 40,-20Z" fill="#fff" ${st(5)}/></g>
    <g class="curita" transform="rotate(-90) scale(.42)">${curita()}</g>`;
  const casa = (c = '#F5A35C') => `<path d="M-70,10 L0,-60 L70,10Z" fill="${RED}" ${st(6)}/><rect x="-56" y="10" width="112" height="90" fill="${c}" ${st(6)}/><rect x="-16" y="46" width="32" height="54" fill="#8B5A2B" ${st(4)}/><rect x="24" y="28" width="22" height="22" fill="#BFE6FF" ${st(3)}/>`;
  const grafica = () => `<path d="M-120,-110 L-120,100 L130,100" fill="none" ${st(7)}/>${[[-90, 150], [-30, 100], [30, 60], [90, 30]].map(([x, h]) => `<rect x="${x - 22}" y="${100 - h}" width="44" height="${h}" fill="#9AA6B8" ${st(4)}/>`).join('')}
    <path d="M-110,-80 L100,30" stroke="${RED}" stroke-width="12" stroke-linecap="round"/><path d="M100,30 L62,30 M100,30 L86,-4" stroke="${RED}" stroke-width="12" stroke-linecap="round"/>`;
  // ---------- primeros auxilios ----------
  const grifo = () => `<rect x="-150" y="-150" width="40" height="80" rx="8" fill="#C9D3E3" ${st(5)}/><path d="M-110,-130 L20,-130 C50,-130 60,-110 60,-86 L60,-60 L20,-60 L20,-90 L-110,-90Z" fill="#DDE4EE" ${st(6)}/><rect x="-60" y="-170" width="40" height="40" rx="6" fill="${NAVY}" ${st(5)}/>
    <g class="chorro"><rect x="26" y="-60" width="28" height="200" rx="12" fill="#8FD3FF" opacity=".85"/>${[-30, 20, 70, 120].map(y => `<path d="M32,${y} l0,30" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>`).join('')}</g>
    <ellipse cx="40" cy="150" rx="90" ry="20" fill="#BFE6FF" ${st(4)}/>`;
  const minutos = (n) => `<circle r="86" fill="#fff" ${st(8)}/><path class="arco" d="M0,-70 A70,70 0 1 1 -0.1,-70" fill="none" stroke="${OK}" stroke-width="14" stroke-linecap="round"/>${tx(n, 0, -10, 70, NAVY2)}${tx('min', 0, 44, 30, '#71809A', 800)}
    <rect x="-16" y="-114" width="32" height="24" rx="6" fill="#C9D3E3" ${st(5)}/>`;
  const presiona = () => `<g class="gasa"><rect x="-80" y="-60" width="160" height="110" rx="12" fill="#fff" ${st(6)}/><path d="M-50,-60 L-50,50 M-20,-60 L-20,50 M10,-60 L10,50 M40,-60 L40,50 M-80,-25 L80,-25 M-80,10 L80,10" stroke="#E2E7EE" stroke-width="4"/></g>
    <g class="flechas">${[-50, 50].map(x => `<path d="M${x},-150 L${x},-84 M${x - 22},-108 L${x},-84 L${x + 22},-108" fill="none" stroke="${NAVY}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}</g>`;
  const hielo = () => `<path d="M-60,-40 L0,-74 L60,-40 L60,40 L0,74 L-60,40Z" fill="#CDEBFF" ${st(6)}/><path d="M-60,-40 L0,-6 L60,-40 M0,-6 L0,74" fill="none" ${st(4)}/><path d="M-40,-30 L-10,-46" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`;
  const mantequilla = () => `<path d="M-110,40 L110,40 L90,70 L-90,70Z" fill="#E6EBF2" ${st(5)}/><path d="M-90,-30 L60,-30 L90,0 L90,40 L-90,40Z" fill="#FFE27A" ${st(6)}/><path d="M60,-30 L60,10 L90,40" fill="none" ${st(4)}/>`;
  const crema = () => `<path d="M-100,-30 L60,-40 L60,40 L-100,30 C-110,10 -110,-10 -100,-30Z" fill="#fff" ${st(6)}/><rect x="60" y="-24" width="40" height="48" rx="6" fill="${AZUL}" ${st(5)}/><path d="M-60,-10 L20,-14 M-60,8 L10,6" stroke="${AZUL}" stroke-width="6" stroke-linecap="round"/>`;
  const anillo = () => `<circle cx="0" cy="20" r="50" fill="none" stroke="${OL}" stroke-width="26"/><circle cx="0" cy="20" r="50" fill="none" stroke="#E9C04A" stroke-width="16"/><path d="M-22,-44 L0,-70 L22,-44 L0,-24Z" fill="#9EE7FF" ${st(5)}/>`;
  const plastico = () => `<rect x="-140" y="-40" width="280" height="80" rx="10" fill="${RED}" ${st(6)}/><circle cx="-140" cy="0" r="40" fill="#E2E7EE" ${st(5)}/><path d="M-100,40 L120,40 L150,150 L-80,150Z" fill="#E6F4FF" opacity=".8" ${st(4)}/><path d="M-60,70 L100,70" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".8"/>`;
  // íconos de «ve con el médico si…» (dentro de un círculo de piel o de color, r ≈ 70)
  const fondoIcono = (c = '#fff') => `<circle r="72" fill="${c}" ${st(6)}/>`;
  const iconos = {
    grande: () => `${fondoIcono(PIEL)}<path d="M-46,20 L44,-24" stroke="#C0353E" stroke-width="16" stroke-linecap="round"/><path d="M-46,20 L44,-24" stroke="#8E1F27" stroke-width="6" stroke-linecap="round"/>`,
    cara: () => `${fondoIcono('#fff')}<circle cx="0" cy="-4" r="46" fill="${PIEL}" ${st(5)}/><circle cx="-16" cy="-12" r="5" fill="${OL}"/><circle cx="16" cy="-12" r="5" fill="${OL}"/><path d="M-14,16 Q0,24 14,16" fill="none" ${st(4)}/><path d="M22,2 L38,-6" stroke="#C0353E" stroke-width="6" stroke-linecap="round"/>`,
    palma: () => `${fondoIcono('#fff')}<path d="M-34,60 L-38,0 L-44,-30 C-46,-40 -32,-44 -30,-34 L-24,-4 L-24,-52 C-24,-62 -10,-62 -10,-52 L-8,-8 L-6,-58 C-6,-68 8,-68 8,-58 L10,-8 L14,-50 C14,-60 28,-60 28,-50 L26,0 L36,-22 C40,-32 54,-26 50,-16 L34,30 C30,46 22,60 10,60Z" fill="${PIEL}" ${st(4)}/><path d="M-14,22 L16,12" stroke="#C0353E" stroke-width="6" stroke-linecap="round"/>`,
    dormido: () => `${fondoIcono('#fff')}<path d="M-30,64 L-30,-30 C-30,-50 0,-50 0,-30 L0,64Z" fill="${PIEL}" ${st(5)}/>${tx('z', 26, -10, 30, NAVY)}${tx('z', 40, -36, 24, NAVY)}${tx('z', 52, -58, 18, NAVY)}`,
    infectada: () => `${fondoIcono(PIEL)}<ellipse cx="0" cy="0" rx="46" ry="34" fill="#F08A8A"/><path d="M-26,4 L24,-6" stroke="#C0353E" stroke-width="8" stroke-linecap="round"/><circle cx="2" cy="-1" r="7" fill="#F4E06B" ${st(2)}/>`,
    oxidado: () => `${fondoIcono('#fff')}<path d="M-10,-56 L10,-56 L6,50 L0,62 L-6,50Z" fill="#A0522D" ${st(4)}/><rect x="-26" y="-66" width="52" height="12" rx="4" fill="#8B4513" ${st(4)}/><circle cx="-2" cy="0" r="4" fill="#D2691E"/><circle cx="2" cy="24" r="5" fill="#D2691E"/>`,
    ampolla: () => `${fondoIcono(PIEL)}<ellipse cx="0" cy="10" rx="40" ry="22" fill="#F08A8A" opacity=".6"/><path d="M-30,10 C-30,-30 30,-30 30,10Z" fill="#FFF3DA" opacity=".9" ${st(4)}/><path d="M-14,-10 C-10,-16 -2,-18 4,-16" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,
    pie: () => `${fondoIcono('#fff')}<path d="M-20,-50 C-34,-20 -30,30 -20,50 C-10,64 26,62 28,44 C30,20 14,0 14,-30 C14,-56 -10,-64 -20,-50Z" fill="${PIEL}" ${st(4)}/>${[[-18, -62, 9], [-2, -66, 7], [12, -62, 6], [22, -54, 5]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${PIEL}" ${st(3)}/>`).join('')}`,
    vacuna: () => `${fondoIcono('#fff')}<g transform="rotate(-40)"><rect x="-14" y="-50" width="28" height="80" rx="4" fill="#E6F4FF" ${st(4)}/><rect x="-12" y="-10" width="24" height="38" fill="#9EE7FF"/><path d="M0,30 L0,62" ${st(3)}/><rect x="-22" y="-60" width="44" height="10" rx="3" fill="${NAVY}" ${st(3)}/></g>`
  };

  window.CuDib = { OL, NAVY, NAVY2, RED, YE, OK, AZUL, PIEL, st, tx, curita, tira, tijeras, cinta, gasa, tela, venda, caja, cuchillo, tabla, gota, corazon, foco, dama, caballero, fabrica, dedo, casa, grafica,
    grifo, minutos, presiona, hielo, mantequilla, crema, anillo, plastico, iconos };
})();
