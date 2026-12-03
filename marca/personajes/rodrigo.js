// El señor Rodrigo: señor de unos 60 años, bigote canoso, playera amarilla con detalles azul marino (antes «don Rodrigo Durán»; desde el 3 de diciembre de 2026 se llama solo «señor Rodrigo»). Voz: «Rick» de Fish Audio.
// Personaje vectorial animable en el estilo plano de la Doctora Ania (contorno oscuro y sombras planas).
// Uso: const r = Rodrigo(svgPadre[, { ropa: 'pijama' }]); r.pose({...}); r.place(x, y, escala, opacidad, giro)
// (x, y) es el punto entre los pies. Medidas de diseño: 700 × 1400 unidades.
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const OL = '#3A3A3A', SK = '#E0A982', SK2 = '#C98E68', HR = '#A3A3A3', HR2 = '#7E7E7E', HR3 = '#DADADA';
  const MU = '#8C8680', MU2 = '#5F5A55', MU3 = '#CFCAC4', YE = '#FFD43B', YE2 = '#E6B623', NV = '#1B2A4E';
  const PA = '#C9B58D', PA2 = '#AD9A72', SH = '#5A3E2B';
  // Ropa: la de siempre (playera amarilla con azul marino y pantalón caqui) o pijama azul cielo con pantuflas.
  const ROPA = {
    normal: { YE, YE2, NV, PA, PA2, SH },
    pijama: { YE: '#A7D3F5', YE2: '#7FB4E3', NV: '#3D6FB8', PA: '#A7D3F5', PA2: '#7FB4E3', SH: '#8E5BA8' }
  };
  const st = (w = 5) => `stroke="${OL}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

  // Credencial genérica (sin escudos ni diseño oficial): w = ancho en unidades.
  function credencial(w = 160) {
    const h = w * .65, k = w / 160;
    return `<g transform="scale(${k})"><rect x="-80" y="-52" width="160" height="104" rx="10" fill="#fff" ${st(4)}/>
      <path d="M-78,-30 L-78,-42 Q-78,-50 -70,-50 L70,-50 Q78,-50 78,-42 L78,-30 Z" fill="#2E8B6A"/>
      <text x="0" y="-38" font-size="17" font-weight="900" fill="#fff" text-anchor="middle" dominant-baseline="middle" font-family="Inter,sans-serif">INAPAM</text>
      <rect x="-68" y="-20" width="44" height="56" rx="5" fill="#E7EEF6" stroke="#9FB0C4" stroke-width="2"/>
      <path d="M-46,-12 C-36,-12 -32,-4 -32,4 C-32,14 -38,20 -46,20 C-54,20 -60,14 -60,4 C-60,-4 -56,-12 -46,-12Z" fill="${SK}"/>
      <path d="M-60,2 C-60,-10 -54,-15 -46,-15 C-38,-15 -32,-10 -32,2 C-35,-4 -40,-7 -46,-7 C-52,-7 -57,-4 -60,2Z" fill="${HR}"/>
      <path d="M-54,10 Q-46,6 -38,10 Q-46,13 -54,10Z" fill="${MU}"/>
      <path d="M-66,36 C-62,24 -54,21 -46,21 C-38,21 -30,24 -26,36Z" fill="${YE}"/>
      <text x="-14" y="-12" font-size="11" font-weight="800" fill="#2E8B6A" dominant-baseline="middle" font-family="Inter,sans-serif">CREDENCIAL</text>
      <rect x="-14" y="2" width="76" height="7" rx="3.5" fill="#C9D3E3"/><rect x="-14" y="16" width="62" height="7" rx="3.5" fill="#C9D3E3"/><rect x="-14" y="30" width="70" height="7" rx="3.5" fill="#C9D3E3"/></g>`;
  }

  const MANOS = {
    abierta: `<path d="M-28,40 L-28,88 Q-28,96 -21,96 Q-14,96 -14,88 L-14,40Z M-13,42 L-13,100 Q-13,108 -6,108 Q1,108 1,100 L1,42Z M2,42 L2,98 Q2,106 9,106 Q16,106 16,98 L16,42Z M17,40 L17,86 Q17,93 23,93 Q29,93 29,86 L29,40Z" fill="${SK}" ${st(4)}/>
      <path d="M-30,14 C-44,22 -54,34 -58,48 Q-60,56 -52,58 Q-45,59 -41,50 C-37,41 -32,36 -24,32Z" fill="${SK}" ${st(4)}/>
      <path d="M-32,-2 C-36,22 -33,42 -26,52 L26,52 C33,42 36,22 32,-2 C18,-12 -18,-12 -32,-2Z" fill="${SK}" ${st(4)}/>
      <path d="M-14,44 Q0,48 14,44" fill="none" stroke="${SK2}" stroke-width="3" stroke-linecap="round"/>`,
    puno: `<path d="M-34,-6 C-38,20 -37,50 -27,64 C-12,73 12,73 27,64 C37,50 38,20 34,-6 C18,-14 -18,-14 -34,-6Z" fill="${SK}" ${st(4)}/>
      <path d="M-16,46 L-16,66 M2,48 L2,70 M19,46 L19,64" stroke="${SK2}" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M-33,12 C-14,4 6,10 14,22 C8,32 -14,32 -33,28Z" fill="${SK}" ${st(4)}/>`,
    pulgar: `<path d="M-31,-16 L-31,-58 Q-31,-72 -20,-72 Q-9,-72 -9,-58 L-9,-16Z" fill="${SK}" ${st(4)}/>
      <path d="M-38,-20 L28,-20 C42,-20 44,32 30,36 L-38,36 C-46,32 -46,-20 -38,-20Z" fill="${SK}" ${st(4)}/>
      <path d="M14,-6 L38,-6 M14,9 L39,9 M14,23 L36,23" stroke="${SK2}" stroke-width="3.5" stroke-linecap="round"/>`,
    tarjeta: `<g transform="translate(0 -66)">${credencial(150)}</g>
      <path d="M-30,-26 L30,-26 C42,-26 44,26 30,30 L-30,30 C-44,26 -42,-26 -30,-26Z" fill="${SK}" ${st(4)}/>
      <path d="M-14,-26 L-14,-6 M2,-26 L2,-4 M18,-26 L18,-6" stroke="${SK2}" stroke-width="3.5" stroke-linecap="round"/>
      <ellipse cx="-24" cy="-22" rx="12" ry="9" fill="${SK}" ${st(4)}/>`
  };

  function brazo(lado, P) {
    // Brazo con el hombro en el origen, apuntando hacia abajo (+y). Codo a 185 y muñeca a 175 del codo.
    const g = document.createElementNS(NS, 'g');
    g.innerHTML = `<g class="sup"><path d="M-32,100 L-30,196 L30,196 L32,100Z" fill="${SK}" ${st()}/>
        <g class="ant" transform="translate(0 185)">
          <path d="M-31,-14 C-33,60 -28,120 -25,178 L25,178 C28,120 33,60 31,-14 C22,-26 -22,-26 -31,-14Z" fill="${SK}" ${st()}/>
          <path d="M8,10 C12,60 12,120 10,170" fill="none" stroke="${SK2}" stroke-width="10" stroke-linecap="round" opacity=".55"/>
          <g class="mano" transform="translate(0 175)">${Object.entries(MANOS).map(([k, v]) => `<g data-m="${k}" style="display:none">${k === 'tarjeta' && lado < 0 ? v.replace(`<g transform="translate(0 -66)">`, `<g transform="translate(0 -66) scale(-1 1)">`) : v}</g>`).join('')}</g>
        </g>
        <path d="M-50,-30 C-53,40 -48,92 -45,124 L45,124 C48,92 53,40 50,-30 C32,-44 -32,-44 -50,-30Z" fill="${P.YE}" ${st()}/>
        <path d="M22,-30 C34,20 36,80 34,120 L45,124 C48,92 53,40 50,-30 C42,-36 32,-38 22,-30Z" fill="${P.YE2}"/>
        <path d="M-47,104 L47,104 L45,124 L-45,124Z" fill="${P.NV}" ${st(4)}/>
      </g>`;
    return g;
  }

  // Posturas de brazo: [hombro°, codo°, mano, ángulo de la mano en el mundo°]
  const BRAZOS = {
    abajo: [10, -8, 'abierta', 8], gol: [148, 22, 'puno', 172], tarjeta: [172, -4, 'tarjeta', 0],
    pulgar: [28, -122, 'pulgar', 0], mostrar: [82, 28, 'tarjeta', 0], saludo: [100, 72, 'abierta', 182], cadera: [42, -84, 'puno', -40]
  };

  // Posturas de pierna: [cadera°, rodilla°, escala del muslo (1 = de pie, ~.3 = sentado de frente)]
  const PIERNAS = { de_pie: [2, -2, 1], sentado: [4, -4, .3], cuclillas: [16, -30, .72], aire: [10, -28, .9], patada: [-26, 4, 1], recogida: [34, -70, .85] };

  window.Rodrigo = function (parent, opts = {}) {
    const P = ROPA[opts.ropa] || ROPA.normal, PIJ = opts.ropa === 'pijama';
    const root = document.createElementNS(NS, 'g'); parent.appendChild(root);
    const body = document.createElementNS(NS, 'g'); body.setAttribute('transform', 'translate(-350 -1400)'); root.appendChild(body);
    body.innerHTML = `
      <ellipse class="sombra" cx="350" cy="1394" rx="230" ry="22" fill="#000" opacity=".12"/>
      <path d="M222,830 L478,830 C486,880 484,930 472,966 C420,992 280,992 228,966 C216,930 214,880 222,830Z" fill="${P.PA}" ${st()}/>
      <g class="pierna-izq"></g><g class="pierna-der"></g>
      <path d="M312,380 L314,452 L386,452 L388,380Z" fill="${SK}" ${st()}/><path d="M314,392 C330,412 370,412 386,392 L386,420 C370,432 330,432 314,420Z" fill="${SK2}"/>
      <path d="M205,462 C230,448 275,440 312,436 L388,436 C425,440 470,448 495,462 C505,500 500,540 490,565 C500,620 513,690 501,760 C497,795 491,820 487,840 C420,854 280,854 213,840 C209,820 203,795 199,760 C187,690 200,620 210,565 C200,540 195,500 205,462Z" fill="${P.YE}" ${st()}/>
      <path d="M468,470 C492,520 488,560 480,582 C497,644 502,722 487,838 C477,841 466,843 456,844 C472,742 469,652 456,584 C468,544 472,504 468,470Z" fill="${P.YE2}"/>
      <path d="M236,700 C300,736 400,736 464,700" fill="none" stroke="${P.YE2}" stroke-width="6" stroke-linecap="round"/>
      <path d="M214,566 C204,640 196,700 206,790 L222,792 C214,700 220,640 230,570Z" fill="${P.NV}"/><path d="M486,566 C496,640 504,700 494,790 L478,792 C486,700 480,640 470,570Z" fill="${P.NV}"/>
      <path d="M306,434 L350,522 L394,434Z" fill="${P.NV}" ${st(4)}/><path d="M324,436 L350,492 L376,436Z" fill="${SK}"/><path d="M330,436 L350,478 L370,436" fill="none" stroke="${SK2}" stroke-width="4"/>
      ${PIJ ? `<path d="M350,520 L350,840" stroke="${P.NV}" stroke-width="5" stroke-dasharray="2 0" opacity=".55"/>${[580, 660, 740].map(y => `<circle cx="350" cy="${y}" r="11" fill="#fff" ${st(4)}/>`).join('')}<path d="M396,560 L456,556 L458,616 Q428,626 398,616Z" fill="${P.YE2}" ${st(4)}/><path d="M397,566 L457,562" stroke="${P.NV}" stroke-width="6"/>` : ''}
      <g class="cabeza"></g>`;
    const head = body.querySelector('.cabeza');
    const legs = [body.querySelector('.pierna-izq'), body.querySelector('.pierna-der')];
    legs.forEach((L, i) => {
      L.setAttribute('transform', `translate(${i ? 410 : 290} 905) scale(${i ? -1 : 1} 1)`);
      L.innerHTML = `<g class="cad"><g class="pan" transform="translate(0 230)"><path d="M-52,-14 L52,-14 C52,70 50,150 48,226 L-48,226 C-50,150 -52,70 -52,-14Z" fill="${P.PA}" ${st()}/><path d="M-4,8 L-4,214" stroke="${P.PA2}" stroke-width="4" stroke-linecap="round"/>
          <g class="zap" transform="translate(0 226)"><path d="M-60,-10 L46,-10 C52,4 54,20 50,32 L-92,32 C-96,12 -84,-4 -60,-10Z" fill="${P.SH}" ${st()}/><path d="M-90,23 L50,23" stroke="#2E2E2E" stroke-width="9"/></g></g>
        <g class="mus"><path d="M-60,-50 C-60,-104 60,-104 60,-50 C62,40 58,150 52,236 L-52,236 C-58,150 -62,40 -60,-50Z" fill="${P.PA}" ${st()}/><path d="M34,-60 C38,40 36,150 30,234 L50,234 C56,150 60,40 58,-50Z" fill="${P.PA2}"/></g></g>`;
    });
    head.innerHTML = `
      <path d="M200,262 C196,236 206,226 220,232 C232,238 236,262 232,290 C229,312 214,322 204,312 C196,304 202,286 200,262Z" fill="${SK}" ${st()}/><path d="M212,252 C220,262 220,286 214,300" fill="none" stroke="${SK2}" stroke-width="4" stroke-linecap="round"/>
      <path d="M500,262 C504,236 494,226 480,232 C468,238 464,262 468,290 C471,312 486,322 496,312 C504,304 498,286 500,262Z" fill="${SK}" ${st()}/><path d="M488,252 C480,262 480,286 486,300" fill="none" stroke="${SK2}" stroke-width="4" stroke-linecap="round"/>
      <path d="M350,128 C430,128 478,180 480,262 C482,330 455,385 410,405 C390,414 370,418 350,418 C330,418 310,414 290,405 C245,385 218,330 220,262 C222,180 270,128 350,128Z" fill="${SK}" ${st()}/>
      <path d="M452,190 C474,230 478,300 456,352 C440,384 418,400 398,410 C428,380 452,330 452,270 C452,240 450,214 452,190Z" fill="${SK2}" opacity=".6"/>
      <path d="M222,292 C212,226 220,164 262,130 C296,104 404,104 438,130 C480,164 488,226 478,292 L466,292 C468,246 462,220 450,204 C436,192 418,186 402,180 C386,174 368,178 350,174 C332,178 314,174 298,180 C282,186 264,192 250,204 C238,220 232,246 234,292Z" fill="${HR}" ${st()}/>
      <path d="M222,292 C216,262 216,236 222,214 L238,214 C234,240 232,264 234,292Z M478,292 C484,262 484,236 478,214 L462,214 C466,240 468,264 466,292Z" fill="${HR3}"/>
      <path d="M272,140 C300,124 330,122 352,126 M300,156 C326,144 360,142 392,150 M380,128 C406,132 428,144 444,164 M252,176 C262,160 276,150 292,146" fill="none" stroke="${HR3}" stroke-width="6" stroke-linecap="round"/>
      <path d="M430,150 C452,170 464,200 466,236 M248,168 C238,186 232,210 232,236" fill="none" stroke="${HR2}" stroke-width="5" stroke-linecap="round"/>
      <path d="M318,196 Q350,188 382,196 M326,208 Q350,202 374,208" fill="none" stroke="${SK2}" stroke-width="3.5" stroke-linecap="round"/>
      <g class="ojeras" style="display:none"><path d="M280,298 Q302,310 324,298 M376,298 Q398,310 420,298" fill="none" stroke="#9A7FA6" stroke-width="5" stroke-linecap="round" opacity=".8"/></g>
      <g class="cejas"></g><g class="ojos"></g>
      <ellipse cx="283" cy="318" rx="24" ry="12" fill="#E58F7A" opacity=".38"/><ellipse cx="417" cy="318" rx="24" ry="12" fill="#E58F7A" opacity=".38"/>
      <path d="M318,318 C304,336 298,356 302,376 M382,318 C396,336 402,356 398,376" fill="none" stroke="${SK2}" stroke-width="4" stroke-linecap="round"/>
      <path d="M337,266 C333,288 316,298 316,312 C316,328 334,334 350,331 C366,334 384,328 384,312 C384,298 367,288 363,266" fill="${SK}" ${st()}/>
      <path d="M330,322 Q340,326 344,320 M356,320 Q360,326 370,322" fill="none" stroke="${SK2}" stroke-width="4" stroke-linecap="round"/>
      <path d="M336,404 Q350,411 364,404" fill="none" stroke="${SK2}" stroke-width="4" stroke-linecap="round"/>
      <g class="boca"></g>
      <g class="termometro" style="display:none" transform="rotate(24 352 392)"><rect x="352" y="384" width="132" height="17" rx="8.5" fill="#F7FBFF" ${st(4)}/><rect x="356" y="389" width="78" height="7" rx="3.5" fill="#E8434F"/><path d="M398,384 L398,392 M412,384 L412,390 M426,384 L426,392 M440,384 L440,390 M454,384 L454,392" stroke="#9FB0C4" stroke-width="2.5"/></g>
      <path d="M350,333 C372,326 400,326 420,338 C434,347 442,363 446,376 C432,368 417,364 404,364 C387,364 369,359 350,351 C331,359 313,364 296,364 C283,364 268,368 254,376 C258,363 266,347 280,338 C300,326 328,326 350,333Z" fill="${MU}" ${st(4.5)}/>
      <path d="M302,340 C292,346 284,354 278,364 M322,338 C312,346 306,354 302,360 M378,338 C388,346 394,354 398,360 M398,340 C408,346 416,354 422,364" fill="none" stroke="${MU3}" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M340,338 C334,344 330,350 328,356 M360,338 C366,344 370,350 372,356" fill="none" stroke="${MU2}" stroke-width="3.5" stroke-linecap="round"/>
      <g class="curita" style="display:none" transform="rotate(-18 404 348)"><rect x="366" y="334" width="78" height="28" rx="12" fill="#F2C9A0" ${st(3.5)}/><rect x="392" y="337" width="26" height="22" rx="4" fill="#E3A985"/><circle cx="377" cy="343" r="2" fill="#C98E68"/><circle cx="377" cy="353" r="2" fill="#C98E68"/><circle cx="433" cy="343" r="2" fill="#C98E68"/><circle cx="433" cy="353" r="2" fill="#C98E68"/></g>
      <g class="hielo" style="display:none" transform="rotate(-8 350 120)"><path d="M248,150 C236,96 292,58 350,58 C408,58 464,96 452,150 C420,166 280,166 248,150Z" fill="#7CC8EC" ${st()}/><path d="M276,90 L424,150 M316,68 L444,124 M262,124 L330,156 M424,90 L276,150 M384,68 L256,124 M438,124 L370,156" stroke="#B9E3F6" stroke-width="5"/><path d="M248,150 C280,166 420,166 452,150" fill="none" ${st()}/><rect x="326" y="34" width="48" height="30" rx="8" fill="#F3F6FB" ${st(4.5)}/></g>
      <g class="gorro" style="display:none" transform="translate(0 -40)"><path d="M226,214 C214,138 270,92 352,90 C412,90 452,112 470,150 C506,120 546,112 574,132 C600,150 606,186 594,214 C584,190 562,170 536,170 C512,172 492,186 482,212 Z" fill="#A7D3F5" ${st()}/><path d="M440,104 C470,126 478,160 482,206 M300,104 C280,132 270,170 268,210" fill="none" stroke="#7FB4E3" stroke-width="9" stroke-linecap="round"/><path d="M216,214 C214,196 230,184 250,186 L452,186 C474,186 488,198 486,216 C486,236 472,246 452,244 L250,244 C228,244 216,234 216,214Z" fill="#F3F6FB" ${st()}/><circle cx="598" cy="222" r="30" fill="#F3F6FB" ${st()}/></g>
      <g class="sudor" style="display:none"><path d="M478,170 C490,196 500,210 500,222 C500,236 490,244 478,244 C466,244 456,236 456,222 C456,210 466,196 478,170Z" fill="#8ED3F5" ${st(4)}/><ellipse cx="470" cy="222" rx="4" ry="8" fill="#fff"/></g>`;
    const H = sel => head.querySelector(sel);
    const ojo = (cx, cy, k, lado) => {
      if (k === 'abiertos' || k === 'medio') {
        let s = `<ellipse cx="${cx}" cy="${cy}" rx="21" ry="17" fill="#fff" ${st(4)}/><circle cx="${cx + 1}" cy="${cy + 2}" r="11.5" fill="#4A3426"/><circle cx="${cx + 1}" cy="${cy + 2}" r="6" fill="#1E1E1E"/><circle cx="${cx + 5}" cy="${cy - 2}" r="3.6" fill="#fff"/>`;
        if (k === 'medio') s += `<path d="M${cx - 24},${cy - 20} L${cx + 24},${cy - 20} L${cx + 24},${cy + 1} Q${cx},${cy + 4} ${cx - 24},${cy + 1}Z" fill="${SK}"/><path d="M${cx - 21},${cy + 1} Q${cx},${cy + 4} ${cx + 21},${cy + 1}" fill="none" ${st(4.5)}/>`;
        else s += `<path d="M${cx - 22},${cy - 4} Q${cx},${cy - 22} ${cx + 22},${cy - 4}" fill="none" ${st(5.5)}/>`;
        return s + `<path d="M${cx - 14},${cy + 24} Q${cx},${cy + 30} ${cx + 14},${cy + 24}" fill="none" stroke="${SK2}" stroke-width="3.5" stroke-linecap="round"/><path d="M${cx + 30 * lado},${cy - 4} l${10 * lado},-4 M${cx + 30 * lado},${cy + 4} l${10 * lado},3" stroke="${SK2}" stroke-width="3" stroke-linecap="round"/>`;
      }
      if (k === 'mareado') return `<g class="esp" data-c="${cx},${cy}"><path d="M${cx},${cy} m-2,0 a2,2 0 1,1 4,0 a5,5 0 1,1 -9,0 a8,8 0 1,1 15,0 a11,11 0 1,1 -21,0 a14,14 0 1,1 27,0" fill="none" ${st(4)}/></g>`;
      if (k === 'dolor') return `<path d="M${cx + 16 * lado},${cy - 13} L${cx - 12 * lado},${cy} L${cx + 16 * lado},${cy + 13}" fill="none" ${st(5.5)}/>`;
      if (k === 'sorpresa') return `<ellipse cx="${cx}" cy="${cy - 2}" rx="24" ry="22" fill="#fff" ${st(4)}/><circle cx="${cx}" cy="${cy}" r="6" fill="#1E1E1E"/>`;
      if (k === 'feliz') return `<path d="M${cx - 20},${cy + 6} Q${cx},${cy - 14} ${cx + 20},${cy + 6}" fill="none" ${st(5.5)}/><path d="M${cx + 28 * lado},${cy - 2} l${11 * lado},-6 M${cx + 28 * lado},${cy + 6} l${11 * lado},4" stroke="${SK2}" stroke-width="3" stroke-linecap="round"/>`;
      return `<path d="M${cx - 20},${cy} Q${cx},${cy + 10} ${cx + 20},${cy}" fill="none" ${st(5.5)}/>`;   // cerrados
    };
    const CEJAS = {
      normal: [[0, 0], [0, 0]], dolor: [[-6, -16], [-6, 16]], arriba: [[-14, -6], [-14, 6]], alegre: [[-8, -4], [-8, 4]], duda: [[-14, -6], [2, 0]], serio: [[6, 8], [6, -8]]
    };
    const ceja = (cx, cy, dy, rot, lado) => `<g transform="translate(${cx} ${cy + dy}) rotate(${rot})"><path d="M${-40 * lado},8 C${-30 * lado},-10 ${10 * lado},-16 ${40 * lado},-4 C${42 * lado},4 ${38 * lado},8 ${32 * lado},8 C${8 * lado},0 ${-18 * lado},2 ${-36 * lado},14 C${-42 * lado},16 ${-44 * lado},12 ${-40 * lado},8Z" fill="#7A746E" ${st(3.5)}/><path d="M${-24 * lado},2 L${-12 * lado},-6 M${0},-6 L${12 * lado},-8 M${22 * lado},-6 L${30 * lado},-4" stroke="${MU3}" stroke-width="3" stroke-linecap="round"/></g>`;
    const BOCAS = {
      cerrada: `<path d="M316,376 Q350,394 384,376" fill="none" ${st(4.5)}/>`,
      sonrisa: `<path d="M312,370 Q350,374 388,370 Q382,412 350,414 Q318,412 312,370Z" fill="#6A2E2E" ${st(4.5)}/><path d="M318,372 Q350,376 382,372 L380,384 Q350,388 320,384Z" fill="#fff"/><path d="M330,404 Q350,394 370,404 Q350,414 330,404Z" fill="#E07A7A"/>`,
      o: `<ellipse cx="350" cy="386" rx="17" ry="21" fill="#6A2E2E" ${st(4.5)}/><path d="M338,398 Q350,392 362,398 Q350,406 338,398Z" fill="#E07A7A"/>`,
      dolor: `<path d="M306,368 L394,368 Q400,392 386,402 L314,402 Q300,392 306,368Z" fill="#fff" ${st(4.5)}/><path d="M309,385 L391,385 M328,368 L328,402 M350,368 L350,402 M372,368 L372,402" stroke="${OL}" stroke-width="3"/>`,
      ondulada: `<path d="M310,386 q10,-11 20,0 t20,0 t20,0 t20,0" fill="none" ${st(4.5)}/>`,
      habla1: `<path d="M326,376 Q350,372 374,376 Q370,396 350,398 Q330,396 326,376Z" fill="#6A2E2E" ${st(4)}/><path d="M330,377 Q350,380 370,377 L368,384 Q350,386 332,384Z" fill="#fff"/>`,
      habla2: `<path d="M318,372 Q350,370 382,372 Q378,406 350,408 Q322,406 318,372Z" fill="#6A2E2E" ${st(4.5)}/><path d="M322,373 Q350,376 378,373 L376,383 Q350,386 324,383Z" fill="#fff"/><path d="M334,400 Q350,392 366,400 Q350,408 334,400Z" fill="#E07A7A"/>`,
      habla3: `<path d="M310,368 Q350,368 390,368 Q386,422 350,426 Q314,422 310,368Z" fill="#6A2E2E" ${st(4.5)}/><path d="M314,369 Q350,372 386,369 L384,381 Q350,385 316,381Z" fill="#fff"/><path d="M330,414 Q350,398 370,414 Q350,426 330,414Z" fill="#E07A7A"/>`,
      grito: `<path d="M296,364 Q350,368 404,364 Q398,442 350,446 Q302,442 296,364Z" fill="#6A2E2E" ${st(4.5)}/><path d="M304,366 Q350,370 396,366 L394,380 Q350,384 306,380Z" fill="#fff"/><path d="M318,430 Q350,408 382,430 Q350,450 318,430Z" fill="#E07A7A"/>`
    };
    const arms = [brazo(1, P), brazo(-1, P)];
    arms[0].setAttribute('class', 'brazo-izq'); arms[1].setAttribute('class', 'brazo-der');
    body.appendChild(arms[0]); body.appendChild(arms[1]);
    const cache = {};
    const set = (k, v, f) => { if (cache[k] !== v) { cache[k] = v; f(v); } };
    function ponBrazo(i, spec, wig = 0) {
      const [s, e, m, h] = typeof spec === 'string' ? BRAZOS[spec] : spec;
      const a = arms[i], sx = i ? -1 : 1, X = i ? 485 : 215;
      a.setAttribute('transform', `translate(${X} 478) scale(${sx} 1)`);
      a.querySelector('.sup').setAttribute('transform', `rotate(${(s + wig).toFixed(2)})`);
      a.querySelector('.ant').setAttribute('transform', `translate(0 185) rotate(${e.toFixed(2)})`);
      const mano = a.querySelector('.mano'); mano.setAttribute('transform', `translate(0 175) rotate(${(h - s - wig - e).toFixed(2)})`);
      set('m' + i, m, v => mano.querySelectorAll('[data-m]').forEach(n => n.style.display = n.dataset.m === v ? '' : 'none'));
    }
    function ponPierna(i, spec) {
      const [h, k, m] = typeof spec === 'string' ? PIERNAS[spec] : spec, L = legs[i];
      L.querySelector('.cad').setAttribute('transform', `rotate(${h.toFixed(2)})`);
      L.querySelector('.mus').setAttribute('transform', `scale(1 ${(m ?? 1).toFixed(3)})`);
      L.querySelector('.pan').setAttribute('transform', `translate(0 ${(230 * (m ?? 1)).toFixed(1)}) rotate(${k.toFixed(2)})`);
    }
    const r = {
      g: root,
      // p: { izq, der: nombre de postura o [hombro, codo, mano, ángulo]; ojos; cejas; boca; habla (0..4); tilt; wigI; wigD }
      pose(p = {}) {
        ponBrazo(0, p.izq || 'abajo', p.wigI || 0); ponBrazo(1, p.der || 'abajo', p.wigD || 0);
        set('ojos', p.ojos || 'abiertos', v => H('.ojos').innerHTML = ojo(302, 262, v === 'guino' ? 'abiertos' : v, -1) + ojo(398, 262, v === 'guino' ? 'feliz' : v, 1));
        set('cejas', p.cejas || 'normal', v => { const c = CEJAS[v]; H('.cejas').innerHTML = ceja(300, 222, c[0][0], c[0][1], -1) + ceja(400, 222, c[1][0], c[1][1], 1); });
        // habla: 0..4 (apertura al hablar, sincronizada con la voz) tiene prioridad sobre boca
        set('boca', p.habla > 0 ? ['cerrada', 'habla1', 'habla2', 'habla3', 'grito'][Math.min(4, Math.round(p.habla))] : (p.boca || 'cerrada'), v => H('.boca').innerHTML = BOCAS[v]);
        head.setAttribute('transform', `rotate(${(p.tilt || 0).toFixed(2)} 350 420) translate(350 420) scale(1.14) translate(-350 -420)`);
        ponPierna(0, p.pIzq || 'de_pie'); ponPierna(1, p.pDer || 'de_pie');
        set('sombra', p.sombra !== false, v => body.querySelector('.sombra').style.display = v ? '' : 'none');
        for (const k of ['hielo', 'curita', 'sudor', 'gorro', 'ojeras', 'termometro']) set(k, !!p[k], v => H('.' + k).style.display = v ? '' : 'none');
        if ((p.ojos || '') === 'mareado') H('.ojos').querySelectorAll('.esp').forEach((e, i) => { const [x, y] = e.dataset.c.split(','); e.setAttribute('transform', `rotate(${((p.giro || 0) * (i ? -1 : 1)).toFixed(1)} ${x} ${y})`); });
        return r;
      },
      // Punto (x, y) del sistema de la mano i (0 izquierda en pantalla, 1 derecha), en coordenadas del <svg>.
      mano(i, x = 0, y = 0) {
        const m = arms[i].querySelector('.mano').getCTM(), q = { x: m.a * x + m.c * y + m.e, y: m.b * x + m.d * y + m.f };
        return q;
      },
      // Coloca el centro del cuerpo (cadera) en (cx, cy) con giro alrededor de ese centro.
      placeC(cx, cy, s = 1, o = 1, rot = 0) {
        root.setAttribute('transform', `translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(${rot.toFixed(2)}) scale(${s.toFixed(4)}) translate(0 520)`);
        root.setAttribute('opacity', Math.max(0, Math.min(1, o)).toFixed(3)); root.style.display = o <= .001 ? 'none' : '';
        return r;
      },
      cabeza(x = 350, y = 262) { const m = head.getCTM(); return { x: m.a * x + m.c * y + m.e, y: m.b * x + m.d * y + m.f }; },
      pie(i, x = -40, y = 10) { const m = legs[i].querySelector('.zap').getCTM(); return { x: m.a * x + m.c * y + m.e, y: m.b * x + m.d * y + m.f }; },
      place(x, y, s = 1, o = 1, rot = 0, sy = null) {
        root.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(2)}) scale(${s.toFixed(4)} ${(sy ?? s).toFixed(4)})`);
        root.setAttribute('opacity', Math.max(0, Math.min(1, o)).toFixed(3)); root.style.display = o <= .001 ? 'none' : '';
        return r;
      }
    };
    r.pose();
    return r;
  };
  window.Rodrigo.credencial = credencial;
  window.Rodrigo.BRAZOS = BRAZOS;
  window.Rodrigo.PIERNAS = PIERNAS;
})();
