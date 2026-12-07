// Video «¿Un susto te puede dar diabetes?»: dibujos propios de este video (estilo plano de Ania, contorno #3A3A3A).
// Usa además GenDib (genericos/comun/dibujos.js: fondos, calendario, lupa, estetoscopio, pacientes), TrDib
// (truenos/comun/dibujos.js: sala, sillón, globos, estallidos, tarjetas) y Noche (nocturno/comun/noche.js: sucursal).
(() => {
  const OL = '#3A3A3A', NAVY = '#245AA7', NAVY2 = '#17295A', RED = '#FD4E57', YE = '#FFD43B', OK = '#20B26B';
  const PIEL = '#E8B48F', CAFE = '#B98049', CAFE2 = '#8A5A2E', ORO = '#F6C54E', ORO3 = '#A9741C';
  const FONT = 'font-family="Inter,sans-serif"';
  const st = (w = 6, c = OL) => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const tx = (s, x, y, size, fill, w = 900, anchor = 'middle', extra = '') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${w}" fill="${fill}" text-anchor="${anchor}" dominant-baseline="middle" ${FONT} ${extra}>${s}</text>`;
  const f1 = v => (+v).toFixed(1);

  // ---------- la historia del compadre: el perro del vecino ----------
  // perro de perfil que ladra (mira a la izquierda); .cola se mueve
  const perro = () => `<g class="cola"><path d="M88,-6 C120,-30 128,-60 116,-78" fill="none" stroke="${OL}" stroke-width="22" stroke-linecap="round"/><path d="M88,-6 C120,-30 128,-60 116,-78" fill="none" stroke="${CAFE}" stroke-width="12" stroke-linecap="round"/></g>
    ${[[-60, 1], [-30, 0], [40, 1], [70, 0]].map(([x, o]) => `<rect x="${x - 12}" y="10" width="24" height="70" rx="12" fill="${o ? CAFE : CAFE2}" ${st(5)}/>`).join('')}
    <ellipse cx="6" cy="0" rx="100" ry="52" fill="${CAFE}" ${st(6)}/><ellipse cx="20" cy="16" rx="44" ry="22" fill="#E7C08F" opacity=".8"/>
    <g transform="translate(-92 -48)"><ellipse cx="0" cy="0" rx="58" ry="50" fill="${CAFE}" ${st(6)}/>
      <path d="M-36,4 L-96,-2 C-104,10 -100,34 -86,40 L-34,34Z" fill="${CAFE}" ${st(6)}/>
      <path d="M-92,22 L-40,26 L-50,52 C-70,56 -88,48 -92,22Z" fill="#7A1F2B" ${st(5)}/><path d="M-80,24 L-72,34 L-64,24 M-58,26 L-52,36 L-46,27" fill="#fff" ${st(3)}/>
      <ellipse cx="-96" cy="-4" rx="12" ry="9" fill="${OL}"/><circle cx="-18" cy="-14" r="10" fill="#fff" ${st(4)}/><circle cx="-20" cy="-13" r="5" fill="${OL}"/>
      <path d="M-34,-30 L-8,-24" ${st(6)}/><path d="M14,-42 C44,-58 62,-30 50,6 C40,0 24,-20 14,-42Z" fill="${CAFE2}" ${st(5)}/></g>`;
  // el compadre Chuy, espantado (busto), con sombrero que sale volando (.sombrero) y pelos parados
  const compadre = () => `<path d="M-120,190 C-120,110 -70,80 0,80 C70,80 120,110 120,190Z" fill="#4E9A62" ${st(6)}/><path d="M-30,80 L0,130 L30,80" fill="#fff" ${st(5)}/>
    <rect x="-26" y="40" width="52" height="50" fill="${PIEL}" ${st(5)}/>
    <ellipse cx="0" cy="-10" rx="86" ry="96" fill="${PIEL}" ${st(6)}/>
    <g class="pelos">${[-50, -22, 8, 36, 60].map((x, i) => `<path d="M${x},-96 L${x + (i - 2) * 6},-150" stroke="${OL}" stroke-width="9" stroke-linecap="round"/>`).join('')}</g>
    <ellipse cx="-30" cy="-26" rx="24" ry="28" fill="#fff" ${st(5)}/><ellipse cx="30" cy="-26" rx="24" ry="28" fill="#fff" ${st(5)}/><circle cx="-30" cy="-24" r="7" fill="${OL}"/><circle cx="30" cy="-24" r="7" fill="${OL}"/>
    <path d="M-56,-66 L-14,-58 M56,-66 L14,-58" ${st(7)}/>
    <path d="M-44,20 C-30,8 -10,10 0,16 C10,10 30,8 44,20 C30,26 10,24 0,22 C-10,24 -30,26 -44,20Z" fill="#5A4636" ${st(4)}/>
    <ellipse cx="0" cy="52" rx="20" ry="26" fill="#7A1F2B" ${st(5)}/>
    <path d="M96,-40 C106,-24 108,-10 98,-4 C88,-10 88,-26 96,-40Z" fill="#9FD8F0" ${st(3)}/><path d="M-100,-30 C-110,-14 -110,0 -100,6 C-90,0 -92,-16 -100,-30Z" fill="#9FD8F0" ${st(3)}/>
    <g class="sombrero"><ellipse cx="0" cy="-92" rx="130" ry="26" fill="#E9C46A" ${st(6)}/><path d="M-60,-96 C-60,-160 60,-160 60,-96Z" fill="#E9C46A" ${st(6)}/><path d="M-58,-108 L58,-108" stroke="${RED}" stroke-width="12"/></g>`;
  // nube de pensamiento (para contar la historia del compadre); w × h
  function nubeHistoria(w, h) {
    const n = 9, r = h * .34; let s = '';
    for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; s += `<circle cx="${f1(Math.cos(a) * (w / 2 - r * .7))}" cy="${f1(Math.sin(a) * (h / 2 - r * .7))}" r="${f1(r)}"/>`; }
    const cuerpo = `${s}<ellipse rx="${f1(w / 2 - r * .5)}" ry="${f1(h / 2 - r * .5)}"/>`;
    return `<g fill="${OL}" stroke="${OL}" stroke-width="12">${cuerpo}</g><g fill="#fff">${cuerpo}</g>`;
  }

  // ---------- «¿un susto da diabetes?»: la caja que se destapa ----------
  const caja = () => `<path d="M-150,-40 L150,-40 L130,150 L-130,150Z" fill="#7B5FC4" ${st(7)}/><path d="M-150,-40 L150,-40 L144,10 L-144,10Z" fill="#5B3FA0"/>
    ${tx('?', -80, 80, 70, '#B8A2FF', 900)}${tx('?', 80, 80, 70, '#B8A2FF', 900)}
    <g class="dentro">${tx('DIABETES', 0, -110, 52, RED, 900, 'middle', `stroke="#fff" stroke-width="10" paint-order="stroke"`)}${tx('ya estaba ahí', 0, -60, 30, NAVY2, 800, 'middle', `stroke="#fff" stroke-width="8" paint-order="stroke"`)}</g>
    <g class="tapa"><rect x="-170" y="-72" width="340" height="44" rx="10" fill="#9C82E0" ${st(7)}/><rect x="-30" y="-92" width="60" height="24" rx="8" fill="${YE}" ${st(5)}/></g>`;
  const susto = () => `<circle r="70" fill="#FFE27A" ${st(6)}/><ellipse cx="-24" cy="-14" rx="15" ry="19" fill="#fff" ${st(4)}/><ellipse cx="24" cy="-14" rx="15" ry="19" fill="#fff" ${st(4)}/><circle cx="-24" cy="-12" r="5" fill="${OL}"/><circle cx="24" cy="-12" r="5" fill="${OL}"/>
    <ellipse cx="0" cy="34" rx="14" ry="18" fill="#7A1F2B" ${st(4)}/><path d="M-54,-60 L-44,-82 M0,-72 L0,-96 M54,-60 L44,-82" ${st(6)}/>`;
  const flecha = (w = 160) => `<path d="M${-w / 2},0 L${w / 2 - 30},0" stroke="${OL}" stroke-width="26" stroke-linecap="round"/><path d="M${-w / 2},0 L${w / 2 - 30},0" stroke="#fff" stroke-width="14" stroke-linecap="round"/><path d="M${w / 2 - 44},-34 L${w / 2 + 6},0 L${w / 2 - 44},34Z" fill="#fff" ${st(6)}/>`;

  // ---------- azúcar, sangre, páncreas, insulina y célula ----------
  const cubo = (s = 40) => `<rect x="${-s / 2}" y="${-s / 2}" width="${s}" height="${s}" rx="${s * .18}" fill="#fff" ${st(Math.max(3, s * .1))}/><rect x="${-s / 2 + s * .14}" y="${-s / 2 + s * .14}" width="${s * .3}" height="${s * .3}" rx="${s * .08}" fill="#E3EAF3"/><circle cx="${s * .18}" cy="${s * .16}" r="${s * .06}" fill="#C9D3E3"/>`;
  // vaso sanguíneo horizontal (largo w) con plasma; los glóbulos y cubos se ponen encima
  const vaso = (w = 900, h = 220) => `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="#7E1426" ${st(8)}/><rect x="${-w / 2 + 14}" y="${-h / 2 + 14}" width="${w - 28}" height="${h - 28}" rx="${h / 2 - 14}" fill="#B3243A"/>
    <path d="M${-w / 2 + 60},${-h / 2 + 34} L${w / 2 - 60},${-h / 2 + 34}" stroke="#E0566B" stroke-width="10" stroke-linecap="round" opacity=".6"/>`;
  const pancreas = () => `<path d="M-170,30 C-190,-30 -130,-70 -70,-54 C-10,-40 40,-70 100,-66 C150,-62 180,-30 168,0 C156,30 110,30 70,24 C20,18 -20,40 -60,62 C-110,88 -156,76 -170,30Z" fill="#F2A38A" ${st(7)}/>
    ${[[-120, 10], [-60, 0], [0, -20], [60, -30], [120, -24]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="#E07B63" opacity=".7"/>`).join('')}`;
  const llave = () => `<circle cx="-70" cy="0" r="44" fill="${ORO}" ${st(7)}/><circle cx="-70" cy="0" r="16" fill="#fff" ${st(5)}/>
    <rect x="-30" y="-14" width="150" height="28" rx="10" fill="${ORO}" ${st(6)}/><path d="M80,14 L80,44 L100,44 L100,14 M110,14 L110,34 L120,34 L120,14" fill="${ORO}" ${st(5)}/>`;
  // célula: membrana, núcleo y puerta con cerradura (.puerta se abre con scaleX)
  const celula = () => `<circle r="210" fill="#BDEFD7" ${st(8)}/><circle r="190" fill="none" stroke="#8FD9B6" stroke-width="10"/>
    <circle cx="-70" cy="-60" r="56" fill="#7FC9A6" ${st(5)}/><circle cx="-84" cy="-74" r="14" fill="#A8E3C7"/>
    <g transform="translate(150 60)"><rect x="-44" y="-74" width="88" height="148" rx="14" fill="#3E7D5C" ${st(6)}/>
      <g class="puerta"><rect x="-40" y="-70" width="80" height="140" rx="12" fill="#5FB487" ${st(5)}/><circle cx="18" cy="6" r="10" fill="${OL}"/><path d="M18,6 L18,28" stroke="${OL}" stroke-width="8" stroke-linecap="round"/></g></g>`;
  const rayitos = () => `<path d="M10,-60 L-34,6 L-4,6 L-16,60 L34,-10 L4,-10Z" fill="${YE}" ${st(5)}/>`;
  const plato = () => `<ellipse cx="0" cy="20" rx="150" ry="44" fill="#fff" ${st(6)}/><ellipse cx="0" cy="14" rx="104" ry="26" fill="#EEF3FA"/>
    <path d="M-80,8 C-80,-50 80,-50 80,8Z" fill="#F2C14E" ${st(6)}/><path d="M-60,-6 C-40,-20 -20,-8 0,-22 C20,-8 40,-20 60,-6" fill="none" stroke="#3FA34D" stroke-width="10" stroke-linecap="round"/>
    <path d="M-50,-16 L-40,-30 M10,-30 L18,-40 M40,-18 L52,-30" stroke="${RED}" stroke-width="8" stroke-linecap="round"/>`;

  // ---------- medidor de azúcar en la sangre (barra vertical); .nivel se escala en y desde abajo ----------
  let nMed = 0;
  function medidor(h = 360) {
    const w = 90, id = 'diMedClip' + (++nMed);
    return `<rect x="${-w / 2 - 14}" y="${-h / 2 - 14}" width="${w + 28}" height="${h + 28}" rx="${w / 2 + 14}" fill="#fff" ${st(7)}/>
      <clipPath id="${id}"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${w / 2}"/></clipPath>
      <g clip-path="url(#${id})"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" fill="#EEF3FA"/>
        <g class="nivel" transform="translate(0 ${h / 2})"><rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" fill="${RED}"/><rect x="${-w / 2 + 14}" y="${-h}" width="14" height="${h}" fill="#fff" opacity=".35"/></g></g>
      ${[.25, .5, .75].map(k => `<path d="M${w / 2 - 4},${f1(h / 2 - k * h)} L${w / 2 + 22},${f1(h / 2 - k * h)}" ${st(5)}/>`).join('')}
      <g transform="translate(0 ${h / 2 + 60})">${cubo(54)}</g>`;
  }

  // ---------- análisis ----------
  const tubo = () => `<path d="M-34,-150 L-34,110 C-34,150 34,150 34,110 L34,-150Z" fill="#fff" fill-opacity=".5" ${st(6)}/><path d="M-28,-20 L-28,110 C-28,142 28,142 28,110 L28,-20Z" fill="#B3122E"/>
    <path d="M-20,-140 L-20,100" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".5"/><rect x="-44" y="-178" width="88" height="40" rx="10" fill="#7B5FC4" ${st(6)}/>
    <rect x="-34" y="-100" width="68" height="60" rx="6" fill="#fff" ${st(4)}/><path d="M-24,-84 L24,-84 M-24,-70 L14,-70 M-24,-56 L20,-56" stroke="#9AA6B8" stroke-width="5" stroke-linecap="round"/>`;
  // hoja de resultados: glucosa alta (barra .barra y sello .alto)
  const resultado = () => `<rect x="-170" y="-210" width="340" height="420" rx="20" fill="#fff" ${st(7)}/><rect x="-170" y="-210" width="340" height="80" rx="20" fill="${NAVY}" ${st(7)}/><rect x="-163" y="-150" width="326" height="20" fill="${NAVY}"/>
    ${tx('Resultados', 0, -170, 40, '#fff', 900)}${tx('Glucosa', -140, -90, 34, NAVY2, 900, 'start')}
    <rect x="-140" y="-56" width="280" height="36" rx="18" fill="#EEF3FA" ${st(4)}/><g class="barra"><rect x="-140" y="-56" width="280" height="36" rx="18" fill="${RED}" ${st(4)}/></g>
    ${[0, 1, 2, 3].map(i => `<rect x="-140" y="${20 + i * 40}" width="${[230, 180, 250, 150][i]}" height="16" rx="8" fill="#C9D3E3"/>`).join('')}
    <g class="alto" transform="translate(80 120) rotate(-12)"><rect x="-90" y="-40" width="180" height="80" rx="14" fill="#fff" fill-opacity=".85" stroke="${RED}" stroke-width="9"/>${tx('ALTA', 0, 3, 44, RED, 900)}</g>`;

  // ---------- personas (íconos) ----------
  const persona = (c = '#9AA6B8', piel = '#C9D3E3') => `<path d="M-48,80 C-48,26 48,26 48,80Z" fill="${c}" ${st(6)}/><circle cx="0" cy="-6" r="34" fill="${piel}" ${st(6)}/>`;

  // ---------- señales de alarma (íconos dentro de un círculo de r ≈ 70) ----------
  const iconos = {
    sed: () => `<path d="M-40,-60 L40,-60 L30,64 L-30,64Z" fill="#DDF3FF" ${st(6)}/><path d="M-34,-8 L34,-8 L30,64 L-30,64Z" fill="#7FC8F5"/><path d="M-40,-60 L40,-60 L30,64 L-30,64Z" fill="none" ${st(6)}/><path d="M-22,-44 L-18,40" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".7"/>`,
    orina: () => `<rect x="-52" y="-62" width="104" height="124" rx="16" fill="#fff" ${st(6)}/>${tx('WC', 0, -20, 44, NAVY, 900)}<path d="M0,10 C18,32 22,44 0,58 C-22,44 -18,32 0,10Z" fill="#FFD43B" ${st(4)}/>`,
    hambre: () => `<ellipse cx="0" cy="34" rx="64" ry="18" fill="#fff" ${st(5)}/><path d="M-46,-60 L-46,-10 M-58,-60 L-58,-24 C-58,-12 -34,-12 -34,-24 L-34,-60 M-46,-10 L-46,40" ${st(7)} fill="none"/><path d="M40,-60 C66,-40 66,0 46,4 L46,40" ${st(7)} fill="none"/>`,
    peso: () => `<rect x="-64" y="-50" width="128" height="104" rx="22" fill="#E3EAF3" ${st(6)}/><rect x="-36" y="-36" width="72" height="34" rx="8" fill="#fff" ${st(4)}/><path d="M-10,-28 L0,-12 L10,-28" fill="none" stroke="${RED}" stroke-width="5" stroke-linecap="round"/><path d="M0,10 L0,46 M-16,32 L0,48 L16,32" fill="none" stroke="${NAVY}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`,
    vista: () => `<path d="M-70,0 C-40,-46 40,-46 70,0 C40,46 -40,46 -70,0Z" fill="#fff" ${st(6)}/><circle r="26" fill="#6B8FC9" ${st(5)}/><circle r="11" fill="${OL}"/><path d="M-70,0 C-40,-46 40,-46 70,0 C40,46 -40,46 -70,0Z" fill="#fff" opacity=".45" transform="translate(10 6)"/>`,
    herida: () => `<g transform="rotate(-35)"><rect x="-70" y="-24" width="140" height="48" rx="24" fill="#F2C49B" ${st(6)}/><rect x="-24" y="-24" width="48" height="48" fill="#E8A77A" ${st(4)}/>${[-10, 10].map(x => [-10, 10].map(y => `<circle cx="${x}" cy="${y}" r="3.5" fill="#B8774B"/>`).join('')).join('')}</g>`
  };
  const icono = (k, c = '#fff') => `<circle r="78" fill="${c}" ${st(6)}/><g transform="scale(.82)">${iconos[k]()}</g>`;

  // ---------- quién se debe revisar ----------
  const familia = () => `<g transform="translate(-60 6) scale(.8)">${persona('#7B5FC4', '#E8B48F')}</g><g transform="translate(60 6) scale(.8)">${persona('#4E9A62', '#C98A5E')}</g><g transform="translate(0 40) scale(.62)">${persona('#FD4E57', '#F0C3A0')}</g>`;
  const sillon = () => `<rect x="-90" y="-30" width="180" height="90" rx="24" fill="#5C8FD6" ${st(6)}/><rect x="-110" y="-10" width="40" height="80" rx="16" fill="#4A7BC0" ${st(6)}/><rect x="70" y="-10" width="40" height="80" rx="16" fill="#4A7BC0" ${st(6)}/><path d="M-80,70 L-80,86 M80,70 L80,86" ${st(8)}/>`;
  const manzana = () => `<path d="M0,-40 C30,-64 74,-44 70,6 C66,52 30,74 0,60 C-30,74 -66,52 -70,6 C-74,-44 -30,-64 0,-40Z" fill="#E8394B" ${st(6)}/><path d="M0,-40 C2,-58 8,-70 18,-78" ${st(6)} fill="none"/><path d="M8,-58 C24,-80 52,-76 54,-62 C36,-52 18,-52 8,-58Z" fill="#3FA34D" ${st(4)}/><path d="M-40,-14 C-44,4 -38,20 -28,30" stroke="#fff" stroke-width="8" stroke-linecap="round" fill="none" opacity=".5"/>`;
  const tenis = () => `<path d="M-80,30 L-80,-20 C-60,-24 -40,-34 -30,-50 L10,-50 C12,-20 40,-4 80,4 C96,8 100,30 90,40 L-74,40 C-80,40 -80,34 -80,30Z" fill="#fff" ${st(6)}/><path d="M-80,30 L94,30" stroke="${NAVY}" stroke-width="12"/><path d="M-24,-36 L-6,-30 M-20,-22 L0,-16 M-16,-8 L6,-2" stroke="${RED}" stroke-width="6" stroke-linecap="round"/><path d="M-130,-30 L-100,-30 M-140,-4 L-104,-4 M-126,22 L-100,22" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".8"/>`;

  // ---------- estrés de mucho tiempo: nube de tormenta ----------
  const tormenta = () => `<g fill="${OL}" stroke="${OL}" stroke-width="12"><circle cx="-70" cy="0" r="54"/><circle cx="0" cy="-30" r="70"/><circle cx="76" cy="-2" r="54"/><rect x="-120" y="0" width="250" height="56" rx="28"/></g>
    <g fill="#7C8AA5"><circle cx="-70" cy="0" r="54"/><circle cx="0" cy="-30" r="70"/><circle cx="76" cy="-2" r="54"/><rect x="-120" y="0" width="250" height="56" rx="28"/></g>
    <g transform="translate(-20 110) scale(.9)">${rayitos()}</g><g transform="translate(60 100) scale(.6)">${rayitos()}</g>`;

  // ---------- pan dulce (concha) para el señor Rodrigo ----------
  const concha = () => `<ellipse cx="0" cy="16" rx="92" ry="44" fill="#E3A35C" ${st(6)}/><path d="M-84,4 C-84,-56 84,-56 84,4 C60,16 -60,16 -84,4Z" fill="#F7E3C4" ${st(6)}/>
    <path d="M-60,-10 C-40,-30 -20,-36 0,-38 M-40,6 C-10,-24 30,-26 56,-8 M0,8 C20,-6 50,-6 70,2 M-70,0 C-60,-14 -46,-20 -30,-22" fill="none" stroke="#D9B38A" stroke-width="5" stroke-linecap="round"/>`;
  // campana tachada («sin avisar»)
  const sinAviso = () => `<path d="M-50,40 L50,40 C40,26 36,10 36,-14 C36,-40 20,-58 0,-58 C-20,-58 -36,-40 -36,-14 C-36,10 -40,26 -50,40Z" fill="${YE}" ${st(6)}/><circle cx="0" cy="54" r="12" fill="${YE}" ${st(5)}/>
    <path d="M-64,-64 L64,64" stroke="#fff" stroke-width="22" stroke-linecap="round"/><path d="M-64,-64 L64,64" stroke="${RED}" stroke-width="12" stroke-linecap="round"/>`;
  // banderita de México simplificada (tres franjas y un círculo al centro; sin escudo)
  const mexico = () => `<rect x="-90" y="-60" width="180" height="120" rx="10" fill="#fff" ${st(6)}/><rect x="-90" y="-60" width="60" height="120" fill="#1F8A4C"/><rect x="30" y="-60" width="60" height="120" fill="#CE2633"/><circle r="16" fill="#B07A3A" opacity=".8"/><rect x="-90" y="-60" width="180" height="120" rx="10" fill="none" ${st(6)}/>`;

  // etiqueta blanca de una o dos líneas (para los íconos)
  function etiqueta(lineas, size = 30, fill = NAVY2, bg = '#fff') {
    const w = Math.max(...lineas.map(l => l.length)) * size * .58 + 44, h = lineas.length * size * 1.2 + 26;
    return `<rect x="${f1(-w / 2)}" y="${f1(-h / 2)}" width="${f1(w)}" height="${f1(h)}" rx="${f1(Math.min(h / 2, 26))}" fill="${bg}" ${st(5)}/>` + lineas.map((l, i) => tx(l, 0, f1((i - (lineas.length - 1) / 2) * size * 1.2 + 2), size, fill, 900)).join('');
  }
  // fila del semáforo de glucosa: luz de color, valor y qué significa
  const fila = (valor, sig, c) => `<rect x="-300" y="-72" width="600" height="144" rx="32" fill="#fff" ${st(7)}/><circle cx="-210" cy="0" r="50" fill="${c}" ${st(6)}/><circle cx="-226" cy="-16" r="14" fill="#fff" opacity=".45"/>
    ${tx(valor, -132, -20, 52, NAVY2, 900, 'start')}${tx(sig, -132, 34, 34, c === YE ? '#A9741C' : c, 900, 'start')}`;

  // ---------- toma de presión: brazalete, manómetro (.aguja) y perilla ----------
  const presion = () => `<path d="M-40,60 C-40,120 -10,170 30,190" fill="none" stroke="#4A5568" stroke-width="12" stroke-linecap="round"/>
    <path d="M60,40 C120,60 150,120 140,180" fill="none" stroke="#4A5568" stroke-width="12" stroke-linecap="round"/>
    <g transform="translate(150 210)"><ellipse rx="40" ry="54" fill="#2E3A4E" ${st(6)}/><ellipse cx="-12" cy="-16" rx="10" ry="16" fill="#5C6B80"/></g>
    <g transform="translate(-60 220) rotate(-8)"><rect x="-150" y="-50" width="300" height="100" rx="30" fill="#245AA7" ${st(6)}/><rect x="-150" y="-50" width="300" height="100" rx="30" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="10 10" opacity=".5"/><rect x="-40" y="-50" width="80" height="100" fill="#1B4683"/></g>
    <circle r="120" fill="#fff" ${st(8)}/><circle r="104" fill="none" stroke="#E3EAF3" stroke-width="14"/>
    ${Array.from({ length: 13 }, (_, i) => { const a = (-210 + i * 20) * Math.PI / 180; return `<path d="M${f1(Math.cos(a) * 84)},${f1(Math.sin(a) * 84)} L${f1(Math.cos(a) * 98)},${f1(Math.sin(a) * 98)}" stroke="${OL}" stroke-width="${i % 3 ? 3 : 6}" stroke-linecap="round"/>`; }).join('')}
    ${tx('mmHg', 0, 46, 24, '#71809A', 800)}<g class="aguja"><path d="M0,10 L0,-80" stroke="${RED}" stroke-width="8" stroke-linecap="round"/></g><circle r="12" fill="${OL}"/>`;
  // tarjeta de precio con ícono (sol o luna), título y precio
  function precio(titulo, cantidad, icono, noche = false) {
    const bg = noche ? NAVY2 : '#fff', fg = noche ? '#fff' : NAVY2, pc = noche ? YE : NAVY;
    return `<rect x="-200" y="-110" width="400" height="220" rx="34" fill="${bg}" ${st(7)}/><g transform="translate(-120 0)">${icono}</g>
      ${tx(titulo, 66, -40, 30, fg, 900)}${tx(cantidad, 66, 34, 92, pc, 900)}`;
  }

  window.DiDib = { OL, NAVY, NAVY2, RED, YE, OK, st, tx, perro, compadre, nubeHistoria, caja, susto, flecha, cubo, vaso, pancreas, llave, celula, rayitos, plato, medidor, tubo, resultado, persona,
    icono, familia, sillon, manzana, tenis, tormenta, concha, sinAviso, mexico, etiqueta, fila, presion, precio };
})();
