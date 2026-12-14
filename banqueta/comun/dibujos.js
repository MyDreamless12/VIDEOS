// Video «Tu salud no es tianguis» (tomas de banqueta): dibujos propios (estilo plano de Ania, contorno #3A3A3A).
// La cartulina es la foto real que mandó el cliente, recortada solo al letrero (comun/img/cartulina.jpg), sin personas ni fachada.
// Usa además PrDib (presion: monitor, íconos de cómo medir), AbDib (antibioticos: cápsula, estallidos de sus íconos), DiDib (diabetes: tarjetas de precio,
// baumanómetro, etiquetas), TrDib (truenos: sala, sillón, estallidos), GenDib (fondos, estetoscopio) y Noche (sucursal, sol).
(() => {
  const OL = '#3A3A3A', NAVY = '#245AA7', NAVY2 = '#17295A', RED = '#FD4E57', YE = '#FFD43B', OK = '#20B26B', AZUL = '#4F8FD6';
  const FONT = 'font-family="Inter,sans-serif"';
  const st = (w = 6, c = OL) => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const tx = (s, x, y, size, fill, w = 900, anchor = 'middle', extra = '') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="900" fill="${fill}" text-anchor="${anchor}" dominant-baseline="middle" ${FONT} ${extra}>${s}</text>`;

  // ---------- el banquito de plástico verde (sin respaldo); su asiento queda en y = 0 ----------
  const banquito = (c = '#2F6B3A', c2 = '#244F2C') => `<path d="M-70,8 L-96,150 M70,8 L96,150 M-40,12 L-52,150 M40,12 L52,150" ${st(16, c2)}/><path d="M-70,8 L-96,150 M70,8 L96,150" fill="none" ${st(4)} stroke-opacity=".45"/>
    <path d="M-84,84 L84,84" ${st(10, c2)}/><rect x="-92" y="-14" width="184" height="30" rx="12" fill="${c}" ${st(6)}/><ellipse cx="0" cy="-10" rx="70" ry="6" fill="#4C9159"/>`;
  // ---------- el caballete de madera con la cartulina real ----------
  const caballete = (img, w = 230) => { const h = w * 440 / 314; return `<path d="M${-w * .42},${h * .2} L${-w * .5},${h + 160} M${w * .42},${h * .2} L${w * .5},${h + 160} M${-w * .46},${h + 120} L${w * .46},${h + 120}" ${st(12, '#B07A3E')}/>
    <path d="M${-w * .42},${h * .2} L${-w * .5},${h + 160} M${w * .42},${h * .2} L${w * .5},${h + 160}" fill="none" ${st(3)} stroke-opacity=".5"/>
    <rect x="${-w / 2 - 6}" y="-6" width="${w + 12}" height="${h + 12}" fill="${OL}"/><image href="${img}" x="${-w / 2}" y="0" width="${w}" height="${h}" preserveAspectRatio="none"/>`; };
  // ---------- la calle: banqueta, orilla y asfalto; y = 0 es el piso de la banqueta ----------
  const calle = (w = 2600) => `<rect x="${-w / 2}" y="0" width="${w}" height="120" fill="#C9C4BA"/>${Array.from({ length: 14 }, (_, i) => `<path d="M${-w / 2 + i * w / 13},0 L${-w / 2 + i * w / 13 - 30},120" stroke="#B3AEA4" stroke-width="5"/>`).join('')}
    <rect x="${-w / 2}" y="120" width="${w}" height="26" fill="#E6E1D6"/><rect x="${-w / 2}" y="120" width="${w}" height="26" fill="none" stroke="#9C978D" stroke-width="4"/>
    <rect x="${-w / 2}" y="146" width="${w}" height="400" fill="#5A5E66"/>${Array.from({ length: 10 }, (_, i) => `<rect x="${-w / 2 + 60 + i * w / 10}" y="250" width="${w / 20}" height="14" fill="#F1E9C8"/>`).join('')}`;
  // ---------- el microbús (verde y blanco, sin marca ni ruta) ----------
  const microbus = () => `<rect x="-330" y="-230" width="660" height="210" rx="34" fill="#F4F6FA" ${st(7)}/><rect x="-330" y="-90" width="660" height="70" fill="#3FA34D"/><rect x="-330" y="-230" width="660" height="210" rx="34" fill="none" ${st(7)}/>
    ${[-250, -140, -30, 80, 190].map(x => `<rect x="${x}" y="-200" width="90" height="80" rx="10" fill="#9ED3F0" ${st(5)}/>`).join('')}<rect x="270" y="-200" width="52" height="120" rx="10" fill="#9ED3F0" ${st(5)}/>
    ${[-200, 210].map(x => `<circle cx="${x}" cy="-18" r="48" fill="${OL}"/><circle cx="${x}" cy="-18" r="20" fill="#9AA6B8"/>`).join('')}<rect x="300" y="-70" width="34" height="22" rx="6" fill="${YE}" ${st(4)}/>`;
  // ---------- brazalete del baumanómetro, glucómetro, lanceta, taco, moneda, sello, jarrito ----------
  const brazalete = () => `<rect x="-34" y="-46" width="68" height="92" rx="14" fill="${NAVY}" ${st(5)}/><path d="M-34,-10 L34,-10" stroke="#7FA8E0" stroke-width="5"/><path d="M0,46 C0,90 -40,110 -90,120" fill="none" stroke="#4A5568" stroke-width="9" stroke-linecap="round"/>`;
  const glucometro = (pant = '¿?') => `<rect x="-90" y="-140" width="180" height="250" rx="34" fill="#EEF3FA" ${st(7)}/><rect x="-66" y="-112" width="132" height="110" rx="14" fill="#C8E6C9" ${st(5)}/>
    <text class="pant" x="0" y="-52" font-size="62" font-weight="900" fill="#1D3B22" text-anchor="middle" dominant-baseline="middle" ${FONT}>${pant}</text>${tx('mg/dL', 0, -14, 18, '#3B6E3F')}
    <circle cx="-34" cy="50" r="20" fill="${NAVY}" ${st(4)}/><circle cx="34" cy="50" r="20" fill="#9AA6B8" ${st(4)}/><rect x="-14" y="108" width="28" height="70" rx="4" fill="#F4D58D" ${st(4)}/>`;
  const lanceta = () => `<rect x="-22" y="-80" width="44" height="120" rx="14" fill="#7FC8F5" ${st(5)}/><rect x="-14" y="40" width="28" height="30" fill="#DDE4EE" ${st(4)}/><path d="M0,70 L0,100" ${st(4)}/>`;
  const taco = () => `<path d="M-90,30 C-90,-50 90,-50 90,30Z" fill="#F2D27A" ${st(6)}/><path d="M-70,10 C-60,-26 60,-26 70,10" fill="none" stroke="#8B3A2E" stroke-width="22" stroke-linecap="round"/><path d="M-60,-6 C-40,-22 40,-22 60,-6" fill="none" stroke="#7BC67B" stroke-width="10" stroke-linecap="round" stroke-dasharray="14 10"/>
    <circle cx="-30" cy="-4" r="7" fill="#fff"/><circle cx="20" cy="-8" r="7" fill="#fff"/><path d="M-90,30 C-90,-50 90,-50 90,30" fill="none" ${st(6)}/>`;
  const moneda = () => `<circle r="60" fill="#D9B44A" ${st(6)}/><circle r="44" fill="#E9CF7A" stroke="#C49A2E" stroke-width="6"/>${tx('$5', 0, 4, 44, '#7A5A12')}`;
  const sello = (texto = '¿CÉDULA?') => `<g opacity=".92"><rect x="-200" y="-60" width="400" height="120" rx="18" fill="none" stroke="${RED}" stroke-width="12"/><rect x="-184" y="-44" width="368" height="88" rx="10" fill="none" stroke="${RED}" stroke-width="4"/>${tx(texto, 0, 4, 64, RED)}</g>`;
  const jarrito = () => `<path d="M-40,-50 L40,-50 C46,-10 44,30 30,50 L-30,50 C-44,30 -46,-10 -40,-50Z" fill="#B5643A" ${st(6)}/><path d="M40,-30 C70,-30 72,20 38,24" fill="none" ${st(8, '#B5643A')}/><path d="M40,-30 C70,-30 72,20 38,24" fill="none" ${st(3)}/>
    <path d="M-30,-20 C-10,-30 10,-10 30,-20" fill="none" stroke="#E8B48F" stroke-width="6"/><g class="vapor">${[-14, 10].map(x => `<path d="M${x},-60 C${x - 10},-74 ${x + 10},-86 ${x},-100" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".8"/>`).join('')}</g>`;
  // ---------- el tianguis (toldo rayado) y el consultorio (silla con respaldo, mesa, baumanómetro) ----------
  const tianguis = () => `<path d="M-200,-120 L200,-120 L230,-40 L-230,-40Z" fill="#F28AB8" ${st(6)}/>${[-150, -50, 50, 150].map(x => `<path d="M${x},-120 L${x + 15},-40" stroke="#5AB4E6" stroke-width="40"/>`).join('')}<path d="M-200,-120 L200,-120 L230,-40 L-230,-40Z" fill="none" ${st(6)}/>
    <path d="M-200,-40 L-200,120 M200,-40 L200,120" ${st(8)}/><rect x="-190" y="20" width="380" height="30" fill="#C49A6C" ${st(5)}/>${[-120, -40, 40, 120].map((x, i) => `<circle cx="${x}" cy="6" r="18" fill="${['#F28B82', '#F6C760', '#A7D98B', '#F08A3C'][i]}" ${st(3)}/>`).join('')}`;
  // el consultorio: camilla, bata colgada, diplomas, escritorio con computadora, silla con respaldo, contenedor rojo para lancetas.
  // items: { pr, glu, est } dibujos que van sobre el escritorio, en grupos .it (data-k) para animarlos aparte. Caja: x -400..400, y -280..220.
  const consultorio = (items = {}) => {
    const piso = Array.from({ length: 9 }, (_, i) => `<path d="M${-400 + i * 100},130 L${-430 + i * 108},220" stroke="#B4C4D6" stroke-width="3"/>`).join('');
    const diploma = x => `<g transform="translate(${x} -165)"><rect x="-46" y="-36" width="92" height="72" rx="4" fill="#B98049" ${st(4)}/><rect x="-36" y="-26" width="72" height="52" fill="#FFF8E1"/>${[-12, 0, 12].map(y => `<path d="M-24,${y - 4} L24,${y - 4}" stroke="#C9B98F" stroke-width="3"/>`).join('')}<circle cx="18" cy="14" r="8" fill="${YE}" ${st(2)}/></g>`;
    const it = (k, x, y, sc) => items[k] ? `<g transform="translate(${x} ${y}) scale(${sc})"><g class="it" data-k="${k}">${items[k]}</g></g>` : '';
    return `<rect x="-400" y="-280" width="800" height="500" rx="24" fill="#EAF4FF"/>
    <rect x="-400" y="60" width="800" height="70" fill="#D7E6F5"/><rect x="-400" y="130" width="800" height="90" fill="#C9D7E6"/>${piso}
    <rect x="-370" y="-210" width="150" height="130" rx="8" fill="#BFE6FF" ${st(5)}/><path d="M-295,-210 L-295,-80 M-370,-145 L-220,-145" ${st(5)}/><circle cx="-335" cy="-180" r="14" fill="#FFE38A"/>
    <rect x="-140" y="-266" width="280" height="54" rx="14" fill="${NAVY}" ${st(5)}/><path d="M-110,-239 L-84,-239 M-97,-252 L-97,-226" stroke="${RED}" stroke-width="10" stroke-linecap="round"/>${tx('CONSULTORIO', 18, -238, 32, '#fff')}
    ${diploma(-150)}${diploma(-40)}
    <g transform="translate(300 -200)"><circle r="34" fill="#fff" ${st(5)}/><path d="M0,0 L0,-22 M0,0 L16,8" ${st(5)}/></g>
    <rect x="110" y="-130" width="220" height="12" rx="4" fill="#B98049" ${st(4)}/>${[[124, '#7FB4E3'], [162, '#F28B82'], [200, '#A7D98B'], [238, '#F6C760'], [276, '#C8B6F0']].map(([x, c]) => `<rect x="${x}" y="-176" width="30" height="46" rx="4" fill="${c}" ${st(3)}/>`).join('')}
    <g transform="translate(-260 0)"><path d="M-100,34 L-100,190 M100,34 L100,190" ${st(9, '#8A97A8')}/><path d="M-100,150 L100,150" ${st(6, '#8A97A8')}/>
      <rect x="-128" y="0" width="256" height="38" rx="12" fill="#7FB6E8" ${st(5)}/><path d="M-128,6 C-128,-40 -100,-56 -70,-50 L-60,4Z" fill="#7FB6E8" ${st(5)}/><rect x="-60" y="-4" width="170" height="12" rx="4" fill="#fff" ${st(3)}/>
      <rect x="40" y="160" width="70" height="30" rx="6" fill="#9AA6B8" ${st(4)}/></g>
    <g transform="translate(-75 0)"><path d="M0,-150 L0,190 M-30,190 L30,190" ${st(8, '#6B7A90')}/><path d="M-16,-140 L16,-140" ${st(6, '#6B7A90')}/>
      <path d="M-34,-130 C-44,-120 -48,-60 -46,60 L46,60 C48,-60 44,-120 34,-130 C20,-140 -20,-140 -34,-130Z" fill="#fff" ${st(5)}/><path d="M-14,-132 L0,-90 L14,-132" fill="none" ${st(4)}/><path d="M0,-90 L0,60" stroke="#DDE4EE" stroke-width="4"/><rect x="18" y="-60" width="18" height="16" rx="3" fill="#DDE4EE" ${st(2)}/></g>
    <g transform="translate(30 0)"><path d="M-40,-60 L-40,80 M40,80 L40,190 M-40,80 L-40,190" ${st(9, '#6B7A90')}/><rect x="-52" y="-70" width="24" height="120" rx="10" fill="#4F8FD6" ${st(5)}/><rect x="-50" y="62" width="104" height="24" rx="10" fill="#4F8FD6" ${st(5)}/><path d="M-40,20 L44,20 L44,62" fill="none" ${st(7, '#6B7A90')}/></g>
    <rect x="200" y="-60" width="80" height="90" rx="20" fill="#3B4A6B" ${st(5)}/>
    <rect x="100" y="40" width="300" height="20" rx="6" fill="#B98049" ${st(5)}/><rect x="118" y="60" width="264" height="130" fill="#C9965E" ${st(5)}/><path d="M250,60 L250,190 M140,100 L230,100 M270,100 L360,100 M140,150 L230,150 M270,150 L360,150" ${st(4)}/>
    <g transform="translate(340 -40)"><rect x="-50" y="-44" width="100" height="70" rx="8" fill="#3B4A6B" ${st(4)}/><rect x="-42" y="-36" width="84" height="54" rx="4" fill="#BFF5D2"/><path d="M-36,-8 L-16,-8 L-10,-24 L0,10 L8,-14 L14,-8 L36,-8" fill="none" stroke="#1D8A4A" stroke-width="4" stroke-linejoin="round"/><path d="M-6,26 L-12,40 L12,40 L6,26" fill="#8A97A8" ${st(3)}/><rect x="-40" y="62" width="80" height="12" rx="3" fill="#DDE4EE" ${st(3)}/></g>
    <g transform="translate(124 14)"><rect x="-20" y="-26" width="40" height="52" rx="5" fill="${RED}" ${st(4)}/><rect x="-14" y="-34" width="28" height="10" rx="3" fill="#F4F6FA" ${st(3)}/><circle r="9" fill="none" stroke="#fff" stroke-width="3"/><circle cy="-4" r="3" fill="#fff"/></g>
    ${it('pr', 225, -10, .34)}${it('glu', 300, 10, .26)}${it('est', 380, 0, .3)}
    <rect x="-400" y="-280" width="800" height="500" rx="24" fill="none" ${st(6)}/>`;
  };

  window.BqDib = { OL, NAVY, NAVY2, RED, YE, OK, AZUL, st, tx, banquito, caballete, calle, microbus, brazalete, glucometro, lanceta, taco, moneda, sello, jarrito, tianguis, consultorio };
})();
