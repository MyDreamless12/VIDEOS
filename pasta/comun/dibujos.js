// Video «¿Pasta de dientes en una quemadura?»: dibujos propios (estilo plano de Ania, contorno #3A3A3A). Sin marcas comerciales.
// Usa además CuDib (grifo, reloj de minutos, hielo, mantequilla, crema, anillo, plástico, íconos), BqDib (jarrito), AbDib (bacteria),
// DiDib (etiquetas y personas), TrDib, GenDib y Noche.
(() => {
  const OL = '#3A3A3A', NAVY = '#245AA7', NAVY2 = '#17295A', RED = '#FD4E57', YE = '#FFD43B', OK = '#20B26B', AZUL = '#4F8FD6';
  const PIEL = '#EDB98F', MENTA = '#7FD9C9';
  const FONT = 'font-family="Inter,sans-serif"';
  const st = (w = 6, c = OL) => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const tx = (s, x, y, size, fill, w = 900, anchor = 'middle', extra = '') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="900" fill="${fill}" text-anchor="${anchor}" dominant-baseline="middle" ${FONT} ${extra}>${s}</text>`;

  // tubo de pasta de dientes genérico (horizontal, tapa a la derecha); .chorrito = la pasta que sale
  const pasta = () => `<path d="M-150,-46 L90,-34 C104,-33 112,-24 112,-12 L112,12 C112,24 104,33 90,34 L-150,46 L-162,30 L-150,0 L-162,-30Z" fill="#fff" ${st(6)}/>
    <path d="M-120,-44 L-60,-41 L-60,41 L-120,44Z" fill="${RED}"/><path d="M-30,-40 L60,-35 L60,35 L-30,40Z" fill="${AZUL}" opacity=".9"/>${tx('PASTA', 15, -8, 26, '#fff')}${tx('DENTAL', 15, 18, 20, '#fff', 800)}
    <path d="M-150,-46 L90,-34 C104,-33 112,-24 112,-12 L112,12 C112,24 104,33 90,34 L-150,46 L-162,30 L-150,0 L-162,-30Z" fill="none" ${st(6)}/>
    <rect x="112" y="-26" width="44" height="52" rx="8" fill="${NAVY}" ${st(5)}/>${[-14, 0, 14].map(y => `<path d="M118,${y} L150,${y}" stroke="#fff" stroke-width="3" opacity=".6"/>`).join('')}
    <g class="chorrito"><path d="M158,-10 C190,-14 214,0 210,18 C206,34 186,30 180,18 C200,20 198,6 184,6 C170,6 160,2 158,-10Z" fill="#fff" ${st(4)}/><path d="M168,-4 C182,-6 194,0 196,10" stroke="${MENTA}" stroke-width="6" fill="none" stroke-linecap="round"/></g>`;
  // cepillo de dientes
  const cepillo = () => `<rect x="-150" y="-12" width="220" height="24" rx="12" fill="${AZUL}" ${st(5)}/><rect x="70" y="-14" width="80" height="28" rx="8" fill="#fff" ${st(5)}/>
    ${Array.from({ length: 6 }, (_, i) => `<rect x="${76 + i * 12}" y="-44" width="8" height="32" rx="3" fill="#fff" ${st(3)}/>`).join('')}<path d="M76,-46 C100,-60 130,-60 150,-46" fill="${MENTA}" ${st(3)}/>`;
  // parche de piel con quemadura (y, si se pide, pasta encima)
  const piel = (conPasta = false) => `<ellipse cx="0" cy="0" rx="170" ry="120" fill="${PIEL}" ${st(6)}/><ellipse cx="0" cy="6" rx="96" ry="64" fill="#F28B82"/><ellipse cx="-6" cy="6" rx="56" ry="36" fill="#E0584F"/>
    <g class="ampolla"><path d="M30,-6 C30,-40 76,-40 76,-6Z" fill="#FFF3DA" opacity=".9" ${st(3)}/></g>
    ${conPasta ? `<g class="capa"><path d="M-80,-20 C-60,-50 40,-56 70,-26 C96,0 70,40 20,44 C-40,48 -96,30 -80,-20Z" fill="#fff" ${st(4)}/><path d="M-50,-6 C-20,-26 20,-26 40,-8" stroke="${MENTA}" stroke-width="10" fill="none" stroke-linecap="round"/></g>` : ''}`;
  // termómetro con el calor adentro
  const termometro = (nivel = .8) => `<rect x="-22" y="-130" width="44" height="200" rx="22" fill="#fff" ${st(6)}/><circle cx="0" cy="96" r="40" fill="${RED}" ${st(6)}/>
    <rect x="-10" y="${70 - 180 * nivel}" width="20" height="${180 * nivel + 20}" rx="10" fill="${RED}"/>${[-100, -60, -20, 20].map(y => `<path d="M22,${y} L36,${y}" ${st(4)}/>`).join('')}`;
  // jarrito de ponche con vapor (.vapor) y frutitas
  const ponche = () => `<g class="vapor" opacity=".8">${[-24, 0, 24].map((x, i) => `<path d="M${x},-64 C${x - 14},-84 ${x + 14},-98 ${x},-120" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity="${.9 - i * .15}"/>`).join('')}</g>
    ${BqDib.jarrito()}<ellipse cx="0" cy="-48" rx="38" ry="9" fill="#C8642E"/><circle cx="-12" cy="-50" r="7" fill="#F6C760" ${st(2)}/><circle cx="10" cy="-48" r="6" fill="#E96A3A" ${st(2)}/>`;
  // remedios caseros que NO van
  const huevo = () => `<path d="M-70,30 C-70,-30 -40,-80 0,-80 C40,-80 70,-30 70,30 C70,70 40,90 0,90 C-40,90 -70,70 -70,30Z" fill="#FFF7E8" ${st(6)}/><path d="M-66,6 L-40,-10 L-20,12 L4,-12 L26,10 L48,-8 L68,8" fill="none" ${st(5)}/>
    <path d="M60,40 C100,40 120,70 110,96 C80,110 50,96 48,70Z" fill="#FFF3B0" opacity=".9" ${st(4)}/><circle cx="86" cy="76" r="14" fill="${YE}" ${st(3)}/>`;
  const mostaza = () => `<path d="M-40,-60 L40,-60 L46,90 C46,104 36,110 24,110 L-24,110 C-36,110 -46,104 -46,90Z" fill="#F6C42E" ${st(6)}/><path d="M-20,-60 L-12,-110 L12,-110 L20,-60Z" fill="${RED}" ${st(5)}/><rect x="-30" y="0" width="60" height="50" rx="8" fill="#fff" ${st(4)}/>`;
  const aceite = () => `<path d="M-36,-40 C-36,-70 -16,-80 -16,-100 L16,-100 C16,-80 36,-70 36,-40 L40,100 C40,112 30,118 20,118 L-20,118 C-30,118 -40,112 -40,100Z" fill="#F7D774" opacity=".95" ${st(6)}/><rect x="-18" y="-124" width="36" height="26" rx="6" fill="${OK}" ${st(5)}/><rect x="-30" y="10" width="60" height="50" rx="8" fill="#fff" ${st(4)}/><path d="M-20,30 C-10,18 10,18 20,30 C10,46 -10,46 -20,30Z" fill="${OK}"/>`;
  // olla en la estufa con vapor
  const olla = () => `<g class="vapor" opacity=".85">${[-50, -10, 30].map(x => `<path d="M${x},-96 C${x - 18},-120 ${x + 18},-138 ${x},-164" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/>`).join('')}</g>
    <path d="M-110,-80 L110,-80 L100,40 C98,60 84,70 64,70 L-64,70 C-84,70 -98,60 -100,40Z" fill="#9AA6B8" ${st(7)}/><rect x="-124" y="-96" width="248" height="22" rx="10" fill="#C9D3E3" ${st(6)}/>
    <path d="M-110,-50 L-150,-50 M110,-50 L150,-50" ${st(14)}/><rect x="-140" y="70" width="280" height="40" rx="8" fill="${OL}"/>${[-80, 0, 80].map(x => `<path d="M${x - 20},70 L${x},52 L${x + 20},70" fill="#FF8A3D"/>`).join('')}`;
  // cohete (de los de diciembre)
  const cohete = () => `<rect x="-24" y="-90" width="48" height="140" rx="8" fill="${RED}" ${st(6)}/><path d="M-24,-90 L0,-130 L24,-90Z" fill="${YE}" ${st(5)}/>${[-50, -10, 30].map(y => `<rect x="-24" y="${y}" width="48" height="12" fill="#fff"/>`).join('')}
    <path d="M0,50 C10,80 -10,96 6,130" fill="none" stroke="#8B5A2B" stroke-width="7" stroke-linecap="round"/><g class="chispa"><path d="M6,130 L18,118 L14,134 L30,136 L14,142 L20,158 L6,146 L-6,158 L-2,142 L-18,138 L-2,134 L-8,118Z" fill="${YE}" ${st(3)}/></g>`;
  // niño (silueta sencilla) para «9 de cada 10»
  const nino = (c = '#9AA6B8') => `<path d="M-30,60 C-30,20 30,20 30,60Z" fill="${c}" ${st(4)}/><circle cx="0" cy="0" r="22" fill="${c === '#9AA6B8' ? '#C9D3E3' : '#F6D2B6'}" ${st(4)}/>`;
  // documento de una institución (sin logos: solo texto)
  const boletin = (t = 'IMSS') => `<rect x="-110" y="-140" width="220" height="280" rx="14" fill="#fff" ${st(6)}/><rect x="-110" y="-140" width="220" height="60" rx="14" fill="${OK}"/><rect x="-110" y="-100" width="220" height="20" fill="${OK}"/>
    ${tx(t, 0, -108, 40, '#fff')}${[-50, -20, 10, 40, 70].map((y, i) => `<rect x="-80" y="${y}" width="${i % 2 ? 120 : 160}" height="12" rx="6" fill="#C9D3E3"/>`).join('')}${tx('2026', 0, 112, 26, '#71809A', 800)}`;
  // químicos y electricidad (para «ve con el médico»)
  const quimico = () => `<circle r="72" fill="#fff" ${st(6)}/><path d="M-20,-46 L20,-46 L20,-14 L46,36 C52,48 44,56 32,56 L-32,56 C-44,56 -52,48 -46,36 L-20,-14Z" fill="#B7E36B" ${st(5)}/><rect x="-26" y="-56" width="52" height="14" rx="5" fill="#9AA6B8" ${st(4)}/>`;
  const rayo = () => `<circle r="72" fill="#fff" ${st(6)}/><path d="M10,-56 L-26,6 L0,6 L-12,56 L28,-10 L2,-10Z" fill="${YE}" ${st(5)}/>`;
  const zona = () => `<circle r="72" fill="#fff" ${st(6)}/><path d="M-44,-26 L44,-26 L40,6 C20,10 8,24 0,40 C-8,24 -20,10 -40,6Z" fill="#7FB4E3" ${st(5)}/>`;   // ropa interior: «genitales»

  window.PaDib = { OL, NAVY, NAVY2, RED, YE, OK, AZUL, PIEL, st, tx, pasta, cepillo, piel, termometro, ponche, huevo, mostaza, aceite, olla, cohete, nino, boletin, quimico, rayo, zona };
})();
