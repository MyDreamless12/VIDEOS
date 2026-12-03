// Personajes de apoyo de los anuncios (además de la Doctora Ania y don Rodrigo): doña Lupita, Beto, Marisol y don Chema.
// Mismo estilo plano que don Rodrigo (contorno #3A3A3A, sombras planas) y la misma estructura: brazos y piernas
// articulados, expresiones y boca para hablar. Medidas de diseño: 700 × 1400 unidades; (x, y) de place() es el punto
// entre los pies.
// Uso: const p = Persona(svgPadre, 'lupita'); p.pose({ ojos, cejas, boca, habla, izq, der, pIzq, pDer, tilt }).place(x, y, escala);
//   habla: 0..4 (apertura de la boca al hablar; 0 = cerrada) tiene prioridad sobre boca cuando es > 0.
// Persona.ELENCO tiene los datos de cada personaje (descripción, voz de Fish Audio y escala sugerida).
(() => {
  const NS = 'http://www.w3.org/2000/svg', OL = '#3A3A3A';
  const st = (w = 5) => `stroke="${OL}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

  // ---------- el elenco ----------
  const ELENCO = {
    lupita: {
      nombre: 'Doña Lupita', edad: 'unos 67 años', escala: .9,
      descripcion: 'Esposa de don Rodrigo. Abuelita cariñosa y mandona: siempre lo manda al doctor («¡ve al doctor, viejo terco!»). Chongo canoso, lentes redondos, suéter morado y vestido de flores.',
      voz: { titulo: 'Señora then', id: '83d6dc7ca1764655a4bcbd79438c4a1c', autor: 'Ale González' },
      piel: '#D9A07A', piel2: '#BF845F', cuerpo: 'redonda', hombros: [222, 478], cara: 'redonda', nariz: 'chica', boca: 'labios', labios: '#B9505F',
      pelo: '#E3E3E8', pelo2: '#B9B9C4', peinado: 'chongo', cejas: '#B9B4AE', pestanas: true, lentes: '#8E3B46', aretes: 'perla', chapas: .5,
      torso: '#7B5EA7', torso2: '#634A8C', cuello: 'vestido', manga: 'larga', puno: '#634A8C', falda: '#2E9C8C', falda2: '#217A6E', piernas: '#E8C7A8', zapato: '#3A2A2A', botones: '#F2C14E'
    },
    beto: {
      nombre: 'Beto', edad: '24 años', escala: 1.02,
      descripcion: 'Sobrino de don Rodrigo. Hipocondriaco: todo lo busca en internet y siempre cree que es grave. Sudadera gris, mezclilla, tenis blancos y el celular en la mano.',
      voz: { titulo: 'Mexicano', id: '64442e2752c2426382fed81d2611ba37', autor: 'Zss Ss' },
      piel: '#C98A5E', piel2: '#AD7149', cuerpo: 'flaco', hombros: [220, 480], cara: 'juvenil', nariz: 'media', boca: 'normal',
      pelo: '#2B2522', pelo2: '#16110F', peinado: 'despeinado', cejas: '#2B2522',
      torso: '#8C9BB0', torso2: '#6F7E94', cuello: 'capucha', manga: 'larga', puno: '#6F7E94', pantalon: '#3A5A8C', pantalon2: '#2D4870', zapato: '#F3F6FB', suela: '#FD4E57', detalle: '#FD4E57'
    },
    marisol: {
      nombre: 'Marisol', edad: 'unos 32 años', escala: .96,
      descripcion: 'La de la farmacia: amable, rápida y paciente; resuelve dudas sobre cómo tomar los medicamentos. Cola de caballo, aretes de aro y uniforme azul con gafete.',
      voz: { titulo: 'Mexicana', id: 'bd1f6e82a75b4281b79d8a2e446086a5', autor: 'Mary Burg' },
      piel: '#C68A5E', piel2: '#A96F47', cuerpo: 'esbelta', hombros: [244, 456], cara: 'ovalada', nariz: 'chica', boca: 'labios', labios: '#B84A5C',
      pelo: '#4A2E22', pelo2: '#33201A', peinado: 'cola', cejas: '#3A2A22', pestanas: true, aretes: 'aro',
      torso: '#245AA7', torso2: '#1C4A8C', cuello: 'polo', manga: 'corta', pantalon: '#1B2A4E', pantalon2: '#121D38', zapato: '#F3F6FB', gafete: 'Marisol'
    },
    chema: {
      nombre: 'Don Chema', edad: 'unos 70 años', escala: 1.06,
      descripcion: 'Compadre de don Rodrigo. Gruñón y bromista seco: «yo nunca me enfermo… bueno, casi nunca». Sombrero de palma, guayabera y bigote de candado blanco.',
      voz: { titulo: 'ABUELO', id: 'b431bbbc11af4de78486cc7cf4060269', autor: 'Arturo Mancilla' },
      piel: '#B5774F', piel2: '#98603C', cuerpo: 'flaco', hombros: [222, 478], cara: 'alargada', nariz: 'grande', boca: 'normal',
      pelo: '#EDEDED', pelo2: '#C9C9C9', peinado: 'corto', cejas: '#F2F2F2', candado: '#F2F2F2', arrugas: true, sombrero: true,
      torso: '#F1E6C8', torso2: '#D9CBA6', cuello: 'guayabera', manga: 'corta', pantalon: '#7A5A3C', pantalon2: '#5F452D', zapato: '#4A2E1E'
    }
  };

  // ---------- manos (piel según el personaje) ----------
  const MANOS = (SK, SK2) => ({
    abierta: `<path d="M-28,40 L-28,88 Q-28,96 -21,96 Q-14,96 -14,88 L-14,40Z M-13,42 L-13,100 Q-13,108 -6,108 Q1,108 1,100 L1,42Z M2,42 L2,98 Q2,106 9,106 Q16,106 16,98 L16,42Z M17,40 L17,86 Q17,93 23,93 Q29,93 29,86 L29,40Z" fill="${SK}" ${st(4)}/>
      <path d="M-30,14 C-44,22 -54,34 -58,48 Q-60,56 -52,58 Q-45,59 -41,50 C-37,41 -32,36 -24,32Z" fill="${SK}" ${st(4)}/>
      <path d="M-32,-2 C-36,22 -33,42 -26,52 L26,52 C33,42 36,22 32,-2 C18,-12 -18,-12 -32,-2Z" fill="${SK}" ${st(4)}/>`,
    puno: `<path d="M-34,-6 C-38,20 -37,50 -27,64 C-12,73 12,73 27,64 C37,50 38,20 34,-6 C18,-14 -18,-14 -34,-6Z" fill="${SK}" ${st(4)}/>
      <path d="M-16,46 L-16,66 M2,48 L2,70 M19,46 L19,64" stroke="${SK2}" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M-33,12 C-14,4 6,10 14,22 C8,32 -14,32 -33,28Z" fill="${SK}" ${st(4)}/>`,
    pulgar: `<path d="M-31,-16 L-31,-58 Q-31,-72 -20,-72 Q-9,-72 -9,-58 L-9,-16Z" fill="${SK}" ${st(4)}/>
      <path d="M-38,-20 L28,-20 C42,-20 44,32 30,36 L-38,36 C-46,32 -46,-20 -38,-20Z" fill="${SK}" ${st(4)}/>
      <path d="M14,-6 L38,-6 M14,9 L39,9 M14,23 L36,23" stroke="${SK2}" stroke-width="3.5" stroke-linecap="round"/>`,
    // celular en la mano (la pantalla mira al público)
    telefono: `<rect x="-34" y="-96" width="68" height="124" rx="12" fill="#22252E" ${st(4)}/><rect x="-27" y="-86" width="54" height="100" rx="6" fill="#8FD0FF"/><path d="M-20,-70 L20,-70 M-20,-56 L12,-56 M-20,-42 L16,-42" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
      <path d="M-30,-6 L30,-6 C42,-6 44,36 30,40 L-30,40 C-44,36 -42,-6 -30,-6Z" fill="${SK}" ${st(4)}/><ellipse cx="-30" cy="-6" rx="12" ry="9" fill="${SK}" ${st(4)}/>`
  });

  // ---------- cuerpos ----------
  const TORSOS = {
    medio: 'M205,462 C230,448 275,440 312,436 L388,436 C425,440 470,448 495,462 C505,500 500,540 490,565 C500,620 513,690 501,760 C497,795 491,820 487,840 C420,854 280,854 213,840 C209,820 203,795 199,760 C187,690 200,620 210,565 C200,540 195,500 205,462Z',
    esbelta: 'M236,468 C258,452 292,444 318,440 L382,440 C408,444 442,452 464,468 C474,505 468,540 456,566 C448,610 438,646 440,684 C446,740 462,792 466,832 C420,846 280,846 234,832 C238,792 254,740 260,684 C262,646 252,610 244,566 C232,540 226,505 236,468Z',
    flaco: 'M214,466 C244,450 290,442 318,438 L382,438 C410,442 456,450 486,466 C492,520 476,600 468,680 C464,760 466,800 468,840 C420,852 280,852 232,840 C234,800 236,760 232,680 C224,600 208,520 214,466Z',
    redonda: 'M216,472 C248,450 300,440 330,438 L370,438 C400,440 452,450 484,472 C504,520 516,600 516,664 C516,744 496,800 472,836 C412,856 288,856 228,836 C204,800 184,744 184,664 C184,600 196,520 216,472Z'
  };
  const BRAZOS = { abajo: [10, -8, 'abierta', 8], saludo: [100, 72, 'abierta', 182], pulgar: [28, -122, 'pulgar', 0], cadera: [42, -84, 'puno', -40], telefono: [24, -118, 'telefono', 0], mostrar: [70, -60, 'abierta', 30], jarra: [40, -96, 'puno', -50], explica: [34, -100, 'abierta', 120] };
  const PIERNAS = { de_pie: [2, -2, 1], sentado: [4, -4, .3], cuclillas: [16, -30, .72], aire: [10, -28, .9], paso: [14, -22, 1] };

  // ---------- caras (forma, orejas, nariz) ----------
  const CARAS = {
    redonda: 'M350,136 C428,136 478,186 480,262 C482,328 458,380 414,404 C394,414 372,420 350,420 C328,420 306,414 286,404 C242,380 218,328 220,262 C222,186 272,136 350,136Z',
    ovalada: 'M350,132 C424,132 470,184 472,258 C474,326 446,380 404,406 C386,416 368,422 350,422 C332,422 314,416 296,406 C254,380 226,326 228,258 C230,184 276,132 350,132Z',
    juvenil: 'M350,130 C428,130 474,184 476,260 C478,326 452,382 408,408 C390,418 370,424 350,424 C330,424 310,418 292,408 C248,382 222,326 224,260 C226,184 272,130 350,130Z',
    alargada: 'M350,120 C424,120 468,176 470,256 C472,334 448,392 406,420 C388,432 370,438 350,438 C330,438 312,432 294,420 C252,392 228,334 230,256 C232,176 276,120 350,120Z'
  };
  const NARICES = {
    chica: (SK, SK2) => `<path d="M344,290 C340,306 330,314 332,322 C336,330 346,330 350,328 C354,330 364,330 368,322 C370,314 360,306 356,290" fill="${SK}" ${st(4)}/>`,
    media: (SK, SK2) => `<path d="M340,276 C336,298 322,306 322,318 C322,332 338,336 350,334 C362,336 378,332 378,318 C378,306 364,298 360,276" fill="${SK}" ${st(4.5)}/><path d="M334,324 Q342,328 345,322 M355,322 Q358,328 366,324" fill="none" stroke="${SK2}" stroke-width="3.5" stroke-linecap="round"/>`,
    grande: (SK, SK2) => `<path d="M337,266 C333,288 316,298 316,312 C316,328 334,334 350,331 C366,334 384,328 384,312 C384,298 367,288 363,266" fill="${SK}" ${st()}/><path d="M330,322 Q340,326 344,320 M356,320 Q360,326 370,322" fill="none" stroke="${SK2}" stroke-width="4" stroke-linecap="round"/>`
  };

  // ---------- peinados: [atrás de la cara, encima de la cara] ----------
  function peinado(c) {
    const P = c.pelo, P2 = c.pelo2;
    switch (c.peinado) {
      case 'chongo': return [
        `<circle cx="350" cy="104" r="60" fill="${P}" ${st()}/><path d="M306,92 C320,70 380,70 394,92" fill="none" stroke="${P2}" stroke-width="6" stroke-linecap="round"/><path d="M318,118 C334,104 366,104 382,118" fill="none" stroke="${P2}" stroke-width="5" stroke-linecap="round"/><rect x="380" y="58" width="44" height="9" rx="4" fill="#8E3B46" transform="rotate(-30 400 62)" ${st(3)}/>
         <path d="M222,300 C210,240 214,180 250,150 L262,300Z M478,300 C490,240 486,180 450,150 L438,300Z" fill="${P}" ${st()}/>`,
        `<path d="M224,262 C220,196 256,140 350,138 C444,140 480,196 476,262 C462,226 440,204 408,194 C388,188 368,184 350,186 C332,184 300,190 280,200 C252,214 234,236 224,262Z" fill="${P}" ${st()}/><path d="M270,196 C300,176 330,170 352,172 M352,172 C380,170 414,180 440,200 M250,232 C262,214 280,204 296,198" fill="none" stroke="${P2}" stroke-width="5" stroke-linecap="round"/>`];
      case 'despeinado': return [
        `<path d="M226,300 C214,240 216,186 244,156 L256,300Z M474,300 C486,240 484,186 456,156 L444,300Z" fill="${P}" ${st()}/>`,
        `<path d="M222,250 C214,186 240,138 290,118 L284,92 L318,110 L324,74 L350,104 L372,70 L384,106 L420,84 L416,118 C462,140 488,190 478,250 C470,222 452,202 428,190 C440,214 436,230 428,238 C414,214 392,200 366,196 C372,212 368,224 360,230 C344,208 316,198 290,200 C270,206 252,220 240,238 C234,244 228,248 222,250Z" fill="${P}" ${st()}/><path d="M300,140 C320,124 346,118 370,122 M392,132 C412,138 428,150 440,166" fill="none" stroke="#4A403B" stroke-width="5" stroke-linecap="round"/>`];
      case 'cola': return [
        `<path d="M448,150 C500,150 528,210 520,290 C514,360 500,420 476,470 C470,430 474,380 472,330 C470,260 462,200 440,168Z" fill="${P}" ${st()}/><path d="M486,200 C500,260 498,340 486,420" fill="none" stroke="${P2}" stroke-width="5" stroke-linecap="round"/>
         <path d="M226,300 C216,240 220,184 252,152 L262,300Z M474,300 C484,240 480,184 448,152 L438,300Z" fill="${P}" ${st()}/>`,
        `<path d="M226,262 C220,190 262,134 350,132 C438,134 480,190 474,262 C464,228 440,200 404,190 C384,184 366,182 350,190 C334,182 316,184 296,190 C260,200 236,228 226,262Z" fill="${P}" ${st()}/><path d="M350,140 L350,188 M300,156 C286,170 272,190 262,214 M400,156 C414,170 428,190 438,214" fill="none" stroke="${P2}" stroke-width="5" stroke-linecap="round"/>
         <rect x="434" y="150" width="30" height="22" rx="8" fill="#FD4E57" transform="rotate(28 449 161)" ${st(3.5)}/>`];
      case 'corto': return [
        `<path d="M228,296 C218,240 222,188 252,160 L262,296Z M472,296 C482,240 478,188 448,160 L438,296Z" fill="${P}" ${st()}/>`,
        `<path d="M232,250 C226,190 262,146 320,138 L380,138 C438,146 474,190 468,250 C458,226 440,212 420,206 C400,200 380,198 350,198 C320,198 300,200 280,206 C260,212 242,226 232,250Z" fill="${P}" ${st()}/>`];
    }
    return ['', ''];
  }

  // sombrero de palma (encima de todo)
  const SOMBRERO = `<ellipse cx="350" cy="168" rx="236" ry="46" fill="#E5C27A" ${st()}/><path d="M128,170 C170,200 530,200 572,170" fill="none" stroke="#C9A35C" stroke-width="6"/>
    <path d="M250,160 C246,90 280,54 350,54 C420,54 454,90 450,160 C420,172 280,172 250,160Z" fill="#EBCB86" ${st()}/><path d="M252,138 C300,150 400,150 448,138 L450,160 C420,172 280,172 250,160Z" fill="#7A3E2B" ${st(4)}/>
    ${Array.from({ length: 7 }, (_, i) => `<path d="M${274 + i * 26},${70 + Math.abs(i - 3) * 6} L${270 + i * 27},138" stroke="#C9A35C" stroke-width="3"/>`).join('')}`;

  window.Persona = function (parent, quien, extra = {}) {
    const c = Object.assign({}, typeof quien === 'string' ? ELENCO[quien] : quien, extra);
    const SK = c.piel, SK2 = c.piel2, [XI, XD] = c.hombros || [215, 485];
    const root = document.createElementNS(NS, 'g'); parent.appendChild(root);
    const body = document.createElementNS(NS, 'g'); body.setAttribute('transform', 'translate(-350 -1400)'); root.appendChild(body);
    const falda = !!c.falda;
    // cuerpo: sombra, cadera/pantalón (o falda), piernas, cuello y torso
    const cadera = falda ? '' : `<path d="M222,830 L478,830 C486,880 484,930 472,966 C420,992 280,992 228,966 C216,930 214,880 222,830Z" fill="${c.pantalon}" ${st()}/>`;
    const cuello = `<path d="M314,380 L316,452 L384,452 L386,380Z" fill="${SK}" ${st()}/><path d="M316,392 C332,412 368,412 384,392 L384,420 C368,432 332,432 316,420Z" fill="${SK2}"/>`;
    const T = TORSOS[c.cuerpo] || TORSOS.medio;
    let ropa = `<path d="${T}" fill="${c.torso}" ${st()}/>`;
    if (c.cuerpo === 'redonda') ropa += `<path d="M470,480 C498,540 506,610 504,664 C502,740 484,792 466,828 C480,760 486,690 480,620 C476,560 470,520 456,486Z" fill="${c.torso2}"/>`;
    else ropa += `<path d="M462,476 C482,530 478,580 472,610 C480,680 482,760 476,836 L456,840 C464,760 462,680 452,610 C462,560 466,516 462,476Z" fill="${c.torso2}"/>`;
    // detalles de la ropa
    if (c.cuello === 'vestido') ropa += `<path d="M318,438 L350,500 L382,438Z" fill="${c.falda}" ${st(4)}/>${[540, 610, 680, 750].map(y => `<circle cx="350" cy="${y}" r="10" fill="${c.botones}" ${st(3.5)}/>`).join('')}<path d="M350,500 L350,830" stroke="${c.torso2}" stroke-width="5"/>`;
    if (c.cuello === 'capucha') ropa += `<path d="M290,440 C280,410 300,392 350,392 C400,392 420,410 410,440 C390,460 310,460 290,440Z" fill="${c.torso2}" ${st(4.5)}/><path d="M330,452 L326,560 M370,452 L374,560" stroke="#F3F6FB" stroke-width="6" stroke-linecap="round"/><circle cx="326" cy="566" r="7" fill="#F3F6FB" ${st(3)}/><circle cx="374" cy="566" r="7" fill="#F3F6FB" ${st(3)}/>
      <path d="M262,660 L438,660 L428,760 L272,760Z" fill="${c.torso2}" ${st(4)}/><path d="M262,780 L438,780" stroke="${c.detalle}" stroke-width="10"/>`;
    if (c.cuello === 'polo') ropa += `<path d="M304,438 L350,470 L396,438 L410,452 L380,486 L350,470 L320,486 L290,452Z" fill="${c.torso2}" ${st(4)}/><path d="M350,470 L350,560" stroke="${c.torso2}" stroke-width="5"/><circle cx="350" cy="510" r="6" fill="#fff" ${st(2.5)}/><circle cx="350" cy="540" r="6" fill="#fff" ${st(2.5)}/>
      <g transform="translate(392 646)"><rect x="-58" y="-24" width="116" height="48" rx="8" fill="#fff" ${st(3.5)}/><rect x="-58" y="-24" width="116" height="14" rx="6" fill="#FD4E57"/><text x="0" y="8" font-size="19" font-weight="800" fill="#17295A" text-anchor="middle" dominant-baseline="middle" font-family="Inter,sans-serif">${c.gafete || ''}</text></g>
      <g transform="translate(300 646)"><circle r="18" fill="#fff" ${st(3.5)}/><rect x="-5" y="-12" width="10" height="24" rx="2" fill="#FD4E57"/><rect x="-12" y="-5" width="24" height="10" rx="2" fill="#FD4E57"/></g>`;
    if (c.cuello === 'guayabera') ropa += `<path d="M312,438 L350,480 L388,438 L402,450 L350,500 L298,450Z" fill="${c.torso2}" ${st(4)}/><path d="M350,490 L350,836" stroke="${c.torso2}" stroke-width="4"/>${[530, 600, 670, 740].map(y => `<circle cx="350" cy="${y}" r="6" fill="#fff" ${st(2.5)}/>`).join('')}
      <path d="M290,470 L290,700 M410,470 L410,700 M270,480 L270,690 M430,480 L430,690" stroke="${c.torso2}" stroke-width="4"/><rect x="250" y="700" width="70" height="60" rx="6" fill="${c.torso}" ${st(4)}/><rect x="380" y="700" width="70" height="60" rx="6" fill="${c.torso}" ${st(4)}/>`;
    const faldaSvg = falda ? `<path d="M220,800 L480,800 C500,900 520,1010 532,1120 C430,1146 270,1146 168,1120 C180,1010 200,900 220,800Z" fill="${c.falda}" ${st()}/><path d="M480,800 C500,900 520,1010 532,1120 C512,1126 500,1128 484,1130 C480,1020 468,900 452,800Z" fill="${c.falda2}"/>
      ${[[260, 880], [330, 940], [420, 900], [250, 1020], [360, 1060], [460, 1010], [300, 1100], [410, 1100]].map(([x, y]) => `<g transform="translate(${x} ${y})"><circle r="9" fill="#fff"/><circle cx="-12" cy="0" r="7" fill="#F8D6E0"/><circle cx="12" cy="0" r="7" fill="#F8D6E0"/><circle cx="0" cy="-12" r="7" fill="#F8D6E0"/><circle cx="0" cy="12" r="7" fill="#F8D6E0"/><circle r="5" fill="#F2C14E"/></g>`).join('')}` : '';
    body.innerHTML = `<ellipse class="sombra" cx="350" cy="1394" rx="230" ry="22" fill="#000" opacity=".12"/>${cadera}
      <g class="pierna-izq"></g><g class="pierna-der"></g>${faldaSvg}${cuello}${ropa}<g class="cabeza"></g>`;
    const head = body.querySelector('.cabeza'), legs = [body.querySelector('.pierna-izq'), body.querySelector('.pierna-der')];
    // piernas (con medias si lleva falda)
    const PA = falda ? c.piernas : c.pantalon, PA2 = falda ? c.piernas : c.pantalon2, ancho = falda ? .62 : (c.cuerpo === 'flaco' ? .86 : 1);
    const zap = c.suela ? `<path d="M-60,-10 L46,-10 C52,4 54,20 50,32 L-92,32 C-96,12 -84,-4 -60,-10Z" fill="${c.zapato}" ${st()}/><path d="M-92,22 L50,22" stroke="${c.suela}" stroke-width="10"/><path d="M-50,-2 L-20,-2 M-40,8 L-10,8" stroke="${c.suela}" stroke-width="4" stroke-linecap="round"/>`
      : `<path d="M-60,-10 L46,-10 C52,4 54,20 50,32 L-92,32 C-96,12 -84,-4 -60,-10Z" fill="${c.zapato}" ${st()}/><path d="M-90,23 L50,23" stroke="#2E2E2E" stroke-width="9"/>`;
    legs.forEach((L, i) => {
      L.setAttribute('transform', `translate(${i ? 410 : 290} 905) scale(${i ? -1 : 1} 1)`);
      L.innerHTML = `<g class="cad"><g class="pan" transform="translate(0 230)"><g transform="scale(${ancho} 1)"><path d="M-52,-14 L52,-14 C52,70 50,150 48,226 L-48,226 C-50,150 -52,70 -52,-14Z" fill="${PA}" ${st()}/>${falda ? '' : `<path d="M-4,8 L-4,214" stroke="${PA2}" stroke-width="4" stroke-linecap="round"/>`}</g>
          <g class="zap" transform="translate(0 226)">${zap}</g></g>
        <g class="mus"><g transform="scale(${ancho} 1)"><path d="M-60,-50 C-60,-104 60,-104 60,-50 C62,40 58,150 52,236 L-52,236 C-58,150 -62,40 -60,-50Z" fill="${PA}" ${st()}/>${falda ? '' : `<path d="M34,-60 C38,40 36,150 30,234 L50,234 C56,150 60,40 58,-50Z" fill="${PA2}"/>`}</g></g></g>`;
    });
    // brazos
    const manos = MANOS(SK, SK2), larga = c.manga === 'larga';
    function brazo(lado) {
      const g = document.createElementNS(NS, 'g'), ma = larga ? c.torso : SK, ma2 = larga ? c.torso2 : SK2;
      g.innerHTML = `<g class="sup"><path d="M-32,100 L-30,196 L30,196 L32,100Z" fill="${ma}" ${st()}/>
          <g class="ant" transform="translate(0 185)">
            <path d="M-31,-14 C-33,60 -28,120 -25,178 L25,178 C28,120 33,60 31,-14 C22,-26 -22,-26 -31,-14Z" fill="${ma}" ${st()}/>
            <path d="M8,10 C12,60 12,120 10,170" fill="none" stroke="${ma2}" stroke-width="10" stroke-linecap="round" opacity=".55"/>
            ${larga ? `<rect x="-29" y="150" width="58" height="30" rx="8" fill="${c.puno}" ${st(4)}/>` : ''}
            <g class="mano" transform="translate(0 175)">${Object.entries(manos).map(([k, v]) => `<g data-m="${k}" style="display:none">${v}</g>`).join('')}</g>
          </g>
          ${larga ? `<path d="M-40,-30 C-42,40 -38,96 -34,130 L34,130 C38,96 42,40 40,-30 C26,-42 -26,-42 -40,-30Z" fill="${c.torso}" ${st()}/><path d="M16,-34 C28,20 30,80 28,126 L34,130 C38,96 42,40 40,-30 C34,-34 26,-36 16,-34Z" fill="${c.torso2}"/>`
            : `<path d="M-50,-30 C-53,40 -48,92 -45,124 L45,124 C48,92 53,40 50,-30 C32,-44 -32,-44 -50,-30Z" fill="${c.torso}" ${st()}/><path d="M22,-30 C34,20 36,80 34,120 L45,124 C48,92 53,40 50,-30 C42,-36 32,-38 22,-30Z" fill="${c.torso2}"/>`}
          ${larga ? '' : `<path d="M-47,104 L47,104 L45,124 L-45,124Z" fill="${c.torso2}" ${st(4)}/>`}</g>`;
      return g;
    }
    const arms = [brazo(1), brazo(-1)]; body.appendChild(arms[0]); body.appendChild(arms[1]);
    // cabeza
    const [pAtras, pFrente] = peinado(c);
    const oreja = (x, d) => `<path d="M${x},262 C${x - 4 * d},236 ${x + 6 * d},226 ${x + 20 * d},232 C${x + 32 * d},238 ${x + 36 * d},262 ${x + 32 * d},290 C${x + 29 * d},312 ${x + 14 * d},322 ${x + 4 * d},312 C${x - 4 * d},304 ${x + 2 * d},286 ${x},262Z" fill="${SK}" ${st()}/>`;
    const aretes = c.aretes === 'perla' ? `<circle cx="214" cy="322" r="9" fill="#F7F3EA" ${st(3)}/><circle cx="486" cy="322" r="9" fill="#F7F3EA" ${st(3)}/>`
      : c.aretes === 'aro' ? `<circle cx="212" cy="330" r="17" fill="none" stroke="#E2B13C" stroke-width="5"/><circle cx="488" cy="330" r="17" fill="none" stroke="#E2B13C" stroke-width="5"/>` : '';
    const cara = CARAS[c.cara] || CARAS.juvenil;
    head.innerHTML = `${pAtras}${oreja(200, 1)}${oreja(500, -1)}${aretes}
      <path d="${cara}" fill="${SK}" ${st()}/>
      <path d="M452,190 C474,230 478,300 456,352 C440,384 418,400 398,410 C428,380 452,330 452,270 C452,240 450,214 452,190Z" fill="${SK2}" opacity=".55"/>
      ${c.arrugas ? `<path d="M300,186 Q350,176 400,186 M310,200 Q350,192 390,200" fill="none" stroke="${SK2}" stroke-width="3.5" stroke-linecap="round"/><path d="M292,330 C286,350 288,372 300,388 M408,330 C414,350 412,372 400,388" fill="none" stroke="${SK2}" stroke-width="4" stroke-linecap="round"/>` : ''}
      <ellipse cx="283" cy="316" rx="26" ry="13" fill="#E58F7A" opacity="${(c.chapas ?? .3).toFixed(2)}"/><ellipse cx="417" cy="316" rx="26" ry="13" fill="#E58F7A" opacity="${(c.chapas ?? .3).toFixed(2)}"/>
      ${pFrente}<g class="cejas"></g><g class="ojos"></g>
      ${c.lentes ? `<g fill="#DFF3FF" fill-opacity=".25" stroke="${c.lentes}" stroke-width="7"><circle cx="302" cy="264" r="38"/><circle cx="398" cy="264" r="38"/></g><path d="M340,262 Q350,252 360,262" fill="none" stroke="${c.lentes}" stroke-width="6"/><path d="M264,258 L228,250 M436,258 L472,250" stroke="${c.lentes}" stroke-width="6" stroke-linecap="round"/>` : ''}
      ${(NARICES[c.nariz] || NARICES.media)(SK, SK2)}
      <g class="boca"></g>
      ${c.candado ? `<path fill-rule="evenodd" d="M298,350 C310,330 338,328 350,334 C362,328 390,330 402,350 C408,384 402,418 382,436 C366,450 334,450 318,436 C298,418 292,384 298,350Z M314,368 C316,352 336,348 350,352 C364,348 384,352 386,368 C388,390 372,406 350,406 C328,406 312,390 314,368Z" fill="${c.candado}" ${st(4)}/><path d="M318,346 C330,340 342,340 350,344 M382,346 C370,340 358,340 350,344 M324,420 C340,430 360,430 376,420" fill="none" stroke="#C9C9C9" stroke-width="3.5" stroke-linecap="round"/>` : ''}
      ${c.sombrero ? SOMBRERO : ''}`;
    const H = sel => head.querySelector(sel);
    const IRIS = '#4A3426';
    const ojo = (cx, cy, k, lado) => {
      const pest = c.pestanas ? `<path d="M${cx + 18 * lado},${cy - 12} l${8 * lado},-8 M${cx + 22 * lado},${cy - 5} l${10 * lado},-4" stroke="${OL}" stroke-width="4" stroke-linecap="round"/>` : '';
      if (k === 'abiertos' || k === 'medio') {
        let s = `<ellipse cx="${cx}" cy="${cy}" rx="20" ry="17" fill="#fff" ${st(4)}/><circle cx="${cx + 1}" cy="${cy + 2}" r="11" fill="${IRIS}"/><circle cx="${cx + 1}" cy="${cy + 2}" r="5.5" fill="#1E1E1E"/><circle cx="${cx + 5}" cy="${cy - 2}" r="3.4" fill="#fff"/>`;
        if (k === 'medio') s += `<path d="M${cx - 23},${cy - 20} L${cx + 23},${cy - 20} L${cx + 23},${cy + 1} Q${cx},${cy + 4} ${cx - 23},${cy + 1}Z" fill="${SK}"/><path d="M${cx - 20},${cy + 1} Q${cx},${cy + 4} ${cx + 20},${cy + 1}" fill="none" ${st(4.5)}/>`;
        else s += `<path d="M${cx - 21},${cy - 4} Q${cx},${cy - 22} ${cx + 21},${cy - 4}" fill="none" ${st(5.5)}/>` + pest;
        return s;
      }
      if (k === 'sorpresa') return `<ellipse cx="${cx}" cy="${cy - 2}" rx="23" ry="21" fill="#fff" ${st(4)}/><circle cx="${cx}" cy="${cy}" r="6" fill="#1E1E1E"/>` + pest;
      if (k === 'feliz') return `<path d="M${cx - 19},${cy + 6} Q${cx},${cy - 14} ${cx + 19},${cy + 6}" fill="none" ${st(5.5)}/>`;
      if (k === 'dolor') return `<path d="M${cx + 15 * lado},${cy - 12} L${cx - 11 * lado},${cy} L${cx + 15 * lado},${cy + 12}" fill="none" ${st(5.5)}/>`;
      if (k === 'molesto') return `<ellipse cx="${cx}" cy="${cy + 4}" rx="18" ry="11" fill="#fff" ${st(4)}/><circle cx="${cx + 1}" cy="${cy + 5}" r="7" fill="${IRIS}"/><path d="M${cx - 22},${cy - 2} L${cx + 22},${cy - 2}" ${st(6)}/>`;
      return `<path d="M${cx - 19},${cy} Q${cx},${cy + 10} ${cx + 19},${cy}" fill="none" ${st(5.5)}/>`;   // cerrados
    };
    const CEJAS = { normal: [[0, 0], [0, 0]], dolor: [[-6, -16], [-6, 16]], arriba: [[-14, -6], [-14, 6]], alegre: [[-8, -4], [-8, 4]], duda: [[-14, -6], [2, 0]], serio: [[6, 8], [6, -8]] };
    const grueso = c.peinado === 'corto' ? 1.15 : c.pestanas ? .62 : .85;
    const ceja = (cx, cy, dy, rot, lado) => `<g transform="translate(${cx} ${cy + dy}) rotate(${rot}) scale(1 ${grueso})"><path d="M${-38 * lado},8 C${-28 * lado},-10 ${10 * lado},-16 ${38 * lado},-4 C${40 * lado},4 ${36 * lado},8 ${30 * lado},8 C${8 * lado},0 ${-18 * lado},2 ${-34 * lado},14 C${-40 * lado},16 ${-42 * lado},12 ${-38 * lado},8Z" fill="${c.cejas}" ${st(3.5)}/></g>`;
    // bocas (sin bigote quedan un poco más arriba); habla1..3 son las aperturas al hablar
    const L = c.boca === 'labios' ? c.labios : null, dy = -16;
    const BOCAS = {
      cerrada: L ? `<path d="M318,374 Q334,368 350,372 Q366,368 382,374 Q366,390 350,390 Q334,390 318,374Z" fill="${L}" ${st(3.5)}/><path d="M320,375 Q350,381 380,375" fill="none" stroke="${OL}" stroke-width="3"/>` : `<path d="M318,374 Q350,392 382,374" fill="none" ${st(4.5)}/>`,
      sonrisa: `<path d="M312,368 Q350,372 388,368 Q382,410 350,412 Q318,410 312,368Z" fill="#6A2E2E" ${st(L ? 4 : 4.5)}${L ? ` stroke="${L}"` : ''}/><path d="M318,370 Q350,374 382,370 L380,382 Q350,386 320,382Z" fill="#fff"/><path d="M330,402 Q350,392 370,402 Q350,412 330,402Z" fill="#E07A7A"/>`,
      o: `<ellipse cx="350" cy="384" rx="16" ry="20" fill="#6A2E2E" ${st(4.5)}/><path d="M338,396 Q350,390 362,396 Q350,404 338,396Z" fill="#E07A7A"/>`,
      dolor: `<path d="M308,366 L392,366 Q398,390 384,400 L316,400 Q302,390 308,366Z" fill="#fff" ${st(4.5)}/><path d="M311,383 L389,383 M328,366 L328,400 M350,366 L350,400 M372,366 L372,400" stroke="${OL}" stroke-width="3"/>`,
      ondulada: `<path d="M310,384 q10,-11 20,0 t20,0 t20,0 t20,0" fill="none" ${st(4.5)}/>`,
      grito: `<path d="M298,362 Q350,366 402,362 Q396,440 350,444 Q304,440 298,362Z" fill="#6A2E2E" ${st(4.5)}/><path d="M306,364 Q350,368 394,364 L392,378 Q350,382 308,378Z" fill="#fff"/><path d="M318,428 Q350,406 382,428 Q350,448 318,428Z" fill="#E07A7A"/>`,
      molesta: `<path d="M322,386 Q350,374 378,386" fill="none" ${st(4.5)}/>`,
      habla1: `<path d="M326,374 Q350,370 374,374 Q370,392 350,394 Q330,392 326,374Z" fill="#6A2E2E" ${st(4)}/><path d="M330,375 Q350,378 370,375 L368,381 Q350,383 332,381Z" fill="#fff"/>`,
      habla2: `<path d="M320,370 Q350,368 380,370 Q376,402 350,404 Q324,402 320,370Z" fill="#6A2E2E" ${st(4.5)}/><path d="M324,371 Q350,374 376,371 L374,380 Q350,383 326,380Z" fill="#fff"/><path d="M334,396 Q350,388 366,396 Q350,404 334,396Z" fill="#E07A7A"/>`,
      habla3: `<path d="M314,366 Q350,366 386,366 Q382,416 350,420 Q318,416 314,366Z" fill="#6A2E2E" ${st(4.5)}/><path d="M318,367 Q350,370 382,367 L380,378 Q350,382 320,378Z" fill="#fff"/><path d="M330,408 Q350,394 370,408 Q350,420 330,408Z" fill="#E07A7A"/>`
    };
    const HABLA = ['cerrada', 'habla1', 'habla2', 'habla3', 'grito'];
    const cache = {}, set = (k, v, f) => { if (cache[k] !== v) { cache[k] = v; f(v); } };
    function ponBrazo(i, spec, wig = 0) {
      const [s, e, m, h] = typeof spec === 'string' ? BRAZOS[spec] : spec;
      const a = arms[i], X = i ? XD : XI;
      a.setAttribute('transform', `translate(${X} 478) scale(${i ? -1 : 1} 1)`);
      a.querySelector('.sup').setAttribute('transform', `rotate(${(s + wig).toFixed(2)})`);
      a.querySelector('.ant').setAttribute('transform', `translate(0 185) rotate(${e.toFixed(2)})`);
      const mano = a.querySelector('.mano'); mano.setAttribute('transform', `translate(0 175) rotate(${(h - s - wig - e).toFixed(2)})${m === 'telefono' && i ? ' scale(-1 1)' : ''}`);
      set('m' + i, m, v => mano.querySelectorAll('[data-m]').forEach(n => n.style.display = n.dataset.m === v ? '' : 'none'));
    }
    function ponPierna(i, spec) {
      const [hh, k, m] = typeof spec === 'string' ? PIERNAS[spec] : spec, Lg = legs[i];
      Lg.querySelector('.cad').setAttribute('transform', `rotate(${hh.toFixed(2)})`);
      Lg.querySelector('.mus').setAttribute('transform', `scale(1 ${(m ?? 1).toFixed(3)})`);
      Lg.querySelector('.pan').setAttribute('transform', `translate(0 ${(230 * (m ?? 1)).toFixed(1)}) rotate(${k.toFixed(2)})`);
    }
    const r = {
      g: root, datos: c,
      // p: { ojos: abiertos|medio|cerrados|feliz|sorpresa|dolor|molesto|guino; cejas: normal|dolor|arriba|alegre|duda|serio;
      //      boca: cerrada|sonrisa|o|dolor|ondulada|grito|molesta; habla: 0..4; izq, der (postura o [hombro, codo, mano, ángulo]);
      //      pIzq, pDer; tilt; wigI, wigD; sombra }
      pose(p = {}) {
        ponBrazo(0, p.izq || 'abajo', p.wigI || 0); ponBrazo(1, p.der || 'abajo', p.wigD || 0);
        const oj = p.ojos || 'abiertos';
        set('ojos', oj, v => H('.ojos').innerHTML = ojo(302, 264, v === 'guino' ? 'abiertos' : v, -1) + ojo(398, 264, v === 'guino' ? 'feliz' : v, 1));
        set('cejas', p.cejas || c.cejasBase || 'normal', v => { const k = CEJAS[v]; H('.cejas').innerHTML = ceja(302, 222, k[0][0], k[0][1], -1) + ceja(398, 222, k[1][0], k[1][1], 1); });
        const b = p.habla > 0 ? HABLA[Math.min(4, Math.round(p.habla))] : (p.boca || 'cerrada');
        set('boca', b, v => { H('.boca').innerHTML = `<g transform="translate(0 ${dy})">${BOCAS[v] || BOCAS.cerrada}</g>`; });
        head.setAttribute('transform', `rotate(${(p.tilt || 0).toFixed(2)} 350 420) translate(350 420) scale(1.14) translate(-350 -420)`);
        ponPierna(0, p.pIzq || 'de_pie'); ponPierna(1, p.pDer || 'de_pie');
        set('sombra', p.sombra !== false, v => body.querySelector('.sombra').style.display = v ? '' : 'none');
        return r;
      },
      mano(i, x = 0, y = 0) { const m = arms[i].querySelector('.mano').getCTM(); return { x: m.a * x + m.c * y + m.e, y: m.b * x + m.d * y + m.f }; },
      cabeza(x = 350, y = 262) { const m = head.getCTM(); return { x: m.a * x + m.c * y + m.e, y: m.b * x + m.d * y + m.f }; },
      placeC(cx, cy, s = 1, o = 1, rot = 0) {
        s *= c.escala || 1;
        root.setAttribute('transform', `translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(${rot.toFixed(2)}) scale(${s.toFixed(4)}) translate(0 520)`);
        root.setAttribute('opacity', Math.max(0, Math.min(1, o)).toFixed(3)); root.style.display = o <= .001 ? 'none' : ''; return r;
      },
      // (x, y) = punto entre los pies; la escala se multiplica por la estatura del personaje (datos.escala)
      place(x, y, s = 1, o = 1, rot = 0) {
        s *= c.escala || 1;
        root.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(2)}) scale(${s.toFixed(4)})`);
        root.setAttribute('opacity', Math.max(0, Math.min(1, o)).toFixed(3)); root.style.display = o <= .001 ? 'none' : ''; return r;
      }
    };
    r.pose();
    return r;
  };
  window.Persona.ELENCO = ELENCO;
  window.Persona.BRAZOS = BRAZOS;
  window.Persona.PIERNAS = PIERNAS;
})();
