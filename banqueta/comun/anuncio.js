// Video «Tu salud no es tianguis» (tomas de presión y glucosa en la banqueta): escenas y actuación para las dos versiones.
//   redes: corta, vertical 9:16.   sala: larga, horizontal 16:9 (pantallas de las salas de espera).
// Uso en animacion/index.html: arrancar(M => Banqueta(M, 'redes' | 'sala')). Dibujos en dibujos.js (BqDib) y en presion/comun/dibujos.js (PrDib),
// diabetes/comun/dibujos.js (DiDib), truenos/comun/dibujos.js (TrDib), genericos/comun/dibujos.js (GenDib) y nocturno/comun/noche.js (Noche).
// Humor ácido contra la práctica de medirse en la banqueta, no contra personas: en pantalla solo salen la cartulina real (recortada), un banquito y la calle.
(() => {
  window.Banqueta = (M, VER) => {
    const { $, V, W, H, F, NS, cl, lerp, prog, eOut, eIn, eIO, eBack, pop, T: Tw, inicio, setSeed, rnd, G, tr, op, txt, pill, scene, show, eyesAt, bocaAt, mouthAt } = M;
    const Q = BqDib, P = PrDib, D = DiDib, TD = TrDib, GD = GenDib, N = Noche, { OL, NAVY, NAVY2, RED, YE, OK, AZUL } = Q;
    const LARGA = VER === 'sala', DUR = window.CONFIG.duracion, TURNOS = window.TURNOS || [];
    const SPR = '../../../marca/annia/sprites/', LOGO = '../../../marca/logos/logo-1-color-recortado.png', CART = '../../comun/img/cartulina.jpg';
    const AX = F(360, 540), AY = F(1160, 2600), ASC = F(.41, .555);
    const CX = F(1290, 540), CY = F(470, 620), SC = F(.9, 1.15);
    const PRES = F('presenta', [128, 40, 'abierta', 172]), SEN = F('senalar', [150, 12, 'senala', 176]), NO = [104, 66, 'senala', 180];
    const BR = Ania.BRAZOS, spec = p => typeof p === 'string' ? BR[p] : p;
    const conMano = (b, m) => { const c = spec(b); return [c[0], c[1], m, c[3]]; }, UNO = conMano(SEN, 'uno'), DOS = conMano(SEN, 'dos'), TRES = conMano(SEN, 'tres'), CUATRO = conMano(SEN, 'cuatro');
    function brazo(t, seq, d = .3, tabla = BR) {
      const sp = p => typeof p === 'string' ? tabla[p] : p;
      let i = 0; while (i + 1 < seq.length && t >= seq[i + 1][0]) i++;
      const c = sp(seq[i][1]); if (i === 0) return c; const k = prog(t, seq[i][0], d); if (k >= 1) return c;
      const p = sp(seq[i - 1][1]), e = eIO(k); return [lerp(p[0], c[0], e), lerp(p[1], c[1], e), e < .5 ? p[2] : c[2], lerp(p[3], c[3], e)];
    }
    const pulso = (t, t0, d = .35) => t < t0 || t > t0 + d ? 0 : Math.sin(Math.PI * (t - t0) / d);
    const cam = (z, cx = CX, cy = CY) => Math.abs(z - 1) < 1e-4 ? '' : `translate(${cx.toFixed(1)}px,${cy.toFixed(1)}px) scale(${z.toFixed(4)}) translate(${(-cx).toFixed(1)}px,${(-cy).toFixed(1)}px)`;
    const rotulo = (texto, size, fill = YE, sw = 14) => txt(texto, 0, 0, size, '#fff', 900, 'middle', `stroke="#fff" stroke-width="${sw + 14}" stroke-linejoin="round" paint-order="stroke"`) + txt(texto, 0, 0, size, fill, 900, 'middle', `stroke="${NAVY2}" stroke-width="${sw}" stroke-linejoin="round" paint-order="stroke"`);
    const chip = (parent, label, size, fg = '#fff', bg = NAVY) => { const g = G(parent); pill(g, label, size, fg, bg, 900, size * .75, size * .38); return g; };
    const ap = (e, k, x, y, base = 1, r = 0) => { op(e, k > .005 ? 1 : 0); if (k > .005) tr(e, x, y, k * base, r); };
    const palomita = r => `<circle r="${r}" fill="${OK}" stroke="#fff" stroke-width="${r * .14}"/><path d="M${-r * .42},${r * .02} L${-r * .1},${r * .34} L${r * .46},${-r * .3}" fill="none" stroke="#fff" stroke-width="${r * .22}" stroke-linecap="round" stroke-linejoin="round"/>`;
    const tache = r => `<circle r="${r}" fill="${RED}" stroke="#fff" stroke-width="${r * .14}"/><path d="M${-r * .38},${-r * .38} L${r * .38},${r * .38} M${r * .38},${-r * .38} L${-r * .38},${r * .38}" stroke="#fff" stroke-width="${r * .22}" stroke-linecap="round"/>`;
    const habla = (quien, t) => TURNOS.some(([q, a, b]) => q === quien && t >= a && t <= b);
    const setNum = (mon, sys, dia, c = '#1D3B22') => { const a = mon.querySelector('.sys'), b = mon.querySelector('.dia'); a.textContent = sys; b.textContent = dia; a.setAttribute('fill', c); b.setAttribute('fill', c); };

    // ---------- tiempos ----------
    const t_ = {};
    function tiempos() {
      const S = (esc, w, n) => Tw(esc, w, n);
      Object.assign(t_, { lupitaW: S('rodrigo', 'lupita'), p15: S('rodrigo', '15'), ahorre: S('rodrigo', 'ahorre'), lupitaI: inicio('lupita'), rodrigo2I: inicio('rodrigo2'), banquitoR: S('rodrigo2', 'banquito'),
        ganchoI: inicio('gancho'), felicidades: S('gancho', 'felicidades'), cedula: S('gancho', 'cedula'), banquitoG: S('gancho', 'banquito'),
        reglasI: inicio('reglas'), sentado: S('reglas', 'sentado'), espalda: S('reglas', 'espalda'), respaldo: S('reglas', 'respaldo'), pies: S('reglas', 'pies'), orilla: S('reglas', 'orilla'),
        hablar: S('reglas', 'hablar'), microbus: S('reglas', 'microbus'), numeroI: inicio('numero'), numero2: S('numero', 'numero', 2),
        glucosaI: inicio('glucosa'), comido: S('glucosa', 'comido'), ayunas: S('glucosa', 'ayunas'), tacos: S('glucosa', 'tacos'),
        lupita2I: inicio('lupita2'), cuanto: S('lupita2', 'cuanto'), tianguisI: inicio('tianguis'), tianguis: S('tianguis', 'tianguis'),
        farmaciaI: inicio('farmacia'), medicoF: S('farmacia', 'medico'), consultorio: S('farmacia', 'consultorio'), presionF: S('farmacia', 'presion'), glucosaF: S('farmacia', 'glucosa'),
        sucursales: S('farmacia', 'sucursales'), cierreI: inicio('cierre'), estamos: S('cierre', 'estamos') });
      if (LARGA) Object.assign(t_, { asociacion: S('reglas', 'asociacion'), cafe: S('reglas', 'cafe'), cafecito: S('reglas', 'cafecito'), brazo: S('reglas', 'brazo'), colgando: S('reglas', 'colgando'),
        brazalete: S('reglas', 'brazalete'), ropa: S('reglas', 'ropa'), tamales: S('reglas', 'tamales'), alto: S('numero', 'alto'), bajo: S('numero', 'bajo'), sale: S('numero', 'sale'), banquitoN: S('numero', 'banquito'),
        lanceta: S('glucosa', 'lanceta'), usada: S('glucosa', 'usada'), sentadoF: S('farmacia', 'sentado'), lancetaF: S('farmacia', 'lanceta'), altoF: S('farmacia', 'alto'), nocturno: S('farmacia', 'nocturno') });
      t_.salas = [[0, t_.ganchoI - .25], [t_.lupita2I - .3, t_.tianguisI - .2]];
    }
    const enSala = t => t_.salas.some(([a, b]) => t >= a && t < b + .3);

    // ---------- escenas ----------
    const ESC = [];
    function nueva(fondoSvg, ventanas) { const s = scene(); G(s.b, fondoSvg); s.st = G(s.b, '', { transform: `translate(${CX} ${CY}) scale(${SC})` }); s.ventanas = ventanas; ESC.push(s); return s; }
    const B = {};

    // 1) La sala: el señor Rodrigo presume que se ahorró 5 pesos; doña Lupita, sospechosa. Al final: «¡y no sabes ni cuánto tienes!»
    B.sala = v => {
      const piso = F(900, 1380), s = nueva(TD.fondoSala(W, H, piso), v);
      G(s.b, `<g transform="translate(${F(1560, 860)} ${F(330, 600)}) scale(${F(1, .7)})">${TD.ventana()}</g><g transform="translate(${F(760, 160)} ${F(300, 760)}) scale(${F(1, .8)})">${TD.cuadro()}</g>`);
      const capa = G(s.b, ''), sillA = G(capa, TD.sillonAtras()), coj = G(capa, TD.sillonCojin()), rg = G(capa, ''), R = Rodrigo(rg), sillF = G(capa, TD.sillonBrazos()), lg = G(capa, ''), L = Persona(lg, 'lupita');
      const mon = G(s.b, Q.moneda()), brillo = G(s.b, TD.estallido('¡AHORRO!', 80, YE, OK)), signos = G(s.b, rotulo('¿?', 90, RED));
      const RB = []; { let b = 1.3, k = 0; while (b < 200) { RB.push(b); b += 2.5 + (k++ * .9) % 1.4; } }
      const parp = (t, base) => { if (base !== 'abiertos') return base; for (const b of RB) { const k = Math.round((t - b) * 30); if (k >= 0 && k <= 3) return k === 0 || k === 3 ? 'medio' : 'cerrados'; } return base; };
      return t => {
        const final = t > t_.lupita2I - .5, conAnia = !V && final;
        const sx = conAnia ? 1480 : F(1250, 720), sy = piso + F(-110, 50), ss = F(conAnia ? .5 : .58, .66), SK = ss * 1.9, k = ss / .5;
        const lx = conAnia ? 1010 : F(560, 290), ly = piso + F(100, 80), ls = F(conAnia ? .56 : .64, .76);
        tr(sillA, sx, sy - 10, SK); tr(coj, sx, sy - 10, SK); tr(sillF, sx, sy - 10, SK);
        const habR = habla('rodrigo', t), presume = !final && t < t_.rodrigo2I - .2, apenado = !final && t > t_.rodrigo2I - .2;
        R.pose({ ojos: final ? (t > t_.cuanto ? 'sorpresa' : 'abiertos') : presume ? (habR ? 'abiertos' : 'feliz') : parp(t, 'abiertos'),
          cejas: final ? 'arriba' : apenado ? 'duda' : 'alegre', boca: final ? 'o' : presume && !habR ? 'sonrisa' : 'cerrada', habla: habR ? mouthAt(t) : 0, pIzq: 'sentado', pDer: 'sentado', sombra: false,
          tilt: habR ? 5 * Math.sin(t * 3) : apenado ? -6 : 0,
          izq: apenado ? [150, 95 + 8 * Math.sin(t * 6), 'abierta', 250] : 'abajo',
          der: presume && t > t_.ahorre - .4 ? 'pulgar' : presume && t > t_.p15 - .4 ? [96, 40, 'puno', 0] : final ? [96, 40, 'puno', 0] : 'abajo' }).placeC(sx, sy - 10 + 30 * SK, ss);
        // la moneda de 5 pesos «ahorrados»: en la mano al presumir; al final se le cae
        const md = R.mano(1, 0, 20), cae = final ? eIn(prog(t, t_.cuanto, .6)) : 0;
        ap(mon, (presume && t > t_.p15 - .3) || (final && cae < 1) ? 1 : 0, md.x + 10 * k, lerp(md.y - 40 * k, piso + 40, cae), k * .55 * (1 + .2 * pulso(t, t_.ahorre - .1, .4)), 720 * cae);
        ap(brillo, presume ? pulso(t, t_.ahorre - .1, .8) : 0, md.x - 60 * k, md.y - 170 * k, k * .7, -8);
        ap(signos, apenado ? pop(t, t_.rodrigo2I - .1, .35) : final ? pop(t, t_.cuanto, .35) : 0, R.cabeza().x + 120 * k, R.cabeza().y - 70 * k, k * .7, 10 * Math.sin(t * 8));
        // doña Lupita: sospechosa («¿Y quién te la tomó?»); al final, regaña
        const habL = habla('lupita', t), sospecha = t > t_.lupitaI - .2;
        L.pose({ ojos: sospecha ? (habL && final ? 'molesto' : 'medio') : parp(t, 'abiertos'), cejas: sospecha ? 'serio' : 'normal', boca: sospecha && !habL ? 'molesta' : 'cerrada', habla: habL ? mouthAt(t) : 0,
          izq: sospecha ? 'jarra' : 'abajo', der: final && habL ? [30 + 8 * Math.sin(t * 12), -110, 'abierta', 150] : sospecha ? 'jarra' : 'abajo', tilt: habL ? 5 * Math.sin(t * 4) : sospecha ? 6 : -3 }).place(lx, ly, ls);
        return { shake: final && t > t_.cuanto - .05 && t < t_.cuanto + .1 ? 5 : 0 };
      };
    };

    // 2) ¿Se ahorró 5 pesos? ¡Felicidades! ¿Y la cédula? ¿O nomás banquito? (la cartulina real)
    B.gancho = v => {
      setSeed(6); const s = nueva(GD.fondo.morado(W, H), v);
      const cab = G(s.st, Q.caballete(CART)), mon = G(s.st, Q.moneda()), fel = G(s.st, rotulo('¡Felicidades!', F(70, 60), YE)), sel = G(s.st, Q.sello()), ban = G(s.st, Q.banquito()), q = G(s.st, rotulo('¿?', 90, RED));
      const conf = Array.from({ length: 24 }, (_, i) => ({ e: G(s.st, `<rect x="-8" y="-14" width="16" height="28" rx="4" fill="${['#FFD43B', '#FD4E57', '#20B26B', '#4F8FD6', '#F28AB8'][i % 5]}"/>`), x: (rnd() - .5) * 900, v: 300 + rnd() * 300, ph: rnd() * 6 }));
      const CXc = F(-260, -170), CYc = F(-330, -240);
      return t => {
        const t0 = v[0][0];
        ap(cab, pop(t, t0 + .1, .45), CXc, CYc, F(1.15, 1), -3 + 1.5 * Math.sin(t * 1.5));
        ap(mon, pop(t, t0 + .2, .4), F(260, 230), F(-240, -170), 1.4, 6 * Math.sin(t * 3));
        ap(fel, pop(t, t_.felicidades - .2, .4) * (1 - prog(t, t_.banquitoG - .5, .3)), F(260, 200), F(-60, -10), 1, -4);
        conf.forEach(c => { const u = t - t_.felicidades + .1; ap(c.e, u > 0 && u < 1.8 ? 1 : 0, F(260, 200) + c.x * .5 + 20 * Math.sin(t * 5 + c.ph), F(-400, -330) + u * c.v, 1, t * 200 + c.ph * 50); });
        const ks = t < t_.cedula - .1 ? 0 : lerp(1.8, 1, eOut(prog(t, t_.cedula - .1, .2))); ap(sel, ks, CXc, CYc + F(220, 190), F(.75, .62) * ks / Math.max(ks, .001), -14);
        ap(ban, pop(t, t_.banquitoG - .35, .45), F(260, 210), F(180, 200), F(1.1, 1)); ap(q, pop(t, t_.banquitoG, .35), F(260, 210), F(20, 60), 1, 8 * Math.sin(t * 6));
        return { shake: t > t_.cedula - .1 && t < t_.cedula + .05 ? 6 : 0 };
      };
    };

    // 3) La calle: el señor Rodrigo en el banquito, contra las reglas para medir bien la presión
    B.calle = v => {
      setSeed(7); const s = nueva(`<rect width="${W}" height="${H}" fill="#9FD6FF"/>`, v);
      const G0 = F(250, 230), su = N.sucursal(F(1100, 900), LOGO); G(s.st, `<g transform="translate(${F(60, 0)} ${G0}) scale(${F(.75, .7)})">${su.fondo}</g>`); G(s.st, `<g transform="translate(0 ${G0})">${Q.calle(3000)}</g>`);
      const micro = G(s.st, Q.microbus()), piip = G(s.st, TD.estallido('¡PIIIP!', 90, YE, RED)), glo = LARGA ? G(s.st, TD.globo(['¡Tamales,', 'tamales!'], 300, 130, [80, 1])) : null;
      const ban2 = G(s.st, Q.banquito()), mon = G(s.st, P.monitor()), cab = G(s.st, Q.caballete(CART, 170));
      const ban = G(s.st, Q.banquito()), rg = G(s.st, ''), R = Rodrigo(rg), cuff = G(s.b, Q.brazalete()), jar = LARGA ? G(s.b, Q.jarrito()) : null, flecha = G(s.st, `<path d="M0,0 L60,0 M40,-22 L64,0 L40,22" fill="none" stroke="${RED}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>`);
      const aro = G(s.st, `<ellipse rx="120" ry="50" fill="none" stroke="${RED}" stroke-width="10" stroke-dasharray="20 12"/>`);
      const tit = LARGA ? G(s.st, D.etiqueta(['Reglas para medir bien la presión', '(Asociación Americana del Corazón)'], 34)) : null;
      // cada regla: [texto, palabra en que aparece, palabra en que se tacha]
      const REG = LARGA ? [['Sin café ni cigarro, 30 min antes', 'cafe', 'cafecito'], ['Espalda apoyada', 'espalda', 'respaldo'], ['Pies en el piso', 'pies', 'orilla'], ['Brazo apoyado, a la altura del corazón', 'brazo', 'colgando'],
        ['Brazalete sobre la piel', 'brazalete', 'ropa'], ['Sin hablar, tranquilo', 'hablar', 'microbus']] : [['Espalda apoyada', 'espalda', 'respaldo'], ['Pies en el piso', 'pies', 'orilla'], ['Sin hablar, tranquilo', 'hablar', 'microbus']];
      const chips = REG.map(([l]) => { const g = G(s.st, ''); pill(g, l, F(40, 42), '#fff', NAVY, 900, 30, 16); G(g, `<g class="x" transform="translate(0 0)">${tache(30)}</g>`); return g; });
      const RX = F(-330, -170), RS = F(.55, .42), PIE = G0 + 112, HIP = PIE - 335 * RS, SEAT = HIP + 6, BSY = (PIE - 22 - SEAT) / 150, BSX = BSY * 1.55;   // el banquito, detrás y más ancho que la cadera
      return t => {
        const t0 = v[0][0], brinco = pulso(t, t_.microbus - .05, .45), tamb = 4 * Math.sin(t * 9) * prog(t, t_.respaldo - .2, .3) * (1 - prog(t, t_.respaldo + 1.2, .3));
        // el microbús pasa pitando por la calle
        const um = prog(t, t_.microbus - 1, 2.6); ap(micro, um > 0 && um < 1 ? 1 : 0, lerp(1700, -1700, um), G0 + 300, F(.9, .8));
        ap(piip, pulso(t, t_.microbus - .05, .8) > .02 ? .6 + .4 * pulso(t, t_.microbus - .05, .8) : 0, F(250, 230), G0 + F(60, 40), F(1, .8), 8);
        if (LARGA) ap(glo, pop(t, t_.tamales - .4, .35) * (1 - prog(t, t_.tamales + 1.4, .3)), 520, -300, .9);
        // banquitos, monitor y caballete con la cartulina
        op(ban, 1); ban.setAttribute('transform', `translate(${RX} ${(SEAT - 60 * brinco).toFixed(1)}) rotate(${tamb.toFixed(2)}) scale(${BSX.toFixed(3)} ${BSY.toFixed(3)})`); ap(ban2, 1, RX + F(330, 260), G0 - 150 * .8, .8); ap(mon, 1, RX + F(330, 260), G0 - 150 * .8 - 120, .55);
        const um2 = (t * 2.3) % 1; setNum(mon, um2 < .7 ? Math.round(90 + 90 * Math.abs(Math.sin(t * 7))) : '¿?', um2 < .7 ? Math.round(55 + 50 * Math.abs(Math.cos(t * 5))) : '¿?');
        ap(cab, 1, F(470, 330), G0 - F(400, 380), 1, -2);
        // el señor Rodrigo en el banquito, sin respaldo, en la orilla, con el brazalete sobre la ropa
        const habR = false, conCafe = LARGA && t > t_.cafecito - .4 && t < t_.espalda;
        R.pose({ ojos: brinco > .1 ? 'sorpresa' : 'abiertos', cejas: brinco > .1 ? 'arriba' : 'normal', boca: brinco > .1 ? 'o' : 'cerrada', pIzq: 'sentado', pDer: 'sentado', sombra: false, tilt: tamb * .6,
          izq: [12, -40, 'abierta', -25], der: conCafe ? [70, -60, 'abierta', 30] : [12, -40, 'abierta', -25] }).placeC(RX, HIP - 60 * brinco, RS, 1, tamb);
        const pc = R.cabeza(350 + (205 - 350) / 1.14, 420 + (585 - 420) / 1.14); ap(cuff, 1, pc.x, pc.y, RS * SC * 1.05, 4);
        if (LARGA) { const mj = R.mano(1, 0, 20); ap(jar, conCafe ? pop(t, t_.cafecito - .4, .3) : 0, mj.x, mj.y - 30 * RS * SC, RS * SC * 1.1); jar.querySelector('.vapor').setAttribute('transform', `translate(0 ${(-10 * ((t * .8) % 1)).toFixed(1)})`); }
        // reglas: una a la vez, arriba; se tacha cuando Ania dice el pero
        const ch = REG.map(([, a]) => t_[a] - .3); let j = -1; ch.forEach((w, i) => { if (t > w) j = i; });
        if (LARGA) ap(tit, pop(t, t0 + .2, .4) * (1 - prog(t, ch[0] - .2, .3)), 0, F(-420, -260), 1);
        chips.forEach((c, i) => { ap(c, i === j ? pop(t, ch[i], .35) : 0, 0, F(-420, -260), 1); const x = c.querySelector('.x'), kx = t < t_[REG[i][2]] - .1 ? 0 : lerp(1.8, 1, eOut(prog(t, t_[REG[i][2]] - .1, .2)));
          const bb = c.getBBox ? null : null; x.setAttribute('transform', `translate(${F(REG[i][0].length * 12 + 60, REG[i][0].length * 12.5 + 60)} 0) scale(${kx.toFixed(3)})`); x.setAttribute('opacity', kx > 0 ? 1 : 0); });
        // la flecha a la espalda y el aro en los pies
        const kE = prog(t, t_.respaldo - .2, .3) * (1 - prog(t, t_.pies - .3, .3)); ap(flecha, kE, RX - 260 * RS, HIP - 200 * RS, 1.2, 0);
        const kP = prog(t, t_.orilla - .2, .3) * (1 - prog(t, t_[REG[Math.min(REG.length - 1, REG.findIndex(r => r[1] === 'pies') + 1)][1]] - .3, .3)); ap(aro, kP, RX, PIE + 6, RS / .5);
        return { shake: brinco > .7 ? 6 : 0 };
      };
    };

    // 4) Ese número… nomás es un número (larga: ¿y si sale alto? ¿quién le dice qué hacer? ¿el banquito?)
    B.numero = v => {
      setSeed(8); const s = nueva(GD.fondo.morado(W, H), v);
      const mon = G(s.st, P.monitor()), cN = G(s.st, rotulo('Nomás es un número', F(64, 58), YE)), ban = LARGA ? G(s.st, Q.banquito()) : null, glo = LARGA ? G(s.st, TD.globo(['…'], 160, 100, [-40, 1])) : null;
      const cQ = LARGA ? G(s.st, D.etiqueta(['¿Y si sale alto?', '¿Quién le dice qué hacer?'], 36)) : null;
      return t => {
        const t0 = v[0][0], alto = LARGA && t > t_.sale - .3;
        ap(mon, pop(t, t0 + .1, .45), F(-250, 0), F(-80, -60), F(1.25, 1.2), 3 * Math.sin(t * 6));
        if (alto) setNum(mon, 168, 104, RED); else { const u = (t * 3) % 1; setNum(mon, Math.round(80 + 100 * Math.abs(Math.sin(t * 4.3))), Math.round(50 + 60 * Math.abs(Math.cos(t * 3.1)))); }
        ap(cN, pop(t, t_.numero2 - .3, .4) * (LARGA ? 1 - prog(t, t_.sale - .5, .3) : 1), F(-250, 0), F(250, 280), 1, -3);
        if (LARGA) { ap(cQ, pop(t, t_.sale - .3, .4), 280, -230, 1); ap(ban, pop(t, t_.banquitoN - .4, .4), 300, 100, 1.2); ap(glo, pop(t, t_.banquitoN + .2, .35), 420, -30, 1); }
      };
    };

    // 5) La glucosa: ¿le preguntaron si ya había comido? En ayunas ≠ después de unos tacos (larga: la lanceta nueva y la usada)
    B.glucosa = v => {
      setSeed(9); const s = nueva(GD.fondo.calma(W, H), v);
      const glu = G(s.st, Q.glucometro()), pant = glu.querySelector('.pant'), ay = G(s.st, ''), tc = G(s.st, '');
      G(ay, `<circle r="90" fill="#fff" ${Q.st(6)}/><circle r="62" fill="#F4F6FA" ${Q.st(4)}/><path d="M0,0 L0,-40 M0,0 L28,14" ${Q.st(7)}/>`); G(ay, `<g transform="translate(0 140)">${D.etiqueta(['En ayunas'], 34)}</g>`);
      G(tc, `<g transform="translate(-40 10) scale(.8)">${Q.taco()}</g><g transform="translate(40 -20) scale(.8)">${Q.taco()}</g>`); G(tc, `<g transform="translate(0 140)">${D.etiqueta(['Después de', 'unos tacos'], 34)}</g>`);
      const ne = G(s.st, rotulo('≠', 120, RED)), cC = chip(s.st, '¿Ya había comido?', 40, NAVY2, YE);
      const lan = LARGA ? G(s.st, Q.lanceta()) : null, cL = LARGA ? chip(s.st, '¿Lanceta nueva, frente a usted?', 36, '#fff', NAVY) : null, lan2 = LARGA ? G(s.st, `<g transform="rotate(70)">${Q.lanceta()}</g>`) : null, cU = LARGA ? chip(s.st, '¿Y la usada?', 36, '#fff', RED) : null;
      return t => {
        const t0 = v[0][0], fase2 = !LARGA || t > t_.comido - 1.5, k1 = LARGA ? 1 - prog(t, t_.comido - 1.5, .3) : 1;
        ap(glu, pop(t, t0 + .1, .45), F(-420, -300), F(-60, -200), F(1.3, .8), 3 * Math.sin(t * 2)); pant.textContent = Math.sin(t * 3) > 0 ? '¿?' : '…';
        if (LARGA) { ap(lan, pop(t, t_.lanceta - .3, .4) * k1, 0, -100, 1.3, -10); ap(cL, pop(t, t_.lanceta, .4) * k1, 0, 120, 1); ap(lan2, pop(t, t_.usada - .4, .4) * k1, 380, 40, 1.1); ap(cU, pop(t, t_.usada - .2, .4) * k1, 380, 200, 1); }
        ap(cC, fase2 ? pop(t, t_.comido - .4, .4) : 0, F(100, 120), F(-380, -250), 1);
        ap(ay, fase2 ? pop(t, t_.ayunas - .3, .4) : 0, F(-60, -210), F(-60, 80), F(1.2, .9)); ap(ne, fase2 ? pop(t, t_.tacos - .5, .35) : 0, F(190, 0), F(-70, 60), 1.2);
        ap(tc, fase2 ? pop(t, t_.tacos - .3, .4) : 0, F(440, 210), F(-60, 80), F(1.2, .9), 3 * Math.sin(t * 3));
      };
    };

    // 6) Tu salud no es tianguis
    B.tianguis = v => {
      setSeed(10); const s = nueva(GD.fondo.morado(W, H), v);
      const ti = G(s.st, Q.tianguis()), x = G(s.st, tache(70)), rot = G(s.st, rotulo('Tu salud no es tianguis', F(80, 62), YE));
      return t => { const t0 = v[0][0]; ap(ti, pop(t, t0 + .05, .45), 0, F(-120, -60), F(1.3, 1.2)); ap(x, t < t_.tianguis - .2 ? 0 : lerp(1.8, 1, eOut(prog(t, t_.tianguis - .2, .2))), 0, F(-120, -60), 1.2); ap(rot, pop(t, t0 + .15, .4), 0, F(260, 260), 1, -3);
        return { shake: t > t_.tianguis - .2 && t < t_.tianguis - .05 ? 6 : 0 }; };
    };

    // 7) Farmacias 24 Horas: en el consultorio, con el médico; presión $20 (nocturno $30), glucosa $30; 24 h en sucursales con médico
    B.farmacia = v => {
      setSeed(11); const s = nueva(GD.fondo.calma(W, H), v);
      const con = G(s.st, Q.consultorio({ pr: D.presion(), glu: Q.glucometro('98'), est: GD.estetoscopio() })), its = Object.fromEntries([...con.querySelectorAll('.it')].map(e => [e.dataset.k, e]));
      const cM = chip(s.st, 'Te las hace el médico', F(42, 40), '#fff', NAVY);
      const pP = G(s.st, D.precio('Toma de presión', '$20', `<g transform="scale(.28)">${P.monitor()}</g>`)), pG = G(s.st, D.precio('Toma de glucosa', '$30', `<g transform="scale(.32)">${Q.glucometro('')}</g>`));
      const c24 = G(s.st, D.etiqueta(['Las 24 horas, en sucursales con médico', 'Turno nocturno: presión $30'], F(32, 28), '#fff', NAVY2));
      const oks = LARGA ? [['Sentado y tranquilo', 'sentadoF'], ['Lanceta nueva, frente a ti', 'lancetaF'], ['Si sale alto, te dice qué hacer', 'altoF']].map(([l]) => { const g = G(s.st, ''); G(g, `<g transform="translate(-30 0)">${palomita(24)}</g>`); pill(G(g, '', { transform: 'translate(0 0)' }), l, 32, NAVY2, '#fff', 900, 24, 12); return g; }) : [];
      const crece = (e, k) => { e.setAttribute('opacity', k > .005 ? 1 : 0); e.setAttribute('transform', `scale(${Math.max(k, .001).toFixed(3)})`); };
      return t => {
        const t0 = v[0][0];
        ap(con, pop(t, t0 + .05, .45), F(-180, 0), F(-90, -45), F(.95, .82));
        crece(its.pr, pop(t, t_.consultorio - .3, .4)); crece(its.glu, pop(t, t_.consultorio - .1, .4)); crece(its.est, pop(t, t_.medicoF - .4, .4));
        ap(cM, pop(t, t_.medicoF - .2, .4) * (V ? 1 - prog(t, t_.presionF - .6, .3) : 1), F(-180, 0), F(-405, 110), 1);
        ap(pP, pop(t, t_.presionF - .35, .45), F(470, -165), F(-240, 215), F(.95, .76), -2); ap(pG, pop(t, t_.glucosaF - .35, .45), F(470, 165), F(20, 215), F(.95, .76), 2);
        ap(c24, pop(t, t_.sucursales - .4, .4), F(-180, 0), F(300, 345), 1);
        oks.forEach((g, i) => ap(g, pop(t, t_[['sentadoF', 'lancetaF', 'altoF'][i]] - .2, .35) * (1 - prog(t, t_.presionF - .5, .3)), 450, -240 + i * 110, 1));
      };
    };

    // 8) Cierre
    B.cierre = v => {
      setSeed(12); const s = nueva(GD.fondo.calma(W, H), v);
      const logo = G(s.st, `<rect x="-300" y="-140" width="600" height="280" rx="40" fill="#fff" stroke="${NAVY2}" stroke-width="6"/><image href="${LOGO}" x="-250" y="-110" width="500" height="219"/>`);
      const contigo = G(s.st, rotulo('¡Estamos contigo!', 92, YE, 16)), cT = chip(s.st, 'Presión $20 · Glucosa $30 · con el médico', F(36, 30), '#fff', NAVY);
      return t => { const t0 = v[0][0]; ap(logo, pop(t, t0 + .05, .45), 0, -170 + 6 * Math.sin(t * 1.8), .95); ap(contigo, pop(t, t_.estamos - .1, .4), 0, 40, .9, -3 + 2 * Math.sin(t * 2)); ap(cT, pop(t, t0 + .35, .4), 0, 180, 1); };
    };

    // ---------- Ania ----------
    let A, SA;
    function visible(t) {
      const entra = eOut(prog(t, t_.ganchoI - .35, .5));
      if (!V) return entra;
      const fuera = (a, b) => eIO(prog(t, a - .2, .35)) * (1 - eIO(prog(t, b - .1, .35)));
      return entra * (1 - fuera(t_.salas[1][0], t_.salas[1][1]));
    }
    const enf = (t, ws) => Math.min(1, ws.filter(w => w !== undefined).reduce((a, w) => a + pulso(t, w - .05, .4), 0));
    function poseAnia(t) {
      const hab = habla('ania', t), p = { t, ojos: eyesAt(t), boca: hab ? bocaAt(t) : 'cerrada' };
      p.izq = brazo(t, [[0, 'abajo'], [t_.ganchoI - .1, 'cadera'], [t_.felicidades - .3, 'celebra'], [t_.cedula - .3, 'cadera'], [t_.reglasI, 'explica'], [t_.numeroI, 'cadera'], [t_.glucosaI, 'pensar'],
        [t_.tianguisI - .1, 'cadera'], [t_.farmaciaI - .1, 'bolsa'], [t_.cierreI - .1, 'saludo']]);
      const der = [[0, 'abajo'], [t_.ganchoI - .1, PRES], [t_.felicidades - .3, 'celebra'], [t_.cedula - .3, SEN], [t_.banquitoG - .2, PRES], [t_.reglasI, PRES]];
      if (LARGA) der.push([t_.cafe - .2, UNO]);
      der.push([t_.espalda - .2, LARGA ? DOS : UNO], [t_.pies - .2, LARGA ? TRES : DOS]);
      if (LARGA) der.push([t_.brazo - .2, CUATRO], [t_.brazalete - .2, SEN]);
      der.push([t_.hablar - .2, LARGA ? PRES : TRES], [t_.numeroI, PRES], [t_.numero2 - .2, SEN]);
      if (LARGA) der.push([t_.sale - .2, PRES], [t_.banquitoN - .2, SEN]);
      der.push([t_.glucosaI, PRES], [t_.comido - .2, SEN], [t_.tacos - .2, PRES], [t_.tianguisI - .1, NO], [t_.farmaciaI - .1, PRES], [t_.medicoF - .2, SEN], [t_.presionF - .2, UNO], [t_.glucosaF - .2, DOS], [t_.sucursales - .2, PRES], [t_.cierreI - .1, 'cadera']);
      der.sort((a, b) => a[0] - b[0]); p.der = brazo(t, der);
      const no = (t > t_.tianguisI - .1 && t < t_.tianguis + .6) || (t > t_.respaldo - .1 && t < t_.respaldo + .5) || (t > t_.orilla - .1 && t < t_.orilla + .5);
      p.wigD = no ? 12 * Math.sin(t * 22) : 0; p.wigI = t > t_.cierreI ? 13 * Math.sin(t * 15) : 0;
      p.tilt = (t > t_.ganchoI && t < t_.felicidades - .3) || (t > t_.cedula - .3 && t < t_.reglasI) || (t > t_.numeroI && t < t_.glucosaI) ? -8 : (t > t_.glucosaI && t < t_.tacos) ? 6 : 0;
      p.enfasis = enf(t, [t_.felicidades, t_.cedula, t_.banquitoG, t_.respaldo, t_.orilla, t_.microbus, t_.cafecito, t_.colgando, t_.ropa, t_.tamales, t_.numero2, t_.banquitoN, t_.tacos, t_.tianguis, t_.medicoF, t_.presionF, t_.glucosaF, t_.estamos]);
      // ironía: ojos entrecerrados en «¡Felicidades!», «nomás es un número» y «¿el banquito?»
      if ((t > t_.felicidades - .1 && t < t_.felicidades + .7) || (t > t_.numero2 - .1 && t < t_.numero2 + .6) || (LARGA && t > t_.banquitoN - .1 && t < t_.banquitoN + .6)) p.ojos = 'medio';
      if (t > t_.tacos + .2 && t < t_.tacos + .6) p.ojos = 'guino';
      if (t > t_.estamos - .05 && t < t_.estamos + .35) p.ojos = 'cerrados';
      return p;
    }

    // ---------- armado ----------
    const MARCO = .32; let PASOS = [];
    function build() {
      tiempos();
      Object.assign($('subs').style, V ? { top: '1078px', width: '1000px', left: '40px', fontSize: '60px' } : { top: '866px', width: '1180px', left: '700px', fontSize: '56px' });
      const defs = document.createElementNS(NS, 'svg'); defs.setAttribute('width', 0); defs.setAttribute('height', 0); defs.style.position = 'absolute';
      defs.innerHTML = GD.defs(W, H, CX, CY); $('stage').insertBefore(defs, $('stage').firstChild);
      const E = [['sala', t_.salas], ['gancho', [[t_.ganchoI - .25, t_.reglasI - .2]]], ['calle', [[t_.reglasI - .2, t_.numeroI - .2]]], ['numero', [[t_.numeroI - .2, t_.glucosaI - .2]]], ['glucosa', [[t_.glucosaI - .2, t_.lupita2I - .3]]],
        ['tianguis', [[t_.tianguisI - .2, t_.farmaciaI - .2]]], ['farmacia', [[t_.farmaciaI - .2, t_.cierreI - .15]]], ['cierre', [[t_.cierreI - .15, DUR + 5]]]];
      PASOS = E.map(([n, v]) => { const f = B[n](v); return { n, v, f, s: ESC[ESC.length - 1] }; });
      SA = scene(); SA.fd.style.zIndex = 9999; A = Ania(G(SA.f, ''), { sprites: SPR });
    }
    function frame(t) {
      let shake = 0;
      for (const P_ of PASOS) {
        const w = P_.v.find(([a, b]) => t >= a - .02 && t < b + MARCO + .05); if (!w) continue;
        const k = eOut(prog(t, w[0], MARCO)), z = w[0] < .1 ? 1 : 1.07 - .07 * k;
        P_.s.bd.style.zIndex = P_.s.fd.style.zIndex = String(Math.round(w[0] * 10) + 1);
        show(P_.s, w[0] < .1 ? 1 : k, cam(z));
        const r = P_.f(t) || {}; shake = Math.max(shake, r.shake || 0);
      }
      show(SA, 1);
      const k = visible(t), p = poseAnia(t);
      if (V) A.pose(p).place(AX, AY + 1100 * (1 - k), ASC); else if (k <= .001) A.pose(p).place(AX - 900, AY, ASC); else A.pose(p).place(AX - 700 * (1 - k), AY, ASC);
      if (V) $('subs').style.top = enSala(t) ? '300px' : '1078px';            // en la sala, los subtítulos van arriba para no tapar las caras
      return { shake, logo: 1 - prog(t, t_.cierreI - .15, .3), legal: 0, subs: t < DUR - .2 };
    }
    return { build, frame };
  };
})();
