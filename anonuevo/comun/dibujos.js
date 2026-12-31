// Video de Año Nuevo con la Doctora Ania (cuenta regresiva): dibujos propios, estilo plano de Ania (contorno #3A3A3A).
// Confeti y serpentinas en lugar de cohetes (el proyecto no anima a usar pirotecnia).
(() => {
  const OL = '#3A3A3A', NAVY = '#245AA7', NAVY2 = '#17295A', RED = '#FD4E57', YE = '#FFD43B', OK = '#20B26B', ORO = '#F5B82E', ORO2 = '#C98A14';
  const COL = [RED, YE, '#4F8FD6', OK, '#F28BD3', '#FF9F43', '#9EE7FF'];
  const FONT = 'font-family="Inter,sans-serif"';
  const st = (w = 6, c = OL) => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const tx = (s, x, y, size, fill, w = 900) => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${w}" fill="${fill}" text-anchor="middle" dominant-baseline="middle" ${FONT}>${s}</text>`;

  // fondo de noche de fiesta: degradado, estrellas que titilan (.estrella) y halo central; k hace únicos los id de los degradados en cada escena
  const fondo = (W, H, rnd, k = 0) => `<defs><linearGradient id="anFondo${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1B1F4B"/><stop offset=".6" stop-color="#3B2A6E"/><stop offset="1" stop-color="#5B2E7E"/></linearGradient>
      <radialGradient id="anHalo${k}" cx="50%" cy="45%" r="55%"><stop offset="0" stop-color="#FFE9A3" stop-opacity=".28"/><stop offset="1" stop-color="#FFE9A3" stop-opacity="0"/></radialGradient></defs>
    <rect width="${W}" height="${H}" fill="url(#anFondo${k})"/><rect width="${W}" height="${H}" fill="url(#anHalo${k})"/>
    ${Array.from({ length: 70 }, (_, i) => `<circle class="estrella" data-f="${(rnd() * 6).toFixed(2)}" cx="${(rnd() * W).toFixed(0)}" cy="${(rnd() * H * .75).toFixed(0)}" r="${(1.5 + rnd() * 3.5).toFixed(1)}" fill="#fff"/>`).join('')}`;
  // tira de foquitos de colores (.foco con data-i para parpadear), de lado a lado
  const foquitos = (W, y = 40, n = 14, flecha = 70) => { let s = `<path d="M-20,${y} ${Array.from({ length: n }, (_, i) => `Q${(W / n) * (i + .5)},${y + flecha} ${(W / n) * (i + 1)},${y}`).join(' ')}" fill="none" stroke="#2B2F3A" stroke-width="5"/>`;
    for (let i = 0; i < n; i++) { const x = (W / n) * (i + .5), yy = y + flecha / 2; s += `<rect x="${x - 6}" y="${yy - 4}" width="12" height="12" rx="3" fill="#6B7A90"/><ellipse class="foco" data-i="${i}" cx="${x}" cy="${yy + 22}" rx="13" ry="19" fill="${COL[i % COL.length]}" ${st(3)}/>`; }
    return s; };
  // serpentina rizada
  const serpentina = (c = YE) => `<path d="M0,0 C40,-30 60,30 100,0 C140,-30 160,30 200,0 C240,-30 260,30 300,0" fill="none" stroke="${OL}" stroke-width="20" stroke-linecap="round"/><path d="M0,0 C40,-30 60,30 100,0 C140,-30 160,30 200,0 C240,-30 260,30 300,0" fill="none" stroke="${c}" stroke-width="12" stroke-linecap="round"/>`;
  // plato con las 12 uvas
  const uvas = () => `<ellipse cx="0" cy="60" rx="170" ry="44" fill="#fff" ${st(6)}/><ellipse cx="0" cy="52" rx="110" ry="24" fill="#E9EEF5"/>
    ${[[-70, 20], [-35, 14], [0, 10], [35, 14], [70, 20], [-52, -14], [-17, -20], [18, -20], [53, -14], [-35, -48], [0, -54], [35, -48]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="24" fill="${i % 3 === 1 ? '#8E5AA8' : '#9BCB55'}" ${st(4)}/><circle cx="${x - 8}" cy="${y - 8}" r="6" fill="#fff" opacity=".55"/>`).join('')}
    <path d="M0,-78 C6,-96 20,-104 34,-104" fill="none" stroke="#6B4A2B" stroke-width="7" stroke-linecap="round"/>`;
  // tarjeta del año (.num se cambia)
  const tarjeta = (anio, oro = false) => `<rect x="-170" y="-110" width="340" height="220" rx="28" fill="${oro ? ORO : '#C9D3E3'}" ${st(7)}/><rect x="-170" y="-110" width="340" height="56" rx="28" fill="${oro ? RED : '#9AA6B8'}" ${st(7)}/>
    <rect x="-120" y="-130" width="18" height="44" rx="9" fill="#fff" ${st(4)}/><rect x="102" y="-130" width="18" height="44" rx="9" fill="#fff" ${st(4)}/>${tx(anio, 0, 30, 110, oro ? '#fff' : '#71809A')}`;
  // pieza de confeti (rectángulo o círculo)
  const confeti = (i) => i % 3 ? `<rect x="-9" y="-5" width="18" height="10" rx="2" fill="${COL[i % COL.length]}"/>` : `<circle r="7" fill="${COL[(i + 2) % COL.length]}"/>`;
  // globo con hilo
  const globo = (c = RED) => `<path d="M0,70 C-8,110 8,140 0,180" fill="none" stroke="#C9D3E3" stroke-width="4"/><path d="M0,-80 C50,-80 70,-30 66,10 C62,50 30,70 0,70 C-30,70 -62,50 -66,10 C-70,-30 -50,-80 0,-80Z" fill="${c}" ${st(6)}/><path d="M-8,70 L8,70 L4,82 L-4,82Z" fill="${c}" ${st(4)}/><ellipse cx="-26" cy="-36" rx="12" ry="20" fill="#fff" opacity=".45"/>`;
  // estrellita de brillo
  const brillo = (c = '#fff') => `<path d="M0,-40 L10,-10 L40,0 L10,10 L0,40 L-10,10 L-40,0 L-10,-10Z" fill="${c}" stroke="${YE}" stroke-width="4"/>`;

  window.AnDib = { OL, NAVY, NAVY2, RED, YE, OK, ORO, ORO2, COL, st, tx, fondo, foquitos, serpentina, uvas, tarjeta, confeti, globo, brillo };
})();
