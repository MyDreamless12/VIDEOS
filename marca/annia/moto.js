// Motoneta de reparto de Farmacias 24 Horas, en el estilo del dibujo original (pose-4-moto-reparto) y en las mismas
// medidas de diseño que la Ania articulada (ania.js): si se coloca con el mismo (x, y, escala) que Ania, ella queda
// sentada en el asiento. La motoneta mira hacia la derecha; las ruedas tocan el piso en y de diseño 2150, así que para
// apoyarla en el piso de la escena: y = piso + 280 * escala.
// Uso: const m = Ania.moto(gAtras, gAdelante)  (gAtras se dibuja antes que Ania y gAdelante después)
//      m.place(x, y, escala, distanciaRecorrida, t, opacidad)
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const AZ = '#1F4F97', AZ2 = '#18407C', AZ3 = '#16294F', HUB = '#CFE3F7', ROJO = '#F7525B', ROJO2 = '#D9404A', GRIS = '#4A4A4A';
  const PIN = s => `<g transform="scale(${s})"><circle r="30" fill="#fff"/><g transform="translate(0 2)"><path d="M0,26 C-14,10 -22,0 -22,-10 C-22,-23 -12,-32 0,-32 C12,-32 22,-23 22,-10 C22,0 14,10 0,26Z" fill="#FC4E56"/><path d="M0,26 C8,14 16,4 20,-6 C10,6 -6,8 -18,4 C-12,12 -6,18 0,26Z" fill="#245AA8"/><rect x="-3.5" y="-22" width="7" height="20" rx="2" fill="#fff"/><rect x="-10" y="-15.5" width="20" height="7" rx="2" fill="#fff"/></g></g>`;
  const rueda = (cx, cy) => `<g transform="translate(${cx} ${cy})"><circle r="150" fill="${AZ}"/><circle r="150" fill="none" stroke="${AZ3}" stroke-width="10"/><circle r="86" fill="${HUB}"/>
    <g class="rayos">${[0, 45, 90, 135].map(a => `<line x1="${(-70 * Math.cos(a * Math.PI / 180)).toFixed(1)}" y1="${(-70 * Math.sin(a * Math.PI / 180)).toFixed(1)}" x2="${(70 * Math.cos(a * Math.PI / 180)).toFixed(1)}" y2="${(70 * Math.sin(a * Math.PI / 180)).toFixed(1)}" stroke="${AZ2}" stroke-width="9" stroke-linecap="round"/>`).join('')}</g><circle r="16" fill="${AZ2}"/></g>`;

  window.Ania = window.Ania || {};
  window.Ania.moto = function (gAtras, gAdelante) {
    const A = document.createElementNS(NS, 'g'), B = document.createElementNS(NS, 'g'); gAtras.appendChild(A); gAdelante.appendChild(B);
    A.innerHTML = `<g class="humo">${[0, 1, 2].map(i => `<circle r="${44 - i * 8}" fill="#D9DDE3"/>`).join('')}</g>
      <g class="vel">${[[1230, 150], [1290, 110], [1350, 140]].map(([y, w]) => `<line x1="${300 - w}" y1="${y}" x2="300" y2="${y}" stroke="#C9D3E3" stroke-width="14" stroke-linecap="round"/>`).join('')}</g>
      <line x1="480" y1="1150" x2="480" y2="930" stroke="#C9D3E3" stroke-width="10" stroke-linecap="round"/>
      <g class="bandera"><path d="M480,940 C420,930 360,950 300,948 C330,972 330,990 300,1012 C360,1012 420,1020 480,1030Z" fill="${ROJO}"/></g>
      <rect x="330" y="1150" width="320" height="292" rx="34" fill="${ROJO}"/><path d="M330,1306 L650,1306 L650,1408 Q650,1442 616,1442 L364,1442 Q330,1442 330,1408Z" fill="${ROJO2}"/>
      <rect x="318" y="1136" width="344" height="60" rx="24" fill="${ROJO}" stroke="${ROJO2}" stroke-width="6"/>${Array.from({ length: 13 }, (_, i) => `<line x1="${342 + i * 24}" y1="1148" x2="${342 + i * 24}" y2="1184" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".85"/>`).join('')}
      <g transform="translate(490 1300)">${PIN(2)}</g>
      ${rueda(640, 2000)}${rueda(1640, 2000)}
      <path d="M560,1415 C600,1396 1100,1396 1182,1410 C1204,1440 1186,1472 1152,1472 L590,1472 C560,1472 548,1440 560,1415Z" fill="${GRIS}"/>
      <path d="M1500,1120 L1500,1040" stroke="${AZ3}" stroke-width="22" stroke-linecap="round"/><path d="M1440,1032 L1540,1032" stroke="#2B2B2B" stroke-width="26" stroke-linecap="round"/>`;
    B.innerHTML = `<path d="M470,1500 C470,1454 520,1440 600,1440 L1190,1440 C1252,1440 1282,1482 1282,1552 L1282,1722 C1282,1832 1212,1892 1110,1892 L590,1892 C500,1892 450,1832 452,1742Z" fill="${AZ}"/>
      <path d="M452,1742 C470,1840 520,1892 590,1892 L1110,1892 C1200,1892 1262,1846 1278,1770 C1200,1820 1000,1836 760,1834 C600,1832 500,1800 452,1742Z" fill="${AZ2}"/>
      ${[[1600, 120], [1640, 160], [1680, 120]].map(([y, w]) => `<path d="M${505},${y} L${505 + w},${y}" stroke="#fff" stroke-width="13" stroke-linecap="round"/>`).join('')}
      <path d="M760,1520 C830,1570 860,1660 858,1780" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".9"/>
      <path d="M560,1906 L1700,1906" stroke="${AZ3}" stroke-width="24" stroke-linecap="round"/>
      <path d="M1270,1842 L1462,1842 L1484,1892 L1258,1892Z" fill="${AZ3}"/>
      <path d="M1296,1842 C1294,1804 1322,1788 1356,1790 L1400,1798 C1442,1806 1464,1822 1466,1842Z" fill="#FC4E56"/><path d="M1294,1830 L1466,1830 L1466,1844 L1296,1844Z" fill="#BE3C46"/>
      <path d="M1420,1892 C1450,1762 1460,1562 1460,1382 C1460,1262 1470,1162 1500,1112 C1530,1100 1556,1106 1566,1126 C1562,1262 1582,1422 1622,1602 C1652,1732 1702,1832 1762,1892Z" fill="${AZ}"/>
      <path d="M1566,1126 C1562,1262 1582,1422 1622,1602 C1652,1732 1702,1832 1762,1892 L1700,1892 C1650,1800 1612,1700 1590,1560 C1572,1430 1560,1280 1566,1126Z" fill="${AZ2}"/>
      <path d="M1532,1210 C1536,1410 1566,1610 1650,1830" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".9"/>
      <circle cx="1556" cy="1112" r="52" fill="#2457A8"/><path d="M1586,1068 A46,46 0 0 1 1586,1156Z" fill="#FFD43B"/>
      <path d="M1516,1962 C1532,1862 1700,1838 1768,1904 L1790,1934 C1720,1900 1586,1900 1544,1962Z" fill="${AZ}"/>`;
    const humo = A.querySelectorAll('.humo circle'), rayos = A.querySelectorAll('.rayos'), bandera = A.querySelector('.bandera');
    return {
      place(x, y, s = 1, dist = 0, t = 0, o = 1) {
        const tf = `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(4)}) translate(-850 -2430)`;
        for (const g of [A, B]) { g.setAttribute('transform', tf); g.setAttribute('opacity', Math.max(0, Math.min(1, o)).toFixed(3)); g.style.display = o <= .001 ? 'none' : ''; }
        const ang = (dist / (150 * s)) * 180 / Math.PI;
        rayos.forEach(r => r.setAttribute('transform', `rotate(${ang.toFixed(1)})`));
        humo.forEach((c, i) => { const k = ((t * 1.6 + i / 3) % 1); c.setAttribute('cx', (420 - k * 260).toFixed(1)); c.setAttribute('cy', (1960 - k * 60 - i * 10).toFixed(1)); c.setAttribute('opacity', (dist ? .9 * (1 - k) : 0).toFixed(2)); });
        A.querySelector('.vel').setAttribute('opacity', dist ? '1' : '0');
        bandera.setAttribute('transform', `translate(480 985) skewY(${(6 * Math.sin(t * 9)).toFixed(2)}) scale(${(1 + .04 * Math.sin(t * 13)).toFixed(3)} 1) translate(-480 -985)`);
      }
    };
  };
})();
