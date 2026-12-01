// Doctora Ania articulada: cabeza original del diseñador (ojos y bocas para hablar) + cuerpo vectorial animable.
// Uso: const a = Ania(svgPadre, { sprites: 'ruta/a/marca/annia/sprites/' }); a.pose({...}); a.place(x, y, escala)
// Medidas de diseño = píxeles del sprite pose3 (1720 × 2480). (x, y) en place() es el punto entre los pies.
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const FUR = '#928F8B', FUR2 = '#807C78', FUR3 = '#726F6D', COAT = '#F4F6F8', LINE = '#4E4E4E', LINING = '#CCDCED';
  const TOP = '#4680CE', PANT = '#245AA8', PANT2 = '#1C5292', SHOE = '#FC4E56', SHOE2 = '#BE3C46', GREY = '#D2D6DA';
  const st = (w = 5) => `stroke="${LINE}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const OJOS = ['abiertos', 'medio', 'cerrados', 'guino'];

  const PIN = (s = 1) => `<g transform="scale(${s})"><path d="M0,26 C-14,10 -22,0 -22,-10 C-22,-23 -12,-32 0,-32 C12,-32 22,-23 22,-10 C22,0 14,10 0,26Z" fill="#FC4E56"/><path d="M0,26 C8,14 16,4 20,-6 C10,6 -6,8 -18,4 C-12,12 -6,18 0,26Z" fill="#245AA8"/><rect x="-3.5" y="-22" width="7" height="20" rx="2" fill="#fff"/><rect x="-10" y="-15.5" width="20" height="7" rx="2" fill="#fff"/></g>`;
  const BOLSA = `<path d="M-120,40 L120,30 L132,330 L-108,342Z" fill="${GREY}"/><path d="M-62,60 C-62,30 62,26 62,56 C62,80 -62,86 -62,60Z" fill="#fff"/><g transform="translate(6 170)">${PIN(1.9)}</g>
    <text x="10" y="262" font-size="34" font-weight="800" fill="#245AA8" text-anchor="middle" font-family="Inter,sans-serif">Farmacias</text><text x="10" y="294" font-size="34" font-weight="800" fill="#245AA8" text-anchor="middle" font-family="Inter,sans-serif">24 horas</text><text x="10" y="326" font-size="34" font-weight="800" fill="#4680CE" text-anchor="middle" font-family="Inter,sans-serif">Contigo</text>`;

  // Patitas: muñeca en el origen, dedos hacia +y.
  const dedo = (x, y, r = 17) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.15}" fill="${FUR}"/>`;
  const MANOS = {
    abierta: `${dedo(-36, 92)}${dedo(-13, 108)}${dedo(13, 108)}${dedo(36, 92)}<ellipse cx="-50" cy="46" rx="15" ry="20" fill="${FUR}" transform="rotate(-30 -50 46)"/>
      <path d="M-44,-4 C-54,36 -48,74 -32,92 L32,92 C48,74 54,36 44,-4 C26,-16 -26,-16 -44,-4Z" fill="${FUR}"/>
      <path d="M0,46 C18,46 30,58 30,70 C30,84 16,88 0,82 C-16,88 -30,84 -30,70 C-30,58 -18,46 0,46Z" fill="${FUR3}"/>
      ${[[-36, 98], [-13, 114], [13, 114], [36, 98]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="9" fill="${FUR3}"/><path d="M${x - 4},${y + 16} L${x},${y + 30} L${x + 4},${y + 16}Z" fill="#3A3A3A"/>`).join('')}`,
    relajada: `<path d="M-40,-4 C-48,40 -44,84 -26,104 C-8,116 8,116 26,104 C44,84 48,40 40,-4 C24,-16 -24,-16 -40,-4Z" fill="${FUR}"/><path d="M-14,70 C-14,90 -12,100 -10,106 M8,72 C8,92 8,102 6,108" stroke="${FUR3}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M30,10 C40,40 42,70 32,92" stroke="${FUR2}" stroke-width="12" fill="none" stroke-linecap="round" opacity=".6"/>`,
    puno: `<path d="M-42,-6 C-48,30 -46,62 -32,78 C-14,88 14,88 32,78 C46,62 48,30 42,-6 C24,-16 -24,-16 -42,-6Z" fill="${FUR}"/><path d="M-20,58 L-20,80 M0,60 L0,84 M20,58 L20,80" stroke="${FUR3}" stroke-width="5" stroke-linecap="round"/><path d="M-40,18 C-20,10 0,14 8,26 C0,36 -22,36 -40,32Z" fill="${FUR2}"/>`,
    senala: `<path d="M-14,60 L-14,132 Q-14,146 0,146 Q14,146 14,132 L14,60Z" fill="${FUR}"/><ellipse cx="0" cy="136" rx="8" ry="8" fill="${FUR3}"/><path d="M-42,-6 C-48,30 -46,62 -32,78 C-14,88 14,88 32,78 C46,62 48,30 42,-6 C24,-16 -24,-16 -42,-6Z" fill="${FUR}"/><path d="M20,58 L20,80 M32,50 L32,70" stroke="${FUR3}" stroke-width="5" stroke-linecap="round"/><path d="M-40,18 C-20,10 0,14 8,26 C0,36 -22,36 -40,32Z" fill="${FUR2}"/>`,
    pulgar: `<path d="M-40,-24 L-40,-78 Q-40,-96 -24,-96 Q-8,-96 -8,-78 L-8,-24Z" fill="${FUR}"/><ellipse cx="-24" cy="-86" rx="8" ry="8" fill="${FUR3}"/><path d="M-48,-30 L34,-30 C52,-30 54,40 36,46 L-48,46 C-58,40 -58,-30 -48,-30Z" fill="${FUR}"/><path d="M14,-12 L46,-12 M14,8 L48,8 M14,28 L44,28" stroke="${FUR3}" stroke-width="5" stroke-linecap="round"/>`,
    bolsa: `<g class="b"><g transform="translate(0 24)">${BOLSA}</g></g><path d="M-40,-30 L36,-30 C52,-30 54,36 36,40 L-40,40 C-54,36 -54,-30 -40,-30Z" fill="${FUR}"/><path d="M-20,-30 L-20,-6 M0,-30 L0,-4 M20,-30 L20,-6" stroke="${FUR3}" stroke-width="5" stroke-linecap="round"/>`
  };
  function brazo(lado) {
    const g = document.createElementNS(NS, 'g');
    g.innerHTML = `<g class="sup"><g class="ant" transform="translate(0 320)">
          <path d="M-50,-16 C-52,100 -48,200 -43,292 L43,292 C48,200 52,100 50,-16 C34,-32 -34,-32 -50,-16Z" fill="${COAT}" ${st()}/>
          <path d="M-43,268 L43,268" ${st(4)}/><path d="M22,0 C28,100 28,200 24,262" stroke="${LINING}" stroke-width="11" fill="none" stroke-linecap="round" opacity=".7"/>
          <g class="mano" transform="translate(0 290)">${Object.entries(MANOS).map(([k, v]) => `<g data-m="${k}" style="display:none">${k === 'bolsa' && lado < 0 ? v.replace('<g class="b">', '<g class="b" transform="scale(-1 1)">') : v}</g>`).join('')}</g></g>
        <path d="M-58,-48 C-62,100 -57,232 -51,336 L51,336 C57,232 62,100 58,-48 C38,-70 -38,-70 -58,-48Z" fill="${COAT}" ${st()}/>
        <path d="M28,-40 C36,100 36,230 31,330" stroke="${LINING}" stroke-width="12" fill="none" stroke-linecap="round" opacity=".7"/></g>`;
    return g;
  }
  function pierna() {
    const g = document.createElementNS(NS, 'g');
    g.innerHTML = `<g class="cad"><g class="pan" transform="translate(0 430)">
          <path d="M-56,-20 C-64,80 -62,200 -50,330 C-46,380 -44,410 -44,436 L44,436 C44,410 46,380 50,330 C62,200 64,80 56,-20Z" fill="${PANT}"/><path d="M20,-10 C34,80 36,200 28,330 C26,380 24,410 22,436 L44,436 C44,410 46,380 50,330 C62,200 64,80 56,-20Z" fill="${PANT2}"/>
          <g class="zap" transform="translate(0 430)"><path d="M-58,-10 C-80,20 -92,60 -86,96 L80,96 C86,60 76,20 56,-10 C30,-24 -30,-24 -58,-10Z" fill="${SHOE}"/><path d="M34,-16 C60,8 74,46 70,84 L80,96 C86,60 76,20 56,-10Z" fill="${SHOE2}"/><path d="M-88,72 L82,72 L80,98 L-86,98Z" fill="${SHOE2}"/><path d="M-30,10 L-6,24 M-34,32 L-10,46" stroke="${SHOE2}" stroke-width="9" stroke-linecap="round"/></g></g>
        <g class="mus"><path d="M-74,-60 C-76,-120 76,-120 74,-60 C76,90 68,280 56,436 L-56,436 C-68,280 -76,90 -74,-60Z" fill="${PANT}"/><path d="M34,-80 C44,110 42,290 30,436 L56,436 C68,280 76,90 74,-60Z" fill="${PANT2}"/></g></g>`;
    return g;
  }

  const BRAZOS = {
    abajo: [12, -14, 'relajada', 4], saludo: [95, 75, 'abierta', 182], senalar: [84, 6, 'senala', 90], presenta: [58, 32, 'abierta', 118],
    pulgar: [28, -124, 'pulgar', 0], cadera: [40, -86, 'puno', -40], bolsa: [6, -4, 'bolsa', 0], celebra: [150, 20, 'puno', 172], explica: [22, -96, 'abierta', 150], pensar: [26, -150, 'puno', 170]
  };
  const PIERNAS = { de_pie: [2, -2, 1], paso: [4, -26, .88], sentado: [18, -20, .3], cuclillas: [14, -28, .74], cruzada: [-10, 6, 1] };

  window.Ania = function (parent, opts = {}) {
    const SPR = opts.sprites || '../../marca/annia/sprites/';
    const root = document.createElementNS(NS, 'g'); parent.appendChild(root);
    const body = document.createElementNS(NS, 'g'); body.setAttribute('transform', 'translate(-850 -2430)'); root.appendChild(body);
    body.innerHTML = `<ellipse class="sombra" cx="850" cy="2426" rx="330" ry="30" fill="#000" opacity=".12"/>
      <g class="cola"><path class="c2" d="" fill="none" stroke="${FUR2}" stroke-width="52" stroke-linecap="round" stroke-linejoin="round"/><path class="c1" d="" fill="none" stroke="${FUR}" stroke-width="38" stroke-linecap="round" stroke-linejoin="round"/></g>
      <path d="M716,1380 L944,1380 C952,1440 950,1500 944,1560 C890,1586 770,1586 716,1560 C710,1500 708,1440 716,1380Z" fill="${PANT}"/>
      <g class="pierna-izq"></g><g class="pierna-der"></g>
      <path d="M736,780 C716,960 722,1200 744,1404 C800,1424 860,1424 916,1404 C938,1200 944,960 924,780Z" fill="${TOP}"/>
      <path d="M752,1300 C800,1280 860,1280 908,1300 C860,1292 800,1292 752,1300Z" fill="#3A6FB6" opacity=".7"/>
      <path d="M742,600 C746,660 742,720 728,786 L830,930 L932,786 C918,720 914,660 918,600Z" fill="${FUR}"/>
      <path d="M880,620 C884,690 900,740 932,786 L900,840 C890,770 878,700 868,640Z" fill="${FUR2}"/>
      <path d="M760,800 L830,940 L900,800 L912,830 L830,1000 L748,830Z" fill="${TOP}"/>
      <g class="bata">
        <path d="M728,786 C700,800 668,812 640,826 C612,840 600,870 604,910 C612,1010 640,1110 646,1220 C648,1290 634,1340 620,1400 C604,1470 594,1540 590,1604 C640,1610 690,1608 724,1600 C746,1520 776,1460 800,1392 C792,1250 788,1120 790,1000 C774,930 752,860 728,786Z" fill="${COAT}" ${st()}/>
        <path d="M932,786 C960,800 992,812 1020,826 C1048,840 1060,870 1056,910 C1048,1010 1020,1110 1014,1220 C1012,1290 1026,1340 1040,1400 C1056,1470 1066,1540 1070,1604 C1020,1610 970,1608 936,1600 C914,1520 884,1460 860,1392 C868,1250 872,1120 870,1000 C886,930 908,860 932,786Z" fill="${COAT}" ${st()}/>
        <path d="M728,786 L700,850 L728,862 L742,960 C760,900 772,850 744,800Z" fill="${COAT}" ${st(4.5)}/><path d="M932,786 L960,850 L932,862 L918,960 C900,900 888,850 916,800Z" fill="${COAT}" ${st(4.5)}/>
        <path d="M782,1010 C778,1140 784,1280 792,1390" stroke="${LINING}" stroke-width="12" fill="none" stroke-linecap="round" opacity=".8"/><path d="M878,1010 C882,1140 876,1280 868,1390" stroke="${LINING}" stroke-width="12" fill="none" stroke-linecap="round" opacity=".8"/>
        <path d="M640,1240 C660,1300 690,1330 724,1340" stroke="${LINING}" stroke-width="10" fill="none" stroke-linecap="round" opacity=".6"/>
        <g class="gafete" transform="translate(952 1050)"><rect x="-50" y="-76" width="100" height="152" rx="14" fill="${GREY}"/><g transform="translate(0 -18)">${PIN(1.25)}</g><text x="0" y="50" font-size="21" font-weight="800" fill="#245AA8" text-anchor="middle" font-family="Inter,sans-serif">Dra. Ania</text></g>
      </g>
      <g class="esteto" style="display:none"><path d="M760,780 C700,880 700,980 760,1060 M900,780 C930,860 920,960 880,1000" fill="none" stroke="#1E1E1E" stroke-width="16" stroke-linecap="round"/><path d="M760,1060 C770,1110 800,1130 820,1150" fill="none" stroke="#1E1E1E" stroke-width="12" stroke-linecap="round"/><circle cx="830" cy="1160" r="24" fill="#9AA3AD" stroke="#1E1E1E" stroke-width="8"/></g>
      <g class="cabeza"></g>`;
    const head = body.querySelector('.cabeza');
    const imgs = {};
    for (const o of OJOS) for (let m = 0; m < 5; m++) { const i = document.createElementNS(NS, 'image'); i.setAttribute('href', `${SPR}pose3-cabeza-${o}-${m}.png`); i.setAttribute('width', 1720); i.setAttribute('height', 682); i.style.visibility = 'hidden'; head.appendChild(i); imgs[o + '-' + m] = i; }
    const legs = [pierna(), pierna()];
    legs.forEach((L, i) => { L.setAttribute('transform', `translate(${i ? 905 : 755} 1470) scale(${i ? -1 : 1} 1)`); body.querySelector(i ? '.pierna-der' : '.pierna-izq').appendChild(L); });
    const arms = [brazo(1), brazo(-1)];
    body.insertBefore(arms[0], head); body.insertBefore(arms[1], head);
    const cache = {}; let cur = null;
    const set = (k, v, f) => { if (cache[k] !== v) { cache[k] = v; f(v); } };
    function ponBrazo(i, spec, wig = 0) {
      const [s, e, m, h] = typeof spec === 'string' ? BRAZOS[spec] : spec, a = arms[i];
      a.setAttribute('transform', `translate(${i ? 1036 : 624} 862) scale(${i ? -1 : 1} 1)`);
      a.querySelector('.sup').setAttribute('transform', `rotate(${(s + wig).toFixed(2)})`);
      a.querySelector('.ant').setAttribute('transform', `translate(0 320) rotate(${e.toFixed(2)})`);
      const mano = a.querySelector('.mano'); mano.setAttribute('transform', `translate(0 290) rotate(${(h - s - wig - e).toFixed(2)}) scale(1.28)`);
      set('m' + i, m, v => mano.querySelectorAll('[data-m]').forEach(n => n.style.display = n.dataset.m === v ? '' : 'none'));
    }
    function ponPierna(i, spec) {
      const [h, k, m] = typeof spec === 'string' ? PIERNAS[spec] : spec, L = legs[i];
      L.querySelector('.cad').setAttribute('transform', `rotate(${h.toFixed(2)})`);
      L.querySelector('.mus').setAttribute('transform', `scale(1 ${(m ?? 1).toFixed(3)})`);
      L.querySelector('.pan').setAttribute('transform', `translate(0 ${(430 * (m ?? 1)).toFixed(1)}) rotate(${k.toFixed(2)})`);
    }
    function cola(t = 0, amp = 1) {
      const base = [30, 8, -20, -48, -72, -88, -92, -80, -40, 18, 76], L = 64;
      let x = 990, y = 1420; const P = [[x, y]];
      base.forEach((b, i) => { const a = (b + amp * 9 * Math.sin(t * 2.2 - i * .45) * (i / base.length)) * Math.PI / 180; x += Math.cos(a) * L * (i > 8 ? .7 : 1); y += Math.sin(a) * L * (i > 8 ? .7 : 1); P.push([x, y]); });
      let d = `M${P[0][0].toFixed(1)},${P[0][1].toFixed(1)}`;
      for (let i = 0; i < P.length - 1; i++) { const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)]; d += ` C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)},${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)},${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`; }
      body.querySelector('.cola .c1').setAttribute('d', d); body.querySelector('.cola .c2').setAttribute('d', d);
    }
    const r = {
      g: root,
      // p: { ojos: abiertos|medio|cerrados|guino, boca: 0..4, tilt, izq, der (postura o [hombro, codo, mano, ángulo]), wigI, wigD,
      //      pIzq, pDer (postura o [cadera, rodilla, escala del muslo]), t (para la cola), cola (amplitud), estetoscopio, gafete, sombra }
      pose(p = {}) {
        const k = (p.ojos || 'abiertos') + '-' + (p.boca ?? 0);
        if (cur !== k) { if (cur) imgs[cur].style.visibility = 'hidden'; imgs[k].style.visibility = 'visible'; cur = k; }
        head.setAttribute('transform', `rotate(${(p.tilt || 0).toFixed(2)} 850 680)`);
        ponBrazo(0, p.izq || 'abajo', p.wigI || 0); ponBrazo(1, p.der || 'abajo', p.wigD || 0);
        ponPierna(0, p.pIzq || 'de_pie'); ponPierna(1, p.pDer || 'de_pie');
        cola(p.t || 0, p.cola ?? 1);
        set('est', !!p.estetoscopio, v => body.querySelector('.esteto').style.display = v ? '' : 'none');
        set('gaf', p.gafete !== false, v => body.querySelector('.gafete').style.display = v ? '' : 'none');
        set('som', p.sombra !== false, v => body.querySelector('.sombra').style.display = v ? '' : 'none');
        return r;
      },
      place(x, y, s = 1, o = 1, rot = 0) {
        root.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(2)}) scale(${s.toFixed(4)})`);
        root.setAttribute('opacity', Math.max(0, Math.min(1, o)).toFixed(3)); root.style.display = o <= .001 ? 'none' : '';
        return r;
      },
      mano(i, x = 0, y = 0) { const m = arms[i].querySelector('.mano').getCTM(); return { x: m.a * x + m.c * y + m.e, y: m.b * x + m.d * y + m.f }; },
      cabeza(x = 850, y = 380) { const m = head.getCTM(); return { x: m.a * x + m.c * y + m.e, y: m.b * x + m.d * y + m.f }; }
    };
    r.pose();
    return r;
  };
  // Ciclo de caminata de frente: fase en ciclos (1 = dos pasos). Devuelve piernas, brazos, rebote (en unidades de diseño) e inclinación.
  window.Ania.caminar = (fase, braceo = 1) => {
    const a = fase * Math.PI * 2, s = Math.sin(a), l = Math.max(0, s), rr = Math.max(0, -s);
    return {
      pIzq: [3 + 4 * l, -34 * l, 1 - .14 * l], pDer: [3 + 4 * rr, -34 * rr, 1 - .14 * rr],
      izq: [10 + 14 * braceo * s, -10 - 12 * braceo * Math.max(0, s), 'relajada', 8], der: [10 - 14 * braceo * s, -10 - 12 * braceo * Math.max(0, -s), 'relajada', 8],
      bob: -Math.abs(Math.cos(a)) * 26, tilt: 2.5 * s
    };
  };
  window.Ania.BRAZOS = BRAZOS;
  window.Ania.PIERNAS = PIERNAS;
  // Rutas de las 20 imágenes de la cabeza, para precargarlas antes de renderizar.
  window.Ania.imagenes = (spr = '../../marca/annia/sprites/') => OJOS.flatMap(o => [0, 1, 2, 3, 4].map(m => `${spr}pose3-cabeza-${o}-${m}.png`));
})();
