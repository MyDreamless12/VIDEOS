// Video «La curita se inventó por amor»: escenas y actuación para las dos versiones (redes 9:16 corta, sala 16:9 larga).
// Uso: arrancar(M => Curita(M, 'redes' | 'sala')). Usa herramientas/kit_mitos.js (KitMitos) y los dibujos de comun/dibujos.js (CuDib).
// La historia: hace más de cien años, Earle Dickson armó la primera curita para su esposa Josephine, que se cortaba y quemaba cocinando.
// Después, primeros auxilios de cortes y quemaduras, y la curación con el médico en Farmacias 24 Horas. Sin marcas comerciales.
(() => {
  window.Curita = (M, VER) => {
    const K = KitMitos(M, VER), { F, V, W, H, LARGA, NAVY, NAVY2, RED, YE, OK, ap, chip, rotulo, tache, palomita, pulso, golpe, item } = K;
    const { prog, eOut, eIn, eIO, lerp, pop, G, tr, op, T: Tw, inicio, setSeed, rnd, mouthAt } = M;
    const Q = CuDib, D = DiDib, TD = TrDib, GD = GenDib, N = Noche, B = {}, t_ = {};
    const S = (e, w, n) => Tw(e, w, n);

    function tiempos() {
      Object.assign(t_, { lupitaI: inicio('lupita'), corte: S('lupita', 'corte'), rodrigoI: inicio('rodrigo'), invento: S('rodrigo', 'invento'),
        ganchoI: inicio('gancho'), curitaG: S('gancho', 'curita'), esposo: S('gancho', 'esposo'), esposa: S('gancho', 'esposa'), cocina: S('gancho', 'cocina'),
        historiaI: inicio('historia'), cien: S('historia', 'cien'), unidos: S('historia', 'estados'), josephine: S('historia', 'josephine'), cortaba: S('historia', 'cortaba'), quemaba: S('historia', 'quemaba'),
        earle: S('historia', 'earle'), empresa: S('historia', 'empresa'), gasas: S('historia', 'gasas'),
        inventoI: inicio('invento'), cuadritos: S('invento', 'cuadritos'), cinta: S('invento', 'cinta'), tapo: S('invento', 'tapo'), tela: S('invento', 'tela'), sola: S('invento', 'sola'), jefe: S('invento', 'jefe'), nacio: S('invento', 'nacio'),
        lupita2I: inicio('lupita2'), inventas: S('lupita2', 'inventas'),
        corteI: inicio('corte'), presiona: S('corte', 'presiona'), lava: S('corte', 'lava'), tapalo: S('corte', 'tapalo'),
        quemadaI: inicio('quemada'), agua: S('quemada', 'agua'), veinte: S('quemada', '20'), hielo: S('quemada', 'hielo'), mantequilla: S('quemada', 'mantequilla'),
        farmaciaI: inicio('farmacia'), medicoF: S('farmacia', 'medico'), curacion: S('farmacia', 'curacion'), sucursales: S('farmacia', 'sucursales'), cierreI: inicio('cierre'), estamos: S('cierre', 'estamos') });
      if (!LARGA) Object.assign(t_, { grandeF: S('farmacia', 'grande'), profunda: S('farmacia', 'profunda'), sangrar: S('farmacia', 'sangrar'), farmacias: S('farmacia', 'farmacias') });
      else Object.assign(t_, { vendas: S('historia', 'vendas'), dedos: S('historia', 'dedos'),
        ventasI: inicio('ventas'), tiras: S('ventas', 'tiras'), medio: S('ventas', 'medio'), tijeras: S('ventas', 'tijeras'), vendian: S('ventas', 'vendian'), cortaditas: S('ventas', 'cortaditas'), casas: S('ventas', 'casas'),
        gasaC: S('corte', 'gasa'), sigue: S('corte', 'sigue'),
        cortemedI: inicio('cortemed'), grande: S('cortemed', 'grande'), cara: S('cortemed', 'cara'), palma: S('cortemed', 'palma'), duerme: S('cortemed', 'duerme'), roja: S('cortemed', 'roja'), sucio: S('cortemed', 'sucio'), tetanos: S('cortemed', 'tetanos'),
        antes: S('quemada', 'antes'), cremas: S('quemada', 'cremas'), anillos: S('quemada', 'anillos'), plastico: S('quemada', 'plastico'),
        quemamedI: inicio('quemamed'), grandeQ: S('quemamed', 'grande'), caraQ: S('quemamed', 'cara'), manos: S('quemamed', 'manos'), pies: S('quemamed', 'pies'), ampollas: S('quemamed', 'ampollas'),
        cortes: S('farmacia', 'cortes'), heridas: S('farmacia', 'heridas'), quemaduras: S('farmacia', 'quemaduras') });
      t_.salas = [[0, t_.ganchoI - .25], [t_.lupita2I - .3, t_.corteI - .2]];
    }

    // 1) La sala: doña Lupita se cortó otra vez; el señor Rodrigo promete «inventarle algo» (se le prende el foco… y luego se le apaga)
    B.sala = v => {
      const { s, R, L, parp, lugar } = K.sala(v), gota = G(s.b, Q.gota()), cur = G(s.b, `<g transform="rotate(-90) scale(.42)">${Q.curita()}</g>`), ay = G(s.b, TD.estallido('¡AY!', 60, YE, RED));
      const foco = G(s.b, Q.foco()), vidrio = foco.querySelector('.vidrio'), rayos = foco.querySelector('.rayos');
      return t => {
        const final = t > t_.lupita2I - .5, g = lugar(final), k = g.k, habR = K.habla('rodrigo', t), habL = K.habla('lupita', t);
        const idea = !final && t > t_.invento - .3;
        R.pose({ ojos: final ? 'abiertos' : habR ? 'abiertos' : parp(t), cejas: final ? 'duda' : habR ? 'arriba' : 'normal', boca: final ? 'ondulada' : idea && !habR ? 'sonrisa' : 'cerrada', habla: habR ? mouthAt(t) : 0,
          pIzq: 'sentado', pDer: 'sentado', sombra: false, tilt: final ? -6 : habR ? 4 * Math.sin(t * 3) : 0,
          izq: 'abajo', der: final ? [42, -84, 'puno', -40] : habR || idea ? [100, 72, 'abierta', 182] : 'abajo' }).placeC(g.rx, g.ry, g.ss);
        const cab = R.cabeza(350, 60);
        const encendido = idea ? 1 : final ? (t < t_.inventas ? 1 : (Math.sin(t * 40) > 0 && t < t_.inventas + .5 ? 1 : 0)) : 0;
        ap(foco, idea ? pop(t, t_.invento - .3, .35) : final ? 1 : 0, cab.x, cab.y - 50 * k, k * .85, 6 * Math.sin(t * 3));
        vidrio.setAttribute('fill', encendido ? YE : '#C9D3E3'); rayos.setAttribute('opacity', encendido ? 1 : 0);
        L.pose({ ojos: !final && habL ? 'dolor' : final ? (habL ? 'abiertos' : 'medio') : parp(t), cejas: final ? 'serio' : 'dolor', boca: !habL ? (final ? 'molesta' : 'dolor') : 'cerrada', habla: habL ? mouthAt(t) : 0,
          izq: final ? 'jarra' : 'abajo', der: [26 + (habL ? 6 * Math.sin(t * 10) : 0), -118, 'abierta', 160], tilt: habL ? 5 * Math.sin(t * 4) : final ? 6 : -3 }).place(g.lx, g.ly, g.ls);
        const md = L.mano(1, 0, 60);
        ap(gota, !final && t > t_.corte - .3 ? pop(t, t_.corte - .3, .3) : 0, md.x + 6 * k, md.y + 40 * k + 30 * k * prog(t, t_.corte, 1.2), k * .32);
        ap(cur, final ? 1 : 0, md.x, md.y - 30 * k, k * .9, 0);
        ap(ay, !final && t > t_.corte - .4 ? pulso(t, t_.corte - .4, 1.1) : 0, L.cabeza().x - 130 * k, L.cabeza().y - 90 * k, k * .95, -8);
        return { shake: !final && t > t_.corte - .2 && t < t_.corte + .1 ? 4 : 0 };
      };
    };

    // 2) ¿Sabías que la curita se inventó así? Por un esposo… y una esposa que se cortaba en la cocina
    B.gancho = v => {
      setSeed(6); const s = K.nueva(K.oscuro, v);
      const cu = G(s.st, Q.curita()), cab = G(s.st, Q.caballero()), dam = G(s.st, Q.dama()), cor = G(s.st, Q.corazon()), cuch = G(s.st, Q.cuchillo()), q = G(s.st, rotulo('¿?', F(90, 80), '#7FF3FF'));
      return t => {
        const t0 = v[0][0], late = 1 + .06 * Math.sin(t * 7);
        ap(cu, pop(t, t0 + .05, .45), F(40, 0), F(-280, -170), F(2.2, 1.6), -6 + 4 * Math.sin(t * 2)); ap(q, pop(t, t0 + .3, .35) * (1 - prog(t, t_.esposo - .5, .3)), F(360, 210), F(-370, -270), F(1.3, 1), 8);
        ap(cab, pop(t, t_.esposo - .3, .4), F(-250, -210), F(70, 140), F(1.15, .85)); ap(dam, pop(t, t_.esposa - .3, .4), F(330, 210), F(70, 140), F(1.15, .85));
        ap(cor, pop(t, t_.esposa + .2, .4) * late, F(40, 0), F(20, 70), F(.85, .6));
        ap(cuch, pop(t, t_.cocina - .4, .35), F(520, 330), F(280, 330), F(.85, .5), -20 + 6 * Math.sin(t * 8));
      };
    };

    // 3) Hace más de cien años: Josephine se cortaba y se quemaba cocinando (larga: las vendas no se le quedaban); Earle trabajaba con gasas y vendas
    B.historia = v => {
      setSeed(7); const s = K.nueva(GD.fondo.calma(W, H), v);
      const c100 = chip(s.st, 'Hace más de 100 años', F(40, 38), NAVY2, YE), pin = G(s.st, SeDib.pin('Estados Unidos', '#fff'));
      const dam = G(s.st, Q.dama()), cJ = chip(s.st, 'Josephine Dickson', 36, '#fff', NAVY), tab = G(s.st, Q.tabla()), cuch = G(s.st, Q.cuchillo()), gota = G(s.st, Q.gota()), llama = G(s.st, UlDib.llama());
      const dedo = LARGA ? G(s.st, Q.dedo()) : null, cD = LARGA ? G(s.st, D.etiqueta(['Las vendas no se', 'le quedaban en los dedos'], 36, '#fff', NAVY2)) : null;
      if (dedo) { dedo.querySelector('.curita').setAttribute('opacity', 0); }
      const vend = dedo ? dedo.querySelector('.venda') : null;
      const cab = G(s.st, Q.caballero()), cE = chip(s.st, 'Earle Dickson', 36, '#fff', NAVY), fab = G(s.st, Q.fabrica()), ven = G(s.st, Q.venda()), cG = chip(s.st, 'Gasas y vendas', 38, NAVY2, YE);
      return t => {
        const t0 = v[0][0], fD = LARGA && t > t_.vendas - .5, fE = t > t_.earle - .5;
        const kA = 1 - prog(t, (LARGA ? t_.vendas : t_.earle) - .6, .3), kD = LARGA ? pop(t, t_.vendas - .4, .4) * (1 - prog(t, t_.earle - .6, .3)) : 0;
        ap(c100, pop(t, t0 + .1, .4) * kA, F(40, 0), F(-390, -210), F(1.35, 1.2)); ap(pin, pop(t, t_.unidos - .3, .4) * kA, F(450, 330), F(-250, -60), F(1.2, .8));
        ap(dam, pop(t, t_.josephine - .4, .45) * kA, F(-300, -220), F(-20, 75), F(1.4, 1)); ap(cJ, pop(t, t_.josephine - .2, .4) * kA, F(-300, -220), F(330, 350), F(1.25, 1.1));
        ap(tab, pop(t, t_.cortaba - .4, .4) * kA, F(180, 190), F(190, 280), F(1.2, .75)); ap(cuch, pop(t, t_.cortaba - .3, .4) * kA, F(180, 190), F(80, 200), F(1.1, .65), -10 + 8 * Math.sin(t * 9));
        ap(gota, t > t_.cortaba ? pop(t, t_.cortaba, .3) * kA : 0, F(30, 80), F(60 + 50 * prog(t, t_.cortaba, 1), 170 + 40 * prog(t, t_.cortaba, 1)), F(1.1, .75));
        ap(llama, pop(t, t_.quemaba - .3, .4) * kA, F(520, 340), F(40, 110), F(1.4, .9) * (1 + .06 * Math.sin(t * 12)));
        if (LARGA) {
          ap(dedo, kD, 40, -90, 1.6, 0); ap(cD, kD, 40, 300, 1.25);
          vend.setAttribute('transform', `translate(${(20 * Math.sin(t * 3)).toFixed(1)} ${(fD ? 120 * eIn(prog(t, t_.dedos - .3, 1)) : 0).toFixed(1)}) rotate(${(fD ? 25 * prog(t, t_.dedos - .3, 1) : 0).toFixed(1)})`);
        }
        ap(cab, fE ? pop(t, t_.earle - .4, .45) : 0, F(-300, -220), F(-20, 75), F(1.4, 1)); ap(cE, fE ? pop(t, t_.earle - .2, .4) : 0, F(-300, -220), F(330, 350), F(1.25, 1.1));
        ap(fab, fE ? pop(t, t_.empresa - .4, .45) : 0, F(260, 190), F(-40, -20), F(1.35, .85)); ap(ven, fE ? pop(t, t_.gasas - .3, .4) : 0, F(580, 360), F(180, 150), F(1, .55), 6);
        ap(cG, fE ? pop(t, t_.gasas - .2, .4) : 0, F(260, 190), F(300, 260), F(1.3, 1.1));
        fab.querySelector('.humo').setAttribute('transform', `translate(0 ${(-10 * ((t * 1.5) % 1)).toFixed(1)})`);
      };
    };

    // 4) El invento: cuadritos de gasa sobre una cinta adhesiva, tapados con tela; ella se curaba sola; su jefe lo vio y nació la curita
    B.invento = v => {
      setSeed(8); const s = K.nueva(GD.fondo.calma(W, H), v);
      const ci = G(s.st, Q.cinta()), gs = Array.from({ length: 4 }, () => G(s.st, Q.gasa())), te = G(s.st, Q.tela());
      const cC = chip(s.st, 'Cinta adhesiva', 36, '#fff', NAVY), cG = chip(s.st, 'Cuadritos de gasa', 36, '#fff', NAVY), cT = chip(s.st, 'Tela para que no se pegaran', 36, NAVY2, YE);
      const dedo = G(s.st, Q.dedo()), ok = G(s.st, palomita(44)), cS = chip(s.st, 'Se podía curar sola', 38, '#fff', OK);
      dedo.querySelector('.venda').setAttribute('opacity', 0); dedo.querySelector('.cortada').setAttribute('opacity', 0);
      const jefe = G(s.st, Q.caballero('#2F3B52', true)), caja = G(s.st, Q.caja()), cN = G(s.st, rotulo('¡Nació la curita!', F(70, 60), YE));
      return t => {
        const t0 = v[0][0], x0 = F(60, 0), y0 = F(-60, -30), sc = F(2.1, 1.7);
        const k1 = 1 - prog(t, t_.sola - .6, .3), k2 = pop(t, t_.sola - .4, .4) * (1 - prog(t, t_.jefe - .6, .3)), f3 = t > t_.jefe - .5;
        ap(ci, pop(t, t0 + .1, .45) * k1, x0, y0, sc); ap(cC, pop(t, t_.cinta - .2, .4) * k1, x0, y0 + 110 * sc, F(1.3, 1));
        gs.forEach((g, i) => ap(g, pop(t, t_.cuadritos - .4 + i * .18, .3) * k1, x0 + (-135 + i * 90) * sc, y0, sc * .9));
        ap(cG, pop(t, t_.cuadritos, .4) * k1 * (1 - prog(t, t_.tapo - .4, .2)), x0, y0 - 110 * sc, F(1.3, 1));
        const baja = eOut(prog(t, t_.tapo - .2, .6)); ap(te, t > t_.tapo - .2 ? k1 : 0, x0, lerp(y0 - 260, y0, baja), sc); ap(cT, pop(t, t_.tela - .1, .4) * k1, x0, y0 - 120 * sc, F(1.3, 1));
        const k2b = (k2 > .01 ? 1 : 0) * (1 - prog(t, t_.jefe - .6, .3)); ap(dedo, k2, F(40, 0), F(-80, 0), F(1.6, 1.3), 6 * Math.sin(t * 2)); ap(ok, golpe(t, t_.sola - .2) * k2b, F(240, 150), F(-280, -150), F(1.5, 1.3)); ap(cS, pop(t, t_.sola, .4) * k2b, F(40, 0), F(300, 290), F(1.3, 1.2));
        ap(jefe, f3 ? pop(t, t_.jefe - .4, .45) : 0, F(-300, -210), F(-20, 120), F(1.4, 1)); ap(caja, f3 ? pop(t, t_.nacio - .5, .45) : 0, F(300, 200), F(-120, 90), F(1.7, 1.1), 5 * Math.sin(t * 2));
        ap(cN, f3 ? pop(t, t_.nacio - .1, .4) : 0, F(200, 0), F(250, -170), F(1.25, 1), -3);
      };
    };

    // 5) (larga) Las primeras eran tiras de casi medio metro que se cortaban con tijeras; casi no se vendían; ya cortaditas, hoy están en todas las casas
    B.ventas = v => {
      setSeed(9); const s = K.nueva(GD.fondo.calma(W, H), v);
      const ti = G(s.st, Q.tira(8)), tij = G(s.st, Q.tijeras()), h1 = tij.querySelector('.hoja1'), h2 = tij.querySelector('.hoja2'), cM = chip(s.st, 'Tiras de casi medio metro', 40, NAVY2, YE);
      const gr = G(s.st, Q.grafica()), cV = chip(s.st, 'Casi no se vendían', 40, '#fff', RED);
      const caja = G(s.st, Q.caja()), cus = Array.from({ length: 3 }, () => G(s.st, Q.curita())), casas = Array.from({ length: 4 }, (_, i) => G(s.st, Q.casa(['#F5A35C', '#8FD0FF', '#B7E36B', '#F7C6D9'][i]))), oks = casas.map(() => G(s.st, palomita(26)));
      return t => {
        const t0 = v[0][0], k1 = 1 - prog(t, t_.vendian - .6, .3), k2 = pop(t, t_.vendian - .4, .4) * (1 - prog(t, t_.cortaditas - .6, .3)), f3 = t > t_.cortaditas - .5;
        ap(ti, pop(t, t0 + .1, .45) * k1, 40, -90, 1.25); ap(cM, pop(t, t_.medio - .3, .4) * k1, 40, -300, 1.35);
        const u = prog(t, t_.tijeras - .3, 2.2), ab = 14 * Math.abs(Math.sin(t * 9));
        ap(tij, pop(t, t_.tijeras - .5, .35) * k1, lerp(520, -320, u), 70, 1.2, -90); h1.setAttribute('transform', `rotate(${-ab})`); h2.setAttribute('transform', `rotate(${ab})`);
        ap(gr, k2, 40, -90, 1.8); ap(cV, k2 > .01 ? pop(t, t_.vendian - .2, .4) * (1 - prog(t, t_.cortaditas - .6, .3)) : 0, 40, 270, 1.35);
        const sube = eIO(prog(t, t_.casas - .5, .5));
        ap(caja, f3 ? pop(t, t_.cortaditas - .4, .45) : 0, lerp(-150, -380, sube), lerp(-60, -250, sube), lerp(1.9, 1.05, sube), 4 * Math.sin(t * 2));
        cus.forEach((c, i) => ap(c, f3 ? pop(t, t_.cortaditas + .1 + i * .15, .35) : 0, lerp(400, -80 + i * 230, sube), lerp(-230 + i * 150, -250, sube), lerp(1.15, .75, sube), lerp(-20 + i * 20, 0, sube)));
        casas.forEach((c, i) => { ap(c, t > t_.casas - .5 ? pop(t, t_.casas - .4 + i * .15, .35) : 0, -360 + i * 320, 140, 1.6); ap(oks[i], t > t_.casas - .5 ? golpe(t, t_.casas - .1 + i * .15) : 0, -360 + i * 320 + 90, 30, 1.5); });
      };
    };

    // 6) Si te cortas: presiona, lava y tápalo (larga: con gasa o trapo limpio, 10 minutos más si sigue)
    B.corte = v => {
      setSeed(10); const s = K.nueva(GD.fondo.calma(W, H), v);
      const tit = chip(s.st, 'Si te cortas', 44, '#fff', NAVY);
      const L1 = LARGA ? ['1. Presiona con gasa', 'o trapo limpio'] : ['1. Presiona'], L2 = LARGA ? ['2. Lava con', 'agua limpia'] : ['2. Lava con agua'], L3 = LARGA ? ['3. Tápalo con', 'gasa o curita'] : ['3. Tápalo'];
      const it = [[`<g transform="translate(0 20) scale(.85)">${Q.presiona()}</g>`, L1, 'presiona'], [`<g transform="translate(-20 10) scale(.7)">${Q.grifo()}</g>`, L2, 'lava'], [`<g transform="scale(.85)">${Q.curita()}</g>`, L3, 'tapalo']]
        .map(([svg, l, w]) => [item(s.st, svg, l, null, 150, 32), w]);
      const rel = LARGA ? G(s.st, Q.minutos('10')) : null, cR = LARGA ? chip(s.st, '¿Sigue? 10 minutos más', 32, NAVY2, YE) : null;
      const fl = it[0][0].querySelector('.flechas'), chorro = it[1][0].querySelector('.chorro');
      return t => {
        const t0 = v[0][0]; ap(tit, pop(t, t0 + .1, .4), F(40, 0), F(-400, -205), F(1.3, 1.05));
        it.forEach(([g, w], i) => ap(g, pop(t, t_[w] - .3, .4), F(-350 + i * 420, [-225, 225, 0][i]), F(-80, [-50, -50, 210][i]), F(1.15, 1.05)));
        if (fl) fl.setAttribute('transform', `translate(0 ${(10 * Math.abs(Math.sin(t * 5))).toFixed(1)})`); if (chorro) chorro.setAttribute('opacity', (.75 + .25 * Math.sin(t * 20)).toFixed(2));
        if (LARGA) { ap(rel, pop(t, t_.sigue - .3, .4), 420, -320, .7); ap(cR, pop(t, t_.sigue - .1, .4), 420, -205, 1.1); rel.querySelector('.arco').setAttribute('stroke-dasharray', `${(440 * prog(t, t_.sigue, 4)).toFixed(0)} 440`); }
      };
    };

    // 7) (larga) Ve con el médico si la herida…
    B.cortemed = v => {
      setSeed(11); const s = K.nueva(GD.fondo.calma(W, H), v), I = Q.iconos;
      const tit = chip(s.st, 'Ve con el médico si la herida…', 42, '#fff', NAVY);
      const it = [[I.grande(), ['Es grande', 'o profunda'], 'grande'], [I.cara(), ['Está en', 'la cara'], 'cara'], [I.palma(), ['Está en la palma', 'de la mano'], 'palma'],
        [I.dormido(), ['Se te duerme', 'alrededor'], 'duerme'], [I.infectada(), ['Roja, hinchada', 'o con pus'], 'roja'], [I.oxidado(), ['Fue con algo', 'sucio u oxidado'], 'sucio']].map(([svg, l, w]) => [item(s.st, svg, l, null, 118, 28), w]);
      const vac = G(s.st, I.vacuna()), cV = chip(s.st, 'Pregunta por tu vacuna del tétanos', 34, NAVY2, YE);
      return t => {
        const t0 = v[0][0]; ap(tit, pop(t, t0 + .1, .4), 40, -410, 1.3);
        it.forEach(([g, w], i) => ap(g, pop(t, t_[w] - .3, .4), -340 + (i % 3) * 410, -230 + Math.floor(i / 3) * 310, 1.25));
        ap(vac, pop(t, t_.tetanos - .4, .4), -400, 345, .6); ap(cV, pop(t, t_.tetanos - .2, .4), 110, 345, 1.2);
      };
    };

    // 8) Si te quemas: agua fresca corriendo 20 minutos; nada de hielo ni mantequilla (larga: ni cremas; quita anillos; tápala con plástico de cocina)
    B.quemada = v => {
      setSeed(12); const s = K.nueva(GD.fondo.calma(W, H), v);
      const tit = chip(s.st, 'Si te quemas', 44, '#fff', RED);
      const gri = G(s.st, Q.grifo()), chorro = gri.querySelector('.chorro'), rel = G(s.st, Q.minutos('20')), arco = rel.querySelector('.arco'), cA = chip(s.st, 'Agua fresca corriendo', 36, '#fff', NAVY), cP = LARGA ? chip(s.st, '¡Lo antes posible!', 34, NAVY2, YE) : null;
      const no = (LARGA ? [[Q.hielo(), ['Hielo'], 'hielo'], [Q.mantequilla(), ['Mantequilla'], 'mantequilla'], [Q.crema(), ['Cremas'], 'cremas']] : [[Q.hielo(), ['Hielo'], 'hielo'], [Q.mantequilla(), ['Mantequilla'], 'mantequilla']])
        .map(([svg, l, w]) => [item(s.st, svg, l, 'no', 130, 32), w]);
      const cN = chip(s.st, LARGA ? 'Nada de esto' : 'Nada de hielo ni mantequilla', 38, '#fff', RED);
      const an = LARGA ? item(s.st, Q.anillo(), ['Quita anillos', 'y pulseras'], null, 130, 32) : null, pl = LARGA ? item(s.st, Q.plastico(), ['Tápala con plástico', 'de cocina limpio'], null, 200, 32) : null;
      return t => {
        const t0 = v[0][0], k1 = 1 - prog(t, t_.hielo - .6, .3), f2 = t > t_.hielo - .5, k2 = f2 ? 1 - (LARGA ? prog(t, t_.anillos - .6, .3) : 0) : 0, f3 = LARGA && t > t_.anillos - .5;
        ap(tit, pop(t, t0 + .1, .4), F(40, 0), F(-400, -205), F(1.3, 1.05));
        ap(gri, pop(t, Math.min(t_.agua - .4, t0 + .5), .45) * k1, F(-250, -170), F(-50, 20), F(1.6, 1.15)); chorro.setAttribute('opacity', (.75 + .25 * Math.sin(t * 20)).toFixed(2));
        ap(rel, pop(t, t_.veinte - .4, .45) * k1, F(370, 240), F(-90, -60), F(1.7, 1.2)); arco.setAttribute('stroke-dasharray', `${(440 * prog(t, t_.veinte - .2, 3)).toFixed(0)} 440`);
        ap(cA, pop(t, t_.agua - .1, .4) * k1, F(-250, 0), F(320, 300), F(1.3, 1.2)); if (LARGA) ap(cP, pop(t, t_.antes - .2, .4) * k1, 370, 160, 1.3);
        no.forEach(([g, w], i) => ap(g, f2 ? pop(t, t_[w] - .3, .4) * k2 : 0, LARGA ? -300 + i * 420 : F(-160 + i * 480, -210 + i * 420), F(-110, -20), F(1.55, 1.3)));
        ap(cN, f2 ? pop(t, (LARGA ? t_.cremas : t_.mantequilla) + .2, .4) * k2 : 0, F(40, 0), F(280, 270), F(1.3, 1.1));
        if (LARGA) { ap(an, f3 ? pop(t, t_.anillos - .3, .4) : 0, -220, -100, 1.5); ap(pl, f3 ? pop(t, t_.plastico - .4, .4) : 0, 360, -150, 1.4); }
      };
    };

    // 9) (larga) Ve con el médico si la quemadura…
    B.quemamed = v => {
      setSeed(13); const s = K.nueva(GD.fondo.calma(W, H), v), I = Q.iconos;
      const tit = chip(s.st, 'Ve con el médico si la quemadura…', 42, '#fff', RED);
      const it = [[`<circle r="72" fill="#fff" ${Q.st(6)}/><g transform="scale(.75)">${UlDib.llama()}</g>`, ['Es grande', 'o profunda'], 'grandeQ'], [I.cara(), ['Está en', 'la cara'], 'caraQ'], [I.palma(), ['En las', 'manos'], 'manos'], [I.pie(), ['En los', 'pies'], 'pies'], [I.ampolla(), ['Salen ampollas', 'grandes'], 'ampollas']]
        .map(([svg, l, w]) => [item(s.st, svg, l, null, 118, 30), w]);
      return t => {
        const t0 = v[0][0]; ap(tit, pop(t, t0 + .1, .4), 40, -410, 1.3);
        it.forEach(([g, w], i) => ap(g, pop(t, t_[w] - .3, .4), i < 3 ? -340 + i * 410 : -135 + (i - 3) * 410, i < 3 ? -230 : 80, 1.25));
      };
    };

    // 10) Farmacias 24 Horas: el médico te hace la curación (corta: si es grande, profunda o no deja de sangrar)
    B.farmacia = v => {
      setSeed(14); const s = K.nueva(`<rect width="${W}" height="${H}" fill="#8FD0FF"/>`, v);
      const sol = G(s.st, N.sol(50)), su = N.sucursal(760, K.LOGO); G(s.st, `<rect x="-2000" y="300" width="4000" height="1400" fill="#8F98AE"/><rect x="-2000" y="300" width="4000" height="22" fill="#C9CED9"/>`);
      const tienda = G(s.st, su.fondo), neon = tienda.querySelector('.neon'), est = G(s.st, GD.estetoscopio()), cu = G(s.st, Q.curita());
      const cM = LARGA ? G(s.st, D.etiqueta(['Curación de cortes,', 'heridas y quemaduras'], 40, '#fff', NAVY)) : chip(s.st, 'El médico te hace la curación', 36, '#fff', NAVY), c24 = chip(s.st, '24 h en sucursales con médico', F(36, 34), NAVY2, YE);
      const al = LARGA ? [] : [['Grande', 'grandeF'], ['Profunda', 'profunda'], ['No deja de sangrar', 'sangrar']].map(([l, w]) => [chip(s.st, l, 42, '#fff', RED), w]);
      return t => {
        const t0 = v[0][0], ini = LARGA ? t0 : t_.farmacias - .5, kA = LARGA ? 0 : 1 - prog(t, t_.farmacias - .6, .3);
        al.forEach(([c, w], i) => ap(c, pop(t, t_[w] - .2, .35) * kA, 0, F(-250 + i * 130, -150 + i * 140), F(1.3, 1.5), -3 + 3 * i));
        ap(sol, t > ini ? 1 : 0, F(-420, 380), F(-330, 60), 1, t * 10);
        const kt = t > ini ? 1 : 0; op(tienda, kt); tr(tienda, F(-220, 0), F(300, 380) + 200 * (1 - eOut(prog(t, ini + .05, .45))), F(.72, .7)); if (neon) neon.setAttribute('opacity', (.75 + .25 * Math.sin(t * 7)).toFixed(2));
        ap(est, t > ini ? pop(t, t_.medicoF - .4, .45) : 0, F(420, -330), F(-250, -60), F(1, .6), 4 * Math.sin(t * 2)); ap(cu, t > ini ? pop(t, t_.curacion - .3, .4) : 0, F(130, 330), F(-250, -60), F(.75, .55), -12);
        ap(cM, t > ini ? pop(t, t_.curacion - .2, .4) : 0, F(380, 0), F(0, -200), F(1.1, 1)); ap(c24, t > ini ? pop(t, t_.sucursales - .2, .4) : 0, F(380, 0), F(160, -115), F(.95, .95));
      };
    };

    // 11) Cierre
    B.cierre = v => {
      setSeed(15); const s = K.nueva(GD.fondo.calma(W, H), v);
      const logo = G(s.st, `<rect x="-300" y="-140" width="600" height="280" rx="40" fill="#fff" stroke="${NAVY2}" stroke-width="6"/><image href="${K.LOGO}" x="-250" y="-110" width="500" height="219"/>`);
      const contigo = G(s.st, rotulo('¡Estamos contigo!', 92, YE, 16)), cT = chip(s.st, 'Curaciones con el médico', F(34, 30), '#fff', NAVY);
      return t => { const t0 = v[0][0]; ap(logo, pop(t, t0 + .05, .45), 0, -170 + 6 * Math.sin(t * 1.8), .95); ap(contigo, pop(t, t_.estamos - .1, .4), 0, 40, .9, -3 + 2 * Math.sin(t * 2)); ap(cT, pop(t, t0 + .35, .4), 0, 180, 1); };
    };

    // ---------- Ania ----------
    const { PRES, SEN, NO, UNO, DOS, TRES } = K;
    const poseAnia = t => K.poseBase(t, {
      izq: [[0, 'abajo'], [t_.ganchoI - .1, 'pensar'], [t_.historiaI, 'explica'], [t_.inventoI, 'cadera'], [t_.ventasI, 'explica'], [t_.corteI, 'explica'], [t_.cortemedI, 'cadera'], [t_.quemadaI, 'explica'],
        [t_.quemamedI, 'cadera'], [t_.farmaciaI - .1, 'bolsa'], [t_.cierreI - .1, 'saludo']],
      der: [[0, 'abajo'], [t_.ganchoI - .1, PRES], [t_.esposa - .2, SEN], [t_.historiaI, PRES], [t_.earle - .2, SEN], [t_.inventoI, PRES], [t_.sola - .2, SEN], [t_.nacio - .3, PRES], [t_.ventasI, PRES], [t_.vendian - .2, NO], [t_.casas - .3, SEN],
        [t_.corteI, PRES], [t_.presiona - .2, UNO], [t_.lava - .2, DOS], [t_.tapalo - .2, TRES], [t_.cortemedI, SEN], [t_.quemadaI, PRES], [t_.agua - .2, SEN], [t_.hielo - .2, NO], [t_.anillos - .2, PRES],
        [t_.quemamedI, SEN], [t_.farmaciaI - .1, PRES], [t_.curacion - .2, SEN], [t_.cierreI - .1, 'cadera']],
      enfasis: [t_.curitaG, t_.esposa, t_.cocina, t_.cien, t_.josephine, t_.earle, t_.nacio, t_.presiona, t_.veinte, t_.hielo, t_.mantequilla, t_.curacion, t_.estamos, t_.medio, t_.casas],
      no: [[t_.hielo - .1, t_.hielo + .6], [t_.mantequilla - .1, t_.mantequilla + .5], LARGA ? [t_.vendian - .1, t_.vendian + .6] : [0, 0]],
      tilt: [[t_.ganchoI, t_.historiaI, -7], [t_.lupita2I, t_.corteI, 6]],
      guino: [t_.inventas + .9], cerrados: [t_.estamos]
    });

    return K.armado({
      salas: () => t_.salas, ganchoI: () => t_.ganchoI, cierreI: () => t_.cierreI, poseAnia,
      E: () => {
        tiempos(); const sal = t_.salas;
        const L = LARGA ? [[B.gancho, [[t_.ganchoI - .25, t_.historiaI - .2]]], [B.historia, [[t_.historiaI - .2, t_.inventoI - .2]]], [B.invento, [[t_.inventoI - .2, t_.ventasI - .2]]], [B.ventas, [[t_.ventasI - .2, t_.lupita2I - .3]]],
          [B.corte, [[t_.corteI - .2, t_.cortemedI - .2]]], [B.cortemed, [[t_.cortemedI - .2, t_.quemadaI - .2]]], [B.quemada, [[t_.quemadaI - .2, t_.quemamedI - .2]]], [B.quemamed, [[t_.quemamedI - .2, t_.farmaciaI - .2]]]]
          : [[B.gancho, [[t_.ganchoI - .25, t_.historiaI - .2]]], [B.historia, [[t_.historiaI - .2, t_.inventoI - .2]]], [B.invento, [[t_.inventoI - .2, t_.lupita2I - .3]]],
            [B.corte, [[t_.corteI - .2, t_.quemadaI - .2]]], [B.quemada, [[t_.quemadaI - .2, t_.farmaciaI - .2]]]];
        return [[B.sala, sal], ...L, [B.farmacia, [[t_.farmaciaI - .2, t_.cierreI - .15]]], [B.cierre, [[t_.cierreI - .15, K.DUR + 5]]]];
      }
    }, t_);
  };
})();
