// Video «¿Pasta de dientes en una quemadura?»: escenas y actuación para las dos versiones (redes 9:16 corta, sala 16:9 larga).
// Uso: arrancar(M => Pasta(M, 'redes' | 'sala')). Usa herramientas/kit_mitos.js (KitMitos), comun/dibujos.js (PaDib) y los dibujos de la curita (CuDib).
// Mito: la pasta de dientes no cura quemaduras (IMSS 2026: los remedios caseros agravan la lesión). Lo que sí: agua fresca corriendo 20 minutos (NHS).
// Liga: el médico hace la curación de quemaduras en Farmacias 24 Horas, 24 h en sucursales con médico. Sin marcas comerciales.
(() => {
  window.Pasta = (M, VER) => {
    const K = KitMitos(M, VER), { F, V, W, H, LARGA, NAVY, NAVY2, RED, YE, OK, ap, chip, rotulo, tache, palomita, pulso, golpe, item } = K;
    const { prog, eOut, eIn, eIO, lerp, pop, G, tr, op, T: Tw, inicio, setSeed, rnd, mouthAt } = M;
    const Q = PaDib, C = CuDib, D = DiDib, TD = TrDib, GD = GenDib, N = Noche, B = {}, t_ = {};
    const S = (e, w, n) => Tw(e, w, n);

    function tiempos() {
      Object.assign(t_, { queme: S('rodrigo', 'queme'), ponche: S('rodrigo', 'ponche'), lupitaI: inicio('lupita'), pastaL: S('lupita', 'pasta'),
        ganchoI: inicio('gancho'), alto: S('gancho', 'alto'), dientesG: S('gancho', 'dientes', 2), quemadurasG: S('gancho', 'quemaduras'),
        mitoI: inicio('mito'), fresquecita: S('mito', 'fresquecita'), enfria: S('mito', 'enfria'), irrita: S('mito', 'irrita'), infectarla: S('mito', 'infectarla'),
        aguaI: inicio('agua'), agua: S('agua', 'agua'), veinte: S('agua', '20'), anillos: S('agua', 'anillos'), plastico: S('agua', 'plastico'),
        rodrigo2I: inicio('rodrigo2'), farmaciaI: inicio('farmacia'), medicoF: S('farmacia', 'medico'), curacion: S('farmacia', 'curacion'), sucursales: S('farmacia', 'sucursales'),
        cierreI: inicio('cierre'), estamos: S('cierre', 'estamos') });
      if (!LARGA) Object.assign(t_, { imss: S('mito', 'imss'), agravan: S('mito', 'agravan'), otrosI: inicio('otros'), mantequilla: S('otros', 'mantequilla'), aceite: S('otros', 'aceite'),
        clara: S('otros', 'clara'), hielo: S('otros', 'hielo'), dientesR: S('lupita2', 'dientes'), lupitaFI: inicio('lupita2'),
        grandeF: S('farmacia', 'grande'), profunda: S('farmacia', 'profunda'), farmacias: S('farmacia', 'farmacias') });
      else Object.assign(t_, { explico: S('gancho', 'explico'), engana: S('mito', 'engana'), imssI: inicio('imss'), imss: S('imss', 'imss'), pastaI: S('imss', 'pasta'), clara: S('imss', 'clara'),
        mostaza: S('imss', 'mostaza'), agravan: S('imss', 'agravan'), mantequilla: S('imss', 'mantequilla'), aceite: S('imss', 'aceite'), hielo: S('imss', 'hielo'),
        casaI: inicio('casa'), nueve: S('casa', '9'), casa: S('casa', 'casa'), cocina2: S('casa', 'cocina', 2), liquidos: S('casa', 'liquidos'), aleja: S('casa', 'aleja'), cohetes: S('casa', 'cohetes'),
        lupitaQI: inicio('lupita2'), pongo: S('lupita2', 'pongo'), helada: S('agua', 'helada'), pego: S('agua', 'pego'), ampollas: S('agua', 'ampollas'),
        medicoI: inicio('medico'), grande: S('medico', 'grande'), cara: S('medico', 'cara'), manos: S('medico', 'manos'), pies: S('medico', 'pies'), genitales: S('medico', 'genitales'),
        quimicos: S('medico', 'quimicos'), electricidad: S('medico', 'electricidad'), dientesR: S('lupita3', 'dientes'), lupitaFI: inicio('lupita3') });
      t_.salas = LARGA ? [[0, t_.ganchoI - .25], [t_.rodrigo2I - .3, t_.farmaciaI - .2], [t_.lupitaQI - .3, t_.aguaI - .2]] : [[0, t_.ganchoI - .25], [t_.rodrigo2I - .3, t_.farmaciaI - .2]];
    }

    // 1) La sala: el señor Rodrigo se quema con el ponche y doña Lupita trae la pasta de dientes; al final, «¡pues para tus dientes, Rodrigo!»
    B.sala = v => {
      const { s, R, L, parp, lugar } = K.sala(v), jar = G(s.b, Q.ponche()), vapor = jar.querySelector('.vapor'), roja = G(s.b, `<ellipse rx="26" ry="18" fill="#E0584F" opacity=".85"/>`);
      const ay = G(s.b, TD.estallido('¡AY!', 70, YE, RED)), tubo = G(s.b, Q.pasta()), chorro = tubo.querySelector('.chorrito'), cep = G(s.b, Q.cepillo()), brillo = G(s.b, `<path d="M0,-40 L10,-10 L40,0 L10,10 L0,40 L-10,10 L-40,0 L-10,-10Z" fill="#fff" stroke="${YE}" stroke-width="5"/>`);
      return t => {
        const fQ = LARGA && t > t_.lupitaQI - .5 && t < t_.aguaI, fF = t > t_.rodrigo2I - .5, final = fQ || fF, g = lugar(final), k = g.k, habR = K.habla('rodrigo', t), habL = K.habla('lupita', t);
        const quemado = t > t_.queme - .25, sacude = !final && quemado ? Math.sin(t * 30) : 0, burla = fF && t > t_.dientesR - .2;
        R.pose({ ojos: fF ? (burla ? 'abiertos' : parp(t)) : quemado ? (habR ? 'cerrados' : 'abiertos') : parp(t), cejas: fF ? 'duda' : quemado ? 'dolor' : 'normal',
          boca: habR ? 'cerrada' : fF ? (burla ? 'o' : 'ondulada') : quemado ? 'dolor' : 'sonrisa', habla: habR ? mouthAt(t) : 0,
          pIzq: 'sentado', pDer: 'sentado', sombra: false, tilt: fF ? -6 : quemado ? 4 * sacude : 0,
          izq: fF || fQ ? 'abajo' : [70, -60, 'puno', 30],
          der: fF ? [70, -60, 'puno', 30] : fQ || quemado ? [100 + 10 * sacude, 72, 'abierta', 182] : 'abajo' }).placeC(g.rx, g.ry, g.ss);
        const m0 = R.mano(0, 0, 20), m1 = R.mano(1, 0, 40);
        ap(jar, !final ? 1 : 0, m0.x, m0.y - 40 * k, k * .85, quemado ? -10 + 6 * sacude : 0); vapor.setAttribute('transform', `translate(0 ${(-8 * ((t * 1.3) % 1)).toFixed(1)})`);
        ap(roja, (!fF && quemado) ? 1 : 0, m1.x, m1.y - 10 * k, k * (1 + .1 * Math.sin(t * 8)));
        ap(ay, !final && quemado ? pulso(t, t_.queme - .25, 1.7) : 0, R.cabeza().x + 120 * k, R.cabeza().y - 90 * k, k * .95, 8);
        L.pose({ ojos: fF ? (habL ? 'abiertos' : 'medio') : habL ? 'abiertos' : parp(t), cejas: fF ? 'serio' : fQ ? 'duda' : quemado ? 'arriba' : 'normal',
          boca: !habL ? (burla ? 'sonrisa' : 'cerrada') : 'cerrada', habla: habL ? mouthAt(t) : 0,
          izq: fF || fQ ? 'jarra' : 'abajo', der: fF ? (habL ? [30 + 8 * Math.sin(t * 12), -110, 'abierta', 150] : 'jarra') : (t > t_.lupitaI - .3 || fQ) ? [26 + (habL ? 6 * Math.sin(t * 10) : 0), -118, 'abierta', 160] : 'abajo',
          tilt: habL ? 5 * Math.sin(t * 4) : fF ? 6 : -3 }).place(g.lx, g.ly, g.ls);
        const ml = L.mano(1, 0, 50), conL = !fF && (t > t_.lupitaI - .3 || fQ);
        if (conL) ap(tubo, fQ ? 1 : pop(t, t_.lupitaI - .3, .35), ml.x + 30 * k, ml.y - 20 * k, k * .55, -30);
        else ap(tubo, fF ? 1 : 0, m1.x + 10 * k, m1.y - 40 * k, k * .55, -60);
        chorro.setAttribute('opacity', !fF && t > t_.pastaL - .1 ? 1 : 0);
        const cab = R.cabeza();
        ap(cep, burla ? pop(t, t_.dientesR - .2, .35) : 0, cab.x + 120 * k, cab.y + 40 * k, k * .55, -10);
        ap(brillo, burla ? pulso(t, t_.dientesR, .9) : 0, cab.x + 10 * k, cab.y + 30 * k, k * .6, t * 90);
        return { shake: !final && t > t_.queme - .2 && t < t_.queme + .1 ? 5 : 0 };
      };
    };

    // 2) ¡Alto, doña Lupita! La pasta es para los dientes… no para las quemaduras
    B.gancho = v => {
      setSeed(6); const s = K.nueva(K.oscuro, v);
      const tubo = G(s.st, Q.pasta()), alto = G(s.st, `<path d="M-62,-150 L62,-150 L150,-62 L150,62 L62,150 L-62,150 L-150,62 L-150,-62Z" fill="${RED}" stroke="#fff" stroke-width="16"/>${Q.tx('¡ALTO!', 0, 6, 74, '#fff')}`);
      const cep = item(s.st, `<g transform="scale(.9)">${Q.cepillo()}</g>`, ['Para los dientes'], 'si', 120, 34), pi = item(s.st, `<g transform="scale(.62)">${Q.piel()}</g>`, ['Para las quemaduras'], 'no', 120, 34);
      return t => {
        const t0 = v[0][0], k1 = 1 - prog(t, t_.dientesG - .6, .3);
        ap(alto, golpe(t, t0) * k1, F(60, 0), F(-200, -140), F(1.1, 1), -6 + 3 * Math.sin(t * 3)); ap(tubo, pop(t, t0 + .3, .4) * k1, F(60, 0), F(120, 180), F(1.5, 1.2), -8);
        ap(cep, pop(t, t_.dientesG - .3, .4), F(-220, 0), F(-60, -140), F(1.25, 1.1)); ap(pi, pop(t, t_.quemadurasG - .3, .4), F(340, 0), F(-60, 190), F(1.25, 1.1));
        return { shake: t > t0 && t < t0 + .15 ? 6 : 0 };
      };
    };

    // 3) El mito: se siente fresquecita, pero no enfría, irrita y puede infectar (corta: y lo que dice el IMSS)
    B.mito = v => {
      setSeed(7); const s = K.nueva(GD.fondo.morado(W, H), v);
      const pi = G(s.st, Q.piel(true)), capa = pi.querySelector('.capa'), ter = G(s.st, Q.termometro(.85)), bac = Array.from({ length: 3 }, () => G(s.st, AbDib.bacteria(120, 58)));
      const cF = chip(s.st, 'Se siente fresquecita…', 40, NAVY2, '#7FD9C9'), cE = chip(s.st, 'No enfría', 40, '#fff', RED), cI = chip(s.st, 'Irrita la piel', 38, '#fff', RED), cX = chip(s.st, 'Puede infectarse', 38, '#fff', RED);
      const bol = LARGA ? null : G(s.st, Q.boletin()), cA = LARGA ? null : G(s.st, D.etiqueta(['Agravan la lesión y hacen', 'más profunda la quemadura'], 36, '#fff', NAVY2));
      return t => {
        const t0 = v[0][0], fin = LARGA ? 1 : 1 - prog(t, t_.imss - .6, .3), f2 = !LARGA && t > t_.imss - .5;
        ap(pi, pop(t, t0 + .1, .45) * fin, F(-20, 0), F(-30, -60), F(2, 1.15)); capa.setAttribute('opacity', (1 - .25 * Math.abs(Math.sin(t * 2))).toFixed(2));
        ap(cF, pop(t, t_.fresquecita - .3, .4) * fin, F(-20, 0), F(-340, -230), F(1.3, 1));
        ap(ter, pop(t, t_.enfria - .3, .4) * fin, F(470, 330), F(-80, -60), F(1.4, .8), 4 * Math.sin(t * 6));
        ap(cE, pop(t, t_.enfria, .4) * fin, F(470, 330), F(200, 110), F(1.25, .95));
        ap(cI, pop(t, t_.irrita - .2, .4) * fin, F(-290, -170), F(290, 230), F(1.15, 1));
        bac.forEach((b, i) => ap(b, pop(t, t_.infectarla - .3 + i * .12, .35) * fin, F(-230 + i * 200, -150 + i * 150) + 8 * Math.sin(t * 3 + i), F(-150 + (i % 2) * 200, -120 + (i % 2) * 120), F(1, .6), i * 30 - 20));
        ap(cX, pop(t, t_.infectarla - .1, .4) * fin, F(260, 170), F(290, 300), F(1.15, 1));
        if (!LARGA) { ap(bol, f2 ? pop(t, t_.imss - .4, .45) : 0, 0, -70, 1.25, -3); ap(cA, f2 ? pop(t, t_.agravan - .3, .4) : 0, 0, 250, 1.15); }
      };
    };

    // 4) Remedios que no van (corta: «otros»; larga: «imss», con el boletín y la pasta, la clara de huevo y la mostaza)
    B.remedios = v => {
      setSeed(8); const s = K.nueva(GD.fondo.calma(W, H), v);
      const L1 = LARGA ? [[`<g transform="scale(.55)">${Q.pasta()}</g>`, ['Pasta dental'], 'pastaI'], [Q.huevo(), ['Clara de huevo'], 'clara'], [`<g transform="scale(.8)">${Q.mostaza()}</g>`, ['Mostaza'], 'mostaza']] : [];
      const L2 = [[C.mantequilla(), ['Mantequilla'], 'mantequilla'], [`<g transform="scale(.8)">${Q.aceite()}</g>`, ['Aceite'], 'aceite'], ...(LARGA ? [] : [[Q.huevo(), ['Clara de huevo'], 'clara']]), [C.hielo(), ['Hielo'], 'hielo']];
      const it1 = L1.map(([svg, l, w]) => [item(s.st, svg, l, 'no', 140, 32), w]), it2 = L2.map(([svg, l, w]) => [item(s.st, svg, l, 'no', 140, 32), w]);
      const bol = LARGA ? G(s.st, Q.boletin()) : null, cA = LARGA ? G(s.st, D.etiqueta(['Agravan la lesión y hacen', 'más profunda la quemadura'], 34, '#fff', NAVY2)) : null;
      const tit = chip(s.st, LARGA ? 'El IMSS advierte: nada de remedios caseros' : 'Tampoco…', LARGA ? 38 : 44, '#fff', RED);
      return t => {
        const t0 = v[0][0];
        ap(tit, pop(t, t0 + .1, .4), F(40, 0), F(-400, -210), 1.1);
        if (LARGA) {
          const k1 = 1 - prog(t, t_.mantequilla - .6, .3);
          ap(bol, pop(t, t_.imss - .3, .45) * k1, -400, -40, 1.15, -3);
          it1.forEach(([g, w], i) => ap(g, pop(t, t_[w] - .3, .4) * k1, -100 + i * 330, -120, 1.2));
          ap(cA, pop(t, t_.agravan - .3, .4) * k1, 220, 220, 1.15);
          it2.forEach(([g, w], i) => ap(g, t > t_.mantequilla - .5 ? pop(t, t_[w] - .3, .4) : 0, -230 + i * 380, -90, 1.3));
        } else it2.forEach(([g, w], i) => ap(g, pop(t, t_[w] - .3, .4), [-200, 200, -200, 200][i], [-70, -70, 220, 220][i], 1.05));
      };
    };

    // 5) (larga) En estas fiestas, ojo en la cocina: 9 de cada 10 quemaduras en niños menores de 5 años pasan en casa
    B.casa = v => {
      setSeed(9); const s = K.nueva(GD.fondo.azul(W, H, M.rnd), v);
      const ninos = Array.from({ length: 10 }, (_, i) => G(s.st, Q.nino(i < 9 ? RED : '#9AA6B8'))), c9 = G(s.st, rotulo('9 de cada 10', 84, YE)), cN = chip(s.st, 'quemaduras en niños menores de 5 años', 34, '#fff', NAVY);
      const casa = G(s.st, C.casa('#F5A35C')), cC = chip(s.st, 'Pasan en casa: cocina y baño', 36, NAVY2, YE), olla = G(s.st, Q.olla()), vap = olla.querySelector('.vapor'), cL = chip(s.st, 'Líquidos calientes', 38, '#fff', RED);
      const coh = G(s.st, Q.cohete()), xC = G(s.st, tache(50)), cA = chip(s.st, 'Niños lejos de la estufa', 36, '#fff', OK), tit = chip(s.st, 'En estas fiestas, ojo en la cocina', 40, NAVY2, YE);
      return t => {
        const t0 = v[0][0], k1 = 1 - prog(t, t_.liquidos - .6, .3), f2 = t > t_.liquidos - .5;
        ap(tit, pop(t, t0 + .1, .4) * (1 - prog(t, t_.nueve - .6, .3)), 40, -100, 1.4);
        ninos.forEach((n, i) => ap(n, pop(t, t_.nueve - .5 + i * .06, .3) * k1, -380 + i * 105, -170, 1.5));
        ap(c9, pop(t, t_.nueve - .1, .4) * k1, 100, -340, 1.2, -3); ap(cN, pop(t, t_.nueve + .3, .4) * k1, 100, 0, 1.15);
        ap(casa, pop(t, t_.casa - .3, .4) * k1, -120, 160, 1.1); ap(cC, pop(t, t_.cocina2 - .3, .4) * k1, 260, 180, 1.05);
        ap(olla, f2 ? pop(t, t_.liquidos - .4, .45) : 0, -80, -60, 1.8); vap.setAttribute('transform', `translate(0 ${(-10 * ((t * 1.2) % 1)).toFixed(1)})`);
        ap(cL, f2 ? pop(t, t_.liquidos - .1, .4) : 0, -80, 250, 1.25); ap(cA, f2 ? pop(t, t_.aleja - .2, .4) : 0, 400, -280, 1.15);
        ap(coh, f2 ? pop(t, t_.cohetes - .5, .4) : 0, 440, 20, 1.5, 10); ap(xC, f2 && t > t_.cohetes - .1 ? golpe(t, t_.cohetes - .1) : 0, 440, 20, 1.7);
        return { shake: t > t_.cohetes - .1 && t < t_.cohetes + .05 ? 5 : 0 };
      };
    };

    // 6) Lo que sí: agua fresca de la llave, corriendo, 20 minutos; quita anillos; plástico de cocina (larga: no helada, no jales lo pegado, no revientes ampollas)
    B.agua = v => {
      setSeed(10); const s = K.nueva(GD.fondo.calma(W, H), v);
      const tit = chip(s.st, 'Lo que sí', 44, '#fff', OK), gri = G(s.st, C.grifo()), chorro = gri.querySelector('.chorro'), rel = G(s.st, C.minutos('20')), arco = rel.querySelector('.arco');
      const cA = chip(s.st, 'Agua fresca de la llave', 36, '#fff', NAVY), cH = LARGA ? chip(s.st, 'Fresca, no helada', 34, NAVY2, YE) : null;
      const an = item(s.st, C.anillo(), LARGA ? ['Quita anillos,', 'pulseras o ropa'] : ['Quita anillos', 'y pulseras'], null, 130, 32), pl = item(s.st, C.plastico(), ['Tápala con plástico', 'de cocina limpio'], null, 200, 32);
      const cP = LARGA ? G(s.st, D.etiqueta(['Si algo se pegó', 'a la piel, no lo jales'], 32, '#fff', RED)) : null, am = LARGA ? item(s.st, C.iconos.ampolla(), ['No revientes', 'las ampollas'], 'no', 120, 32) : null;
      return t => {
        const t0 = v[0][0], k1 = 1 - prog(t, t_.anillos - .6, .3), f2 = t > t_.anillos - .5;
        ap(tit, pop(t, t0 + .1, .4), F(40, 0), F(-400, -210), F(1.2, 1.05));
        ap(gri, pop(t, Math.min(t_.agua - .4, t0 + .4), .45) * k1, F(-230, -170), F(-50, 20), F(1.6, 1.15)); chorro.setAttribute('opacity', (.75 + .25 * Math.sin(t * 20)).toFixed(2));
        ap(rel, pop(t, t_.veinte - .4, .45) * k1, F(370, 240), F(-90, -60), F(1.7, 1.2)); arco.setAttribute('stroke-dasharray', `${(440 * prog(t, t_.veinte - .2, 3)).toFixed(0)} 440`);
        ap(cA, pop(t, t_.agua - .1, .4) * k1, F(-230, 0), F(320, 300), F(1.3, 1.2)); if (LARGA) ap(cH, pop(t, t_.helada - .3, .4) * k1, 370, 170, 1.3);
        if (LARGA) {
          const k2 = 1 - prog(t, t_.ampollas - .6, .3);
          ap(an, f2 ? pop(t, t_.anillos - .3, .4) * k2 : 0, -300, -110, 1.4); ap(cP, f2 ? pop(t, t_.pego - .3, .4) * k2 : 0, -300, 250, 1.1);
          ap(pl, f2 ? pop(t, t_.plastico - .4, .4) * k2 : 0, 330, -150, 1.3);
          ap(am, t > t_.ampollas - .5 ? pop(t, t_.ampollas - .3, .4) : 0, 40, -80, 1.8);
        } else { ap(an, f2 ? pop(t, t_.anillos - .3, .4) : 0, -240, -40, 1.25); ap(pl, f2 ? pop(t, t_.plastico - .4, .4) : 0, 245, -90, 1.1); }
      };
    };

    // 7) (larga) Ve con el médico si…
    B.medico = v => {
      setSeed(11); const s = K.nueva(GD.fondo.calma(W, H), v), I = C.iconos;
      const tit = chip(s.st, 'Ve con el médico si la quemadura…', 42, '#fff', RED);
      const it = [[`<circle r="72" fill="#fff" ${Q.st(6)}/><g transform="scale(.4)">${Q.piel()}</g>`, ['Es grande', 'o profunda'], 'grande'], [I.cara(), ['Está en', 'la cara'], 'cara'], [I.palma(), ['En las', 'manos'], 'manos'], [I.pie(), ['En los', 'pies'], 'pies'],
        [Q.zona(), ['En los', 'genitales'], 'genitales'], [Q.quimico(), ['Fue con', 'químicos'], 'quimicos'], [Q.rayo(), ['Fue con', 'electricidad'], 'electricidad']].map(([svg, l, w]) => [item(s.st, svg, l, null, 118, 30), w]);
      return t => {
        const t0 = v[0][0]; ap(tit, pop(t, t0 + .1, .4), 40, -410, 1.3);
        it.forEach(([g, w], i) => ap(g, pop(t, t_[w] - .3, .4), i < 4 ? -330 + i * 310 : -175 + (i - 4) * 310, i < 4 ? -220 : 100, 1.3));
      };
    };

    // 8) Farmacias 24 Horas: el médico te hace la curación (corta: si es grande o profunda)
    B.farmacia = v => {
      setSeed(12); const s = K.nueva(`<rect width="${W}" height="${H}" fill="#8FD0FF"/>`, v);
      const sol = G(s.st, N.sol(50)), su = N.sucursal(760, K.LOGO); G(s.st, `<rect x="-2000" y="300" width="4000" height="1400" fill="#8F98AE"/><rect x="-2000" y="300" width="4000" height="22" fill="#C9CED9"/>`);
      const tienda = G(s.st, su.fondo), neon = tienda.querySelector('.neon'), est = G(s.st, GD.estetoscopio()), cu = G(s.st, C.curita());
      const cM = LARGA ? G(s.st, D.etiqueta(['El médico te hace', 'la curación de quemaduras'], 40, '#fff', NAVY)) : chip(s.st, 'El médico te hace la curación', 36, '#fff', NAVY), c24 = chip(s.st, '24 h en sucursales con médico', F(36, 34), NAVY2, YE);
      const al = LARGA ? [] : [['Grande', 'grandeF'], ['Profunda', 'profunda']].map(([l, w]) => [chip(s.st, l, 42, '#fff', RED), w]);
      return t => {
        const t0 = v[0][0], ini = LARGA ? t0 : t_.farmacias - .5, kA = LARGA ? 0 : 1 - prog(t, t_.farmacias - .6, .3);
        al.forEach(([c, w], i) => ap(c, pop(t, t_[w] - .2, .35) * kA, 0, -200 + i * 150, F(1.3, 1.5), -3 + 3 * i));
        ap(sol, t > ini ? 1 : 0, F(-420, 380), F(-330, 60), 1, t * 10);
        op(tienda, t > ini ? 1 : 0); tr(tienda, F(-220, 0), F(300, 380) + 200 * (1 - eOut(prog(t, ini + .05, .45))), F(.72, .7)); if (neon) neon.setAttribute('opacity', (.75 + .25 * Math.sin(t * 7)).toFixed(2));
        ap(est, t > ini ? pop(t, t_.medicoF - .4, .45) : 0, F(420, -330), F(-330, -60), F(1, .6), 4 * Math.sin(t * 2)); ap(cu, t > ini ? pop(t, t_.curacion - .3, .4) : 0, F(130, 330), F(-250, -60), F(.75, .55), -12);
        ap(cM, t > ini ? pop(t, t_.curacion - .2, .4) : 0, F(360, 0), F(0, -200), F(.95, 1)); ap(c24, t > ini ? pop(t, t_.sucursales - .2, .4) : 0, F(380, 0), F(160, -115), F(.95, .95));
      };
    };

    // 9) Cierre
    B.cierre = v => {
      setSeed(13); const s = K.nueva(GD.fondo.calma(W, H), v);
      const logo = G(s.st, `<rect x="-300" y="-140" width="600" height="280" rx="40" fill="#fff" stroke="${NAVY2}" stroke-width="6"/><image href="${K.LOGO}" x="-250" y="-110" width="500" height="219"/>`);
      const contigo = G(s.st, rotulo('¡Estamos contigo!', 92, YE, 16)), cT = chip(s.st, 'Curación de quemaduras con el médico', F(34, 30), '#fff', NAVY);
      return t => { const t0 = v[0][0]; ap(logo, pop(t, t0 + .05, .45), 0, -170 + 6 * Math.sin(t * 1.8), .95); ap(contigo, pop(t, t_.estamos - .1, .4), 0, 40, .9, -3 + 2 * Math.sin(t * 2)); ap(cT, pop(t, t0 + .35, .4), 0, 180, 1); };
    };

    // ---------- Ania ----------
    const { PRES, SEN, NO, UNO, DOS, TRES } = K;
    const poseAnia = t => K.poseBase(t, {
      izq: [[0, 'abajo'], [t_.ganchoI - .1, 'cadera'], [t_.mitoI, 'explica'], [t_.imssI, 'explica'], [t_.otrosI, 'cadera'], [t_.casaI, 'explica'], [t_.aguaI, 'explica'], [t_.medicoI, 'cadera'],
        [t_.farmaciaI - .1, 'bolsa'], [t_.cierreI - .1, 'saludo']],
      der: [[0, 'abajo'], [t_.ganchoI - .1, NO], [t_.alto + .6, PRES], [t_.dientesG - .2, SEN], [t_.quemadurasG - .2, NO], [t_.mitoI, PRES], [t_.enfria - .2, NO], [t_.infectarla - .2, SEN],
        [t_.imss - .2, PRES], [t_.mantequilla - .2, NO], [t_.casaI, PRES], [t_.nueve - .2, SEN], [t_.cohetes - .2, NO], [t_.aguaI, PRES], [t_.agua - .2, SEN], [t_.anillos - .2, PRES], [t_.ampollas - .2, NO],
        [t_.medicoI, SEN], [t_.farmaciaI - .1, PRES], [t_.curacion - .2, SEN], [t_.cierreI - .1, 'cadera']],
      enfasis: [t_.alto, t_.quemadurasG, t_.enfria, t_.infectarla, t_.agravan, t_.hielo, t_.nueve, t_.agua, t_.veinte, t_.curacion, t_.estamos, t_.cohetes],
      no: [[t_.alto - .1, t_.alto + .7], [t_.quemadurasG - .1, t_.quemadurasG + .6], [t_.hielo - .1, t_.hielo + .6], LARGA ? [t_.cohetes - .1, t_.cohetes + .6] : [0, 0], LARGA ? [t_.ampollas - .1, t_.ampollas + .6] : [0, 0]],
      tilt: [[t_.ganchoI, t_.mitoI, -7], [t_.rodrigo2I, t_.farmaciaI, 6]],
      guino: [t_.dientesR + .9], cerrados: [t_.estamos]
    });

    return K.armado({
      salas: () => t_.salas, ganchoI: () => t_.ganchoI, cierreI: () => t_.cierreI, poseAnia,
      E: () => {
        tiempos(); const sal = t_.salas;
        const L = LARGA ? [[B.gancho, [[t_.ganchoI - .25, t_.mitoI - .2]]], [B.mito, [[t_.mitoI - .2, t_.imssI - .2]]], [B.remedios, [[t_.imssI - .2, t_.casaI - .2]]], [B.casa, [[t_.casaI - .2, t_.lupitaQI - .3]]],
          [B.agua, [[t_.aguaI - .2, t_.medicoI - .2]]], [B.medico, [[t_.medicoI - .2, t_.rodrigo2I - .3]]]]
          : [[B.gancho, [[t_.ganchoI - .25, t_.mitoI - .2]]], [B.mito, [[t_.mitoI - .2, t_.otrosI - .2]]], [B.remedios, [[t_.otrosI - .2, t_.aguaI - .2]]], [B.agua, [[t_.aguaI - .2, t_.rodrigo2I - .3]]]];
        return [[B.sala, sal], ...L, [B.farmacia, [[t_.farmaciaI - .2, t_.cierreI - .15]]], [B.cierre, [[t_.cierreI - .15, K.DUR + 5]]]];
      }
    }, t_);
  };
})();
