// Video «¿Antibiótico para la gripa?»: dibujos propios (estilo plano de Ania, contorno #3A3A3A).
// Usa además PrDib (presion/comun/dibujos.js: íconos, estrellita, monitor), DiDib (diabetes: célula, etiquetas, personas, bandera),
// TrDib (truenos: sala, sillón en capas, estallidos), GenDib (fondos, estetoscopio, calendario, lupa) y Noche (sucursal, sol, luna).
(() => {
  const OL = '#3A3A3A', NAVY = '#245AA7', NAVY2 = '#17295A', RED = '#FD4E57', YE = '#FFD43B', OK = '#20B26B', AZUL = '#4F8FD6';
  const VIR = '#8BD17C', VIR2 = '#5FA651', BAC = '#F6A85B', BAC2 = '#D9823A';
  const FONT = 'font-family="Inter,sans-serif"';
  const st = (w = 6, c = OL) => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const tx = (s, x, y, size, fill, w = 900, anchor = 'middle', extra = '') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${w}" fill="${fill}" text-anchor="${anchor}" dominant-baseline="middle" ${FONT} ${extra}>${s}</text>`;
  const f1 = v => (+v).toFixed(1);
  const ojitos = (dx, y, r, cejas) => `<g class="ojos"><ellipse cx="${-dx}" cy="${y}" rx="${r}" ry="${r * 1.15}" fill="#fff" ${st(4)}/><ellipse cx="${dx}" cy="${y}" rx="${r}" ry="${r * 1.15}" fill="#fff" ${st(4)}/>
    <circle cx="${-dx + r * .2}" cy="${y + r * .15}" r="${r * .5}" fill="${OL}"/><circle cx="${dx + r * .2}" cy="${y + r * .15}" r="${r * .5}" fill="${OL}"/>
    ${cejas ? `<path d="M${-dx - r},${y - r * 1.5} L${-dx + r},${y - r * .9} M${dx + r},${y - r * 1.5} L${dx - r},${y - r * .9}" ${st(6)}/>` : ''}</g>
    <g class="ojosX" opacity="0"><path d="M${-dx - r * .7},${y - r * .7} L${-dx + r * .7},${y + r * .7} M${-dx + r * .7},${y - r * .7} L${-dx - r * .7},${y + r * .7} M${dx - r * .7},${y - r * .7} L${dx + r * .7},${y + r * .7} M${dx + r * .7},${y - r * .7} L${dx - r * .7},${y + r * .7}" ${st(6)}/></g>`;

  // ---------- el virus (de la gripa y el resfriado): pícaro, con picos ----------
  const virus = (r = 60) => {
    let p = '';
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, c = Math.cos(a), s = Math.sin(a); p += `<path d="M${f1(c * r)},${f1(s * r)} L${f1(c * (r + 22))},${f1(s * (r + 22))}" ${st(6)}/><circle cx="${f1(c * (r + 28))}" cy="${f1(s * (r + 28))}" r="10" fill="${VIR2}" ${st(4)}/>`; }
    return `${p}<circle r="${r}" fill="${VIR}" ${st(6)}/><circle cx="${f1(-r * .5)}" cy="${f1(-r * .45)}" r="${f1(r * .14)}" fill="${VIR2}"/><circle cx="${f1(r * .55)}" cy="${f1(r * .4)}" r="${f1(r * .12)}" fill="${VIR2}"/>
      ${ojitos(r * .3, -r * .12, r * .2, true)}<path class="boca" d="M${f1(-r * .35)},${f1(r * .3)} Q0,${f1(r * .62)} ${f1(r * .35)},${f1(r * .3)}Z" fill="#6A2E2E" ${st(4)}/>`;
  };

  // ---------- la bacteria: cápsula con flagelos; .pared (su pared) y .grietas se encienden al pegarle el antibiótico ----------
  const bacteria = (w = 200, h = 96, c = BAC, c2 = BAC2) => `<g class="flagelos">${[-1, 1].map(s => [-1, 0, 1].map(k => `<path d="M${f1(s * w / 2)},${f1(k * h * .22)} c${s * 20},-14 ${s * 30},14 ${s * 50},0 s${s * 30},-14 ${s * 46},2" fill="none" ${st(5)}/>`).join('')).join('')}</g>
    <rect class="pared" x="${f1(-w / 2)}" y="${f1(-h / 2)}" width="${w}" height="${h}" rx="${f1(h / 2)}" fill="${c2}" ${st(6)}/>
    <rect x="${f1(-w / 2 + 12)}" y="${f1(-h / 2 + 12)}" width="${w - 24}" height="${h - 24}" rx="${f1(h / 2 - 12)}" fill="${c}"/>
    ${[[-.28, .18], [.3, -.15], [.05, .26]].map(([x, y]) => `<circle cx="${f1(x * w)}" cy="${f1(y * h)}" r="${f1(h * .07)}" fill="${c2}" opacity=".6"/>`).join('')}
    ${ojitos(w * .12, -h * .08, h * .15, false)}<path class="boca" d="M${f1(-w * .08)},${f1(h * .16)} Q0,${f1(h * .3)} ${f1(w * .08)},${f1(h * .16)}" fill="none" ${st(5)}/>
    <g class="grietas" opacity="0"><path d="M${f1(-w * .2)},${f1(-h / 2)} l12,22 l-10,12 l14,16 M${f1(w * .25)},${f1(h / 2)} l-10,-20 l12,-10 l-8,-18" fill="none" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/></g>`;
  // superbacteria: con escudo y antifaz
  const superbacteria = () => `${bacteria(200, 96, '#F28A5B', '#C9603A')}<path d="M-54,-16 C-30,-30 30,-30 54,-16 L54,4 C30,-6 -30,-6 -54,4Z" fill="${NAVY2}"/>
    <g class="escudo" transform="translate(110 30)"><path d="M0,-62 C24,-50 42,-48 56,-48 C56,10 34,44 0,62 C-34,44 -56,10 -56,-48 C-42,-48 -24,-50 0,-62Z" fill="#C9D3E3" ${st(6)}/><path d="M0,-30 L9,-8 L32,-8 L14,6 L21,28 L0,14 L-21,28 L-14,6 L-32,-8 L-9,-8Z" fill="${YE}" ${st(4)}/></g>`;

  // ---------- la cápsula de antibiótico ----------
  const capsula = (l = 120, a = 46) => `<rect x="${f1(-l / 2)}" y="${f1(-a / 2)}" width="${l}" height="${a}" rx="${f1(a / 2)}" fill="#fff" ${st(5)}/><path d="M0,${f1(-a / 2)} L${f1(l / 2 - a / 2)},${f1(-a / 2)} A${f1(a / 2)},${f1(a / 2)} 0 0 1 ${f1(l / 2 - a / 2)},${f1(a / 2)} L0,${f1(a / 2)}Z" fill="${RED}" ${st(5)}/>
    <path d="M${f1(-l / 2 + 14)},${f1(-a / 2 + 9)} L${f1(l / 2 - 20)},${f1(-a / 2 + 9)}" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".55"/>`;

  // ---------- la caja de antibiótico (sin marca) ----------
  const caja = () => `<rect x="-120" y="-70" width="240" height="140" rx="10" fill="#fff" ${st(6)}/><rect x="-120" y="-70" width="240" height="40" fill="${NAVY}"/><rect x="-120" y="-70" width="240" height="140" rx="10" fill="none" ${st(6)}/>
    ${tx('ANTIBIÓTICO', 0, -49, 28, '#fff', 900)}<g transform="translate(-58 20) rotate(-20) scale(.55)">${capsula()}</g><g transform="translate(-10 38) rotate(14) scale(.45)">${capsula()}</g>${tx('Cápsulas', 56, 26, 22, NAVY2, 800)}`;

  // ---------- el ratón y el insecticida (para los insectos, no para ratones) ----------
  const raton = () => `<path d="M60,70 C120,80 150,40 130,10 C120,-6 100,0 104,14" fill="none" stroke="#B79A9A" stroke-width="9" stroke-linecap="round"/>
    <ellipse cx="0" cy="40" rx="80" ry="66" fill="#B8BFC9" ${st(6)}/><ellipse cx="0" cy="56" rx="48" ry="40" fill="#DDE2E8"/>
    <circle cx="-62" cy="-74" r="40" fill="#B8BFC9" ${st(6)}/><circle cx="-62" cy="-74" r="24" fill="#F5B8C4"/><circle cx="62" cy="-74" r="40" fill="#B8BFC9" ${st(6)}/><circle cx="62" cy="-74" r="24" fill="#F5B8C4"/>
    <ellipse cx="0" cy="-34" rx="66" ry="56" fill="#B8BFC9" ${st(6)}/>
    <path d="M-34,-44 Q-24,-56 -14,-44 M14,-44 Q24,-56 34,-44" fill="none" ${st(5)}/><circle cx="0" cy="-22" r="10" fill="#F28AA0" ${st(4)}/>
    <path class="risa" d="M-22,-8 Q0,22 22,-8Z" fill="#6A2E2E" ${st(4)}/>
    <path d="M-16,-22 L-62,-32 M-16,-18 L-64,-14 M16,-22 L62,-32 M16,-18 L64,-14" stroke="${OL}" stroke-width="3" stroke-linecap="round"/>
    <path d="M-50,60 C-70,40 -60,20 -44,30 M50,60 C70,40 60,20 44,30" fill="none" ${st(5)}/>`;
  const spray = () => `<g class="niebla" opacity="0">${[[90, -170, 34], [140, -190, 26], [130, -140, 30], [190, -170, 22], [180, -210, 18], [230, -150, 20]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#E7F3FF" opacity=".85"/>`).join('')}</g>
    <rect x="-46" y="-110" width="92" height="210" rx="18" fill="#E25A4F" ${st(6)}/><rect x="-46" y="-50" width="92" height="90" fill="${YE}"/><rect x="-46" y="-110" width="92" height="210" rx="18" fill="none" ${st(6)}/>
    ${tx('INSECTI-', 0, -22, 19, NAVY2, 900)}${tx('CIDA', 0, 4, 19, NAVY2, 900)}<path d="M-14,24 L14,24 M-8,18 L-14,30 M8,18 L14,30" stroke="${NAVY2}" stroke-width="3"/>
    <rect x="-26" y="-140" width="52" height="32" rx="6" fill="#C9D3E3" ${st(5)}/><rect x="-4" y="-160" width="40" height="22" rx="5" fill="${OL}"/><circle cx="40" cy="-149" r="5" fill="${OL}"/>`;

  // ---------- la placa de Petri de Fleming, el mundo, la receta y el caldo ----------
  const placa = () => `<ellipse cx="0" cy="14" rx="150" ry="58" fill="#C9D3E3" ${st(6)}/><ellipse cx="0" cy="0" rx="150" ry="58" fill="#FBEFC9" ${st(6)}/>
    <ellipse cx="-34" cy="-6" rx="46" ry="20" fill="#fff" opacity=".9"/><ellipse cx="-34" cy="-6" rx="24" ry="11" fill="#7FB98A" ${st(3)}/>
    ${[[60, -18], [82, 10], [40, 22], [-100, 14], [-96, -18], [100, -22]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="${BAC}" ${st(2.5)}/>`).join('')}
    <ellipse cx="0" cy="0" rx="150" ry="58" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>`;
  const mundo = (r = 120) => `<circle r="${r}" fill="#5DADE2" ${st(7)}/><path d="M-70,-70 C-40,-90 -10,-70 -20,-40 C-30,-20 -60,-10 -50,20 C-40,50 -80,40 -96,10 C-110,-20 -96,-56 -70,-70Z M20,-96 C50,-100 80,-70 70,-40 C64,-20 40,-30 30,-10 C20,12 40,30 30,60 C20,90 -10,96 -6,70 C-2,40 -10,20 0,0 C10,-30 0,-60 20,-96Z M70,30 C90,20 104,40 96,60 C86,74 64,66 70,30Z" fill="#7BC67B" ${st(5)}/>
    <circle r="${r}" fill="none" ${st(7)}/>`;
  const receta = () => `<rect x="-130" y="-170" width="260" height="340" rx="14" fill="#fff" ${st(6)}/><rect x="-130" y="-170" width="260" height="54" rx="14" fill="${NAVY}"/><rect x="-130" y="-130" width="260" height="14" fill="${NAVY}"/>
    ${tx('RECETA MÉDICA', 0, -142, 26, '#fff', 900)}${tx('Rx', -84, -76, 44, NAVY2, 900)}
    ${[-70, -40, -10, 20].map((y, i) => `<path d="M-40,${y} L${[96, 70, 90, 50][i]},${y}" stroke="#9AA6B8" stroke-width="8" stroke-linecap="round"/>`).join('')}
    <path d="M10,110 C30,90 44,120 60,100 C70,90 80,110 100,96" fill="none" stroke="${NAVY2}" stroke-width="5" stroke-linecap="round"/><path d="M0,124 L110,124" stroke="#9AA6B8" stroke-width="4"/>
    <g class="sello" opacity="0" transform="translate(-50 80) rotate(-16)"><circle r="58" fill="none" stroke="${RED}" stroke-width="8"/><circle r="44" fill="none" stroke="${RED}" stroke-width="4"/>${tx('SURTIDA', 0, 2, 22, RED, 900)}</g>`;
  const caldo = () => `<g class="vapor">${[-40, 0, 40].map(x => `<path d="M${x},-60 C${x - 16},-80 ${x + 16},-96 ${x},-118" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".8"/>`).join('')}</g>
    <path d="M-110,-30 L110,-30 C106,40 60,70 0,70 C-60,70 -106,40 -110,-30Z" fill="#E9A23B" ${st(6)}/><ellipse cx="0" cy="-30" rx="110" ry="26" fill="#F2C94C" ${st(6)}/>
    <ellipse cx="-30" cy="-32" rx="34" ry="12" fill="#E8D3A9" ${st(3)}/><circle cx="40" cy="-30" r="10" fill="#F08A3C" ${st(3)}/><circle cx="64" cy="-24" r="8" fill="#7BC67B" ${st(3)}/><circle cx="16" cy="-20" r="7" fill="#F08A3C" ${st(3)}/>
    <path d="M-60,40 C-30,56 30,56 60,40" fill="none" stroke="#fff" stroke-width="6" opacity=".35" stroke-linecap="round"/>`;
  const panuelo = () => `<path d="M-40,-30 C-20,-50 20,-46 40,-30 C52,-10 46,20 30,34 C10,46 -20,44 -36,30 C-50,14 -52,-10 -40,-30Z" fill="#fff" ${st(5)}/><path d="M-20,-20 C-6,-6 6,-30 20,-14 M-24,10 C-8,20 8,4 24,14" fill="none" stroke="#C9D3E3" stroke-width="4" stroke-linecap="round"/>`;
  // gotitas del estornudo
  const gotitas = () => [[0, 0, 10], [30, -24, 8], [40, 14, 9], [70, -6, 7], [64, -40, 6], [92, 20, 6], [100, -24, 5]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#BFE6FF" ${st(3)}/>`).join('');
  // nariz roja del resfriado (encima de la nariz del señor Rodrigo)
  const narizRoja = () => `<ellipse rx="30" ry="22" fill="#E8505B" opacity=".55"/>`;
  // cobija para las piernas del señor Rodrigo
  const cobija = () => `<path d="M-160,-40 C-80,-60 80,-60 160,-40 L170,90 C80,110 -80,110 -170,90Z" fill="#8E6CC9" ${st(6)}/>${[-100, -30, 40, 110].map(x => `<path d="M${x},-48 L${x + 6},100" stroke="#B9A0E6" stroke-width="12"/>`).join('')}<path d="M-160,-40 C-80,-60 80,-60 160,-40" fill="none" ${st(6)}/>`;

  // ---------- íconos (dentro de un círculo r ≈ 78) ----------
  const iconos = {
    rapido: () => `<g transform="scale(.5)">${GenDib.cronometro()}</g>`,
    diarrea: () => `<path d="M-40,-36 C-50,0 -40,40 0,44 C40,40 50,0 40,-36 C20,-50 -20,-50 -40,-36Z" fill="#F7C6A3" ${st(5)}/><path d="M-20,-14 C-4,-24 10,-4 -4,6 C-18,16 0,30 16,20" fill="none" stroke="${RED}" stroke-width="6" stroke-linecap="round"/><path d="M30,-56 L18,-30 L30,-30 L20,-6" fill="none" stroke="${YE}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>`,
    alergia: () => `<path d="M-56,40 L40,-40" stroke="#F2C49B" stroke-width="40" stroke-linecap="round"/><path d="M-56,40 L40,-40" fill="none" ${st(4)} stroke-opacity=".35"/>${[[-30, 12], [-8, -4], [14, -22], [-20, -10], [4, 10], [24, -2]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="${RED}" ${st(2)}/>`).join('')}`,
    panza: () => `<path d="M-40,-36 C-50,0 -40,40 0,44 C40,40 50,0 40,-36 C20,-50 -20,-50 -40,-36Z" fill="#F7C6A3" ${st(5)}/>${[[-16, -10], [14, 4], [-6, 20]].map(([x, y]) => `<g transform="translate(${x} ${y}) scale(.16)">${bacteria(200, 96, '#9BD7A6', '#5FA651')}</g>`).join('')}`,
    reloj: () => `<circle r="50" fill="#fff" ${st(6)}/>${[0, 1, 2, 3].map(i => `<path d="M0,${-40} L0,${-32}" ${st(4)} transform="rotate(${i * 90})"/>`).join('')}<path d="M0,0 L0,-30 M0,0 L22,10" ${st(7)}/><circle r="5" fill="${OL}"/>`,
    terminar: () => `<rect x="-56" y="-38" width="112" height="76" rx="12" fill="#DDE4EE" ${st(5)}/>${[-1, 0, 1].map(i => [-1, 1].map(j => `<ellipse cx="${i * 34}" cy="${j * 17}" rx="12" ry="9" fill="#fff" ${st(3)}/>`).join('')).join('')}`,
    otro: () => `<path d="M-60,20 C-40,10 -20,10 -6,14" fill="none" stroke="#F2C49B" stroke-width="22" stroke-linecap="round"/><path d="M60,-6 C40,-14 20,-14 6,-10" fill="none" stroke="#C98A5E" stroke-width="22" stroke-linecap="round"/><g transform="translate(0 2) rotate(-20) scale(.45)">${capsula()}</g>`,
    cama: () => `<rect x="-60" y="0" width="120" height="30" rx="6" fill="${AZUL}" ${st(5)}/><rect x="-66" y="-30" width="14" height="76" rx="5" fill="#B98049" ${st(4)}/><rect x="52" y="-10" width="14" height="56" rx="5" fill="#B98049" ${st(4)}/><ellipse cx="-34" cy="-6" rx="18" ry="12" fill="#fff" ${st(4)}/><path d="M-24,-34 L-8,-34 L-24,-20 L-8,-20 M0,-50 L12,-50 L0,-40 L12,-40" fill="none" stroke="${NAVY}" stroke-width="4" stroke-linejoin="round"/>`,
    agua: () => `<path d="M-34,-48 L34,-48 L26,54 L-26,54Z" fill="#DDF3FF" ${st(6)}/><path d="M-30,-6 L30,-6 L26,54 L-26,54Z" fill="#7FC8F5"/><path d="M-34,-48 L34,-48 L26,54 L-26,54Z" fill="none" ${st(6)}/>`,
    caldo: () => `<g transform="scale(.48) translate(0 10)">${caldo()}</g>`,
    medico: () => `<g transform="scale(.6) translate(0 20)">${GenDib.estetoscopio()}</g>`,
    fiebre: () => `<rect x="-12" y="-56" width="24" height="84" rx="12" fill="#fff" ${st(5)}/><rect x="-5" y="-30" width="10" height="56" rx="5" fill="${RED}"/><circle cx="0" cy="36" r="18" fill="${RED}" ${st(5)}/>${tx('+4', 40, -20, 30, NAVY2, 900)}${tx('días', 40, 8, 18, NAVY2, 900)}`,
    dias: () => `<g transform="scale(.62) translate(0 6)">${GenDib.calendario().replace('>1</text>', '>+10</text>').replace('años', 'días')}</g>`,
    empeora: () => `<path d="M-56,-10 L-20,26 L10,-30 L56,30" fill="none" stroke="${RED}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M38,30 L58,32 L56,12" fill="none" stroke="${RED}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`
  };
  const icono = (k, c = '#fff') => `<circle r="78" fill="${c}" ${st(6)}/><g transform="scale(.9)">${iconos[k] ? iconos[k]() : PrDib.icono(k).replace(/^<circle[^>]*\/>/, '')}</g>`;

  window.AbDib = { OL, NAVY, NAVY2, RED, YE, OK, AZUL, VIR, BAC, st, tx, virus, bacteria, superbacteria, capsula, caja, raton, spray, placa, mundo, receta, caldo, panuelo, gotitas, narizRoja, cobija, icono };
})();
