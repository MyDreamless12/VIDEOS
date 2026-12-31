// Video de Año Nuevo: la Doctora Ania, sola y con gorrito de fiesta, cuenta del 10 al 1 con los dedos y desea feliz 2027.
// Uso: arrancar(M => AnoNuevo(M, 'redes' | 'sala')). Usa herramientas/kit_mitos.js (KitMitos) y comun/dibujos.js (AnDib). Mismo texto en las dos versiones.
(() => {
  window.AnoNuevo = (M, VER) => {
    const K = KitMitos(M, VER), { F, V, W, H, LARGA, NAVY, NAVY2, RED, YE, OK, ap, chip, rotulo, pulso, golpe } = K;
    const { prog, eOut, eIn, eIO, lerp, pop, G, tr, op, T: Tw, inicio, setSeed, rnd } = M;
    const Q = AnDib, B = {}, t_ = {}, NUM = ['10', '9', '8', '7', '6', '5', '4', '3', '2', '1'];
    const S = (e, w, n) => Tw(e, w, n);

    function tiempos() {
      Object.assign(t_, { ganchoI: inicio('gancho'), uvas: S('gancho', 'uvas'), anio: S('gancho', '2027'), viene: S('gancho', 'viene'),
        cuentaI: inicio('cuenta'), felizI: inicio('feliz'), feliz: S('feliz', 'feliz'), salud: S('feliz', 'salud'), cierreI: inicio('cierre'), estamos: S('cierre', 'estamos') });
      t_.n = NUM.map(n => n === '1' ? S('cuenta', '1', 2) : S('cuenta', n));
    }

    // fondo de fiesta común: estrellas que titilan, foquitos que parpadean y serpentinas
    const fiesta = (s, conSerp = true) => {
      const fq = G(s.b, Q.foquitos(W, F(20, 30), F(16, 10), F(60, 70))), focos = [...fq.querySelectorAll('.foco')], estrellas = [...s.b.querySelectorAll('.estrella')];
      const serp = conSerp ? [G(s.b, `<g transform="translate(${F(1560, 820)} ${F(1040, 1500)}) rotate(${F(-8, -20)}) scale(1.1)">${Q.serpentina(YE)}</g>`), G(s.b, `<g transform="translate(${F(760, 40)} ${F(1040, 1180)}) rotate(${F(6, -15)})">${Q.serpentina('#4F8FD6')}</g>`)] : [];
      return t => {
        focos.forEach((f, i) => f.setAttribute('opacity', (Math.floor(t * 3) + i) % 3 ? 1 : .35));
        estrellas.forEach(e => e.setAttribute('opacity', (.35 + .65 * Math.abs(Math.sin(t * 1.6 + +e.dataset.f))).toFixed(2)));
      };
    };

    // 1) ¡Ey! ¿Ya tienes tus uvas? ¡Porque el 2027 ya viene!
    B.gancho = v => {
      setSeed(5); const s = K.nueva(Q.fondo(W, H, rnd, 1), v), f = fiesta(s);
      const uv = G(s.st, Q.uvas()), c26 = G(s.st, Q.tarjeta('2026')), c27 = G(s.st, Q.tarjeta('2027', true)), br = Array.from({ length: 4 }, () => G(s.st, Q.brillo()));
      const cU = chip(s.st, '¿Ya tienes tus uvas?', F(42, 44), NAVY2, YE);
      return t => {
        f(t); const t0 = v[0][0], mueve = eIO(prog(t, t_.anio - .5, .5));
        ap(uv, pop(t, t_.uvas - .4, .45), F(lerp(60, -250, mueve), lerp(0, -230, mueve)), F(lerp(-60, -60, mueve), lerp(-40, -110, mueve)), F(lerp(2.4, 1.8, mueve), lerp(1.6, 1.1, mueve)), 3 * Math.sin(t * 2));
        ap(cU, pop(t, t_.uvas - .2, .4) * (1 - prog(t, t_.anio - .5, .3)), F(60, 0), F(260, 220), F(1.5, 1.1));
        const cae = prog(t, t_.anio - .1, .5);
        ap(c26, t > t_.anio - .6 && cae < 1 ? pop(t, t_.anio - .6, .3) : 0, F(360, 180), F(-20 + 300 * eIn(cae), 60 + 300 * eIn(cae)), F(1.8, 1.05), 40 * eIn(cae));
        ap(c27, t > t_.anio - .1 ? golpe(t, t_.anio - .1, .3) : 0, F(360, 180), F(-20, 60), F(1.8, 1.05), -4 + 2 * Math.sin(t * 3));
        br.forEach((b, i) => ap(b, t > t_.anio ? pulso(t, t_.anio + i * .18, .7) : 0, F(360, 180) + [-290, 280, -230, 270][i] * F(1.3, 1), F(-20, 60) + [-170, -150, 160, 150][i] * F(1.2, 1), .9, t * 120));
        return { shake: t > t_.anio - .1 && t < t_.anio + .05 ? 5 : 0 };
      };
    };

    // 2) Cuenta conmigo: ¡10, 9, 8… 1! (número gigante y un anillo de 10 luces)
    B.cuenta = v => {
      setSeed(6); const s = K.nueva(Q.fondo(W, H, rnd, 2), v), f = fiesta(s, false);
      const flash = G(s.b, `<rect width="${W}" height="${H}" fill="#fff"/>`), R0 = F(270, 240);
      const anillo = G(s.st, ''), cx = F(60, 0), cy = F(-10, -20), ZN = F(1.35, 1);
      const luces = Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5; return G(anillo, `<circle cx="${(R0 * Math.cos(a)).toFixed(1)}" cy="${(R0 * Math.sin(a)).toFixed(1)}" r="26" fill="${Q.COL[i % Q.COL.length]}" ${Q.st(5)}/>`); });
      const nums = NUM.map((n, i) => G(s.st, rotulo(n, 330, i === 9 ? RED : '#fff', 18))), cC = chip(s.st, 'Cuenta conmigo', F(44, 46), NAVY2, YE);
      return t => {
        f(t); const t0 = v[0][0]; let cur = -1; t_.n.forEach((tn, i) => { if (t >= tn - .12) cur = i; });
        ap(cC, pop(t, t0 + .1, .4) * (1 - prog(t, t_.n[0] - .3, .25)), cx, cy, F(1.3, 1.2));
        nums.forEach((g, i) => ap(g, i === cur ? golpe(t, t_.n[i] - .12, .22) : 0, cx, cy + 10 * ZN, ZN));
        tr(anillo, cx, cy, ZN * (1 + .04 * pulso(t, cur >= 0 ? t_.n[cur] - .12 : -9, .3)), t * 6);
        luces.forEach((l, i) => op(l, cur >= 0 && i <= 9 - cur ? 1 : .18));
        op(flash, cur >= 0 ? .18 * (1 - prog(t, t_.n[cur] - .12, .25)) : 0);
        return { shake: cur === 9 && t < t_.n[9] + .1 ? 4 : 0 };
      };
    };

    // 3) ¡Feliz Año Nuevo! Que este año venga con mucha salud. (explosión de confeti, 2027 dorado y globos)
    B.feliz = v => {
      setSeed(7); const s = K.nueva(Q.fondo(W, H, rnd, 3), v), f = fiesta(s);
      const piezas = Array.from({ length: 110 }, (_, i) => ({ g: G(s.st, Q.confeti(i)), a: rnd() * Math.PI * 2, v: 500 + rnd() * 900, r: rnd() * 720 - 360, d: rnd() * .25 }));
      const globos = Array.from({ length: 5 }, (_, i) => ({ g: G(s.st, Q.globo(Q.COL[i])), x: F(-560 + i * 290, -400 + i * 200), d: rnd() * 2 }));
      const c1 = G(s.st, rotulo('¡Feliz', F(110, 104), '#fff', 16)), c2 = G(s.st, rotulo('Año Nuevo!', F(110, 104), YE, 16)), c3 = G(s.st, rotulo('2027', F(230, 210), Q.ORO, 18)), cS = chip(s.st, '¡Mucha salud!', F(46, 48), '#fff', OK);
      return t => {
        f(t); const t0 = v[0][0], tb = t_.feliz - .1;
        piezas.forEach(p => { const u = t - tb - p.d; if (u <= 0) { op(p.g, 0); return; } const dr = (1 - Math.exp(-u * 2.2)) / 2.2;
          const x = Math.cos(p.a) * p.v * dr, y = Math.sin(p.a) * p.v * dr + 260 * u * u - 80; op(p.g, y > 700 ? 0 : 1); tr(p.g, F(40, 0) + x, F(-60, -60) + y, 1.6, p.r * u); });
        globos.forEach((b, i) => { const u = t - tb - .3 - b.d * .3; ap(b.g, u > 0 ? 1 : 0, b.x + 18 * Math.sin(t * 1.5 + i), F(560, 520) - 260 * Math.max(0, u), F(1, 1.05), 6 * Math.sin(t * 2 + i)); });
        ap(c1, golpe(t, tb, .25), F(60, 0), F(-360, -190), F(1.3, 1), -4); ap(c2, t > tb + .25 ? golpe(t, tb + .25, .25) : 0, F(60, 0), F(-200, -60), F(1.3, 1), -4);
        ap(c3, t > tb + .6 ? golpe(t, tb + .6, .3) : 0, F(60, 0), F(30, 140) + 6 * Math.sin(t * 2.5), F(1.3, 1), 2 * Math.sin(t * 1.5));
        ap(cS, pop(t, t_.salud - .3, .4), F(60, 0), F(260, 330), F(1.5, 1.2), -2);
        return { shake: t > tb && t < tb + .15 ? 8 : 0 };
      };
    };

    // 4) Cierre: Farmacias 24 Horas, ¡estamos contigo!
    B.cierre = v => {
      setSeed(8); const s = K.nueva(Q.fondo(W, H, rnd, 4), v), f = fiesta(s, false);
      const lluvia = Array.from({ length: 50 }, (_, i) => ({ g: G(s.st, Q.confeti(i)), x: (rnd() - .5) * F(1500, 1000), y: rnd() * 1200, vy: 120 + rnd() * 160, r: rnd() * 360 }));
      const logo = G(s.st, `<rect x="-300" y="-140" width="600" height="280" rx="40" fill="#fff" stroke="${NAVY2}" stroke-width="6"/><image href="${K.LOGO}" x="-250" y="-110" width="500" height="219"/>`);
      const contigo = G(s.st, rotulo('¡Estamos contigo!', 92, YE, 16)), cT = chip(s.st, '¡Feliz 2027!', F(40, 40), '#fff', RED);
      return t => {
        f(t); const t0 = v[0][0];
        lluvia.forEach(p => { const y = ((p.y + p.vy * t) % 1300) - 650; tr(p.g, F(40, 0) + p.x + 20 * Math.sin(t + p.r), y, 1.4, p.r + t * 90); });
        ap(logo, pop(t, t0 + .05, .45), F(60, 0), F(-200, -170) + 6 * Math.sin(t * 1.8), F(1.15, .95)); ap(contigo, pop(t, t_.estamos - .1, .4), F(60, 0), F(50, 40), F(1.1, .9), -3 + 2 * Math.sin(t * 2)); ap(cT, pop(t, t0 + .35, .4), F(60, 0), F(220, 180), F(1.4, 1.1));
      };
    };

    // ---------- Ania (con gorrito) ----------
    const { PRES, SEN } = K;
    const ARR = m => [150, 12, m, 176];   // brazo arriba con la mano m (para contar con los dedos)
    const poseAnia = t => {
      const n = t_.n, izq = [[0, 'cadera'], [t_.cuentaI - .1, 'explica'], [n[0] - .15, ARR('abierta')], [n[1] - .15, ARR('cuatro')], [n[2] - .15, ARR('tres')], [n[3] - .15, ARR('dos')], [n[4] - .15, ARR('uno')], [n[5] - .15, 'abajo'],
        [t_.feliz - .25, 'celebra'], [t_.cierreI - .1, 'cadera']];
      const der = [[0, 'saludo'], [t_.uvas - .3, PRES], [t_.anio - .3, SEN], [t_.cuentaI - .1, PRES], [n[0] - .15, ARR('abierta')], [n[6] - .15, ARR('cuatro')], [n[7] - .15, ARR('tres')], [n[8] - .15, ARR('dos')], [n[9] - .15, ARR('uno')],
        [t_.feliz - .25, 'celebra'], [t_.salud - .3, PRES], [t_.cierreI - .1, 'saludo']];
      const p = K.poseBase(t, { izq, der, enfasis: [t_.uvas, t_.anio, ...n, t_.feliz, t_.salud, t_.estamos], no: [[0, 1.2], [t_.cierreI + .3, 99]], tilt: [[t_.cuentaI, t_.felizI, -5]], cerrados: [t_.feliz + .1, t_.estamos] });
      if (t > t_.feliz - .1 && t < t_.feliz + .9) p.ojos = 'cerrados';
      return p;
    };

    return K.armado({
      salas: () => [], ganchoI: () => -1, cierreI: () => t_.cierreI, poseAnia, aniaOpts: { gorro: true },
      E: () => {
        tiempos();
        return [[B.gancho, [[0, t_.cuentaI - .2]]], [B.cuenta, [[t_.cuentaI - .2, t_.felizI - .2]]], [B.feliz, [[t_.felizI - .2, t_.cierreI - .15]]], [B.cierre, [[t_.cierreI - .15, K.DUR + 5]]]];
      }
    }, t_);
  };
})();
