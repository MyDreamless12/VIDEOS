// Video «Las zanahorias y la vista: una mentira de guerra»: dibujos propios (estilo plano de Ania, contorno #3A3A3A).
// Usa además DiDib (diabetes/comun/dibujos.js: flecha, etiqueta, íconos), TrDib (truenos: sala, sillón, mano, estallidos),
// GenDib (genericos: fondos, calendario, estetoscopio) y Noche (nocturno: sucursal, luna, estrellas).
(() => {
  const OL = '#3A3A3A', NAVY = '#245AA7', NAVY2 = '#17295A', RED = '#FD4E57', YE = '#FFD43B', OK = '#20B26B';
  const NAR = '#F28C28', NAR2 = '#D9701A', VERDE = '#3FA34D', VERDE2 = '#2E7D3A';
  const FONT = 'font-family="Inter,sans-serif"';
  const st = (w = 6, c = OL) => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const tx = (s, x, y, size, fill, w = 900, anchor = 'middle', extra = '') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${w}" fill="${fill}" text-anchor="${anchor}" dominant-baseline="middle" ${FONT} ${extra}>${s}</text>`;
  const f1 = v => (+v).toFixed(1);

  // ---------- zanahoria (punta hacia abajo; (0,0) = centro); con lentes de aviador si piloto ----------
  function zanahoria(piloto = false) {
    let s = `<g class="hojas">${[[-26, -40], [0, -56], [26, -38]].map(([x, a]) => `<path d="M${x / 3},-118 C${x},-150 ${x * 1.6},-180 ${x * 1.2},-200 C${x * .4},-176 ${x * .2},-150 ${x / 4},-118Z" fill="${VERDE}" ${st(5)} transform="rotate(${a / 4} 0 -118)"/>`).join('')}</g>`;
    s += `<path d="M-62,-110 C-66,-60 -30,60 -4,150 C0,160 6,160 10,150 C34,60 66,-60 62,-110 C40,-128 -40,-128 -62,-110Z" fill="${NAR}" ${st(7)}/>`;
    s += [[-40, -60, 22], [30, -20, 20], [-24, 30, 18], [18, 80, 14]].map(([x, y, w]) => `<path d="M${x},${y} l${w},0" stroke="${NAR2}" stroke-width="7" stroke-linecap="round"/>`).join('');
    s += `<path d="M-36,-96 C-40,-40 -22,20 -10,60" stroke="#FFB15C" stroke-width="10" stroke-linecap="round" fill="none" opacity=".7"/>`;
    if (piloto) s += `<path d="M-60,-104 C-40,-124 40,-124 60,-104" fill="none" stroke="#7A4A22" stroke-width="16" stroke-linecap="round"/>
      <g transform="translate(0 -70)"><rect x="-64" y="-8" width="128" height="16" rx="8" fill="#7A4A22" ${st(4)}/>${[-30, 30].map(x => `<circle cx="${x}" cy="0" r="26" fill="#BDEBFF" ${st(7)}/><circle cx="${x - 8}" cy="-8" r="7" fill="#fff"/>`).join('')}</g>
      <path d="M-40,-24 C-10,-8 20,-8 50,-26 C70,-10 80,20 96,40 C70,34 50,20 40,4" fill="#fff" ${st(5)}/>
      <path d="M-26,-30 C-12,-22 12,-22 26,-30" fill="none" ${st(6)}/>`;
    else s += `<g transform="translate(0 -60)"><circle cx="-20" cy="0" r="9" fill="${OL}"/><circle cx="20" cy="0" r="9" fill="${OL}"/><circle cx="-17" cy="-3" r="3" fill="#fff"/><circle cx="23" cy="-3" r="3" fill="#fff"/><path d="M-14,20 C-6,30 6,30 14,20" fill="none" ${st(6)}/></g>`;
    return s;
  }
  // zanahoria chica, sin cara (para pilas y platos)
  const zanahoriaMini = (r = 0) => `<g transform="rotate(${r})"><path d="M-6,-44 C-14,-60 -20,-70 -14,-76 M0,-44 C0,-64 2,-74 8,-80 M6,-44 C14,-58 22,-66 26,-66" fill="none" stroke="${VERDE}" stroke-width="7" stroke-linecap="round"/><path d="M-18,-44 C-18,-20 -6,30 0,52 C6,30 18,-20 18,-44Z" fill="${NAR}" ${st(5)}/><path d="M-10,-20 l10,0 M-6,6 l8,0" stroke="${NAR2}" stroke-width="5" stroke-linecap="round"/></g>`;

  // ---------- aviones (de lado, mirando a la derecha); .helice gira ----------
  function avion(c1 = '#8CA4C8', c2 = '#5F7699', escala = 1, antena = false) {
    return `<g transform="scale(${escala})"><path d="M-150,-6 L-196,-46 L-170,-48 L-120,-12Z" fill="${c2}" ${st(5)}/>
      <path d="M-170,-6 C-170,-26 -100,-30 60,-26 C110,-24 140,-14 150,0 C140,14 110,22 60,22 C-100,24 -170,16 -170,-6Z" fill="${c1}" ${st(6)}/>
      <path d="M-30,2 L-90,70 L-56,72 L30,8Z" fill="${c2}" ${st(5)}/><path d="M40,-24 C50,-46 80,-48 96,-26Z" fill="#BDEBFF" ${st(5)}/>
      ${antena ? `<path d="M120,-14 L170,-34 M120,12 L172,30" stroke="${YE}" stroke-width="6" stroke-linecap="round"/><circle cx="172" cy="-34" r="7" fill="${YE}" ${st(3)}/><circle cx="174" cy="30" r="7" fill="${YE}" ${st(3)}/>` : ''}
      <g transform="translate(156 0)"><circle r="10" fill="${OL}"/><g class="helice"><ellipse rx="8" ry="54" fill="#C9D3E3" opacity=".75" ${st(3)}/></g></g></g>`;
  }
  // reflector: haz de luz (de abajo hacia arriba); se rota con el grupo
  const haz = (h = 900) => `<path d="M-16,0 L-120,${-h} L120,${-h} L16,0Z" fill="#FFF6C9" opacity=".22"/><path d="M-6,0 L-40,${-h} L40,${-h} L6,0Z" fill="#FFF6C9" opacity=".25"/>`;
  // ciudad de noche (siluetas genéricas), ancho w desde x=0; base en y=0
  function ciudad(w, rnd) {
    let s = '', x = 0;
    while (x < w) { const bw = 60 + rnd() * 110, bh = 90 + rnd() * 260; s += `<rect x="${f1(x)}" y="${f1(-bh)}" width="${f1(bw)}" height="${f1(bh + 4)}" fill="#0B1430"/>`;
      for (let i = 0; i < 6; i++) if (rnd() < .45) s += `<rect x="${f1(x + 10 + rnd() * (bw - 26))}" y="${f1(-bh + 16 + rnd() * (bh - 40))}" width="12" height="16" fill="#FFD97A" opacity=".55"/>`;
      x += bw + 6; }
    return s;
  }
  // estallido de humo (avión enemigo que cae)
  const humo = () => `${[[0, 0, 30], [-26, -18, 24], [22, -22, 22], [-8, -40, 20]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#6B7380" opacity=".85"/>`).join('')}`;

  // ---------- radar: pantalla verde con barrido (.barrido) y puntos (.punto) ----------
  const radar = () => `<circle r="190" fill="#0E2A1C" ${st(9)}/>${[60, 120, 180].map(r => `<circle r="${r}" fill="none" stroke="#2FCB72" stroke-width="3" opacity=".45"/>`).join('')}
    <path d="M-180,0 L180,0 M0,-180 L0,180" stroke="#2FCB72" stroke-width="3" opacity=".45"/>
    <g class="barrido"><path d="M0,0 L0,-182 A182,182 0 0 1 70,-168Z" fill="#2FCB72" opacity=".35"/><path d="M0,0 L0,-182" stroke="#7CFFB0" stroke-width="6" stroke-linecap="round"/></g>
    ${[[70, -90], [-100, -40], [40, 110]].map(([x, y], i) => `<g class="punto" data-i="${i}" transform="translate(${x} ${y})"><circle r="12" fill="#7CFFB0"/><circle r="22" fill="none" stroke="#7CFFB0" stroke-width="3" opacity=".6"/></g>`).join('')}
    <circle r="190" fill="none" stroke="#5C6B80" stroke-width="16"/>`;
  // sello de tinta (rotado), con texto en una o dos líneas
  const sello = (lineas, c = RED, w = 380) => `<g transform="rotate(-10)"><rect x="${-w / 2}" y="${-lineas.length * 34 - 14}" width="${w}" height="${lineas.length * 68 + 28}" rx="16" fill="#fff" fill-opacity=".85" stroke="${c}" stroke-width="10"/>
    ${lineas.map((l, i) => tx(l, 0, (i - (lineas.length - 1) / 2) * 66 + 3, 54, c, 900)).join('')}</g>`;

  // ---------- el piloto «Ojos de gato» (busto genérico, con casco de cuero y goggles) ----------
  const piloto = () => `<path d="M-130,200 C-130,120 -70,90 0,90 C70,90 130,120 130,200Z" fill="#6B4F35" ${st(6)}/><path d="M-60,96 C-30,140 30,140 60,96 L40,200 L-40,200Z" fill="#fff" ${st(5)}/>
    <rect x="-24" y="50" width="48" height="50" fill="#E8B48F" ${st(5)}/><ellipse cx="0" cy="-10" rx="80" ry="92" fill="#E8B48F" ${st(6)}/>
    <path d="M-86,-6 C-92,-80 -50,-120 0,-120 C50,-120 92,-80 86,-6 L70,10 C66,-40 40,-70 0,-70 C-40,-70 -66,-40 -70,10Z" fill="#7A4A22" ${st(6)}/>
    <path d="M-86,-6 L-92,50 L-70,54 L-70,10Z M86,-6 L92,50 L70,54 L70,10Z" fill="#7A4A22" ${st(5)}/>
    <g transform="translate(0 -78)"><rect x="-74" y="-8" width="148" height="16" rx="8" fill="#5A3A1C"/>${[-32, 32].map(x => `<circle cx="${x}" cy="0" r="26" fill="#BDEBFF" ${st(6)}/>`).join('')}</g>
    <circle cx="-28" cy="-6" r="9" fill="${OL}"/><circle cx="28" cy="-6" r="9" fill="${OL}"/><path d="M-30,40 C-10,52 10,52 30,40" fill="none" ${st(6)}/><path d="M-26,22 C-10,16 10,16 26,22" fill="none" stroke="#8A5A3A" stroke-width="10" stroke-linecap="round"/>`;
  // ojos de gato que brillan en la oscuridad
  const ojosGato = () => [-70, 70].map(x => `<g transform="translate(${x} 0)"><ellipse rx="56" ry="38" fill="#FFE27A" ${st(6)}/><ellipse rx="56" ry="38" fill="#FFE27A" opacity=".35" transform="scale(1.4)"/><ellipse rx="12" ry="34" fill="${OL}"/><circle cx="-18" cy="-12" r="8" fill="#fff"/></g>`).join('');

  // ---------- periódico con el titular ----------
  const periodico = (titular1, titular2) => `<rect x="-260" y="-190" width="520" height="380" rx="10" fill="#F4F1E8" ${st(7)}/>
    ${tx('EL DIARIO', 0, -152, 44, NAVY2, 900, 'middle', 'letter-spacing="6"')}<path d="M-230,-122 L230,-122 M-230,-114 L230,-114" stroke="${OL}" stroke-width="3"/>
    ${tx(titular1, 0, -70, 40, OL, 900)}${tx(titular2, 0, -24, 40, OL, 900)}
    <rect x="-230" y="10" width="200" height="150" fill="#C9C3B2" ${st(4)}/><g transform="translate(-130 88) scale(.55)">${zanahoriaMini(15)}</g>
    ${[0, 1, 2, 3, 4, 5].map(i => `<rect x="-10" y="${18 + i * 24}" width="${[240, 220, 240, 200, 236, 180][i]}" height="10" rx="5" fill="#B5AE9C"/>`).join('')}`;

  // ---------- Doctor Zanahoria (personaje propio inspirado en el de la campaña inglesa: sombrero y maletín «Vit A») ----------
  const doctorZanahoria = () => `${zanahoria(false)}<g transform="translate(0 -128)"><rect x="-44" y="-70" width="88" height="70" rx="6" fill="${OL}"/><rect x="-64" y="-8" width="128" height="16" rx="8" fill="${OL}"/><rect x="-44" y="-24" width="88" height="12" fill="${RED}"/></g>
    <path d="M40,-10 C80,0 96,30 100,60" fill="none" stroke="${OL}" stroke-width="10" stroke-linecap="round"/>
    <g transform="translate(110 96)"><rect x="-56" y="-38" width="112" height="80" rx="12" fill="#7A4A22" ${st(6)}/><path d="M-20,-38 C-20,-58 20,-58 20,-38" fill="none" ${st(7)}/>${tx('Vit A', 0, 4, 30, '#fff', 900)}</g>
    <path d="M-40,-10 C-76,10 -86,36 -84,60" fill="none" stroke="${OL}" stroke-width="10" stroke-linecap="round"/>`;
  // tarjeta de receta de cocina
  const recetario = () => `<rect x="-170" y="-130" width="340" height="260" rx="18" fill="#FFF8E7" ${st(7)}/>${tx('Receta', 0, -92, 40, '#B34A1C', 900)}${tx('con zanahoria', 0, -52, 28, '#B34A1C', 800)}
    ${[0, 1, 2, 3].map(i => `<circle cx="-130" cy="${-2 + i * 34}" r="7" fill="${NAR}"/><rect x="-110" y="${-9 + i * 34}" width="${[200, 230, 170, 210][i]}" height="14" rx="7" fill="#E3D9C0"/>`).join('')}`;
  // cartel (sin reproducir carteles reales): «¡Coma zanahorias!»
  const cartel = () => `<rect x="-150" y="-200" width="300" height="400" rx="12" fill="#FFF3C9" ${st(7)}/><rect x="-130" y="-180" width="260" height="70" rx="8" fill="${VERDE2}"/>
    ${tx('¡COMA', 0, -158, 34, '#fff', 900)}${tx('ZANAHORIAS!', 0, -128, 30, '#fff', 900)}<g transform="translate(0 50) scale(1.6)">${zanahoriaMini(-10)}</g>`;

  // ---------- el ojo: grande, con párpado (.parpado se escala para entrecerrar) ----------
  const ojo = () => `<path d="M-200,0 C-120,-120 120,-120 200,0 C120,120 -120,120 -200,0Z" fill="#fff" ${st(9)}/>
    <circle r="78" fill="#4F8FD6" ${st(6)}/><circle r="78" fill="none" stroke="#2F6BB0" stroke-width="10" opacity=".5"/><circle class="pupila" r="34" fill="${OL}"/><circle cx="-28" cy="-30" r="16" fill="#fff"/>
    <path d="M-200,0 C-120,-120 120,-120 200,0 C120,120 -120,120 -200,0Z" fill="none" ${st(9)}/>`;
  // bastones de la retina (para «ver con poca luz»): rayitas que se prenden (.baston)
  const bastones = () => Array.from({ length: 9 }, (_, i) => `<g class="baston" transform="translate(${-160 + i * 40} 0)"><rect x="-9" y="-46" width="18" height="92" rx="9" fill="#C9A6FF" ${st(4)}/><circle cy="-34" r="7" fill="#7B5FC4"/></g>`).join('');

  // ---------- cartilla para revisar la vista ----------
  const cartilla = () => `<rect x="-150" y="-220" width="300" height="440" rx="14" fill="#fff" ${st(7)}/>
    ${[['E', 110, -140], ['F P', 62, -50], ['T O Z', 44, 14], ['L P E D', 32, 64], ['P E C F D', 24, 102], ['E D F C Z P', 18, 132], ['F E L O P Z D', 14, 156]].map(([l, s, y]) => tx(l, 0, y, s, OL, 900, 'middle', 'letter-spacing="3"')).join('')}
    <path d="M-120,186 L120,186" stroke="${RED}" stroke-width="4"/>`;
  // íconos de señales (dentro de un círculo r ≈ 70)
  const iconos = {
    celular: () => `<rect x="-24" y="-46" width="48" height="84" rx="10" fill="#22252E" ${st(4)}/><rect x="-18" y="-38" width="36" height="62" rx="5" fill="#8FD0FF"/><path d="M-62,0 L-36,0 M-52,-10 L-64,0 L-52,10 M36,0 L62,0 M52,-10 L64,0 L52,10" fill="none" stroke="${NAVY}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,
    dolor: () => `<circle r="44" fill="#F2C49B" ${st(5)}/><path d="M-16,-8 L-6,-2 M16,-8 L6,-2" ${st(5)}/><path d="M-12,22 C-4,16 4,16 12,22" fill="none" ${st(5)}/><g transform="translate(40 -40) scale(.5)"><path d="M10,-60 L-34,6 L-4,6 L-16,60 L34,-10 L4,-10Z" fill="${RED}" ${st(6)}/></g>`,
    noche: () => `<path d="M10,-56 A46,46 0 1 0 54,0 A36,36 0 1 1 10,-56Z" fill="#FFE9A3" ${st(5)}/><path d="M-60,30 C-40,6 -10,6 10,30 C-10,54 -40,54 -60,30Z" fill="#fff" ${st(4)}/><circle cx="-25" cy="30" r="10" fill="${OL}"/>`
  };
  const icono = (k, c = '#fff') => `<circle r="78" fill="${c}" ${st(6)}/><g transform="scale(.9)">${iconos[k]()}</g>`;

  // ---------- expediente secreto de 1940, con la foto de la zanahoria piloto ----------
  const expediente = () => `<path d="M-280,-170 L-280,-210 C-280,-222 -272,-230 -260,-230 L-80,-230 C-66,-230 -60,-222 -54,-210 L-44,-190 L260,-190 C272,-190 280,-182 280,-170 L280,200 C280,212 272,220 260,220 L-260,220 C-272,220 -280,212 -280,200Z" fill="#D9B26F" ${st(8)}/>
    ${tx('EXPEDIENTE 1940', -168, -206, 26, '#6B4A1E', 900)}
    <rect x="-250" y="-160" width="500" height="350" rx="10" fill="#F4EBD8" ${st(5)}/>
    <g transform="translate(-120 10) rotate(-4)"><rect x="-100" y="-130" width="200" height="250" fill="#fff" ${st(5)}/><rect x="-86" y="-116" width="172" height="190" fill="#1A2B5C"/><g transform="translate(0 -20) scale(.62)">${zanahoria(true)}</g>${tx('SUJETO: Z.', 0, 100, 22, OL, 900)}</g>
    <path d="M-140,-150 C-140,-172 -110,-172 -110,-150 L-110,-100" fill="none" stroke="#9AA6B8" stroke-width="8" stroke-linecap="round"/>
    ${[0, 1, 2, 3, 4, 5].map(i => `<rect x="20" y="${-110 + i * 44}" width="${[200, 180, 210, 160, 200, 140][i]}" height="16" rx="8" fill="#B5AE9C"/>`).join('')}`;

  window.ZaDib = { OL, NAVY, NAVY2, RED, YE, OK, NAR, VERDE, st, tx, zanahoria, zanahoriaMini, avion, haz, ciudad, humo, radar, sello, expediente, piloto, ojosGato, periodico, doctorZanahoria, recetario, cartel, ojo, bastones, cartilla, icono };
})();
