// Video «El doctor que se tomó un vaso de bacterias»: dibujos propios (estilo plano de Ania, contorno #3A3A3A).
// Las personas reales de la historia (Robin Warren y Barry Marshall) solo salen como silueta, sin rasgos.
// Usa además AbDib (mundo, placa de Petri, cápsula), SeDib (pin del mapa), DiDib (etiquetas), TrDib, GenDib y Noche.
(() => {
  const OL = '#3A3A3A', NAVY = '#245AA7', NAVY2 = '#17295A', RED = '#FD4E57', YE = '#FFD43B', OK = '#20B26B', AZUL = '#4F8FD6', HP = '#7FC97A', HP2 = '#4E9A4A';
  const FONT = 'font-family="Inter,sans-serif"';
  const st = (w = 6, c = OL) => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const tx = (s, x, y, size, fill, w = 900, anchor = 'middle', extra = '') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${w}" fill="${fill}" text-anchor="${anchor}" dominant-baseline="middle" ${FONT} ${extra}>${s}</text>`;

  const chile = () => `<path d="M-20,-70 C-60,-40 -70,20 -40,70 C-20,100 20,110 30,90 C10,70 0,30 10,-20 C14,-50 0,-74 -20,-70Z" fill="${RED}" ${st(6)}/><path d="M-20,-70 C-24,-90 -10,-104 6,-100 C0,-90 -4,-80 -6,-72" fill="#5BB85F" ${st(5)}/><path d="M-30,-30 C-40,0 -40,30 -26,56" fill="none" stroke="#fff" stroke-width="8" opacity=".35" stroke-linecap="round"/>`;
  // la bacteria Helicobacter pylori: espiral con flagelos y carita pícara
  const hpylori = (s = 1) => `<g transform="scale(${s})"><path d="M-70,0 C-55,-30 -35,-30 -20,0 C-5,30 15,30 30,0 C45,-30 65,-30 80,0" fill="none" stroke="${OL}" stroke-width="46" stroke-linecap="round"/><path d="M-70,0 C-55,-30 -35,-30 -20,0 C-5,30 15,30 30,0 C45,-30 65,-30 80,0" fill="none" stroke="${HP}" stroke-width="34" stroke-linecap="round"/>
    ${[-14, 0, 14].map(d => `<path d="M80,0 c14,${d} 30,${d - 10} 46,${d}" fill="none" ${st(4)}/>`).join('')}<circle cx="-6" cy="8" r="7" fill="#fff" ${st(3)}/><circle cx="12" cy="8" r="7" fill="#fff" ${st(3)}/><circle cx="-5" cy="9" r="3.5" fill="${OL}"/><circle cx="13" cy="9" r="3.5" fill="${OL}"/><path d="M-8,-2 L0,2 M20,-2 L12,2" ${st(3)}/></g>`;
  // el estómago: .ulcera (llaga) y .bichos (bacterias)
  const estomago = () => `<path d="M-40,-150 C-40,-110 -30,-90 -60,-60 C-120,-10 -120,90 -40,130 C40,170 140,120 150,40 C158,-20 120,-60 70,-60 C30,-60 10,-80 10,-110 L10,-150Z" fill="#F5A3A8" ${st(7)}/>
    <path d="M-60,40 C-40,80 20,100 80,70" fill="none" stroke="#E07F86" stroke-width="10" stroke-linecap="round"/><g class="ulcera" opacity="0"><ellipse cx="30" cy="30" rx="34" ry="22" fill="#C0353E" ${st(4)}/><ellipse cx="30" cy="30" rx="16" ry="9" fill="#8E1F27"/></g>
    <g class="bichos">${[[-50, 20, .32], [70, -10, .28], [-10, 90, .3]].map(([x, y, s]) => `<g transform="translate(${x} ${y})">${hpylori(s)}</g>`).join('')}</g>`;
  const microscopio = () => `<rect x="-90" y="120" width="180" height="30" rx="8" fill="${OL}"/><path d="M40,120 C80,60 70,-20 20,-60" fill="none" stroke="#6B7A90" stroke-width="30" stroke-linecap="round"/><rect x="-60" y="40" width="120" height="14" rx="4" fill="#9AA6B8" ${st(4)}/>
    <g transform="rotate(-20 0 -60)"><rect x="-26" y="-170" width="52" height="150" rx="10" fill="#DDE4EE" ${st(5)}/><rect x="-18" y="-196" width="36" height="30" rx="6" fill="#6B7A90" ${st(4)}/><rect x="-14" y="-20" width="28" height="40" fill="#9AA6B8" ${st(4)}/></g>`;
  const vaso = () => `<path d="M-70,-110 L70,-110 L56,120 C55,134 46,140 34,140 L-34,140 C-46,140 -55,134 -56,120Z" fill="#DDF3FF" ${st(6)}/><path d="M-64,-40 L64,-40 L56,120 C55,134 46,140 34,140 L-34,140 C-46,140 -55,134 -56,120Z" fill="#9CC86A" opacity=".9"/>
    <g class="burbujas">${[[-30, 60, 8], [20, 20, 10], [0, 100, 7], [30, 80, 6], [-20, 0, 6]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".6"/>`).join('')}</g>
    <g transform="translate(-10 50)">${hpylori(.35)}</g><path d="M-70,-110 L70,-110 L56,120 C55,134 46,140 34,140 L-34,140 C-46,140 -55,134 -56,120Z" fill="none" ${st(6)}/>`;
  // silueta de un médico de bata (sin rasgos), con el vaso
  const silueta = () => `<path d="M-60,200 L-70,40 C-70,0 -40,-20 0,-20 C40,-20 70,0 70,40 L60,200Z" fill="#E9EEF5" ${st(6)}/><path d="M0,-20 L-14,40 L0,200 M0,-20 L14,40" fill="none" ${st(4)}/>
    <circle cx="0" cy="-80" r="56" fill="#5B6476" ${st(6)}/><path d="M-50,-110 C-40,-150 40,-150 50,-110" fill="#3B4250" ${st(4)}/>`;
  const medalla = (t = 'NOBEL') => `<path d="M-50,-160 L-20,-60 L20,-60 L50,-160 L20,-160 L0,-100 L-20,-160Z" fill="${NAVY}" ${st(5)}/><circle cy="20" r="90" fill="#E9C04A" ${st(7)}/><circle cy="20" r="70" fill="none" stroke="#C99A2E" stroke-width="6"/>${tx(t, 0, 4, 34, '#7A5A12')}${tx('2005', 0, 44, 30, '#7A5A12')}`;
  const incubadora = () => `<rect x="-130" y="-120" width="260" height="240" rx="16" fill="#DDE4EE" ${st(7)}/><rect x="-100" y="-90" width="200" height="140" rx="10" fill="#BFE6FF" ${st(5)}/>
    ${[-60, 0, 60].map(x => `<ellipse cx="${x}" cy="-10" rx="26" ry="10" fill="#FBEFC9" ${st(3)}/>`).join('')}<circle cx="-80" cy="90" r="12" fill="${OK}"/>${tx('37°C', 40, 90, 30, NAVY2)}`;
  const plato = () => `<ellipse cx="0" cy="30" rx="120" ry="34" fill="#fff" ${st(6)}/><ellipse cx="0" cy="22" rx="70" ry="18" fill="#F3E6C4"/><path d="M60,-60 L90,-60 L86,20 L64,20Z" fill="#fff" ${st(5)}/><rect x="-40" y="-20" width="40" height="22" rx="8" fill="#fff" ${st(4)}/>`;
  const antiinf = () => `<rect x="-120" y="-70" width="240" height="140" rx="10" fill="#fff" ${st(6)}/><rect x="-120" y="-70" width="240" height="40" fill="${AZUL}"/><rect x="-120" y="-70" width="240" height="140" rx="10" fill="none" ${st(6)}/>
    ${tx('ANTIINFLAMATORIO', 0, -49, 22, '#fff')}${[-60, -20, 20, 60].map(x => `<circle cx="${x}" cy="20" r="14" fill="#F4F6FA" ${st(3)}/>`).join('')}`;
  const llama = () => `<path d="M0,60 C-50,60 -60,10 -30,-20 C-30,0 -14,4 -14,-10 C-14,-40 10,-50 4,-80 C40,-50 60,-10 40,30 C36,46 20,60 0,60Z" fill="#FF8A3D" ${st(5)}/><path d="M0,50 C-20,50 -24,26 -10,10 C-6,24 6,20 6,6 C24,22 22,50 0,50Z" fill="${YE}"/>`;
  const alerta = (t) => `<path d="M0,-80 L80,60 L-80,60Z" fill="${YE}" ${st(6)}/>${tx('!', 0, 20, 70, OL)}${t ? tx(t, 0, 100, 28, '#fff') : ''}`;

  window.UlDib = { OL, NAVY, NAVY2, RED, YE, OK, AZUL, st, tx, chile, hpylori, estomago, microscopio, vaso, silueta, medalla, incubadora, plato, antiinf, llama, alerta };
})();
