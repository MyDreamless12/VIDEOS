// Video «¡Se me bajó la presión!»: dibujos propios (estilo plano de Ania, contorno #3A3A3A).
// Usa además DiDib (diabetes/comun/dibujos.js: baumanómetro, tarjetas de precio, filas de semáforo, etiquetas, cubo de azúcar,
// vaso sanguíneo), TrDib (truenos: sala, sillón en capas, estallidos), GenDib (fondos, estetoscopio) y Noche (sucursal, sol, luna).
(() => {
  const OL = '#3A3A3A', NAVY = '#245AA7', NAVY2 = '#17295A', RED = '#FD4E57', YE = '#FFD43B', OK = '#20B26B', AZUL = '#4F8FD6';
  const FONT = 'font-family="Inter,sans-serif"';
  const st = (w = 6, c = OL) => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const tx = (s, x, y, size, fill, w = 900, anchor = 'middle', extra = '') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${w}" fill="${fill}" text-anchor="${anchor}" dominant-baseline="middle" ${FONT} ${extra}>${s}</text>`;
  const f1 = v => (+v).toFixed(1);

  // ---------- mareo: estrellita que gira alrededor de la cabeza ----------
  const estrella = (r = 24, c = YE) => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, k = i % 2 ? r * .45 : r; d += `${i ? 'L' : 'M'}${f1(Math.cos(a) * k)},${f1(Math.sin(a) * k)}`; } return `<path d="${d}Z" fill="${c}" ${st(4)}/>`; };

  // ---------- la charola de doña Lupita: refresco (sin marca) y salero ----------
  const refresco = () => `<path d="M-14,-120 L14,-120 L16,-92 C40,-70 44,-40 44,-10 L44,100 C44,112 36,120 24,120 L-24,120 C-36,120 -44,112 -44,100 L-44,-10 C-44,-40 -40,-70 -16,-92Z" fill="#5A2E1A" ${st(6)}/>
    <rect x="-18" y="-134" width="36" height="18" rx="4" fill="${RED}" ${st(4)}/><rect x="-44" y="10" width="88" height="56" fill="${RED}" ${st(4)}/>${tx('¡FRESCO!', 0, 39, 18, '#fff', 900)}
    <path d="M-26,-40 C-28,0 -28,60 -24,100" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".35" fill="none"/>${[[-20, -60], [10, -20], [-6, 84]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#C98E68" opacity=".8"/>`).join('')}`;
  const salero = () => `<path d="M-34,-40 C-34,-70 34,-70 34,-40 L40,80 C40,94 30,100 18,100 L-18,100 C-30,100 -40,94 -40,80Z" fill="#F4F6FA" ${st(6)}/>
    <path d="M-34,-40 C-34,-70 34,-70 34,-40Z" fill="#C9D3E3" ${st(5)}/>${[[-12, -52], [0, -58], [12, -52], [-6, -44], [6, -44]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="${OL}"/>`).join('')}
    <rect x="-30" y="0" width="60" height="70" fill="#fff"/>${tx('SAL', 0, 36, 26, NAVY2, 900)}`;
  const charola = () => `<ellipse cx="0" cy="26" rx="150" ry="28" fill="#C9D3E3" ${st(6)}/><g transform="translate(-50 -100) scale(.9)">${refresco()}</g><g transform="translate(70 -60) scale(.8)">${salero()}</g>`;

  // ---------- monitor digital de presión (.sys y .dia se cambian; .cor late) ----------
  const monitor = () => `<rect x="-150" y="-190" width="300" height="380" rx="40" fill="#EEF3FA" ${st(7)}/><rect x="-118" y="-160" width="236" height="230" rx="18" fill="#C8E6C9" ${st(5)}/>
    ${tx('SIS', -98, -128, 22, '#3B6E3F', 900, 'start')}${tx('DIA', -98, -18, 22, '#3B6E3F', 900, 'start')}
    <text class="sys" x="100" y="-78" font-size="96" font-weight="900" fill="#1D3B22" text-anchor="end" dominant-baseline="middle" ${FONT}>120</text>
    <text class="dia" x="100" y="22" font-size="72" font-weight="900" fill="#1D3B22" text-anchor="end" dominant-baseline="middle" ${FONT}>80</text>
    <g class="cor" transform="translate(-80 48)"><path d="M0,10 C-26,-8 -18,-28 0,-16 C18,-28 26,-8 0,10Z" fill="${RED}"/></g>
    <circle cx="-60" cy="130" r="30" fill="${NAVY}" ${st(5)}/><circle cx="20" cy="130" r="22" fill="#9AA6B8" ${st(5)}/><circle cx="80" cy="130" r="22" fill="#9AA6B8" ${st(5)}/>`;

  // ---------- la arteria: la sangre empuja las paredes (.flechas) ----------
  const arteria = (w = 760, h = 230) => `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="#F2A0A8" ${st(8)}/><rect x="${-w / 2 + 22}" y="${-h / 2 + 22}" width="${w - 44}" height="${h - 44}" rx="${h / 2 - 22}" fill="#B3243A"/>
    <g class="flechas">${[-240, -80, 80, 240].map(x => [-1, 1].map(s => `<path d="M${x},${s * 20} L${x},${s * 70} M${x - 18},${s * 52} L${x},${s * 72} L${x + 18},${s * 52}" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`).join('')).join('')}</g>`;
  const corazon = () => `<path d="M0,90 C-120,10 -130,-70 -70,-96 C-36,-110 -10,-90 0,-66 C10,-90 36,-110 70,-96 C130,-70 120,10 0,90Z" fill="${RED}" ${st(7)}/><path d="M-70,-60 C-90,-40 -92,-14 -80,8" stroke="#fff" stroke-width="12" stroke-linecap="round" fill="none" opacity=".4"/>`;

  // ---------- íconos (dentro de un círculo r ≈ 70) ----------
  const flecha = (c, arriba) => `<path d="M0,${arriba ? 44 : -44} L0,${arriba ? -30 : 30} M-26,${arriba ? -8 : 8} L0,${arriba ? -36 : 36} L26,${arriba ? -8 : 8}" fill="none" stroke="${c}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>`;
  const cubo = s => `<rect x="${-s / 2}" y="${-s / 2}" width="${s}" height="${s}" rx="${s * .18}" fill="#fff" ${st(5)}/><rect x="${-s / 2 + s * .14}" y="${-s / 2 + s * .14}" width="${s * .3}" height="${s * .3}" rx="${s * .08}" fill="#E3EAF3"/>`;
  const vaso = (lleno) => `<path d="M-34,-48 L34,-48 L26,54 L-26,54Z" fill="#DDF3FF" ${st(6)}/>${lleno ? `<path d="M-30,-6 L30,-6 L26,54 L-26,54Z" fill="#7FC8F5"/>` : `<path d="M-27,40 L27,40 L26,54 L-26,54Z" fill="#7FC8F5"/>`}<path d="M-34,-48 L34,-48 L26,54 L-26,54Z" fill="none" ${st(6)}/>`;
  const iconos = {
    baja: () => `<g transform="translate(-14 0)">${flecha(AZUL, false)}</g>${tx('PRESIÓN', 0, 56, 18, NAVY2, 900)}`,
    alta: () => `<g transform="translate(-14 0)">${flecha(RED, true)}</g>${tx('PRESIÓN', 0, 56, 18, NAVY2, 900)}`,
    azucar: () => `<g transform="translate(-16 -6)">${cubo(56)}</g><g transform="translate(30 0) scale(.6)">${flecha(AZUL, false)}</g>`,
    agua: () => vaso(false),
    oido: () => `<path d="M10,-50 C-30,-56 -50,-20 -40,10 C-34,30 -14,30 -10,50 C-6,64 12,66 20,52 C28,36 40,20 40,-6 C40,-32 30,-48 10,-50Z" fill="#F2C49B" ${st(5)}/><path d="M-8,-20 C4,-34 22,-24 18,-8 C14,6 0,6 2,20" fill="none" ${st(5)}/>`,
    silla: () => `<path d="M-30,-50 L-30,40 M-30,10 L30,10 L30,40 M-30,10 L-30,-50 L-22,-50" fill="none" ${st(9)}/><rect x="-34" y="0" width="68" height="14" rx="6" fill="#B98049" ${st(5)}/><rect x="-34" y="-56" width="14" height="60" rx="6" fill="#B98049" ${st(5)}/>`,
    piernas: () => `<rect x="-60" y="20" width="80" height="22" rx="11" fill="${AZUL}" ${st(5)}/><circle cx="-64" cy="22" r="16" fill="#F2C49B" ${st(5)}/><path d="M18,30 L44,-30" stroke="#C9A27B" stroke-width="20" stroke-linecap="round"/><path d="M18,30 L44,-30" fill="none" ${st(4)} stroke-opacity=".4"/><rect x="30" y="-48" width="30" height="20" rx="8" fill="${OL}" transform="rotate(-20 45 -38)"/>`,
    vaso: () => vaso(true),
    medir: () => `<g transform="scale(.3)">${monitor()}</g>`,
    pecho: () => `<g transform="scale(.5)">${corazon()}</g><path d="M14,-40 L-10,0 L6,0 L-2,36 L24,-6 L8,-6Z" fill="${YE}" ${st(4)}/>`,
    aire: () => `<path d="M-6,-50 L-6,-10 M6,-50 L6,-10" ${st(8)}/><path d="M-8,-14 C-40,-30 -56,10 -50,40 C-46,56 -20,56 -12,36Z" fill="#F7A8B8" ${st(5)}/><path d="M8,-14 C40,-30 56,10 50,40 C46,56 20,56 12,36Z" fill="#F7A8B8" ${st(5)}/>`,
    desmayo: () => `<circle cx="0" cy="-6" r="36" fill="#F2C49B" ${st(5)}/><path d="M-22,-16 C-10,-26 -10,-6 -22,-6 C-30,-6 -30,-18 -22,-20 M22,-16 C10,-26 10,-6 22,-6 C30,-6 30,-18 22,-20" fill="none" ${st(4)}/><path d="M-10,16 C-4,12 4,12 10,16" fill="none" ${st(4)}/>${[[-40, -44], [40, -44], [0, -58]].map(([x, y]) => `<g transform="translate(${x} ${y})">${estrella(10)}</g>`).join('')}`,
    cara: () => `<circle r="44" fill="#F2C49B" ${st(5)}/><circle cx="-16" cy="-10" r="6" fill="${OL}"/><path d="M10,-8 L24,-4" ${st(5)}/><path d="M-20,20 C-8,14 8,22 22,30" fill="none" ${st(5)}/>`,
    brazo: () => `<path d="M-46,30 L20,-10" stroke="#F2C49B" stroke-width="26" stroke-linecap="round"/><path d="M-46,30 L20,-10" ${st(4)} stroke-opacity=".5"/><circle cx="28" cy="-14" r="16" fill="#F2C49B" ${st(4)}/>${tx('z', 20, -46, 22, NAVY, 900)}${tx('Z', 40, -60, 30, NAVY, 900)}`,
    habla: () => `<path d="M-50,-36 L50,-36 C60,-36 64,-30 64,-20 L64,18 C64,28 58,32 50,32 L-10,32 L-30,52 L-26,32 L-50,32 C-60,32 -64,28 -64,18 L-64,-20 C-64,-30 -60,-36 -50,-36Z" fill="#fff" ${st(5)}/><path d="M-40,0 C-30,-18 -20,18 -10,0 C0,-18 10,18 20,0 C30,-18 40,18 46,0" fill="none" stroke="${RED}" stroke-width="6" stroke-linecap="round"/>`,
    cerebro: () => `<path d="M-50,10 C-62,-20 -40,-48 -14,-44 C-2,-60 26,-58 34,-40 C58,-38 66,-10 54,10 C64,30 44,50 24,44 C10,58 -16,56 -24,42 C-48,46 -62,30 -50,10Z" fill="#F7A8C8" ${st(5)}/><path d="M-30,-20 C-20,-8 -30,6 -16,16 M10,-30 C0,-14 14,0 4,14 M30,-8 C20,4 34,18 24,30" fill="none" stroke="#D97BA0" stroke-width="5" stroke-linecap="round"/>`,
    rinon: () => `<path d="M-20,-50 C20,-60 44,-30 40,0 C36,30 20,56 -10,50 C-36,44 -30,20 -14,10 C-2,2 -2,-6 -16,-12 C-34,-20 -40,-44 -20,-50Z" fill="#C0506A" ${st(5)}/>`,
    ojo: () => `<path d="M-56,0 C-30,-36 30,-36 56,0 C30,36 -30,36 -56,0Z" fill="#fff" ${st(5)}/><circle r="20" fill="${AZUL}" ${st(4)}/><circle r="9" fill="${OL}"/>`,
    corazonC: () => `<g transform="scale(.45)">${corazon()}</g>`,
    cafe: () => `<path d="M-36,-20 L28,-20 L22,40 C20,50 12,54 4,54 L-12,54 C-20,54 -28,50 -30,40Z" fill="#fff" ${st(5)}/><path d="M28,-6 C48,-8 50,22 26,24" fill="none" ${st(5)}/><path d="M-14,-34 C-20,-44 -8,-50 -14,-60 M4,-34 C-2,-44 10,-50 4,-60" fill="none" stroke="#9AA6B8" stroke-width="5" stroke-linecap="round"/>`,
    cigarro: () => `<rect x="-56" y="-10" width="96" height="22" rx="6" fill="#fff" ${st(5)}/><rect x="16" y="-10" width="24" height="22" fill="#E8A54B"/><rect x="40" y="-10" width="10" height="22" fill="${RED}"/><path d="M52,-14 C60,-26 48,-34 56,-46" fill="none" stroke="#9AA6B8" stroke-width="5" stroke-linecap="round"/>`,
    pies: () => `<path d="M-50,30 L-50,10 C-40,8 -30,2 -26,-8 L-6,-8 C-6,8 6,16 20,20 C30,22 30,36 22,40 L-46,40 C-50,40 -50,34 -50,30Z" fill="${OL}"/><path d="M-60,46 L60,46" ${st(6)}/>`,
    brazoApoyado: () => `<rect x="-60" y="20" width="120" height="16" rx="6" fill="#B98049" ${st(5)}/><path d="M-50,10 L44,10" stroke="#F2C49B" stroke-width="24" stroke-linecap="round"/><rect x="-26" y="-4" width="40" height="28" rx="6" fill="${NAVY}" ${st(4)}/><g transform="translate(34 -28) scale(.4)">${corazon()}</g>`,
    shh: () => `<circle r="44" fill="#F2C49B" ${st(5)}/><circle cx="-14" cy="-10" r="5" fill="${OL}"/><circle cx="14" cy="-10" r="5" fill="${OL}"/><path d="M-14,20 L14,20" ${st(5)}/><rect x="-5" y="-4" width="10" height="44" rx="5" fill="#E8B48F" ${st(3)}/>`
  };
  const icono = (k, c = '#fff') => `<circle r="78" fill="${c}" ${st(6)}/><g transform="scale(.9)">${iconos[k]()}</g>`;

  // ---------- tacos de canasta del señor Rodrigo ----------
  const canasta = () => `<path d="M-110,-20 L110,-20 L90,70 C86,84 76,90 62,90 L-62,90 C-76,90 -86,84 -90,70Z" fill="#C8924A" ${st(6)}/>
    ${[0, 1, 2].map(i => `<path d="M${-96 + i * 6},${4 + i * 26} L${96 - i * 6},${4 + i * 26}" stroke="#9A6A2C" stroke-width="6"/>`).join('')}
    <path d="M-120,-20 C-80,-60 -20,-40 0,-56 C30,-40 80,-64 120,-20 C80,-10 -80,-10 -120,-20Z" fill="#E9F1FF" ${st(5)}/><path d="M-80,-34 L-60,-44 M30,-44 L56,-36" stroke="${RED}" stroke-width="6" stroke-linecap="round"/>
    ${[-50, 0, 50].map(x => `<path d="M${x - 34},-24 C${x - 30},-60 ${x + 30},-60 ${x + 34},-24Z" fill="#F0C068" ${st(4)}/>`).join('')}`;

  // ---------- fila de las cifras (más ancha que la del semáforo de glucosa, para «Menos de 120/80») ----------
  const fila = (valor, sig, c) => `<rect x="-350" y="-72" width="700" height="144" rx="32" fill="#fff" ${st(7)}/><circle cx="-262" cy="0" r="50" fill="${c}" ${st(6)}/><circle cx="-278" cy="-16" r="14" fill="#fff" opacity=".45"/>
    ${tx(valor, -186, -20, 52, NAVY2, 900, 'start')}${tx(sig, -186, 34, 34, c, 900, 'start')}`;

  window.PrDib = { OL, NAVY, NAVY2, RED, YE, OK, AZUL, st, tx, estrella, refresco, salero, charola, monitor, arteria, corazon, icono, canasta, fila };
})();
