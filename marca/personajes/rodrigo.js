// Don Rodrigo Durán: señor de unos 60 años, bigote canoso, playera amarilla con detalles azul marino.
// Personaje vectorial animable en el estilo plano de la Doctora Ania (contorno oscuro y sombras planas).
// Uso: const r = Rodrigo(svgPadre); r.pose({...}); r.place(x, y, escala, opacidad, giro)
// (x, y) es el punto entre los pies. Medidas de diseño: 700 × 1400 unidades.
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const OL = '#3A3A3A', SK = '#E0A982', SK2 = '#C98E68', HR = '#A3A3A3', HR2 = '#7E7E7E', HR3 = '#DADADA';
  const MU = '#8C8680', MU2 = '#5F5A55', MU3 = '#CFCAC4', YE = '#FFD43B', YE2 = '#E6B623', NV = '#1B2A4E';
  const PA = '#C9B58D', PA2 = '#AD9A72', SH = '#5A3E2B';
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

  function brazo(lado) {
    // Brazo con el hombro en el origen, apuntando hacia abajo (+y). Codo a 185 y muñeca a 175 del codo.
    const g = document.createElementNS(NS, 'g');
    g.innerHTML = `<g class="sup"><path d="M-32,100 L-30,196 L30,196 L32,100Z" fill="${SK}" ${st()}/>
        <g class="ant" transform="translate(0 185)">
          <path d="M-31,-14 C-33,60 -28,120 -25,178 L25,178 C28,120 33,60 31,-14 C22,-26 -22,-26 -31,-14Z" fill="${SK}" ${st()}/>
          <path d="M8,10 C12,60 12,120 10,170" fill="none" stroke="${SK2}" stroke-width="10" stroke-linecap="round" opacity=".55"/>
          <g class="mano" transform="translate(0 175)">${Object.entries(MANOS).map(([k, v]) => `<g data-m="${k}" style="display:none">${k === 'tarjeta' && lado < 0 ? v.replace(`<g transform="translate(0 -66)">`, `<g transform="translate(0 -66) scale(-1 1)">`) : v}</g>`).join('')}</g>
        </g>
        <path d="M-50,-30 C-53,40 -48,92 -45,124 L45,124 C48,92 53,40 50,-30 C32,-44 -32,-44 -50,-30Z" fill="${YE}" ${st()}/>
        <path d="M22,-30 C34,20 36,80 34,120 L45,124 C48,92 53,40 50,-30 C42,-36 32,-38 22,-30Z" fill="${YE2}"/>
        <path d="M-47,104 L47,104 L45,124 L-45,124Z" fill="${NV}" ${st(4)}/>
      </g>`;
    return g;
  }

  // Posturas de brazo: [hombro°, codo°, mano, ángulo de la mano en el mundo°]
  const BRAZOS = {
    abajo: [10, -8, 'abierta', 8], gol: [148, 22, 'puno', 172], tarjeta: [172, -4, 'tarjeta', 0],
    pulgar: [28, -122, 'pulgar', 0], mostrar: [82, 28, 'tarjeta', 0], saludo: [100, 72, 'abierta', 182], cadera: [42, -84, 'puno', -40]
  };

  window.Rodrigo = function (parent) {
    const root = document.createElementNS(NS, 'g'); parent.appendChild(root);
    const body = document.createElementNS(NS, 'g'); body.setAttribute('transform', 'translate(-350 -1400)'); root.appendChild(body);
    body.innerHTML = `
      <ellipse cx="350" cy="1394" rx="230" ry="22" fill="#000" opacity=".12"/>
      <path d="M218,826 L482,826 C489,900 489,1000 481,1100 L471,1362 L372,1362 L360,946 L350,934 L340,946 L328,1362 L229,1362 L219,1100 C211,1000 211,900 218,826Z" fill="${PA}" ${st()}/>
      <path d="M440,880 C452,1000 452,1150 448,1360 L471,1362 L481,1100 C489,1000 489,900 482,826Z" fill="${PA2}"/>
      <path d="M282,960 L280,1350 M418,960 L420,1350" stroke="${PA2}" stroke-width="4" stroke-linecap="round"/>
      <path d="M222,1350 L332,1350 C338,1364 340,1380 336,1394 L194,1394 C190,1374 202,1356 222,1350Z" fill="${SH}" ${st()}/>
      <path d="M478,1350 L368,1350 C362,1364 360,1380 364,1394 L506,1394 C510,1374 498,1356 478,1350Z" fill="${SH}" ${st()}/>
      <path d="M196,1384 L336,1384 M364,1384 L504,1384" stroke="#2E2E2E" stroke-width="9"/>
      <path d="M312,380 L314,452 L386,452 L388,380Z" fill="${SK}" ${st()}/><path d="M314,392 C330,412 370,412 386,392 L386,420 C370,432 330,432 314,420Z" fill="${SK2}"/>
      <path d="M205,462 C230,448 275,440 312,436 L388,436 C425,440 470,448 495,462 C505,500 500,540 490,565 C500,620 513,690 501,760 C497,795 491,820 487,840 C420,854 280,854 213,840 C209,820 203,795 199,760 C187,690 200,620 210,565 C200,540 195,500 205,462Z" fill="${YE}" ${st()}/>
      <path d="M468,470 C492,520 488,560 480,582 C497,644 502,722 487,838 C477,841 466,843 456,844 C472,742 469,652 456,584 C468,544 472,504 468,470Z" fill="${YE2}"/>
      <path d="M236,700 C300,736 400,736 464,700" fill="none" stroke="${YE2}" stroke-width="6" stroke-linecap="round"/>
      <path d="M214,566 C204,640 196,700 206,790 L222,792 C214,700 220,640 230,570Z" fill="${NV}"/><path d="M486,566 C496,640 504,700 494,790 L478,792 C486,700 480,640 470,570Z" fill="${NV}"/>
      <path d="M306,434 L350,522 L394,434Z" fill="${NV}" ${st(4)}/><path d="M324,436 L350,492 L376,436Z" fill="${SK}"/><path d="M330,436 L350,478 L370,436" fill="none" stroke="${SK2}" stroke-width="4"/>
      <g class="cabeza"></g>`;
    const head = body.querySelector('.cabeza');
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
      <g class="cejas"></g><g class="ojos"></g>
      <ellipse cx="283" cy="318" rx="24" ry="12" fill="#E58F7A" opacity=".38"/><ellipse cx="417" cy="318" rx="24" ry="12" fill="#E58F7A" opacity=".38"/>
      <path d="M318,318 C304,336 298,356 302,376 M382,318 C396,336 402,356 398,376" fill="none" stroke="${SK2}" stroke-width="4" stroke-linecap="round"/>
      <path d="M337,266 C333,288 316,298 316,312 C316,328 334,334 350,331 C366,334 384,328 384,312 C384,298 367,288 363,266" fill="${SK}" ${st()}/>
      <path d="M330,322 Q340,326 344,320 M356,320 Q360,326 370,322" fill="none" stroke="${SK2}" stroke-width="4" stroke-linecap="round"/>
      <path d="M336,404 Q350,411 364,404" fill="none" stroke="${SK2}" stroke-width="4" stroke-linecap="round"/>
      <g class="boca"></g>
      <path d="M350,333 C372,326 400,326 420,338 C434,347 442,363 446,376 C432,368 417,364 404,364 C387,364 369,359 350,351 C331,359 313,364 296,364 C283,364 268,368 254,376 C258,363 266,347 280,338 C300,326 328,326 350,333Z" fill="${MU}" ${st(4.5)}/>
      <path d="M302,340 C292,346 284,354 278,364 M322,338 C312,346 306,354 302,360 M378,338 C388,346 394,354 398,360 M398,340 C408,346 416,354 422,364" fill="none" stroke="${MU3}" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M340,338 C334,344 330,350 328,356 M360,338 C366,344 370,350 372,356" fill="none" stroke="${MU2}" stroke-width="3.5" stroke-linecap="round"/>`;
    const H = sel => head.querySelector(sel);
    const ojo = (cx, cy, k, lado) => {
      if (k === 'abiertos' || k === 'medio') {
        let s = `<ellipse cx="${cx}" cy="${cy}" rx="21" ry="17" fill="#fff" ${st(4)}/><circle cx="${cx + 1}" cy="${cy + 2}" r="11.5" fill="#4A3426"/><circle cx="${cx + 1}" cy="${cy + 2}" r="6" fill="#1E1E1E"/><circle cx="${cx + 5}" cy="${cy - 2}" r="3.6" fill="#fff"/>`;
        if (k === 'medio') s += `<path d="M${cx - 24},${cy - 20} L${cx + 24},${cy - 20} L${cx + 24},${cy + 1} Q${cx},${cy + 4} ${cx - 24},${cy + 1}Z" fill="${SK}"/><path d="M${cx - 21},${cy + 1} Q${cx},${cy + 4} ${cx + 21},${cy + 1}" fill="none" ${st(4.5)}/>`;
        else s += `<path d="M${cx - 22},${cy - 4} Q${cx},${cy - 22} ${cx + 22},${cy - 4}" fill="none" ${st(5.5)}/>`;
        return s + `<path d="M${cx - 14},${cy + 24} Q${cx},${cy + 30} ${cx + 14},${cy + 24}" fill="none" stroke="${SK2}" stroke-width="3.5" stroke-linecap="round"/><path d="M${cx + 30 * lado},${cy - 4} l${10 * lado},-4 M${cx + 30 * lado},${cy + 4} l${10 * lado},3" stroke="${SK2}" stroke-width="3" stroke-linecap="round"/>`;
      }
      if (k === 'feliz') return `<path d="M${cx - 20},${cy + 6} Q${cx},${cy - 14} ${cx + 20},${cy + 6}" fill="none" ${st(5.5)}/><path d="M${cx + 28 * lado},${cy - 2} l${11 * lado},-6 M${cx + 28 * lado},${cy + 6} l${11 * lado},4" stroke="${SK2}" stroke-width="3" stroke-linecap="round"/>`;
      return `<path d="M${cx - 20},${cy} Q${cx},${cy + 10} ${cx + 20},${cy}" fill="none" ${st(5.5)}/>`;   // cerrados
    };
    const CEJAS = {
      normal: [[0, 0], [0, 0]], arriba: [[-14, -6], [-14, 6]], alegre: [[-8, -4], [-8, 4]], duda: [[-14, -6], [2, 0]], serio: [[6, 8], [6, -8]]
    };
    const ceja = (cx, cy, dy, rot, lado) => `<g transform="translate(${cx} ${cy + dy}) rotate(${rot})"><path d="M${-40 * lado},8 C${-30 * lado},-10 ${10 * lado},-16 ${40 * lado},-4 C${42 * lado},4 ${38 * lado},8 ${32 * lado},8 C${8 * lado},0 ${-18 * lado},2 ${-36 * lado},14 C${-42 * lado},16 ${-44 * lado},12 ${-40 * lado},8Z" fill="#7A746E" ${st(3.5)}/><path d="M${-24 * lado},2 L${-12 * lado},-6 M${0},-6 L${12 * lado},-8 M${22 * lado},-6 L${30 * lado},-4" stroke="${MU3}" stroke-width="3" stroke-linecap="round"/></g>`;
    const BOCAS = {
      cerrada: `<path d="M316,376 Q350,394 384,376" fill="none" ${st(4.5)}/>`,
      sonrisa: `<path d="M312,370 Q350,374 388,370 Q382,412 350,414 Q318,412 312,370Z" fill="#6A2E2E" ${st(4.5)}/><path d="M318,372 Q350,376 382,372 L380,384 Q350,388 320,384Z" fill="#fff"/><path d="M330,404 Q350,394 370,404 Q350,414 330,404Z" fill="#E07A7A"/>`,
      o: `<ellipse cx="350" cy="386" rx="17" ry="21" fill="#6A2E2E" ${st(4.5)}/><path d="M338,398 Q350,392 362,398 Q350,406 338,398Z" fill="#E07A7A"/>`,
      grito: `<path d="M296,364 Q350,368 404,364 Q398,442 350,446 Q302,442 296,364Z" fill="#6A2E2E" ${st(4.5)}/><path d="M304,366 Q350,370 396,366 L394,380 Q350,384 306,380Z" fill="#fff"/><path d="M318,430 Q350,408 382,430 Q350,450 318,430Z" fill="#E07A7A"/>`
    };
    const arms = [brazo(1), brazo(-1)];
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
    const r = {
      g: root,
      // p: { izq, der: nombre de postura o [hombro, codo, mano, ángulo]; ojos; cejas; boca; tilt; wigI; wigD }
      pose(p = {}) {
        ponBrazo(0, p.izq || 'abajo', p.wigI || 0); ponBrazo(1, p.der || 'abajo', p.wigD || 0);
        set('ojos', p.ojos || 'abiertos', v => H('.ojos').innerHTML = ojo(302, 262, v === 'guino' ? 'abiertos' : v, -1) + ojo(398, 262, v === 'guino' ? 'feliz' : v, 1));
        set('cejas', p.cejas || 'normal', v => { const c = CEJAS[v]; H('.cejas').innerHTML = ceja(300, 222, c[0][0], c[0][1], -1) + ceja(400, 222, c[1][0], c[1][1], 1); });
        set('boca', p.boca || 'cerrada', v => H('.boca').innerHTML = BOCAS[v]);
        head.setAttribute('transform', `rotate(${(p.tilt || 0).toFixed(2)} 350 420) translate(350 420) scale(1.14) translate(-350 -420)`);
        return r;
      },
      // Punto (x, y) del sistema de la mano i (0 izquierda en pantalla, 1 derecha), en coordenadas del <svg>.
      mano(i, x = 0, y = 0) {
        const m = arms[i].querySelector('.mano').getCTM(), q = { x: m.a * x + m.c * y + m.e, y: m.b * x + m.d * y + m.f };
        return q;
      },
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
})();
