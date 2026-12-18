// Dibujos del anuncio «servicio nocturno» (las dos versiones): borreguitos, nube de pensamiento, recámara de noche,
// reloj despertador, fachada de la sucursal, tarjetas de precio, sol, luna y caja de medicamento.
// Todo en el estilo plano de Ania y el señor Rodrigo: contorno #3A3A3A y sombras planas. Cada función devuelve texto SVG
// en coordenadas locales (el origen se indica en cada una).
(() => {
  const OL = '#3A3A3A', LANA = '#FFFFFF', LANA2 = '#E4E8F0', CARA = '#4B4646', ROSA = '#E9A3B0';
  const MADERA = '#C98B4E', MADERA2 = '#A86E38', NAVY = '#17295A', AZUL = '#245AA7', ROJO = '#FD4E57', AMARILLO = '#FFD43B';
  const st = (w = 5) => `stroke="${OL}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  // silueta con contorno solo por fuera: primero todas las formas con borde grueso, luego el relleno encima
  const silueta = (formas, fill, w = 9) => `<g fill="${OL}" stroke="${OL}" stroke-width="${w}" stroke-linejoin="round">${formas}</g><g fill="${fill}">${formas}</g>`;
  const circ = ([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`;

  // ---------- borreguito de lado (mira a la derecha) ----------
  // Origen: centro del cuerpo. Mide unos 150 × 110. ojos: 'normal' | 'seria' (párpados a media asta) | 'dormida'.
  // patas: 'pie' | 'salto' (encogidas) | número = fase de trote (radianes).
  const LANA_C = [[-46, -6, 24], [-30, -26, 24], [-6, -34, 25], [18, -30, 24], [38, -14, 23], [42, 10, 22], [22, 26, 24], [-4, 30, 24], [-30, 26, 24], [-48, 14, 22], [-62, -2, 11]];
  function pata(x, a, largo = 46) { return `<g transform="translate(${x} 28) rotate(${a.toFixed(1)})"><rect x="-6.5" y="0" width="13" height="${largo}" rx="6.5" fill="${CARA}" ${st(4)}/><rect x="-6.5" y="${largo - 10}" width="13" height="10" rx="5" fill="#2E2A2A"/></g>`; }
  function ojosOveja(ojos, frente = false) {
    const P = frente ? [[-11, -2], [11, -2]] : [[-6, -4], [9, -5]], r = frente ? 8.5 : 6.5;
    return P.map(([x, y]) => {
      if (ojos === 'dormida') return `<path d="M${x - r},${y} Q${x},${y + r * .8} ${x + r},${y}" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>`;
      let s = `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x + (frente ? 0 : 2)}" cy="${y + 1}" r="${r * .5}" fill="#1E1E1E"/><circle cx="${x + (frente ? 2 : 3.5)}" cy="${y - 1.5}" r="${r * .18}" fill="#fff"/>`;
      if (ojos === 'seria') s += `<path d="M${x - r - 1},${y - r - 2} L${x + r + 1},${y - r - 2} L${x + r + 1},${y - 1} L${x - r - 1},${y - 1}Z" fill="${CARA}"/><path d="M${x - r},${y - 1} L${x + r},${y - 1}" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>`;
      return s;
    }).join('');
  }
  function oveja(o = {}) {
    const patas = o.patas ?? 'pie';
    let pa;
    if (patas === 'salto') pa = [[-34, 58, 36], [-16, 46, 36], [18, -48, 36], [36, -60, 36]];
    else if (typeof patas === 'number') { const s = Math.sin(patas) * 28; pa = [[-34, s, 46], [-16, -s, 46], [18, -s, 46], [36, s, 46]]; }
    else pa = [[-34, 4, 46], [-16, -3, 46], [18, 3, 46], [36, -4, 46]];
    const patasSvg = pa.map(([x, a, l]) => pata(x, a, l)).join('');
    const cuerpo = silueta(LANA_C.map(circ).join('') + `<ellipse cx="-2" cy="0" rx="50" ry="34"/>`, LANA);
    const rizos = `<path d="M-30,-8 q6,-7 12,0 M-4,-14 q6,-7 12,0 M18,4 q6,-7 12,0 M-18,12 q6,-7 12,0" fill="none" stroke="${LANA2}" stroke-width="4" stroke-linecap="round"/>`;
    const cabeza = `<g transform="translate(58 -20) rotate(${o.giroCabeza ?? -10})">
      <ellipse cx="-16" cy="-20" rx="15" ry="7" fill="${CARA}" ${st(4)} transform="rotate(-35 -16 -20)"/>
      <ellipse cx="0" cy="0" rx="22" ry="28" fill="${CARA}" ${st(4.5)}/>
      ${silueta(circ([-8, -24, 10]) + circ([5, -27, 10]) + circ([-1, -34, 9]), LANA, 7)}
      ${ojosOveja(o.ojos || 'normal')}<ellipse cx="6" cy="16" rx="6" ry="3.5" fill="${ROSA}"/>
      <ellipse cx="14" cy="-18" rx="13" ry="6" fill="${CARA}" ${st(4)} transform="rotate(25 14 -18)"/></g>`;
    return `<g class="oveja">${patasSvg}${cuerpo}${rizos}${cabeza}</g>`;
  }

  // ---------- borreguito de frente, parado en dos patas, con un letrero ----------
  // Origen: centro del cuerpo. El letrero queda arriba de la cabeza (de -330 a -170 en y).
  function ovejaCartel(lineas, o = {}) {
    const ancho = o.ancho || 460, alto = 70 + 64 * lineas.length, y0 = -190 - alto;
    const letrero = `<rect x="-9" y="${y0 + alto - 10}" width="18" height="${238 - alto + 30}" rx="6" fill="${MADERA2}" ${st(4.5)}/>
      <rect x="${-ancho / 2}" y="${y0}" width="${ancho}" height="${alto}" rx="18" fill="#FFF8E6" ${st(7)}/><rect x="${-ancho / 2 + 12}" y="${y0 + 12}" width="${ancho - 24}" height="${alto - 24}" rx="12" fill="none" stroke="${MADERA}" stroke-width="5"/>
      ${lineas.map((l, i) => `<text x="0" y="${y0 + 48 + i * 64 + 22}" font-size="58" font-weight="900" fill="${i ? NAVY : ROJO}" text-anchor="middle" dominant-baseline="middle">${l}</text>`).join('')}`;
    const patas = [-20, 20].map(x => `<rect x="${x - 8}" y="48" width="16" height="46" rx="8" fill="${CARA}" ${st(4)}/><rect x="${x - 8}" y="82" width="16" height="12" rx="6" fill="#2E2A2A"/>`).join('');
    const lana = [[-44, -30, 24], [-50, 4, 24], [-40, 36, 24], [-14, 54, 22], [14, 54, 22], [40, 36, 24], [50, 4, 24], [44, -30, 24], [20, -54, 24], [-20, -54, 24]];
    const cuerpo = silueta(lana.map(circ).join('') + `<ellipse cx="0" cy="0" rx="50" ry="60"/>`, LANA);
    const cab = `<g transform="translate(0 -86)">
      <ellipse cx="-38" cy="-8" rx="17" ry="8" fill="${CARA}" ${st(4)} transform="rotate(20 -38 -8)"/><ellipse cx="38" cy="-8" rx="17" ry="8" fill="${CARA}" ${st(4)} transform="rotate(-20 38 -8)"/>
      <ellipse cx="0" cy="4" rx="29" ry="35" fill="${CARA}" ${st(4.5)}/>${silueta(circ([-13, -28, 12]) + circ([13, -28, 12]) + circ([0, -36, 12]), LANA, 7)}
      ${ojosOveja(o.ojos || 'seria', true)}<ellipse cx="0" cy="24" rx="8" ry="4.5" fill="${ROSA}"/><path d="M-8,32 Q0,${o.boca === 'sonrisa' ? 40 : 34} 8,32" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>`;
    const pezunas = `<rect x="-30" y="-40" width="20" height="50" rx="10" fill="${CARA}" ${st(4)} transform="rotate(-14 -20 -15)"/><rect x="10" y="-60" width="20" height="50" rx="10" fill="${CARA}" ${st(4)} transform="rotate(12 20 -35)"/>`;
    return `<g class="cartel">${patas}${cuerpo}<g class="letrero">${letrero}</g>${cab}${pezunas}</g>`;
  }

  // ---------- borreguito dormido (echadito) ----------
  function ovejaDormida() {
    const cuerpo = silueta([[-40, -4, 22], [-22, -20, 22], [0, -24, 22], [22, -18, 22], [34, 0, 20], [-44, 10, 18]].map(circ).join('') + `<ellipse cx="-4" cy="6" rx="48" ry="24"/>`, LANA);
    return `<g class="dormida">${cuerpo}<g transform="translate(40 8) rotate(10)"><ellipse cx="0" cy="0" rx="20" ry="16" fill="${CARA}" ${st(4.5)}/><ellipse cx="-14" cy="-10" rx="12" ry="6" fill="${CARA}" ${st(4)} transform="rotate(-30 -14 -10)"/>
      ${ojosOveja('dormida').replace(/translate/g, 'translate')}<ellipse cx="9" cy="8" rx="5" ry="3" fill="${ROSA}"/></g></g>`;
  }

  // ---------- cerca de madera ----------  Origen: centro del suelo bajo la cerca.
  function cerca(ancho = 220, alto = 110) {
    const p = x => `<rect x="${x - 11}" y="${-alto - 14}" width="22" height="${alto + 14}" rx="5" fill="${MADERA}" ${st(4.5)}/><path d="M${x - 11},${-alto - 8} L${x},${-alto - 24} L${x + 11},${-alto - 8}" fill="${MADERA}" ${st(4.5)}/>`;
    const t = y => `<rect x="${-ancho / 2}" y="${y}" width="${ancho}" height="18" rx="5" fill="${MADERA}" ${st(4.5)}/>`;
    return `${t(-alto + 14)}${t(-alto * .45)}${p(-ancho / 2 + 20)}${p(ancho / 2 - 20)}`;
  }

  // ---------- nube de pensamiento ----------  Origen: centro. cola: [dx, dy] hacia la cabeza de quien piensa.
  function nubeForma(w, h) {
    const n = 14, c = [];
    for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; c.push([Math.cos(a) * w * .43, Math.sin(a) * h * .4, Math.min(w, h) * (.17 + .04 * ((i * 7) % 3))]); }
    return c.map(circ).join('') + `<ellipse cx="0" cy="0" rx="${w * .44}" ry="${h * .41}"/>`;
  }
  function nube(w, h, cola = [0, 0]) {
    const [dx, dy] = cola, L = Math.hypot(dx, dy) || 1, bolas = [[.62, .07], [.78, .05], [.9, .035]].map(([k, r]) => [dx * k, dy * k, Math.min(w, h) * r]);
    return silueta(nubeForma(w, h) + bolas.map(circ).join(''), '#FFFFFF', 12);
  }

  // ---------- reloj despertador digital ----------  Origen: centro. hora: '2:47'.
  function reloj(hora, ap = 'a.m.', k = 1) {
    return `<g transform="scale(${k})"><rect x="-150" y="-70" width="300" height="140" rx="30" fill="#2B2F3A" ${st(6)}/><rect x="-126" y="-48" width="252" height="96" rx="14" fill="#140B0B"/>
      <text class="digitos" x="-12" y="4" font-size="78" font-weight="900" fill="#FF3B3B" text-anchor="middle" dominant-baseline="middle" font-family="'DejaVu Sans Mono',monospace" style="filter:drop-shadow(0 0 8px #ff3b3b)">${hora}</text>
      <text x="96" y="22" font-size="26" font-weight="800" fill="#FF3B3B" text-anchor="middle" dominant-baseline="middle">${ap}</text>
      <rect x="-120" y="70" width="40" height="16" rx="6" fill="#2B2F3A" ${st(5)}/><rect x="80" y="70" width="40" height="16" rx="6" fill="#2B2F3A" ${st(5)}/></g>`;
  }

  // ---------- luna, estrellas y sol ----------
  function creciente(r, dx = .5, dy = -.18, k2 = .82) {
    const cx = r * dx, cy = r * dy, r2 = r * k2, pts = [];
    const fuera = (x, y) => Math.hypot(x - cx, y - cy) > r2;
    let a0 = 0; for (let i = 0; i < 360; i++) { const a = i * Math.PI / 180; if (fuera(Math.cos(a) * r, Math.sin(a) * r) && !fuera(Math.cos(a - .0175) * r, Math.sin(a - .0175) * r)) a0 = a; }
    for (let i = 0; i <= 720; i++) { const a = a0 + i * Math.PI / 360, x = Math.cos(a) * r, y = Math.sin(a) * r; if (fuera(x, y)) pts.push([x, y]); else break; }
    const [ex, ey] = pts[pts.length - 1], [sx, sy] = pts[0];
    let b0 = Math.atan2(ey - cy, ex - cx), b1 = Math.atan2(sy - cy, sx - cx); while (b1 < b0) b1 += Math.PI * 2;
    // vuelve por el arco del círculo chico que queda dentro del grande
    const db = b1 - b0, sentido = (() => { const m = b0 + db / 2; return Math.hypot(cx + Math.cos(m) * r2, cy + Math.sin(m) * r2) < r ? 1 : -1; })();
    const n = 60, paso = sentido > 0 ? db / n : -(Math.PI * 2 - db) / n;
    for (let i = 1; i < n; i++) { const b = b0 + paso * i; pts.push([cx + Math.cos(b) * r2, cy + Math.sin(b) * r2]); }
    return 'M' + pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' L') + 'Z';
  }
  const luna = (r = 70) => `<circle r="${r * 1.9}" fill="#FFF4C2" opacity=".12"/><path d="${creciente(r)}" fill="#FFE9A3" ${st(5)}/>`;
  function estrella(r, fill = '#FFF6C9') { let d = ''; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 - Math.PI / 2, k = i % 2 ? r * .32 : r; d += `${i ? 'L' : 'M'}${(Math.cos(a) * k).toFixed(1)},${(Math.sin(a) * k).toFixed(1)}`; } return `<path d="${d}Z" fill="${fill}"/>`; }
  const sol = (r = 50) => `${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<line x1="${(Math.cos(a) * r * 1.3).toFixed(1)}" y1="${(Math.sin(a) * r * 1.3).toFixed(1)}" x2="${(Math.cos(a) * r * 1.65).toFixed(1)}" y2="${(Math.sin(a) * r * 1.65).toFixed(1)}" stroke="#F6A623" stroke-width="${r * .16}" stroke-linecap="round"/>`; }).join('')}<circle r="${r}" fill="${AMARILLO}" ${st(5)}/>`;
  const lunaIcono = (r = 50) => `<path d="${creciente(r)}" fill="#FFE9A3" ${st(5)}/>${estrella(r * .3, '#FFE9A3').replace('<path', `<path transform="translate(${r * .75} ${-r * .55})"`)}`;

  // ---------- tarjeta de precio ----------  Origen: centro. icono: texto SVG; tono: 'dia' | 'noche'.
  function tarjeta(w, h, icono, titulo, precio, sub, tono = 'dia') {
    const fondo = tono === 'noche' ? '#22346B' : '#FFFFFF', tc = tono === 'noche' ? '#FFFFFF' : NAVY, pc = tono === 'noche' ? AMARILLO : AZUL, sc = tono === 'noche' ? '#C9D6FF' : '#4B5568';
    return `<rect x="${-w / 2}" y="${-h / 2 + 10}" width="${w}" height="${h}" rx="34" fill="#000" opacity=".18"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="34" fill="${fondo}" ${st(6)}/>
      <g transform="translate(${-w / 2 + h * .42} 0)">${icono}</g>
      <text x="${-w / 2 + h * .86}" y="${-h * .2}" font-size="${h * .2}" font-weight="800" fill="${tc}" dominant-baseline="middle">${titulo}</text>
      <text x="${-w / 2 + h * .86}" y="${h * .14}" font-size="${h * .15}" font-weight="700" fill="${sc}" dominant-baseline="middle">${sub}</text>
      <text x="${w / 2 - h * .22}" y="${h * .03}" font-size="${h * .4}" font-weight="900" fill="${pc}" text-anchor="end" dominant-baseline="middle">${precio}</text>`;
  }

  // tarjeta en pila: icono a la izquierda; título, renglón chico y precio grande uno debajo del otro
  function tarjetaPila(w, h, icono, titulo, sub, precio, tono = 'dia') {
    const noche = tono === 'noche', fondo = noche ? '#22346B' : '#FFFFFF', tc = noche ? '#FFFFFF' : NAVY, pc = noche ? AMARILLO : AZUL, sc = noche ? '#C9D6FF' : '#4B5568', x = -w / 2 + 190;
    return `<rect x="${-w / 2}" y="${-h / 2 + 10}" width="${w}" height="${h}" rx="34" fill="#000" opacity=".18"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="34" fill="${fondo}" ${st(6)}/>
      <g transform="translate(${-w / 2 + 100} 0)">${icono}</g>
      <text x="${x}" y="${-h * .3}" font-size="46" font-weight="900" fill="${tc}" dominant-baseline="middle">${titulo}</text>
      <text x="${x}" y="${-h * .3 + 52}" font-size="32" font-weight="700" fill="${sc}" dominant-baseline="middle">${sub}</text>
      <text class="precio" x="${x}" y="${h * .25}" font-size="96" font-weight="900" fill="${pc}" dominant-baseline="middle">${precio}</text>`;
  }

  // ---------- caja de medicamento genérica (sin marca ni cara) ----------  Origen: centro.
  function caja(k = 1) {
    return `<g transform="scale(${k})"><path d="M-110,-120 L-70,-150 L130,-150 L90,-120Z" fill="#E3ECF8" ${st(6)}/><path d="M90,-120 L130,-150 L130,90 L90,120Z" fill="#C9D6EA" ${st(6)}/>
      <rect x="-110" y="-120" width="200" height="240" rx="6" fill="#FFFFFF" ${st(6)}/><rect x="-110" y="-60" width="200" height="56" fill="${AZUL}"/><rect x="-110" y="-60" width="200" height="56" fill="none" ${st(5)}/>
      <g transform="translate(-10 -32)"><rect x="-9" y="-22" width="18" height="44" rx="4" fill="#fff"/><rect x="-22" y="-9" width="44" height="18" rx="4" fill="#fff"/></g>
      <rect x="-90" y="16" width="120" height="12" rx="6" fill="#C9D3E3"/><rect x="-90" y="40" width="150" height="12" rx="6" fill="#C9D3E3"/><rect x="-90" y="64" width="96" height="12" rx="6" fill="#C9D3E3"/></g>`;
  }
  // etiqueta de precio colgando (texto en dos renglones)
  function etiqueta(l1, l2, k = 1) {
    return `<g transform="scale(${k})"><path d="M118,-10 C130,-60 100,-100 60,-110" fill="none" stroke="${OL}" stroke-width="4"/><path d="M-190,-62 L110,-62 L156,0 L110,62 L-190,62 Q-204,62 -204,48 L-204,-48 Q-204,-62 -190,-62Z" fill="${AMARILLO}" ${st(6)}/><circle cx="118" cy="0" r="11" fill="#fff" ${st(4)}/>
      <text x="-46" y="-20" font-size="38" font-weight="900" fill="${NAVY}" text-anchor="middle" dominant-baseline="middle">${l1}</text><text x="-46" y="26" font-size="28" font-weight="800" fill="${NAVY}" text-anchor="middle" dominant-baseline="middle">${l2}</text></g>`;
  }

  // ---------- fachada de la sucursal ----------  Origen: centro de la banqueta frente a la puerta.
  // w: ancho de la fachada (alto ≈ 0.66 w). Devuelve { fondo, luz, h }; en fondo, .neon es el letrero «ABIERTO 24 H» (se puede animar).
  // Diseño v2 (18 dic 2026): letrero con marco azul y franja roja, toldo de gajos, aparadores de vidrio con reflejos
  // (anaqueles de la farmacia a la izquierda, camilla y cortina del consultorio a la derecha), puerta de vidrio,
  // placas «FARMACIA» y «CONSULTORIO», lámparas, macetas y banqueta con juntas.
  function sucursal(w, logo) {
    const h = w * .66, x0 = -w / 2, y0 = -h, banda = h * .25, toldo = h * .1, k = w / 760, f = n => (+n).toFixed(1);
    const yA = y0 + banda, vy = -h * .47, vyb = -h * .09, zocalo = -h * .06, vw = w * .29;
    const VID = '#D6ECFA', MARCO = '#8E9AAD', MURO = '#F3EEE4';
    // muro, juntas y zócalo
    const muro = `<rect x="${f(x0)}" y="${f(yA)}" width="${f(w)}" height="${f(-yA)}" fill="${MURO}" ${st(7)}/>
      ${Array.from({ length: 7 }, (_, i) => `<path d="M${f(x0 + (i + 1) * w / 8)},${f(yA + 6)} L${f(x0 + (i + 1) * w / 8)},${f(zocalo)}" stroke="#E6DDCB" stroke-width="${f(3 * k)}"/>`).join('')}
      <rect x="${f(x0)}" y="${f(zocalo)}" width="${f(w)}" height="${f(-zocalo)}" fill="#AEB6C4" ${st(5)}/>`;
    // letrero: cornisa, panel blanco con marco azul, franja roja y logo
    const lh = banda * .7, lw = lh * 180 / 79;
    const letrero = `<rect x="${f(x0 - 26)}" y="${f(y0 - 24)}" width="${f(w + 52)}" height="${f(26)}" rx="6" fill="#C9D3E3" ${st(6)}/>
      <rect x="${f(x0 - 16)}" y="${f(y0)}" width="${f(w + 32)}" height="${f(banda)}" fill="#fff" ${st(7)}/>
      <rect x="${f(x0 - 4)}" y="${f(y0 + 10)}" width="${f(w + 8)}" height="${f(banda - 30)}" rx="10" fill="none" stroke="${AZUL}" stroke-width="${f(6 * k)}"/>
      <rect x="${f(x0 - 16)}" y="${f(yA - 12)}" width="${f(w + 32)}" height="12" fill="${ROJO}" ${st(4)}/>
      <image href="${logo}" x="${f(-lw / 2)}" y="${f(y0 + (banda - 12 - lh) / 2)}" width="${f(lw)}" height="${f(lh)}"/>`;
    // toldo de gajos rojos y blancos, con su sombra sobre el muro
    const N = 11, tx0 = x0 - 30, tw = w + 60, yb = yA + toldo * .68, ry = toldo * .32;
    const sombra = `<rect x="${f(x0 + 4)}" y="${f(yA + toldo * .6)}" width="${f(w - 8)}" height="${f(toldo * .7)}" fill="#000" opacity=".1"/>`;
    const toldoSvg = Array.from({ length: N }, (_, i) => { const a = tx0 + i * tw / N, b = a + tw / N; return `<path d="M${f(a)},${f(yA)} L${f(b)},${f(yA)} L${f(b)},${f(yb)} A${f(tw / N / 2)},${f(ry)} 0 0 1 ${f(a)},${f(yb)}Z" fill="${i % 2 ? '#fff' : ROJO}" ${st(5)}/>`; }).join('')
      + `<rect x="${f(tx0 - 6)}" y="${f(yA - 4)}" width="${f(tw + 12)}" height="12" rx="6" fill="#C63F48" ${st(5)}/>`;
    // aparadores
    const reflejo = (x, y1, y2, ww) => `<path d="M${f(x + ww * .5)},${f(y1 + 8)} L${f(x + ww * .66)},${f(y1 + 8)} L${f(x + ww * .32)},${f(y2 - 8)} L${f(x + ww * .16)},${f(y2 - 8)}Z" fill="#fff" opacity=".38"/><path d="M${f(x + ww * .72)},${f(y1 + 8)} L${f(x + ww * .78)},${f(y1 + 8)} L${f(x + ww * .44)},${f(y2 - 8)} L${f(x + ww * .38)},${f(y2 - 8)}Z" fill="#fff" opacity=".3"/>`;
    const vidrio = (x, interior) => { const gx = x + 9, gy = vy + 9, gw = vw - 18, gh = vyb - vy - 18;
      return `<rect x="${f(x)}" y="${f(vy)}" width="${f(vw)}" height="${f(vyb - vy)}" rx="6" fill="${MARCO}" ${st(6)}/><rect x="${f(gx)}" y="${f(gy)}" width="${f(gw)}" height="${f(gh)}" fill="${VID}"/>${interior(gx, gy, gw, gh)}
        <rect x="${f(x + vw / 2 - 4)}" y="${f(gy)}" width="8" height="${f(gh)}" fill="${MARCO}"/>${reflejo(gx, gy, gy + gh, gw)}
        <rect x="${f(x - 8)}" y="${f(vyb)}" width="${f(vw + 16)}" height="${f(zocalo - vyb)}" rx="3" fill="#DDE4EE" ${st(4)}/>`; };
    const COL = ['#7FB4E3', '#F28B82', '#A7D98B', '#F6C760', '#C8B6F0'];
    const farmacia = (gx, gy, gw, gh) => `<rect x="${f(gx)}" y="${f(gy)}" width="${f(gw)}" height="${f(gh)}" fill="#EAF2FB"/>${[0, 1, 2].map(r => { const yy = gy + gh * (.3 + r * .31);
      return `<rect x="${f(gx)}" y="${f(yy)}" width="${f(gw)}" height="${f(7 * k)}" fill="#C9A26B"/>${Array.from({ length: 7 }, (_, c) => { const bw = gw / 7.6, bh = gh * (.15 + ((c * 7 + r * 3) % 4) * .02);
        return `<rect x="${f(gx + gw * .04 + c * gw / 7.3)}" y="${f(yy - bh)}" width="${f(bw - 3)}" height="${f(bh)}" rx="3" fill="${COL[(c + r) % 5]}"/>`; }).join('')}`; }).join('')}`;
    const consultorio = (gx, gy, gw, gh) => `<rect x="${f(gx)}" y="${f(gy)}" width="${f(gw)}" height="${f(gh)}" fill="#E3F4EE"/>
      <rect x="${f(gx + gw * .1)}" y="${f(gy + gh * .12)}" width="${f(gw * .22)}" height="${f(gh * .26)}" rx="4" fill="#fff" stroke="#B7C3D4" stroke-width="3"/><path d="M${f(gx + gw * .21)},${f(gy + gh * .17)} L${f(gx + gw * .21)},${f(gy + gh * .33)} M${f(gx + gw * .15)},${f(gy + gh * .25)} L${f(gx + gw * .27)},${f(gy + gh * .25)}" stroke="${ROJO}" stroke-width="${f(7 * k)}"/>
      <rect x="${f(gx + gw * .08)}" y="${f(gy + gh * .62)}" width="${f(gw * .56)}" height="${f(gh * .1)}" rx="5" fill="#7FC4B8"/><rect x="${f(gx + gw * .08)}" y="${f(gy + gh * .56)}" width="${f(gw * .14)}" height="${f(gh * .08)}" rx="5" fill="#fff"/>
      ${[.12, .58].map(a => `<rect x="${f(gx + gw * a)}" y="${f(gy + gh * .72)}" width="${f(5 * k)}" height="${f(gh * .24)}" fill="#8E9AAD"/>`).join('')}
      <path d="M${f(gx + gw * .72)},${f(gy)} L${f(gx + gw)},${f(gy)} L${f(gx + gw)},${f(gy + gh * .86)} Q${f(gx + gw * .86)},${f(gy + gh * .8)} ${f(gx + gw * .72)},${f(gy + gh * .86)}Z" fill="#A9D2EE"/>${[.78, .86, .94].map(a => `<path d="M${f(gx + gw * a)},${f(gy)} L${f(gx + gw * a)},${f(gy + gh * .82)}" stroke="#8CBFE3" stroke-width="3"/>`).join('')}`;
    // puerta de vidrio corrediza
    const dw = w * .26, dx = -dw / 2;
    const puerta = `<rect x="${f(dx - 8)}" y="${f(vy - 8)}" width="${f(dw + 16)}" height="${f(-vy + 8)}" rx="6" fill="${MARCO}" ${st(6)}/>
      ${[0, 1].map(i => { const px = dx + 4 + i * dw / 2, pw = dw / 2 - 8; return `<rect x="${f(px)}" y="${f(vy + 4)}" width="${f(pw)}" height="${f(-vy - 12)}" fill="#FFF1C4"/>${reflejo(px, vy + 4, -8, pw)}<rect x="${f(px)}" y="${f(vy + 4)}" width="${f(pw)}" height="${f(-vy - 12)}" fill="none" stroke="${MARCO}" stroke-width="6"/>`; }).join('')}
      <rect x="${f(-14)}" y="${f(vy * .62)}" width="7" height="${f(-vy * .26)}" rx="3" fill="#C9D3E3" ${st(3)}/><rect x="7" y="${f(vy * .62)}" width="7" height="${f(-vy * .26)}" rx="3" fill="#C9D3E3" ${st(3)}/>
      <rect x="${f(dx - 22)}" y="-8" width="${f(dw + 44)}" height="10" rx="3" fill="#C9CED9" ${st(4)}/>`;
    // placas y lámparas
    const ny = yA + toldo + h * .035, nh = vy - ny - h * .035;
    const placa = (cx, t) => `<rect x="${f(cx - vw * .42)}" y="${f(ny + nh * .08)}" width="${f(vw * .84)}" height="${f(nh * .84)}" rx="${f(nh * .2)}" fill="${AZUL}" ${st(5)}/><text x="${f(cx)}" y="${f(ny + nh / 2 + 2)}" font-size="${f(nh * .46)}" font-weight="900" fill="#fff" text-anchor="middle" dominant-baseline="middle">${t}</text>`;
    const lampara = x => `<circle cx="${f(x)}" cy="${f(vy - nh * .25)}" r="${f(26 * k)}" fill="#FFE9A3" opacity=".45"/><path d="M${f(x - 9 * k)},${f(vy - nh * .45)} L${f(x + 9 * k)},${f(vy - nh * .45)} L${f(x + 13 * k)},${f(vy - nh * .1)} L${f(x - 13 * k)},${f(vy - nh * .1)}Z" fill="${AMARILLO}" ${st(4)}/>`;
    // macetas en las esquinas y banqueta
    const maceta = x => `<g transform="translate(${f(x)} 0) scale(${f(k)})"><path d="M-26,-4 L26,-4 L20,-46 L-20,-46Z" fill="#C98B4E" ${st(5)}/><rect x="-24" y="-54" width="48" height="10" rx="3" fill="#A86E38" ${st(4)}/>
      ${[[-16, -84, 16], [4, -96, 19], [20, -78, 14], [-4, -70, 15]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}" fill="#4E9A4A" ${st(4)}/>`).join('')}</g>`;
    const banqueta = `<rect x="${f(x0 - 60)}" y="0" width="${f(w + 120)}" height="26" fill="#9AA3B5" ${st(5)}/>${Array.from({ length: 6 }, (_, i) => `<path d="M${f(x0 - 60 + (i + 1) * (w + 120) / 7)},2 L${f(x0 - 60 + (i + 1) * (w + 120) / 7)},24" stroke="#7F889A" stroke-width="3"/>`).join('')}`;
    const fondo = muro + sombra + vidrio(x0 + w * .035, farmacia) + vidrio(x0 + w * .965 - vw, consultorio) + puerta + placa(x0 + w * .035 + vw / 2, 'FARMACIA') + placa(x0 + w * .965 - vw / 2, 'CONSULTORIO')
      + lampara(-dw / 2 - 30 * k) + lampara(dw / 2 + 30 * k) + toldoSvg + letrero + maceta(x0 - 6 * k) + maceta(x0 + w + 6 * k) + banqueta;
    const neon = `<g class="neon"><rect x="${f(-w * .15)}" y="${f(ny)}" width="${f(w * .3)}" height="${f(nh)}" rx="${f(nh / 2)}" fill="#0F1E45" ${st(5)}/><text x="0" y="${f(ny + nh / 2 + 2)}" font-size="${f(nh * .56)}" font-weight="900" fill="#7CFFB2" text-anchor="middle" dominant-baseline="middle" style="filter:drop-shadow(0 0 6px #3CFF8E) drop-shadow(0 0 14px #3CFF8E)">ABIERTO 24 H</text></g>`;
    return { fondo: fondo + neon, luz: `<ellipse cx="0" cy="40" rx="${f(w * .75)}" ry="${f(w * .12)}" fill="#FFE9A3" opacity=".35"/>`, h };
  }

  // ---------- teléfono de emergencia ----------
  const telefono = (r = 46) => `<circle r="${r}" fill="${ROJO}" ${st(5)}/><path d="M${-r * .42},${-r * .36} C${-r * .5},${-r * .1} ${-r * .2},${r * .35} ${r * .32},${r * .44} L${r * .44},${r * .2} L${r * .2},${r * .04} L${r * .08},${r * .18} C${-r * .06},${r * .1} ${-r * .14},${0} ${-r * .2},${-r * .14} L${-r * .06},${-r * .26} L${-r * .2},${-r * .5}Z" fill="#fff"/>`;

  window.Noche = { OL, oveja, ovejaCartel, ovejaDormida, cerca, nube, nubeForma, reloj, luna, estrella, sol, lunaIcono, tarjeta, tarjetaPila, caja, etiqueta, sucursal, telefono, silueta };
})();
