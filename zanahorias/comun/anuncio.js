// Video «Las zanahorias y la vista: una mentira de guerra»: escenas y actuación para las dos versiones.
//   redes: corta, vertical 9:16.   sala: larga, horizontal 16:9 (pantallas de las salas de espera).
// Uso en animacion/index.html: arrancar(M => Zanahorias(M, 'redes' | 'sala')). Dibujos en dibujos.js (ZaDib) y en
// diabetes/comun/dibujos.js (DiDib), truenos/comun/dibujos.js (TrDib), genericos/comun/dibujos.js (GenDib) y nocturno/comun/noche.js (Noche).
// Al final, el calendario de la campaña visual (calendario.js) se queda 30 s en pantalla, en 4 páginas.
(() => {
  window.Zanahorias = (M, VER) => {
    const { $, V, W, H, F, NS, cl, lerp, prog, eOut, eIn, eIO, eBack, pop, T: Tw, inicio, setSeed, rnd, G, tr, op, txt, pill, scene, show, eyesAt, bocaAt, mouthAt } = M;
    const Z = ZaDib, D = DiDib, TD = TrDib, GD = GenDib, N = Noche, { OL, NAVY, NAVY2, RED, YE, OK } = Z;
    const LARGA = VER === 'sala', DUR = window.CONFIG.duracion, TURNOS = window.TURNOS || [];
    // el calendario: los últimos 30 s; solo las fechas desde el martes 8 de diciembre de 2026 (pedido del cliente), en páginas de hasta 8
    const MESES = { enero: 1, febrero: 2, marzo: 3, abril: 4, mayo: 5, junio: 6, julio: 7, agosto: 8, septiembre: 9, octubre: 10, noviembre: 11, diciembre: 12 };
    const fechaNum = f => { const m = f.match(/(\d+) de (\w+) de (\d+)/); return m ? +m[3] * 10000 + MESES[m[2]] * 100 + +m[1] : 0; };
    const CAL = { ...window.CALENDARIO_VISUAL, filas: window.CALENDARIO_VISUAL.filas.filter(([, f]) => fechaNum(f) >= 20261208) };
    const CAL0 = DUR - 30.4, PAG = Math.ceil(CAL.filas.length / 8), TPAG = 30 / PAG;
    const SPR = '../../../marca/annia/sprites/', LOGO = '../../../marca/logos/logo-1-color-recortado.png';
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
    const tache = r => `<circle r="${r}" fill="${RED}" stroke="#fff" stroke-width="${r * .14}"/><path d="M${-r * .38},${-r * .38} L${r * .38},${r * .38} M${r * .38},${-r * .38} L${-r * .38},${r * .38}" stroke="#fff" stroke-width="${r * .22}" stroke-linecap="round"/>`;
    const habla = (quien, t) => TURNOS.some(([q, a, b]) => q === quien && t >= a && t <= b);

    // ---------- tiempos ----------
    const t_ = {};
    function tiempos() {
      const S = (esc, w, n) => Tw(esc, w, n);
      Object.assign(t_, { mentiraW: S('gancho', LARGA ? 'mentira' : 'engano'), guerraG: S('gancho', 'guerra'), a80: S(LARGA ? 'gancho' : 'abuelita', '80'), lupitaI: inicio('lupita'), zanahoriasL: S('lupita', 'zanahorias'),
        abuelitaI: inicio('abuelita'), abuelita: S('abuelita', LARGA ? 'abuelita' : 'secreto'), guerraI: inicio('guerra'), mentiraI: inicio('mentira'), verdadI: inicio('verdad'),
        rodrigoI: inicio('rodrigo'), diez: S('rodrigo', '10'), letras: S('rodrigo', 'letras'), arreglaI: inicio('arregla'), campanaI: inicio('campana'), campana: S('campana', 'campana'),
        revisa: S('campana', 'revisa', LARGA ? 1 : 2), sucursal: S('campana', 'sucursal'), cierreI: inicio('cierre'), estamos: S('cierre', 'estamos'), contigo: S('cierre', 'contigo'),
        vitamina: S('verdad', 'vitamina'), luz: S('verdad', 'luz'), zanahoriasM: S('mentira', 'zanahorias'), pilotos: S('guerra', 'pilotos') });
      if (!LARGA) Object.assign(t_, { derribaban: S('guerra', 'derribaban'), noche: S('guerra', 'noche'), secreto: S('guerra', 'secreto'), radarW: S('guerra', 'radar'),
        dijeron: S('mentira', 'dijeron'), oscuridad: S('mentira', 'oscuridad'), cierto: S('verdad', 'cierto'), supervista: S('verdad', 'supervista'), revisate: S('campana', 'revisate') });
      else Object.assign(t_, { a1940: S('guerra', '1940'), mundial: S('guerra', 'mundial'), alemanes: S('guerra', 'alemanes'), londres: S('guerra', 'londres'), derribarlos: S('guerra', 'derribarlos'),
        cunninghamI: inicio('cunningham'), john: S('cunningham', 'john'), ojos: S('cunningham', 'ojos'), como: S('cunningham', 'como'),
        radarI: inicio('radar'), radarW: S('radar', 'radar'), pequeno: S('radar', 'pequeno'), avion: S('radar', 'avion'), militar: S('radar', 'militar'),
        periodicos: S('mentira', 'periodicos'), veian: S('mentira', 'veian'), racionI: inicio('racion'), faltaba: S('racion', 'faltaba'), sobraba: S('racion', 'sobraba'),
        recetas: S('racion', 'recetas'), carteles: S('racion', 'carteles'), doctor: S('racion', 'doctor'), cuento: S('verdad', 'cuento'), betacaroteno: S('verdad', 'betacaroteno'),
        vitamina2: S('verdad', 'vitamina', 2), ceguera: S('verdad', 'ceguera'), peroI: inicio('pero'), supervista: S('pero', 'supervista'), demasiadas: S('pero', 'demasiadas'),
        piel: S('pero', 'piel'), anaranjada: S('pero', 'anaranjada'), peligroso: S('pero', 'peligroso'), mejora: S('pero', 'mejora'),
        senalesI: inicio('senales'), borroso: S('senales', 'borroso'), celular: S('senales', 'celular'), duelen: S('senales', 'duelen'), nocheS: S('senales', 'noche'),
        a10: S('campana', '10') });
      t_.salas = [[t_.lupitaI - .25, LARGA ? t_.guerraI - .25 : t_.abuelitaI - .2], [t_.rodrigoI - .25, t_.arreglaI - .2]];
      t_.ganchos = LARGA ? [[0, t_.lupitaI - .25]] : [[0, t_.lupitaI - .25], [t_.abuelitaI - .2, t_.guerraI - .25]];
    }
    const enSala = t => t_.salas.some(([a, b]) => t >= a && t < b + .3);

    // ---------- escenas ----------
    const ESC = [];
    function nueva(fondoSvg, ventanas) { const s = scene(); G(s.b, fondoSvg); s.st = G(s.b, '', { transform: `translate(${CX} ${CY}) scale(${SC})` }); s.ventanas = ventanas; ESC.push(s); return s; }
    const noche = (rn = rnd) => `<defs><linearGradient id="zaCielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050B22"/><stop offset="1" stop-color="#1A2B5C"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#zaCielo)"/>` +
      Array.from({ length: 50 }, () => `<circle cx="${(rn() * W).toFixed(0)}" cy="${(rn() * H * .7).toFixed(0)}" r="${(1.5 + rn() * 2.5).toFixed(1)}" fill="#fff" opacity="${(.3 + rn() * .5).toFixed(2)}"/>`).join('');
    const B = {};

    // 1) Gancho: la zanahoria piloto en el cielo de guerra, con reflectores, desde el primer cuadro
    B.gancho = v => {
      setSeed(5); const s = nueva(noche(), v);
      const hz = [G(s.b, Z.haz(F(1100, 1500))), G(s.b, Z.haz(F(1100, 1500)))];
      G(s.b, `<g transform="translate(0 ${F(1080, 1920)})">${Z.ciudad(W + 200, rnd)}</g>`);
      const av = G(s.st, Z.avion('#8CA4C8', '#5F7699', .7)), hel = av.querySelector('.helice'), zan = G(s.st, Z.zanahoria(true));
      const sello = G(s.st, Z.sello([LARGA ? '¿MENTIRA?' : '¡ENGAÑO!'])), c80 = chip(s.st, 'Hace más de 80 años', 44, NAVY2, YE);
      // corta: el expediente «ULTRASECRETO» desde el primer cuadro; luego «SECRETO MILITAR»
      const exp = LARGA ? null : G(s.st, Z.expediente()), ultra = LARGA ? null : G(s.st, Z.sello(['ULTRASECRETO'], RED, 520)), mil = LARGA ? null : G(s.st, Z.sello(['SECRETO', 'MILITAR'], RED, 420));
      if (!LARGA) { op(zan, 0); [sello, mil, c80].forEach(e => s.st.appendChild(e)); }   // los sellos y el letrero, encima del expediente
      return t => {
        hz.forEach((h, i) => tr(h, F(i ? 1750 : 1000, i ? 980 : 100), F(1080, 1920), 1, (i ? -1 : 1) * (18 + 14 * Math.sin(t * .8 + i * 2))));
        const u = ((t + 1.2) / 6) % 1; tr(av, lerp(F(-760, -620), F(760, 620), u), F(-300, -330) + 20 * Math.sin(t * 2), 1, -3); hel.setAttribute('transform', `scale(1 ${Math.cos(t * 50).toFixed(2)})`);
        if (LARGA) {
          tr(zan, 0, F(-20, -60) + 16 * Math.sin(t * 2.2), F(1.3, 1.35), 6 * Math.sin(t * 1.4));
          ap(sello, t < t_.mentiraW ? 0 : lerp(1.8, 1, eOut(prog(t, t_.mentiraW, .2))), 0, F(250, 270), 1);
          ap(c80, pop(t, t_.a80 - .2, .4), F(0, 110), F(-390, -340), 1);
          return { shake: t > t_.mentiraW && t < t_.mentiraW + .12 ? 6 : 0 };
        }
        const dos = t > t_.abuelitaI - .3;
        ap(exp, 1, 0, 20 + 8 * Math.sin(t * 1.8), 1.15, -2 + 1.5 * Math.sin(t * 1.3));
        ap(ultra, lerp(1.7, 1, eOut(prog(t, -.16, .2))), 70, -90, 1, 6);
        ap(sello, dos ? 0 : t < t_.mentiraW ? 0 : lerp(1.8, 1, eOut(prog(t, t_.mentiraW, .2))), 0, 300, 1.1);
        ap(c80, dos ? pop(t, t_.a80 - .2, .4) : 0, 110, -380, 1);
        ap(mil, t < t_.abuelita - .1 ? 0 : lerp(1.8, 1, eOut(prog(t, t_.abuelita - .1, .2))), 0, 300, 1);
        return { shake: (t < .06) || (t > t_.mentiraW && t < t_.mentiraW + .12) || (t > t_.abuelita - .1 && t < t_.abuelita + .02) ? 7 : 0 };
      };
    };

    // 2) La sala: doña Lupita le da zanahorias al señor Rodrigo; después, él ya se comió diez y sigue sin ver las letras
    B.sala = v => {
      const piso = F(900, 1380), s = nueva(TD.fondoSala(W, H, piso), v);
      G(s.b, `<g transform="translate(${F(1560, 860)} ${F(330, 330)}) scale(${F(1, .8)})">${TD.ventana()}</g><g transform="translate(${F(760, 160)} ${F(300, 760)}) scale(${F(1, .8)})">${TD.cuadro()}</g>`);
      const capa = G(s.b, ''), sillA = G(capa, TD.sillonAtras()), coj = G(capa, TD.sillonCojin()), rg = G(capa, ''), R = Rodrigo(rg), sillF = G(capa, TD.sillonBrazos()), lg = G(capa, ''), L = Persona(lg, 'lupita');
      const plato = G(s.b, `<ellipse cx="0" cy="20" rx="110" ry="30" fill="#fff" stroke="${OL}" stroke-width="6"/>${[-50, -16, 18, 52].map((x, i) => `<g transform="translate(${x} -10) scale(.8)">${Z.zanahoriaMini(-70 + i * 12)}</g>`).join('')}`);
      const per = G(s.b, `<g transform="scale(.32)">${Z.periodico('¡Ven de noche', 'por comer zanahorias!')}</g>`);
      const diez = G(s.b, rotulo('×10', 80, Z.NAR)), signos = G(s.b, rotulo('¿?', 90, RED));
      const RB = []; { let b = 1.3, k = 0; while (b < 200) { RB.push(b); b += 2.5 + (k++ * .9) % 1.4; } }
      const parp = (t, base) => { if (base !== 'abiertos') return base; for (const b of RB) { const k = Math.round((t - b) * 30); if (k >= 0 && k <= 3) return k === 0 || k === 3 ? 'medio' : 'cerrados'; } return base; };
      return t => {
        const segunda = t > t_.rodrigoI - .4, conAnia = !V;
        const sx = conAnia ? 1480 : 720, sy = piso + F(-110, 50), ss = F(.5, .66), SK = ss * 1.9;   // sillón proporcionado al señor Rodrigo
        const lx = conAnia ? 1010 : 290, ly = piso + F(100, 80), ls = F(.56, .76);
        tr(sillA, sx, sy - 10, SK); tr(coj, sx, sy - 10, SK); tr(sillF, sx, sy - 10, SK);
        // el señor Rodrigo lee el periódico; en la segunda parte, con el brazo estirado y los ojos entrecerrados
        const habR = habla('rodrigo', t);
        R.pose({ ojos: segunda ? (habR ? 'feliz' : 'cerrados') : parp(t, 'abiertos'), cejas: segunda ? 'dolor' : 'normal', boca: segunda && !habR ? 'ondulada' : 'cerrada', habla: habR ? mouthAt(t) : 0,
          pIzq: 'sentado', pDer: 'sentado', tilt: habR ? 6 * Math.sin(t * 3) : segunda ? -6 : 0, izq: segunda && habR ? [100 + 10 * Math.sin(t * 7), 72, 'abierta', 182] : 'abajo', der: segunda ? [96, 40, 'tarjeta', 0] : [60, -10, 'tarjeta', 20] })
          .placeC(sx, sy - 10 + 30 * SK, ss);
        const m = R.mano(1, 0, 30); ap(per, 1, m.x + (segunda ? 30 : 0), m.y - 30 * ss / .5, ss / .5 * (segunda ? 1.1 : 1), segunda ? 6 * Math.sin(t * 5) : 0);
        // doña Lupita le ofrece el plato de zanahorias (al final, brazos en jarra)
        const habL = habla('lupita', t);
        L.pose({ ojos: parp(t, 'abiertos'), cejas: habL ? 'arriba' : 'normal', boca: segunda ? 'molesta' : habL ? 'cerrada' : 'sonrisa', habla: habL ? mouthAt(t) : 0,
          izq: segunda ? 'jarra' : 'abajo', der: segunda ? 'jarra' : [70, -40, 'abierta', 40], tilt: habL ? 5 * Math.sin(t * 4) : -3 }).place(lx, ly, ls);
        const ml = L.mano(1, 0, 0); ap(plato, segunda ? 0 : 1, ml.x + 30, ml.y - 30, ls / .76 * (1 + .04 * pulso(t, t_.zanahoriasL - .1, .4)));
        const hc = R.cabeza(350, 200);
        ap(diez, segunda ? pop(t, t_.diez - .2, .4) : 0, hc.x - 230 * ss / .5, hc.y - 40, ss / .5 * .8, -8);
        ap(signos, segunda ? pop(t, t_.letras - .2, .35) : 0, hc.x + 140 * ss / .5, hc.y - 60, ss / .5 * .8, 10 * Math.sin(t * 8));
      };
    };

    // 3) La guerra: bombarderos de noche, cazas que los derriban y el radar secreto
    B.guerra = v => {
      setSeed(6); const s = nueva(noche(), v);
      const hz = [G(s.b, Z.haz(F(1100, 1500))), G(s.b, Z.haz(F(1100, 1500)))];
      G(s.b, `<g transform="translate(0 ${F(1080, 1920)})">${Z.ciudad(W + 200, rnd)}</g>`);
      const enem = [0, 1, 2].map(() => G(s.st, Z.avion('#5C6470', '#3E4550', F(.55, .75)))), caza = G(s.st, Z.avion('#9FC3E8', '#5F86B8', F(.6, .85)));
      const humo = G(s.st, Z.humo()), bum = G(s.st, TD.estallido('¡BUM!', 70, YE, RED));
      const rad = LARGA ? null : G(s.st, Z.radar()), sello = LARGA ? null : G(s.st, Z.sello(['SECRETO'])), lRad = LARGA ? null : chip(s.st, 'Radar nuevo', 46, NAVY2, YE);
      const c40 = LARGA ? G(s.st, rotulo('1940', 120, YE)) : null, cMun = LARGA ? chip(s.st, 'Segunda Guerra Mundial', 44, '#fff', RED) : null, cLon = LARGA ? chip(s.st, 'Londres, de noche', 40, NAVY2, '#fff') : null;
      const tCae = LARGA ? t_.derribarlos : t_.derribaban;
      return t => {
        const t0 = v[0][0];
        hz.forEach((h, i) => tr(h, F(i ? 1750 : 1000, i ? 980 : 100), F(1080, 1920), 1, (i ? -1 : 1) * (14 + 16 * Math.sin(t * 1.1 + i * 2))));
        const tE = LARGA ? t_.alemanes - .4 : t0 + .1;
        enem.forEach((e, i) => { const u = cl((t - tE - i * .5) / 7); const cae = i === 1 && t > tCae;
          const x = lerp(F(-760, -620), F(760, 620), u) + (cae ? 60 * (t - tCae) : 0), y = F(-330, -300) + i * 90 + (cae ? 260 * (t - tCae) ** 2 : 0);
          ap(e, t > tE + i * .5 ? 1 : 0, x, y, 1, cae ? Math.min(60, 50 * (t - tCae)) : 0); if (i === 1) { tr(humo, x - 40, y - 10, 1 + .3 * Math.sin(t * 9)); op(humo, cae ? 1 - prog(t, tCae + 1.6, .4) : 0); } });
        const tC = (LARGA ? t_.pilotos : t_.pilotos) - .3, uc = cl((t - tC) / 5);
        ap(caza, t > tC ? 1 : 0, lerp(F(-800, -650), F(700, 600), uc), F(-180, -150) + 30 * Math.sin(t * 2), 1, -4);
        caza.querySelector('.helice').setAttribute('transform', `scale(1 ${Math.cos(t * 50).toFixed(2)})`); enem.forEach(e => e.querySelector('.helice').setAttribute('transform', `scale(1 ${Math.cos(t * 47).toFixed(2)})`));
        ap(bum, t < tCae ? 0 : lerp(1.8, 1, eOut(prog(t, tCae, .2))) * (1 - prog(t, tCae + .8, .25)), F(80, 40), F(-150, -120), 1, -6);
        if (!LARGA) {
          const kr = pop(t, t_.secreto - .2, .45); ap(rad, kr, 0, 120, .85); if (kr > 0) rad.querySelector('.barrido').setAttribute('transform', `rotate(${(t * 220 % 360).toFixed(1)})`);
          rad.querySelectorAll('.punto').forEach((p, i) => p.setAttribute('opacity', (Math.sin(t * 4 + i * 2) > 0 ? 1 : .2).toFixed(2)));
          ap(lRad, pop(t, t_.radarW - .2, .4), F(-230, -180), F(330, 320), 1); ap(sello, t < t_.radarW + .4 ? 0 : lerp(1.8, 1, eOut(prog(t, t_.radarW + .4, .2))), F(200, 170), F(320, 320), .8);
        } else {
          ap(c40, pop(t, t_.a1940 - .2, .45) * (1 - prog(t, t_.alemanes - .5, .3)), 0, -60, 1); ap(cMun, pop(t, t_.mundial - .3, .4) * (1 - prog(t, t_.alemanes - .5, .3)), 0, 100, 1);
          ap(cLon, pop(t, t_.londres - .2, .4), 0, 330, 1);
        }
        return { shake: t > tCae && t < tCae + .15 ? 7 : 0 };
      };
    };

    // 4) (larga) John Cunningham, «Ojos de gato»… ¡como Ania!
    B.cunningham = v => {
      setSeed(7); const s = nueva(noche(), v);
      const pil = G(s.st, Z.piloto()), cJ = chip(s.st, 'John Cunningham', 42, '#fff', NAVY), og = G(s.st, Z.ojosGato()), cO = chip(s.st, '«Ojos de gato»', 46, NAVY2, YE);
      return t => {
        const t0 = v[0][0]; ap(pil, pop(t, t0 + .1, .45), -240, -20, 1.2); ap(cJ, pop(t, t_.john - .2, .4), -240, 290, 1);
        const ko = pop(t, t_.ojos - .3, .4); ap(og, ko, 250, -130, 1.1); og.setAttribute('opacity', (ko > 0 ? .75 + .25 * Math.sin(t * 5) : 0).toFixed(2)); ap(cO, pop(t, t_.ojos - .1, .4), 250, 60, 1);
      };
    };

    // 5) (larga) El secreto: un radar tan pequeño que cabía en el avión
    B.radar = v => {
      setSeed(8); const s = nueva(noche(), v);
      const av = G(s.st, Z.avion('#9FC3E8', '#5F86B8', 1, true)), rad = G(s.st, Z.radar()), lR = chip(s.st, 'Un radar que cabía en el avión', 40, NAVY2, YE), sello = G(s.st, Z.sello(['SECRETO', 'MILITAR'], RED, 420));
      return t => {
        const t0 = v[0][0]; ap(av, pop(t, t_.avion - .6, .45), 200, -250 + 10 * Math.sin(t * 2), .9, -3); av.querySelector('.helice').setAttribute('transform', `scale(1 ${Math.cos(t * 50).toFixed(2)})`);
        const kr = pop(t, t_.radarW - .3, .45); ap(rad, kr, -250, 40, .95); rad.querySelector('.barrido').setAttribute('transform', `rotate(${(t * 220 % 360).toFixed(1)})`);
        rad.querySelectorAll('.punto').forEach((p, i) => p.setAttribute('opacity', (Math.sin(t * 4 + i * 2) > 0 ? 1 : .2).toFixed(2)));
        ap(lR, pop(t, t_.pequeno - .2, .4), 0, 330, 1);
        ap(sello, t < t_.militar - .2 ? 0 : lerp(1.8, 1, eOut(prog(t, t_.militar - .2, .2))), 230, 60, .9);
        return { shake: t > t_.militar - .2 && t < t_.militar - .05 ? 6 : 0 };
      };
    };

    // 6) La mentira: los periódicos dijeron que veían de noche por comer zanahorias
    B.mentira = v => {
      setSeed(9); const s = nueva(GD.fondo.morado(W, H), v);
      const cuenta = chip(s.st, 'Según se cuenta…', 42, '#fff', NAVY), per = G(s.st, Z.periodico('¡VEN DE NOCHE POR', 'COMER ZANAHORIAS!')), zan = G(s.st, Z.zanahoria(true));
      const brillo = [0, 1, 2, 3].map(() => G(s.st, `<path d="M0,-30 L8,-8 L30,0 L8,8 L0,30 L-8,8 L-30,0 L-8,-8Z" fill="${YE}" stroke="${OL}" stroke-width="4"/>`));
      const tP = LARGA ? t_.periodicos : t_.dijeron;
      return t => {
        const t0 = v[0][0]; ap(cuenta, pop(t, t0 + .2, .4), F(0, 60), F(-380, -280), 1);
        ap(per, pop(t, tP - .3, .45), F(-120, 0), F(-40, -20), F(1.1, 1), -3 + 2 * Math.sin(t * 1.5));
        const kz = pop(t, t_.zanahoriasM - .3, .45); ap(zan, kz, F(360, 250), F(90, 220), F(.9, .6), 8 * Math.sin(t * 3));
        brillo.forEach((b, i) => ap(b, kz > .5 ? .6 + .4 * Math.sin(t * 8 + i * 1.6) : 0, F(360, 250) + [-130, 120, -110, 140][i], F(90, 220) + [-180, -140, 120, 80][i], .8, t * 60));
      };
    };

    // 7) (larga) Faltaba comida y sobraba zanahoria: recetas, carteles y el Doctor Zanahoria
    B.racion = v => {
      setSeed(10); const s = nueva(GD.fondo.calma(W, H), v);
      const pila = G(s.st, Array.from({ length: 16 }, (_, i) => `<g transform="translate(${-260 + (i % 8) * 74} ${(i < 8 ? 60 : 0) - Math.abs(3.5 - (i % 8)) * 6}) scale(1.1)">${Z.zanahoriaMini(-20 + (i * 37) % 40)}</g>`).join(''));
      const cF = chip(s.st, 'Faltaba comida', 40, '#fff', RED), cS = chip(s.st, 'Sobraba zanahoria', 40, NAVY2, YE);
      const car = G(s.st, Z.cartel()), rec = G(s.st, Z.recetario()), doc = G(s.st, Z.doctorZanahoria()), cD = chip(s.st, '«Doctor Zanahoria»', 40, '#fff', NAVY);
      return t => {
        const t0 = v[0][0], dos = t > t_.recetas - .6, k1 = 1 - prog(t, t_.recetas - .6, .3);
        ap(cF, pop(t, t_.faltaba - .2, .4) * k1, -220, -300, 1); ap(cS, pop(t, t_.sobraba - .2, .4) * k1, 220, -300, 1);
        ap(pila, pop(t, t_.sobraba - .3, .45) * k1, 0, 40, 1.2);
        ap(rec, dos ? pop(t, t_.recetas - .3, .45) : 0, -380, -40, .85, -4); ap(car, dos ? pop(t, t_.carteles - .3, .45) : 0, -60, -40, .85, 3);
        ap(doc, dos ? pop(t, t_.doctor - .6, .45) : 0, 300, 0, .95, 6 * Math.sin(t * 3)); ap(cD, dos ? pop(t, t_.doctor - .3, .4) : 0, 300, 330, 1);
      };
    };

    // 8) La verdad: la zanahoria (betacaroteno) da vitamina A, que sí se necesita para ver con poca luz
    B.verdad = v => {
      setSeed(11); const s = nueva(GD.fondo.calma(W, H), v);
      const osc = G(s.b, `<rect width="${W}" height="${H}" fill="#050B22"/>`), q = G(s.st, rotulo('¿Y es cierto?', 72, YE)); s.b.insertBefore(osc, s.st);
      const zan = G(s.st, Z.zanahoria(false)), fl = G(s.st, D.flecha(140)), cB = LARGA ? chip(s.st, 'Betacaroteno', 40, NAVY2, '#FFD6A8') : null, fl2 = LARGA ? G(s.st, D.flecha(120)) : null;
      const cA = chip(s.st, 'Vitamina A', 46, '#fff', Z.NAR), ojo = G(s.st, Z.ojo()), bas = G(s.st, Z.bastones()), cL = chip(s.st, 'Para ver con poca luz', 40, '#fff', '#7B5FC4');
      const sup = LARGA ? null : G(s.st, rotulo('¿SUPERVISTA?', 70, '#7FF3FF')), x = LARGA ? null : G(s.st, tache(60));
      const ceg = LARGA ? G(s.st, D.etiqueta(['Si te falta:', 'ceguera nocturna'], 40, '#fff', RED)) : null;
      return t => {
        const t0 = v[0][0], tQ = LARGA ? t_.cuento : t_.cierto;
        const tZ = LARGA ? t_.betacaroteno - .8 : t_.vitamina - 1.4;
        ap(q, pop(t, tQ - .4, .4) * (1 - prog(t, tZ + .1, .3)), 0, F(-60, -100), 1);
        const kz = pop(t, tZ, .45); ap(zan, kz, F(-390, -300), F(-230, -190), F(.55, .55));
        if (LARGA) { ap(cB, pop(t, t_.betacaroteno - .2, .4), -90, -230, 1); ap(fl, pop(t, t_.betacaroteno - .4, .35), -250, -230, .6); ap(fl2, pop(t, t_.vitamina - .4, .35), 90, -230, .6); ap(cA, pop(t, t_.vitamina - .2, .4), 280, -230, 1); }
        else { ap(fl, pop(t, t_.vitamina - .6, .35), -120, -190, .7); ap(cA, pop(t, t_.vitamina - .2, .4), 150, -190, 1); }
        const kj = pop(t, (LARGA ? t_.vitamina2 : t_.vitamina) + .2, .45), oscuro = eIO(prog(t, t_.luz - .5, .5)) * (1 - eIO(prog(t, t_.luz + 1.4, .5)));
        ap(ojo, kj, 0, F(20, 60), F(.75, .85)); ojo.querySelector('.pupila').setAttribute('r', (34 + 20 * oscuro).toFixed(1));
        op(osc, oscuro * .7); ap(bas, oscuro > .05 ? 1 : 0, 0, F(190, 230), .9); bas.querySelectorAll('.baston').forEach((b, i) => b.setAttribute('opacity', (.4 + .6 * Math.max(0, Math.sin(t * 6 + i))).toFixed(2)));
        ap(cL, pop(t, t_.luz - .3, .4) * (1 - prog(t, t_.luz + 1.4, .3)), 0, F(310, 320), 1);
        if (!LARGA) { ap(sup, pop(t, t_.supervista - .3, .4), -40, 320, 1); ap(x, t < t_.supervista + .2 ? 0 : lerp(1.8, 1, eOut(prog(t, t_.supervista + .2, .2))), 320, 300, 1); }
        else ap(ceg, pop(t, t_.ceguera - .2, .4), 0, 320, 1);
        return { shake: !LARGA && t > t_.supervista + .2 && t < t_.supervista + .32 ? 6 : 0 };
      };
    };

    // 9) (larga) Comer más no da supervista… y demasiadas ponen la piel anaranjada (no es peligroso)
    B.pero = v => {
      setSeed(12); const s = nueva(GD.fondo.calma(W, H), v);
      const sup = G(s.st, rotulo('¿SUPERVISTA?', 76, '#7FF3FF')), x = G(s.st, tache(64));
      const mN = G(s.st, TD.mano()), mA = G(s.st, TD.mano('#F5A04A', '#D9701A')), pila = G(s.st, Array.from({ length: 6 }, (_, i) => `<g transform="translate(${-140 + i * 56} 0)">${Z.zanahoriaMini(-10 + i * 6)}</g>`).join(''));
      const cP = chip(s.st, 'No es peligroso', 40, '#fff', OK), cM = chip(s.st, '…pero no mejora tu vista', 40, NAVY2, YE);
      return t => {
        const t0 = v[0][0], k1 = 1 - prog(t, t_.demasiadas - .6, .3);
        ap(sup, pop(t, t_.supervista - .4, .4) * k1, -40, -120, 1); ap(x, t < t_.supervista + .2 ? 0 : lerp(1.8, 1, eOut(prog(t, t_.supervista + .2, .2))) * k1, 360, -150, 1);
        const dos = t > t_.demasiadas - .6;
        ap(pila, dos ? pop(t, t_.demasiadas - .4, .4) : 0, 0, -320, 1);
        ap(mN, dos ? pop(t, t_.piel - .4, .45) : 0, -230, 220, .95); ap(mA, dos ? pop(t, t_.anaranjada - .4, .45) : 0, 230, 220, .95);
        ap(cP, pop(t, t_.peligroso - .3, .4), -230, 310, 1); ap(cM, pop(t, t_.mejora - .3, .4), 230, 310, 1);
      };
    };

    // 10) Eso no se arregla con zanahorias: la cartilla para revisar la vista
    B.arregla = v => {
      setSeed(13); const s = nueva(GD.fondo.calma(W, H), v);
      const zan = G(s.st, Z.zanahoria(false)), x = G(s.st, tache(56)), car = G(s.st, Z.cartilla()), cR = chip(s.st, 'Revísate la vista', 46, '#fff', NAVY);
      return t => {
        const t0 = v[0][0];
        ap(zan, pop(t, t0 + .1, .45), F(-250, -200), F(-60, -60), F(.75, .75), 5 * Math.sin(t * 3)); ap(x, t < t0 + .5 ? 0 : lerp(1.8, 1, eOut(prog(t, t0 + .5, .2))), F(-250, -200), F(-60, -60), 1);
        ap(car, pop(t, t0 + .7, .45), F(230, 200), F(-40, -40), F(.9, .85), 2); ap(cR, pop(t, t0 + 1.1, .4), 0, F(320, 300), 1);
      };
    };

    // 11) (larga) Cuándo revisarte la vista
    B.senales = v => {
      setSeed(14); const s = nueva(GD.fondo.calma(W, H), v);
      const L = [[D.icono('vista'), ['Ves borroso'], 'borroso'], [Z.icono('celular'), ['Alejas el celular', 'para leer'], 'celular'], [Z.icono('dolor'), ['Te duelen los ojos', 'o la cabeza al leer'], 'duelen'], [Z.icono('noche'), ['Ves mal', 'de noche'], 'nocheS']];
      const it = L.map(([ic, l]) => { const g = G(s.st, ''); G(g, ic); G(g, `<g transform="translate(0 135)">${D.etiqueta(l, 30)}</g>`); return g; });
      const tit = chip(s.st, 'Revísate la vista si…', 44, '#fff', NAVY);
      return t => {
        const t0 = v[0][0]; ap(tit, pop(t, t0 + .1, .4), 0, -400, 1);
        it.forEach((g, i) => ap(g, pop(t, t_[L[i][2]] - .25, .4), [-260, 260, -260, 260][i], [-210, -210, 130, 130][i] + 4 * Math.sin(t * 2 + i), 1));
      };
    };

    // 12) Campaña visual en Farmacias 24 Horas: revisa la fecha y la sucursal
    B.campana = v => {
      setSeed(15); const s = nueva(`<rect width="${W}" height="${H}" fill="#8FD0FF"/>`, v);
      const sol = G(s.st, N.sol(50)), su = N.sucursal(760, LOGO); G(s.st, `<rect x="-2000" y="300" width="4000" height="1400" fill="#8F98AE"/><rect x="-2000" y="300" width="4000" height="22" fill="#C9CED9"/>`);
      const tienda = G(s.st, su.fondo), neon = tienda.querySelector('.neon'), car = G(s.st, Z.cartilla());
      const cC = chip(s.st, 'Campaña visual', 56, NAVY2, YE), cH = chip(s.st, 'De 10:00 a.m. a 3:30 p.m.', 38, '#fff', NAVY);
      const cal = G(s.st, GD.calendario()), num = cal.querySelector('.num'), cRev = chip(s.st, 'Revisa fecha y sucursal', 40, '#fff', RED);
      return t => {
        const t0 = v[0][0]; ap(sol, 1, F(430, 380), F(-330, -340), 1, t * 10);
        const kt = eOut(prog(t, t0 + .05, .45)); tr(tienda, F(80, 60), 300 + 200 * (1 - kt), .72);
        if (neon) neon.setAttribute('opacity', (.75 + .25 * Math.sin(t * 7)).toFixed(2));
        ap(car, pop(t, t_.campana - .6, .45), F(-400, -330), F(30, 20), F(.7, .6), -3);
        ap(cC, pop(t, t_.campana - .3, .45), 0, F(-380, -280), 1, -2);
        if (LARGA) ap(cH, pop(t, t_.a10 - .3, .4), 0, -290, 1); else op(cH, 0);
        ap(cal, pop(t, t_.revisa - .3, .45), F(400, 330), F(10, 20), F(.9, .8), 4 * Math.sin(t * 3)); num.textContent = '?'; num.setAttribute('fill', RED);
        ap(cRev, pop(t, t_.revisa, .4), F(80, 60), F(-200, -190), 1);
      };
    };

    // 13) Cierre
    B.cierre = v => {
      setSeed(16); const s = nueva(GD.fondo.calma(W, H), v);
      const logo = G(s.st, `<rect x="-300" y="-140" width="600" height="280" rx="40" fill="#fff" stroke="${NAVY2}" stroke-width="6"/><image href="${LOGO}" x="-250" y="-110" width="500" height="219"/>`);
      const contigo = G(s.st, rotulo('¡Estamos contigo!', 92, YE, 16)), cC = chip(s.st, 'Campaña visual · revisa el calendario', F(36, 34), '#fff', NAVY);
      return t => {
        const t0 = v[0][0]; ap(logo, pop(t, t0 + .05, .45), 0, -170 + 6 * Math.sin(t * 1.8), .95);
        ap(contigo, pop(t, t_.estamos - .1, .4), 0, 40, .9, -3 + 2 * Math.sin(t * 2)); ap(cC, pop(t, t0 + .35, .4), 0, 180, 1);
      };
    };

    // 14) El calendario de la campaña visual: 30 s, en 4 páginas (datos tal cual los mandó el cliente)
    const corta = (s, n) => { const w = s.split(' '), L = ['']; for (const p of w) { if ((L[L.length - 1] + ' ' + p).trim().length > n && L[L.length - 1]) L.push(p); else L[L.length - 1] = (L[L.length - 1] + ' ' + p).trim(); } return L; };
    const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
    B.calendario = v => {
      setSeed(17); const s = nueva(GD.fondo.calma(W, H), v), filas = CAL.filas, base = Math.floor(filas.length / PAG), extra = filas.length % PAG;
      const ini = Array.from({ length: PAG + 1 }, (_, p) => p * base + Math.min(p, extra));
      const T = (str, x, y, size, fill, w = 900, anchor = 'start') => Z.tx(esc(str), x, y, size, fill, w, anchor);
      // encabezado
      const X0 = F(690, 40), X1 = F(1890, 1040), WT = X1 - X0;
      const enc = G(s.b, V
        ? `<rect x="${X0}" y="40" width="${WT}" height="250" rx="34" fill="#fff" stroke="${NAVY2}" stroke-width="6"/><image href="${LOGO}" x="${X0 + 26}" y="70" width="300" height="131"/>
           ${T('Campaña visual', X0 + 360, 112, 62, NAVY2)}${T('Calendario 2026-2027', X0 + 362, 172, 36, '#5C6B80', 800)}
           <rect x="${X0 + 26}" y="214" width="${WT - 52}" height="56" rx="28" fill="${NAVY}"/>${T(CAL.horario, X0 + WT / 2, 243, 34, '#fff', 900, 'middle')}`
        : `<rect x="${X0}" y="26" width="${WT}" height="150" rx="30" fill="#fff" stroke="${NAVY2}" stroke-width="6"/><image href="${LOGO}" x="${X0 + 22}" y="44" width="260" height="114"/>
           ${T('Campaña visual', X0 + 300, 76, 46, NAVY2)}${T('Calendario 2026-2027', X0 + 760, 78, 30, '#5C6B80', 800)}<rect x="${X0 + 300}" y="108" width="420" height="50" rx="25" fill="${NAVY}"/>${T(CAL.horario, X0 + 510, 134, 30, '#fff', 900, 'middle')}`);
      const pagN = G(s.b, ''), barra = G(s.b, `<rect x="0" y="0" width="${WT}" height="10" rx="5" fill="#fff" opacity=".35"/><rect class="b" x="0" y="0" width="${WT}" height="10" rx="5" fill="${YE}"/>`);
      const pags = Array.from({ length: PAG }, (_, p) => {
        const g = G(s.b, ''), sub = filas.slice(ini[p], ini[p + 1]); let h = '';
        sub.forEach(([suc, fecha, dir], i) => {
          const c = (ini[p] + i) % 2 ? RED : NAVY;
          if (V) {
            const y = 316 + i * 196, dl = corta(dir, 52), ds = dl.length > 1 ? 26 : 28;
            h += `<rect x="${X0}" y="${y}" width="${WT}" height="182" rx="26" fill="#fff" stroke="${NAVY2}" stroke-width="4"/><rect x="${X0}" y="${y}" width="18" height="182" rx="9" fill="${c}"/>
              ${T(suc, X0 + 44, y + 46, 46, NAVY2)}${T(fecha, X0 + 44, y + 98, 38, c, 900)}${dl.map((l, j) => T(l, X0 + 44, y + 140 + j * 30 - (dl.length - 1) * 10, ds, '#5C6B80', 700)).join('')}`;
          } else {
            const y = 196 + i * 108, sl = corta(suc, 11), dl = corta(dir, 38);
            h += `<rect x="${X0}" y="${y}" width="${WT}" height="98" rx="20" fill="#fff" stroke="${NAVY2}" stroke-width="3"/><rect x="${X0}" y="${y}" width="14" height="98" rx="7" fill="${c}"/>
              ${sl.map((l, j) => T(l, X0 + 34, y + 49 + (j - (sl.length - 1) / 2) * 32, 28, NAVY2)).join('')}${T(fecha, X0 + 240, y + 49, 25, c, 900)}
              ${dl.map((l, j) => T(l, X0 + 715, y + 49 + (j - (dl.length - 1) / 2) * 28, 22, '#5C6B80', 700)).join('')}`;
          }
        });
        g.innerHTML = h; return g;
      });
      return t => {
        const u = t - CAL0, k0 = eOut(prog(t, CAL0, .5));
        op(enc, k0); tr(enc, 0, -40 * (1 - k0));
        const p = Math.min(PAG - 1, Math.max(0, Math.floor(u / TPAG)));
        pags.forEach((g, i) => { const a = CAL0 + i * TPAG, ki = eOut(prog(t, a, .45)), ko = i < PAG - 1 ? eIn(prog(t, a + TPAG - .35, .35)) : 0;
          op(g, i === p || (i === p - 1 && ko < 1) ? (1 - ko) * ki : 0); tr(g, (1 - ki) * F(300, 200) - ko * F(300, 200), 0); });
        pagN.innerHTML = Z.tx(`${p + 1} / ${PAG}`, X1 - 30, V ? 112 : 134, V ? 40 : 34, NAVY, 900, 'end'); op(pagN, k0);
        tr(barra, X0, V ? 1890 : 1050); barra.querySelector('.b').setAttribute('width', (WT * cl((u - p * TPAG) / TPAG)).toFixed(1)); op(barra, k0);
      };
    };

    // ---------- Ania ----------
    let A, SA;
    function visible(t) {       // en vertical se esconde en la sala (que ocupa toda la pantalla) y en el calendario
      if (!V) return 1;
      const fuera = (a, b) => eIO(prog(t, a - .2, .35)) * (1 - eIO(prog(t, b - .1, .35)));
      return 1 - Math.max(...t_.salas.map(([a, b]) => fuera(a, b)), eIO(prog(t, CAL0 - .1, .4)));
    }
    function aniaRedes(t) {
      const hab = habla('ania', t), p = { t, ojos: eyesAt(t), boca: hab ? bocaAt(t) : 'cerrada' };
      p.izq = brazo(t, [[0, 'pensar'], [t_.a80 - .2, 'explica'], [t_.guerraI, 'abajo'], [t_.secreto - .2, 'pensar'], [t_.mentiraI, 'explica'], [t_.zanahoriasM - .2, 'celebra'], [t_.verdadI, 'pensar'],
        [t_.vitamina - .2, 'explica'], [t_.supervista - .2, 'abajo'], [t_.arreglaI, 'cadera'], [t_.campanaI, 'explica'], [t_.campana - .2, 'bolsa'], [t_.cierreI - .1, 'saludo']]);
      p.der = brazo(t, [[0, PRES], [t_.mentiraW - .1, SEN], [t_.a80 - .2, PRES], [t_.guerraI, PRES], [t_.derribaban - .2, SEN], [t_.radarW - .2, UNO], [t_.mentiraI, PRES], [t_.dijeron - .2, SEN],
        [t_.verdadI, 'abajo'], [t_.vitamina - .2, PRES], [t_.supervista - .2, NO], [t_.arreglaI, NO], [t_.campanaI, PRES], [t_.revisa - .2, SEN], [t_.cierreI - .1, 'cadera']]);
      const no = (t > t_.supervista - .1 && t < t_.supervista + .7) || (t > t_.arreglaI && t < t_.campanaI - .2);
      p.wigD = no ? 12 * Math.sin(t * 22) : 0; p.wigI = t > t_.cierreI ? 13 * Math.sin(t * 15) : 0;
      p.tilt = (t > t_.verdadI && t < t_.vitamina - .2) || t < t_.mentiraW ? -7 : 0;
      p.enfasis = Math.min(1, [t_.mentiraW, t_.guerraG, t_.a80, t_.abuelita, t_.derribaban, t_.secreto, t_.radarW, t_.zanahoriasM, t_.vitamina, t_.supervista, t_.campana, t_.revisa, t_.estamos].reduce((a, w) => a + pulso(t, w - .05, .4), 0));
      if ((t > t_.zanahoriasM && t < t_.zanahoriasM + .5) || (t > t_.estamos - .05 && t < t_.estamos + .35)) p.ojos = 'cerrados';
      if (t > t_.abuelita + .4 && t < t_.abuelita + .8) p.ojos = 'guino';
      const k = visible(t); A.pose(p).place(AX, AY + 1100 * (1 - k), ASC);
    }
    function aniaSala(t) {
      const hab = habla('ania', t), cal = t > CAL0 - .2, p = { t, ojos: eyesAt(t), boca: hab ? bocaAt(t) : 'cerrada' };
      p.izq = brazo(t, [[0, 'pensar'], [t_.a80 - .2, 'explica'], [t_.lupitaI, 'cadera'], [t_.guerraI, 'abajo'], [t_.cunninghamI, 'explica'], [t_.como - .2, 'celebra'], [t_.radarI, 'pensar'], [t_.radarW - .2, 'abajo'],
        [t_.mentiraI, 'explica'], [t_.zanahoriasM - .2, 'celebra'], [t_.racionI, 'abajo'], [t_.recetas - .2, 'explica'], [t_.verdadI, 'pensar'], [t_.betacaroteno - .2, 'explica'], [t_.peroI, 'abajo'],
        [t_.piel - .2, 'explica'], [t_.rodrigoI, 'cadera'], [t_.senalesI, 'abajo'], [t_.campanaI, 'explica'], [t_.campana - .2, 'bolsa'], [t_.cierreI - .1, 'saludo'], [CAL0, 'cadera']]);
      p.der = brazo(t, [[0, PRES], [t_.mentiraW - .1, SEN], [t_.a80 - .2, PRES], [t_.lupitaI, SEN], [t_.guerraI, PRES], [t_.a1940 - .2, UNO], [t_.alemanes - .2, SEN], [t_.cunninghamI, PRES], [t_.ojos - .2, SEN],
        [t_.radarI, PRES], [t_.pequeno - .2, SEN], [t_.militar - .2, NO], [t_.mentiraI, PRES], [t_.periodicos - .2, SEN], [t_.racionI, PRES], [t_.doctor - .2, SEN], [t_.verdadI, 'abajo'], [t_.vitamina - .2, PRES],
        [t_.ceguera - .2, SEN], [t_.peroI, NO], [t_.demasiadas - .2, PRES], [t_.rodrigoI, SEN], [t_.arreglaI, NO], [t_.senalesI, PRES], [t_.borroso - .2, UNO], [t_.celular - .2, DOS], [t_.duelen - .2, TRES],
        [t_.nocheS - .2, CUATRO], [t_.campanaI, PRES], [t_.revisa - .2, SEN], [t_.cierreI - .1, 'cadera'], [CAL0, SEN]]);
      const no = (t > t_.militar - .1 && t < t_.militar + .5) || (t > t_.peroI && t < t_.supervista + .7) || (t > t_.arreglaI && t < t_.senalesI - .2);
      p.wigD = no ? 12 * Math.sin(t * 22) : 0; p.wigI = t > t_.cierreI && !cal ? 13 * Math.sin(t * 15) : 0;
      p.tilt = (t > t_.verdadI && t < t_.betacaroteno - .2) || t < t_.mentiraW ? -7 : cal ? 4 * Math.sin(t * .8) : 0;
      p.enfasis = Math.min(1, [t_.mentiraW, t_.a80, t_.a1940, t_.londres, t_.derribarlos, t_.ojos, t_.radarW, t_.militar, t_.zanahoriasM, t_.doctor, t_.vitamina, t_.ceguera, t_.supervista, t_.anaranjada,
        t_.borroso, t_.campana, t_.revisa, t_.estamos].reduce((a, w) => a + pulso(t, w - .05, .4), 0));
      if ((t > t_.zanahoriasM && t < t_.zanahoriasM + .5) || (t > t_.estamos - .05 && t < t_.estamos + .35)) p.ojos = 'cerrados';
      if ((t > t_.como - .05 && t < t_.como + .6) || (t > t_.abuelita + .4 && t < t_.abuelita + .8)) p.ojos = 'guino';
      if (t > t_.como - .1 && t < t_.como + .6) p.orejas = 10;
      A.pose(p).place(AX, AY, ASC);
    }

    // ---------- armado ----------
    const MARCO = .32; let PASOS = [];
    function build() {
      tiempos();
      Object.assign($('subs').style, V ? { top: '1078px', width: '1000px', left: '40px', fontSize: '60px' } : { top: '866px', width: '1180px', left: '700px', fontSize: '56px' });
      const defs = document.createElementNS(NS, 'svg'); defs.setAttribute('width', 0); defs.setAttribute('height', 0); defs.style.position = 'absolute';
      defs.innerHTML = GD.defs(W, H, CX, CY); $('stage').insertBefore(defs, $('stage').firstChild);
      const E = LARGA ? [
        ['gancho', [[0, t_.lupitaI - .25]]], ['sala', t_.salas], ['guerra', [[t_.guerraI - .25, t_.cunninghamI - .2]]], ['cunningham', [[t_.cunninghamI - .2, t_.radarI - .2]]],
        ['radar', [[t_.radarI - .2, t_.mentiraI - .2]]], ['mentira', [[t_.mentiraI - .2, t_.racionI - .2]]], ['racion', [[t_.racionI - .2, t_.verdadI - .2]]], ['verdad', [[t_.verdadI - .2, t_.peroI - .2]]],
        ['pero', [[t_.peroI - .2, t_.rodrigoI - .25]]], ['arregla', [[t_.arreglaI - .2, t_.senalesI - .2]]], ['senales', [[t_.senalesI - .2, t_.campanaI - .2]]], ['campana', [[t_.campanaI - .2, t_.cierreI - .15]]],
        ['cierre', [[t_.cierreI - .15, CAL0]]], ['calendario', [[CAL0, DUR + 5]]]
      ] : [
        ['gancho', t_.ganchos], ['sala', t_.salas], ['guerra', [[t_.guerraI - .25, t_.mentiraI - .2]]], ['mentira', [[t_.mentiraI - .2, t_.verdadI - .2]]],
        ['verdad', [[t_.verdadI - .2, t_.rodrigoI - .25]]], ['arregla', [[t_.arreglaI - .2, t_.campanaI - .2]]], ['campana', [[t_.campanaI - .2, t_.cierreI - .15]]],
        ['cierre', [[t_.cierreI - .15, CAL0]]], ['calendario', [[CAL0, DUR + 5]]]
      ];
      PASOS = E.map(([n, v]) => { const f = B[n](v); return { n, v, f, s: ESC[ESC.length - 1] }; });
      SA = scene(); SA.fd.style.zIndex = 9999; A = Ania(G(SA.f, ''), { sprites: SPR, lentes: true });   // con lentes: video de la campaña visual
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
      if (V) $('subs').style.top = enSala(t) ? '300px' : '1078px';            // en la sala, los subtítulos van arriba para no tapar las caras
      return { shake, logo: (1 - prog(t, t_.cierreI - .15, .3)), legal: 0, subs: t < CAL0 - .1 };
    }
    return { build, frame };
  };
})();
