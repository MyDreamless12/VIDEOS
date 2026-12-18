// Video «¿Un susto te puede dar diabetes?»: escenas y actuación para las dos versiones.
//   redes: corta, vertical 9:16.   sala: larga, horizontal 16:9 (pantallas de las salas de espera).
// Uso en animacion/index.html: arrancar(M => Diabetes(M, 'redes' | 'sala')). Dibujos en dibujos.js (DiDib), en
// truenos/comun/dibujos.js (TrDib: sala, sillón, globos), genericos/comun/dibujos.js (GenDib) y nocturno/comun/noche.js (Noche).
// El gancho es un sketch de doña Lupita y el señor Rodrigo (sin Ania); Ania entra cuando empieza a explicar.
(() => {
  window.Diabetes = (M, VER) => {
    const { $, V, W, H, F, NS, cl, lerp, prog, eOut, eIn, eIO, eBack, pop, T: Tw, inicio, setSeed, rnd, G, tr, op, txt, pill, scene, show, eyesAt, bocaAt, mouthAt } = M;
    const D = DiDib, TD = TrDib, GD = GenDib, N = Noche, { OL, NAVY, NAVY2, RED, YE, OK } = D;
    const LARGA = VER === 'sala', DUR = window.CONFIG.duracion, TURNOS = window.TURNOS || [];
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
    const palomita = r => `<circle r="${r}" fill="${OK}" stroke="#fff" stroke-width="${r * .14}"/><path d="M${-r * .42},${r * .02} L${-r * .1},${r * .34} L${r * .46},${-r * .3}" fill="none" stroke="#fff" stroke-width="${r * .22}" stroke-linecap="round" stroke-linejoin="round"/>`;
    const tache = r => `<circle r="${r}" fill="${RED}" stroke="#fff" stroke-width="${r * .14}"/><path d="M${-r * .38},${-r * .38} L${r * .38},${r * .38} M${r * .38},${-r * .38} L${-r * .38},${r * .38}" stroke="#fff" stroke-width="${r * .22}" stroke-linecap="round"/>`;
    const habla = (quien, t) => TURNOS.some(([q, a, b]) => q === quien && t >= a && t <= b);
    // el nivel del medidor de azúcar (0..1)
    const nivel = (e, k) => e.querySelector('.nivel').setAttribute('transform', `translate(0 180) scale(1 ${cl(k).toFixed(3)})`);

    // ---------- tiempos ----------
    const t_ = {};
    function tiempos() {
      const S = (esc, w, n) => Tw(esc, w, n);
      Object.assign(t_, { lupitaI: inicio('lupita'), rodrigoW: S('lupita', 'rodrigo'), compadre: S('lupita', 'compadre'), diabetesL: S('lupita', 'diabetes'), sustoL: S('lupita', 'susto'), perro: S('lupita', 'perro'),
        rodrigoI: inicio('rodrigo'), sustoR: S('rodrigo', 'susto'), ganchoI: inicio('gancho'), diabetesG: S('gancho', 'diabetes'), noG: S('gancho', 'no'),
        sustoI: inicio('susto'), adrenalina: S('susto', 'adrenalina'), correr: S('susto', 'correr'), descubreI: inicio('descubre'), medico: S('descubre', 'medico'), descubren: S('descubre', 'descubren'),
        mexicoI: inicio('mexico'), tres: S('mexico', 'tres'), sabe: S('mexico', 'sabe'), farmaciaI: inicio('farmacia'), esperes: S(LARGA ? 'cierre' : 'chequeo', 'esperes'), farmacias: S('farmacia', 'farmacias'),
        chequeoI: inicio('chequeo'), chequeoW: S('chequeo', 'chequeo'), bien: S('chequeo', 'bien'), presionI: inicio('presion'), presion: S('presion', 'presion'), p20: S('presion', '20'), nocturno: S('presion', 'nocturno'), p30: S('presion', '30'),
        laboratorio: S('farmacia', 'laboratorio'), medicoF: S('farmacia', 'medico'), cierreI: inicio('cierre'), estamos: S('cierre', 'estamos'), contigo: S('cierre', 'contigo') });
      if (!LARGA) Object.assign(t_, { destapar: S('gancho', 'destapar'), tenias: S('gancho', 'tenias'), anosI: inicio('anos'), durante: S('anos', 'durante'), anos: S('anos', 'anos'), avisar: S('anos', 'avisar'),
        azucar: S('susto', 'azucar'), ratito: S('susto', 'ratito'), traian: S('descubre', 'traian'), diabetesM: S('mexico', 'diabetes') });
      else Object.assign(t_, { ay: S('rodrigo', 'ay'), nadie: S('rodrigo', 'nadie'), cree: S('gancho', 'cree'), causa: S('gancho', 'causa'),
        llaveI: inicio('llave'), comes: S('llave', 'comes'), sangreL: S('llave', 'sangre'), insulina: S('llave', 'insulina'), pancreas: S('llave', 'pancreas'), llaveW: S('llave', 'llave'),
        abre: S('llave', 'abre'), celulas: S('llave', 'celulas'), entre: S('llave', 'entre'), energia: S('llave', 'energia'),
        tipo2I: inicio('tipo2'), llaveT: S('tipo2', 'llave'), queda: S('tipo2', 'queda'), eso: S('tipo2', 'eso'), dia: S('tipo2', 'dia'), formando: S('tipo2', 'formando'), anos: S('tipo2', 'anos'), molestias: S('tipo2', 'molestias'),
        asustas: S('susto', 'asustas'), cortisol: S('susto', 'cortisol'), saca: S('susto', 'saca'), normal: S('susto', 'normal'), baja: S('susto', 'baja'),
        note: S('descubre', 'note'), sustoD: S('descubre', 'susto'), coraje: S('descubre', 'coraje'), anosD: S('descubre', 'anos'), causo: S('descubre', 'causo'),
        estresI: inicio('estres'), tiempo: S('estres', 'tiempo'), factores: S('estres', 'factores'), riesgo: S('estres', 'riesgo'),
        cinco: S('mexico', 'cinco'), senalesI: inicio('senales'), sed: S('senales', 'sed'), orinas: S('senales', 'orinas'), hambre: S('senales', 'hambre'), peso: S('senales', 'peso'), borroso: S('senales', 'borroso'), heridas: S('senales', 'heridas'),
        revisateI: inicio('revisate'), revisate: S('revisate', 'revisate'), a20: S('revisate', '20'), a3: S('revisate', '3'), mas: S('revisate', 'mas'), familiares: S('revisate', 'familiares'), sobrepeso: S('revisate', 'sobrepeso'), ejercicio: S('revisate', 'ejercicio'),
        semaforoI: inicio('semaforo'), glucosa: S('semaforo', 'glucosa'), ayunas: S('semaforo', 'ayunas'), menos: S('semaforo', 'menos'), r100: S('semaforo', '100', 2), a126: S('semaforo', '126'), confirma: S('semaforo', 'confirma'),
        buenaI: inicio('buena'), detectas: S('buena', 'detectas'), alimentacion: S('buena', 'alimentacion'), actividad: S('buena', 'actividad'), evitar: S('buena', 'evitar'),
        lupita2I: inicio('lupita2'), ultimo: S('lupita2', 'ultimo'), rodrigo2I: inicio('rodrigo2'), ayunas2: S('rodrigo2', 'ayunas'), pan: S('rodrigo2', 'pan'), panI: inicio('pan') });
      // los ladridos del perro (el gancho empieza con uno)
      t_.ladridos = [-.08, .45, t_.perro - .05, t_.perro + .35];
    }

    // ---------- escenas ----------
    const ESC = [];
    function nueva(fondoSvg, ventanas) { const s = scene(); G(s.b, fondoSvg); s.st = G(s.b, '', { transform: `translate(${CX} ${CY}) scale(${SC})` }); s.ventanas = ventanas; ESC.push(s); return s; }
    const B = {};

    // 1) La sala: doña Lupita le cuenta el chisme del compadre al señor Rodrigo (y en la larga, al final, le pregunta por su análisis)
    B.sala = v => {
      const piso = F(900, 1380), s = nueva(TD.fondoSala(W, H, piso), v);
      G(s.b, `<g transform="translate(${F(1520, 860)} ${F(330, 330)}) scale(${F(1, .8)})">${TD.ventana()}</g><g transform="translate(${F(1150, 160)} ${F(300, 760)}) scale(${F(1, .8)})">${TD.cuadro()}</g>`);
      const capa = G(s.b, ''), sillA = G(capa, TD.sillonAtras()), coj = G(capa, TD.sillonCojin()), rg = G(capa, ''), R = Rodrigo(rg), sillF = G(capa, TD.sillonBrazos()), lg = G(capa, ''), L = Persona(lg, 'lupita');
      // la historia del compadre, en una nube que sale de la cabeza de doña Lupita
      const nube = G(s.b, ''), bolitas = [G(s.b, `<circle r="16" fill="#fff" stroke="${OL}" stroke-width="7"/>`), G(s.b, `<circle r="26" fill="#fff" stroke="${OL}" stroke-width="7"/>`)];
      G(nube, D.nubeHistoria(F(640, 760), F(390, 420)));
      const perro = G(nube, D.perro()), comp = G(nube, D.compadre()), guau = G(nube, TD.estallido('¡GUAU!', 62, YE, RED));
      const sombrero = comp.querySelector('.sombrero'), cola = perro.querySelector('.cola');
      const signos = G(s.b, rotulo('¡¿?!', 110, RED)), concha = G(s.b, D.concha()), gota = G(s.b, `<path d="M0,-30 C20,0 24,14 0,30 C-24,14 -20,0 0,-30Z" fill="#9FD8F0" stroke="${OL}" stroke-width="4"/>`);
      const RB = []; { let b = 1.3, k = 0; while (b < 200) { RB.push(b); b += 2.5 + (k++ * .9) % 1.4; } }
      const parp = (t, base) => { if (base !== 'abiertos') return base; for (const b of RB) { const k = Math.round((t - b) * 30); if (k >= 0 && k <= 3) return k === 0 || k === 3 ? 'medio' : 'cerrados'; } return base; };
      return t => {
        const final = LARGA && t > t_.lupita2I - .5, conAnia = final;
        const sx = conAnia ? 1480 : F(1250, 720), sy = piso + F(-110, 50), ss = F(conAnia ? .5 : .58, .66), SK = ss * 1.9;   // sillón proporcionado al señor Rodrigo
        const lx = conAnia ? 1010 : F(430, 290), ly = piso + F(100, 80), ls = F(conAnia ? .56 : .64, .76);
        tr(sillA, sx, sy - 10, SK); tr(coj, sx, sy - 10, SK); tr(sillF, sx, sy - 10, SK);
        // el señor Rodrigo: brinca del susto con «¡¿Del susto?!»; al final, nervioso con su pan dulce
        const habR = habla('rodrigo', t), brinco = pulso(t, t_.rodrigoI - .1, .45), asust = !final && t > t_.rodrigoI - .1;
        const conPan = final && t > t_.pan - .3, regano = final && t > t_.panI;
        const pR = { ojos: asust ? (habR ? 'sorpresa' : 'abiertos') : final ? (regano ? 'feliz' : habR ? 'abiertos' : 'sorpresa') : parp(t, 'abiertos'),
          cejas: asust || (final && !regano) ? 'arriba' : 'normal', boca: final ? (regano ? 'ondulada' : 'o') : asust ? 'o' : 'cerrada', habla: habR ? mouthAt(t) : 0, pIzq: 'sentado', pDer: 'sentado',
          tilt: habR ? 6 * Math.sin(t * 3) : 0,
          izq: asust ? (habR && LARGA && t > t_.ay - .1 ? [100 + 10 * Math.sin(t * 8), 72, 'abierta', 182] : [150, 20, 'abierta', 172]) : final ? [42, -84, 'puno', -40] : 'abajo',
          der: asust ? [150, 20, 'abierta', 172] : conPan ? [82, 28, 'tarjeta', 0] : final ? [42, -84, 'puno', -40] : 'abajo' };
        R.pose(pR).placeC(sx, sy - 10 + 30 * SK - brinco * 60 * ss, ss);   // la cadera, sobre el cojín
        // doña Lupita: cuenta el chisme leyendo su celular; al final, brazos en jarra y mirada sospechosa
        const habL = habla('lupita', t);
        L.pose({ ojos: final ? (habL ? 'molesto' : 'medio') : parp(t, 'abiertos'), cejas: final ? 'serio' : habL ? 'arriba' : 'normal', boca: final && !habL ? 'molesta' : 'cerrada', habla: habL ? mouthAt(t) : 0,
          izq: final ? 'jarra' : 'telefono', der: final ? 'jarra' : habL ? [30 + 8 * Math.sin(t * 12), -110, 'abierta', 150] : 'abajo', tilt: habL ? 5 * Math.sin(t * 4) : -3 }).place(lx, ly, ls);
        // la nube con el perro y el compadre (desde el primer cuadro)
        const kn = final ? 0 : eBack(prog(t, -.15, .3)) * (1 - prog(t, t_.rodrigoI + (LARGA ? 1.6 : .8), .3));
        const cab = L.cabeza(), nx = F(conAnia ? 0 : 850, 560), ny = F(205, 330);
        ap(nube, kn, nx, ny + 6 * Math.sin(t * 2), 1);
        bolitas.forEach((b, i) => ap(b, kn, lerp(cab.x + 40, nx - F(120, 60), [.3, .62][i]), lerp(cab.y - 120, ny + F(190, 200), [.3, .62][i]), 1));
        const lad = t_.ladridos.map(b => pulso(t, b, .3)).reduce((a, b) => Math.max(a, b), 0);
        tr(perro, F(-150, -170), F(40, 50) - lad * 12, F(.95, 1.05)); cola.setAttribute('transform', `rotate(${(14 * Math.sin(t * 18)).toFixed(1)} 88 -6)`);
        tr(comp, F(150, 190), F(40, 40) - lad * 34, F(.72, .8), lad * 4);
        sombrero.setAttribute('transform', `translate(${(10 * lad).toFixed(1)} ${(-70 * lad).toFixed(1)}) rotate(${(-14 * lad).toFixed(1)})`);
        ap(guau, lad > .02 ? .6 + .4 * lad : 0, F(-120, -110), F(-125, -130), 1, -8);
        // «¡¿?!» sobre el señor Rodrigo cuando brinca
        const hc = R.cabeza(350, 200); ap(signos, asust ? pop(t, t_.rodrigoI - .1, .35) * (1 - prog(t, t_.rodrigoI + (LARGA ? 1.4 : .9), .2)) : 0, hc.x + 120 * ss / .5, hc.y - 60, ss / .5 * .8, 10 * Math.sin(t * 9));
        // el pan dulce del señor Rodrigo y su gota de sudor
        const m = R.mano(1, 0, 40); ap(concha, conPan ? pop(t, t_.pan - .3, .35) : 0, m.x, m.y - 40 * ss / .5, ss / .5 * .8, 4 * Math.sin(t * 5));
        ap(gota, final && t > t_.ultimo ? pop(t, t_.ultimo, .3) : 0, hc.x - 90 * ss / .5, hc.y + 10 + 20 * ((t * .7) % 1), ss / .5 * .8);
        return { shake: t > t_.rodrigoI - .1 && t < t_.rodrigoI + .05 ? 6 : lad > .9 ? 3 : 0 };
      };
    };

    // 2) ¿Un susto da diabetes? ¡No! (corta: la caja que se destapa; larga: «mucha gente lo cree»)
    B.gancho = v => {
      setSeed(6); const s = nueva(GD.fondo.morado(W, H), v);
      const cara = G(s.st, D.susto()), fl = G(s.st, D.flecha(170)), diab = G(s.st, rotulo('¿DIABETES?', F(70, 58), RED)), x = G(s.st, tache(70));
      const caja = LARGA ? null : G(s.st, D.caja()), tapa = caja && caja.querySelector('.tapa'), dentro = caja && caja.querySelector('.dentro');
      const ya = LARGA ? null : chip(s.st, '¡Ya la tenías!', 46, NAVY2, YE);
      const gente = LARGA ? G(s.st, `<g transform="scale(1.5)">${GD.pacientes()}</g>`) : null;
      const globos = LARGA ? [G(s.st, TD.globo(['¡Fue del', 'susto!'], 300, 130, [40, -1])), G(s.st, TD.globo(['¡Fue del', 'coraje!'], 300, 130, [-40, 1]))] : [];
      const noCausa = LARGA ? G(s.st, D.etiqueta(['Un susto, por sí solo,', 'NO causa diabetes'], 44, NAVY2)) : null;
      return t => {
        const t0 = v[0][0], fila = F(-250, -260);
        ap(cara, pop(t, t0 + .1, .4), F(-330, -300), fila, .95, 6 * Math.sin(t * 7));
        ap(fl, pop(t, t0 + .3, .35), F(-90, -70), fila, 1); ap(diab, pop(t, t_.diabetesG - .2, .4), F(230, 225), fila, 1, -3);
        ap(x, t < t_.noG - .1 ? 0 : lerp(1.8, 1, eOut(prog(t, t_.noG - .1, .2))), F(-90, -70), fila, 1);
        if (!LARGA) {
          // la caja: se destapa en «destapar» y aparece «DIABETES · ya estaba ahí»
          ap(caja, pop(t, t_.noG + .3, .45), 0, 110, 1.1);
          const kt = prog(t, t_.destapar, .5); tapa.setAttribute('transform', `translate(${(160 * kt).toFixed(1)} ${(-260 * Math.sin(Math.PI * kt * .8) + 200 * kt * kt).toFixed(1)}) rotate(${(70 * kt).toFixed(1)} 0 -50)`); op(tapa, 1 - prog(t, t_.destapar + .35, .15));
          const kd = eBack(prog(t, t_.destapar + .1, .4)); dentro.setAttribute('opacity', kd.toFixed(2)); dentro.setAttribute('transform', `translate(0 ${(60 * (1 - kd)).toFixed(1)})`);
          ap(ya, pop(t, t_.tenias - .2, .4), 0, 330, 1);
        } else {
          ap(gente, pop(t, t_.cree - .6, .45), 0, 70, 1);
          globos.forEach((g, i) => ap(g, pop(t, t_.cree - .4 + i * .25, .4) * (1 - prog(t, t_.causa - .5, .3)), (i ? 1 : -1) * 250, -60 + 6 * Math.sin(t * 3 + i), 1));
          ap(noCausa, pop(t, t_.causa - .3, .4), 0, 300, 1);
        }
        return { shake: t > t_.noG - .1 && t < t_.noG + .05 ? 6 : 0 };
      };
    };

    // 3) (larga) Qué es la diabetes: el azúcar, el páncreas, la insulina como llave y la célula
    B.llave = v => {
      setSeed(7); const s = nueva(GD.fondo.calma(W, H), v);
      const plato = G(s.st, D.plato()), vaso = G(s.st, D.vaso(1060, 200)), pan = G(s.st, D.pancreas()), cel = G(s.st, D.celula()), puerta = cel.querySelector('.puerta');
      const glob = Array.from({ length: 9 }, (_, i) => ({ e: G(s.st, `<g>${GD.globulo(26)}</g>`), x: -480 + i * 120, ph: rnd() * 6 }));
      const cubos = Array.from({ length: 12 }, (_, i) => ({ e: G(s.st, D.cubo(40)), i, ph: rnd() * 6 }));
      const ll = G(s.st, D.llave()), lIns = chip(s.st, 'Insulina', 36, NAVY2, YE), lPan = chip(s.st, 'Páncreas', 36, '#fff', '#C76A55'), lCel = chip(s.st, 'Célula', 36, '#fff', '#3E7D5C');
      const lSan = chip(s.st, 'Azúcar en la sangre', 34, '#fff', '#7E1426'), ener = [0, 1, 2].map(() => G(s.st, D.rayitos())), lEn = chip(s.st, '¡Energía!', 38, NAVY2, YE);
      const x = G(s.st, tache(50)), lT2 = chip(s.st, 'Diabetes tipo 2: la llave ya no abre bien', 36, '#fff', RED);
      const CEL = [200, -150], CS = .9, HOYO = [CEL[0] + 168 * CS, CEL[1] + 66 * CS], VY = 250;
      return t => {
        const t0 = v[0][0], tipo2 = t > t_.tipo2I - .3;
        // el plato y los cubos de azúcar que pasan a la sangre
        ap(plato, pop(t, t0 + .1, .4) * (1 - prog(t, t_.insulina - .4, .3)), -330, -150, 1.1);
        ap(vaso, eOut(prog(t, t_.sangreL - .6, .4)), 0, VY, 1);
        glob.forEach(g => { const xx = ((g.x + (t - t0) * 90 + 1200) % 1080) - 540; ap(g.e, eOut(prog(t, t_.sangreL - .5, .4)), xx, VY + 34 * Math.sin(g.ph + t), 1, t * 40); });
        ap(lSan, pop(t, t_.sangreL - .1, .35) * (1 - prog(t, t_.insulina - .3, .3)), 0, VY + 150, 1);
        const entran = eIO(prog(t, t_.entre - .2, 1.2));
        cubos.forEach(c => {
          const sale = prog(t, t_.comes + .1 + c.i * .08, .9), kc = sale > 0 ? 1 : 0;
          let px = lerp(-330, -440 + (c.i % 6) * 150, eIO(sale)), py = lerp(-200, VY - 30 + (c.i % 2) * 50, eIO(sale)) - 120 * Math.sin(Math.PI * sale);
          if (sale >= 1) { px += 30 * Math.sin(t * 1.5 + c.ph); py += 10 * Math.sin(t * 2 + c.ph); }
          // tipo 1/2: con la llave entran a la célula; en la diabetes tipo 2 se quedan en la sangre (y llegan más)
          const va = !tipo2 && c.i < 7 ? entran : 0;
          px = lerp(px, CEL[0] - 110 + (c.i % 3) * 64, va); py = lerp(py, CEL[1] + 10 + Math.floor(c.i / 3) * 46, va);
          ap(c.e, kc * (tipo2 && c.i < 7 ? eOut(prog(t, t_.tipo2I - .3, .3)) : 1), px, py, 1, 10 * Math.sin(t + c.ph));
          if (tipo2 && c.i < 7) { const yy = VY - 40 + (c.i % 2) * 60, xx = -420 + c.i * 130 + 20 * Math.sin(t + c.ph); ap(c.e, eOut(prog(t, t_.tipo2I - .3 + c.i * .05, .3)), xx, yy, 1); }
        });
        // el páncreas hace la insulina (la llave)
        ap(pan, pop(t, t_.pancreas - .3, .45), -330, -150, 1); ap(lPan, pop(t, t_.pancreas, .35), -330, -30, 1);
        const kl = pop(t, t_.insulina - .2, .4), lleva = eIO(prog(t, t_.llaveW, .8));
        const lx = lerp(-330, HOYO[0] - 90, lleva), ly = lerp(-300, HOYO[1], lleva);
        const sacude = tipo2 ? 8 * Math.sin(t * 30) * pulso(t, t_.llaveT, 1.2) : 0;
        ap(ll, kl, lx + sacude, ly, .75, tipo2 ? 0 : -25 * prog(t, t_.abre - .1, .3)); ap(lIns, kl * (1 - prog(t, t_.llaveW + .5, .3)), -330, -370, 1);
        // la célula y su puerta
        ap(cel, pop(t, t_.celulas - .5, .45), CEL[0], CEL[1], CS); ap(lCel, pop(t, t_.celulas - .3, .35) * (1 - prog(t, t_.tipo2I - .4, .3)), CEL[0], CEL[1] - 225, 1);
        const abre = tipo2 ? .9 : 1 - .9 * eIO(prog(t, t_.abre, .4)); puerta.setAttribute('transform', `translate(${(-40 * (1 - abre)).toFixed(1)} 0) scale(${abre.toFixed(3)} 1)`);
        ener.forEach((e, i) => ap(e, tipo2 ? 0 : pop(t, t_.energia - .3 + i * .12, .35), CEL[0] - 230 + i * 230, CEL[1] - 120 + 20 * Math.sin(t * 6 + i), .8));
        ap(lEn, tipo2 ? 0 : pop(t, t_.energia - .1, .35), CEL[0], CEL[1] + 160, 1);
        ap(x, tipo2 ? pop(t, t_.llaveT + .4, .35) : 0, HOYO[0] + 40, HOYO[1] - 70, 1);
        ap(lT2, tipo2 ? pop(t, t_.tipo2I, .4) : 0, 0, -400, 1);
      };
    };

    // 4) Se forma durante años, sin avisar: calendario que cuenta años, medidor que sube despacito
    B.anos = v => {
      setSeed(8); const s = nueva(GD.fondo.calma(W, H), v);
      const cal = G(s.st, GD.calendario()), num = cal.querySelector('.num'), med = G(s.st, D.medidor()), bell = G(s.st, D.sinAviso());
      const arriba = chip(s.st, LARGA ? 'No pasa de un día para otro' : 'Diabetes tipo 2', 46, '#fff', NAVY), abajo = chip(s.st, LARGA ? 'Casi siempre sin molestias' : 'Sin avisar', 46, NAVY2, YE);
      const tA = LARGA ? t_.formando : t_.durante, tB = LARGA ? t_.molestias : t_.avisar;
      return t => {
        const t0 = v[0][0];
        ap(arriba, pop(t, t0 + .1, .4), 0, F(-360, -330), 1);
        ap(cal, pop(t, t0 + .2, .45), F(-240, -210), -20, 1.7, 2 * Math.sin(t * 2));
        const u = eIO(prog(t, tA - .2, tB - tA + .3)); num.textContent = Math.round(1 + 9 * u); num.setAttribute('fill', u >= 1 ? RED : NAVY2);
        ap(med, pop(t, t0 + .35, .45), F(240, 230), -40, F(.95, .9)); nivel(med, .18 + .5 * u);
        ap(bell, pop(t, tB - .3, .4), F(-300, -280), F(330, 330), .8, 8 * Math.sin(t * 10) * pulso(t, tB - .3, .8));
        ap(abajo, pop(t, tB - .2, .4), F(60, 70), F(330, 330), 1);
      };
    };

    // 5) El susto: adrenalina (y cortisol) suben el azúcar un rato, para poder correr; luego baja
    B.susto = v => {
      setSeed(9); const s = nueva(GD.fondo.sangre(W, H), v);
      const cara = G(s.st, D.susto()), rayos = [0, 1, 2].map(() => G(s.st, D.rayitos())), med = G(s.st, D.medidor());
      const lAd = chip(s.st, 'Adrenalina', 44, NAVY2, YE), lCo = LARGA ? chip(s.st, 'Cortisol', 44, NAVY2, '#BDF7FF') : null, tenis = G(s.st, D.tenis()), lCorrer = chip(s.st, '¡Energía para correr!', 38, '#fff', NAVY);
      const lRato = chip(s.st, LARGA ? 'Es normal, y luego baja' : 'Solo un ratito', 40, NAVY2, '#fff'), crono = LARGA ? null : G(s.st, GD.cronometro());
      const tSube = LARGA ? t_.saca : t_.azucar, tBaja = LARGA ? t_.baja - .3 : t_.correr + .5;
      return t => {
        const t0 = v[0][0];
        ap(cara, pop(t, t0 + .1, .4), F(-300, -200), F(-200, -230), 1.3, 8 * Math.sin(t * 14) * (t < tBaja ? 1 : .2));
        rayos.forEach((r, i) => ap(r, pop(t, t_.adrenalina - .3 + i * .1, .3) * (t < tBaja + .5 ? 1 : 1 - prog(t, tBaja + .5, .3)), F(-300, -200) + [-150, 0, 150][i], F(-200, -230) + [-70, -140, -70][i] + 10 * Math.sin(t * 9 + i), .8, [-20, 0, 20][i]));
        ap(lAd, pop(t, t_.adrenalina - .2, .4), F(-300, -200), F(20, -20), 1);
        if (LARGA) ap(lCo, pop(t, t_.cortisol - .2, .4), -300, 110, 1);
        ap(med, pop(t, t0 + .3, .45), F(260, 250), F(-40, -60), F(.95, .9));
        nivel(med, .3 + .62 * eOut(prog(t, tSube - .1, .6)) - .62 * eIO(prog(t, tBaja, 1.1)));
        ap(tenis, pop(t, t_.correr - .3, .4), F(-300, -200), F(250, 170), 1.1, -6 + 6 * Math.sin(t * 16));
        ap(lCorrer, pop(t, t_.correr - .1, .4) * (LARGA ? 1 - prog(t, t_.normal - .3, .3) : 1), F(-300, -180), F(370, 320), 1);
        ap(lRato, pop(t, LARGA ? t_.normal - .2 : t_.ratito - .3, .4), F(260, 250), F(-370, -360), 1);
        if (!LARGA) { ap(crono, pop(t, t_.ratito - .2, .4), 60, -200, .6); crono.querySelector('.aguja').setAttribute('transform', `rotate(${(Math.max(0, t - t_.ratito) * 300).toFixed(1)})`); }
        return { shake: t > t0 + .1 && t < t0 + .25 ? 5 : 0 };
      };
    };

    // 6) Después del susto van al médico… y descubren la diabetes que ya traían
    B.descubre = v => {
      setSeed(10); const s = nueva(GD.fondo.calma(W, H), v);
      const est = G(s.st, GD.estetoscopio()), lMed = chip(s.st, 'Por fin, al médico', 40, '#fff', NAVY), res = G(s.st, D.resultado()), barra = res.querySelector('.barra'), alto = res.querySelector('.alto');
      const ya = G(s.st, D.etiqueta(LARGA ? ['Venía de años'] : ['¡Ya la traían', 'de antes!'], 46, NAVY2, YE));
      const med = LARGA ? G(s.st, D.medidor()) : null, linea = LARGA ? G(s.st, `<path d="M-120,0 L120,0" stroke="${RED}" stroke-width="8" stroke-dasharray="18 12"/>`) : null, lNota = LARGA ? chip(s.st, 'Se nota', 40, '#fff', RED) : null;
      const caras = LARGA ? [G(s.st, D.susto()), G(s.st, `<g transform="scale(1 1)">${D.susto()}</g><path d="M-50,-40 L-12,-24 M50,-40 L12,-24" stroke="${OL}" stroke-width="10" stroke-linecap="round"/>`)] : [];
      const desp = LARGA ? null : G(s.st, D.susto()), lDesp = LARGA ? null : chip(s.st, 'Después del susto…', 44, '#fff', NAVY);
      const parece = LARGA ? G(s.st, `${D.etiqueta(['Por eso parece culpa', 'del susto… ¡pero no!'], 40, NAVY2)}`) : null;
      return t => {
        const t0 = v[0][0], dos = !LARGA || t > t_.medico - .6;
        if (LARGA) {
          const k1 = 1 - prog(t, t_.medico - .6, .3);
          ap(med, pop(t, t0 + .1, .45) * k1, -260, -40, .9); nivel(med, .55 + .3 * eOut(prog(t, t_.note - .3, .5)));
          ap(linea, pop(t, t_.note - .2, .3) * k1, -260, -40 - 360 * .9 * .3, 1); ap(lNota, pop(t, t_.note - .1, .35) * k1, -260, 270, 1);
          caras.forEach((c, i) => ap(c, pop(t, (i ? t_.coraje : t_.sustoD) - .2, .35) * k1, 220 + i * 230, -120, .9, 6 * Math.sin(t * 10 + i)));
        }
        if (!LARGA) { const kd = pop(t, t0 + .15, .4) * (1 - prog(t, t_.medico - .4, .3)); ap(desp, kd, 0, -120, 1.6, 6 * Math.sin(t * 9)); ap(lDesp, kd, 0, 90, 1); }
        ap(est, dos ? pop(t, t_.medico - .3, .45) : 0, F(-280, -220), F(-150, -170), 1.2, 4 * Math.sin(t * 2));
        ap(lMed, dos ? pop(t, t_.medico - .1, .35) : 0, F(-280, -220), F(40, 20), 1);
        ap(res, pop(t, t_.descubren - .4, .45), F(240, 230), F(-60, -80), F(1, .95), 3);
        barra.setAttribute('transform', `translate(-140 0) scale(${(.15 + .85 * eOut(prog(t, t_.descubren, .6))).toFixed(3)} 1) translate(140 0)`);
        const ka = t < t_.descubren + .5 ? 0 : lerp(1.8, 1, eOut(prog(t, t_.descubren + .5, .2))); alto.setAttribute('opacity', ka > 0 ? 1 : 0); alto.setAttribute('transform', `translate(80 120) rotate(-12) scale(${ka.toFixed(3)})`);
        ap(ya, pop(t, (LARGA ? t_.anosD : t_.traian) - .3, .4), F(-280, 0), F(250, 270), 1);
        if (LARGA) ap(parece, pop(t, t_.causo - .5, .4), 240, 330, .9);
        return { shake: t > t_.descubren + .5 && t < t_.descubren + .62 ? 6 : 0 };
      };
    };

    // 7) (larga) El estrés de mucho tiempo, junto con otros factores, puede subir el riesgo
    B.estres = v => {
      setSeed(11); const s = nueva(GD.fondo.morado(W, H), v);
      const nube = G(s.st, D.tormenta()), cal = G(s.st, GD.calendario()), num = cal.querySelector('.num');
      const c1 = chip(s.st, 'Estrés de mucho tiempo', 42, '#fff', NAVY), c2 = chip(s.st, '+ otros factores', 42, NAVY2, '#fff'), c3 = chip(s.st, '= más riesgo', 46, '#fff', RED);
      const fl = G(s.st, `<path d="M0,60 L0,-40" stroke="#fff" stroke-width="22" stroke-linecap="round"/><path d="M-36,-20 L0,-66 L36,-20" fill="none" stroke="#fff" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>`);
      return t => {
        const t0 = v[0][0]; ap(nube, pop(t, t0 + .1, .45), -300, -170 + 8 * Math.sin(t * 2), 1.1);
        ap(cal, pop(t, t_.tiempo - .4, .4), -300, 190, 1.1); num.textContent = Math.round(1 + 9 * eIO(prog(t, t_.tiempo - .3, 2.2)));
        ap(c1, pop(t, t_.tiempo - .3, .4), 230, -200, 1); ap(c2, pop(t, t_.factores - .2, .4), 230, -40, 1); ap(c3, pop(t, t_.riesgo - .3, .4), 200, 120, 1.05);
        ap(fl, pop(t, t_.riesgo - .1, .4), 420, 120 - 10 * Math.sin(t * 5), .9);
      };
    };

    // 8) En México: casi 1 de cada 5 adultos tiene diabetes (larga) y casi 1 de cada 3 de ellos no lo sabe
    B.mexico = v => {
      setSeed(12); const s = nueva(GD.fondo.azul(W, H, rnd), v);
      const band = G(s.st, D.mexico()), lMx = chip(s.st, 'México', 44, NAVY2, '#fff');
      const cinco = LARGA ? Array.from({ length: 5 }, (_, i) => G(s.st, `<g class="p">${D.persona('#9AA6B8', '#C9D3E3')}</g><g class="d" opacity="0">${D.persona(NAVY, '#E8B48F')}</g>`)) : [];
      const tres = Array.from({ length: 3 }, (_, i) => G(s.st, `${D.persona(NAVY, ['#E8B48F', '#C98A5E', '#F0C3A0'][i])}<g class="q" opacity="0"><g transform="translate(58 -78)">${rotulo('?', 80, RED, 12)}</g></g>`));
      const l5 = LARGA ? G(s.st, D.etiqueta(['Casi 1 de cada 5 adultos', 'tiene diabetes'], 42, NAVY2)) : null;
      const lCon = chip(s.st, LARGA ? 'De ellos…' : 'Adultos con diabetes', 40, '#fff', NAVY);
      const l3 = G(s.st, D.etiqueta(['Casi 1 de cada 3', 'no lo sabe'], F(52, 54), NAVY2, YE)), fuente = chip(s.st, 'ENSANUT 2022', 26, '#fff', '#3B4A6B');
      return t => {
        const t0 = v[0][0], fase3 = !LARGA || t > t_.tres - 1.4;
        ap(band, pop(t, t0 + .1, .4), F(-120, -110), F(-360, -345), .8); ap(lMx, pop(t, t0 + .2, .4), F(80, 90), F(-360, -345), 1);
        if (LARGA) {
          const k5 = 1 - prog(t, t_.tres - 1.4, .3);
          cinco.forEach((p, i) => { ap(p, pop(t, t0 + .3 + i * .1, .35) * k5, -400 + i * 200, -90, 1.4); const d = p.querySelector('.d'); d.setAttribute('opacity', i === 4 ? prog(t, t_.cinco - .1, .3).toFixed(2) : 0); });
          ap(l5, pop(t, t_.cinco, .4) * k5, 0, 150, 1);
        }
        tres.forEach((p, i) => { ap(p, fase3 ? pop(t, (LARGA ? t_.tres - 1.3 : t0 + .3) + i * .12, .35) : 0, F(-260, -260) + i * F(260, 260), F(-90, -110), F(1.5, 1.6)); p.querySelector('.q').setAttribute('opacity', i === 2 ? prog(t, t_.tres - .1, .25).toFixed(2) : 0); });
        ap(lCon, fase3 ? pop(t, (LARGA ? t_.tres - 1.2 : t_.diabetesM - .3), .35) : 0, 0, F(-240, -265), 1);
        ap(l3, pop(t, t_.sabe - .4, .4), 0, F(190, 170), 1, -2); ap(fuente, pop(t, t0 + .6, .35), 0, F(340, 330), 1);
      };
    };

    // 9) (larga) Señales para poner atención
    B.senales = v => {
      setSeed(13); const s = nueva(GD.fondo.calma(W, H), v);
      const L = [['sed', ['Mucha sed'], 'sed'], ['orina', ['Orinar', 'muy seguido'], 'orinas'], ['hambre', ['Hambre', 'a cada rato'], 'hambre'], ['peso', ['Bajar de peso', 'sin querer'], 'peso'], ['vista', ['Vista borrosa'], 'borroso'], ['herida', ['Heridas que', 'tardan en sanar'], 'heridas']];
      const it = L.map(([k, l]) => { const g = G(s.st, ''); G(g, D.icono(k)); G(g, `<g transform="translate(0 132)">${D.etiqueta(l, 30)}</g>`); return g; });
      const tit = chip(s.st, 'Pon atención si tienes…', 44, '#fff', NAVY);
      return t => {
        const t0 = v[0][0]; ap(tit, pop(t, t0 + .1, .4), 0, -400, 1);
        it.forEach((g, i) => ap(g, pop(t, t_[L[i][2]] - .25, .4), -400 + (i % 3) * 400, -200 + Math.floor(i / 3) * 330 + 4 * Math.sin(t * 2 + i), 1.25));
      };
    };

    // 10) (larga) Aunque te sientas bien, revísate: desde los 20 años, al menos cada 3; más seguido con factores de riesgo
    B.revisate = v => {
      setSeed(14); const s = nueva(GD.fondo.calma(W, H), v);
      const tit = G(s.st, rotulo('¡Revísate!', 84, YE)), cal = G(s.st, GD.calendario()), num = cal.querySelector('.num');
      const c20 = chip(s.st, 'Desde los 20 años', 40, '#fff', NAVY), c3 = chip(s.st, 'Al menos cada 3 años', 40, NAVY2, YE), norma = chip(s.st, 'Norma mexicana NOM-015-SSA2-2010', 24, '#fff', '#3B4A6B');
      const mas = chip(s.st, 'Más seguido si tienes:', 38, '#fff', RED);
      const R = [[D.familia(), ['Familiares', 'con diabetes'], 'familiares'], [D.icono('peso'), ['Sobrepeso'], 'sobrepeso'], [D.sillon(), ['Poco ejercicio'], 'ejercicio']];
      const rs = R.map(([d, l]) => { const g = G(s.st, ''); G(g, `<g transform="scale(.8)">${d}</g>`); G(g, `<g transform="translate(190 0)">${D.etiqueta(l, 32)}</g>`); return g; });
      return t => {
        const t0 = v[0][0]; ap(tit, pop(t, t_.revisate - .2, .4), 0, -390, 1, -3);
        ap(cal, pop(t, t_.a20 - .4, .4), -330, -110, 1.6); num.textContent = '20'; cal.querySelector('text:last-of-type');
        ap(c20, pop(t, t_.a20 - .2, .35), -330, 90, 1); ap(c3, pop(t, t_.a3 - .3, .35), -330, 190, 1); ap(norma, pop(t, t_.a3 + .2, .35), -330, 290, 1);
        ap(mas, pop(t, t_.mas - .2, .35), 260, -255, 1.1);
        rs.forEach((g, i) => ap(g, pop(t, t_[R[i][2]] - .25, .4), 110, -110 + i * 175, 1.2));
      };
    };

    // 11) (larga) El análisis de glucosa en ayunas: el semáforo
    B.semaforo = v => {
      setSeed(15); const s = nueva(GD.fondo.lab(W, H), v);
      const tubo = G(s.st, D.tubo()), ay = G(s.st, D.etiqueta(['En ayunas', 'de 8 horas'], 38, NAVY2, YE)), tit = chip(s.st, 'Glucosa en ayunas (mg/dL)', 38, '#fff', NAVY);
      const fs = [G(s.st, D.fila('Menos de 100', 'Normal', OK)), G(s.st, D.fila('100 a 125', 'Prediabetes', YE)), G(s.st, D.fila('126 o más', 'Posible diabetes', RED))];
      const est = G(s.st, GD.estetoscopio()), conf = chip(s.st, 'El médico lo confirma', 36, '#fff', NAVY);
      return t => {
        const t0 = v[0][0]; ap(tubo, pop(t, t_.glucosa - .3, .45), -400, -60, 1.1, 4 * Math.sin(t * 2)); ap(ay, pop(t, t_.ayunas - .2, .4), -400, 250, 1);
        ap(tit, pop(t, t_.glucosa - .1, .35), 160, -390, 1);
        [t_.menos, t_.r100, t_.a126].forEach((w, i) => ap(fs[i], pop(t, w - .3, .4), 160, -230 + i * 170, 1));
        ap(est, pop(t, t_.confirma - .5, .4), -30, 300, .6); ap(conf, pop(t, t_.confirma - .4, .35), 230, 300, 1);
      };
    };

    // 12) (larga) La buena noticia: a tiempo, con mejor alimentación y más actividad, se puede evitar o retrasar
    B.buena = v => {
      setSeed(16); const s = nueva(GD.fondo.calma(W, H), v);
      const lupa = G(s.st, GD.lupa(80)), c0 = chip(s.st, 'Detectada a tiempo', 42, '#fff', NAVY), man = G(s.st, D.manzana()), ten = G(s.st, D.tenis());
      const lA = chip(s.st, 'Mejor alimentación', 36, NAVY2, '#fff'), lB = chip(s.st, 'Más actividad física', 36, NAVY2, '#fff'), ok = G(s.st, palomita(60));
      const fin = G(s.st, D.etiqueta(['Muchas veces se puede', 'evitar o retrasar'], 44, '#fff', OK));
      return t => {
        const t0 = v[0][0]; ap(lupa, pop(t, t_.detectas - .3, .4), -80, -330, .7, -8); ap(c0, pop(t, t_.detectas - .2, .4), 170, -330, 1);
        ap(man, pop(t, t_.alimentacion - .3, .4), -280, -90 + 8 * Math.sin(t * 3), 1.8); ap(lA, pop(t, t_.alimentacion - .1, .35), -280, 90, 1.2);
        ap(ten, pop(t, t_.actividad - .3, .4), 280, -90, 1.6, -4 + 4 * Math.sin(t * 12)); ap(lB, pop(t, t_.actividad - .1, .35), 280, 90, 1.2);
        ap(ok, pop(t, t_.evitar - .3, .4), -370, 270, 1.1); ap(fin, pop(t, t_.evitar - .2, .4), 60, 270, 1.15);
      };
    };

    // 13) Farmacias 24 Horas: laboratorio de análisis clínicos y médico
    B.farmacia = v => {
      setSeed(17); const s = nueva(`<rect width="${W}" height="${H}" fill="#8FD0FF"/>`, v);
      G(s.st, Array.from({ length: 4 }, (_, i) => `<g transform="translate(${-520 + i * 340} ${-360 + (i % 2) * 50})" opacity=".9"><ellipse rx="90" ry="34" fill="#fff"/><ellipse cx="-40" cy="-16" rx="50" ry="34" fill="#fff"/><ellipse cx="40" cy="-20" rx="54" ry="38" fill="#fff"/></g>`).join(''));
      const sol = G(s.st, N.sol(56)), su = N.sucursal(760, LOGO); G(s.st, `<rect x="-2000" y="300" width="4000" height="1400" fill="#8F98AE"/><rect x="-2000" y="300" width="4000" height="22" fill="#C9CED9"/>`);
      const tienda = G(s.st, su.fondo), neon = tienda.querySelector('.neon');
      const tubo = G(s.st, D.tubo()), est = G(s.st, GD.estetoscopio());
      const lLab = chip(s.st, 'Laboratorio de análisis clínicos', F(38, 36), NAVY2, YE), lMed = chip(s.st, 'Médico', 40, '#fff', NAVY);
      return t => {
        const t0 = v[0][0]; ap(sol, 1, F(420, 360), F(-300, -330), 1, t * 10);
        const kt = eOut(prog(t, t0 + .05, .45)); tr(tienda, 0, 300 + 200 * (1 - kt), .78);
        if (neon) neon.setAttribute('opacity', (.75 + .25 * Math.sin(t * 7)).toFixed(2));
        ap(tubo, pop(t, t_.laboratorio - .3, .45), F(-430, -370), F(80, 60), .8, 6 * Math.sin(t * 2)); ap(lLab, pop(t, t_.laboratorio - .2, .4), 0, F(-370, -280), 1);
        ap(est, pop(t, t_.medicoF - .3, .45), F(430, 370), F(60, 40), .9); ap(lMed, pop(t, t_.medicoF - .2, .4), F(430, 370), F(220, 200), 1);
      };
    };

    // 14) Lo mejor: hacerte tus estudios de chequeo, para asegurarte de que todo esté bien
    B.chequeo = v => {
      setSeed(19); const s = nueva(GD.fondo.calma(W, H), v);
      const noEsp = LARGA ? null : G(s.st, `<g transform="translate(-150 0) scale(.55)">${D.susto()}</g><g transform="translate(-112 -40)">${tache(26)}</g>`), lEsp = LARGA ? null : chip(s.st, 'No esperes un susto', 40, '#fff', RED);
      const pap = G(s.st, GD.portapapeles()), oks = [0, 1, 2].map(() => G(s.st, palomita(26))), tubo = G(s.st, D.tubo()), est = G(s.st, GD.estetoscopio());
      const lCh = chip(s.st, 'Estudios de chequeo', 46, '#fff', NAVY), bien = G(s.st, D.etiqueta(['Para que todo', 'esté bien'], 48, '#fff', OK)), ok = G(s.st, palomita(56));
      return t => {
        const t0 = v[0][0];
        if (!LARGA) { ap(noEsp, pop(t, t_.esperes - .2, .4), -5, -275, 1); ap(lEsp, pop(t, t_.esperes - .1, .4), 155, -275, 1); }
        ap(pap, pop(t, t_.chequeoW - .9, .45), F(-230, -190), F(-40, 10), F(1.25, 1.2), -3 + 2 * Math.sin(t * 2));
        oks.forEach((e, i) => ap(e, pop(t, t_.chequeoW - .3 + i * .25, .3), F(-230, -190) + 95, F(-40, 10) + (26 + i * 46) * 1.2, 1));
        ap(tubo, pop(t, t_.chequeoW - .6, .45), F(150, 140), F(-60, -60), .75, 5 * Math.sin(t * 2)); ap(est, pop(t, t_.chequeoW - .4, .45), F(330, 300), F(-40, -40), .9);
        ap(lCh, pop(t, t_.chequeoW - .2, .4) * (1 - prog(t, t_.bien - .5, .3)), 0, F(270, 280), 1);
        ap(bien, pop(t, t_.bien - .4, .4), F(60, 60), F(270, 290), 1); ap(ok, pop(t, t_.bien - .5, .4), F(-210, -200), F(270, 290), 1);
      };
    };

    // 15) También toma de presión: $20; en el turno nocturno, $30
    B.presion = v => {
      setSeed(20); const s = nueva(GD.fondo.calma(W, H), v);
      const pr = G(s.st, D.presion()), aguja = pr.querySelector('.aguja'), tit = chip(s.st, 'Toma de presión', 50, NAVY2, YE);
      const dia = G(s.st, D.precio('Toma de presión', '$20', N.sol(40))), noche = G(s.st, D.precio('Turno nocturno', '$30', N.luna(36), true));
      return t => {
        const t0 = v[0][0];
        ap(pr, pop(t, t0 + .1, .45), F(-250, -220), F(-20, -30), F(1.1, 1.05));
        const bombeo = .5 + .5 * Math.sin(t * 9), sube = eIO(prog(t, t0 + .3, 1.2)) * (1 - .5 * eIO(prog(t, t_.p20, 1.5)));
        aguja.setAttribute('transform', `rotate(${(-120 + 210 * sube + 6 * bombeo * (1 - prog(t, t_.p20, .5))).toFixed(1)})`);
        ap(tit, pop(t, t_.presion - .3, .4), F(0, 110), F(-370, -330), F(1, .9));
        ap(dia, pop(t, t_.p20 - .35, .45), F(260, 250), F(-150, -150), F(1, .95), -2);
        ap(noche, pop(t, t_.nocturno - .35, .45), F(260, 250), F(160, 150), F(1, .95), 2);
      };
    };

    // 16) Cierre
    B.cierre = v => {
      setSeed(18); const s = nueva(GD.fondo.calma(W, H), v);
      const part = Array.from({ length: 26 }, () => ({ e: G(s.b, `<circle r="${(3 + rnd() * 6).toFixed(1)}" fill="#fff" opacity="${(.2 + rnd() * .4).toFixed(2)}"/>`), x: rnd() * W, y: rnd() * H, v: 20 + rnd() * 40, ph: rnd() * 6 }));
      const logo = G(s.st, `<rect x="-300" y="-140" width="600" height="280" rx="40" fill="#fff" stroke="${NAVY2}" stroke-width="6"/><image href="${LOGO}" x="-250" y="-110" width="500" height="219"/>`);
      const contigo = G(s.st, rotulo('¡Estamos contigo!', 92, YE, 16)), lab = chip(s.st, 'Laboratorio · Médico · Toma de presión', F(36, 34), '#fff', NAVY);
      const lEsp = LARGA ? chip(s.st, 'No esperes a llevarte un susto', 38, '#fff', RED) : null;
      return t => {
        part.forEach(p => { const y = ((p.y - p.v * t) % (H + 40) + H + 40) % (H + 40) - 20; tr(p.e, p.x + 12 * Math.sin(t * .7 + p.ph), y); });
        const t0 = v[0][0]; ap(logo, pop(t, t0 + .05, .45), 0, -170 + 6 * Math.sin(t * 1.8), .95);
        ap(contigo, pop(t, t_.estamos - .1, .4), 0, 40, .9 * (1 + .05 * pulso(t, t_.contigo, .4)), -3 + 2 * Math.sin(t * 2));
        ap(lab, pop(t, t0 + .35, .4), 0, 180, 1);
        if (LARGA) ap(lEsp, pop(t, t_.esperes - .2, .4), 0, 290, 1);
      };
    };

    // ---------- Ania ----------
    let A, SA;
    function aniaEntra(t) { return eOut(prog(t, t_.ganchoI - .35, .5)); }
    function aniaRedes(t) {
      const hab = habla('ania', t), p = { t, ojos: eyesAt(t), boca: hab ? bocaAt(t) : 'cerrada' };
      p.izq = brazo(t, [[0, 'abajo'], [t_.ganchoI - .1, 'pensar'], [t_.noG - .2, 'abajo'], [t_.destapar - .2, 'explica'], [t_.anosI, 'abajo'], [t_.durante - .2, 'explica'], [t_.sustoI, 'abajo'], [t_.adrenalina - .2, 'celebra'],
        [t_.correr + .3, 'abajo'], [t_.descubreI, 'pensar'], [t_.medico - .2, 'abajo'], [t_.descubren - .2, 'explica'], [t_.mexicoI, 'cadera'], [t_.chequeoI - .1, 'abajo'], [t_.chequeoW - .2, 'explica'], [t_.bien - .2, 'celebra'],
        [t_.farmaciaI - .1, 'bolsa'], [t_.presionI, 'cadera'], [t_.cierreI - .1, 'saludo']]);
      p.der = brazo(t, [[0, 'abajo'], [t_.ganchoI - .1, PRES], [t_.noG - .2, NO], [t_.destapar - .2, PRES], [t_.anosI, SEN], [t_.durante - .2, 'abajo'], [t_.avisar - .2, NO], [t_.sustoI, PRES], [t_.azucar - .2, SEN],
        [t_.correr + .3, 'abajo'], [t_.descubreI, PRES], [t_.descubren - .2, SEN], [t_.mexicoI, PRES], [t_.tres - .2, UNO], [t_.sabe + .3, 'abajo'], [t_.chequeoI - .1, NO], [t_.chequeoW - .2, PRES], [t_.bien - .2, 'pulgar'],
        [t_.farmaciaI - .1, PRES], [t_.presion - .2, SEN], [t_.p20 - .2, PRES], [t_.nocturno - .2, SEN], [t_.cierreI - .1, 'cadera']]);
      const no = (t > t_.noG - .1 && t < t_.noG + .6) || (t > t_.avisar - .1 && t < t_.avisar + .5) || (t > t_.chequeoI && t < t_.chequeoW - .6);
      p.wigD = no ? 12 * Math.sin(t * 22) : 0; p.wigI = t > t_.cierreI ? 13 * Math.sin(t * 15) : 0;
      p.tilt = (t > t_.ganchoI && t < t_.noG - .2) || (t > t_.descubreI && t < t_.medico - .2) ? -7 : 0;
      p.enfasis = Math.min(1, [t_.diabetesG, t_.noG, t_.destapar, t_.anos, t_.avisar, t_.azucar, t_.adrenalina, t_.correr, t_.medico, t_.descubren, t_.tres, t_.sabe, t_.chequeoW, t_.bien, t_.laboratorio, t_.presion, t_.p20, t_.p30, t_.estamos].reduce((a, w) => a + pulso(t, w - .05, .4), 0));
      if ((t > t_.noG + .5 && t < t_.noG + .9) || (t > t_.p30 + .2 && t < t_.p30 + .6)) p.ojos = 'guino';
      if (t > t_.estamos - .05 && t < t_.estamos + .35) p.ojos = 'cerrados';
      if (t > t_.adrenalina - .1 && t < t_.adrenalina + .5) p.orejas = 8;
      const k = aniaEntra(t); if (k <= .001) return; A.pose(p).place(AX, AY + F(0, 900) * (1 - k), ASC);
    }
    function aniaSala(t) {
      const hab = habla('ania', t), p = { t, ojos: eyesAt(t), boca: hab ? bocaAt(t) : 'cerrada' };
      p.izq = brazo(t, [[0, 'abajo'], [t_.ganchoI - .1, 'pensar'], [t_.cree - .2, 'explica'], [t_.causa - .3, 'abajo'], [t_.llaveI, 'explica'], [t_.insulina - .2, 'abajo'], [t_.celulas - .2, 'explica'], [t_.energia - .2, 'celebra'],
        [t_.tipo2I, 'abajo'], [t_.eso, 'cadera'], [t_.sustoI, 'pensar'], [t_.asustas - .2, 'explica'], [t_.correr, 'abajo'], [t_.descubreI, 'cadera'], [t_.medico - .2, 'explica'], [t_.causo - .3, 'pensar'],
        [t_.estresI, 'abajo'], [t_.mexicoI, 'cadera'], [t_.senalesI, 'abajo'], [t_.revisateI, 'cadera'], [t_.semaforoI, 'explica'], [t_.menos - .2, 'abajo'], [t_.buenaI, 'celebra'], [t_.detectas, 'explica'], [t_.evitar + .5, 'abajo'],
        [t_.lupita2I, 'cadera'], [t_.panI - .1, 'explica'], [t_.chequeoI, 'abajo'], [t_.chequeoW - .2, 'explica'], [t_.bien - .2, 'celebra'], [t_.farmaciaI - .1, 'bolsa'], [t_.presionI, 'cadera'], [t_.estamos - .6, 'saludo']]);
      p.der = brazo(t, [[0, 'abajo'], [t_.ganchoI - .1, PRES], [t_.causa - .3, NO], [t_.llaveI, PRES], [t_.sangreL - .2, SEN], [t_.pancreas - .2, PRES], [t_.llaveW - .2, SEN], [t_.energia - .2, 'abajo'],
        [t_.tipo2I, PRES], [t_.llaveT, NO], [t_.eso, PRES], [t_.anos - .2, SEN], [t_.sustoI, PRES], [t_.adrenalina - .2, SEN], [t_.normal - .2, 'pulgar'], [t_.descubreI, PRES], [t_.descubren - .2, SEN], [t_.causo - .3, NO],
        [t_.estresI, PRES], [t_.riesgo - .2, SEN], [t_.mexicoI, PRES], [t_.cinco - .2, UNO], [t_.tres - .2, UNO], [t_.sabe + .3, 'abajo'],
        [t_.senalesI, PRES], [t_.sed - .2, UNO], [t_.orinas - .2, DOS], [t_.hambre - .2, TRES], [t_.peso - .2, CUATRO], [t_.borroso - .2, SEN], [t_.heridas - .2, PRES],
        [t_.revisateI, PRES], [t_.revisate - .2, SEN], [t_.a20 - .2, PRES], [t_.mas - .2, SEN], [t_.semaforoI, PRES], [t_.menos - .2, SEN], [t_.confirma - .2, PRES], [t_.buenaI, PRES], [t_.evitar - .2, 'pulgar'],
        [t_.lupita2I, 'abajo'], [t_.panI - .1, NO], [t_.chequeoI, PRES], [t_.bien - .2, 'pulgar'], [t_.farmaciaI - .1, PRES], [t_.presion - .2, SEN], [t_.p20 - .2, PRES], [t_.nocturno - .2, SEN], [t_.cierreI - .1, NO], [t_.estamos - .6, 'cadera']]);
      const no = (t > t_.causa - .2 && t < t_.causa + .6) || (t > t_.llaveT && t < t_.queda) || (t > t_.causo - .1 && t < t_.causo + .6) || (t > t_.panI && t < t_.chequeoI - .3) || (t > t_.esperes - .1 && t < t_.esperes + .9);
      p.wigD = no ? 12 * Math.sin(t * 22) : 0; p.wigI = t > t_.estamos - .5 ? 13 * Math.sin(t * 15) : 0;
      p.tilt = (t > t_.ganchoI && t < t_.cree - .2) || (t > t_.sustoI && t < t_.asustas - .2) || (t > t_.lupita2I && t < t_.panI) ? -7 : 0;
      p.enfasis = Math.min(1, [t_.diabetesG, t_.causa, t_.llaveW, t_.abre, t_.energia, t_.llaveT, t_.anos, t_.adrenalina, t_.correr, t_.note, t_.descubren, t_.causo, t_.riesgo, t_.cinco, t_.tres,
        t_.sed, t_.borroso, t_.revisate, t_.a20, t_.a126, t_.evitar, t_.panI, t_.chequeoW, t_.bien, t_.laboratorio, t_.presion, t_.p20, t_.p30, t_.estamos].reduce((a, w) => a + pulso(t, w - .05, .4), 0));
      if ((t > t_.energia && t < t_.energia + .5) || (t > t_.estamos - .05 && t < t_.estamos + .35)) p.ojos = 'cerrados';
      if ((t > t_.normal + .3 && t < t_.normal + .7) || (t > t_.panI + 1.2 && t < t_.panI + 1.6)) p.ojos = 'guino';
      if (t > t_.adrenalina - .1 && t < t_.adrenalina + .5) p.orejas = 8;
      const k = aniaEntra(t); if (k <= .001) return; A.pose(p).place(AX - 700 * (1 - k), AY, ASC);
    }

    // ---------- armado ----------
    const MARCO = .32; let PASOS = [];
    function build() {
      tiempos();
      Object.assign($('subs').style, V ? { top: '1078px', width: '1000px', left: '40px', fontSize: '60px' } : { top: '866px', width: '1180px', left: '700px', fontSize: '56px' });
      const defs = document.createElementNS(NS, 'svg'); defs.setAttribute('width', 0); defs.setAttribute('height', 0); defs.style.position = 'absolute';
      defs.innerHTML = GD.defs(W, H, CX, CY); $('stage').insertBefore(defs, $('stage').firstChild);
      const E = LARGA ? [
        ['sala', [[0, t_.ganchoI - .25], [t_.lupita2I - .3, t_.chequeoI - .2]]], ['gancho', [[t_.ganchoI - .25, t_.llaveI - .2]]], ['llave', [[t_.llaveI - .2, t_.eso - .2]]], ['anos', [[t_.eso - .2, t_.sustoI - .2]]],
        ['susto', [[t_.sustoI - .2, t_.descubreI - .2]]], ['descubre', [[t_.descubreI - .2, t_.estresI - .2]]], ['estres', [[t_.estresI - .2, t_.mexicoI - .2]]], ['mexico', [[t_.mexicoI - .2, t_.senalesI - .2]]],
        ['senales', [[t_.senalesI - .2, t_.revisateI - .2]]], ['revisate', [[t_.revisateI - .2, t_.semaforoI - .2]]], ['semaforo', [[t_.semaforoI - .2, t_.buenaI - .2]]], ['buena', [[t_.buenaI - .2, t_.lupita2I - .3]]],
        ['chequeo', [[t_.chequeoI - .2, t_.farmaciaI - .2]]], ['farmacia', [[t_.farmaciaI - .2, t_.presionI - .2]]], ['presion', [[t_.presionI - .2, t_.cierreI - .15]]], ['cierre', [[t_.cierreI - .15, DUR + 5]]]
      ] : [
        ['sala', [[0, t_.ganchoI - .25]]], ['gancho', [[t_.ganchoI - .25, t_.anosI - .2]]], ['anos', [[t_.anosI - .2, t_.sustoI - .2]]], ['susto', [[t_.sustoI - .2, t_.descubreI - .2]]],
        ['descubre', [[t_.descubreI - .2, t_.mexicoI - .2]]], ['mexico', [[t_.mexicoI - .2, t_.chequeoI - .2]]], ['chequeo', [[t_.chequeoI - .2, t_.farmaciaI - .2]]], ['farmacia', [[t_.farmaciaI - .2, t_.presionI - .2]]],
        ['presion', [[t_.presionI - .2, t_.cierreI - .15]]], ['cierre', [[t_.cierreI - .15, DUR + 5]]]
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
