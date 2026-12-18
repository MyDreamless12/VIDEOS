// Video «¿Antibiótico para la gripa?»: escenas y actuación para las dos versiones.
//   redes: corta, vertical 9:16.   sala: larga, horizontal 16:9 (pantallas de las salas de espera).
// Uso en animacion/index.html: arrancar(M => Antibioticos(M, 'redes' | 'sala')). Dibujos en dibujos.js (AbDib) y en
// presion/comun/dibujos.js (PrDib), diabetes/comun/dibujos.js (DiDib), truenos/comun/dibujos.js (TrDib), genericos/comun/dibujos.js (GenDib)
// y nocturno/comun/noche.js (Noche). Elenco de los mitos de salud: Ania explica; el señor Rodrigo y doña Lupita, de apoyo (regla 18).
(() => {
  window.Antibioticos = (M, VER) => {
    const { $, V, W, H, F, NS, cl, lerp, prog, eOut, eIn, eIO, eBack, pop, T: Tw, inicio, setSeed, rnd, G, tr, op, txt, pill, scene, show, eyesAt, bocaAt, mouthAt } = M;
    const A_ = AbDib, P = PrDib, D = DiDib, TD = TrDib, GD = GenDib, N = Noche, { OL, NAVY, NAVY2, RED, YE, OK, AZUL } = A_;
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
    const ALTO = `<path d="${Array.from({ length: 8 }, (_, i) => { const a = Math.PI / 8 + i * Math.PI / 4; return `${i ? 'L' : 'M'}${(Math.cos(a) * 150).toFixed(1)},${(Math.sin(a) * 150).toFixed(1)}`; }).join('')}Z" fill="${RED}" stroke="#fff" stroke-width="12"/>${txt('¡ALTO!', 0, 6, 74, '#fff', 900)}`;
    // un ícono con su etiqueta abajo (y, si se pide, tache o palomita)
    const item = (parent, k, lineas, marca, dy = 125) => { const g = G(parent, ''); G(g, A_.icono(k)); G(g, `<g transform="translate(0 ${dy})">${D.etiqueta(lineas, 30)}</g>${marca ? `<g transform="translate(58 -58)">${marca === 'no' ? tache(24) : palomita(24)}</g>` : ''}`); return g; };
    // la bacteria cambia de cara: viva o «muerta» (ojos de tache y grietas)
    const muere = (b, k) => { b.querySelector('.ojos').setAttribute('opacity', (1 - k).toFixed(2)); b.querySelector('.ojosX').setAttribute('opacity', k.toFixed(2)); b.querySelector('.grietas').setAttribute('opacity', k.toFixed(2)); };

    // ---------- tiempos ----------
    const t_ = {};
    function tiempos() {
      const S = (esc, w, n) => Tw(esc, w, n);
      Object.assign(t_, { vieja: S('rodrigo', 'vieja'), pastillasR: S('rodrigo', 'pastillas'), compadreR: S('rodrigo', 'compadre'), lupitaI: inicio('lupita'), antibioticosL: S('lupita', 'antibioticos'), curan: S('lupita', 'curan'),
        ganchoI: inicio('gancho'), alto: S('gancho', 'alto'), gripaG: S('gancho', 'gripa'), sirve: S('gancho', 'sirve'),
        insecticida: S(LARGA ? 'pared' : 'raton', 'insecticida'), raton: S(LARGA ? 'pared' : 'raton', 'raton'), cosquillas: S(LARGA ? 'pared' : 'raton', 'cosquillas'),
        resisteI: inicio('resiste'), servir: S('resiste', 'servir'), lupita2I: inicio('lupita2'), caldito: S('lupita2', 'caldito'),
        farmaciaI: inicio('farmacia'), recetaF: S('farmacia', 'receta'), medicoF: S('farmacia', 'medico'), cierreI: inicio('cierre'), estamos: S('cierre', 'estamos') });
      // el estornudo: la toma del señor Rodrigo empieza con «¡Ah… CHÚ!» (el golpe, ~0.55 s después del inicio)
      t_.achu = t_.vieja - 1.05;
      if (!LARGA) Object.assign(t_, { virusI: inicio('virus'), gripaV: S('virus', 'gripa'), resfriado: S('virus', 'resfriado'), virusW: S('virus', 'virus'), antibioticosV: S('virus', 'antibioticos'), matan: S('virus', 'matan'),
        ratonI: inicio('raton'), necesidad: S('resiste', 'necesidad'), aprenden: S('resiste', 'aprenden'), resistir: S('resiste', 'resistirlos'), dia: S('resiste', 'dia'),
        caldoI: inicio('caldo'), descanso: S('caldo', 'descanso'), liquido: S('caldo', 'liquido'), pastillasC: S('caldo', 'pastillas'), regresa: S('caldo', 'regresa'),
        medicoI: inicio('medico'), mejoras: S('medico', 'mejoras'), medicoW: S('medico', 'medico'), sabe: S('medico', 'sabe') });
      else Object.assign(t_, { mucha: S('gancho', 'mucha'), microbiosI: inicio('microbios'), dos: S('microbios', 'dos'), bacteriasM: S('microbios', 'bacterias'), celula: S('microbios', 'celula'), virusM: S('microbios', 'virus'),
        meten: S('microbios', 'meten'), gripaM: S('microbios', 'gripa'), causan: S('microbios', 'causan'),
        paredI: inicio('pared'), atacan: S('pared', 'atacan'), pared: S('pared', 'pared'), virusP: S('pared', 'virus'), ratonI: S('pared', 'es'),
        danosI: inicio('danos'), gratis: S('danos', 'gratis'), rapido: S('danos', 'rapido'), diarrea: S('danos', 'diarrea'), alergia: S('danos', 'alergia'), buenas: S('danos', 'buenas'),
        sobreviven: S('resiste', 'sobreviven'), resistir: S('resiste', 'resistirlo'), superb: S('resiste', 'superbacterias'),
        flemingI: inicio('fleming'), fleming: S('fleming', 'fleming'), penicilina: S('fleming', 'penicilina'), a1945: S('fleming', '1945'), a2019: S('fleming', '2019'), millon: S('fleming', 'millon'),
        leyI: inicio('ley'), a2010: S('ley', '2010'), cuatro: S('ley', '4'), cambio: S('ley', 'cambio'), hoy: S('ley', 'hoy'), sella: S('ley', 'sella'),
        reglasI: inicio('reglas'), horas: S('reglas', 'horas'), terminar: S('reglas', 'terminar'), nunca: S('reglas', 'nunca'),
        cuidateI: inicio('cuidate'), descanso: S('cuidate', 'descanso'), liquido: S('cuidate', 'liquido'), medicoC: S('cuidate', 'medico'), semana: S('cuidate', 'semana'),
        alarmaI: inicio('alarma'), aire: S('alarma', 'aire'), fiebre: S('alarma', 'fiebre'), diez: S('alarma', '10'), empeoras: S('alarma', 'empeoras'),
        rodrigo2I: inicio('rodrigo2'), regresaI: inicio('regresa'), regresa: S('regresa', 'regresa'), tampoco: S('regresa', 'tampoco') });
      t_.salas = [[0, t_.ganchoI - .25], [t_.lupita2I - .3, LARGA ? t_.farmaciaI - .2 : t_.caldoI - .2]];
    }
    const enSala = t => t_.salas.some(([a, b]) => t >= a && t < b + .3);

    // ---------- escenas ----------
    const ESC = [];
    function nueva(fondoSvg, ventanas) { const s = scene(); G(s.b, fondoSvg); s.st = G(s.b, '', { transform: `translate(${CX} ${CY}) scale(${SC})` }); s.ventanas = ventanas; ESC.push(s); return s; }
    const B = {};

    // 1) La sala: el señor Rodrigo, con gripa, estornuda y presume las pastillas del compadre; doña Lupita aplaude.
    //    Al final: cobija, gorro y caldito de pollo (en la larga, «¿y las pastillas del compadre?» y la caja se va de regreso)
    B.sala = v => {
      const piso = F(900, 1380), s = nueva(TD.fondoSala(W, H, piso), v);
      G(s.b, `<g transform="translate(${F(1560, 860)} ${F(330, 600)}) scale(${F(1, .7)})">${TD.ventana()}</g><g transform="translate(${F(760, 160)} ${F(300, 760)}) scale(${F(1, .8)})">${TD.cuadro()}</g>`);
      const capa = G(s.b, ''), sillA = G(capa, TD.sillonAtras()), coj = G(capa, TD.sillonCojin()), rg = G(capa, ''), R = Rodrigo(rg), sillF = G(capa, TD.sillonBrazos()), cob = G(capa, A_.cobija()), lg = G(capa, ''), L = Persona(lg, 'lupita');
      const nariz = G(s.b, A_.narizRoja()), pan = G(s.b, A_.panuelo()), achu = G(s.b, TD.estallido('¡ACHÚ!', 90, YE, RED)), got = G(s.b, A_.gotitas());
      const caja = G(s.b, A_.caja()), caldo = G(s.b, A_.caldo()), vapor = caldo.querySelector('.vapor'), signos = G(s.b, rotulo('¿?', 90, RED));
      const flecha = LARGA ? chip(s.b, '¡De regreso al compadre!', 36, NAVY2, YE) : null;
      const RB = []; { let b = 1.3, k = 0; while (b < 200) { RB.push(b); b += 2.5 + (k++ * .9) % 1.4; } }
      const parp = (t, base) => { if (base !== 'abiertos') return base; for (const b of RB) { const k = Math.round((t - b) * 30); if (k >= 0 && k <= 3) return k === 0 || k === 3 ? 'medio' : 'cerrados'; } return base; };
      return t => {
        const final = t > t_.lupita2I - .5, conAnia = !V && final;
        const sx = conAnia ? 1480 : F(1250, 720), sy = piso + F(-110, 50), ss = F(conAnia ? .5 : .58, .66), SK = ss * 1.9, k = ss / .5;
        const lx = conAnia ? 1010 : F(560, 290), ly = piso + F(100, 80), ls = F(conAnia ? .56 : .64, .76), kl = ls / .76;
        tr(sillA, sx, sy - 10, SK); tr(coj, sx, sy - 10, SK); tr(sillF, sx, sy - 10, SK);
        // el estornudo: se echa para atrás («Ah…») y luego para adelante («¡CHÚ!»)
        const antes = t > t_.achu - .45 && t < t_.achu, golpe = pulso(t, t_.achu - .05, .5);
        const habR = habla('rodrigo', t) && t > t_.achu + .35, feliz = !final && t > t_.vieja - .2;
        const conCaja = (!final && t > t_.pastillasR - .3) || (LARGA && final && t > t_.rodrigo2I - .4 && t < t_.regresa + .1);
        const duda = LARGA && final && t > t_.rodrigo2I - .4;
        R.pose({ ojos: antes ? 'medio' : golpe > .1 ? 'cerrados' : feliz ? (habR ? 'abiertos' : 'feliz') : final ? (duda ? 'abiertos' : 'medio') : parp(t, 'abiertos'),
          cejas: antes ? 'arriba' : golpe > .1 ? 'dolor' : duda ? 'duda' : final ? 'dolor' : 'normal', boca: antes ? 'o' : golpe > .1 ? 'grito' : final && !habR ? 'ondulada' : 'cerrada',
          habla: habR ? mouthAt(t) : 0, pIzq: 'sentado', pDer: 'sentado', sombra: false, gorro: true,
          tilt: antes ? -12 * prog(t, t_.achu - .45, .4) : golpe > 0 ? 14 * golpe : habR ? 5 * Math.sin(t * 3) : 0,
          izq: golpe > .1 || antes ? [100, 72, 'abierta', 182] : final ? 'abajo' : [60, -60, 'abierta', 60],
          der: conCaja ? (final ? [96, 40, 'tarjeta', 0] : [150, 20, 'tarjeta', 172]) : 'abajo' }).placeC(sx, sy - 10 + 30 * SK, ss);
        // nariz roja, pañuelo y el «¡ACHÚ!»
        const nz = R.cabeza(350, 312); ap(nariz, 1, nz.x, nz.y, k * 1.14 * .5);
        const mi = R.mano(0, 0, 30); ap(pan, !final && !(golpe > .1 || antes) ? 1 : 0, mi.x, mi.y - 10 * k, k * .55);
        ap(achu, golpe > .02 ? .5 + .5 * golpe : 0, nz.x - 170 * k, nz.y - 150 * k, k * .9, -10);
        const kg = prog(t, t_.achu - .05, .5); ap(got, kg > 0 && kg < 1 ? 1 : 0, nz.x - (30 + 120 * kg) * k, nz.y + 20 * k, k * .6 * (1 - .3 * kg), 180);
        // la caja del compadre; en la larga, se va de regreso con «¡Se las regresa!»
        const md = R.mano(1, 0, 20), vuela = LARGA && final ? eIn(prog(t, t_.regresa, .7)) : 0;
        ap(caja, conCaja || vuela > 0 && vuela < 1 ? 1 : 0, lerp(md.x, W + 200, vuela), lerp(md.y - 40 * k, md.y - 300 * k, vuela), k * .55 * (1 + .15 * pulso(t, t_.pastillasR - .1, .4)), final ? 720 * vuela : -8);
        if (LARGA) ap(flecha, final ? pop(t, t_.regresa + .2, .4) * (1 - prog(t, t_.farmaciaI - .6, .3)) : 0, sx, sy - 330 * k, k * .8);
        ap(signos, duda && t < t_.regresa ? pop(t, t_.rodrigo2I - .3, .35) : 0, R.cabeza().x + 120 * k, R.cabeza().y - 70 * k, k * .7, 10 * Math.sin(t * 8));
        // la cobija (al final)
        op(cob, final ? 1 : 0); if (final) tr(cob, sx, sy + 70 * SK, SK * .55);
        // doña Lupita: aplaude «¡Ándale!»; al final trae el caldito
        const habL = habla('lupita', t), aplaude = !final && t > t_.lupitaI - .1;
        L.pose({ ojos: aplaude && habL ? 'feliz' : parp(t, 'abiertos'), cejas: aplaude ? 'alegre' : final ? 'arriba' : 'normal', boca: !habL && aplaude ? 'sonrisa' : 'cerrada', habla: habL ? mouthAt(t) : 0,
          izq: final ? 'mostrar' : aplaude ? [40 + 10 * Math.sin(t * 9), -110, 'abierta', 150] : 'abajo', der: final ? 'mostrar' : aplaude ? 'explica' : 'abajo', tilt: habL ? 5 * Math.sin(t * 4) : -3 }).place(lx, ly, ls);
        const m0 = L.mano(0, 0, 0), m1 = L.mano(1, 0, 0);
        ap(caldo, final ? pop(t, t_.lupita2I - .3, .35) : 0, (m0.x + m1.x) / 2, (m0.y + m1.y) / 2 - 20 * kl, kl * .62);
        vapor.setAttribute('transform', `translate(0 ${(-10 * ((t * .8) % 1)).toFixed(1)})`); vapor.setAttribute('opacity', (.6 + .4 * Math.sin(t * 3)).toFixed(2));
        return { shake: golpe > .8 ? 7 : 0 };
      };
    };

    // 2) ¡Alto! Para la gripa, el antibiótico no sirve (larga: «y mucha gente cree que sí»)
    B.gancho = v => {
      setSeed(6); const s = nueva(GD.fondo.morado(W, H), v);
      const alto = G(s.st, ALTO), caja = G(s.st, A_.caja()), q = G(s.st, rotulo('¿PARA LA GRIPA?', F(70, 64), '#7FF3FF')), x = G(s.st, tache(80));
      const gente = LARGA ? G(s.st, `<g transform="scale(1.3)">${GD.pacientes()}</g>`) : null, cM = LARGA ? chip(s.st, 'Y mucha gente cree que sí', 42, NAVY2, YE) : null;
      return t => {
        ap(alto, t < t_.alto - .1 ? 0 : lerp(1.8, 1, eOut(prog(t, t_.alto - .1, .2))) * (1 - prog(t, t_.gripaG - .7, .3)), 0, F(-60, -60), F(1.4, 1.1), -6);
        ap(caja, pop(t, t_.gripaG - .5, .45), F(-200, 0), F(-80, 0), F(1.3, 1.25), -6 + 3 * Math.sin(t * 3));
        ap(q, pop(t, t_.gripaG - .2, .4), F(260, 0), F(-240, -170), 1, -3);
        ap(x, t < t_.sirve - .1 ? 0 : lerp(1.8, 1, eOut(prog(t, t_.sirve - .1, .2))), F(-200, 0), F(-80, 0), 1.1);
        if (LARGA) { ap(gente, pop(t, t_.mucha - .4, .45), 260, 120, 1); ap(cM, pop(t, t_.mucha - .2, .4), 260, 330, 1.1); }
        return { shake: (t > t_.alto - .1 && t < t_.alto + .05) || (t > t_.sirve - .1 && t < t_.sirve + .05) ? 6 : 0 };
      };
    };

    // 3) (corta) Virus contra bacteria: el antibiótico le pega a la bacteria; al virus, nada
    B.virus = v => {
      setSeed(7); const s = nueva(GD.fondo.calma(W, H), v);
      const vir = G(s.st, A_.virus()), bac = G(s.st, A_.bacteria()), cap = G(s.st, A_.capsula());
      const cV = chip(s.st, 'Virus', 40, NAVY2, A_.VIR), cB = chip(s.st, 'Bacteria', 40, NAVY2, A_.BAC), cG = chip(s.st, 'Gripa y resfriado', 38, '#fff', NAVY), cA = chip(s.st, 'Antibiótico', 36, '#fff', RED);
      const pow = G(s.st, TD.estallido('¡PAF!', 70, YE, RED));
      return t => {
        const t0 = v[0][0], golpe = t_.matan + .1, kv = pop(t, t0 + .1, .45), kb = pop(t, t_.antibioticosV - .5, .45);
        ap(vir, kv, -210, -90 + 6 * Math.sin(t * 3), .95, 8 * Math.sin(t * 4)); ap(cV, kv, -210, 60, 1); ap(cG, pop(t, t_.gripaV - .2, .4), -210, 170, 1);
        ap(bac, kb, 210 + (t > golpe ? 8 * Math.sin(t * 40) * (1 - prog(t, golpe, .4)) : 0), -90, .9); ap(cB, kb, 210, 60, 1);
        muere(bac, prog(t, golpe, .2));
        const vuela = prog(t, t_.antibioticosV, golpe - t_.antibioticosV);
        ap(cap, t > t_.antibioticosV && t < golpe + .05 ? 1 : 0, lerp(0, 190, eIn(vuela)), lerp(330, -90, eIn(vuela)), .9, -40 + 400 * vuela);
        ap(cA, pop(t, t_.antibioticosV - .1, .35) * (1 - prog(t, golpe, .2)), 0, 260, 1);
        ap(pow, pulso(t, golpe - .05, .5) > .02 ? .6 + .4 * pulso(t, golpe - .05, .5) : 0, 210, -200, .9, -8);
        return { shake: t > golpe - .02 && t < golpe + .12 ? 6 : 0 };
      };
    };

    // 4) (larga) Dos microbios muy distintos: la bacteria (un ser vivo de una célula) y el virus (muchísimo más chico, se mete en tus células)
    B.microbios = v => {
      setSeed(8); const s = nueva(GD.fondo.calma(W, H), v);
      const lupa = G(s.st, GD.lupa(70)), tit = chip(s.st, 'Dos microbios muy distintos', 44, '#fff', NAVY), cel = G(s.st, D.celula()), bac = G(s.st, A_.bacteria()), vir = G(s.st, A_.virus());
      const cB = G(s.st, D.etiqueta(['Bacteria:', 'un ser vivo de una célula'], 34)), cV = G(s.st, D.etiqueta(['Virus:', 'muchísimo más chiquito'], 34));
      const dentro = Array.from({ length: 6 }, () => G(s.st, A_.virus(40))), cG = chip(s.st, 'Gripa y resfriado = virus', 44, '#fff', NAVY);
      return t => {
        const t0 = v[0][0], fase2 = t > t_.meten - .6, k1 = 1 - prog(t, t_.meten - .6, .3);
        ap(lupa, pop(t, t0 + .1, .4) * k1, -470, -370, .7, -10); ap(tit, pop(t, t_.dos - .3, .4) * k1, 0, -370, 1.1);
        ap(bac, pop(t, t_.bacteriasM - .3, .45) * k1, -280, -80, 1.5, 3 * Math.sin(t * 2)); ap(cB, pop(t, t_.celula - .4, .4) * k1, -280, 150, 1.1);
        const kv = eIO(prog(t, t_.meten - .4, .8)); ap(vir, pop(t, t_.virusM - .3, .45) * (fase2 ? 1 - prog(t, t_.meten + .5, .2) : 1), fase2 ? lerp(330, 60, kv) : 330, fase2 ? lerp(-80, -60, kv) : -80, fase2 ? lerp(.45, .35, kv) : .45, t * 40);
        ap(cV, pop(t, t_.virusM, .4) * k1, 330, 150, 1.1);
        // en la célula, los virus se multiplican
        ap(cel, fase2 ? pop(t, t_.meten - .5, .45) : 0, 0, -60, 1.1);
        dentro.forEach((d, i) => { const a = i * Math.PI / 3 + t * .4; ap(d, fase2 ? pop(t, t_.meten + .4 + i * .15, .35) : 0, Math.cos(a) * 110, -60 + Math.sin(a) * 110, .55, t * 30); });
        ap(cG, pop(t, t_.gripaM - .2, .4), 0, 300, 1.25);
      };
    };

    // 5) (larga) El antibiótico ataca la pared de la bacteria; el virus no tiene
    B.pared = v => {
      setSeed(9); const s = nueva(GD.fondo.calma(W, H), v);
      const bac = G(s.st, A_.bacteria()), vir = G(s.st, A_.virus()), caps = [0, 1].map(() => G(s.st, A_.capsula())), pared = bac.querySelector('.pared');
      const cA = chip(s.st, 'El antibiótico ataca la pared de la bacteria', 38, '#fff', RED), cV = chip(s.st, 'El virus no tiene pared', 38, NAVY2, A_.VIR), pow = G(s.st, TD.estallido('¡PAF!', 70, YE, RED));
      return t => {
        const t0 = v[0][0], g1 = t_.pared + .1, g2 = t_.virusP + .4;
        ap(bac, pop(t, t0 + .1, .45), -260 + (t > g1 ? 8 * Math.sin(t * 40) * (1 - prog(t, g1, .4)) : 0), -100, 1.25);
        pared.setAttribute('stroke-width', (6 + 8 * pulso(t, t_.pared - .4, .8)).toFixed(1)); muere(bac, prog(t, g1, .2));
        ap(vir, pop(t, t0 + .3, .45), 280, -100, .9, 8 * Math.sin(t * 4));
        [[t_.atacan, g1, -250], [t_.virusP, g2, 280]].forEach(([a, b, x], i) => { const u = prog(t, a, b - a), pasa = i === 1; ap(caps[i], t > a && t < b + (pasa ? .8 : .05) ? 1 : 0, lerp(0, x, eIn(Math.min(u, 1))) + (pasa ? 400 * prog(t, b, .8) : 0), lerp(360, -100, eIn(Math.min(u, 1))), .9, 300 * u); });
        ap(pow, pulso(t, g1 - .05, .5) > .02 ? .6 + .4 * pulso(t, g1 - .05, .5) : 0, -260, -230, .9, -8);
        ap(cA, pop(t, t_.atacan - .2, .4), -150, 200, 1); ap(cV, pop(t, t_.virusP, .4), 260, 300, 1);
        return { shake: t > g1 - .02 && t < g1 + .12 ? 6 : 0 };
      };
    };

    // 6) Es como echarle insecticida a un ratón: ¡ni cosquillas le hace!
    B.raton = v => {
      setSeed(10); const s = nueva(GD.fondo.morado(W, H), v);
      const sp = G(s.st, A_.spray()), nie = sp.querySelector('.niebla'), rat = G(s.st, A_.raton()), risa = rat.querySelector('.risa');
      const ni = G(s.st, rotulo('¡NI COSQUILLAS!', F(80, 70), YE)), ji = G(s.st, rotulo('¡ji, ji!', 50, '#fff', 10));
      return t => {
        const t0 = v[0][0], rocia = t > t_.insecticida + .2;
        ap(sp, pop(t, t_.insecticida - .4, .45), F(-260, -200), F(-30, -40), F(1.3, 1.15), -14);
        nie.setAttribute('opacity', rocia ? (.6 + .4 * Math.sin(t * 20)).toFixed(2) : 0); nie.setAttribute('transform', `translate(${(rocia ? 20 * ((t * 3) % 1) : 0).toFixed(1)} 0)`);
        const rie = t > t_.cosquillas - .3;
        ap(rat, pop(t, t_.raton - .4, .45), F(250, 220), F(30, 40) - (rie ? 14 * Math.abs(Math.sin(t * 9)) : 0), F(1.3, 1.2), rie ? 5 * Math.sin(t * 9) : 0);
        risa.setAttribute('transform', `translate(0 -8) scale(1 ${rie ? (.8 + .4 * Math.abs(Math.sin(t * 9))).toFixed(2) : .6}) translate(0 8)`);
        ap(ni, pop(t, t_.cosquillas - .2, .4), 0, F(300, 280), 1, -3); ap(ji, rie ? pop(t, t_.cosquillas, .3) : 0, F(330, 250), F(-200, -190), 1, 8);
      };
    };

    // 7) (larga) Tomarlo sin necesidad no es gratis
    B.danos = v => {
      setSeed(11); const s = nueva(GD.fondo.calma(W, H), v);
      const L = [['rapido', ['No te cura', 'más rápido'], 'rapido', 'no'], ['diarrea', ['Diarrea'], 'diarrea'], ['alergia', ['Alergia'], 'alergia'], ['panza', ['Mata las bacterias', 'buenas de tu panza'], 'buenas']];
      const it = L.map(([k, l, , m]) => item(s.st, k, l, m)), tit = chip(s.st, 'Tomarlo sin necesidad no es gratis', 44, '#fff', RED);
      return t => { const t0 = v[0][0]; ap(tit, pop(t, t_.gratis - .4, .4), 0, -360, 1.2); it.forEach((g, i) => ap(g, pop(t, t_[L[i][2]] - .3, .4), -470 + i * 345, -60 + 4 * Math.sin(t * 2 + i), 1.3)); };
    };

    // 8) Las bacterias que sobreviven aprenden a resistir: superbacterias, y el antibiótico rebota
    B.resiste = v => {
      setSeed(12); const s = nueva(GD.fondo.morado(W, H), v);
      const bs = [0, 1, 2].map(() => G(s.st, A_.bacteria())), sup = [0, 1, 2].map(() => G(s.st, A_.superbacteria())), caps = [0, 1, 2].map(() => G(s.st, A_.capsula()));
      const reb = G(s.st, A_.capsula()), boing = G(s.st, TD.estallido('¡BOING!', 80, YE, RED)), x = G(s.st, tache(60));
      const cS = chip(s.st, 'Superbacterias', 46, '#fff', RED), cN = chip(s.st, 'Ya no te va a servir', 44, NAVY2, YE);
      const tA = LARGA ? t_.sobreviven : t_.necesidad, tB = t_.resistir, tC = t_.servir - .6, xs = F([-400, 0, 400], [-210, 0, 210]), ys = F([-120, -120, -120], [-150, 40, -150]), SB = F(1.3, 1);
      return t => {
        const t0 = v[0][0];
        // tres bacterias; llegan antibióticos y dos se mueren; la del centro sobrevive
        bs.forEach((b, i) => { const muerta = i !== 1, km = prog(t, tA + .3, .25); ap(b, pop(t, t0 + .1 + i * .1, .4) * (muerta ? 1 - prog(t, tA + 1, .4) : 1 - prog(t, tB - .1, .25)), xs[i], ys[i], SB); if (muerta) muere(b, km); });
        caps.forEach((c, i) => { const u = prog(t, tA - .3, .6); ap(c, u > 0 && u < 1 ? 1 : 0, xs[i] + 40, lerp(-500, ys[i], eIn(u)), .7, 90); });
        // aprende a resistir: se vuelve superbacteria… y se multiplica
        sup.forEach((b, i) => { ap(b, pop(t, i === 1 ? tB - .1 : tB + .5 + i * .15, .4), xs[i], ys[i] + 6 * Math.sin(t * 3 + i), SB); });
        ap(cS, pop(t, LARGA ? t_.superb - .2 : tB + .2, .4), 0, F(110, 190), 1.2);
        // el antibiótico rebota en el escudo
        const u = prog(t, tC - .5, .5), r = prog(t, tC, .7);
        const yb = ys[1];
        ap(reb, t > tC - .5 && t < tC + .7 ? 1 : 0, r > 0 ? lerp(60, 420, r) : 60, r > 0 ? lerp(yb, yb - 420, r) + 300 * r * r : lerp(380, yb + 40, eIn(u)), .8, r > 0 ? 900 * r : 90);
        ap(boing, pulso(t, tC - .05, .55) > .02 ? .6 + .4 * pulso(t, tC - .05, .55) : 0, 170, yb - 140, .8, 8);
        ap(x, pop(t, t_.servir - .1, .35), F(-190, -170), F(280, 310), 1); ap(cN, pop(t, t_.servir - .1, .35), F(90, 60), F(280, 310), F(1.2, 1));
        return { shake: t > tC - .02 && t < tC + .1 ? 5 : 0 };
      };
    };

    // 9) (larga) Fleming ya lo advirtió en 1945; en 2019, más de un millón de muertes
    B.fleming = v => {
      setSeed(13); const s = nueva(GD.fondo.lab(W, H), v);
      const pl = G(s.st, A_.placa()), c1 = G(s.st, D.etiqueta(['Alexander Fleming', 'descubrió la penicilina'], 34)), a45 = G(s.st, rotulo('1945', 90, YE)), cAd = chip(s.st, '¡Ya lo advirtió!', 38, '#fff', RED);
      const mu = G(s.st, A_.mundo()), c2 = G(s.st, D.etiqueta(['Más de 1 millón', 'de muertes en 2019'], 40, '#fff', RED)), fu = chip(s.st, 'The Lancet, 2022', 26, '#fff', '#3B4A6B');
      return t => {
        const t0 = v[0][0];
        ap(pl, pop(t, t0 + .1, .45), -300, -150, 1.2, -3); ap(c1, pop(t, t_.penicilina - .4, .4), -300, 30, 1);
        ap(a45, pop(t, t_.a1945 - .3, .4), -300, 180, 1, -4); ap(cAd, pop(t, t_.a1945 + .4, .35), -300, 290, 1);
        ap(mu, pop(t, t_.a2019 - .4, .45), 300, -150, 1.1, t * 6); ap(c2, pop(t, t_.millon - .4, .4), 300, 90, 1); ap(fu, pop(t, t_.millon, .35), 300, 220, 1);
      };
    };

    // 10) (larga) La ley: antes de 2010, entre 4 y 6 de cada 10 antibióticos se vendían sin receta; hoy, solo con receta
    B.ley = v => {
      setSeed(14); const s = nueva(GD.fondo.azul(W, H, rnd), v);
      const band = G(s.st, D.mexico()), c10 = chip(s.st, 'Antes de 2010', 42, NAVY2, YE);
      const caps = Array.from({ length: 10 }, () => G(s.st, A_.capsula())), xs = Array.from({ length: 10 }, (_, i) => G(s.st, tache(18)));
      const c46 = G(s.st, D.etiqueta(['Entre 4 y 6 de cada 10', 'se vendían sin receta'], 38)), rec = G(s.st, A_.receta()), sello = rec.querySelector('.sello');
      const cH = G(s.st, D.etiqueta(['Hoy: solo con', 'receta médica'], 42, '#fff', OK));
      return t => {
        const t0 = v[0][0], hoy = t > t_.cambio - .4, k1 = 1 - prog(t, t_.cambio - .4, .3);
        ap(band, pop(t, t0 + .1, .4), -470, -370, .55); ap(c10, pop(t, t_.a2010 - .3, .4) * k1, -180, -370, 1);
        caps.forEach((c, i) => { const x = -400 + (i % 5) * 140, y = -200 + Math.floor(i / 5) * 110; ap(c, pop(t, t_.a2010 + i * .06, .3) * k1, x, y, .8, -30); ap(xs[i], (i < 4 || (i < 6 && Math.sin(t * 4) > 0)) ? pop(t, t_.cuatro - .1 + i * .08, .3) * k1 : 0, x + 40, y - 26, 1); });
        ap(c46, pop(t, t_.cuatro + .4, .4) * k1, -120, 120, 1);
        ap(rec, hoy ? pop(t, t_.cambio - .3, .45) : 0, -230, 0, 1.05, -4); ap(cH, pop(t, t_.hoy - .2, .4), 250, -30, 1);
        const ks = t < t_.sella - .1 ? 0 : lerp(1.8, 1, eOut(prog(t, t_.sella - .1, .2))); sello.setAttribute('opacity', ks > 0 ? 1 : 0); sello.setAttribute('transform', `translate(-50 80) rotate(-16) scale(${ks.toFixed(3)})`);
        return { shake: t > t_.sella - .1 && t < t_.sella + .05 ? 6 : 0 };
      };
    };

    // 11) (larga) Si te lo recetan: a sus horas, hasta terminar; nunca los que le sobraron a otro
    B.reglas = v => {
      setSeed(15); const s = nueva(GD.fondo.calma(W, H), v);
      const L = [['reloj', ['A sus horas'], 'horas', 'si'], ['terminar', ['Hasta terminar'], 'terminar', 'si'], ['otro', ['Nunca los que', 'le sobraron a otro'], 'nunca', 'no']];
      const it = L.map(([k, l, , m]) => item(s.st, k, l, m)), tit = chip(s.st, 'Si tu médico te lo receta, tómalo como te dijo', 38, '#fff', NAVY);
      return t => { const t0 = v[0][0]; ap(tit, pop(t, t0 + .2, .4), 30, -350, 1.15); it.forEach((g, i) => ap(g, pop(t, t_[L[i][2]] - .3, .4), -380 + i * 400, -20 + 4 * Math.sin(t * 2 + i), 1.3)); };
    };

    // 12) Para la gripa: descanso, líquidos y lo que diga el médico (corta: «¡eso sí!» y la caja de regreso al compadre)
    B.cuidate = v => {
      setSeed(16); const s = nueva(GD.fondo.calma(W, H), v);
      const L = LARGA ? [['cama', ['Descanso'], 'descanso'], ['agua', ['Mucho líquido'], 'liquido'], ['medico', ['Lo que te indique', 'tu médico'], 'medicoC']] : [['cama', ['Descanso'], 'descanso'], ['agua', ['Mucho líquido'], 'liquido'], ['caldo', ['Caldito de pollo'], 'liquido']];
      const it = L.map(([k, l]) => item(s.st, k, l)), caldo = G(s.st, A_.caldo());
      const cal = LARGA ? G(s.st, GD.calendario().replace('>1</text>', '>7</text>').replace('años', 'días')) : null, cS = LARGA ? G(s.st, D.etiqueta(['Casi siempre se quita sola', 'en una semana o un poco más'], 36)) : null;
      const caja = LARGA ? null : G(s.st, A_.caja()), cR = LARGA ? null : chip(s.st, '¡De regreso al compadre!', 40, NAVY2, YE), tit = LARGA ? chip(s.st, 'Para la gripa…', 46, '#fff', NAVY) : G(s.st, rotulo('¡Eso sí!', 84, YE));
      return t => {
        const t0 = v[0][0];
        ap(tit, pop(t, t0 + .05, .4), 0, F(-390, -190), 1.1, LARGA ? 0 : -4);
        if (LARGA) {
          it.forEach((g, i) => ap(g, pop(t, t_[L[i][2]] - .3, .4), -470 + i * 380, -170, 1.3));
          ap(caldo, pop(t, t_.liquido + .3, .4), 590, -200, .6); ap(cal, pop(t, t_.semana - .6, .4), -280, 220, 1); ap(cS, pop(t, t_.semana - .4, .4), 170, 220, 1.1);
        } else {
          it.forEach((g, i) => ap(g, pop(t, t_[L[i][2]] - .3 + (i === 2 ? .5 : 0), .4), -280 + i * 280, -20, .85)); ap(caldo, 0, 0, 0);
          const vu = eIn(prog(t, t_.regresa - .1, .8)); ap(caja, pop(t, t_.pastillasC - .3, .4) * (vu < 1 ? 1 : 0), lerp(-60, 700, vu), lerp(230, 0, vu) - 200 * Math.sin(Math.PI * vu), .9, 540 * vu);
          ap(cR, pop(t, t_.regresa + .1, .4), 0, 330, 1);
        }
      };
    };

    // 13) (larga) Ve al médico si…
    B.alarma = v => {
      setSeed(17); const s = nueva(GD.fondo.calma(W, H), v);
      const L = [['aire', ['Te falta', 'el aire'], 'aire'], ['fiebre', ['Fiebre de más', 'de 4 días'], 'fiebre'], ['dias', ['Más de 10 días', 'sin mejorar'], 'diez'], ['empeora', ['Mejoras y', 'luego empeoras'], 'empeoras']];
      const it = L.map(([k, l]) => item(s.st, k, l)), tit = chip(s.st, 'Ve al médico si…', 46, '#fff', RED), est = G(s.st, GD.estetoscopio());
      return t => { const t0 = v[0][0]; ap(tit, pop(t, t0 + .1, .4), 0, -360, 1.2); ap(est, 0, 0, 0); it.forEach((g, i) => ap(g, pop(t, t_[L[i][2]] - .3, .4), -470 + i * 330, -60 + 4 * Math.sin(t * 2 + i), 1.1)); };
    };

    // 14) (corta) Si no mejoras, que te revise un médico: él sabe si de verdad necesitas antibiótico
    B.medico = v => {
      setSeed(18); const s = nueva(GD.fondo.calma(W, H), v);
      const est = G(s.st, GD.estetoscopio()), cM = G(s.st, D.etiqueta(['Si no mejoras, que te', 'revise un médico'], 42)), cap = G(s.st, A_.capsula()), q = G(s.st, rotulo('?', 90, RED)), cS = chip(s.st, 'Él sabe si de verdad lo necesitas', 38, NAVY2, YE);
      return t => {
        const t0 = v[0][0]; ap(est, pop(t, t_.medicoW - .5, .45), 0, -140, 1.5, 4 * Math.sin(t * 2)); ap(cM, pop(t, t_.mejoras - .3, .4), 0, 90, 1);
        ap(cap, pop(t, t_.sabe - .3, .4), -60, 230, 1.1, -20); ap(q, pop(t, t_.sabe - .1, .35), 70, 220, 1, 8 * Math.sin(t * 5)); ap(cS, pop(t, t_.sabe + .2, .4), 0, 330, 1);
      };
    };

    // 15) Farmacias 24 Horas: antibióticos solo con receta, y médico para revisarte
    B.farmacia = v => {
      setSeed(19); const s = nueva(`<rect width="${W}" height="${H}" fill="#8FD0FF"/>`, v);
      const sol = G(s.st, N.sol(50)), su = N.sucursal(760, LOGO); G(s.st, `<rect x="-2000" y="300" width="4000" height="1400" fill="#8F98AE"/><rect x="-2000" y="300" width="4000" height="22" fill="#C9CED9"/>`);
      const tienda = G(s.st, su.fondo), neon = tienda.querySelector('.neon'), rec = G(s.st, A_.receta()), sello = rec.querySelector('.sello');
      const cR = G(s.st, D.etiqueta(['Antibióticos:', 'solo con receta'], F(40, 38), '#fff', RED)), est = G(s.st, GD.estetoscopio()), cM = chip(s.st, 'Médico para revisarte', F(40, 38), '#fff', NAVY);
      return t => {
        const t0 = v[0][0]; ap(sol, 1, F(-500, 380), F(-330, 60), 1, t * 10);
        const kt = eOut(prog(t, t0 + .05, .45)); tr(tienda, F(-170, 0), F(300, 380) + 200 * (1 - kt), F(.72, .7));
        if (neon) neon.setAttribute('opacity', (.75 + .25 * Math.sin(t * 7)).toFixed(2));
        ap(rec, pop(t, t_.recetaF - .5, .45), F(330, -260), F(-230, -125), F(.75, .5), 4);
        const ks = t < t_.recetaF ? 0 : lerp(1.8, 1, eOut(prog(t, t_.recetaF, .2))); sello.setAttribute('opacity', ks > 0 ? 1 : 0); sello.setAttribute('transform', `translate(-50 80) rotate(-16) scale(${ks.toFixed(3)})`);
        ap(cR, pop(t, t_.recetaF - .3, .4), F(330, 140), F(-20, -180), 1);
        ap(est, V ? 0 : pop(t, t_.medicoF - .4, .45), 560, 180, .8); ap(cM, pop(t, t_.medicoF - .2, .4), F(400, 110), F(300, -45), 1);
      };
    };

    // 16) Cierre
    B.cierre = v => {
      setSeed(20); const s = nueva(GD.fondo.calma(W, H), v);
      const logo = G(s.st, `<rect x="-300" y="-140" width="600" height="280" rx="40" fill="#fff" stroke="${NAVY2}" stroke-width="6"/><image href="${LOGO}" x="-250" y="-110" width="500" height="219"/>`);
      const contigo = G(s.st, rotulo('¡Estamos contigo!', 92, YE, 16)), cT = chip(s.st, 'Antibióticos solo con receta · Médico para revisarte', F(34, 28), '#fff', NAVY);
      return t => {
        const t0 = v[0][0]; ap(logo, pop(t, t0 + .05, .45), 0, -170 + 6 * Math.sin(t * 1.8), .95);
        ap(contigo, pop(t, t_.estamos - .1, .4), 0, 40, .9, -3 + 2 * Math.sin(t * 2)); ap(cT, pop(t, t0 + .35, .4), 0, 180, 1);
      };
    };

    // ---------- Ania ----------
    let A, SA;
    function visible(t) {
      const entra = eOut(prog(t, t_.ganchoI - .35, .5));
      if (!V) return entra;
      const fuera = (a, b) => eIO(prog(t, a - .2, .35)) * (1 - eIO(prog(t, b - .1, .35)));
      return entra * (1 - fuera(t_.salas[1][0], t_.salas[1][1]));
    }
    const enf = (t, ws) => Math.min(1, ws.reduce((a, w) => a + pulso(t, w - .05, .4), 0));
    function aniaRedes(t) {
      const hab = habla('ania', t), p = { t, ojos: eyesAt(t), boca: hab ? bocaAt(t) : 'cerrada' };
      p.izq = brazo(t, [[0, 'abajo'], [t_.ganchoI - .1, 'celebra'], [t_.gripaG - .2, 'pensar'], [t_.virusI, 'explica'], [t_.ratonI, 'celebra'], [t_.resisteI, 'pensar'], [t_.aprenden - .2, 'explica'],
        [t_.caldoI - .1, 'celebra'], [t_.medicoI, 'explica'], [t_.farmaciaI - .1, 'bolsa'], [t_.cierreI - .1, 'saludo']]);
      p.der = brazo(t, [[0, 'abajo'], [t_.ganchoI - .1, NO], [t_.gripaG - .2, PRES], [t_.sirve - .2, NO], [t_.virusI, PRES], [t_.virusW - .2, UNO], [t_.matan - .2, SEN], [t_.ratonI, PRES], [t_.cosquillas - .2, SEN],
        [t_.resisteI, PRES], [t_.servir - .2, NO], [t_.caldoI - .1, 'pulgar'], [t_.regresa - .2, SEN], [t_.medicoI, PRES], [t_.sabe - .2, SEN], [t_.farmaciaI - .1, PRES], [t_.recetaF - .2, SEN], [t_.cierreI - .1, 'cadera']]);
      const no = (t > t_.ganchoI && t < t_.alto + .6) || (t > t_.sirve - .1 && t < t_.sirve + .6) || (t > t_.servir - .1 && t < t_.servir + .6);
      p.wigD = no ? 12 * Math.sin(t * 22) : 0; p.wigI = t > t_.cierreI ? 13 * Math.sin(t * 15) : 0;
      p.tilt = (t > t_.gripaG - .2 && t < t_.sirve - .2) || (t > t_.resisteI && t < t_.aprenden - .2) ? -7 : 0;
      p.enfasis = enf(t, [t_.alto, t_.sirve, t_.virusW, t_.matan, t_.insecticida, t_.cosquillas, t_.aprenden, t_.servir, t_.descanso, t_.regresa, t_.medicoW, t_.recetaF, t_.medicoF, t_.estamos]);
      if (t > t_.cosquillas + .3 && t < t_.cosquillas + .8) p.ojos = 'guino';
      if ((t > t_.estamos - .05 && t < t_.estamos + .35) || (t > t_.descanso - .1 && t < t_.descanso + .3)) p.ojos = 'cerrados';
      const k = visible(t); A.pose(p).place(AX, AY + 1100 * (1 - k), ASC);
    }
    function aniaSala(t) {
      const hab = habla('ania', t), p = { t, ojos: eyesAt(t), boca: hab ? bocaAt(t) : 'cerrada' };
      p.izq = brazo(t, [[0, 'abajo'], [t_.ganchoI - .1, 'celebra'], [t_.gripaG - .2, 'pensar'], [t_.microbiosI, 'explica'], [t_.paredI, 'cadera'], [t_.ratonI, 'celebra'], [t_.danosI, 'explica'], [t_.resisteI, 'pensar'],
        [t_.flemingI, 'explica'], [t_.leyI, 'cadera'], [t_.reglasI, 'explica'], [t_.cuidateI, 'abajo'], [t_.alarmaI, 'explica'], [t_.lupita2I, 'abajo'], [t_.regresaI - .1, 'celebra'], [t_.farmaciaI - .1, 'bolsa'], [t_.cierreI - .1, 'saludo']]);
      p.der = brazo(t, [[0, 'abajo'], [t_.ganchoI - .1, NO], [t_.gripaG - .2, PRES], [t_.sirve - .2, NO], [t_.mucha - .2, PRES], [t_.microbiosI, PRES], [t_.dos - .2, DOS], [t_.bacteriasM - .2, SEN], [t_.virusM - .2, SEN],
        [t_.gripaM - .2, PRES], [t_.paredI, PRES], [t_.pared - .2, SEN], [t_.ratonI, PRES], [t_.cosquillas - .2, SEN], [t_.danosI, PRES], [t_.rapido - .2, UNO], [t_.diarrea - .2, DOS], [t_.alergia - .2, TRES], [t_.buenas - .2, CUATRO],
        [t_.resisteI, PRES], [t_.superb - .2, SEN], [t_.servir - .2, NO], [t_.flemingI, PRES], [t_.a1945 - .2, SEN], [t_.a2019 - .2, PRES], [t_.leyI, PRES], [t_.cuatro - .2, SEN], [t_.hoy - .2, 'pulgar'],
        [t_.reglasI, PRES], [t_.horas - .2, UNO], [t_.terminar - .2, DOS], [t_.nunca - .2, NO], [t_.cuidateI, PRES], [t_.descanso - .2, UNO], [t_.liquido - .2, DOS], [t_.medicoC - .2, TRES], [t_.semana - .2, PRES],
        [t_.alarmaI, PRES], [t_.aire - .2, UNO], [t_.fiebre - .2, DOS], [t_.diez - .2, TRES], [t_.empeoras - .2, CUATRO], [t_.lupita2I, 'abajo'], [t_.regresaI - .1, SEN], [t_.tampoco - .2, NO],
        [t_.farmaciaI - .1, PRES], [t_.recetaF - .2, SEN], [t_.medicoF - .2, PRES], [t_.cierreI - .1, 'cadera']]);
      const no = (t > t_.ganchoI && t < t_.alto + .6) || (t > t_.sirve - .1 && t < t_.sirve + .6) || (t > t_.servir - .1 && t < t_.servir + .6) || (t > t_.nunca - .1 && t < t_.nunca + .6) || (t > t_.tampoco - .1 && t < t_.tampoco + .7);
      p.wigD = no ? 12 * Math.sin(t * 22) : 0; p.wigI = t > t_.cierreI ? 13 * Math.sin(t * 15) : 0;
      p.tilt = (t > t_.gripaG - .2 && t < t_.sirve - .2) || (t > t_.resisteI && t < t_.resistir - .2) ? -7 : (t > t_.lupita2I && t < t_.regresaI) ? 6 : 0;
      p.enfasis = enf(t, [t_.alto, t_.sirve, t_.dos, t_.virusM, t_.gripaM, t_.pared, t_.cosquillas, t_.gratis, t_.diarrea, t_.buenas, t_.superb, t_.servir, t_.a1945, t_.millon, t_.cuatro, t_.hoy, t_.sella,
        t_.terminar, t_.nunca, t_.semana, t_.aire, t_.empeoras, t_.regresa, t_.recetaF, t_.medicoF, t_.estamos]);
      if ((t > t_.cosquillas + .3 && t < t_.cosquillas + .8) || (t > t_.regresa + .2 && t < t_.regresa + .6)) p.ojos = 'guino';
      if (t > t_.estamos - .05 && t < t_.estamos + .35) p.ojos = 'cerrados';
      const k = visible(t); if (k <= .001) { A.pose(p).place(AX - 900, AY, ASC); return; } A.pose(p).place(AX - 700 * (1 - k), AY, ASC);
    }

    // ---------- armado ----------
    const MARCO = .32; let PASOS = [];
    function build() {
      tiempos();
      Object.assign($('subs').style, V ? { top: '1078px', width: '1000px', left: '40px', fontSize: '60px' } : { top: '866px', width: '1180px', left: '700px', fontSize: '56px' });
      const defs = document.createElementNS(NS, 'svg'); defs.setAttribute('width', 0); defs.setAttribute('height', 0); defs.style.position = 'absolute';
      defs.innerHTML = GD.defs(W, H, CX, CY); $('stage').insertBefore(defs, $('stage').firstChild);
      const E = LARGA ? [
        ['sala', t_.salas], ['gancho', [[t_.ganchoI - .25, t_.microbiosI - .2]]], ['microbios', [[t_.microbiosI - .2, t_.paredI - .2]]], ['pared', [[t_.paredI - .2, t_.ratonI - .2]]], ['raton', [[t_.ratonI - .2, t_.danosI - .2]]],
        ['danos', [[t_.danosI - .2, t_.resisteI - .2]]], ['resiste', [[t_.resisteI - .2, t_.flemingI - .2]]], ['fleming', [[t_.flemingI - .2, t_.leyI - .2]]], ['ley', [[t_.leyI - .2, t_.reglasI - .2]]],
        ['reglas', [[t_.reglasI - .2, t_.cuidateI - .2]]], ['cuidate', [[t_.cuidateI - .2, t_.alarmaI - .2]]], ['alarma', [[t_.alarmaI - .2, t_.lupita2I - .3]]],
        ['farmacia', [[t_.farmaciaI - .2, t_.cierreI - .15]]], ['cierre', [[t_.cierreI - .15, DUR + 5]]]
      ] : [
        ['sala', t_.salas], ['gancho', [[t_.ganchoI - .25, t_.virusI - .2]]], ['virus', [[t_.virusI - .2, t_.ratonI - .2]]], ['raton', [[t_.ratonI - .2, t_.resisteI - .2]]], ['resiste', [[t_.resisteI - .2, t_.lupita2I - .3]]],
        ['cuidate', [[t_.caldoI - .2, t_.medicoI - .2]]], ['medico', [[t_.medicoI - .2, t_.farmaciaI - .2]]], ['farmacia', [[t_.farmaciaI - .2, t_.cierreI - .15]]], ['cierre', [[t_.cierreI - .15, DUR + 5]]]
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
      if (V) $('subs').style.top = enSala(t) ? '300px' : '1078px';            // en la sala, los subtítulos van arriba para no tapar las caras
      return { shake, logo: 1 - prog(t, t_.cierreI - .15, .3), legal: 0, subs: t < DUR - .2 };
    }
    return { build, frame };
  };
})();
