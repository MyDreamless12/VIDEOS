// Kit común para los videos de mitos e historias de la Doctora Ania (sello, úlcera, curita…).
// Reúne lo que se repetía en cada comun/anuncio.js: medidas de cada formato, letreros, apariciones, brazos de Ania,
// la sala con el sillón en capas (el señor Rodrigo sentado en el cojín y doña Lupita de pie) y el armado de escenas.
// Uso dentro de un anuncio:  const K = KitMitos(M, VER);  … K.armado({ E, poseAnia }) devuelve { build, frame }.
// Necesita: marca/annia/ania.js, marca/personajes/{rodrigo,persona}.js, genericos/comun/dibujos.js, truenos/comun/dibujos.js.
(() => {
  window.KitMitos = (M, VER) => {
    const { $, V, W, H, F, NS, lerp, prog, eOut, eIn, eIO, pop, G, tr, op, txt, pill, scene, show } = M;
    const GD = GenDib, TD = TrDib;
    const NAVY = '#245AA7', NAVY2 = '#17295A', RED = '#FD4E57', YE = '#FFD43B', OK = '#20B26B';
    const K = { M, VER, LARGA: VER === 'sala', V, W, H, F, DUR: window.CONFIG.duracion, TURNOS: window.TURNOS || [], NAVY, NAVY2, RED, YE, OK };
    K.SPR = '../../../marca/annia/sprites/'; K.LOGO = '../../../marca/logos/logo-1-color-recortado.png';
    K.AX = F(360, 540); K.AY = F(1160, 2600); K.ASC = F(.41, .555);
    K.CX = F(1290, 540); K.CY = F(470, 620); K.SC = F(.9, 1.15);
    const BR = Ania.BRAZOS, spec = p => typeof p === 'string' ? BR[p] : p;
    K.PRES = F('presenta', [128, 40, 'abierta', 172]); K.SEN = F('senalar', [150, 12, 'senala', 176]); K.NO = [104, 66, 'senala', 180];
    const conMano = (b, m) => { const c = spec(b); return [c[0], c[1], m, c[3]]; };
    K.UNO = conMano(K.SEN, 'uno'); K.DOS = conMano(K.SEN, 'dos'); K.TRES = conMano(K.SEN, 'tres'); K.CUATRO = conMano(K.SEN, 'cuatro');
    K.brazo = (t, seq, d = .3) => {
      seq = seq.filter(s => s[0] !== undefined && !Number.isNaN(s[0])).sort((a, b) => a[0] - b[0]);
      let i = 0; while (i + 1 < seq.length && t >= seq[i + 1][0]) i++;
      const c = spec(seq[i][1]); if (i === 0) return c; const k = prog(t, seq[i][0], d); if (k >= 1) return c;
      const p = spec(seq[i - 1][1]), e = eIO(k); return [lerp(p[0], c[0], e), lerp(p[1], c[1], e), e < .5 ? p[2] : c[2], lerp(p[3], c[3], e)];
    };
    K.pulso = (t, t0, d = .35) => t < t0 || t > t0 + d ? 0 : Math.sin(Math.PI * (t - t0) / d);
    K.cam = z => Math.abs(z - 1) < 1e-4 ? '' : `translate(${K.CX.toFixed(1)}px,${K.CY.toFixed(1)}px) scale(${z.toFixed(4)}) translate(${(-K.CX).toFixed(1)}px,${(-K.CY).toFixed(1)}px)`;
    K.rotulo = (texto, size, fill = YE, sw = 14) => txt(texto, 0, 0, size, '#fff', 900, 'middle', `stroke="#fff" stroke-width="${sw + 14}" stroke-linejoin="round" paint-order="stroke"`) + txt(texto, 0, 0, size, fill, 900, 'middle', `stroke="${NAVY2}" stroke-width="${sw}" stroke-linejoin="round" paint-order="stroke"`);
    K.chip = (parent, label, size, fg = '#fff', bg = NAVY) => { const g = G(parent); pill(g, label, size, fg, bg, 900, size * .75, size * .38); return g; };
    K.ap = (e, k, x, y, base = 1, r = 0) => { op(e, k > .005 ? 1 : 0); if (k > .005) tr(e, x, y, k * base, r); };
    K.golpe = (t, t0, d = .2) => t < t0 ? 0 : lerp(1.8, 1, eOut(prog(t, t0, d)));     // aparece grande y se asienta (sellos, taches)
    K.palomita = r => `<circle r="${r}" fill="${OK}" stroke="#fff" stroke-width="${r * .14}"/><path d="M${-r * .42},${r * .02} L${-r * .1},${r * .34} L${r * .46},${-r * .3}" fill="none" stroke="#fff" stroke-width="${r * .22}" stroke-linecap="round" stroke-linejoin="round"/>`;
    K.tache = r => `<circle r="${r}" fill="${RED}" stroke="#fff" stroke-width="${r * .14}"/><path d="M${-r * .38},${-r * .38} L${r * .38},${r * .38} M${r * .38},${-r * .38} L${-r * .38},${r * .38}" stroke="#fff" stroke-width="${r * .22}" stroke-linecap="round"/>`;
    K.habla = (quien, t) => K.TURNOS.some(([q, a, b]) => q === quien && t >= a && t <= b);
    K.oscuro = `<rect width="${W}" height="${H}" fill="#1E2235"/><rect width="${W}" height="${H}" fill="url(#gnVineta)"/>`;
    // un dibujo con su etiqueta abajo y, si se pide, tache o palomita
    K.item = (parent, svg, lineas, marca, dy = 130, size = 30) => { const g = G(parent, ''); G(g, svg); G(g, `<g transform="translate(0 ${dy})">${DiDib.etiqueta(lineas, size)}</g>${marca ? `<g transform="translate(70 -70)">${marca === 'no' ? K.tache(26) : K.palomita(26)}</g>` : ''}`); return g; };

    // ---------- escenas ----------
    const ESC = [];
    K.nueva = (fondoSvg, ventanas) => { const s = scene(); G(s.b, fondoSvg); s.st = G(s.b, '', { transform: `translate(${K.CX} ${K.CY}) scale(${K.SC})` }); s.ventanas = ventanas; ESC.push(s); return s; };

    // La sala: sillón en capas, el señor Rodrigo sentado en el cojín y doña Lupita de pie.
    // lugar(final) acomoda el sillón y devuelve dónde van: con Ania (horizontal, segunda ventana) los personajes se recorren a la derecha.
    K.sala = v => {
      const piso = F(900, 1380), s = K.nueva(TD.fondoSala(W, H, piso), v);
      G(s.b, `<g transform="translate(${F(1560, 860)} ${F(330, 600)}) scale(${F(1, .7)})">${TD.ventana()}</g><g transform="translate(${F(760, 160)} ${F(300, 760)}) scale(${F(1, .8)})">${TD.cuadro()}</g>`);
      const capa = G(s.b, ''), sillA = G(capa, TD.sillonAtras()), coj = G(capa, TD.sillonCojin()), rg = G(capa, ''), R = Rodrigo(rg), sillF = G(capa, TD.sillonBrazos()), lg = G(capa, ''), L = Persona(lg, 'lupita');
      const RB = []; { let b = 1.3, k = 0; while (b < 300) { RB.push(b); b += 2.5 + (k++ * .9) % 1.4; } }
      const parp = (t, base = 'abiertos') => { if (base !== 'abiertos') return base; for (const b of RB) { const k = Math.round((t - b) * 30); if (k >= 0 && k <= 3) return k === 0 || k === 3 ? 'medio' : 'cerrados'; } return base; };
      const lugar = final => {
        const conAnia = !V && final, sx = conAnia ? 1480 : F(1250, 720), sy = piso + F(-110, 50), ss = F(conAnia ? .5 : .58, .66), SK = ss * 1.9;
        tr(sillA, sx, sy - 10, SK); tr(coj, sx, sy - 10, SK); tr(sillF, sx, sy - 10, SK);
        return { conAnia, sx, sy, ss, SK, k: ss / .5, rx: sx, ry: sy - 10 + 30 * SK, lx: conAnia ? 1010 : F(560, 290), ly: piso + F(100, 80), ls: F(conAnia ? .56 : .64, .76), piso };
      };
      return { s, R, L, parp, lugar, piso };
    };

    // ---------- Ania y armado ----------
    K.armado = ({ E, poseAnia, salas, ganchoI, cierreI, aniaOpts }) => {
      let PASOS = [], A, SA;
      const SL = () => (typeof salas === 'function' ? salas() : salas) || [];
      const fueraSala = t => { const w = SL()[1]; if (!w) return 0; return eIO(prog(t, w[0] - .2, .35)) * (1 - eIO(prog(t, w[1] - .1, .35))); };
      const enSala = t => SL().some(([a, b]) => t >= a && t < b + .3);
      function build() {
        Object.assign($('subs').style, V ? { top: '1078px', width: '1000px', left: '40px', fontSize: '60px' } : { top: '866px', width: '1180px', left: '700px', fontSize: '56px' });
        const defs = document.createElementNS(NS, 'svg'); defs.setAttribute('width', 0); defs.setAttribute('height', 0); defs.style.position = 'absolute';
        defs.innerHTML = GD.defs(W, H, K.CX, K.CY); $('stage').insertBefore(defs, $('stage').firstChild);
        PASOS = E().map(([f, v]) => ({ v, f: f(v), s: ESC[ESC.length - 1] }));
        SA = scene(); SA.fd.style.zIndex = 9999; A = Ania(G(SA.f, ''), Object.assign({ sprites: K.SPR }, aniaOpts || {}));   // aniaOpts: { lentes, gorro }
      }
      function frame(t) {
        let shake = 0;
        for (const P of PASOS) {
          const w = P.v.find(([a, b]) => t >= a - .02 && t < b + .37); if (!w) continue;
          const k = eOut(prog(t, w[0], .32)), z = w[0] < .1 ? 1 : 1.07 - .07 * k;
          P.s.bd.style.zIndex = P.s.fd.style.zIndex = String(Math.round(w[0] * 10) + 1);
          show(P.s, w[0] < .1 ? 1 : k, K.cam(z));
          const r = P.f(t) || {}; shake = Math.max(shake, r.shake || 0);
        }
        show(SA, 1);
        const entra = eOut(prog(t, ganchoI() - .35, .5)), p = poseAnia(t);
        if (V) { const kv = entra * (1 - fueraSala(t)); A.pose(p).place(K.AX, K.AY + 1100 * (1 - kv), K.ASC); $('subs').style.top = enSala(t) ? '300px' : '1078px'; }
        else if (entra <= .001) A.pose(p).place(K.AX - 900, K.AY, K.ASC); else A.pose(p).place(K.AX - 700 * (1 - entra), K.AY, K.ASC);
        return { shake, logo: 1 - prog(t, cierreI() - .15, .3), legal: 0, subs: t < K.DUR - .2 };
      }
      return { build, frame };
    };
    // pose base de Ania: boca y ojos con la voz, énfasis en palabras clave, y movimiento de «no» en rangos
    K.poseBase = (t, { izq, der, enfasis = [], no = [], tilt = [], guino = [], cerrados = [] }) => {
      const { eyesAt, bocaAt } = M, hab = K.habla('ania', t), p = { t, ojos: eyesAt(t), boca: hab ? bocaAt(t) : 'cerrada' };
      p.izq = K.brazo(t, izq); p.der = K.brazo(t, der);
      p.wigD = no.some(([a, b]) => t > a && t < b) ? 12 * Math.sin(t * 22) : 0; p.wigI = 0;
      const tl = tilt.find(([a, b]) => t > a && t < b); p.tilt = tl ? tl[2] : 0;
      p.enfasis = Math.min(1, enfasis.filter(w => w !== undefined).reduce((a, w) => a + K.pulso(t, w - .05, .4), 0));
      if (guino.some(w => t > w && t < w + .45)) p.ojos = 'guino';
      if (cerrados.some(w => t > w - .05 && t < w + .35)) p.ojos = 'cerrados';
      return p;
    };
    return K;
  };
})();
