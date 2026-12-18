// Video «Ese sellito existe por 7 muertes»: dibujos propios (estilo plano de Ania, contorno #3A3A3A). Sin marcas comerciales.
// Usa además AbDib (cápsula), BqDib (tianguis), DiDib (etiquetas, personas), TrDib (sala, sillón, estallidos), GenDib (fondos) y Noche (sucursal).
(() => {
  const OL = '#3A3A3A', NAVY = '#245AA7', NAVY2 = '#17295A', RED = '#FD4E57', YE = '#FFD43B', OK = '#20B26B', AZUL = '#4F8FD6';
  const FONT = 'font-family="Inter,sans-serif"';
  const st = (w = 6, c = OL) => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const tx = (s, x, y, size, fill, w = 900, anchor = 'middle', extra = '') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${w}" fill="${fill}" text-anchor="${anchor}" dominant-baseline="middle" ${FONT} ${extra}>${s}</text>`;

  // ---------- el frasco de cápsulas: .banda (sello del cuello) y .foil (sello bajo la tapa); .tapa se puede quitar ----------
  const frasco = (etq = 'CÁPSULAS') => `<rect x="-80" y="-100" width="160" height="220" rx="26" fill="#F4F6FA" ${st(7)}/><rect x="-80" y="-30" width="160" height="96" fill="#fff"/><rect x="-80" y="-30" width="160" height="96" fill="none" ${st(4)}/>
    <rect x="-80" y="-30" width="160" height="22" fill="${NAVY}"/>${tx(etq, 0, 18, 26, NAVY2)}${tx('para el dolor', 0, 46, 18, '#6B7A90', 800)}
    <rect x="-80" y="-100" width="160" height="220" rx="26" fill="none" ${st(7)}/>
    <g class="foil"><ellipse cx="0" cy="-110" rx="62" ry="12" fill="#D7DDE6" ${st(4)}/></g>
    <g class="banda"><rect x="-70" y="-128" width="140" height="22" rx="4" fill="#9ED3F0" opacity=".85" ${st(3)}/><path d="M-60,-117 L60,-117" stroke="#fff" stroke-width="3" stroke-dasharray="8 6"/></g>
    <g class="tapa"><rect x="-66" y="-160" width="132" height="44" rx="10" fill="${RED}" ${st(6)}/>${[-44, -22, 0, 22, 44].map(x => `<path d="M${x},-154 L${x},-122" stroke="#C93A42" stroke-width="5"/>`).join('')}</g>`;
  // la caja, con su cinta de seguridad (.cinta) que se puede romper (.rota)
  const caja = () => `<rect x="-110" y="-150" width="220" height="300" rx="10" fill="#fff" ${st(7)}/><rect x="-110" y="-150" width="220" height="60" fill="${NAVY}"/><rect x="-110" y="-150" width="220" height="300" rx="10" fill="none" ${st(7)}/>
    ${tx('CÁPSULAS', 0, -120, 30, '#fff')}${tx('Reg. San. SSA', 0, 118, 18, '#6B7A90', 800)}<g transform="translate(-40 10) rotate(-20) scale(.6)">${AbDib.capsula()}</g><g transform="translate(30 40) rotate(14) scale(.5)">${AbDib.capsula()}</g>
    <g class="cinta"><rect x="-30" y="-170" width="60" height="60" fill="#9ED3F0" opacity=".8" ${st(3)}/>${tx('SELLO', 0, -140, 14, NAVY2)}</g>`;
  // ---------- 1982: el periódico, el pin del mapa, el anaquel y la mano en sombra ----------
  const periodico = (l1 = '¡ALERTA!', l2 = 'Cápsulas envenenadas') => `<rect x="-200" y="-140" width="400" height="280" rx="6" fill="#F7F1E1" ${st(6)}/>${tx('EL DIARIO · 1982', 0, -110, 24, '#6B5A3A')}<path d="M-180,-90 L180,-90" ${st(3)}/>
    ${tx(l1, 0, -52, 54, RED)}${tx(l2, 0, 0, 32, OL)}<rect x="-180" y="30" width="150" height="90" fill="#D9CFB8" ${st(3)}/>${[40, 60, 80, 100].map(y => `<path d="M0,${y} L180,${y}" stroke="#B8AD92" stroke-width="6"/>`).join('')}`;
  const pin = (texto = 'Chicago', c = NAVY2) => `<path d="M0,40 C-40,-10 -50,-30 -50,-50 C-50,-80 -26,-100 0,-100 C26,-100 50,-80 50,-50 C50,-30 40,-10 0,40Z" fill="${RED}" ${st(6)}/><circle cy="-52" r="18" fill="#fff"/>${tx(texto, 0, 76, 34, c)}`;
  const anaquel = () => `<rect x="-300" y="-200" width="600" height="400" rx="10" fill="#C9965E" ${st(6)}/>${[-100, 60].map(y => `<rect x="-290" y="${y}" width="580" height="16" fill="#9C6A36"/>`).join('')}
    ${[-210, -110, -10, 90, 190].map((x, i) => `<g transform="translate(${x + 30} -165) scale(.42)">${frasco()}</g><g transform="translate(${x + 30} -5) scale(.42)">${frasco()}</g>`).join('')}`;
  const mano = () => `<path d="M-40,60 L-30,-20 C-30,-40 -20,-50 -10,-50 L30,-50 C44,-50 50,-40 50,-26 L50,10 C70,0 84,10 80,26 L60,60Z" fill="#2B2F3A" opacity=".88"/><path d="M-40,60 L-60,200 L60,200 L60,60Z" fill="#2B2F3A" opacity=".88"/>`;
  const veneno = () => `<path d="M-30,-60 L30,-60 L30,-30 C60,-10 60,60 30,80 L-30,80 C-60,60 -60,-10 -30,-30Z" fill="#5BB85F" ${st(6)}/><rect x="-24" y="-90" width="48" height="32" rx="6" fill="#6B7A90" ${st(5)}/>
    <circle cx="0" cy="18" r="22" fill="#fff" ${st(4)}/><circle cx="-8" cy="14" r="5" fill="${OL}"/><circle cx="8" cy="14" r="5" fill="${OL}"/><path d="M-10,34 L10,34" ${st(4)}/><path d="M-30,46 L30,66 M30,46 L-30,66" ${st(5)}/>`;
  const persona = (c = '#9AA6B8') => DiDib.persona(c, '#C9D3E3');
  // ---------- el expediente sin resolver, el mazo de la ley ----------
  const expediente = () => `<path d="M-180,-130 L-60,-130 L-40,-104 L180,-104 L180,140 L-180,140Z" fill="#E8C57A" ${st(6)}/><rect x="-160" y="-80" width="320" height="200" fill="#F7E3B0" ${st(4)}/>${tx('CASO 1982', 0, -40, 40, '#6B5A3A')}
    <g class="sello" opacity="0" transform="rotate(-12)"><rect x="-150" y="0" width="300" height="80" rx="10" fill="none" stroke="${RED}" stroke-width="10"/>${tx('SIN RESOLVER', 0, 42, 40, RED)}</g>`;
  const mazo = () => `<rect x="-120" y="60" width="240" height="36" rx="10" fill="#9C6A36" ${st(5)}/><g transform="rotate(-30)"><rect x="-20" y="-80" width="40" height="160" rx="10" fill="#B98049" ${st(5)}/><rect x="-80" y="-130" width="160" height="70" rx="16" fill="#9C6A36" ${st(6)}/></g>`;
  // ---------- la revisión: sello completo, caducidad, registro sanitario ----------
  const caducidad = () => `<rect x="-120" y="-70" width="240" height="140" rx="12" fill="#fff" ${st(6)}/>${tx('CAD:', -78, -20, 28, NAVY2)}${tx('05/2028', 42, -20, 32, OK)}${tx('LOTE: 2412A', 0, 30, 26, '#6B7A90', 800)}`;
  const registro = () => `<rect x="-140" y="-60" width="280" height="120" rx="12" fill="#fff" ${st(6)}/>${tx('Reg. Núm.', 0, -20, 30, NAVY2)}${tx('000M0000 SSA', 0, 22, 30, '#6B7A90', 800)}`;

  window.SeDib = { OL, NAVY, NAVY2, RED, YE, OK, AZUL, st, tx, frasco, caja, periodico, pin, anaquel, mano, veneno, persona, expediente, mazo, caducidad, registro };
})();
