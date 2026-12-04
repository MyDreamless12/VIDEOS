// Anuncio «Genérico o de patente»: escenas y actuación de Ania para las dos versiones.
//   redes: corta, vertical 9:16 (redes sociales).   sala: larga, horizontal 16:9 (pantallas de las salas de espera).
// Uso en animacion/index.html: arrancar(M => Genericos(M, 'redes' | 'sala')). Dibujos en dibujos.js; motor en herramientas/motor.js.
// Las escenas se acomodan solas a cada formato: el «escenario» (la explicación) va arriba en 9:16 y a la derecha en 16:9;
// Ania va abajo de medio cuerpo en 9:16 y a la izquierda de cuerpo entero en 16:9.
(() => {
  window.Genericos = (M, VER) => {
    const { $, V, W, H, F, NS, cl, lerp, prog, eOut, eIn, eIO, eBack, pop, T: Tw, inicio, setSeed, rnd, G, tr, op, txt, pill, scene, show, eyesAt, bocaAt } = M;
    const Dd = GenDib, { OL, NAVY, NAVY2, RED, YE, OK, CIAN, ORO, MOR } = Dd;
    const LARGA = VER === 'sala';
    const SPR = '../../../marca/annia/sprites/', LOGO = '../../../marca/logos/logo-1-color-recortado.png';
    const AX = F(360, 540), AY = F(1160, 2600), ASC = F(.41, .555);
    const CX = F(1290, 540), CY = F(470, 660), SC = F(.9, 1);
    const DUR = window.CONFIG.duracion;
    const PRES = F('presenta', [128, 40, 'abierta', 172]), SEN = F('senalar', [150, 12, 'senala', 176]), NO = [104, 66, 'senala', 180];
    const BR = Ania.BRAZOS, spec = p => typeof p === 'string' ? BR[p] : p;
    const conMano = (b, m) => { const c = spec(b); return [c[0], c[1], m, c[3]]; }, UNO = conMano(SEN, 'uno'), DOS = conMano(SEN, 'dos'), TRES = conMano(SEN, 'tres'), CUATRO = conMano(SEN, 'cuatro'), SUAVE = conMano(PRES, 'suave');
    function brazo(t, seq, d = .3) {
      let i = 0; while (i + 1 < seq.length && t >= seq[i + 1][0]) i++;
      const c = spec(seq[i][1]); if (i === 0) return c; const k = prog(t, seq[i][0], d); if (k >= 1) return c;
      const p = spec(seq[i - 1][1]), e = eIO(k); return [lerp(p[0], c[0], e), lerp(p[1], c[1], e), e < .5 ? p[2] : c[2], lerp(p[3], c[3], e)];
    }
    const pulso = (t, t0, d = .35) => t < t0 || t > t0 + d ? 0 : Math.sin(Math.PI * (t - t0) / d);
    const cam = (z, cx = CX, cy = CY) => Math.abs(z - 1) < 1e-4 ? '' : `translate(${cx.toFixed(1)}px,${cy.toFixed(1)}px) scale(${z.toFixed(4)}) translate(${(-cx).toFixed(1)}px,${(-cy).toFixed(1)}px)`;
    const rotulo = (texto, size, fill = YE, sw = 14) => txt(texto, 0, 0, size, '#fff', 900, 'middle', `stroke="#fff" stroke-width="${sw + 14}" stroke-linejoin="round" paint-order="stroke"`) + txt(texto, 0, 0, size, fill, 900, 'middle', `stroke="${NAVY2}" stroke-width="${sw}" stroke-linejoin="round" paint-order="stroke"`);
    const chip = (parent, label, size, fg = '#fff', bg = NAVY) => { const g = G(parent); pill(g, label, size, fg, bg, 900, size * .75, size * .38); return g; };
    // aparece con «pop» en (x, y); k = 0 la esconde
    const ap = (e, k, x, y, base = 1, r = 0) => { op(e, k > .005 ? 1 : 0); if (k > .005) tr(e, x, y, k * base, r); };
    const palomita = r => `<circle r="${r}" fill="${OK}" stroke="#fff" stroke-width="${r * .14}"/><path d="M${-r * .42},${r * .02} L${-r * .1},${r * .34} L${r * .46},${-r * .3}" fill="none" stroke="#fff" stroke-width="${r * .22}" stroke-linecap="round" stroke-linejoin="round"/>`;
    const tache = r => `<circle r="${r}" fill="${RED}" stroke="#fff" stroke-width="${r * .14}"/><path d="M${-r * .38},${-r * .38} L${r * .38},${r * .38} M${r * .38},${-r * .38} L${-r * .38},${r * .38}" stroke="#fff" stroke-width="${r * .22}" stroke-linecap="round"/>`;
    const destellos = (n, r) => Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2; return `<path transform="translate(${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)})" d="M0,-16 L4,-4 L16,0 L4,4 L0,16 L-4,4 L-16,0 L-4,-4Z" fill="${YE}"/>`; }).join('');

    // ---------- tiempos de la locución ----------
    const t_ = {};
    function tiempos() {
      Object.assign(t_, { medicamento: Tw('gancho', 'medicamento'), cuesta: Tw('gancho', 'cuesta'), menos: Tw('gancho', 'menos'), donde: Tw('gancho', 'donde'), truco: Tw('gancho', 'truco'),
        dentro: inicio('dentro'), notruco: Tw('dentro', 'truco'), sustancia: Tw('dentro', 'sustancia'), cantidad: Tw('dentro', 'cantidad'),
        fueraI: inicio('fuera'), fuera: Tw('fuera', 'fuera'), color: Tw('fuera', 'color'), forma: Tw('fuera', 'forma'), sabor: Tw('fuera', 'sabor'),
        apellidoI: inicio('apellido'), mismaM: Tw('apellido', 'misma'), medicina: Tw('apellido', 'medicina'), sin: Tw('apellido', 'sin'), apellido: Tw('apellido', 'apellido'),
        farmaciaI: inicio('farmacia'), encuentras: Tw('farmacia', 'encuentras'), generico2: Tw('farmacia', 'generico'),
        cierreI: inicio('cierre'), consulta: Tw('cierre', 'consulta'), medico: Tw('cierre', 'medico'), estamos: Tw('cierre', 'estamos'), contigo: Tw('cierre', 'contigo') });
      if (!LARGA) Object.assign(t_, { xray: Tw('dentro', 'llevan'), patenteI: inicio('patente'), original: Tw('patente', 'original'), investigacion: Tw('patente', 'investigacion'), mientras: Tw('patente', 'mientras'),
        patenteW: Tw('patente', 'patente'), nadie: Tw('patente', 'nadie'), hacer: Tw('patente', 'hacer'), venceW: Tw('vence', 'vence'), otros: Tw('vence', 'otros'), lab: Tw('vence', 'laboratorios'), fabrican: Tw('vence', 'fabrican'),
        pruebasI: inicio('pruebas'), generico: Tw('pruebas', 'generico'), pruebasW: Tw('pruebas', 'pruebas'), comparan: Tw('pruebas', 'comparan'), originalP: Tw('pruebas', 'original') });
      else Object.assign(t_, { rodrigoI: inicio('rodrigo'), pregunta: Tw('rodrigo', 'pregunta'), cajas: Tw('rodrigo', 'cajas'), lleva: Tw('rodrigo', 'lleva'), cara: Tw('rodrigo', 'cara'), acaso: Tw('rodrigo', 'acaso'),
        xray: Tw('dentro', 'dentro'), activa: Tw('dentro', 'activa'), toma: Tw('dentro', 'toma'),
        porqueI: inicio('porque'), tanto: Tw('porque', 'tanto'), original: Tw('porque', 'original'), investigacion: Tw('porque', 'investigacion'), pacientes: Tw('porque', 'pacientes'), publicidad: Tw('porque', 'publicidad'),
        patenteI: inicio('patente'), recuperar: Tw('patente', 'recuperar'), patenteW: Tw('patente', 'patente'), anos20: Tw('patente', '20'), nadie: Tw('patente', 'nadie'), fabricar: Tw('patente', 'fabricar'),
        venceI: inicio('vence'), venceW: Tw('vence', 'vence'), otros: Tw('vence', 'otros'), lab: Tw('vence', 'laboratorios'), formula: Tw('vence', 'formula'), sinVolver: Tw('vence', 'sin'), cuestaMenos: Tw('vence', 'cuesta'),
        pruebasI: inicio('pruebas'), ojo: Tw('pruebas', 'ojo'), demostrar: Tw('pruebas', 'demostrar'), cuerpo: Tw('pruebas', 'cuerpo'), pruebasW: Tw('pruebas', 'pruebas'), comparan: Tw('pruebas', 'comparan'), originalP: Tw('pruebas', 'original'),
        sangreI: inicio('sangre'), cuanto: Tw('sangre', 'cuanto'), sangreW: Tw('sangre', 'sangre'), tiempo: Tw('sangre', 'tiempo'), practicamente: Tw('sangre', 'practicamente'), igual: Tw('sangre', 'igual'),
        registroI: inicio('registro'), registroW: Tw('registro', 'registro'), cofepris: Tw('registro', 'cofepris'), tamano: Tw('fuera', 'tamano'),
        alergiaI: inicio('alergia'), alergico: Tw('alergia', 'alergico'), etiquetaW: Tw('alergia', 'etiqueta'), preguntanos: Tw('alergia', 'preguntanos'),
        animoI: inicio('animo'), animo: Tw('animo', 'animo'), consejoI: inicio('consejo'), cambies: Tw('consejo', 'cambies'), suspendas: Tw('consejo', 'suspendas'), preguntale: Tw('consejo', 'preguntale'),
        generico3: Tw('consejo', 'generico'), receta: Tw('consejo', 'receta'), cualquiera: Tw('farmacia', 'cualquier'), preguntaF: Tw('farmacia', 'pregunta') });
    }

    // ---------- escenas ----------
    const ESC = [];
    function nueva(fondoSvg, ventanas) {
      const s = scene(); G(s.b, fondoSvg); s.st = G(s.b, '', { transform: `translate(${CX} ${CY}) scale(${SC})` }); s.ventanas = ventanas; ESC.push(s); return s;
    }
    const B = {};

    // 1) La balanza: ¿mismo medicamento y cuesta mucho menos? … por dentro llevan lo mismo
    B.balanza = v => {
      setSeed(5); const s = nueva(Dd.fondo.farmacia(W, H, rnd), v), c = Dd.BAL.c;
      G(s.st, `<ellipse cx="0" cy="-40" rx="560" ry="420" fill="url(#gnFoco)"/>`); G(s.st, Dd.mostrador(300)); G(s.st, Dd.balanzaBase());
      const viga = G(s.st, Dd.viga()), pl = [G(s.st, Dd.platillo()), G(s.st, Dd.platillo())];
      const tipos = ['generico', 'patente'], cj = pl.map((p, i) => { const g = G(p, ''); g.a = G(g, Dd.caja(tipos[i])); g.b = G(g, Dd.cajaRayos(tipos[i])); return g; });
      const hilo = pl.map((p, i) => G(p, `<path d="M${i ? 50 : -50},${c + 42} L${i ? 50 : -50},${c + 70}" stroke="${OL}" stroke-width="4"/>`));
      const tag = [G(pl[0], Dd.etiqueta('$', 92, 62)), G(pl[1], Dd.etiqueta('$$$', 150, 70))];
      const mol = [G(s.st, Dd.molecula(.78)), G(s.st, Dd.molecula(.78))], igual = G(s.st, Dd.igual(100));
      const preg = [0, 1, 2].map(() => G(s.st, rotulo('?', 120))), lupa = G(s.st, Dd.lupa(64));
      const sello = G(s.st, `<rect x="-235" y="-62" width="470" height="124" rx="26" fill="#fff" stroke="${RED}" stroke-width="12"/>${txt('¡SIN TRUCO!', 0, 5, 66, RED, 900)}`);
      const scan = G(s.st, `<rect x="-600" y="-26" width="1200" height="52" fill="${CIAN}" opacity=".25"/><rect x="-600" y="-4" width="1200" height="8" fill="#fff" opacity=".9"/>`);
      const chips = (LARGA ? ['Misma sustancia activa', 'Misma cantidad', 'Se toma igual'] : ['Misma sustancia', 'Misma cantidad']).map(l => chip(s.st, l, LARGA ? 36 : 42, '#fff', NAVY));
      const tChips = LARGA ? [t_.activa, Tw('dentro', 'cantidad'), t_.toma] : [t_.sustancia, t_.cantidad];
      return t => {
        let ang = 11 * eOut(prog(t, t_.cuesta - .05, .55)) * (1 - eIO(prog(t, t_.sustancia - .1, .9))) + 1.2 * Math.sin(t * 2.3) * (t > t_.cuesta ? 1 : 0);
        ang += 3 * Math.sin((t - t_.cuesta) * 13) * Math.exp(-(t - t_.cuesta) * 4) * (t > t_.cuesta ? 1 : 0);
        tr(viga, 0, Dd.BAL.py, 1, ang);
        const a = ang * Math.PI / 180, L = Dd.BAL.L, pos = [[-L * Math.cos(a), Dd.BAL.py - L * Math.sin(a)], [L * Math.cos(a), Dd.BAL.py + L * Math.sin(a)]];
        pos.forEach(([x, y], i) => tr(pl[i], x, y));
        // las cajas caen en los platillos al empezar
        [.04, .3].forEach((t0, i) => { const k = prog(t, t0, .3), y = -620 * (1 - k * k), sq = 1 + .14 * pulso(t, t0 + .3, .28);
          op(cj[i], t >= t0 ? 1 : 0); tr(cj[i], 0, c - 4 + y, 1, 0, .95 * sq, .95 * (2 - sq));
          const kx = eIO(prog(t, t_.xray - .25, .7)); op(cj[i].a, 1 - kx); op(cj[i].b, kx); });
        // etiquetas de precio: $$$ en la de patente y $ en el genérico
        [[t_.menos - .05, 0], [t_.cuesta - .15, 1]].forEach(([t0, i]) => { const k = pop(t, t0, .45); op(hilo[i], k > .01 ? 1 : 0); ap(tag[i], k, i ? 50 : -50, c + 70, 1, 6 * Math.sin(t * 3 + i) * (1 + 2 * pulso(t, t0 + .4, .6))); });
        // ¿dónde está el truco?
        const kq = (1 - prog(t, t_.dentro - .1, .25));
        preg.forEach((e, i) => { const k = pop(t, t_.donde - .1 + i * .12, .4) * kq; ap(e, k, [-210, 0, 210][i], [-290, -340, -290][i] + 10 * Math.sin(t * 6 + i), 1, [-12, 0, 12][i]); });
        { const k = eOut(prog(t, t_.truco - .3, .5)) * kq, x0 = pos[0][0], y0 = pos[0][1] + c - 80;
          ap(lupa, k > .01 ? 1 : 0, lerp(x0 + 420, x0 + 30 * Math.sin(t * 4), k), y0 + 10 * Math.cos(t * 4), 1.05, -10); }
        // ¡sin truco! (sello) y la vista por rayos X
        { const k = t < t_.notruco - .12 ? 0 : lerp(2.2, 1, eOut(prog(t, t_.notruco - .12, .2))) * (1 - prog(t, t_.xray - .2, .3)); ap(sello, k, 0, -330, 1, -8); }
        { const k = prog(t, t_.xray - .25, .7); op(scan, k > 0 && k < 1 ? 1 : 0); tr(scan, 0, lerp(-420, 380, k)); }
        mol.forEach((e, i) => { const k = pop(t, t_.sustancia - .15 + i * .08, .55); ap(e, k, pos[i][0], pos[i][1] + c - 245 - 14 * Math.sin(t * 2.5 + i), 1, t * 25 * (i ? -1 : 1)); });
        { const k = pop(t, t_.sustancia + .35, .4); ap(igual, k, 0, -205, 1 + .12 * pulso(t, t_.cantidad, .4)); }
        chips.forEach((e, i) => ap(e, pop(t, tChips[i] - .1, .4), 0, (LARGA ? -415 : -400) + i * (LARGA ? 66 : 76)));
        return { shake: t > t_.cuesta + .05 && t < t_.cuesta + .2 ? 6 : 0 };
      };
    };

    // 1b) (sala) El señor Rodrigo duda entre las dos cajas… y se lleva la más cara; al final se anima con el genérico
    B.rodrigo = v => {
      setSeed(8); const s = nueva(Dd.fondo.farmacia(W, H, rnd), v);
      G(s.st, `<ellipse cx="40" cy="0" rx="520" ry="420" fill="url(#gnFoco)"/>`); G(s.st, Dd.mostrador(250));
      const rg = G(s.st, ''), R = Rodrigo(rg);
      const cg = G(s.b, Dd.caja('generico', 150, 112)), cp = G(s.b, Dd.caja('patente', 150, 112)), tagP = G(s.b, Dd.etiqueta('$$$', 110, 54)), tagG = G(s.b, Dd.etiqueta('$', 74, 48));
      const preg = G(s.b, rotulo('?', 96)), gota = G(s.b, `<path d="M0,-30 C10,-10 18,4 18,14 C18,26 10,34 0,34 C-10,34 -18,26 -18,14 C-18,4 -10,-10 0,-30Z" fill="#8FD0FF" stroke="${OL}" stroke-width="4"/>`);
      const brillo = G(s.b, destellos(6, 110)), ojala = G(s.b, rotulo('¡Por si acaso!', 54, '#fff', 12));
      const RB = []; { let b = 5.9, k = 0; while (b < 120) { RB.push(b); b += 2.6 + (k++ * .9) % 1.4; } }
      const parp = (t, base) => { if (base !== 'abiertos') return base; for (const b of RB) { const k = Math.round((t - b) * 30); if (k >= 0 && k <= 3) return k === 0 || k === 3 ? 'medio' : 'cerrados'; } return base; };
      return t => {
        const animo = t > t_.animoI - .4, X = 110, Yp = 380, S = .5;
        let p;
        if (!animo) {
          const mira = t < t_.lleva ? (Math.floor((t - t_.rodrigoI) / .75) % 2 ? 1 : -1) : 0, abraza = t > t_.lleva - .1;
          p = { ojos: abraza ? (t > t_.acaso - .3 ? 'medio' : 'feliz') : parp(t, 'abiertos'), cejas: abraza ? (t > t_.acaso - .3 ? 'dolor' : 'alegre') : 'duda', boca: abraza ? (t > t_.acaso - .3 ? 'ondulada' : 'sonrisa') : 'cerrada',
            tilt: abraza ? 4 * Math.sin(t * 3) : 9 * mira, sudor: t > t_.acaso - .2,
            izq: abraza ? [30, -128, 'abierta', 30] : [52, -72, 'abierta', 10], der: abraza ? [26, -132, 'abierta', 30] : [52, -72, 'abierta', 10] };
        } else p = { ojos: 'feliz', cejas: 'alegre', boca: 'sonrisa', izq: 'pulgar', der: [150, 22, 'abierta', 170], tilt: 5 * Math.sin(t * 4) };
        R.pose(p).place(X, Yp - (animo ? 8 * Math.abs(Math.sin(t * 6)) : 0), S);
        const m0 = R.mano(0, 0, 30), m1 = R.mano(1, 0, 30), cab = R.cabeza();
        if (!animo) {
          const abraza = t > t_.lleva - .1, kv = prog(t, t_.lleva - .1, .7);
          // el genérico: en la mano izquierda; al llevarse la cara, lo deja en el mostrador
          if (!abraza) { op(cg, 1); tr(cg, m0.x, m0.y + 50, 1, -4 + 3 * Math.sin(t * 2)); }
          else { op(cg, 1); tr(cg, lerp(m0.x, CX - 330, eIO(kv)), lerp(m0.y + 40, CY + 250, eIO(kv)) - 160 * Math.sin(Math.PI * kv), 1, lerp(-4, -360, eIO(kv))); }
          const pecho = { x: (m0.x + m1.x) / 2, y: (m0.y + m1.y) / 2 + 30 };
          op(cp, 1); tr(cp, abraza ? lerp(m1.x, pecho.x, eIO(kv)) : m1.x, abraza ? lerp(m1.y + 50, pecho.y + 50, eIO(kv)) : m1.y + 50, 1, abraza ? 0 : 4 - 3 * Math.sin(t * 2));
          ap(tagP, pop(t, t_.cara - .25, .4), (abraza ? pecho.x : m1.x) + 78, (abraza ? pecho.y : m1.y) - 30, 1, 8 * Math.sin(t * 3));
          op(tagG, 0); op(brillo, 0);
          ap(preg, pop(t, t_.pregunta, .4) * (1 - prog(t, t_.lleva - .2, .25)), cab.x + 150 + 10 * Math.sin(t * 5), cab.y - 70, 1, 8 * Math.sin(t * 3));
          ap(gota, t > t_.acaso - .2 ? 1 : 0, cab.x + 120, cab.y - 60 + 30 * prog(t, t_.acaso - .2, 1.2), .9);
          ap(ojala, pop(t, t_.acaso - .25, .4) * (1 - prog(t, t_.dentro - .5, .3)), cab.x - 330, cab.y - 20, 1, -4);
        } else {
          // ¡ya se animó! levanta el genérico
          op(cp, 0); op(tagP, 0); op(preg, 0); op(gota, 0); op(ojala, 0);
          op(cg, 1); tr(cg, m1.x, m1.y + 10, 1.15, 6 * Math.sin(t * 3));
          ap(tagG, pop(t, t_.animoI, .4), m1.x + 78, m1.y - 40, 1, 8 * Math.sin(t * 3));
          const kb = pop(t, t_.animo - .2, .4); ap(brillo, kb, m1.x, m1.y - 40, 1, t * 40);
        }
      };
    };

    // 2) Por qué uno cuesta más: el original pagó investigación, pruebas con pacientes y publicidad
    B.invest = v => {
      setSeed(11); const s = nueva(Dd.fondo.morado(W, H), v);
      G(s.st, `<ellipse cx="0" cy="335" rx="600" ry="70" fill="#1B1040" opacity=".55"/><ellipse cx="0" cy="-60" rx="560" ry="420" fill="url(#gnFoco)"/>`);
      const cajaP = G(s.st, Dd.caja('patente', 230, 172)), tag = G(s.st, Dd.etiqueta('$$$', 150, 72)), preg = G(s.st, rotulo('?', 150));
      const items = LARGA ? [[Dd.matraz(), -380, 150, t_.investigacion - .15, .82], [Dd.portapapeles(), 0, 110, t_.pacientes - .45, .8], [Dd.espectacular(), 380, 150, t_.publicidad - .2, .85]]
        : [[Dd.matraz(), -230, 170, t_.investigacion - .3, .85], [Dd.portapapeles(), 230, 150, t_.investigacion + .1, .85]];
      const it = items.map(([svg]) => G(s.st, svg)), pac = LARGA ? G(s.st, Dd.pacientes()) : null;
      const mon = items.map(() => Array.from({ length: 6 }, () => G(s.st, Dd.moneda(22))));
      const lbl = (LARGA ? ['Investigación', 'Pruebas', 'Publicidad'] : ['Investigación', 'Pruebas']).map(l => chip(s.st, l, 30, '#fff', '#2B1B5A'));
      return t => {
        const t0 = v[0][0], kc = pop(t, t0 + .1, .5), yC = -190;
        ap(cajaP, kc, 0, yC, 1, 2 * Math.sin(t * 2));
        tr(cajaP, 0, yC, kc * (1 + .05 * (LARGA ? pulso(t, t_.tanto, .5) : 0)), 2 * Math.sin(t * 2) + items.reduce((a, it2) => a + 5 * pulso(t, it2[3], .3), 0));
        ap(tag, pop(t, t0 + .35, .45), 150, yC - 120, 1 + (LARGA ? .25 * pulso(t, t_.tanto - .1, .5) : 0), 8 * Math.sin(t * 3));
        ap(preg, LARGA ? pop(t, t_.tanto - .2, .4) * (1 - prog(t, t_.original - .3, .3)) : 0, -230, yC - 70, 1, -10 + 6 * Math.sin(t * 4));
        items.forEach(([, x, y, ta, sc], i) => {
          const k = pop(t, ta, .45); ap(it[i], k, x, y, sc, 3 * Math.sin(t * 2 + i));
          if (i === 1 && pac) ap(pac, pop(t, ta + .35, .45), x, y + 215, .8);
          ap(lbl[i], pop(t, ta + .15, .4), x, y - (i === 1 ? 205 : 190) * sc);
          // monedas que salen de la caja hacia cada cosa
          mon[i].forEach((m, j) => { const u = prog(t, ta - .55 + j * .09, .55); if (u <= 0 || u >= 1) { op(m, 0); return; }
            op(m, 1); tr(m, lerp(60, x, u), lerp(yC - 60, y - 60, u) - 170 * Math.sin(Math.PI * u), 1 - .4 * u, u * 360); });
        });
        // burbujas del matraz y focos del espectacular
        for (const b of it[0].querySelectorAll('.burbuja')) b.setAttribute('transform', `translate(0 ${(-((t * 60 + +b.getAttribute('cx') * 3) % 80)).toFixed(1)})`);
        if (LARGA) it[2].querySelectorAll('.foco').forEach((f, i) => f.setAttribute('opacity', (Math.sin(t * 10 + i * 1.3) > 0 ? 1 : .35).toFixed(2)));
      };
    };

    // 3) La patente: nadie más lo puede fabricar… hasta que se vence y otros laboratorios lo hacen
    B.boveda = v => {
      setSeed(12); const s = nueva(Dd.fondo.boveda(W, H, rnd, CX, CY), v);
      const banda = G(s.st, Dd.banda(1240)), pastis = Array.from({ length: 9 }, () => G(s.st, `<g transform="scale(.36)">${Dd.pastilla('redonda')}</g><g transform="translate(30 -46)">${Dd.etiqueta('$', 44, 36)}</g>`));
      const vit = G(s.st, ''), ped = G(vit, Dd.pedestalVitrina()), mol = G(vit, Dd.molecula(1)), vidrio = G(vit, Dd.vitrina());
      const cand = G(s.st, ''), arcoC = G(cand, Dd.candadoArco()), cuerpoC = G(cand, Dd.candadoCuerpo());
      const cal = G(s.st, Dd.calendario()), num = cal.querySelector('.num'), vencio = G(s.st, `<rect x="-120" y="-40" width="240" height="80" rx="18" fill="${RED}" stroke="#fff" stroke-width="8"/>${txt('¡VENCIÓ!', 0, 4, 44, '#fff', 900)}`);
      const bases = [[-470, 330], [470, 330]], arms = [G(s.st, Dd.brazoRobot('#F28C28')), G(s.st, Dd.brazoRobot('#3D8BFD'))];
      const no = [G(s.st, tache(36)), G(s.st, tache(36))];
      const bolsa = LARGA ? G(s.st, `<path d="M-70,-40 C-90,0 -96,70 -60,90 L60,90 C96,70 90,0 70,-40Z" fill="${MOR}" stroke="${OL}" stroke-width="6"/><path d="M-50,-40 L-70,-70 L70,-70 L50,-40Z" fill="${MOR}" stroke="${OL}" stroke-width="6"/>${txt('$$$', 0, 30, 46, ORO, 900)}<g transform="translate(70 -60)">${tache(30)}</g>`) : null;
      const cg = LARGA ? G(s.st, `<g>${Dd.caja('generico', 170, 128)}</g><g transform="translate(110 -60)">${Dd.etiqueta('$', 70, 52, OK)}</g><path d="M-140,-150 L-140,-70 M-164,-96 L-140,-70 L-116,-96" fill="none" stroke="${OK}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>`) : null;
      const VX = 0, VY = -40, ultimo = LARGA ? t_.anos20 + .1 : t_.venceW;
      return t => {
        const t0 = v[0][0], kv = pop(t, t0 + .05, .5), abre = eIO(prog(t, t_.venceW + .1, .4)), sube = eIn(prog(t, t_.venceW + .4, .6));
        ap(vit, kv, VX, VY, .9);
        tr(vidrio, 0, -700 * sube); op(vidrio, 1 - sube); op(ped, 1 - prog(t, t_.venceW + .4, .4));
        tr(mol, 0, -20 + 10 * Math.sin(t * 2), 1, t * 20);
        // candado: se cierra con la patente y se abre cuando se vence
        { const k = pop(t, t_.patenteW - .15, .4), cae = eIn(prog(t, t_.venceW + .5, .6));
          ap(cand, k * (1 - cae * .3), VX, VY + 110 + 500 * cae, .95, 40 * cae);
          arcoC.setAttribute('transform', `translate(${(-28 + 28).toFixed(1)} ${(-26 * abre - 22 * (1 - prog(t, t_.patenteW - .15, .25))).toFixed(1)}) rotate(${(-35 * abre).toFixed(1)} -28 0)`); op(cand, k > .01 && cae < 1 ? 1 : 0); }
        // calendario: cuenta los años de la patente
        { const k = pop(t, t_.patenteW - .05, .4), n = Math.max(1, Math.min(20, Math.round(1 + 19 * eIO(prog(t, t_.patenteW + .1, ultimo - t_.patenteW - .1)))));
          num.textContent = n; num.setAttribute('fill', n === 20 ? RED : NAVY2); ap(cal, k, 360, -250, 1 + .12 * pulso(t, ultimo, .3), 4 * Math.sin(t * 2));
          ap(vencio, t < t_.venceW - .05 ? 0 : lerp(2, 1, eOut(prog(t, t_.venceW - .05, .2))), 360, -150, .9, -10); }
        // brazos de laboratorio: chocan con la vitrina mientras dura la patente; luego toman la fórmula
        const choque = t_.nadie + .25;
        arms.forEach((a, i) => {
          const d = i ? 1 : -1, [bx, by] = bases[i];
          const reposo = [d * 300, 60], vidrioP = [VX + d * 150, VY + 20], dentroP = [VX + d * 50, VY - 10], cinta = [d * 160, 250];
          let tgt = reposo, cierra = 0;
          const kIn = eOut(prog(t, t0 + .1, .5));
          if (t < t_.nadie - .3) tgt = reposo;
          else if (t < choque) tgt = [lerp(reposo[0], vidrioP[0], eIn(prog(t, t_.nadie - .3, choque - t_.nadie + .3))), lerp(reposo[1], vidrioP[1], eIn(prog(t, t_.nadie - .3, choque - t_.nadie + .3)))];
          else if (t < t_.venceW + .7) { const k = eOut(prog(t, choque, .45)); tgt = [lerp(vidrioP[0], reposo[0] + d * 40, k), lerp(vidrioP[1], reposo[1] + 30, k)]; }
          else if (t < t_.lab + .5) { const k = eIO(prog(t, t_.otros - .2, .55)); tgt = [lerp(reposo[0] + d * 40, dentroP[0], k), lerp(reposo[1] + 30, dentroP[1], k)]; cierra = prog(t, t_.lab, .2); }
          else { const k = eIO(prog(t, t_.lab + .5, .5)), w = Math.sin((t - t_.lab - 1) * 5); tgt = [lerp(dentroP[0], cinta[0] + d * 30 * w, k), lerp(dentroP[1], cinta[1] - 40 - 30 * Math.abs(w), k)]; cierra = 1 - .8 * k; }
          const [a1, a2, th] = Dd.ik(tgt[0] - bx, tgt[1] - by, -d);
          tr(a, bx, by + 400 * (1 - kIn)); op(a, kIn > .01 ? 1 : 0);
          a.querySelector('.s1').setAttribute('transform', `rotate(${a1.toFixed(1)})`);
          a.querySelector('.s2').setAttribute('transform', `translate(${Dd.BR_L1} 0) rotate(${a2.toFixed(1)})`);
          a.querySelector('.pinza').setAttribute('transform', `translate(${Dd.BR_L2} 0) rotate(${(th - a1 - a2).toFixed(1)})`);
          const g = 14 * cierra; for (const c of a.querySelectorAll('.dedoA,.dedoA2')) c.setAttribute('transform', `translate(0 ${g.toFixed(1)})`); for (const c of a.querySelectorAll('.dedoB,.dedoB2')) c.setAttribute('transform', `translate(0 ${(-g).toFixed(1)})`);
          ap(no[i], pop(t, choque, .35) * (1 - prog(t, choque + .9, .25)), vidrioP[0] + d * 10, vidrioP[1] - 80, 1);
        });
        // la fórmula ya es libre: salen pastillas genéricas por la banda
        const kb = eOut(prog(t, t_.lab + .2, .5)); op(banda, kb); tr(banda, 0, 300 + 200 * (1 - kb));
        banda.querySelector('.cinta').setAttribute('stroke-dashoffset', (-t * 120).toFixed(1));
        pastis.forEach((p, i) => { const ts = t_.lab + .7 + i * .38; if (t < ts) { op(p, 0); return; } const u = t - ts, dir = i % 2 ? 1 : -1, x = dir * (40 + u * 260);
          op(p, Math.abs(x) < 640 ? 1 : 0); tr(p, x, 278 - 30 * Math.max(0, 1 - u * 4), Math.min(1, u * 5)); });
        if (LARGA) { ap(bolsa, pop(t, t_.sinVolver - .1, .4) * (1 - prog(t, t_.cuestaMenos - .3, .3)), -380, -250, .9, -4);
          ap(cg, pop(t, t_.cuestaMenos - .15, .45), -360, -150, .95, 3 * Math.sin(t * 3)); }
        return { shake: t > choque && t < choque + .15 ? 7 : 0 };
      };
    };

    // 4) Las pruebas que lo comparan con el original
    B.pruebas = v => {
      setSeed(13); const s = nueva(Dd.fondo.lab(W, H), v);
      const banda = G(s.st, Dd.banda(1240)); tr(banda, 0, 205);
      G(s.st, `<rect x="250" y="160" width="170" height="45" rx="10" fill="#C9D3E3" stroke="${OL}" stroke-width="5"/>`);
      const cp = G(s.st, Dd.caja('patente', 170, 128)); tr(cp, 335, 160);
      const AXc = -110, arco = G(s.st, Dd.arco()); tr(arco, AXc, 0);
      const cg = G(s.st, Dd.caja('generico', 170, 128)), enl = G(s.st, ''), check = G(s.st, palomita(70));
      const lista = LARGA ? G(s.st, `<rect x="-220" y="-110" width="440" height="220" rx="22" fill="#fff" stroke="${OL}" stroke-width="6"/>${['Misma sustancia', 'Misma dosis', 'Igual en tu cuerpo'].map((l, i) => txt(l, -150, -62 + i * 62, 32, NAVY2, 800, 'start') + `<g class="pal" transform="translate(-180 ${-62 + i * 62})">${palomita(20)}</g>`).join('')}`) : null;
      const ojo = LARGA ? G(s.st, rotulo('¡Ojo!', 90, YE)) : null;
      const foco = arco.querySelector('.foco'), halo = arco.querySelector('.halo'), haz = arco.querySelector('.haz');
      const tIn = LARGA ? t_.demostrar - .2 : v[0][0] + .2, tOk = LARGA ? t_.originalP - .05 : t_.comparan + .15;
      return t => {
        banda.querySelector('.cinta').setAttribute('stroke-dashoffset', (-t * 100 * (t < tIn + 1.1 ? 1 : 0)).toFixed(1));
        const k = eIO(prog(t, tIn, 1.1)); tr(cg, lerp(-640, AXc, k), 205, 1);
        const escanea = t > tIn + 1 && t < tOk; op(haz, escanea ? 1 : 0); haz.setAttribute('transform', `translate(0 ${(170 * (.5 + .5 * Math.sin(t * 6))).toFixed(1)})`);
        const verde = t > tOk, c = verde ? OK : (t > tIn + 1 && Math.sin(t * 14) > 0 ? '#FFB020' : RED); foco.setAttribute('fill', c); halo.setAttribute('fill', c); halo.setAttribute('opacity', (verde ? .45 : .25).toFixed(2));
        // comparación: línea que une al genérico con el original
        const kl = prog(t, t_.comparan - .2, .35); if (kl > 0) { const x1 = AXc + 60, x2 = 335 - 90, y = 120;
          enl.innerHTML = `<path d="M${x1},${y} C${lerp(x1, x2, .3)},${y - 90} ${lerp(x1, x2, .7)},${y - 90} ${lerp(x1, x2, kl)},${y - 90 * Math.sin(Math.PI * Math.min(kl, .99))}" fill="none" stroke="${CIAN}" stroke-width="8" stroke-dasharray="18 12" stroke-dashoffset="${(-t * 60).toFixed(1)}" stroke-linecap="round"/>`; op(enl, 1); } else op(enl, 0);
        ap(check, pop(t, tOk + .1, .45), AXc, -350, 1, 0);
        if (LARGA) {
          ap(ojo, pop(t, t_.ojo - .15, .4) * (1 - prog(t, t_.demostrar - .2, .3)), AXc, -150, 1, -8 + 5 * Math.sin(t * 6));
          ap(lista, pop(t, t_.cuerpo - .35, .45), 330, -230, .9);
          lista.querySelectorAll('.pal').forEach((p, i) => { const kk = pop(t, t_.cuerpo + .1 + i * .3, .3); p.setAttribute('opacity', kk > .01 ? 1 : 0); p.setAttribute('transform', `translate(-180 ${-62 + i * 62}) scale(${kk.toFixed(3)})`); });
        }
      };
    };

    // 5) (sala) Cuánto medicamento llega a la sangre y en cuánto tiempo
    B.sangre = v => {
      setSeed(14); const s = nueva(Dd.fondo.sangre(W, H), v);
      const cel = Array.from({ length: 18 }, () => ({ e: G(s.b, Dd.globulo(18 + rnd() * 22)), x: rnd() * W, y: rnd() * H, v: 20 + rnd() * 40, ph: rnd() * 6 }));
      const tubos = [-210, 210].map(x => { const g = G(s.st, Dd.tubo('gnTubo')); tr(g, x, 40); return g; });
      const minis = ['generico', 'patente'].map((tp, i) => { const g = G(s.st, Dd.caja(tp, 130, 98)); return g; });
      const crono = G(s.st, Dd.cronometro()), linea = G(s.st, ''), aprox = chip(s.st, '≈ Prácticamente igual', 40, NAVY2, '#fff');
      return t => {
        cel.forEach(c => { const x = (c.x + c.v * t) % (W + 120) - 60; tr(c.e, x, c.y + 20 * Math.sin(t + c.ph), 1, t * 20 + c.ph * 60); });
        const nivel = (i) => { const u = eIO(prog(t, t_.cuanto - .1, t_.tiempo - t_.cuanto + .8)); return u * (i ? .74 : .72) + .02 * Math.sin(t * 3 + i) * u; };
        tubos.forEach((g, i) => { g.querySelector('.med').setAttribute('transform', `translate(0 ${(215 - 365 * nivel(i)).toFixed(1)})`); });
        minis.forEach((g, i) => ap(g, pop(t, v[0][0] + .2 + i * .15, .4), i ? 210 : -210, -215, 1));
        ap(crono, pop(t, t_.tiempo - .45, .4), 0, -10, .8);
        crono.querySelector('.aguja').setAttribute('transform', `rotate(${(Math.max(0, t - t_.tiempo + .45) * 300).toFixed(1)})`);
        const kl = prog(t, t_.practicamente - .1, .4); if (kl > 0) { const y = 40 + 215 - 365 * .73; linea.innerHTML = `<path d="M${-300},${y} L${lerp(-300, 300, kl)},${y}" stroke="#fff" stroke-width="7" stroke-dasharray="20 14"/>`; op(linea, 1); } else op(linea, 0);
        ap(aprox, pop(t, t_.igual - .25, .45), 0, -375, 1);
      };
    };

    // 6) (sala) El registro sanitario
    B.registro = v => {
      setSeed(15); const s = nueva(Dd.fondo.calma(W, H), v);
      const doc = G(s.st, Dd.documento()), sello = doc.querySelector('.sello');
      const cajas = ['generico', 'patente'].map(tp => G(s.st, Dd.caja(tp, 150, 112))), sellitos = [0, 1].map(() => G(s.st, palomita(30)));
      return t => {
        const t0 = v[0][0]; ap(doc, pop(t, t0 + .1, .45), 0, -20, .88, -2 + 2 * Math.sin(t * 2));
        cajas.forEach((c, i) => ap(c, pop(t, t_.registroI + .4 + i * .15, .4), i ? 380 : -380, 210, 1, i ? 4 : -4));
        const ks = t < t_.registroW + .1 ? 0 : lerp(2.2, 1, eOut(prog(t, t_.registroW + .1, .22))); sello.setAttribute('opacity', ks > 0 ? 1 : 0); sello.setAttribute('transform', `translate(56 128) rotate(-12) scale(${ks.toFixed(3)})`);
        sellitos.forEach((e, i) => ap(e, pop(t, t_.cofepris + .1 + i * .15, .35), i ? 430 : -330, 60, 1));
        return { shake: t > t_.registroW + .3 && t < t_.registroW + .42 ? 6 : 0 };
      };
    };

    // 7) Lo que cambia es lo de fuera: color, forma, (tamaño) y sabor
    B.fuera = v => {
      setSeed(16); const s = nueva(Dd.fondo.azul(W, H, rnd), v);
      const ped = [G(s.st, Dd.pedestal('Genérico', NAVY)), G(s.st, Dd.pedestal('Patente', MOR))]; tr(ped[0], -245, 290); tr(ped[1], 245, 290);
      const izq = G(s.st, ''), va = [G(izq, Dd.pastilla('redonda')), G(izq, Dd.pastilla('redonda', '#F7A8C8', '#E07AA6')), G(izq, Dd.pastilla('capsula', '#F7A8C8', '#FFFFFF'))];
      const der = G(s.st, Dd.pastilla('redonda')), mols = [G(s.st, Dd.molecula(.62)), G(s.st, Dd.molecula(.62))], igual = G(s.st, Dd.igual(84));
      const fresa = G(s.st, Dd.fresa()), lbls = (LARGA ? ['Color', 'Forma', 'Tamaño', 'Sabor'] : ['Color', 'Forma', 'Sabor']).map(l => chip(s.st, l, 38, NAVY2, YE));
      const tl = LARGA ? [t_.color, t_.forma, t_.tamano, t_.sabor] : [t_.color, t_.forma, t_.sabor];
      return t => {
        const t0 = v[0][0], k0 = pop(t, t0 + .1, .45);
        const fC = prog(t, t_.color - .1, .3), fF = prog(t, t_.forma - .1, .3), tam = LARGA ? 1 - .22 * eBack(prog(t, t_.tamano - .1, .35)) : 1;
        op(va[0], 1 - fC); op(va[1], fC * (1 - fF)); op(va[2], fF);
        const sq = 1 + .25 * pulso(t, t_.forma - .15, .35);
        ap(izq, k0, -245, 120 + 10 * Math.sin(t * 2.4), 1.15 * tam, 0); tr(izq, -245, 120 + 10 * Math.sin(t * 2.4), 0, 0, k0 * 1.15 * tam * sq, k0 * 1.15 * tam / sq);
        ap(der, k0, 245, 120 + 10 * Math.sin(t * 2.4 + 1), 1.15);
        mols.forEach((m, i) => ap(m, pop(t, t_.fuera - .3 + i * .1, .4), i ? 245 : -245, -140 + 8 * Math.sin(t * 3 + i), 1, t * 30));
        ap(igual, pop(t, t_.fuera + .1, .4), 0, -140, 1);
        ap(fresa, pop(t, t_.sabor - .1, .45), -60, 10 + 8 * Math.sin(t * 5), 1.2, -12 + 8 * Math.sin(t * 4));
        const n = lbls.length, sep = LARGA ? 250 : 270; lbls.forEach((e, i) => ap(e, pop(t, tl[i] - .1, .35), (i - (n - 1) / 2) * sep, -350, 1, 0));
      };
    };

    // 8) (sala) Si eres alérgico a algún ingrediente, revisa la etiqueta
    B.alergia = v => {
      setSeed(17); const s = nueva(Dd.fondo.calma(W, H), v);
      const card = G(s.st, Dd.ingredientes()), res = card.querySelector('.resalta'), lupa = G(s.st, Dd.lupa(70)), cj = G(s.st, Dd.caja('generico', 150, 112));
      const preg = chip(s.st, '¿Dudas? ¡Pregúntanos!', 44, '#fff', RED);
      return t => {
        const t0 = v[0][0]; ap(card, pop(t, t0 + .1, .45), -60, -60, 1, -1);
        ap(cj, pop(t, t0 + .3, .4), 390, 130, 1, 5);
        const u = prog(t, t_.alergico - .2, 1.6), lx = -60 + lerp(-150, 70, eIO(u)) + 30 * Math.sin(t * 3) * (1 - u), ly = -60 + lerp(-60, 50, eIO(u));
        ap(lupa, pop(t, t_.alergico - .4, .4), lx, ly, 1, 0);
        res.setAttribute('opacity', (.85 * prog(t, t_.etiquetaW - .4, .3)).toFixed(2));
        ap(preg, pop(t, t_.preguntanos - .2, .45), 0, 320, 1, -2);
      };
    };

    // 9) La misma medicina… sin pagar el apellido
    B.apellido = v => {
      setSeed(18); const s = nueva(Dd.fondo.farmacia(W, H, rnd), v);
      G(s.st, `<ellipse cx="0" cy="-60" rx="560" ry="420" fill="url(#gnFoco)"/>`); G(s.st, Dd.mostrador(140));
      const cj = [G(s.st, Dd.caja('generico')), G(s.st, Dd.caja('patente'))], mols = [G(s.st, Dd.molecula(.7)), G(s.st, Dd.molecula(.7))], igual = G(s.st, Dd.igual(92));
      const tarjeta = (w) => `<rect x="${-w / 2}" y="-48" width="${w}" height="96" rx="16" fill="#fff" stroke="${OL}" stroke-width="6"/>`;
      const pG = G(s.st, tarjeta(150) + txt('$', 0, 4, 64, NAVY2, 900)), pP = G(s.st, tarjeta(230) + txt('$', -58, 4, 64, NAVY2, 900) + txt('+', -10, 2, 46, '#9AA6B8', 900));
      const ape = G(s.st, `<rect x="-62" y="-40" width="124" height="80" rx="14" fill="${MOR}" stroke="${OL}" stroke-width="5"/>${txt('$$', 0, -4, 50, ORO, 900)}${txt('apellido', 0, 26, 20, '#fff', 800)}`);
      const brillo = G(s.st, destellos(8, 120));
      return t => {
        const t0 = v[0][0];
        cj.forEach((c, i) => ap(c, pop(t, t0 + .1 + i * .12, .45), i ? 240 : -240, 140, 1, 0));
        mols.forEach((m, i) => ap(m, pop(t, t_.mismaM - .2 + i * .08, .45), i ? 240 : -240, -235 + 8 * Math.sin(t * 3 + i), 1, t * 25));
        ap(igual, pop(t, t_.medicina - .1, .4), 0, -235, 1);
        ap(pG, pop(t, t0 + .3, .4), -240, 250, 1); ap(pP, pop(t, t0 + .42, .4), 240, 250, 1);
        // el apellido sale volando
        { const k0 = pop(t, t0 + .5, .4), u = prog(t, t_.apellido - .1, .9);
          if (u <= 0) ap(ape, k0, 240 + 55, 250, 1, 6 * Math.sin(t * 4) * pulso(t, t_.sin, .6));
          else { op(ape, u < 1 ? 1 : 0); tr(ape, 295 + 260 * u, 250 - 520 * u + 900 * u * u, 1 - .3 * u, 400 * u); } }
        { const k = pop(t, t_.apellido + .35, .45); ap(brillo, k * (1 - prog(t, t_.apellido + 1.6, .3)), 240, 250, .8, t * 30); }
      };
    };

    // 10) (sala) No cambies ni suspendas un tratamiento por tu cuenta; pregúntale a tu médico
    B.consejo = v => {
      setSeed(19); const s = nueva(Dd.fondo.calma(W, H), v);
      const rec = G(s.st, Dd.receta()), cambio = G(s.st, `<g transform="translate(-60 0) scale(.42)">${Dd.pastilla('redonda')}</g><g transform="translate(60 0) scale(.42)">${Dd.pastilla('capsula', '#F7A8C8', '#fff')}</g><g transform="translate(0 -10) scale(.9)">${Dd.flechasCambio()}</g><g transform="translate(70 -80)">${tache(38)}</g>`);
      const est = G(s.st, Dd.estetoscopio()), cj = G(s.st, `${Dd.caja('generico', 130, 98)}<g transform="translate(40 -170)"><path d="M-50,-40 L50,-40 C64,-40 70,-30 70,-18 L70,18 C70,30 64,40 50,40 L-10,40 L-30,62 L-26,40 L-50,40 C-64,40 -70,30 -70,18 L-70,-18 C-70,-30 -64,-40 -50,-40Z" fill="#fff" stroke="${OL}" stroke-width="5"/>${txt('?', 0, 2, 56, RED, 900)}</g>`);
      const ch = chip(s.st, 'Pregúntale a tu médico', 44, '#fff', NAVY);
      return t => {
        const t0 = v[0][0]; ap(rec, pop(t, t0 + .1, .45), 0, -40, .85, -2);
        ap(cambio, pop(t, t_.cambies - .15, .45), -390, -60, 1, 4 * Math.sin(t * 3));
        ap(est, pop(t, t_.preguntale - .2, .45), 380, -150, 1, 6 * Math.sin(t * 2));
        ap(cj, pop(t, t_.generico3 - .15, .45), 380, 210, 1, 0);
        ap(ch, pop(t, t_.preguntale - .1, .45), 0, 330, 1, -1);
      };
    };

    // 11) En Farmacias 24 Horas encuentras medicamento genérico
    B.farmacia = v => {
      setSeed(20); const s = nueva(Dd.fondo.farmacia(W, H, rnd), v);
      G(s.st, `<ellipse cx="0" cy="-40" rx="560" ry="420" fill="url(#gnFoco)"/>`);
      const est = G(s.st, Dd.estanteGenericos()), cjs = [...est.querySelectorAll('.cj')], letrero = est.querySelector('.letrero');
      const b24 = LARGA ? G(s.st, `<circle r="92" fill="${NAVY}" stroke="#fff" stroke-width="10"/>${txt('24 h', 0, 4, 64, '#fff', 900)}<g transform="translate(-62 -62)">${destellos(5, 0)}</g>`) : null;
      const ch = LARGA ? chip(s.st, '¡Pregunta por el tuyo!', 38, NAVY2, YE) : null;
      return t => {
        const t0 = v[0][0]; ap(est, eBack(prog(t, t0 + .05, .5)), F(-120, 0), F(60, 50), F(.72, .95), 0);
        cjs.forEach((c, i) => { const k = pop(t, t_.encuentras - .3 + i * .07, .35); c.setAttribute('opacity', k > .01 ? 1 : 0); const m = c.getAttribute('transform').match(/translate\(([-\d.]+) ([-\d.]+)\)/); c.setAttribute('transform', `translate(${m[1]} ${m[2]}) scale(${(.6 * k).toFixed(3)})`); });
        letrero.setAttribute('transform', `translate(0 ${(-6 * Math.abs(Math.sin(t * 3))).toFixed(1)}) rotate(${(3 * pulso(t, t_.generico2 - .1, .6) * Math.sin(t * 20)).toFixed(2)})`);
        if (LARGA) { ap(b24, pop(t, t_.cualquiera - .15, .45), F(420, 380), F(-230, -300), 1, 8 * Math.sin(t * 2)); ap(ch, pop(t, t_.preguntaF - .15, .45), F(420, 0), F(140, 360), 1, -4); }
      };
    };

    // 12) Cierre: logo, ¡estamos contigo! y consulta a tu médico
    B.cierre = v => {
      setSeed(21); const s = nueva(Dd.fondo.calma(W, H), v);
      const part = Array.from({ length: 26 }, () => ({ e: G(s.b, `<circle r="${(3 + rnd() * 6).toFixed(1)}" fill="#fff" opacity="${(.2 + rnd() * .4).toFixed(2)}"/>`), x: rnd() * W, y: rnd() * H, v: 20 + rnd() * 40, ph: rnd() * 6 }));
      const logo = G(s.st, `<rect x="-300" y="-140" width="600" height="280" rx="40" fill="#fff" stroke="${NAVY2}" stroke-width="6"/><image href="${LOGO}" x="-250" y="-110" width="500" height="219"/>`);
      const contigo = G(s.st, rotulo('¡Estamos contigo!', 92, YE, 16)), med = chip(s.st, 'Consulta a tu médico', 46, '#fff', RED), gen = chip(s.st, 'Medicamento genérico, las 24 horas', 36, NAVY2, '#fff');
      return t => {
        part.forEach(p => { const y = ((p.y - p.v * t) % (H + 40) + H + 40) % (H + 40) - 20; tr(p.e, p.x + 12 * Math.sin(t * .7 + p.ph), y); });
        const t0 = v[0][0]; ap(logo, pop(t, t0 + .1, .5), 0, -190 + 6 * Math.sin(t * 1.8), .95);
        ap(med, pop(t, t_.consulta - .15, .4), 0, 0, 1);
        ap(contigo, pop(t, t_.estamos - .15, .45), 0, 140, .9 * (1 + .05 * pulso(t, t_.contigo, .4)), -3 + 2 * Math.sin(t * 2));
        ap(gen, pop(t, t0 + .45, .4), 0, 270, 1);
      };
    };

    // ---------- Ania ----------
    let A, SA;
    function aniaRedes(t) {
      const p = { t, ojos: eyesAt(t), boca: bocaAt(t) };
      p.izq = brazo(t, [[0, 'abajo'], [t_.cuesta - .25, 'explica'], [t_.donde - .2, 'pensar'], [t_.dentro - .1, 'cadera'], [t_.xray - .15, 'explica'], [t_.patenteI - .1, 'abajo'], [t_.investigacion - .25, 'explica'],
        [t_.nadie - .25, 'cadera'], [t_.venceW - .2, 'explica'], [t_.pruebasI - .1, 'abajo'], [t_.comparan - .2, 'pulgar'], [t_.fueraI, 'abajo'], [t_.apellidoI - .1, 'cadera'], [t_.farmaciaI - .1, 'bolsa'], [t_.cierreI - .1, 'abajo'], [t_.estamos - .2, 'saludo']]);
      p.der = brazo(t, [[0, 'abajo'], [t_.medicamento - .2, PRES], [t_.donde - .2, 'abajo'], [t_.notruco - .3, NO], [t_.xray - .15, SEN], [t_.cantidad + .5, 'abajo'], [t_.patenteW - .25, PRES], [t_.nadie - .25, NO], [t_.hacer + .3, 'abajo'],
        [t_.otros - .2, PRES], [t_.generico - .2, SEN], [t_.originalP + .3, 'abajo'], [t_.color - .15, UNO], [t_.forma - .15, DOS], [t_.sabor - .15, TRES], [t_.apellidoI - .1, SUAVE], [t_.apellido - .25, 'pulgar'],
        [t_.farmaciaI - .1, PRES], [t_.cierreI - .1, 'abajo'], [t_.consulta - .2, 'explica'], [t_.estamos - .2, 'cadera']]);
      const no = (t > t_.notruco - .1 && t < t_.xray - .3) || (t > t_.nadie - .05 && t < t_.hacer + .2);
      p.wigD = no ? 12 * Math.sin(t * 22) : 0; p.wigI = t > t_.estamos ? 13 * Math.sin(t * 15) : 0;
      p.tilt = t > t_.donde - .1 && t < t_.dentro - .2 ? -7 : t > t_.apellido - .2 && t < t_.farmaciaI ? 6 : 0;
      p.enfasis = Math.min(1, [t_.menos, t_.truco, t_.notruco, t_.misma, t_.investigacion, t_.nadie, t_.venceW, t_.comparan, t_.color, t_.forma, t_.sabor, t_.apellido, t_.generico2, t_.estamos].filter(Boolean).reduce((a, w) => a + pulso(t, w - .05, .4), 0));
      if (t > t_.apellido + .3 && t < t_.apellido + .75) p.ojos = 'guino';
      if (t > t_.estamos - .05 && t < t_.estamos + .35) p.ojos = 'cerrados';
      if (t > t_.notruco - .1 && t < t_.notruco + .6) p.orejas = 7;
      if (t > t_.donde && t < t_.dentro - .2) p.orejas = -5;
      A.pose(p).place(AX, AY, ASC);
    }
    function aniaSala(t) {
      const p = { t, ojos: eyesAt(t), boca: bocaAt(t) };
      p.izq = brazo(t, [[0, 'abajo'], [t_.cuesta - .25, 'explica'], [t_.donde - .2, 'pensar'], [t_.rodrigoI, 'abajo'], [t_.lleva - .2, 'cadera'], [t_.dentro - .1, 'abajo'], [t_.xray - .15, 'explica'], [t_.cantidad + .2, 'abajo'],
        [t_.tanto - .3, 'pensar'], [t_.original - .2, 'abajo'], [t_.investigacion - .25, 'explica'], [t_.patenteI, 'abajo'], [t_.nadie - .2, 'cadera'], [t_.venceW - .2, 'explica'], [t_.cuestaMenos - .2, 'pulgar'],
        [t_.pruebasI, 'cadera'], [t_.demostrar - .1, 'explica'], [t_.sangreI, 'abajo'], [t_.practicamente - .2, 'pulgar'], [t_.registroI, 'explica'], [t_.fueraI, 'abajo'], [t_.alergiaI, 'explica'], [t_.apellidoI, 'cadera'],
        [t_.animoI - .2, 'celebra'], [t_.consejoI, 'abajo'], [t_.cambies - .2, 'explica'], [t_.farmaciaI - .1, 'bolsa'], [t_.cierreI - .1, 'abajo'], [t_.estamos - .2, 'saludo']]);
      p.der = brazo(t, [[0, 'abajo'], [t_.medicamento - .2, PRES], [t_.donde - .2, 'abajo'], [t_.pregunta - .2, PRES], [t_.lleva - .3, 'abajo'], [t_.notruco - .3, NO], [t_.xray - .15, SEN], [t_.activa - .2, UNO], [Tw('dentro', 'cantidad') - .2, DOS], [t_.toma - .2, TRES],
        [t_.porqueI + .4, 'abajo'], [t_.investigacion - .25, UNO], [t_.pacientes - .3, DOS], [t_.publicidad - .25, TRES], [t_.patenteI, PRES], [t_.nadie - .25, NO], [t_.fabricar + .4, 'abajo'], [t_.otros - .2, PRES], [t_.sinVolver - .2, 'abajo'],
        [t_.ojo - .2, 'senalar'], [t_.comparan - .2, PRES], [t_.cuanto - .2, SEN], [t_.tiempo + .3, 'abajo'], [t_.registroW - .2, PRES], [t_.fueraI, 'abajo'], [t_.color - .15, UNO], [t_.forma - .15, DOS], [t_.tamano - .15, TRES], [t_.sabor - .15, CUATRO],
        [t_.alergiaI + .2, PRES], [t_.apellidoI, SUAVE], [t_.apellido - .25, 'pulgar'], [t_.animoI - .2, PRES], [t_.consejoI, NO], [t_.preguntale - .2, PRES], [t_.farmaciaI - .1, PRES], [t_.cierreI - .1, 'abajo'], [t_.consulta - .2, 'explica'], [t_.estamos - .2, 'cadera']]);
      const no = (t > t_.notruco - .1 && t < t_.xray - .3) || (t > t_.nadie - .05 && t < t_.fabricar + .3) || (t > t_.consejoI + .1 && t < t_.cuenta_ + .1);
      p.wigD = no ? 12 * Math.sin(t * 22) : 0; p.wigI = t > t_.estamos || (t > t_.animoI && t < t_.consejoI - .2) ? 13 * Math.sin(t * 15) : 0;
      p.tilt = (t > t_.donde - .1 && t < t_.rodrigoI) || (t > t_.tanto - .2 && t < t_.original - .2) ? -7 : (t > t_.lleva && t < t_.dentro) || (t > t_.apellido - .2 && t < t_.consejoI) ? 6 : 0;
      p.enfasis = Math.min(1, [t_.menos, t_.truco, t_.cara, t_.notruco, t_.sustancia, t_.tanto, t_.investigacion, t_.pacientes, t_.publicidad, t_.anos20, t_.nadie, t_.venceW, t_.cuestaMenos, t_.ojo, t_.igual, t_.cofepris,
        t_.color, t_.forma, t_.tamano, t_.sabor, t_.apellido, t_.animo, t_.receta, t_.generico2, t_.estamos].filter(Boolean).reduce((a, w) => a + pulso(t, w - .05, .4), 0));
      if ((t > t_.apellido + .3 && t < t_.apellido + .75) || (t > t_.acaso + .2 && t < t_.acaso + .6)) p.ojos = 'guino';
      if ((t > t_.estamos - .05 && t < t_.estamos + .35) || (t > t_.animo - .1 && t < t_.animo + .4) || (t > t_.cara && t < t_.cara + .4)) p.ojos = 'cerrados';
      if (t > t_.notruco - .1 && t < t_.notruco + .6) p.orejas = 7;
      if ((t > t_.donde && t < t_.rodrigoI) || (t > t_.tanto && t < t_.original - .2)) p.orejas = -5;
      A.pose(p).place(AX, AY, ASC);
    }

    // ---------- armado ----------
    const MARCO = .32;   // duración de la entrada de cada escena
    let PASOS = [];
    function build() {
      tiempos();
      if (LARGA) t_.cuenta_ = Tw('consejo', 'cuenta');
      // subtítulos y leyenda acomodados a este formato (Ania a un lado o abajo)
      Object.assign($('subs').style, V ? { top: '1078px', width: '1000px', left: '40px', fontSize: '60px' } : { top: '866px', width: '1180px', left: '700px', fontSize: '56px' });
      if (V) Object.assign($('legal').style, { top: '1752px', left: '60px', width: '960px', fontSize: '25px', padding: '10px 16px' });
      const defs = document.createElementNS(NS, 'svg'); defs.setAttribute('width', 0); defs.setAttribute('height', 0); defs.style.position = 'absolute';
      defs.innerHTML = Dd.defs(W, H, CX, CY); $('stage').insertBefore(defs, $('stage').firstChild);
      const E = LARGA ? [
        ['balanza', [[0, t_.rodrigoI - .2], [t_.dentro - .2, t_.porqueI - .2]]], ['rodrigo', [[t_.rodrigoI - .2, t_.dentro - .2], [t_.animoI - .3, t_.consejoI - .2]]],
        ['invest', [[t_.porqueI - .2, t_.patenteI - .15]]], ['boveda', [[t_.patenteI - .15, t_.pruebasI - .15]]], ['pruebas', [[t_.pruebasI - .15, t_.sangreI - .15]]], ['sangre', [[t_.sangreI - .15, t_.registroI - .15]]],
        ['registro', [[t_.registroI - .15, t_.fueraI - .2]]], ['fuera', [[t_.fueraI - .2, t_.alergiaI - .15]]], ['alergia', [[t_.alergiaI - .15, t_.apellidoI - .2]]], ['apellido', [[t_.apellidoI - .2, t_.animoI - .3]]],
        ['consejo', [[t_.consejoI - .2, t_.farmaciaI - .15]]], ['farmacia', [[t_.farmaciaI - .15, t_.cierreI - .15]]], ['cierre', [[t_.cierreI - .15, DUR + 5]]]
      ] : [
        ['balanza', [[0, t_.patenteI - .2]]], ['invest', [[t_.patenteI - .2, t_.mientras - .15]]], ['boveda', [[t_.mientras - .15, t_.pruebasI - .15]]], ['pruebas', [[t_.pruebasI - .15, t_.fueraI - .2]]],
        ['fuera', [[t_.fueraI - .2, t_.apellidoI - .2]]], ['apellido', [[t_.apellidoI - .2, t_.farmaciaI - .15]]], ['farmacia', [[t_.farmaciaI - .15, t_.cierreI - .15]]], ['cierre', [[t_.cierreI - .15, DUR + 5]]]
      ];
      PASOS = E.map(([n, v]) => { const f = B[n](v); const s = ESC[ESC.length - 1]; return { n, v, f, s }; });
      SA = scene(); SA.fd.style.zIndex = 9999; A = Ania(G(SA.f, ''), { sprites: SPR });
    }
    function frame(t) {
      let shake = 0;
      for (const P of PASOS) {
        const w = P.v.find(([a, b]) => t >= a - .02 && t < b + MARCO + .05); if (!w) continue;
        const k = eOut(prog(t, w[0], MARCO)), z = P.v[0][0] < .1 && w === P.v[0] ? 1 : 1.07 - .07 * k;
        P.s.bd.style.zIndex = P.s.fd.style.zIndex = String(Math.round(w[0] * 10) + 1);
        show(P.s, w[0] < .1 ? 1 : k, cam(z));
        const r = P.f(t) || {}; shake = Math.max(shake, r.shake || 0);
      }
      show(SA, 1); (LARGA ? aniaSala : aniaRedes)(t);
      // sin recuadro de texto legal (pedido del cliente, 4 dic): «Consulta a tu médico» va en la voz y en el cierre
      return { shake, logo: 1 - prog(t, t_.cierreI - .15, .3), legal: 0, subs: t < DUR - .2 };
    }
    return { build, frame };
  };
})();
