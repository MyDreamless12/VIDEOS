// Elenco de apoyo de los anuncios (además de la Doctora Ania y el señor Rodrigo, que está en rodrigo.js):
// doña Lupita, Beto, Camila (con su bebé en brazos), Abraham y Daniela.
// Mismo estilo plano que el señor Rodrigo (contorno #3A3A3A, sombras planas) y la misma estructura: brazos y piernas
// articulados, expresiones y boca para hablar. Medidas de diseño: 700 × 1400 unidades; (x, y) de place() es el punto
// entre los pies. La estatura de cada personaje ya va en su escala (los niños miden dos tercios de un adulto y tienen
// la cabeza más grande, en proporción de caricatura).
// Uso: const p = Persona(svgPadre, 'camila'); p.pose({ ojos, cejas, boca, habla, izq, der, pIzq, pDer, tilt, bebe }).place(x, y, escala);
//   habla: 0..4 (apertura de la boca al hablar; 0 = cerrada) tiene prioridad sobre boca cuando es > 0.
//   bebe (solo Camila): 'dormido' | 'despierto' | 'risa' | 'llora'.
// Persona.ELENCO: datos de cada personaje (descripción, colores y voz de Fish Audio: id, modelo e indicación de actuación sugerida). Persona.DESCARTADOS: los del
// elenco anterior (Beto hipocondriaco, Marisol y don Chema), que ya no se usan; quedan solo para las pruebas de elenco/ e interaccion/.
(() => {
  const NS = 'http://www.w3.org/2000/svg', OL = '#3A3A3A';
  const st = (w = 5) => `stroke="${OL}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

  // ---------- el elenco ----------
  const ELENCO = {
    lupita: {
      nombre: 'Doña Lupita', edad: 'unos 67 años', escala: .9,
      descripcion: 'Esposa del señor Rodrigo. Abuelita cariñosa y mandona: siempre lo manda al doctor («¡ve al doctor, viejo terco!»). Chongo canoso, lentes redondos, suéter morado y vestido de flores.',
      voz: { titulo: 'Señora then', id: '83d6dc7ca1764655a4bcbd79438c4a1c', autor: 'Ale González', modelo: 'drama-3', indicacion: '[warm, sassy grandmother]' },
      piel: '#D9A07A', piel2: '#BF845F', cuerpo: 'redonda', hombros: [222, 478], cara: 'redonda', nariz: 'chica', boca: 'labios', labios: '#B9505F',
      pelo: '#E3E3E8', pelo2: '#B9B9C4', peinado: 'chongo', cejas: '#B9B4AE', pestanas: true, lentes: '#8E3B46', aretes: 'perla', chapas: .5,
      torso: '#7B5EA7', torso2: '#634A8C', cuello: 'vestido', manga: 'larga', puno: '#634A8C', falda: '#2E9C8C', falda2: '#217A6E', estampado: 'flores', piernas: '#E8C7A8', zapato: '#3A2A2A', botones: '#F2C14E'
    },
    beto: {
      nombre: 'Beto', edad: '27 años', escala: 1.03,
      descripcion: 'Joven deportista, alegre y seguro de sí mismo: entrena diario y le gusta cuidarse. Pelo peinado hacia atrás, bigote delgado y piocha, tatuajes en los dos brazos, playera blanca de botones (henley), pants negros y tenis negros. Diseñado con las fotos de referencia del cliente.',
      voz: { titulo: 'Chico entrenador', id: 'c9d3c81cc94c43668ec79c94aa599129', autor: 'Noah Sanchez', modelo: 'drama-3', indicacion: '[upbeat, confident young athlete]' },
      piel: '#C68C62', piel2: '#A9714B', cuerpo: 'atletico', hombros: [200, 500], brazoGrueso: 1.22, cara: 'juvenil', nariz: 'media', boca: 'normal',
      pelo: '#1E1A18', pelo2: '#3A332F', peinado: 'haciaAtras', cejas: '#1E1A18', barba: '#2B2522', tatuajes: true,
      torso: '#F5F4EF', torso2: '#DCDAD2', cuello: 'henley', manga: 'corta', pantalon: '#26272B', pantalon2: '#17181B', jogger: true, zapato: '#1F1F22', suela: '#F3F6FB'
    },
    camila: {
      nombre: 'Camila', edad: 'unos 30 años', escala: .95,
      descripcion: 'Mamá joven, cariñosa y práctica, siempre con su bebé en brazos. Pelo largo ondulado, suéter coral, mezclilla y tenis blancos. Con su bebé aprendió que la salud no tiene horario.',
      voz: { titulo: 'Mujer', id: '5e816f5a0658460b960881a24733c418', autor: 'Juan Meza', modelo: 'drama-3', indicacion: '[calm, low and warm voice, relaxed young mom, gentle smile]' },
      piel: '#CF9670', piel2: '#B27A55', cuerpo: 'esbelta', hombros: [244, 456], cara: 'ovalada', nariz: 'chica', boca: 'labios', labios: '#B9505F',
      pelo: '#3B2620', pelo2: '#5A3A2E', peinado: 'largo', cejas: '#3A2A22', pestanas: true, aretes: 'aro', chapas: .35,
      torso: '#F28B82', torso2: '#D96B63', cuello: 'redondo', manga: 'larga', puno: '#D96B63', pantalon: '#4A6FA5', pantalon2: '#3B5A88', zapato: '#F3F6FB', suela: '#C9D3E3',
      bebe: true, brazosBase: ['cargar', 'abrazar']
    },
    abraham: {
      nombre: 'Abraham', edad: '6 años', escala: .66, nino: true,
      descripcion: 'Niño de 6 años, curioso e inquieto: quiere ser doctor como la doctora Ania. Pelo negro con remolino, playera roja con estrella, shorts azul marino y tenis azules.',
      voz: { titulo: 'Niño', id: '0ceefea94f784627b6aa3925c4efa87a', autor: 'Sandy Navarrete Aravena', modelo: 'drama-3', indicacion: '[excited little boy]' },
      piel: '#C98A5E', piel2: '#AD7149', cuerpo: 'nino', hombros: [238, 462], cara: 'nino', nariz: 'chica', boca: 'normal', chapas: .45,
      pelo: '#1E1A18', pelo2: '#3A332F', peinado: 'nino', cejas: '#2B2522',
      torso: '#E2504A', torso2: '#C03E39', cuello: 'redondo', estampado: 'estrella', manga: 'corta', pantalon: '#2E4A7D', pantalon2: '#243C66', short: true, calcetas: '#FFFFFF', zapato: '#3D7DD8', suela: '#F3F6FB'
    },
    daniela: {
      nombre: 'Daniela', edad: '6 años', escala: .64, nino: true,
      descripcion: 'Niña de 6 años, alegre y platicadora; le encanta dibujar gatitos y su favorita es la doctora Ania. Dos coletas con moños, vestido rosa de lunares, calcetas blancas y zapatos rojos.',
      voz: { titulo: 'niña', id: '2162dc7e8297481284a13b20290fbe34', autor: 'MANUE RIQUELME', modelo: 'drama-3', indicacion: '[cheerful, chatty little girl]' },
      piel: '#D7A07A', piel2: '#BC845E', cuerpo: 'nino', hombros: [240, 460], cara: 'nino', nariz: 'chica', boca: 'normal', chapas: .5,
      pelo: '#4A2E22', pelo2: '#33201A', peinado: 'coletas', cejas: '#3A2A22', pestanas: true, mono: '#F06CA8',
      torso: '#F49AC1', torso2: '#DB7AA6', cuello: 'cuellito', manga: 'corta', falda: '#F49AC1', falda2: '#DB7AA6', estampado: 'lunares', piernas: '#D7A07A', calcetas: '#FFFFFF', zapato: '#D9434B'
    }
  };
  // elenco anterior (3 de diciembre de 2026), descartado por el cliente; se conserva para las pruebas de elenco/ e interaccion/
  const DESCARTADOS = {
    beto_hipocondriaco: {
      nombre: 'Beto (hipocondriaco, descartado)', edad: '24 años', escala: 1.02,
      voz: { titulo: 'Mexicano', id: '64442e2752c2426382fed81d2611ba37', autor: 'Zss Ss' },
      piel: '#C98A5E', piel2: '#AD7149', cuerpo: 'flaco', hombros: [220, 480], cara: 'juvenil', nariz: 'media', boca: 'normal',
      pelo: '#2B2522', pelo2: '#16110F', peinado: 'despeinado', cejas: '#2B2522',
      torso: '#8C9BB0', torso2: '#6F7E94', cuello: 'capucha', manga: 'larga', puno: '#6F7E94', pantalon: '#3A5A8C', pantalon2: '#2D4870', zapato: '#F3F6FB', suela: '#FD4E57', detalle: '#FD4E57'
    },
    marisol: {
      nombre: 'Marisol (descartada)', edad: 'unos 32 años', escala: .96,
      voz: { titulo: 'Mexicana', id: 'bd1f6e82a75b4281b79d8a2e446086a5', autor: 'Mary Burg' },
      piel: '#C68A5E', piel2: '#A96F47', cuerpo: 'esbelta', hombros: [244, 456], cara: 'ovalada', nariz: 'chica', boca: 'labios', labios: '#B84A5C',
      pelo: '#4A2E22', pelo2: '#33201A', peinado: 'cola', cejas: '#3A2A22', pestanas: true, aretes: 'aro',
      torso: '#245AA7', torso2: '#1C4A8C', cuello: 'polo', manga: 'corta', pantalon: '#1B2A4E', pantalon2: '#121D38', zapato: '#F3F6FB', gafete: 'Marisol'
    },
    chema: {
      nombre: 'Don Chema (descartado)', edad: 'unos 70 años', escala: 1.06,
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
    redonda: 'M216,472 C248,450 300,440 330,438 L370,438 C400,440 452,450 484,472 C504,520 516,600 516,664 C516,744 496,800 472,836 C412,856 288,856 228,836 C204,800 184,744 184,664 C184,600 196,520 216,472Z',
    // hombros anchos y cintura angosta (en «V»)
    atletico: 'M192,462 C222,442 278,434 314,432 L386,432 C422,434 478,442 508,462 C522,510 512,560 494,600 C478,650 462,700 456,750 C454,790 458,816 460,840 C420,852 280,852 240,840 C242,816 246,790 244,750 C238,700 222,650 206,600 C188,560 178,510 192,462Z',
    // niño: tronco parejo, sin cintura
    nino: 'M236,466 C258,450 296,442 320,440 L380,440 C404,442 442,450 464,466 C474,520 470,600 468,680 C468,760 470,800 470,836 C420,850 280,850 230,836 C230,800 232,760 232,680 C230,600 226,520 236,466Z'
  };
  const BRAZOS = {
    abajo: [10, -8, 'abierta', 8], saludo: [100, 72, 'abierta', 182], pulgar: [28, -122, 'pulgar', 0], cadera: [42, -84, 'puno', -40], telefono: [24, -118, 'telefono', 0],
    mostrar: [70, -60, 'abierta', 30], jarra: [40, -96, 'puno', -50], explica: [34, -100, 'abierta', 120],
    cargar: [12, -96, 'abierta', -76],           // Camila: el antebrazo cruza por debajo del bebé y lo sostiene
    abrazar: [4, -84, 'abierta', -66],           // Camila: el otro antebrazo cruza por debajo del bebé (lo acuna con los dos brazos)
    musculo: [92, 100, 'puno', 180],             // Beto: saca músculo (brazo de lado y antebrazo hacia arriba)
    punos: [30, -150, 'puno', -60]               // Beto: puños al frente, listo para entrenar
  };
  const PIERNAS = { de_pie: [2, -2, 1], sentado: [4, -4, .3], cuclillas: [16, -30, .72], aire: [10, -28, .9], paso: [14, -22, 1] };

  // ---------- caras (forma, orejas, nariz) ----------
  const CARAS = {
    redonda: 'M350,136 C428,136 478,186 480,262 C482,328 458,380 414,404 C394,414 372,420 350,420 C328,420 306,414 286,404 C242,380 218,328 220,262 C222,186 272,136 350,136Z',
    ovalada: 'M350,132 C424,132 470,184 472,258 C474,326 446,380 404,406 C386,416 368,422 350,422 C332,422 314,416 296,406 C254,380 226,326 228,258 C230,184 276,132 350,132Z',
    juvenil: 'M350,130 C428,130 474,184 476,260 C478,326 452,382 408,408 C390,418 370,424 350,424 C330,424 310,418 292,408 C248,382 222,326 224,260 C226,184 272,130 350,130Z',
    alargada: 'M350,120 C424,120 468,176 470,256 C472,334 448,392 406,420 C388,432 370,438 350,438 C330,438 312,432 294,420 C252,392 228,334 230,256 C232,176 276,120 350,120Z',
    // niño: cara redonda y cachetona
    nino: 'M350,128 C434,128 482,184 484,262 C486,330 462,382 416,404 C396,414 374,418 350,418 C326,418 304,414 284,404 C238,382 214,330 216,262 C218,184 266,128 350,128Z'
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
      // Beto: peinado hacia atrás con volumen arriba y los lados cortos (como en las fotos de referencia)
      case 'haciaAtras': return [
        `<path d="M226,286 C216,232 222,186 250,160 L260,286Z M474,286 C484,232 478,186 450,160 L440,286Z" fill="${P}" opacity=".55" ${st(4)}/>`,
        `<path d="M226,236 C218,176 248,120 312,100 C352,88 398,92 432,110 C470,132 484,180 476,236 C468,212 456,196 440,186 C430,170 412,160 392,156 C372,152 352,152 330,154 C300,158 272,168 254,186 C240,200 232,216 226,236Z" fill="${P}" ${st()}/>
         <path d="M268,150 C300,124 352,114 404,124 M262,176 C300,150 350,142 410,148 M300,118 C330,104 374,102 410,112" fill="none" stroke="${P2}" stroke-width="5" stroke-linecap="round"/>`];
      // Camila: pelo largo ondulado y suelto, cae sobre los hombros
      case 'largo': return [
        `<path d="M232,190 C190,230 188,330 200,420 C208,480 190,520 206,560 C240,580 266,548 262,500 C258,440 262,360 268,300Z" fill="${P}" ${st()}/><path d="M468,190 C510,230 512,330 500,420 C492,480 510,520 494,560 C460,580 434,548 438,500 C442,440 438,360 432,300Z" fill="${P}" ${st()}/>
         <path d="M222,330 C214,380 226,430 220,480 M478,330 C486,380 474,430 480,480" fill="none" stroke="${P2}" stroke-width="5" stroke-linecap="round"/>`,
        `<path d="M224,272 C214,196 258,132 350,128 C442,132 486,196 476,272 C470,236 454,210 430,196 C414,226 380,236 352,232 C366,214 368,200 362,186 C330,206 296,214 266,206 C246,222 232,244 224,272Z" fill="${P}" ${st()}/><path d="M300,150 C330,138 372,136 410,148 M276,176 C292,196 304,206 320,210" fill="none" stroke="${P2}" stroke-width="5" stroke-linecap="round"/>`];
      // Abraham: pelo corto con remolino
      case 'nino': return [
        `<path d="M220,286 C210,232 216,184 246,156 L256,286Z M480,286 C490,232 484,184 454,156 L444,286Z" fill="${P}" ${st()}/>`,
        `<path d="M220,248 C212,184 250,132 312,118 C340,110 372,110 404,118 C462,134 492,184 482,248 C474,224 460,206 440,196 C436,212 426,222 414,226 C412,210 404,198 392,192 C384,206 370,214 356,216 C356,202 350,190 340,184 C326,196 304,204 282,204 C258,208 236,224 220,248Z" fill="${P}" ${st()}/>
         <path d="M350,118 C340,92 356,74 378,78 C364,84 360,96 366,110" fill="${P}" ${st(4.5)}/><path d="M300,140 C320,130 344,126 368,128" fill="none" stroke="${P2}" stroke-width="5" stroke-linecap="round"/>`];
      // Daniela: fleco y dos coletas con moños
      case 'coletas': return [
        `<g><path d="M228,210 C180,206 150,250 160,320 C168,370 190,410 214,430 C214,390 212,340 226,290Z" fill="${P}" ${st()}/><path d="M472,210 C520,206 550,250 540,320 C532,370 510,410 486,430 C486,390 488,340 474,290Z" fill="${P}" ${st()}/>
           <path d="M178,280 C176,320 188,360 204,392 M522,280 C524,320 512,360 496,392" fill="none" stroke="${P2}" stroke-width="5" stroke-linecap="round"/></g>`,
        `<path d="M222,262 C214,190 256,130 350,126 C444,130 486,190 478,262 C470,226 456,200 436,190 C430,204 420,208 406,208 C402,196 396,188 384,184 C378,198 366,204 350,204 C334,204 322,198 316,184 C304,188 298,196 294,208 C280,208 270,204 264,190 C244,200 230,226 222,262Z" fill="${P}" ${st()}/>
         ${[[214, 212, -1], [486, 212, 1]].map(([x, y, d]) => `<g transform="translate(${x} ${y})"><path d="M0,0 C${-26 * d},-30 ${-50 * d},-12 ${-40 * d},14 C${-30 * d},30 ${-10 * d},14 0,0 C${26 * d},-30 ${50 * d},-12 ${40 * d},14 C${30 * d},30 ${10 * d},14 0,0Z" fill="${c.mono}" ${st(4)}/><circle r="9" fill="${c.mono}" ${st(3.5)}/></g>`).join('')}`];
    }
    return ['', ''];
  }

  // sombrero de palma (encima de todo)
  const SOMBRERO = `<ellipse cx="350" cy="168" rx="236" ry="46" fill="#E5C27A" ${st()}/><path d="M128,170 C170,200 530,200 572,170" fill="none" stroke="#C9A35C" stroke-width="6"/>
    <path d="M250,160 C246,90 280,54 350,54 C420,54 454,90 450,160 C420,172 280,172 250,160Z" fill="#EBCB86" ${st()}/><path d="M252,138 C300,150 400,150 448,138 L450,160 C420,172 280,172 250,160Z" fill="#7A3E2B" ${st(4)}/>
    ${Array.from({ length: 7 }, (_, i) => `<path d="M${274 + i * 26},${70 + Math.abs(i - 3) * 6} L${270 + i * 27},138" stroke="#C9A35C" stroke-width="3"/>`).join('')}`;

  // ---------- tatuajes de Beto (gris oscuro, sobre la piel del brazo) ----------
  const TINTA = '#2F3A40';
  // brazo izquierdo en pantalla: manga de tatuajes en el antebrazo y un corazón en el brazo
  const TAT_ANT_I = `<g opacity=".62" fill="none" stroke="${TINTA}" stroke-width="3.5" stroke-linecap="round">
      <path d="M-24,20 C-8,30 8,30 24,20 M-26,52 C-8,62 10,62 26,52"/><circle cx="-6" cy="88" r="14"/><circle cx="-6" cy="88" r="6"/><path d="M12,76 L22,96 M-26,110 C-10,120 10,120 24,110"/>
      ${[[-16, 132], [-2, 140], [12, 132], [-8, 150], [8, 152]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="${TINTA}"/>`).join('')}<path d="M-22,36 L-10,44 L2,36 L14,44"/></g>`;
  const TAT_SUP_I = `<g opacity=".65"><path d="M-4,150 C-4,142 -16,140 -16,150 C-16,158 -4,166 -4,170 C-4,166 8,158 8,150 C8,140 -4,142 -4,150Z" fill="none" stroke="${TINTA}" stroke-width="3.5"/><path d="M14,140 L20,176 M10,168 L20,176 L26,166" fill="none" stroke="${TINTA}" stroke-width="3"/></g>`;
  // brazo derecho en pantalla: un planeta con cráteres y estrellas en el brazo; trazos en el antebrazo
  const TAT_SUP_D = `<g opacity=".7"><circle cx="0" cy="158" r="26" fill="#55606A"/><circle cx="-8" cy="150" r="6" fill="#7D8891"/><circle cx="9" cy="166" r="4" fill="#7D8891"/><circle cx="6" cy="146" r="3" fill="#7D8891"/>
      <path d="M-34,166 C-20,150 20,148 34,150" fill="none" stroke="#3A444C" stroke-width="3"/><path d="M-22,126 l3,-8 l3,8 l-6,-4 l6,0Z M20,188 l2,-6 l2,6 l-4,-3 l4,0Z" fill="#3A444C"/></g>`;
  const TAT_ANT_D = `<g opacity=".55" fill="none" stroke="${TINTA}" stroke-width="3" stroke-linecap="round"><path d="M-18,24 C-6,34 6,22 18,30 M-14,48 C-2,40 10,52 20,44"/><path d="M-10,70 L-10,100 M-2,74 L-2,96"/></g>`;

  // ---------- el bebé de Camila ----------
  function bebe(estado) {
    const ojos = estado === 'despierto' || estado === 'risa' ? `<circle cx="-76" cy="-34" r="5" fill="#1E1E1E"/><circle cx="-50" cy="-34" r="5" fill="#1E1E1E"/><circle cx="-74" cy="-36" r="1.6" fill="#fff"/><circle cx="-48" cy="-36" r="1.6" fill="#fff"/>`
      : estado === 'llora' ? `<path d="M-84,-36 L-70,-32 M-56,-32 L-42,-36" stroke="${OL}" stroke-width="3.5" stroke-linecap="round"/><path d="M-80,-28 C-82,-16 -76,-10 -74,-18Z M-46,-28 C-44,-16 -50,-10 -52,-18Z" fill="#8FD0FF"/>`
      : `<path d="M-84,-34 Q-77,-28 -70,-34 M-56,-34 Q-49,-28 -42,-34" fill="none" stroke="${OL}" stroke-width="3.5" stroke-linecap="round"/>`;
    const boca = estado === 'risa' ? `<path d="M-72,-16 Q-63,-6 -54,-16Z" fill="#6A2E2E" ${st(2.5)}/>` : estado === 'llora' ? `<ellipse cx="-63" cy="-12" rx="9" ry="7" fill="#6A2E2E" ${st(2.5)}/>` : `<path d="M-69,-16 Q-63,-12 -57,-16" fill="none" stroke="${OL}" stroke-width="3" stroke-linecap="round"/>`;
    return `<g transform="translate(356 606) rotate(-12) scale(1.12)">
      <path d="M-128,-14 C-130,-76 -52,-100 24,-94 C108,-88 144,-34 136,18 C126,72 44,90 -34,84 C-104,78 -126,44 -128,-14Z" fill="#FFE8A3" ${st()}/>
      ${[[10, -50], [56, -30], [100, -10], [30, 20], [76, 40], [-10, 52], [110, 34]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#F6C760"/>`).join('')}
      <circle cx="-6" cy="6" r="13" fill="#EDB892" ${st(3.5)}/>
      <g transform="translate(-70 -46) scale(1.25) translate(63 30)">
        <path d="M-120,-30 C-118,-84 -14,-98 -2,-46 C-6,-6 -48,12 -100,10 C-116,4 -122,-10 -120,-30Z" fill="#FFF3CF" ${st(4)}/>
        <circle cx="-63" cy="-30" r="38" fill="#EDB892" ${st(4.5)}/><path d="M-78,-66 C-70,-78 -56,-76 -54,-66 C-62,-70 -70,-70 -78,-66Z" fill="#5A3A2E"/>
        <circle cx="-86" cy="-20" r="8" fill="#F29C8F" opacity=".6"/><circle cx="-40" cy="-20" r="8" fill="#F29C8F" opacity=".6"/>${ojos}${boca}
      </g></g>`;
  }

  window.Persona = function (parent, quien, extra = {}) {
    const c = Object.assign({}, typeof quien === 'string' ? (ELENCO[quien] || DESCARTADOS[quien]) : quien, extra);
    const SK = c.piel, SK2 = c.piel2, [XI, XD] = c.hombros || [215, 485], GA = c.brazoGrueso || 1;
    const root = document.createElementNS(NS, 'g'); parent.appendChild(root);
    const body = document.createElementNS(NS, 'g'); body.setAttribute('transform', 'translate(-350 -1400)'); root.appendChild(body);
    const falda = !!c.falda;
    // cuerpo: sombra, cadera/pantalón (o falda), piernas, cuello y torso
    const cadera = falda ? '' : `<path d="M222,830 L478,830 C486,880 484,930 472,966 C420,992 280,992 228,966 C216,930 214,880 222,830Z" fill="${c.pantalon}" ${st()}/>`;
    const cuello = `<path d="M314,380 L316,452 L384,452 L386,380Z" fill="${SK}" ${st()}/><path d="M316,392 C332,412 368,412 384,392 L384,420 C368,432 332,432 316,420Z" fill="${SK2}"/>`;
    const T = TORSOS[c.cuerpo] || TORSOS.medio;
    let ropa = `<path d="${T}" fill="${c.torso}" ${st()}/>`;
    if (c.cuerpo === 'redonda') ropa += `<path d="M470,480 C498,540 506,610 504,664 C502,740 484,792 466,828 C480,760 486,690 480,620 C476,560 470,520 456,486Z" fill="${c.torso2}"/>`;
    else if (c.cuerpo === 'atletico') ropa += `<path d="M478,474 C504,520 500,560 486,598 C470,650 458,720 456,836 L440,840 C442,730 452,650 466,600 C480,560 484,520 478,474Z" fill="${c.torso2}"/><path d="M290,520 C320,540 380,540 410,520 M300,640 C330,652 370,652 400,640" fill="none" stroke="${c.torso2}" stroke-width="5" stroke-linecap="round"/>`;
    else if (c.cuerpo === 'esbelta') ropa += `<path d="M452,472 C466,505 462,540 450,566 C442,610 432,646 434,684 C440,740 456,792 460,834 L444,838 C440,792 424,740 420,684 C418,646 428,610 436,566 C446,540 450,505 452,472Z" fill="${c.torso2}"/>`;
    else if (c.cuerpo === 'nino') ropa += `<path d="M454,470 C464,520 460,600 458,680 C458,760 460,800 460,834 L468,836 C468,800 466,760 466,680 C468,600 472,520 462,468Z" fill="${c.torso2}"/>`;
    else ropa += `<path d="M462,476 C482,530 478,580 472,610 C480,680 482,760 476,836 L456,840 C464,760 462,680 452,610 C462,560 466,516 462,476Z" fill="${c.torso2}"/>`;
    // detalles de la ropa
    if (c.jogger) ropa += `<path d="M338,846 C332,872 338,894 332,914 M362,846 C368,872 362,894 368,914" fill="none" stroke="#F3F6FB" stroke-width="5" stroke-linecap="round"/><rect x="326" y="910" width="12" height="16" rx="4" fill="#F3F6FB" ${st(2.5)}/><rect x="362" y="910" width="12" height="16" rx="4" fill="#F3F6FB" ${st(2.5)}/>`;
    // sin mangas: sisas de la playera (se ve el hombro)
    if (c.manga === 'sin') ropa += `<path d="M${XI - 12},464 C${XI + 10},446 ${XI + 50},438 ${XI + 92},436 C${XI + 84},486 ${XI + 60},526 ${XI + 26},546 C${XI},536 ${XI - 14},504 ${XI - 12},464Z" fill="${SK}" ${st(4.5)}/><path d="M${XD + 12},464 C${XD - 10},446 ${XD - 50},438 ${XD - 92},436 C${XD - 84},486 ${XD - 60},526 ${XD - 26},546 C${XD},536 ${XD + 14},504 ${XD + 12},464Z" fill="${SK}" ${st(4.5)}/>`;
    if (c.cuello === 'vestido') ropa += `<path d="M318,438 L350,500 L382,438Z" fill="${c.falda}" ${st(4)}/>${[540, 610, 680, 750].map(y => `<circle cx="350" cy="${y}" r="10" fill="${c.botones}" ${st(3.5)}/>`).join('')}<path d="M350,500 L350,830" stroke="${c.torso2}" stroke-width="5"/>`;
    if (c.cuello === 'capucha') ropa += `<path d="M290,440 C280,410 300,392 350,392 C400,392 420,410 410,440 C390,460 310,460 290,440Z" fill="${c.torso2}" ${st(4.5)}/><path d="M330,452 L326,560 M370,452 L374,560" stroke="#F3F6FB" stroke-width="6" stroke-linecap="round"/><circle cx="326" cy="566" r="7" fill="#F3F6FB" ${st(3)}/><circle cx="374" cy="566" r="7" fill="#F3F6FB" ${st(3)}/>
      <path d="M262,660 L438,660 L428,760 L272,760Z" fill="${c.torso2}" ${st(4)}/><path d="M262,780 L438,780" stroke="${c.detalle}" stroke-width="10"/>`;
    if (c.cuello === 'polo') ropa += `<path d="M304,438 L350,470 L396,438 L410,452 L380,486 L350,470 L320,486 L290,452Z" fill="${c.torso2}" ${st(4)}/><path d="M350,470 L350,560" stroke="${c.torso2}" stroke-width="5"/><circle cx="350" cy="510" r="6" fill="#fff" ${st(2.5)}/><circle cx="350" cy="540" r="6" fill="#fff" ${st(2.5)}/>
      <g transform="translate(392 646)"><rect x="-58" y="-24" width="116" height="48" rx="8" fill="#fff" ${st(3.5)}/><rect x="-58" y="-24" width="116" height="14" rx="6" fill="#FD4E57"/><text x="0" y="8" font-size="19" font-weight="800" fill="#17295A" text-anchor="middle" dominant-baseline="middle" font-family="Inter,sans-serif">${c.gafete || ''}</text></g>
      <g transform="translate(300 646)"><circle r="18" fill="#fff" ${st(3.5)}/><rect x="-5" y="-12" width="10" height="24" rx="2" fill="#FD4E57"/><rect x="-12" y="-5" width="24" height="10" rx="2" fill="#FD4E57"/></g>`;
    if (c.cuello === 'guayabera') ropa += `<path d="M312,438 L350,480 L388,438 L402,450 L350,500 L298,450Z" fill="${c.torso2}" ${st(4)}/><path d="M350,490 L350,836" stroke="${c.torso2}" stroke-width="4"/>${[530, 600, 670, 740].map(y => `<circle cx="350" cy="${y}" r="6" fill="#fff" ${st(2.5)}/>`).join('')}
      <path d="M290,470 L290,700 M410,470 L410,700 M270,480 L270,690 M430,480 L430,690" stroke="${c.torso2}" stroke-width="4"/><rect x="250" y="700" width="70" height="60" rx="6" fill="${c.torso}" ${st(4)}/><rect x="380" y="700" width="70" height="60" rx="6" fill="${c.torso}" ${st(4)}/>`;
    // playera henley: cuello redondo con tapeta de tres botones
    if (c.cuello === 'henley') ropa += `<path d="M300,440 C316,470 384,470 400,440" fill="none" stroke="${c.torso2}" stroke-width="8"/><rect x="336" y="462" width="28" height="98" rx="6" fill="${c.torso}" ${st(3.5)}/>${[484, 512, 540].map(y => `<circle cx="350" cy="${y}" r="6.5" fill="#EFE8D6" ${st(2.5)}/>`).join('')}`;
    if (c.cuello === 'redondo') ropa += `<path d="M300,440 C316,472 384,472 400,440" fill="none" stroke="${c.torso2}" stroke-width="9"/>`;
    if (c.cuello === 'cuellito') ropa += `<path d="M300,440 C296,470 330,486 350,470 C370,486 404,470 400,440 C380,456 320,456 300,440Z" fill="#FFFFFF" ${st(4)}/>`;
    if (c.estampado === 'estrella') ropa += `<g transform="translate(350 600)"><path d="${(() => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, k = i % 2 ? 24 : 56; d += `${i ? 'L' : 'M'}${(Math.cos(a) * k).toFixed(1)},${(Math.sin(a) * k).toFixed(1)}`; } return d; })()}Z" fill="#FFD43B" ${st(4)}/></g>`;
    if (c.estampado === 'lunares' && !falda) ropa += [[300, 520], [400, 560], [320, 640], [410, 690], [290, 760]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="#fff" opacity=".85"/>`).join('');
    if (c.estampado === 'lunares' && falda) ropa += [[300, 540], [400, 520], [350, 620], [290, 690], [420, 700]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="#fff" opacity=".85"/>`).join('');
    const motivos = c.estampado === 'flores' ? [[260, 880], [330, 940], [420, 900], [250, 1020], [360, 1060], [460, 1010], [300, 1100], [410, 1100]].map(([x, y]) => `<g transform="translate(${x} ${y})"><circle r="9" fill="#fff"/><circle cx="-12" cy="0" r="7" fill="#F8D6E0"/><circle cx="12" cy="0" r="7" fill="#F8D6E0"/><circle cx="0" cy="-12" r="7" fill="#F8D6E0"/><circle cx="0" cy="12" r="7" fill="#F8D6E0"/><circle r="5" fill="#F2C14E"/></g>`).join('')
      : c.estampado === 'lunares' ? [[260, 880], [350, 920], [440, 880], [230, 1000], [330, 1030], [430, 1000], [280, 1090], [400, 1090]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="13" fill="#fff" opacity=".9"/>`).join('') : '';
    const faldaSvg = falda ? `<path d="M220,800 L480,800 C500,900 520,1010 532,1120 C430,1146 270,1146 168,1120 C180,1010 200,900 220,800Z" fill="${c.falda}" ${st()}/><path d="M480,800 C500,900 520,1010 532,1120 C512,1126 500,1128 484,1130 C480,1020 468,900 452,800Z" fill="${c.falda2}"/>${motivos}` : '';
    body.innerHTML = `<ellipse class="sombra" cx="350" cy="1394" rx="230" ry="22" fill="#000" opacity=".12"/>${cadera}
      <g class="pierna-izq"></g><g class="pierna-der"></g>${faldaSvg}${cuello}${ropa}<g class="cabeza"></g>${c.bebe ? '<g class="bebe"></g>' : ''}`;
    const head = body.querySelector('.cabeza'), legs = [body.querySelector('.pierna-izq'), body.querySelector('.pierna-der')];
    // piernas: pantalón, shorts (rodilla para abajo con piel y calcetas) o falda (medias o piel)
    const PA = falda ? c.piernas : c.pantalon, PA2 = falda ? c.piernas : c.pantalon2, PB = falda ? c.piernas : c.short ? SK : c.pantalon, PB2 = c.short ? SK2 : PA2;
    const ancho = falda ? (c.nino ? .7 : .62) : (c.cuerpo === 'flaco' ? .86 : c.cuerpo === 'atletico' ? .95 : c.nino ? .9 : 1);
    const zap = c.suela ? `<path d="M-60,-10 L46,-10 C52,4 54,20 50,32 L-92,32 C-96,12 -84,-4 -60,-10Z" fill="${c.zapato}" ${st()}/><path d="M-92,22 L50,22" stroke="${c.suela}" stroke-width="10"/><path d="M-50,-2 L-20,-2 M-40,8 L-10,8" stroke="${c.suela}" stroke-width="4" stroke-linecap="round"/>`
      : c.nino ? `<path d="M-60,-10 L46,-10 C52,4 54,20 50,32 L-92,32 C-96,12 -84,-4 -60,-10Z" fill="${c.zapato}" ${st()}/><path d="M-40,-8 L-16,-26 L8,-8" fill="none" stroke="${c.zapato}" stroke-width="8"/><circle cx="8" cy="-8" r="5" fill="#F2C14E"/>`
      : `<path d="M-60,-10 L46,-10 C52,4 54,20 50,32 L-92,32 C-96,12 -84,-4 -60,-10Z" fill="${c.zapato}" ${st()}/><path d="M-90,23 L50,23" stroke="#2E2E2E" stroke-width="9"/>`;
    const calceta = c.calcetas ? `<path d="M-50,170 L50,170 L48,226 L-48,226Z" fill="${c.calcetas}" ${st(4)}/>` : '';
    const puñoJogger = c.jogger ? `<path d="M-50,192 L50,192 L48,226 L-48,226Z" fill="${PA2}" ${st(4)}/>` : '';
    legs.forEach((L, i) => {
      L.setAttribute('transform', `translate(${i ? 410 : 290} 905) scale(${i ? -1 : 1} 1)`);
      L.innerHTML = `<g class="cad"><g class="pan" transform="translate(0 230)"><g transform="scale(${ancho} 1)"><path d="M-52,-14 L52,-14 C52,70 50,150 48,226 L-48,226 C-50,150 -52,70 -52,-14Z" fill="${PB}" ${st()}/>${falda || c.short ? '' : `<path d="M-4,8 L-4,214" stroke="${PA2}" stroke-width="4" stroke-linecap="round"/>`}${calceta}${puñoJogger}</g>
          <g class="zap" transform="translate(0 226)">${zap}</g></g>
        <g class="mus"><g transform="scale(${ancho} 1)"><path d="M-60,-50 C-60,-104 60,-104 60,-50 C62,40 58,150 52,236 L-52,236 C-58,150 -62,40 -60,-50Z" fill="${PA}" ${st()}/>${falda ? '' : `<path d="M34,-60 C38,40 36,150 30,234 L50,234 C56,150 60,40 58,-50Z" fill="${PA2}"/>`}${c.short ? `<path d="M-54,200 L54,200 L52,236 L-52,236Z" fill="${PA2}" ${st(4)}/>` : ''}</g></g></g>`;
    });
    // brazos (con mangas largas, cortas o sin mangas; más gruesos y con tatuajes en Beto)
    const manos = MANOS(SK, SK2), larga = c.manga === 'larga', sin = c.manga === 'sin';
    // soloAnt: copia con solo el antebrazo y la mano, para dibujarlos delante del bebé de Camila
    function brazo(lado, soloAnt = false) {
      const g = document.createElementNS(NS, 'g'), ma = larga ? c.torso : SK, ma2 = larga ? c.torso2 : SK2;
      const tatAnt = c.tatuajes && !larga ? (lado > 0 ? TAT_ANT_I : TAT_ANT_D) : '', tatSup = c.tatuajes && !larga ? (lado > 0 ? TAT_SUP_I : TAT_SUP_D) : '';
      const biceps = GA > 1.05 && !larga ? `<path d="M-30,150 C-40,168 -36,190 -26,198" fill="none" stroke="${SK2}" stroke-width="6" stroke-linecap="round" opacity=".7"/>` : '';
      const manga = sin ? `<path d="M-38,4 C-44,-30 -20,-46 0,-46 C20,-46 44,-30 38,4 C34,30 22,52 0,56 C-22,52 -34,30 -38,4Z" fill="${SK}" ${st()}/><path d="M-20,40 C-8,48 8,48 20,40" fill="none" stroke="${SK2}" stroke-width="5" stroke-linecap="round" opacity=".7"/>`
        : larga ? `<path d="M-40,-30 C-42,40 -38,96 -34,130 L34,130 C38,96 42,40 40,-30 C26,-42 -26,-42 -40,-30Z" fill="${c.torso}" ${st()}/><path d="M16,-34 C28,20 30,80 28,126 L34,130 C38,96 42,40 40,-30 C34,-34 26,-36 16,-34Z" fill="${c.torso2}"/>`
        : `<path d="M-50,-30 C-53,40 -48,92 -45,124 L45,124 C48,92 53,40 50,-30 C32,-44 -32,-44 -50,-30Z" fill="${c.torso}" ${st()}/><path d="M22,-30 C34,20 36,80 34,120 L45,124 C48,92 53,40 50,-30 C42,-36 32,-38 22,-30Z" fill="${c.torso2}"/><path d="M-47,104 L47,104 L45,124 L-45,124Z" fill="${c.torso2}" ${st(4)}/>`;
      const sup = sin ? `<path d="M-36,0 C-42,60 -38,140 -32,196 L32,196 C38,140 42,60 36,0Z" fill="${SK}" ${st()}/>` : `<path d="M-32,100 L-30,196 L30,196 L32,100Z" fill="${ma}" ${st()}/>`;
      g.innerHTML = `<g class="sup"><g transform="scale(${GA} 1)">${soloAnt ? '' : sup + biceps + tatSup}</g>
          <g class="ant" transform="translate(0 185)">
            <g transform="scale(${GA} 1)"><path d="M-31,-14 C-33,60 -28,120 -25,178 L25,178 C28,120 33,60 31,-14 C22,-26 -22,-26 -31,-14Z" fill="${ma}" ${st()}/>
            <path d="M8,10 C12,60 12,120 10,170" fill="none" stroke="${ma2}" stroke-width="10" stroke-linecap="round" opacity=".55"/>${tatAnt}
            ${larga ? `<rect x="-29" y="150" width="58" height="30" rx="8" fill="${c.puno}" ${st(4)}/>` : ''}</g>
            <g class="mano" transform="translate(0 175)">${Object.entries(manos).map(([k, v]) => `<g data-m="${k}" style="display:none">${v}</g>`).join('')}</g>
          </g>
          <g transform="scale(${GA} 1)">${soloAnt ? '' : manga}</g></g>`;
      return g;
    }
    const arms = [brazo(1), brazo(-1)]; body.appendChild(arms[0]); body.appendChild(arms[1]);
    const frente = c.bebe ? [brazo(1, true), brazo(-1, true)] : []; frente.forEach(a => body.appendChild(a));
    // cabeza
    const [pAtras, pFrente] = peinado(c);
    const oreja = (x, d) => `<path d="M${x},262 C${x - 4 * d},236 ${x + 6 * d},226 ${x + 20 * d},232 C${x + 32 * d},238 ${x + 36 * d},262 ${x + 32 * d},290 C${x + 29 * d},312 ${x + 14 * d},322 ${x + 4 * d},312 C${x - 4 * d},304 ${x + 2 * d},286 ${x},262Z" fill="${SK}" ${st()}/>`;
    const aretes = c.aretes === 'perla' ? `<circle cx="214" cy="322" r="9" fill="#F7F3EA" ${st(3)}/><circle cx="486" cy="322" r="9" fill="#F7F3EA" ${st(3)}/>`
      : c.aretes === 'aro' ? `<circle cx="212" cy="330" r="17" fill="none" stroke="#E2B13C" stroke-width="5"/><circle cx="488" cy="330" r="17" fill="none" stroke="#E2B13C" stroke-width="5"/>` : '';
    const cara = CARAS[c.cara] || CARAS.juvenil;
    // Beto: bigote delgado, piocha y barba de pocos días
    const barba = c.barba ? `<path d="M262,330 C268,392 306,428 350,432 C394,428 432,392 438,330 C424,384 392,410 350,412 C308,410 276,384 262,330Z" fill="${c.barba}" opacity=".22"/>
      <path d="M318,344 C332,336 344,338 350,342 C356,338 368,336 382,344 C372,350 360,350 350,348 C340,350 328,350 318,344Z" fill="${c.barba}" ${st(2.5)}/>
      <path d="M332,396 C336,422 364,422 368,396 C360,404 340,404 332,396Z" fill="${c.barba}" ${st(2.5)}/>` : '';
    head.innerHTML = `${pAtras}${oreja(200, 1)}${oreja(500, -1)}${aretes}
      <path d="${cara}" fill="${SK}" ${st()}/>
      <path d="M452,190 C474,230 478,300 456,352 C440,384 418,400 398,410 C428,380 452,330 452,270 C452,240 450,214 452,190Z" fill="${SK2}" opacity=".55"/>
      ${c.arrugas ? `<path d="M300,186 Q350,176 400,186 M310,200 Q350,192 390,200" fill="none" stroke="${SK2}" stroke-width="3.5" stroke-linecap="round"/><path d="M292,330 C286,350 288,372 300,388 M408,330 C414,350 412,372 400,388" fill="none" stroke="${SK2}" stroke-width="4" stroke-linecap="round"/>` : ''}
      <ellipse cx="283" cy="316" rx="26" ry="13" fill="#E58F7A" opacity="${(c.chapas ?? .3).toFixed(2)}"/><ellipse cx="417" cy="316" rx="26" ry="13" fill="#E58F7A" opacity="${(c.chapas ?? .3).toFixed(2)}"/>
      ${barba}${pFrente}<g class="cejas"></g><g class="ojos"></g>
      ${c.lentes ? `<g fill="#DFF3FF" fill-opacity=".25" stroke="${c.lentes}" stroke-width="7"><circle cx="302" cy="264" r="38"/><circle cx="398" cy="264" r="38"/></g><path d="M340,262 Q350,252 360,262" fill="none" stroke="${c.lentes}" stroke-width="6"/><path d="M264,258 L228,250 M436,258 L472,250" stroke="${c.lentes}" stroke-width="6" stroke-linecap="round"/>` : ''}
      ${(NARICES[c.nariz] || NARICES.media)(SK, SK2)}
      <g class="boca"></g>
      ${c.candado ? `<path fill-rule="evenodd" d="M298,350 C310,330 338,328 350,334 C362,328 390,330 402,350 C408,384 402,418 382,436 C366,450 334,450 318,436 C298,418 292,384 298,350Z M314,368 C316,352 336,348 350,352 C364,348 384,352 386,368 C388,390 372,406 350,406 C328,406 312,390 314,368Z" fill="${c.candado}" ${st(4)}/><path d="M318,346 C330,340 342,340 350,344 M382,346 C370,340 358,340 350,344 M324,420 C340,430 360,430 376,420" fill="none" stroke="#C9C9C9" stroke-width="3.5" stroke-linecap="round"/>` : ''}
      ${c.sombrero ? SOMBRERO : ''}`;
    const H = sel => head.querySelector(sel);
    const IRIS = '#4A3426', OJO = c.nino ? 1.15 : 1;   // los niños tienen ojos más grandes
    const ojo = (cx, cy, k, lado) => {
      const pest = c.pestanas ? `<path d="M${cx + 18 * lado},${cy - 12} l${8 * lado},-8 M${cx + 22 * lado},${cy - 5} l${10 * lado},-4" stroke="${OL}" stroke-width="4" stroke-linecap="round"/>` : '';
      let s;
      if (k === 'abiertos' || k === 'medio') {
        s = `<ellipse cx="${cx}" cy="${cy}" rx="20" ry="17" fill="#fff" ${st(4)}/><circle cx="${cx + 1}" cy="${cy + 2}" r="11" fill="${IRIS}"/><circle cx="${cx + 1}" cy="${cy + 2}" r="5.5" fill="#1E1E1E"/><circle cx="${cx + 5}" cy="${cy - 2}" r="3.4" fill="#fff"/>`;
        if (k === 'medio') s += `<path d="M${cx - 23},${cy - 20} L${cx + 23},${cy - 20} L${cx + 23},${cy + 1} Q${cx},${cy + 4} ${cx - 23},${cy + 1}Z" fill="${SK}"/><path d="M${cx - 20},${cy + 1} Q${cx},${cy + 4} ${cx + 20},${cy + 1}" fill="none" ${st(4.5)}/>`;
        else s += `<path d="M${cx - 21},${cy - 4} Q${cx},${cy - 22} ${cx + 21},${cy - 4}" fill="none" ${st(5.5)}/>` + pest;
      } else if (k === 'sorpresa') s = `<ellipse cx="${cx}" cy="${cy - 2}" rx="23" ry="21" fill="#fff" ${st(4)}/><circle cx="${cx}" cy="${cy}" r="6" fill="#1E1E1E"/>` + pest;
      else if (k === 'feliz') s = `<path d="M${cx - 19},${cy + 6} Q${cx},${cy - 14} ${cx + 19},${cy + 6}" fill="none" ${st(5.5)}/>`;
      else if (k === 'dolor') s = `<path d="M${cx + 15 * lado},${cy - 12} L${cx - 11 * lado},${cy} L${cx + 15 * lado},${cy + 12}" fill="none" ${st(5.5)}/>`;
      else if (k === 'molesto') s = `<ellipse cx="${cx}" cy="${cy + 4}" rx="18" ry="11" fill="#fff" ${st(4)}/><circle cx="${cx + 1}" cy="${cy + 5}" r="7" fill="${IRIS}"/><path d="M${cx - 22},${cy - 2} L${cx + 22},${cy - 2}" ${st(6)}/>`;
      else s = `<path d="M${cx - 19},${cy} Q${cx},${cy + 10} ${cx + 19},${cy}" fill="none" ${st(5.5)}/>`;   // cerrados
      return OJO === 1 ? s : `<g transform="translate(${cx} ${cy}) scale(${OJO}) translate(${-cx} ${-cy})">${s}</g>`;
    };
    const CEJAS = { normal: [[0, 0], [0, 0]], dolor: [[-6, -16], [-6, 16]], arriba: [[-14, -6], [-14, 6]], alegre: [[-8, -4], [-8, 4]], duda: [[-14, -6], [2, 0]], serio: [[6, 8], [6, -8]] };
    const grueso = c.peinado === 'corto' || c.barba ? 1.1 : c.pestanas ? .62 : c.nino ? .7 : .85;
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
      const X = i ? XD : XI, cambia = cache['m' + i] !== m; cache['m' + i] = m;
      [arms[i], frente[i]].filter(Boolean).forEach(a => {
        a.setAttribute('transform', `translate(${X} 478) scale(${i ? -1 : 1} 1)`);
        a.querySelector('.sup').setAttribute('transform', `rotate(${(s + wig).toFixed(2)})`);
        a.querySelector('.ant').setAttribute('transform', `translate(0 185) rotate(${e.toFixed(2)})`);
        const mano = a.querySelector('.mano'); mano.setAttribute('transform', `translate(0 175) rotate(${(h - s - wig - e).toFixed(2)})${m === 'telefono' && i ? ' scale(-1 1)' : ''}`);
        if (cambia) mano.querySelectorAll('[data-m]').forEach(n => n.style.display = n.dataset.m === m ? '' : 'none');
      });
    }
    function ponPierna(i, spec) {
      const [hh, k, m] = typeof spec === 'string' ? PIERNAS[spec] : spec, Lg = legs[i];
      Lg.querySelector('.cad').setAttribute('transform', `rotate(${hh.toFixed(2)})`);
      Lg.querySelector('.mus').setAttribute('transform', `scale(1 ${(m ?? 1).toFixed(3)})`);
      Lg.querySelector('.pan').setAttribute('transform', `translate(0 ${(230 * (m ?? 1)).toFixed(1)}) rotate(${k.toFixed(2)})`);
    }
    const KH = c.nino ? 1.36 : 1;   // cabeza más grande en los niños
    const r = {
      g: root, datos: c,
      // p: { ojos: abiertos|medio|cerrados|feliz|sorpresa|dolor|molesto|guino; cejas: normal|dolor|arriba|alegre|duda|serio;
      //      boca: cerrada|sonrisa|o|dolor|ondulada|grito|molesta; habla: 0..4; izq, der (postura o [hombro, codo, mano, ángulo]);
      //      pIzq, pDer; tilt; wigI, wigD; sombra; bebe (Camila): dormido|despierto|risa|llora }
      pose(p = {}) {
        const bb = [].concat(c.brazosBase || 'abajo'); ponBrazo(0, p.izq || bb[0], p.wigI || 0); ponBrazo(1, p.der || bb[1] || bb[0], p.wigD || 0);
        const oj = p.ojos || 'abiertos';
        set('ojos', oj, v => H('.ojos').innerHTML = ojo(302, 264, v === 'guino' ? 'abiertos' : v, -1) + ojo(398, 264, v === 'guino' ? 'feliz' : v, 1));
        set('cejas', p.cejas || c.cejasBase || 'normal', v => { const k = CEJAS[v]; H('.cejas').innerHTML = ceja(302, 222, k[0][0], k[0][1], -1) + ceja(398, 222, k[1][0], k[1][1], 1); });
        const b = p.habla > 0 ? HABLA[Math.min(4, Math.round(p.habla))] : (p.boca || 'cerrada');
        set('boca', b, v => { H('.boca').innerHTML = `<g transform="translate(0 ${dy})">${BOCAS[v] || BOCAS.cerrada}</g>`; });
        head.setAttribute('transform', `rotate(${(p.tilt || 0).toFixed(2)} 350 ${KH > 1 ? 436 : 420}) translate(350 ${KH > 1 ? 436 : 420}) scale(${(1.14 * KH).toFixed(3)}) translate(-350 -420)`);
        ponPierna(0, p.pIzq || 'de_pie'); ponPierna(1, p.pDer || 'de_pie');
        set('sombra', p.sombra !== false, v => body.querySelector('.sombra').style.display = v ? '' : 'none');
        if (c.bebe) set('bebe', p.bebe || 'dormido', v => { body.querySelector('.bebe').innerHTML = bebe(v); });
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
    // el bebé va delante del torso y de los brazos de Camila; sus antebrazos y manos (la copia «frente») quedan delante del bebé
    if (c.bebe) body.insertBefore(body.querySelector('.bebe'), frente[0]);
    r.pose();
    return r;
  };
  window.Persona.ELENCO = ELENCO;
  window.Persona.DESCARTADOS = DESCARTADOS;
  window.Persona.BRAZOS = BRAZOS;
  window.Persona.PIERNAS = PIERNAS;
})();
