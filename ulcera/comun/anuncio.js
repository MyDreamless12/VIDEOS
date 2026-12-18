// Video «El doctor que se tomó un vaso de bacterias»: escenas y actuación para las dos versiones (redes 9:16 corta, sala 16:9 larga).
// Uso: arrancar(M => Ulcera(M, 'redes' | 'sala')). Usa herramientas/kit_mitos.js (KitMitos) y comun/dibujos.js (UlDib).
// La historia: Warren y Marshall (Perth, Australia) descubrieron la Helicobacter pylori; en 1984 Marshall se la tomó; Nobel 2005.
(() => {
  window.Ulcera = (M, VER) => {
    const K = KitMitos(M, VER), { F, V, W, H, LARGA, NAVY, NAVY2, RED, YE, OK, ap, chip, rotulo, tache, palomita, pulso, golpe, item } = K;
    const { prog, eOut, eIn, eIO, lerp, pop, G, tr, op, T: Tw, inicio, setSeed, rnd, mouthAt } = M;
    const Q = UlDib, D = DiDib, TD = TrDib, GD = GenDib, N = Noche, B = {}, t_ = {};
    const S = (e, w, n) => Tw(e, w, n);

    function tiempos() {
      Object.assign(t_, { lupitaI: inicio('lupita'), chileL: S('lupita', 'chile'), ulceraL: S('lupita', 'ulcera'), ganchoI: inicio('gancho'), chileG: S('gancho', 'chile'), ulceraG: S('gancho', 'ulcera'), vasoG: S('gancho', 'vaso'), demostrar: S('gancho', 'demostrar'),
        vasoI: inicio('vaso'), vaso: S('vaso', 'vaso'), razon: S('vaso', 'razon'), nobelI: inicio('nobel'), nobel: S('nobel', 'nobel'),
        hoyI: inicio('hoy'), causas: S('hoy', 'causas'), helico: S('hoy', 'helicobacter'), antiinf: S('hoy', 'antiinflamatorios'),
        consejoI: inicio('consejo'), cae: S('consejo', 'cae'), arde: S('consejo', 'arde'), automed: S('consejo', 'automediques'), medicoC: S('consejo', 'medico'),
        farmaciaI: inicio('farmacia'), medicoF: S('farmacia', 'medico'), cierreI: inicio('cierre'), estamos: S('cierre', 'estamos') });
      t_.rodI = inicio(LARGA ? 'rodrigo2' : 'rodrigo');
      if (!LARGA) Object.assign(t_, { historiaI: inicio('historia'), chileH: S('historia', 'chile'), estres: S('historia', 'estres'), acido: S('historia', 'acido'), australia: S('historia', 'australia'),
        bacteriaH: S('historia', 'bacteria'), nadie: S('historia', 'nadie'), enfermo: S('vaso', 'enfermo') });
      else Object.assign(t_, { rodrigo1I: inicio('rodrigo1'), cuento: S('gancho', 'cuento'), historiaI: inicio('antes'), chileH: S('antes', 'chile'), estres: S('antes', 'estres'), acido: S('antes', 'acido'),
        dieta: S('antes', 'dieta'), antiacidos: S('antes', 'antiacidos'), aguantarse: S('antes', 'aguantarse'),
        warrenI: inicio('warren'), perth: S('warren', 'perth'), espiral: S('warren', 'espiral'), cultivarla: S('warren', 'cultivarla'), nada: S('warren', 'nada'), semana: S('warren', 'semana'), incubadora: S('warren', 'incubadora'), crecio: S('warren', 'crecio'),
        nadieI: inicio('nadie'), acidoN: S('nadie', 'acido'), imposible: S('nadie', 'imposible'),
        a1984: S('vaso', '1984'), nauseas: S('vaso', 'nauseas'), vomito: S('vaso', 'vomito'), aliento: S('vaso', 'aliento'), inflamacion: S('vaso', 'inflamacion'), enfermo: S('vaso', 'nauseas'),
        a2005: S('nobel', '2005'), mitad: S('hoy', 'mitad'), mayoria: S('hoy', 'mayoria'),
        senalesI: inicio('senales'), ardor: S('senales', 'ardor'), llenas: S('senales', 'llenas'), vomitas: S('senales', 'vomitas'), heces: S('senales', 'heces'), urgencias: S('senales', 'urgencias'),
        ulceras: S('consejo', 'ulceras') });
      t_.salas = [[0, t_.ganchoI - .25], [t_.rodI - .3, t_.consejoI - .2]];
    }

    // 1) La sala: doña Lupita regaña al señor Rodrigo por el chile; al final, él pregunta si sí se lo puede comer
    B.sala = v => {
      const { s, R, L, parp, lugar } = K.sala(v), ch = G(s.b, Q.chile()), signos = G(s.b, rotulo('¡!', 90, RED));
      return t => {
        const final = t > t_.rodI - .5, g = lugar(final), k = g.k, habR = K.habla('rodrigo', t);
        const muerde = !final && !habR && Math.sin(t * 5) > .6;
        R.pose({ ojos: final ? (habR ? 'abiertos' : 'feliz') : habR ? 'abiertos' : parp(t), cejas: final ? 'alegre' : habR ? 'dolor' : 'normal', boca: !habR && final ? 'sonrisa' : muerde ? 'o' : 'cerrada', habla: habR ? mouthAt(t) : 0,
          pIzq: 'sentado', pDer: 'sentado', sombra: false, tilt: habR ? 5 * Math.sin(t * 3) : 0, izq: 'abajo', der: final ? [150, 20, 'puno', 172] : muerde ? [145, 118, 'puno', 250] : [70, -60, 'puno', 30] }).placeC(g.rx, g.ry, g.ss);
        const md = R.mano(1, 0, 10); ap(ch, 1, md.x, md.y - 30 * k, k * .5, final ? -20 + 8 * Math.sin(t * 6) : 30);
        const habL = K.habla('lupita', t), regana = !final;
        L.pose({ ojos: regana && habL ? 'molesto' : final ? 'medio' : parp(t), cejas: 'serio', boca: !habL ? 'molesta' : 'cerrada', habla: habL ? mouthAt(t) : 0,
          izq: 'jarra', der: regana && habL ? [30 + 8 * Math.sin(t * 12), -110, 'abierta', 150] : 'jarra', tilt: habL ? 5 * Math.sin(t * 4) : 6 }).place(g.lx, g.ly, g.ls);
        ap(signos, !final && t > t_.ulceraL - .2 ? pop(t, t_.ulceraL - .2, .35) * (1 - prog(t, t_.ganchoI - .5, .2)) : 0, L.cabeza().x + 100 * k, L.cabeza().y - 60 * k, k * .7, -8);
        return {};
      };
    };

    // 2) ¿El chile da úlcera? Un doctor se tomó un vaso de bacterias para demostrar que no
    B.gancho = v => {
      setSeed(6); const s = K.nueva(GD.fondo.morado(W, H), v);
      const ch = G(s.st, Q.chile()), q = G(s.st, rotulo('¿ÚLCERA?', F(84, 72), '#7FF3FF')), va = G(s.st, Q.vaso()), cV = G(s.st, rotulo('¡Se tomó esto!', F(64, 58), YE)), x = G(s.st, tache(60));
      return t => {
        const t0 = v[0][0], dos = t > t_.vasoG - .5, k1 = 1 - prog(t, t_.vasoG - .5, .3);
        ap(ch, pop(t, t0 + .05, .45) * (dos ? .0 + k1 : 1), F(-200, 0), F(-60, -60), F(1.8, 1.6), 20 + 6 * Math.sin(t * 4));
        ap(q, pop(t, t_.ulceraG - .2, .4) * k1, F(230, 0), F(-200, 260), 1, -4);
        ap(va, dos ? pop(t, t_.vasoG - .4, .45) : 0, F(-150, 0), F(-40, -80), F(1.5, 1.35), 4 * Math.sin(t * 3)); ap(cV, dos ? pop(t, t_.vasoG, .4) : 0, F(250, 0), F(-40, 270), 1, -3);
        ap(x, 0, 0, 0);
      };
    };

    // 3) Lo que se creía en los ochenta (larga: dieta blanda, antiácidos… y aguantarse); en la corta, también los dos médicos de Australia
    B.historia = v => {
      setSeed(7); const s = K.nueva(GD.fondo.calma(W, H), v);
      const its = [[Q.chile(), ['Chile'], 'chileH'], [D.tormenta(), ['Estrés'], 'estres'], [`<path d="M0,-70 C30,-20 50,10 50,30 C50,60 26,80 0,80 C-26,80 -50,60 -50,30 C-50,10 -30,-20 0,-70Z" fill="#B7E36B" stroke="#3A3A3A" stroke-width="6"/>`, ['Ácido'], 'acido']]
        .map(([svg, l, w]) => [item(s.st, `<g transform="scale(.8)">${svg}</g>`, l, null, 120, 34), w]);
      const tit = chip(s.st, 'Lo que se creía en los años 80', 42, '#fff', NAVY);
      const pl = LARGA ? G(s.st, Q.plato()) : null, cA = LARGA ? chip(s.st, 'Dieta blanda y antiácidos…', 40, NAVY2, '#fff') : null, cAg = LARGA ? G(s.st, rotulo('…y aguantarse', 60, YE)) : null;
      const pin = LARGA ? null : G(s.st, SeDib.pin('Australia')), mic = LARGA ? null : G(s.st, Q.microscopio()), hp = LARGA ? null : G(s.st, Q.hpylori(1.1)), cN = LARGA ? null : G(s.st, rotulo('Nadie les creyó', 64, YE));
      return t => {
        const t0 = v[0][0], fB = LARGA ? t > t_.dieta - .6 : t > t_.australia - .5, k1 = 1 - prog(t, LARGA ? t_.dieta - .6 : t_.australia - .5, .3);
        ap(tit, pop(t, t0 + .1, .4) * k1, 0, F(-380, -230), 1.1);
        its.forEach(([g, w], i) => ap(g, pop(t, t_[w] - .3, .4) * k1, F(-400 + i * 400, -280 + i * 280), F(-60, -20), F(1.7, 1)));
        if (LARGA) { ap(pl, fB ? pop(t, t_.dieta - .5, .45) : 0, -150, -100, 2.2); ap(cA, fB ? pop(t, t_.dieta - .3, .4) : 0, -150, 140, 1.1); ap(cAg, pop(t, t_.aguantarse - .3, .4), 300, 0, 1, -6 + 3 * Math.sin(t * 5)); }
        else {
          ap(pin, fB ? pop(t, t_.australia - .4, .4) : 0, -270, -160, .8); ap(mic, fB ? pop(t, t_.australia - .2, .45) : 0, 120, -80, .85);
          ap(hp, pop(t, t_.bacteriaH - .3, .4), -200, 120, 1, 8 * Math.sin(t * 3)); ap(cN, pop(t, t_.nadie - .2, .4), 0, 300, 1, -3);
        }
      };
    };

    // 4) (larga) Warren ve la bacteria en espiral; no crece… hasta que las vacaciones de Semana Santa la dejan crecer
    B.warren = v => {
      setSeed(8); const s = K.nueva(GD.fondo.lab(W, H), v);
      const pin = G(s.st, SeDib.pin('Perth, Australia', '#fff')), mic = G(s.st, Q.microscopio()), hp = G(s.st, Q.hpylori(1.4)), cE = chip(s.st, 'Una bacteria en espiral', 40, '#fff', NAVY);
      const pl = G(s.st, AbDib.placa()), xN = G(s.st, tache(40)), cal = G(s.st, GD.calendario().replace('>1</text>', '>+5</text>').replace('años', 'días')), cS = chip(s.st, 'Vacaciones de Semana Santa', 40, NAVY2, YE);
      const inc = G(s.st, Q.incubadora()), hp2 = Array.from({ length: 5 }, () => G(s.st, Q.hpylori(.35))), cC = G(s.st, rotulo('¡Creció!', 76, YE));
      return t => {
        const t0 = v[0][0], f2 = t > t_.cultivarla - .5, k1 = 1 - prog(t, t_.cultivarla - .5, .3);
        ap(pin, pop(t, t0 + .1, .4) * k1, -420, -260, .9); ap(mic, pop(t, t_.perth + .3, .45) * k1, -150, -60, 1.6); ap(hp, pop(t, t_.espiral - .4, .45) * k1, 320, -80, 1.4, 6 * Math.sin(t * 3)); ap(cE, pop(t, t_.espiral - .1, .4) * k1, 320, 150, 1.2);
        ap(pl, f2 ? pop(t, t_.cultivarla - .4, .45) : 0, -330, -150, 1.6); ap(xN, t > t_.nada - .1 && t < t_.semana - .3 ? golpe(t, t_.nada - .1) : 0, -230, -200, 1);
        ap(cal, pop(t, t_.semana - .4, .45), -380, 200, 1); ap(cS, pop(t, t_.semana - .2, .4) * (1 - prog(t, t_.crecio - .5, .3)), 80, 215, 1);
        ap(inc, pop(t, t_.incubadora - .4, .45), 330, -100, 1.7);
        hp2.forEach((h, i) => ap(h, pop(t, t_.crecio - .3 + i * .1, .3), -400 + i * 35, -160 + (i % 2) * 26, 1.3, i * 40 + t * 30));
        ap(cC, pop(t, t_.crecio - .1, .4), 320, 200, 1, -4);
      };
    };

    // 5) (larga) Nadie les creía: ¿una bacteria en el ácido del estómago? ¡Imposible!
    B.nadie = v => {
      setSeed(9); const s = K.nueva(GD.fondo.morado(W, H), v);
      const es = G(s.st, Q.estomago()), gotas = Array.from({ length: 6 }, () => G(s.st, `<path d="M0,-30 C14,-8 22,6 22,14 C22,28 12,36 0,36 C-12,36 -22,28 -22,14 C-22,6 -14,-8 0,-30Z" fill="#B7E36B" stroke="#3A3A3A" stroke-width="4"/>`)), cI = G(s.st, rotulo('¡¿IMPOSIBLE?!', 80, YE));
      return t => {
        const t0 = v[0][0]; ap(es, pop(t, t0 + .1, .45), -120, -40, 1.6);
        gotas.forEach((g, i) => ap(g, pop(t, t_.acidoN - .3 + i * .1, .3), -320 + i * 80 + 10 * Math.sin(t * 3 + i), -280 + ((t * 120 + i * 60) % 300), 1));
        ap(cI, pop(t, t_.imposible - .2, .4), 300, 220, 1, -5);
      };
    };

    // 6) El vaso: Marshall se toma las bacterias y se enferma del estómago — ¡tenía razón!
    B.vaso = v => {
      setSeed(10); const s = K.nueva(GD.fondo.calma(W, H), v);
      const sil = G(s.st, Q.silueta()), va = G(s.st, Q.vaso()), cM = chip(s.st, LARGA ? 'Barry Marshall, 1984' : 'Barry Marshall', 38, '#fff', NAVY);
      const es = G(s.st, Q.estomago()), ul = es.querySelector('.ulcera'), ray = G(s.st, TD.estallido('¡AY!', 60, YE, RED)), cR = G(s.st, rotulo('¡Tenía razón!', F(76, 66), YE));
      const sint = LARGA ? [['Náuseas', 'nauseas'], ['Vómito', 'vomito'], ['Mal aliento', 'aliento']].map(([l, w]) => [chip(s.st, l, 36, '#fff', RED), w]) : [];
      return t => {
        const t0 = v[0][0], dos = t > t_.enfermo - .5, k1 = 1 - prog(t, t_.enfermo - .5, .3), bebe = eIO(prog(t, t_.vaso, 1));
        const sx = F(-150, -120), sy = F(-20, 0), sc = F(1.8, 1.1);
        ap(sil, pop(t, t0 + .1, .45) * k1, F(-150, -120), F(-20, 0), sc); ap(cM, pop(t, t0 + .3, .4) * k1, F(-150, -120), F(300, 280), 1);
        ap(va, pop(t, t0 + .3, .4) * k1, sx + lerp(110, 48, bebe) * sc, sy + lerp(-20, -12, bebe) * sc, F(.95, .6), -55 * bebe);
        ap(es, dos ? pop(t, t_.enfermo - .4, .45) : 0, F(-40, 0), F(-60, -60), F(1.8, 1.3), 4 * Math.sin(t * 20) * pulso(t, t_.enfermo, 1.5));
        ul.setAttribute('opacity', prog(t, t_.enfermo, .6).toFixed(2));
        ap(ray, dos ? pulso(t, t_.enfermo, 1) : 0, F(220, 200), F(-220, -230), 1, 8);
        sint.forEach(([c, w], i) => ap(c, pop(t, t_[w] - .2, .35), 420, -220 + i * 100, 1.25));
        ap(cR, pop(t, t_.razon - .2, .4), F(0, 0), F(300, 290), 1, -4);
      };
    };

    // 7) El Premio Nobel (larga: Warren y Marshall, 20 años después)
    B.nobel = v => {
      setSeed(11); const s = K.nueva(GD.fondo.morado(W, H), v);
      const me = G(s.st, Q.medalla()), cN = chip(s.st, LARGA ? 'Warren y Marshall · Premio Nobel de Medicina' : 'Premio Nobel de Medicina', F(38, 36), NAVY2, YE);
      const conf = Array.from({ length: 22 }, (_, i) => ({ e: G(s.st, `<rect x="-8" y="-14" width="16" height="28" rx="4" fill="${['#FFD43B', '#FD4E57', '#20B26B', '#4F8FD6', '#F28AB8'][i % 5]}"/>`), x: (rnd() - .5) * 900, v: 300 + rnd() * 300, ph: rnd() * 6 }));
      return t => {
        const t0 = v[0][0], tn = LARGA ? t_.a2005 : t_.nobel; ap(me, pop(t, tn - .5, .5), 0, F(-60, -40), F(1.5, 1.4), 6 * Math.sin(t * 2)); ap(cN, pop(t, tn - .2, .4), 0, F(260, 290), 1);
        conf.forEach(c => { const u = t - tn + .3; ap(c.e, u > 0 && u < 2 ? 1 : 0, c.x + 20 * Math.sin(t * 5 + c.ph), -420 + u * c.v, 1, t * 200 + c.ph * 50); });
      };
    };

    // 8) Hoy: las causas más comunes son la bacteria y abusar de los antiinflamatorios (larga: casi la mitad del mundo la trae)
    B.hoy = v => {
      setSeed(12); const s = K.nueva(GD.fondo.calma(W, H), v);
      const tit = chip(s.st, 'Las causas más comunes de la úlcera', 42, '#fff', NAVY), hp = item(s.st, Q.hpylori(1.2), ['Helicobacter pylori'], null, 110, 32), an = item(s.st, Q.antiinf(), ['Abusar de los', 'antiinflamatorios'], null, 140, 32);
      const mu = LARGA ? G(s.st, AbDib.mundo()) : null, cM = LARGA ? G(s.st, D.etiqueta(['Casi la mitad del mundo', 'trae la bacteria'], 38)) : null, cS = LARGA ? chip(s.st, 'La mayoría, sin molestias', 36, NAVY2, YE) : null;
      return t => {
        const t0 = v[0][0], f2 = LARGA && t > t_.mitad - .6, k1 = LARGA ? 1 - prog(t, t_.mitad - .6, .3) : 1;
        ap(tit, pop(t, t_.causas - .4, .4) * k1, 0, F(-380, -230), 1.1);
        ap(hp, pop(t, t_.helico - .4, .45) * k1, F(-260, 0), F(-80, -110), F(1.3, 1)); ap(an, pop(t, t_.antiinf - .5, .45) * k1, F(270, 0), F(-80, 170), F(1.2, .9));
        if (LARGA) { ap(mu, f2 ? pop(t, t_.mitad - .5, .45) : 0, -230, -60, 1.3, t * 6); ap(cM, f2 ? pop(t, t_.mitad - .2, .4) : 0, 250, -100, 1.1); ap(cS, pop(t, t_.mayoria - .3, .4), 250, 80, 1.1); }
      };
    };

    // 9) (larga) Señales: ardor, llenura; alarma: vomitar sangre o heces negras → urgencias
    B.senales = v => {
      setSeed(13); const s = K.nueva(GD.fondo.calma(W, H), v);
      const it = [[Q.llama(), ['Ardor en', 'el estómago'], 'ardor'], [Q.plato(), ['Te llenas', 'muy rápido'], 'llenas'], [Q.alerta(), ['Vomitas', 'sangre'], 'vomitas'], [Q.alerta(), ['Heces', 'negras'], 'heces']].map(([svg, l, w]) => [item(s.st, svg, l, null, 150, 30), w]);
      const tit = chip(s.st, 'Pon atención si tienes…', 42, '#fff', NAVY), cU = G(s.st, D.etiqueta(['¡Urgencias', 'de inmediato!'], 40, '#fff', RED));
      return t => { const t0 = v[0][0]; ap(tit, pop(t, t0 + .1, .4), 0, -390, 1.1); it.forEach(([g, w], i) => ap(g, pop(t, t_[w] - .3, .4), -360 + i * 300, -110, 1.1)); ap(cU, pop(t, t_.urgencias - .3, .4), 160, 230, 1.1, -2); };
    };

    // 10) El consejo: si te cae bien, sí; si te arde seguido, no te automediques: que te revise un médico
    B.consejo = v => {
      setSeed(14); const s = K.nueva(GD.fondo.calma(W, H), v);
      const it = [[Q.chile(), ['Si te cae bien, sí'], 'cae', 'si'], [`<g transform="translate(-25 15) scale(.85)">${Q.antiinf()}</g>`, ['No te automediques'], 'automed', 'no'], [GD.estetoscopio(), ['Que te revise', 'un médico'], 'medicoC', null]].map(([svg, l, w, m]) => [item(s.st, `<g transform="scale(${F(1, .8)})">${svg}</g>`, l, m, F(150, 130), 32), w]);
      const cT = LARGA ? G(s.st, D.etiqueta(['Hoy muchas úlceras se curan con', 'el tratamiento que indique el médico'], 34, '#fff', OK)) : null;
      return t => {
        const t0 = v[0][0]; it.forEach(([g, w], i) => ap(g, pop(t, t_[w] - .3, .4), F(-330 + i * 420, [-230, 230, 0][i]), F(-110, [-140, -140, 170][i]), F(1.1, .95)));
        if (LARGA) ap(cT, pop(t, t_.ulceras - .3, .4), 0, 290, 1.05);
      };
    };

    // 11) Farmacias 24 Horas: médico para revisarte
    B.farmacia = v => {
      setSeed(15); const s = K.nueva(`<rect width="${W}" height="${H}" fill="#8FD0FF"/>`, v);
      const sol = G(s.st, N.sol(50)), su = N.sucursal(760, K.LOGO); G(s.st, `<rect x="-1200" y="300" width="2400" height="1400" fill="#8F98AE"/><rect x="-1200" y="300" width="2400" height="22" fill="#C9CED9"/>`);
      const tienda = G(s.st, su.fondo), neon = tienda.querySelector('.neon'), est = G(s.st, GD.estetoscopio()), cM = chip(s.st, 'Médico para revisarte', F(46, 42), '#fff', NAVY);
      return t => {
        const t0 = v[0][0]; ap(sol, 1, F(-500, 380), F(-330, 60), 1, t * 10);
        tr(tienda, F(-170, 0), F(300, 380) + 200 * (1 - eOut(prog(t, t0 + .05, .45))), F(.72, .7)); if (neon) neon.setAttribute('opacity', (.75 + .25 * Math.sin(t * 7)).toFixed(2));
        ap(est, pop(t, t_.medicoF - .4, .45), F(400, -150), F(-160, -150), F(1.1, .9), 4 * Math.sin(t * 2)); ap(cM, pop(t, t_.medicoF - .2, .4), F(400, 120), F(60, -150), F(1.1, 1));
      };
    };

    // 12) Cierre
    B.cierre = v => {
      setSeed(16); const s = K.nueva(GD.fondo.calma(W, H), v);
      const logo = G(s.st, `<rect x="-300" y="-140" width="600" height="280" rx="40" fill="#fff" stroke="${NAVY2}" stroke-width="6"/><image href="${K.LOGO}" x="-250" y="-110" width="500" height="219"/>`);
      const contigo = G(s.st, rotulo('¡Estamos contigo!', 92, YE, 16)), cT = chip(s.st, 'Médico para revisarte', F(36, 32), '#fff', NAVY);
      return t => { const t0 = v[0][0]; ap(logo, pop(t, t0 + .05, .45), 0, -170 + 6 * Math.sin(t * 1.8), .95); ap(contigo, pop(t, t_.estamos - .1, .4), 0, 40, .9, -3 + 2 * Math.sin(t * 2)); ap(cT, pop(t, t0 + .35, .4), 0, 180, 1); };
    };

    // ---------- Ania ----------
    const { PRES, SEN, NO, UNO, DOS, TRES, CUATRO } = K;
    const poseAnia = t => K.poseBase(t, {
      izq: [[0, 'abajo'], [t_.ganchoI - .1, 'pensar'], [t_.historiaI, 'explica'], [t_.warrenI, 'explica'], [t_.nadieI, 'pensar'], [t_.vasoI, 'explica'], [t_.nobelI, 'celebra'], [t_.hoyI, 'explica'], [t_.senalesI, 'explica'],
        [t_.consejoI, 'explica'], [t_.farmaciaI - .1, 'bolsa'], [t_.cierreI - .1, 'saludo']],
      der: [[0, 'abajo'], [t_.ganchoI - .1, NO], [t_.vasoG - .2, SEN], [t_.historiaI, PRES], [t_.chileH - .2, UNO], [t_.estres - .2, DOS], [t_.acido - .2, TRES], [t_.australia - .2, SEN], [t_.nadie - .2, NO],
        [t_.warrenI, PRES], [t_.espiral - .2, SEN], [t_.crecio - .2, 'celebra'], [t_.nadieI, PRES], [t_.imposible - .2, NO], [t_.vasoI, PRES], [t_.razon - .2, 'celebra'], [t_.nobelI, 'celebra'], [t_.hoyI, PRES],
        [t_.helico - .2, UNO], [t_.antiinf - .2, DOS], [t_.senalesI, PRES], [t_.ardor - .2, UNO], [t_.llenas - .2, DOS], [t_.vomitas - .2, TRES], [t_.heces - .2, CUATRO], [t_.consejoI, 'pulgar'], [t_.arde - .2, NO],
        [t_.medicoC - .2, SEN], [t_.farmaciaI - .1, PRES], [t_.medicoF - .2, SEN], [t_.cierreI - .1, 'cadera']],
      enfasis: [t_.chileG, t_.vasoG, t_.nadie, t_.vaso, t_.razon, t_.nobel, t_.helico, t_.antiinf, t_.automed, t_.medicoC, t_.medicoF, t_.estamos, t_.crecio, t_.imposible, t_.urgencias],
      no: [[t_.ganchoI, t_.ganchoI + .6], [t_.automed - .3, t_.automed + .5], [t_.imposible - .1, t_.imposible + .5]],
      tilt: [[t_.ganchoI, t_.vasoG - .2, -7], [t_.nadieI, t_.vasoI, -7], [t_.rodI, t_.consejoI, 6]],
      guino: [t_.cae + .3], cerrados: [t_.estamos]
    });

    return K.armado({
      salas: () => t_.salas, ganchoI: () => t_.ganchoI, cierreI: () => t_.cierreI, poseAnia,
      E: () => {
        tiempos();
        const L = LARGA ? [[B.gancho, [[t_.ganchoI - .25, t_.historiaI - .2]]], [B.historia, [[t_.historiaI - .2, t_.warrenI - .2]]], [B.warren, [[t_.warrenI - .2, t_.nadieI - .2]]], [B.nadie, [[t_.nadieI - .2, t_.vasoI - .2]]],
          [B.vaso, [[t_.vasoI - .2, t_.nobelI - .2]]], [B.nobel, [[t_.nobelI - .2, t_.hoyI - .2]]], [B.hoy, [[t_.hoyI - .2, t_.senalesI - .2]]], [B.senales, [[t_.senalesI - .2, t_.rodI - .3]]]]
          : [[B.gancho, [[t_.ganchoI - .25, t_.historiaI - .2]]], [B.historia, [[t_.historiaI - .2, t_.vasoI - .2]]], [B.vaso, [[t_.vasoI - .2, t_.nobelI - .2]]], [B.nobel, [[t_.nobelI - .2, t_.hoyI - .2]]], [B.hoy, [[t_.hoyI - .2, t_.rodI - .3]]]];
        return [[B.sala, t_.salas], ...L, [B.consejo, [[t_.consejoI - .2, t_.farmaciaI - .2]]], [B.farmacia, [[t_.farmaciaI - .2, t_.cierreI - .15]]], [B.cierre, [[t_.cierreI - .15, K.DUR + 5]]]];
      }
    });
  };
})();
