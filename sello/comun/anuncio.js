// Video «Ese sellito existe por 7 muertes»: escenas y actuación para las dos versiones (redes 9:16 corta, sala 16:9 larga).
// Uso: arrancar(M => Sello(M, 'redes' | 'sala')). Usa herramientas/kit_mitos.js (KitMitos) y los dibujos de comun/dibujos.js (SeDib).
// La historia: en 1982, en Chicago, alguien envenenó cápsulas para el dolor en las tiendas (7 muertos); desde entonces, sellos de seguridad.
// Sin marcas comerciales.
(() => {
  window.Sello = (M, VER) => {
    const K = KitMitos(M, VER), { F, V, W, H, LARGA, NAVY, NAVY2, RED, YE, OK, ap, chip, rotulo, tache, palomita, pulso, golpe, item } = K;
    const { prog, eOut, eIn, eIO, lerp, pop, G, tr, op, T: Tw, inicio, setSeed, rnd, mouthAt } = M;
    const Q = SeDib, D = DiDib, TD = TrDib, GD = GenDib, N = Noche, B = {}, t_ = {};
    const S = (e, w, n) => Tw(e, w, n);

    function tiempos() {
      Object.assign(t_, { sellitoR: S('rodrigo', 'sellito'), quita: S('rodrigo', 'quita'), ganchoI: inicio('gancho'), sellitoG: S('gancho', 'sellito'), siete: S('gancho', '7'), muertes: S('gancho', 'muertes'),
        historiaI: inicio('historia'), a1982: S('historia', '1982'), chicago: S('historia', 'chicago'), capsulas: S('historia', 'capsulas'), murieron: S('historia', 'murieron'),
        cambioI: inicio('cambio'), culpable: S('cambio', 'culpable'), lupitaI: inicio('lupita'), quejandote: S('lupita', 'quejandote'),
        farmaciaI: inicio('farmacia'), selladas: S('farmacia', 'selladas'), registroF: S('farmacia', 'registro'), cierreI: inicio('cierre'), estamos: S('cierre', 'estamos') });
      if (!LARGA) Object.assign(t_, { sacaba: S('historia', 'sacaba'), veneno: S('historia', 'veneno'), regresaba: S('historia', 'regresaba'), desde: S('cambio', 'desde'), sellosC: S('cambio', 'sellos'), nota: S('cambio', 'nota'),
        consejoI: inicio('consejo'), roto: S('consejo', 'roto'), tianguis: S('consejo', 'tianguis') });
      else Object.assign(t_, { pequena: S('historia', 'pequena'), pistaI: inicio('pista'), terrible: S('pista', 'terrible'), sacaba: S('pista', 'sacaba'), veneno: S('pista', 'veneno'), dejar: S('pista', 'dejar'), nadie: S('pista', 'nadie'),
        empresa: S('cambio', 'empresa'), a1983: S('cambio', '1983'), ley: S('cambio', 'ley'), sellosI: inicio('sellos'), caja: S('sellos', 'caja'), selloF: S('sellos', 'sello'), tapa: S('sellos', 'tapa'), nota: S('sellos', 'nota'),
        consejoI: inicio('revisa'), tres: S('revisa', '3'), selloR: S('revisa', 'sello'), caducada: S('revisa', 'caducada'), registroR: S('revisa', 'registro'), tianguis: S('revisa', 'tianguis'), calle: S('revisa', 'calle'),
        medicoF: S('farmacia', 'medico') });
      t_.salas = [[0, t_.ganchoI - .25], [t_.lupitaI - .3, t_.consejoI - .2]];
    }

    // 1) La sala: el señor Rodrigo pelea con el sellito del frasco; doña Lupita se burla («¿Y tú quejándote del sellito?»)
    B.sala = v => {
      const { s, R, L, parp, lugar } = K.sala(v), fr = G(s.b, Q.frasco()), tapa = fr.querySelector('.tapa'), banda = fr.querySelector('.banda'), grr = G(s.b, TD.estallido('¡GRRR!', 70, YE, RED));
      return t => {
        const final = t > t_.lupitaI - .5, g = lugar(final), k = g.k, habR = K.habla('rodrigo', t), forcejea = !final && t > .3;
        const sac = forcejea ? 5 * Math.sin(t * 28) : 0;
        R.pose({ ojos: final ? 'abiertos' : forcejea ? (habR ? 'abiertos' : 'cerrados') : parp(t), cejas: final ? 'duda' : 'dolor', boca: final ? 'ondulada' : forcejea && !habR ? 'dolor' : 'cerrada', habla: habR ? mouthAt(t) : 0,
          pIzq: 'sentado', pDer: 'sentado', sombra: false, tilt: final ? -6 : sac * .6,
          izq: [22 + sac, -112, 'puno', -10], der: [22 - sac, -112, 'puno', -10] }).placeC(g.rx, g.ry, g.ss);
        const m0 = R.mano(0, 0, 20), m1 = R.mano(1, 0, 20), md = { x: (m0.x + m1.x) / 2, y: (m0.y + m1.y) / 2 }; ap(fr, 1, md.x, md.y - 40 * k, k * .42, sac);
        tapa.setAttribute('transform', final ? 'translate(60 -40) rotate(30)' : ''); banda.setAttribute('opacity', final ? .3 : 1);
        ap(grr, !final && t > t_.quita - .4 ? pulso(t, t_.quita - .4, .9) : 0, md.x - 140 * k, md.y - 170 * k, k * .7, -8);
        const habL = K.habla('lupita', t), burla = final;
        L.pose({ ojos: burla ? (habL ? 'abiertos' : 'medio') : parp(t), cejas: burla ? 'serio' : 'arriba', boca: burla && !habL ? 'sonrisa' : 'cerrada', habla: habL ? mouthAt(t) : 0,
          izq: burla ? 'jarra' : 'abajo', der: burla ? (habL ? [30 + 8 * Math.sin(t * 12), -110, 'abierta', 150] : 'jarra') : 'abajo', tilt: habL ? 5 * Math.sin(t * 4) : burla ? 6 : -3 }).place(g.lx, g.ly, g.ls);
        return { shake: !final && t > t_.quita - .2 && t < t_.quita + .2 ? 4 : 0 };
      };
    };

    // 2) Ese sellito… existe por 7 muertes
    B.gancho = v => {
      setSeed(6); const s = K.nueva(K.oscuro, v);
      const fr = G(s.st, Q.frasco()), banda = fr.querySelector('.banda'), halo = G(s.st, `<circle r="170" fill="none" stroke="${YE}" stroke-width="12" opacity=".8"/>`), siete = G(s.st, rotulo('7', 220, RED, 18)), cM = G(s.st, rotulo('MUERTES', F(80, 76), '#fff'));
      return t => {
        const t0 = v[0][0], z = 1 + .12 * prog(t, t0, 4);
        ap(fr, pop(t, t0 + .05, .45), F(-200, 0), F(-60, -90), F(1.9, 1.35) * z, -4);
        ap(halo, pulso(t, t_.sellitoG - .2, 1.2) > .02 ? pulso(t, t_.sellitoG - .2, 1.2) : 0, F(-200, 0), F(-40 - 180, -90 - 170), F(.6, .55));
        banda.setAttribute('opacity', (1 - .5 * pulso(t, t_.sellitoG - .2, 1.2) * Math.abs(Math.sin(t * 9))).toFixed(2));
        ap(siete, t < t_.siete - .1 ? 0 : golpe(t, t_.siete - .1), F(300, 0), F(-100, 230), F(1.4, 1), -4); ap(cM, pop(t, t_.muertes - .1, .3), F(300, 0), F(150, 350), F(1.3, 1));
        return { shake: t > t_.siete - .1 && t < t_.siete + .05 ? 7 : 0 };
      };
    };

    // 3) 1982, Chicago: el periódico; en la corta, también el anaquel y la mano; al final, las 7 personas
    B.historia = v => {
      setSeed(7); const s = K.nueva(K.oscuro, v);
      const per = G(s.st, Q.periodico()), pin = G(s.st, Q.pin('Chicago, 1982', '#fff')), gente = Array.from({ length: 7 }, (_, i) => G(s.st, Q.persona(i === 6 && LARGA ? '#C9D3E3' : '#9AA6B8')));
      const c7 = G(s.st, rotulo('7 personas', F(64, 60), YE)), c12 = LARGA ? G(s.st, D.etiqueta(['La más pequeña', 'tenía 12 años'], 38, '#fff', NAVY2)) : null;
      const ana = LARGA ? null : G(s.st, Q.anaquel()), mano = LARGA ? null : G(s.st, Q.mano()), ven = LARGA ? null : G(s.st, Q.veneno());
      return t => {
        const t0 = v[0][0], fB = !LARGA && t > t_.sacaba - .5, fC = t > t_.murieron - (LARGA ? 3.5 : .6);
        const kA = 1 - prog(t, LARGA ? t_.murieron - 3.6 : t_.sacaba - .6, .3);
        ap(per, pop(t, t0 + .1, .45) * kA, F(-130, 0), F(-120, -120), F(1.6, .95), -3); ap(pin, pop(t, t_.chicago - .3, .4) * kA, F(420, 0), F(-120, 230), F(1.4, .9));
        if (!LARGA) {
          const kB = fB ? pop(t, t_.sacaba - .5, .4) * (1 - prog(t, t_.murieron - .7, .3)) : 0;
          ap(ana, kB, 0, -20, .85);
          const u = prog(t, t_.sacaba, t_.veneno - t_.sacaba), w = prog(t, t_.regresaba - .2, .8);
          ap(mano, kB, lerp(lerp(500, 120, eOut(u)), 500, eIn(w)), -10, .9, 0);
          ap(ven, kB > 0 && t > t_.veneno - .4 && t < t_.regresaba ? pop(t, t_.veneno - .4, .3) : 0, 200, -200, .7, 20);
        }
        gente.forEach((p, i) => ap(p, fC ? pop(t, t_.murieron - (LARGA ? 3.4 : .5) + i * .08, .3) : 0, F(-450 + i * 150, -330 + (i % 4) * 220), F(-80, -120 + Math.floor(i / 4) * 230), F(1.6, .9) * (i === 6 && LARGA ? .75 : 1)));
        ap(c7, fC ? pop(t, t_.murieron - .2, .35) : 0, 0, F(230, 300), F(1.3, 1), -3);
        if (LARGA) ap(c12, pop(t, t_.pequena - .3, .4), 450, -330, 1.1);
      };
    };

    // 4) (larga) La pista: alguien abría las cápsulas en las tiendas y las regresaba al anaquel
    B.pista = v => {
      setSeed(8); const s = K.nueva(K.oscuro, v);
      const ana = G(s.st, Q.anaquel()), mano = G(s.st, Q.mano()), ven = G(s.st, Q.veneno()), cN = chip(s.st, 'Nadie podía notarlo', 44, NAVY2, YE);
      return t => {
        const t0 = v[0][0]; ap(ana, pop(t, t0 + .1, .45), -40, -80, 1.35);
        const u = prog(t, t_.sacaba, t_.veneno - t_.sacaba), w = prog(t, t_.dejar - .2, .8);
        ap(mano, t > t_.sacaba - .3 ? 1 : 0, lerp(lerp(760, 260, eOut(u)), 760, eIn(w)), -60, 1.35);
        ap(ven, t > t_.veneno - .4 && t < t_.dejar ? pop(t, t_.veneno - .4, .3) : 0, 430, -330, 1.1, 20);
        ap(cN, pop(t, t_.nadie - .2, .4), -40, 340, 1.3);
      };
    };

    // 5) Nunca encontraron al culpable… y la forma de vender medicinas cambió
    B.cambio = v => {
      setSeed(9); const s = K.nueva(GD.fondo.calma(W, H), v);
      const exp = G(s.st, Q.expediente()), sel = exp.querySelector('.sello');
      const fr = LARGA ? null : G(s.st, Q.frasco()), cN = LARGA ? null : chip(s.st, 'Si alguien la abre, se nota', 42, NAVY2, YE);
      const ret = LARGA ? G(s.st, Q.anaquel()) : null, cR = LARGA ? chip(s.st, 'Retiraron sus frascos de todo el país', 38, '#fff', NAVY) : null;
      const mz = LARGA ? G(s.st, Q.mazo()) : null, cL = LARGA ? G(s.st, D.etiqueta(['1983: una ley contra', 'quien altere un producto'], 36)) : null;
      return t => {
        const t0 = v[0][0], dos = LARGA ? t > t_.empresa - .6 : t > t_.desde - .4, k1 = 1 - prog(t, LARGA ? t_.empresa - .6 : t_.desde - .4, .3);
        ap(exp, pop(t, t0 + .1, .45) * k1, 0, F(-60, -60), F(1.3, 1.15), -3);
        const ks = golpe(t, t_.culpable - .1); sel.setAttribute('opacity', ks > 0 ? 1 : 0); sel.setAttribute('transform', `rotate(-12) scale(${Math.max(ks, .001).toFixed(3)})`);
        if (!LARGA) { ap(fr, dos ? pop(t, t_.desde - .3, .45) : 0, 0, -60, 1.3, -4 + 3 * Math.sin(t * 3)); ap(cN, pop(t, t_.nota - .5, .4), 0, 300, 1); }
        else {
          const kR = dos ? pop(t, t_.empresa - .5, .4) * (1 - prog(t, t_.a1983 - .6, .3)) : 0; ap(ret, kR, 0, -80, .9); ap(cR, kR, 0, 280, 1.1);
          ret.setAttribute('opacity', 1); [...ret.querySelectorAll('g')].forEach((g, i) => g.setAttribute('opacity', (1 - prog(t, t_.empresa + .3 + i * .12, .3)).toFixed(2)));
          ap(mz, pop(t, t_.a1983 - .4, .45), -250, -60, 1.7); ap(cL, pop(t, t_.ley - .4, .4), 280, -40, 1.35);
        }
        return { shake: t > t_.culpable - .1 && t < t_.culpable + .05 ? 6 : 0 };
      };
    };

    // 6) (larga) Los sellos de seguridad: caja cerrada, sello en el frasco y otro bajo la tapa
    B.sellos = v => {
      setSeed(10); const s = K.nueva(GD.fondo.calma(W, H), v);
      const f2 = Q.frasco(), f3 = Q.frasco();
      const its = [[Q.caja(), ['1 · Caja cerrada'], 'caja'], [f2, ['2 · Sello en el frasco'], 'selloF'], [f3, ['3 · Sello bajo la tapa'], 'tapa']].map(([svg, l, w]) => [item(s.st, `<g transform="scale(.75)">${svg}</g>`, l, null, 175, 28), w]);
      const t3 = its[2][0].querySelector('.tapa'), cN = chip(s.st, 'Si alguien las abre, se nota', 44, NAVY2, YE);
      return t => {
        const t0 = v[0][0]; its.forEach(([g, w], i) => ap(g, pop(t, t_[w] - .3, .4), -450 + i * 450, -140, 1.25));
        t3.setAttribute('transform', `translate(${(80 * eOut(prog(t, t_.tapa, .6))).toFixed(1)} ${(-60 * eOut(prog(t, t_.tapa, .6))).toFixed(1)}) rotate(${(25 * eOut(prog(t, t_.tapa, .6))).toFixed(1)})`);
        ap(cN, pop(t, t_.nota - .4, .4), 0, 330, 1.3);
      };
    };

    // 7) El consejo: sello roto, no te la lleves; nada de tianguis (larga: revisa 3 cosas)
    B.consejo = v => {
      setSeed(11); const s = K.nueva(GD.fondo.calma(W, H), v);
      const ti = G(s.st, BqDib.tianguis()), xT = G(s.st, tache(60)), cT = chip(s.st, LARGA ? 'Ni en el tianguis ni en la calle' : 'No las compres en el tianguis', 40, '#fff', RED);
      let roto, xR, cR, its, tit;
      if (!LARGA) { roto = G(s.st, Q.frasco()); roto.querySelector('.banda').innerHTML = `<path d="M-70,-128 L-10,-128 L-20,-106 L-70,-106Z M10,-128 L70,-128 L70,-106 L0,-106Z" fill="#9ED3F0" opacity=".85" stroke="#3A3A3A" stroke-width="3"/>`; roto.querySelector('.tapa').setAttribute('transform', 'translate(30 -20) rotate(14)'); xR = G(s.st, tache(60)); cR = G(s.st, D.etiqueta(['Si el sello está roto,', 'no te la lleves'], 40, '#fff', RED)); }
      else { tit = chip(s.st, 'Antes de tomarte una medicina, revisa 3 cosas', 38, '#fff', NAVY);
        its = [[`<g transform="scale(.6)">${Q.frasco()}</g>`, ['Sello completo'], 'selloR'], [`<g transform="scale(.9)">${Q.caducidad()}</g>`, ['Que no esté caducada'], 'caducada'], [`<g transform="scale(.85)">${Q.registro()}</g>`, ['Registro sanitario'], 'registroR']].map(([svg, l, w]) => [item(s.st, svg, l, 'si', 130, 28), w]); }
      return t => {
        const t0 = v[0][0];
        if (!LARGA) {
          const k1 = 1 - prog(t, t_.tianguis - .6, .3);
          ap(roto, pop(t, t0 + .1, .45) * k1, 0, -70, 1.35, -6); ap(xR, golpe(t, t_.roto) * k1, 90, -130, 1); ap(cR, pop(t, t_.roto - .2, .4) * k1, 0, 270, 1);
          ap(ti, pop(t, t_.tianguis - .5, .45), 0, -60, 1.3); ap(xT, golpe(t, t_.tianguis - .1), 0, -60, 1.2); ap(cT, pop(t, t_.tianguis, .4), 0, 270, 1);
        } else {
          const k1 = 1 - prog(t, t_.tianguis - .6, .3);
          ap(tit, pop(t, t_.tres - .4, .4) * k1, 0, -380, 1.25); its.forEach(([g, w], i) => ap(g, pop(t, t_[w] - .3, .4) * k1, -450 + i * 450, -100, 1.25));
          ap(ti, pop(t, t_.tianguis - .5, .45), -150, -100, 1.7); ap(xT, golpe(t, t_.tianguis - .1), -150, -100, 1.5); ap(cT, pop(t, t_.calle - .3, .4), 300, 220, 1.3);
        }
        return { shake: t > t_.tianguis - .1 && t < t_.tianguis + .05 ? 5 : 0 };
      };
    };

    // 8) Farmacias 24 Horas: medicinas selladas y con registro sanitario (larga: y médico para revisarte)
    B.farmacia = v => {
      setSeed(12); const s = K.nueva(`<rect width="${W}" height="${H}" fill="#8FD0FF"/>`, v);
      const sol = G(s.st, N.sol(50)), su = N.sucursal(760, K.LOGO); G(s.st, `<rect x="-1200" y="300" width="2400" height="600" fill="#8F98AE"/><rect x="-1200" y="300" width="2400" height="22" fill="#C9CED9"/>`);
      const tienda = G(s.st, su.fondo), neon = tienda.querySelector('.neon'), caja = G(s.st, Q.caja()), ok = G(s.st, palomita(40));
      const c1 = chip(s.st, 'Selladas', 42, '#fff', OK), c2 = chip(s.st, 'Con registro sanitario', 40, '#fff', NAVY), cM = LARGA ? chip(s.st, 'Médico para revisarte', 38, NAVY2, YE) : null;
      return t => {
        const t0 = v[0][0]; ap(sol, 1, F(-500, 380), F(-330, 60), 1, t * 10);
        tr(tienda, F(-170, 0), F(300, 380) + 200 * (1 - eOut(prog(t, t0 + .05, .45))), F(.72, .7)); if (neon) neon.setAttribute('opacity', (.75 + .25 * Math.sin(t * 7)).toFixed(2));
        ap(caja, pop(t, t_.selladas - .5, .45), F(400, -230), F(-190, -110), F(1.05, .7), 4); ap(ok, golpe(t, t_.selladas - .1), F(510, -150), F(-350, -220), 1.2);
        ap(c1, pop(t, t_.selladas - .2, .4), F(400, 170), F(60, -200), F(1.2, 1)); ap(c2, pop(t, t_.registroF - .3, .4), F(400, 140), F(150, -110), F(1.2, 1));
        if (LARGA) ap(cM, pop(t, t_.medicoF - .3, .4), 400, 250, 1.2);
      };
    };

    // 9) Cierre
    B.cierre = v => {
      setSeed(13); const s = K.nueva(GD.fondo.calma(W, H), v);
      const logo = G(s.st, `<rect x="-300" y="-140" width="600" height="280" rx="40" fill="#fff" stroke="${NAVY2}" stroke-width="6"/><image href="${K.LOGO}" x="-250" y="-110" width="500" height="219"/>`);
      const contigo = G(s.st, rotulo('¡Estamos contigo!', 92, YE, 16)), cT = chip(s.st, 'Medicinas selladas y con registro sanitario', F(34, 30), '#fff', NAVY);
      return t => { const t0 = v[0][0]; ap(logo, pop(t, t0 + .05, .45), 0, -170 + 6 * Math.sin(t * 1.8), .95); ap(contigo, pop(t, t_.estamos - .1, .4), 0, 40, .9, -3 + 2 * Math.sin(t * 2)); ap(cT, pop(t, t0 + .35, .4), 0, 180, 1); };
    };

    // ---------- Ania ----------
    const { PRES, SEN, NO, UNO, DOS, TRES } = K;
    const poseAnia = t => K.poseBase(t, {
      izq: [[0, 'abajo'], [t_.ganchoI - .1, 'pensar'], [t_.historiaI, 'explica'], [t_.cambioI, 'cadera'], [t_.sellosI, 'explica'], [t_.consejoI, 'explica'], [t_.farmaciaI - .1, 'bolsa'], [t_.cierreI - .1, 'saludo']],
      der: [[0, 'abajo'], [t_.ganchoI - .1, PRES], [t_.siete - .2, SEN], [t_.historiaI, PRES], [t_.murieron - .3, SEN], [t_.pistaI, PRES], [t_.nadie - .2, NO], [t_.cambioI, PRES], [t_.culpable - .2, SEN],
        [t_.sellosI, PRES], [t_.caja - .2, UNO], [t_.selloF - .2, DOS], [t_.tapa - .2, TRES], [t_.consejoI, PRES], [t_.roto - .2, NO], [t_.selloR - .2, UNO], [t_.caducada - .2, DOS], [t_.registroR - .2, TRES], [t_.tianguis - .2, NO],
        [t_.farmaciaI - .1, PRES], [t_.selladas - .2, SEN], [t_.cierreI - .1, 'cadera']],
      enfasis: [t_.siete, t_.muertes, t_.a1982, t_.veneno, t_.murieron, t_.culpable, t_.nota, t_.roto, t_.tianguis, t_.selladas, t_.registroF, t_.estamos, t_.a1983, t_.tres],
      no: [[t_.roto - .1, t_.roto + .6], [t_.tianguis - .1, t_.tianguis + .6]],
      tilt: [[t_.ganchoI, t_.historiaI, -7], [t_.lupitaI, t_.consejoI, 6]],
      guino: [t_.quejandote + .8], cerrados: [t_.estamos]
    });

    return K.armado({
      salas: () => t_.salas, ganchoI: () => t_.ganchoI, cierreI: () => t_.cierreI, poseAnia,
      E: () => {
        tiempos(); const sal = t_.salas;
        const L = LARGA ? [[B.gancho, [[t_.ganchoI - .25, t_.historiaI - .2]]], [B.historia, [[t_.historiaI - .2, t_.pistaI - .2]]], [B.pista, [[t_.pistaI - .2, t_.cambioI - .2]]], [B.cambio, [[t_.cambioI - .2, t_.sellosI - .2]]],
          [B.sellos, [[t_.sellosI - .2, t_.lupitaI - .3]]], [B.consejo, [[t_.consejoI - .2, t_.farmaciaI - .2]]]]
          : [[B.gancho, [[t_.ganchoI - .25, t_.historiaI - .2]]], [B.historia, [[t_.historiaI - .2, t_.cambioI - .2]]], [B.cambio, [[t_.cambioI - .2, t_.lupitaI - .3]]], [B.consejo, [[t_.consejoI - .2, t_.farmaciaI - .2]]]];
        return [[B.sala, sal], ...L, [B.farmacia, [[t_.farmaciaI - .2, t_.cierreI - .15]]], [B.cierre, [[t_.cierreI - .15, K.DUR + 5]]]];
      }
    }, t_);
  };
})();
