// Video «¿Tronarte los dedos da artritis?»: escenas y actuación para las dos versiones.
//   redes: corta, vertical 9:16.   sala: larga, horizontal 16:9 (pantallas de las salas de espera).
// Uso en animacion/index.html: arrancar(M => Truenos(M, 'redes' | 'sala')). Dibujos en dibujos.js (TrDib) y en
// genericos/comun/dibujos.js (GenDib); fachada de la sucursal en nocturno/comun/noche.js (Noche).
// El gancho es un sketch de doña Lupita y el señor Rodrigo (sin Ania); Ania entra cuando empieza a explicar.
(() => {
  window.Truenos = (M, VER) => {
    const { $, V, W, H, F, NS, cl, lerp, prog, eOut, eIn, eIO, eBack, pop, T: Tw, inicio, setSeed, rnd, G, tr, op, txt, pill, scene, show, eyesAt, bocaAt, mouthAt } = M;
    const D = TrDib, GD = GenDib, N = Noche, { OL, NAVY, NAVY2, RED, YE, OK } = D;
    const LARGA = VER === 'sala', DUR = window.CONFIG.duracion, TURNOS = window.TURNOS || [];
    const SPR = '../../../marca/annia/sprites/', LOGO = '../../../marca/logos/logo-1-color-recortado.png';
    const AX = F(360, 540), AY = F(1160, 2600), ASC = F(.41, .555);
    const CX = F(1290, 540), CY = F(470, 660), SC = F(.9, 1);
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
    // gancho de cada «¡crack!» del señor Rodrigo (segundos), y si hay que sacudir la pantalla
    const CRACKS = [];

    // ---------- tiempos ----------
    const t_ = {};
    function tiempos() {
      const S = (esc, w, n) => Tw(esc, w, n);
      Object.assign(t_, { lupitaI: inicio('lupita'), rodrigoW: S('lupita', 'rodrigo'), tronarte: S('lupita', 'tronarte'), artritisL: S('lupita', 'artritis'),
        ganchoI: inicio('gancho'), resultadoI: inicio('resultado'), ninguna: S('resultado', 'ninguna'), artritisR: S('resultado', 'artritis'),
        veinteI: inicio('veinte'), v20: S('veinte', '20'), ojoI: inicio('ojo'), hincha: S('ojo', 'hincha'),
        farmaciaI: inicio('farmacia'), hay: S('farmacia', 'hay'), medicoF: S('farmacia', 'medico'), cualquier: S('farmacia', 'cualquier'),
        cierreI: inicio('cierre'), estamos: S('cierre', 'estamos'), contigo: S('cierre', 'contigo') });
      if (!LARGA) Object.assign(t_, { mama: S('gancho', 'mama'), doctor: S('gancho', 'doctor'), trono: S('gancho', 'trono'), sola: S('gancho', 'sola'), a60: S('gancho', '60'), anos: S('gancho', 'anos'),
        demostrarle: S('gancho', 'demostrarle'), noG: S('gancho', 'no'), crackI: inicio('crack'), estirar: S('crack', 'estirar'), burbuja: S('crack', 'burbuja'), liquido: S('crack', 'liquido'), pop: S('crack', 'pop'),
        volver: S('veinte', 'volver'), tronar: S('veinte', 'tronar'), dolor: S('ojo', 'duele'), medicoO: S('ojo', 'medico') });
      else Object.assign(t_, { rodrigoI: inicio('rodrigo'), vieja: S('rodrigo', 'vieja'), cuento: S('rodrigo', 'cuento'), razon: S('gancho', 'razon'), donald: S('gancho', 'donald'), manos: S('gancho', 'manos'),
        ungerI: inicio('unger'), mama: S('unger', 'mama'), lupitaW: S('unger', 'lupita'), a60: S('unger', '60'), anos: S('unger', 'anos'), trono: S('unger', 'trono'), izquierda: S('unger', 'izquierda'), derecha: S('unger', 'derecha'), nunca: S('unger', 'nunca'),
        diferencia: S('resultado', 'diferencia'), premioI: inicio('premio'), ig: S('premio', 'ig'), reir: S('premio', 'reir'), pensar: S('premio', 'pensar'),
        estudioI: inicio('estudio'), radiografias: S('estudio', 'radiografias'), a200: S('estudio', '200'), tampoco: S('estudio', 'tampoco'), artritisE: S('estudio', 'artritis'),
        articulacionI: inicio('articulacion'), crackQ: S('articulacion', 'crack'), capsula: S('articulacion', 'capsula'), sinovial: S('articulacion', 'sinovial'), aceite: S('articulacion', 'aceite'),
        burbujaI: inicio('burbuja'), jalas: S('burbuja', 'jalas'), estira: S('burbuja', 'estira'), presion: S('burbuja', 'presion'), golpe: S('burbuja', 'golpe'), burbuja: S('burbuja', 'burbuja'), crack: S('burbuja', 'crack'),
        resonanciaI: inicio('resonancia'), a2015: S('resonancia', '2015'), grabaron: S('resonancia', 'grabaron'), resonancia: S('resonancia', 'resonancia'),
        disolverse: S('veinte', 'disolverse'), noV: S('veinte', 'no'), seguidas: S('veinte', 'seguidas'),
        tranquiloI: inicio('tranquilo'), lupitaT: S('tranquilo', 'lupita'), tranquilo: S('tranquilo', 'tranquilo'), mesaI: inicio('mesa'), mesa: S('mesa', 'mesa'),
        dolor: S('ojo', 'dolor'), roja: S('ojo', 'roja'), traba: S('ojo', 'traba'), normal: S('ojo', 'normal'), cuelloI: inicio('cuello'), jalones: S('cuello', 'jalones'), cuello: S('cuello', 'cuello'),
        consulta: S('cuello', 'consulta'), medicoC: S('cuello', 'medico'), dia: S('farmacia', 'dia'), noche: S('farmacia', 'noche') });
      CRACKS.push(.12, t_.tronarte - .1, t_.artritisL + .6);
      if (LARGA) CRACKS.push(t_.cuento + .55, t_.lupitaT + .2, t_.tranquilo - .1, t_.tranquilo + .5);
    }

    // ---------- escenas ----------
    const ESC = [];
    function nueva(fondoSvg, ventanas) { const s = scene(); G(s.b, fondoSvg); s.st = G(s.b, '', { transform: `translate(${CX} ${CY}) scale(${SC})` }); s.ventanas = ventanas; ESC.push(s); return s; }
    const B = {};

    // 1) La sala: doña Lupita regaña al señor Rodrigo, que se truena los dedos en su sillón
    B.sala = v => {
      const piso = F(900, 1380), s = nueva(D.fondoSala(W, H, piso), v);
      G(s.b, `<g transform="translate(${F(1500, 790)} ${F(330, 330)}) scale(${F(1, .9)})">${D.ventana()}</g><g transform="translate(${F(760, 300)} ${F(300, 330)})">${D.cuadro()}</g>`);
      const capa = G(s.b, ''), sillA = G(capa, D.sillonAtras()), coj = G(capa, D.sillonCojin()), rg = G(capa, ''), R = Rodrigo(rg), sillF = G(capa, D.sillonBrazos()), lg = G(capa, ''), L = Persona(lg, 'lupita');
      const crack = [0, 1].map(() => G(s.b, D.estallido('¡CRACK!', 80))), signos = G(s.b, rotulo('!', 120, RED)), mano = G(s.b, txt('¡Bah!', 0, 0, 1, '#fff'));
      const RB = []; { let b = 1.3, k = 0; while (b < 130) { RB.push(b); b += 2.5 + (k++ * .9) % 1.4; } }
      const parp = (t, base) => { if (base !== 'abiertos') return base; for (const b of RB) { const k = Math.round((t - b) * 30); if (k >= 0 && k <= 3) return k === 0 || k === 3 ? 'medio' : 'cerrados'; } return base; };
      return t => {
        const conAnia = t > t_.ganchoI, ultimo = LARGA && t > t_.tranquiloI - .5;
        // acomodo: sin Ania, a pantalla completa; con Ania (versión larga, al final), a la derecha
        const sx = conAnia ? 1480 : F(1180, 720), sy = piso + F(-110, 50), ss = F(conAnia ? .5 : .6, .7), SK = ss * 1.9;   // sillón proporcionado al señor Rodrigo
        const lx = conAnia ? 1010 : F(640, 280), ly = piso + F(100, 80), ls = F(conAnia ? .56 : .68, .8);
        tr(sillA, sx, sy - 10, SK); tr(coj, sx, sy - 10, SK); tr(sillF, sx, sy - 10, SK);
        // el señor Rodrigo: se truena los dedos; responde «¡ay, vieja!»; al final se asusta con lo de la mesa
        const cr = CRACKS.map(c => pulso(t, c - .05, .3)).reduce((a, b) => Math.max(a, b), 0), habR = habla('rodrigo', t);
        const asustado = ultimo && t > t_.mesa - .2;
        const pR = { ojos: asustado ? 'sorpresa' : cr > .2 ? 'cerrados' : parp(t, 'abiertos'), cejas: asustado ? 'arriba' : ultimo || habR ? 'alegre' : 'normal', boca: asustado ? 'o' : ultimo ? 'sonrisa' : 'cerrada',
          habla: habR ? mouthAt(t) : 0, pIzq: 'sentado', pDer: 'sentado', tilt: habR ? 6 * Math.sin(t * 3) : cr * 4,
          izq: habR ? [100 + 10 * Math.sin(t * 6), 72, 'abierta', 182] : asustado ? [16, -10, 'abierta', 10] : [32, -132 + 8 * cr, 'puno', -40], der: asustado ? [16, -10, 'abierta', 10] : ultimo && !asustado && t > t_.tranquilo + .9 ? 'pulgar' : [32, -132 + 8 * cr, 'puno', -40] };
        R.pose(pR).placeC(sx, sy - 10 + 30 * SK - cr * 6, ss);   // la cadera, sobre el cojín
        // doña Lupita: regaña con la mano; al final, brazos en jarra y la boca torcida
        const habL = habla('lupita', t);
        L.pose({ ojos: habL && !ultimo ? 'molesto' : ultimo && !habL ? 'medio' : parp(t, 'abiertos'), cejas: 'serio', boca: ultimo && !habL ? 'molesta' : 'cerrada', habla: habL ? mouthAt(t) : 0,
          izq: 'jarra', der: habL && !ultimo ? [30 + 8 * Math.sin(t * 16), -110, 'abierta', 150] : 'jarra', tilt: habL ? 5 * Math.sin(t * 4) : -4 }).place(lx, ly, ls);
        // «¡CRACK!» junto a las manos del señor Rodrigo
        const m = R.mano(0, 20, 40);
        crack.forEach((e, i) => { const c = CRACKS.filter((_, j) => j % 2 === i).find(c => t > c - .08 && t < c + .5); if (c == null) { op(e, 0); return; }
          const k = eBack(prog(t, c - .08, .18)) * (1 - prog(t, c + .3, .2)); ap(e, k, m.x + F(110, 90) * (i ? 1 : -1) * ss / .5, m.y - F(80, 90) * ss / .5, ss / .5 * .9, i ? 8 : -8); });
        const ks = habL && !ultimo ? pop(t, t_.rodrigoW - .05, .35) : 0; const cab = L.cabeza(); ap(signos, ks * (1 - prog(t, t_.artritisL + .4, .2)), cab.x + 90, cab.y - 160, 1, 10 * Math.sin(t * 9));
        op(mano, 0);
        return { shake: CRACKS.some(c => t > c && t < c + .12) ? 7 : 0 };
      };
    };

    // 2) El doctor que se tronó una sola mano durante 60 años para demostrarle a su mamá que no
    B.unger = v => {
      setSeed(6); const s = nueva(GD.fondo.calma(W, H), v);
      const card = G(s.st, D.tarjeta(LARGA ? 'Dr. Donald Unger' : 'Un doctor…', LARGA ? 'médico de Estados Unidos' : 'con un experimento casero', 560));
      const bubble = G(s.st, D.globo(['¡Te va a dar', 'artritis!'], 400, 140, [-90, 1])), quien = G(s.st, txt('— su mamá', 0, 0, 30, '#fff', 800)), xBubble = G(s.st, tache(48));
      const manos = [G(s.st, `<g transform="scale(-1 1)">${D.mano()}</g>`), G(s.st, D.mano())];
      const lbl = [chip(s.st, 'Izquierda: ¡crack!', 34, NAVY2, YE), chip(s.st, LARGA ? 'Derecha: nunca' : 'Derecha: nada', 34, '#fff', '#5C6B80')];
      const cal = G(s.st, GD.calendario()), num = cal.querySelector('.num'), cracks = [0, 1, 2].map(() => G(s.st, D.estallido('¡crack!', 46)));
      const tCard = LARGA ? t_.donald - .2 : t_.doctor - .2, tMano = LARGA ? t_.trono - .3 : t_.trono - .3, tCuenta = [t_.a60 - .9, t_.anos + .2];
      const vs = LARGA ? [G(s.st, `${D.globo(['¡Te va a dar', 'artritis!'], 380, 140, [60, -1])}<g transform="translate(0 -120)">${txt('Doña Lupita', 0, 0, 34, YE, 900)}</g>`), G(s.st, `${D.globo(['¡Eso es', 'puro cuento!'], 380, 140, [-60, 1])}<g transform="translate(0 -120)">${txt('Señor Rodrigo', 0, 0, 34, YE, 900)}</g>`), G(s.st, rotulo('VS', 90, RED))] : [];
      return t => {
        const kc = pop(t, tCard, .45) * (1 - prog(t, Math.min(tMano, tCuenta[0]) - .3, .3)); ap(card, kc, 0, -40, 1, -2);
        if (LARGA) { const kv = 1 - prog(t, t_.donald - .45, .3); vs.forEach((e, i) => ap(e, pop(t, t_.ganchoI - .1 + i * .2, .45) * kv, [-250, 250, 0][i], [-60, -60, -40][i] + 8 * Math.sin(t * 3 + i), 1, [-3, 3, -6][i])); }
        const kb = pop(t, (LARGA ? t_.mama : t_.ganchoI) - .15, .45) * (LARGA ? 1 - prog(t, tMano - .2, .3) : 1 - prog(t, tMano - .2, .3) + (t > t_.demostrarle - .3 ? pop(t, t_.demostrarle - .3, .4) : 0));
        ap(bubble, kb, F(-150, -120), -300, 1, -2 + 2 * Math.sin(t * 3)); ap(quien, kb, F(-150, -120) + 120, -205, 1);
        ap(xBubble, LARGA ? 0 : pop(t, t_.noG - .15, .35), F(-150, -120) + 170, -330, 1);
        const km = pop(t, tMano, .5) * (LARGA || t < t_.demostrarle - .3 ? 1 : 1 - .3 * prog(t, t_.demostrarle - .3, .3));
        const yb = LARGA || t < t_.demostrarle - .3 ? 330 : lerp(330, 380, prog(t, t_.demostrarle - .3, .3));
        manos.forEach((m, i) => { const fl = i === 0 ? Math.max(0, Math.sin(t * 9)) : 0; ap(m, km, (i ? 1 : -1) * F(230, 225), yb, F(.9, 1.05), (i ? 1 : -1) * 3 * Math.sin(t * 2));
          m.querySelectorAll('.dedo').forEach((d, j) => { const x = +d.getAttribute('transform').match(/translate\(([-\d.]+)/)[1]; d.setAttribute('transform', `translate(${x} -200) scale(1 ${(1 - .12 * fl * ((j + Math.floor(t * 3)) % 2)).toFixed(3)})`); }); });
        lbl.forEach((e, i) => ap(e, pop(t, (LARGA ? [t_.izquierda, t_.derecha] : [tMano + .3, tMano + .5])[i] - .1, .35), (i ? 1 : -1) * F(230, 215), 375, .9));
        const kk = pop(t, tCuenta[0] - .1, .4); ap(cal, kk, 0, 60, .9, 2 * Math.sin(t * 2));
        num.textContent = Math.round(60 * eIO(prog(t, tCuenta[0], tCuenta[1] - tCuenta[0]))); num.setAttribute('fill', num.textContent === '60' ? RED : NAVY2);
        cracks.forEach((c, i) => { const per = .7, f = ((t - tMano - .3 + i * .23) % per) / per; const on = t > tMano + .3 + i * .23 && km > .5;
          ap(c, on ? eBack(cl(f * 4)) * (1 - cl((f - .5) * 3)) : 0, -F(230, 215) + [-70, 0, 70][i], yb - 360 - 30 * f, .9, [-10, 0, 10][i]); });
      };
    };

    // 3) El resultado: radiografías de las dos manos, sin artritis
    B.rayos = v => {
      setSeed(7); const s = nueva(GD.fondo.calma(W, H), v);
      G(s.st, `<rect x="-480" y="-340" width="960" height="680" rx="30" fill="#0B1A36" stroke="#DDEBFA" stroke-width="8"/>${Array.from({ length: 11 }, (_, i) => `<rect x="${-470 + i * 94}" y="-330" width="2" height="660" fill="#3A5A8C" opacity=".35"/>`).join('')}`);
      const manos = [G(s.st, `<g transform="scale(-1 1)">${D.manoRayos()}</g>`), G(s.st, D.manoRayos())], ok = [G(s.st, palomita(48)), G(s.st, palomita(48))];
      const sin = [chip(s.st, 'Sin artritis', 34, '#fff', OK), chip(s.st, 'Sin artritis', 34, '#fff', OK)], igual = G(s.st, GD.igual ? GD.igual(80) : rotulo('=', 100, '#fff'));
      const scan = G(s.st, `<rect x="-470" y="-14" width="940" height="28" fill="#7FF3FF" opacity=".3"/><rect x="-470" y="-3" width="940" height="6" fill="#fff"/>`);
      return t => {
        const t0 = v[0][0], km = eOut(prog(t, t0 + .05, .4));
        manos.forEach((m, i) => ap(m, km, (i ? 1 : -1) * 230, 250, 1.05));
        const u = prog(t, t0 + .2, 1.1); op(scan, u > 0 && u < 1 ? 1 : 0); tr(scan, 0, lerp(-330, 330, u));
        ok.forEach((e, i) => ap(e, pop(t, t_.artritisR - .2 + i * .15, .4), (i ? 1 : -1) * 230 + 110, -230, 1));
        sin.forEach((e, i) => ap(e, pop(t, t_.artritisR + i * .15, .35), (i ? 1 : -1) * 230, 295, 1));
        ap(igual, LARGA ? pop(t, t_.diferencia - .1, .4) : 0, 0, -40, 1);
      };
    };

    // 4) (sala) El premio Ig Nobel: la ciencia que primero te hace reír… y luego pensar
    B.premio = v => {
      setSeed(8); const s = nueva(GD.fondo.morado(W, H), v);
      const conf = Array.from({ length: 40 }, () => ({ e: G(s.st, `<rect x="-7" y="-12" width="14" height="24" rx="3" fill="${['#FFD43B', '#FD4E57', '#7FF3FF', '#20B26B', '#fff'][Math.floor(rnd() * 5)]}"/>`), x: (rnd() - .5) * 1000, v: 120 + rnd() * 160, ph: rnd() * 6 }));
      const tro = G(s.st, D.trofeo()), ch = chip(s.st, 'Premio Ig Nobel de Medicina 2009', 40, NAVY2, YE), ri = G(s.st, D.caritaRisa()), pe = G(s.st, D.caritaPiensa());
      return t => {
        const t0 = v[0][0]; ap(tro, pop(t, t0 + .1, .5), 0, 40 + 8 * Math.sin(t * 2), 1.05, 3 * Math.sin(t * 1.6));
        conf.forEach(c => { const y = ((t - t0) * c.v + c.ph * 90) % 800 - 420; tr(c.e, c.x + 20 * Math.sin(t * 2 + c.ph), y, 1, t * 200 + c.ph * 50); op(c.e, t > t_.ig ? 1 : 0); });
        ap(ch, pop(t, t_.ig - .2, .4), 0, -330, 1);
        ap(ri, pop(t, t_.reir - .2, .4), -360, -80 + 10 * Math.sin(t * 8), 1, 8 * Math.sin(t * 10));
        ap(pe, pop(t, t_.pensar - .2, .4), 360, -80, 1, -6);
      };
    };

    // 5) (sala) Un estudio con radiografías de más de 200 personas
    B.estudio = v => {
      setSeed(9); const s = nueva(GD.fondo.calma(W, H), v);
      G(s.st, `<rect x="-480" y="-300" width="960" height="560" rx="26" fill="#0B1A36" stroke="#DDEBFA" stroke-width="7"/>`);
      const mini = []; for (let r = 0; r < 10; r++) for (let c = 0; c < 20; c++) { const g = G(s.st, D.manoMini()); tr(g, -437 + c * 46, -230 + r * 52); mini.push(g); }
      const lupa = G(s.st, GD.lupa(70)), ch = chip(s.st, 'Más de 200 personas', 40, NAVY2, YE), ok = G(s.st, palomita(60)), sin = chip(s.st, 'No más artritis por tronarse los dedos', 34, '#fff', OK);
      return t => {
        mini.forEach((g, i) => { const k = prog(t, t_.estudioI + .2 + (i % 20) * .025 + Math.floor(i / 20) * .08, .25); g.setAttribute('opacity', k.toFixed(2)); });
        const u = prog(t, t_.a200, 3); ap(lupa, pop(t, t_.a200 - .3, .4), lerp(-380, 380, eIO(u)), -120 + 160 * Math.sin(u * Math.PI * 2), 1, -10);
        ap(ch, pop(t, t_.a200 - .2, .4), 0, -360, 1); ap(ok, pop(t, t_.tampoco - .1, .45), 0, -20, 1.2); ap(sin, pop(t, t_.artritisE - .2, .4), 0, 320, 1);
      };
    };

    // 6) La articulación por dentro: cápsula, líquido, y la burbuja que hace «¡crack!»
    B.joint = v => {
      setSeed(10); const s = nueva(GD.fondo.sangre(W, H), v);
      G(s.st, `<ellipse cx="0" cy="0" rx="520" ry="360" fill="url(#gnFoco)"/>`);
      const jg = G(s.st, '', { transform: `scale(${F(1.1, 1.4)})` }), caps = G(jg, D.capsula()), bur = G(jg, D.burbuja(52)), hI = G(jg, D.hueso()), hD = G(jg, `<g transform="scale(-1 1)">${D.hueso()}</g>`);
      const fl = [G(jg, D.flechaJalon(-1)), G(jg, D.flechaJalon(1))], man = G(s.st, D.manometro()), gota = G(s.st, D.gota());
      const boom = G(s.st, D.estallido(LARGA ? '¡CRACK!' : '¡POP!', 110)), puntos = chip(s.st, '¿Otra vez? …todavía no', 38, '#fff', '#5C6B80'), crono = G(s.st, GD.cronometro()), min = G(s.st, '');
      const lCaps = chip(s.st, 'Cápsula', 36, '#fff', '#C2557A'), lLiq = chip(s.st, LARGA ? 'Líquido sinovial' : 'Líquido de la articulación', 36, NAVY2, YE), lGas = chip(s.st, 'Burbuja de gas', 36, NAVY2, '#BDF7FF');
      const tJ = LARGA ? t_.jalas : t_.estirar, tB = LARGA ? t_.burbuja - .1 : t_.burbuja - .1, tBoom = LARGA ? t_.crack - .05 : t_.pop - .05, tRe = LARGA ? t_.noV - .2 : t_.volver - .2;
      return t => {
        const t0 = v[0][0], ki = eOut(prog(t, t0 + .05, .45)), dos = LARGA && t > t_.veinteI - .5;
        // separar los huesos al jalar el dedo (y otra vez, sin «crack», al intentar de nuevo)
        const retry = pulso(t, tRe, 1.2), jal = dos ? .25 + .35 * retry : (t < t_.veinteI - .2 ? eIO(prog(t, tJ - .1, .8)) : lerp(1, .25, eIO(prog(t, t_.veinteI - .2, .5))) + .35 * retry), gap = 30 + 90 * jal;
        tr(hI, -gap / 2 - 600 * (1 - ki), 0); tr(hD, gap / 2 + 600 * (1 - ki), 0);
        tr(caps, 0, 0, 1, 0, 1 + jal * .18, 1 - jal * .06); op(caps, ki);
        fl.forEach((f, i) => ap(f, (retry + (dos ? 0 : pulso(t, tJ - .1, 1.6) + (t > tJ + .4 && t < tB ? 1 : 0))) > .02 ? 1 : 0, (i ? 1 : -1) * (F(300, 190) + 20 * Math.sin(t * 8)), -150, 1));
        // la burbuja: aparece de golpe; luego tarda «unos 20 minutos» en disolverse
        let kb = t < tB ? 0 : eBack(prog(t, tB, .22), 2.2);
        if (t > t_.veinteI - .3) kb *= 1 - .75 * eIO(prog(t, t_.veinteI - .3, (LARGA ? t_.disolverse + .8 : t_.tronar) - t_.veinteI));
        ap(bur, kb, 0, 0, 1 + .04 * Math.sin(t * 6));
        ap(boom, t < tBoom ? 0 : lerp(1.8, 1, eOut(prog(t, tBoom, .18))) * (1 - prog(t, tBoom + .9, .25)), 0, -250, 1, -6);
        // etiquetas
        ap(lCaps, LARGA ? pop(t, t_.capsula - .2, .35) * (1 - prog(t, t_.jalas - .3, .3)) : 0, 0, -210, 1);
        ap(lLiq, pop(t, (LARGA ? t_.sinovial : t_.liquido) - .25, .35) * (1 - prog(t, tBoom - .2, .3)) * (dos ? 0 : 1), 0, F(220, 270), 1);
        ap(gota, LARGA ? pop(t, t_.aceite - .2, .4) * (1 - prog(t, t_.jalas - .3, .3)) : 0, 260, 150, 1, 8 * Math.sin(t * 3));
        ap(lGas, pop(t, tB + .3, .35) * (dos ? 0 : 1 - prog(t, v[0][1], .2)), 0, F(220, 270), 1);
        // manómetro (versión larga): la presión baja
        if (LARGA) { ap(man, pop(t, t_.presion - .3, .4) * (dos ? 0 : 1), 380, -250, .9); man.querySelector('.aguja').setAttribute('transform', `rotate(${lerp(0, -110, eIO(prog(t, t_.presion, .9))).toFixed(1)})`); } else op(man, 0);
        // unos 20 minutos: cronómetro y otra vez no truena («…»)
        const kc = t > t_.veinteI - .3 ? pop(t, t_.veinteI - .1, .4) : 0; ap(crono, kc, F(380, 330), -235, .85);
        crono.querySelector('.aguja').setAttribute('transform', `rotate(${(Math.max(0, t - t_.veinteI) * 360).toFixed(1)})`);
        const nm = Math.round(20 * cl((t - t_.v20 + .4) / 1.2)); min.innerHTML = kc > .01 ? rotulo(`${nm} min`, 52, '#fff', 12) : ''; ap(min, kc, F(380, 330), F(-345, -345), 1);
        ap(puntos, t > tRe + .2 ? pop(t, tRe + .2, .3) * (1 - prog(t, tRe + 1.6, .2)) : 0, 0, F(-250, -300), 1);
        return { shake: t > tBoom && t < tBoom + .15 ? 9 : 0 };
      };
    };

    // 7) (sala) En 2015 lo grabaron con resonancia magnética
    B.rm = v => {
      setSeed(11); const s = nueva(GD.fondo.lab(W, H), v);
      const maq = G(s.st, D.resonancia()), pan = G(s.st, D.pantalla()), bur = pan.querySelector('.bur'), ch = chip(s.st, 'Resonancia magnética · 2015', 40, NAVY2, YE);
      return t => {
        const t0 = v[0][0]; ap(maq, pop(t, t0 + .1, .45), -230, 60, .75); ap(pan, pop(t, t_.grabaron - .3, .45), 300, -120, 1, 2);
        bur.setAttribute('opacity', (Math.sin(t * 6) > 0 ? .95 : .3).toFixed(2)); bur.setAttribute('transform', `scale(${(1 + .3 * Math.max(0, Math.sin(t * 3))).toFixed(2)})`);
        ap(ch, pop(t, t_.resonancia - .2, .4), 0, 330, 1);
      };
    };

    // 8) Cuándo NO es normal: dolor, hinchazón, enrojecimiento, se traba; y nada de jalones bruscos
    B.ojo = v => {
      setSeed(12); const s = nueva(GD.fondo.calma(W, H), v);
      const jo = G(s.st, `${D.mano()}<g class="ro" transform="translate(-26 -330)"><circle r="60" fill="${RED}" opacity=".45"/><circle r="34" fill="${RED}" opacity=".6"/></g>`), ro = jo.querySelector('.ro');
      const items = LARGA ? [['Dolor', D.rayo(), t_.dolor], ['Hinchazón', `<circle r="40" fill="#F7A8C8" stroke="${OL}" stroke-width="5"/>`, t_.hincha], ['Enrojecimiento', `<circle r="36" fill="${RED}" stroke="${OL}" stroke-width="5"/>`, t_.roja], ['Se traba', D.candado(), t_.traba]]
        : [['Dolor', D.rayo(), t_.dolor], ['Hinchazón', `<circle r="40" fill="#F7A8C8" stroke="${OL}" stroke-width="5"/>`, t_.hincha]];
      const it = items.map(([l, ic]) => { const g = G(s.st, ''); G(g, `<g transform="translate(-140 0) scale(.75)">${ic}</g>`); const c = chip(g, l, 38, NAVY2, '#fff'); tr(c, 60, 0); return g; });
      const noNormal = chip(s.st, 'Eso no es normal', 40, '#fff', RED);
      const sil = LARGA ? G(s.st, `${D.silueta()}<g transform="translate(0 60)">${D.zigzag()}</g><g transform="translate(110 -40)">${tache(46)}</g>`) : null, jal = LARGA ? chip(s.st, 'Nada de jalones bruscos', 40, '#fff', RED) : null;
      const est = G(s.st, GD.estetoscopio()), med = chip(s.st, LARGA ? 'Consulta a un médico' : 'Ve al médico', 44, '#fff', NAVY);
      const tMed = LARGA ? t_.consulta : t_.medicoO;
      return t => {
        const t0 = v[0][0], dos = LARGA && t > t_.cuelloI - .3, fuera = dos ? 1 - prog(t, t_.cuelloI - .3, .3) : 1;
        const kj = pop(t, t0 + .1, .45) * fuera; ap(jo, kj, F(-250, -230), F(260, 250), F(1, .95) * (1 + .05 * Math.max(0, Math.sin(t * 5)) * (t > t_.hincha - .2 ? 1 : 0)));
        ro.setAttribute('opacity', (t > (LARGA ? t_.dolor : t_.dolor) - .2 ? .6 + .4 * Math.sin(t * 7) : 0).toFixed(2));
        const n = it.length; it.forEach((g, i) => ap(g, pop(t, items[i][2] - .2, .35) * fuera, F(260, 230), F(-200, -230) + i * F(105, 100), .95));
        ap(noNormal, LARGA ? pop(t, t_.normal - .2, .4) * fuera : 0, F(260, 230), 250, 1);
        if (LARGA) { ap(sil, pop(t, t_.cuelloI - .1, .45), -220, 0, .9); ap(jal, pop(t, t_.jalones - .2, .4) * (1 - prog(t, tMed - .3, .3)), 230, -120, 1); }
        ap(est, pop(t, tMed - .25, .45), F(260, 230), F(110, 120), 1); ap(med, pop(t, tMed - .15, .4), F(260, 0), F(280, 290), 1);
      };
    };

    // 9) Farmacias 24 Horas: médico a cualquier hora, de día y de noche
    B.farmacia = v => {
      setSeed(13); const s = nueva(`<rect width="${W}" height="${H}" fill="#8FD0FF"/><rect class="nocheC" width="${W}" height="${H}" fill="#14224F" opacity="0"/>`, v);
      const nocheC = s.b.querySelector('.nocheC');
      const est = G(s.st, Array.from({ length: 24 }, () => `<g transform="translate(${((rnd() - .5) * 1300).toFixed(0)} ${(-420 + rnd() * 300).toFixed(0)})">${N.estrella(4 + rnd() * 6)}</g>`).join(''));
      const sol = G(s.st, N.sol(60)), luna = G(s.st, N.luna(54));
      const su = N.sucursal(760, LOGO); G(s.st, `<rect x="-2000" y="300" width="4000" height="1400" fill="#8F98AE"/><rect x="-2000" y="300" width="4000" height="22" fill="#C9CED9"/>`);
      const luz = G(s.st, su.luz), tienda = G(s.st, su.fondo), neon = tienda.querySelector('.neon');
      const b24 = G(s.st, `<circle r="80" fill="${NAVY}" stroke="#fff" stroke-width="9"/>${txt('24 h', 0, 4, 56, '#fff', 900)}`), ch = chip(s.st, 'Médico a cualquier hora', 42, NAVY2, YE);
      return t => {
        const t0 = v[0][0], noche = LARGA ? eIO(prog(t, t_.noche - .5, .8)) : .5 + .5 * Math.sin((t - t0) * 1.6 - 1.2);
        nocheC.setAttribute('opacity', (noche * .9).toFixed(2)); op(est, noche);
        ap(sol, 1 - noche, -380, -300 + 160 * noche, 1); ap(luna, noche, 380, -300 + 160 * (1 - noche), 1);
        const kt = eOut(prog(t, t0 + .05, .45)); tr(tienda, 0, 300 + 200 * (1 - kt), .78); tr(luz, 0, 300 + 200 * (1 - kt), .78); op(luz, .3 + .7 * noche);
        if (neon) neon.setAttribute('opacity', (.75 + .25 * Math.sin(t * 7)).toFixed(2));
        ap(b24, pop(t, t_.cualquier - .2, .45), F(420, 360), F(-230, -260), 1, 6 * Math.sin(t * 2));
        ap(ch, pop(t, t_.medicoF - .2, .4), 0, F(-360, -380), 1);
      };
    };

    // 10) Cierre
    B.cierre = v => {
      setSeed(14); const s = nueva(GD.fondo.calma(W, H), v);
      const part = Array.from({ length: 26 }, () => ({ e: G(s.b, `<circle r="${(3 + rnd() * 6).toFixed(1)}" fill="#fff" opacity="${(.2 + rnd() * .4).toFixed(2)}"/>`), x: rnd() * W, y: rnd() * H, v: 20 + rnd() * 40, ph: rnd() * 6 }));
      const logo = G(s.st, `<rect x="-300" y="-140" width="600" height="280" rx="40" fill="#fff" stroke="${NAVY2}" stroke-width="6"/><image href="${LOGO}" x="-250" y="-110" width="500" height="219"/>`);
      const contigo = G(s.st, rotulo('¡Estamos contigo!', 92, YE, 16)), med = chip(s.st, 'Médico a cualquier hora', 40, '#fff', NAVY);
      return t => {
        part.forEach(p => { const y = ((p.y - p.v * t) % (H + 40) + H + 40) % (H + 40) - 20; tr(p.e, p.x + 12 * Math.sin(t * .7 + p.ph), y); });
        const t0 = v[0][0]; ap(logo, pop(t, t0 + .05, .45), 0, -170 + 6 * Math.sin(t * 1.8), .95);
        ap(contigo, pop(t, t_.estamos - .1, .4), 0, 40, .9 * (1 + .05 * pulso(t, t_.contigo, .4)), -3 + 2 * Math.sin(t * 2));
        ap(med, pop(t, t0 + .35, .4), 0, 180, 1);
      };
    };

    // ---------- Ania ----------
    let A, SA;
    function aniaEntra(t) { return eOut(prog(t, t_.ganchoI - .35, .5)); }
    function aniaRedes(t) {
      const hab = habla('ania', t), p = { t, ojos: eyesAt(t), boca: hab ? bocaAt(t) : 'cerrada' };
      p.izq = brazo(t, [[0, 'abajo'], [t_.mama - .2, 'cadera'], [t_.a60 - .2, 'explica'], [t_.resultadoI - .1, 'pensar'], [t_.ninguna - .2, 'abajo'], [t_.crackI - .1, 'pensar'], [t_.estirar - .2, 'explica'],
        [t_.pop - .2, 'celebra'], [t_.veinteI, 'abajo'], [t_.ojoI, 'cadera'], [t_.farmaciaI - .1, 'bolsa'], [t_.cierreI - .1, 'saludo']]);
      p.der = brazo(t, [[0, 'abajo'], [t_.mama - .2, PRES], [t_.sola - .25, UNO], [t_.a60 - .2, 'abajo'], [t_.demostrarle - .2, NO], [t_.resultadoI, 'abajo'], [t_.ninguna - .2, 'pulgar'], [t_.crackI, 'abajo'],
        [t_.burbuja - .2, PRES], [t_.pop - .2, 'abajo'], [t_.v20 - .25, DOS], [t_.tronar + .2, 'abajo'], [t_.ojoI, NO], [t_.medicoO - .2, PRES], [t_.farmaciaI - .1, PRES], [t_.cierreI - .1, 'cadera']]);
      const no = (t > t_.demostrarle - .1 && t < t_.noG + .4) || (t > t_.ojoI && t < t_.medicoO - .3);
      p.wigD = no ? 12 * Math.sin(t * 22) : 0; p.wigI = t > t_.cierreI ? 13 * Math.sin(t * 15) : 0;
      p.tilt = (t > t_.resultadoI - .1 && t < t_.ninguna - .2) || (t > t_.crackI - .1 && t < t_.estirar - .2) ? -7 : 0;
      p.enfasis = Math.min(1, [t_.mama, t_.sola, t_.a60, t_.noG, t_.ninguna, t_.burbuja, t_.pop, t_.v20, t_.hincha, t_.medicoF, t_.estamos].reduce((a, w) => a + pulso(t, w - .05, .4), 0));
      if (t > t_.pop - .05 && t < t_.pop + .4) p.ojos = 'cerrados';
      if (t > t_.noG + .4 && t < t_.noG + .8) p.ojos = 'guino';
      if (t > t_.estamos - .05 && t < t_.estamos + .35) p.ojos = 'cerrados';
      if (t > t_.pop - .1 && t < t_.pop + .5) p.orejas = 8;
      const k = aniaEntra(t); if (k <= .001) return; A.pose(p).place(AX, AY + F(0, 900) * (1 - k), ASC);
      if (!V) A.place(AX - 700 * (1 - k), AY, ASC);
    }
    function aniaSala(t) {
      const hab = habla('ania', t), p = { t, ojos: eyesAt(t), boca: hab ? bocaAt(t) : 'cerrada' };
      p.izq = brazo(t, [[0, 'abajo'], [t_.razon - .3, 'pensar'], [t_.donald - .2, 'abajo'], [t_.manos - .2, 'explica'], [t_.ungerI, 'cadera'], [t_.trono - .2, 'explica'], [t_.nunca - .2, 'abajo'],
        [t_.resultadoI - .1, 'pensar'], [t_.ninguna - .2, 'abajo'], [t_.premioI, 'cadera'], [t_.reir - .2, 'celebra'], [t_.pensar - .2, 'pensar'], [t_.estudioI, 'abajo'], [t_.tampoco - .2, 'cadera'],
        [t_.crackQ - .3, 'pensar'], [t_.capsula - .2, 'explica'], [t_.burbujaI, 'abajo'], [t_.crack - .2, 'celebra'], [t_.resonanciaI, 'abajo'], [t_.veinteI, 'explica'], [t_.tranquiloI, 'cadera'],
        [t_.mesaI, 'abajo'], [t_.ojoI, 'explica'], [t_.cuelloI, 'cadera'], [t_.consulta - .2, 'abajo'], [t_.farmaciaI - .1, 'bolsa'], [t_.cierreI - .1, 'saludo']]);
      p.der = brazo(t, [[0, 'abajo'], [t_.donald - .2, PRES], [t_.ungerI, 'abajo'], [t_.lupitaW - .2, PRES], [t_.izquierda - .2, UNO], [t_.derecha - .2, NO], [t_.resultadoI, 'abajo'], [t_.ninguna - .2, 'pulgar'],
        [t_.diferencia - .2, PRES], [t_.premioI, PRES], [t_.reir - .2, 'abajo'], [t_.estudioI, PRES], [t_.a200 - .2, DOS], [t_.tampoco - .2, 'pulgar'], [t_.articulacionI + .6, PRES], [t_.jalas - .2, 'explica'],
        [t_.presion - .2, SEN], [t_.burbuja - .2, PRES], [t_.crack + .3, 'abajo'], [t_.grabaron - .2, PRES], [t_.veinteI, SEN], [t_.v20 - .2, DOS], [t_.noV - .2, NO], [t_.tranquiloI, PRES],
        [t_.tranquilo + .3, 'pulgar'], [t_.mesaI, 'abajo'], [t_.ojoI, UNO], [t_.hincha - .2, DOS], [t_.roja - .2, TRES], [t_.traba - .2, CUATRO], [t_.normal - .2, NO], [t_.cuelloI, NO], [t_.consulta - .2, PRES],
        [t_.farmaciaI - .1, PRES], [t_.cierreI - .1, 'cadera']]);
      const no = (t > t_.derecha - .1 && t < t_.nunca + .4) || (t > t_.noV - .1 && t < t_.seguidas + .3) || (t > t_.normal - .1 && t < t_.consulta - .3);
      p.wigD = no ? 12 * Math.sin(t * 22) : 0; p.wigI = t > t_.cierreI ? 13 * Math.sin(t * 15) : 0;
      p.tilt = (t > t_.razon - .3 && t < t_.donald - .2) || (t > t_.resultadoI - .1 && t < t_.ninguna - .2) || (t > t_.crackQ - .3 && t < t_.capsula - .2) ? -7 : (t > t_.mesaI && t < t_.ojoI) ? 6 : 0;
      p.enfasis = Math.min(1, [t_.razon, t_.donald, t_.a60, t_.nunca, t_.ninguna, t_.ig, t_.a200, t_.crackQ, t_.burbuja, t_.crack, t_.resonancia, t_.v20, t_.tranquilo, t_.dolor, t_.normal, t_.cuello, t_.medicoF, t_.estamos].reduce((a, w) => a + pulso(t, w - .05, .4), 0));
      if ((t > t_.crack - .05 && t < t_.crack + .4) || (t > t_.reir && t < t_.reir + .5) || (t > t_.estamos - .05 && t < t_.estamos + .35) || (t > t_.mesa + .2 && t < t_.mesa + .9)) p.ojos = 'cerrados';
      if ((t > t_.tranquilo + .4 && t < t_.tranquilo + .8) || (t > t_.nunca + .4 && t < t_.nunca + .8)) p.ojos = 'guino';
      if (t > t_.crack - .1 && t < t_.crack + .5) p.orejas = 8;
      const k = aniaEntra(t); if (k <= .001) return; A.pose(p).place(AX - F(700, 0) * (1 - k), AY + F(0, 900) * (1 - k), ASC);
    }

    // ---------- armado ----------
    const MARCO = .32; let PASOS = [];
    function build() {
      tiempos();
      Object.assign($('subs').style, V ? { top: '1078px', width: '1000px', left: '40px', fontSize: '60px' } : { top: '866px', width: '1180px', left: '700px', fontSize: '56px' });
      const defs = document.createElementNS(NS, 'svg'); defs.setAttribute('width', 0); defs.setAttribute('height', 0); defs.style.position = 'absolute';
      defs.innerHTML = GD.defs(W, H, CX, CY); $('stage').insertBefore(defs, $('stage').firstChild);
      const E = LARGA ? [
        ['sala', [[0, t_.ganchoI - .25], [t_.tranquiloI - .25, t_.ojoI - .2]]], ['unger', [[t_.ganchoI - .25, t_.resultadoI - .2]]], ['rayos', [[t_.resultadoI - .2, t_.premioI - .2]]],
        ['premio', [[t_.premioI - .2, t_.estudioI - .2]]], ['estudio', [[t_.estudioI - .2, t_.articulacionI - .2]]], ['joint', [[t_.articulacionI - .2, t_.resonanciaI - .2], [t_.veinteI - .2, t_.tranquiloI - .25]]],
        ['rm', [[t_.resonanciaI - .2, t_.veinteI - .2]]], ['ojo', [[t_.ojoI - .2, t_.farmaciaI - .2]]], ['farmacia', [[t_.farmaciaI - .2, t_.cierreI - .15]]], ['cierre', [[t_.cierreI - .15, DUR + 5]]]
      ] : [
        ['sala', [[0, t_.ganchoI - .25]]], ['unger', [[t_.ganchoI - .25, t_.resultadoI - .2]]], ['rayos', [[t_.resultadoI - .2, t_.crackI - .2]]], ['joint', [[t_.crackI - .2, t_.ojoI - .2]]],
        ['ojo', [[t_.ojoI - .2, t_.farmaciaI - .2]]], ['farmacia', [[t_.farmaciaI - .2, t_.cierreI - .15]]], ['cierre', [[t_.cierreI - .15, DUR + 5]]]
      ];
      PASOS = E.map(([n, v]) => { const f = B[n](v); return { n, v, f, s: ESC[ESC.length - 1] }; });
      SA = scene(); SA.fd.style.zIndex = 9999; A = Ania(G(SA.f, ''), { sprites: SPR });
    }
    function frame(t) {
      let shake = 0;
      for (const P of PASOS) {
        const w = P.v.find(([a, b]) => t >= a - .02 && t < b + MARCO + .05); if (!w) continue;
        const k = eOut(prog(t, w[0], MARCO)), z = w[0] < .1 ? 1 : 1.07 - .07 * k;
        P.s.bd.style.zIndex = P.s.fd.style.zIndex = String(Math.round(w[0] * 10) + 1);
        show(P.s, w[0] < .1 ? 1 : k, cam(z));
        const r = P.f(t) || {}; shake = Math.max(shake, r.shake || 0);
      }
      show(SA, 1); (LARGA ? aniaSala : aniaRedes)(t);
      return { shake, logo: 1 - prog(t, t_.cierreI - .15, .3), legal: 0, subs: t < DUR - .2 };
    }
    return { build, frame };
  };
})();
