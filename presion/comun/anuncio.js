// Video «¡Se me bajó la presión!»: escenas y actuación para las dos versiones.
//   redes: corta, vertical 9:16.   sala: larga, horizontal 16:9 (pantallas de las salas de espera).
// Uso en animacion/index.html: arrancar(M => Presion(M, 'redes' | 'sala')). Dibujos en dibujos.js (PrDib) y en
// diabetes/comun/dibujos.js (DiDib), truenos/comun/dibujos.js (TrDib), genericos/comun/dibujos.js (GenDib) y nocturno/comun/noche.js (Noche).
// Elenco de los mitos de salud: Ania explica; el señor Rodrigo y doña Lupita, de apoyo (regla 18 de CONTEXTO-PROYECTO.md).
(() => {
  window.Presion = (M, VER) => {
    const { $, V, W, H, F, NS, cl, lerp, prog, eOut, eIn, eIO, eBack, pop, T: Tw, inicio, setSeed, rnd, G, tr, op, txt, pill, scene, show, eyesAt, bocaAt, mouthAt } = M;
    const P = PrDib, D = DiDib, TD = TrDib, GD = GenDib, N = Noche, { OL, NAVY, NAVY2, RED, YE, OK, AZUL } = P;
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
    const setNum = (mon, sys, dia, c = '#1D3B22') => { const a = mon.querySelector('.sys'), b = mon.querySelector('.dia'); a.textContent = sys; b.textContent = dia; a.setAttribute('fill', c); b.setAttribute('fill', c); };

    // ---------- tiempos ----------
    const t_ = {};
    function tiempos() {
      const S = (esc, w, n) => Tw(esc, w, n);
      Object.assign(t_, { presionR: S('rodrigo', 'presion'), lupitaI: inicio('lupita'), refresco: S('lupita', 'refresco'), salL: S('lupita', 'sal'),
        ganchoI: inicio('gancho'), alto: S('gancho', 'alto'), baja: S('gancho', 'baja'), mareoI: inicio('mareo'), mBaja: S('mareo', 'baja'), mAlta: S('mareo', 'alta'), azucar: S('mareo', 'azucar'), agua: S('mareo', 'agua'),
        salI: inicio('sal'), refrescoS: S('sal', 'refresco'), salS: S('sal', 'sal'), altaS: S('sal', 'alta'), diabetes: S('sal', 'diabetes'),
        silencioI: inicio('silencio'), avisa: S('silencio', 'avisa'), mexico: S('silencio', 'mexico'), mitad: S('silencio', 'mitad'),
        lupita2I: inicio('lupita2'), n150: S('lupita2', '150'), acabo: S('lupita2', 'acabo'), farmaciaI: inicio('farmacia'), f20: S('farmacia', '20'), nocturno: S('farmacia', 'nocturno'),
        cierreI: inicio('cierre'), estamos: S('cierre', 'estamos') });
      if (!LARGA) Object.assign(t_, { mideI: inicio('mide'), adivines: S('mide', 'adivines'), midela: S('mide', 'midela') });
      else Object.assign(t_, { sabe: S('gancho', 'sabe'), queI: inicio('que'), fuerza: S('que', 'fuerza'), arterias: S('que', 'arterias'), dos: S('que', 'dos'), late: S('que', 'late'), descansa: S('que', 'descansa'),
        cifrasI: inicio('cifras'), c120: S('cifras', '120'), c140: S('cifras', '140'), menos2: S('cifras', 'menos', 2), pararte: S('mareo', 'pararte'), oido: S('mareo', 'oido'),
        hacerI: inicio('hacer'), sientate: S('hacer', 'sientate'), piernas: S('hacer', 'piernas'), agua2: S('hacer', 'agua'), mide2: S('hacer', 'mide'),
        alarmaI: inicio('alarma'), pecho: S('alarma', 'pecho'), aire: S('alarma', 'aire'), desmayas: S('alarma', 'desmayas'), cara: S('alarma', 'cara'), brazoA: S('alarma', 'brazo'), hablas: S('alarma', 'hablas'), a911: S('alarma', '911'),
        tres: S('silencio', '3'), corazon: S('silencio', 'corazon'), cerebro: S('silencio', 'cerebro'), rinones: S('silencio', 'rinones'), vista: S('silencio', 'vista'),
        medirI: inicio('medir'), cafe: S('medir', 'cafe'), fumes: S('medir', 'fumes'), espalda: S('medir', 'espalda'), pies: S('medir', 'pies'), brazoM: S('medir', 'brazo'), hables: S('medir', 'hables'),
        rodrigo2I: inicio('rodrigo2'), tacos: S('rodrigo2', 'tacos'), medicoI: inicio('medico'), medicoW: S('medico', 'medico'), medicoF: S('farmacia', 'medico') });
      t_.salas = [[0, t_.ganchoI - .25], [t_.lupita2I - .3, LARGA ? t_.medicoI - .2 : t_.farmaciaI - .2]];
    }
    const enSala = t => t_.salas.some(([a, b]) => t >= a && t < b + .3);

    // ---------- escenas ----------
    const ESC = [];
    function nueva(fondoSvg, ventanas) { const s = scene(); G(s.b, fondoSvg); s.st = G(s.b, '', { transform: `translate(${CX} ${CY}) scale(${SC})` }); s.ventanas = ventanas; ESC.push(s); return s; }
    const B = {};

    // 1) La sala: el señor Rodrigo, mareado («¡se me bajó la presión!»), y doña Lupita con el refresco y la sal; al final, el monitor dice 150/95
    B.sala = v => {
      const piso = F(900, 1380), s = nueva('', v), cuarto = G(s.b, TD.fondoSala(W, H, piso));   // el cuarto (gira cuando el señor Rodrigo está mareado)
      G(cuarto, `<g transform="translate(${F(1560, 860)} ${F(330, 600)}) scale(${F(1, .7)})">${TD.ventana()}</g><g transform="translate(${F(760, 160)} ${F(300, 760)}) scale(${F(1, .8)})">${TD.cuadro()}</g>`);
      const capa = G(cuarto, ''), sillA = G(capa, TD.sillonAtras()), coj = G(capa, TD.sillonCojin()), rg = G(capa, ''), R = Rodrigo(rg), sillF = G(capa, TD.sillonBrazos()), lg = G(capa, ''), L = Persona(lg, 'lupita');
      const estrellas = [0, 1, 2, 3, 4].map(() => G(s.b, P.estrella(22))), charola = G(s.b, P.charola()), mon = G(s.b, P.monitor()), sal = G(s.b, `${P.salero()}<g transform="translate(40 -60)">${tache(30)}</g>`);
      const canasta = G(s.b, P.canasta()), signos = G(s.b, rotulo('¡¿?!', 100, RED));
      const RB = []; { let b = 1.3, k = 0; while (b < 200) { RB.push(b); b += 2.5 + (k++ * .9) % 1.4; } }
      const parp = (t, base) => { if (base !== 'abiertos') return base; for (const b of RB) { const k = Math.round((t - b) * 30); if (k >= 0 && k <= 3) return k === 0 || k === 3 ? 'medio' : 'cerrados'; } return base; };
      return t => {
        const final = t > t_.lupita2I - .5, conAnia = !V && final, mareo = !final;
        const sx = conAnia ? 1480 : F(1250, 720), sy = piso + F(-110, 50), ss = F(conAnia ? .5 : .58, .66), SK = ss * 1.9;
        const lx = conAnia ? 1010 : F(560, 290), ly = piso + F(100, 80), ls = F(conAnia ? .56 : .64, .76);
        // el cuarto da vueltas mientras el señor Rodrigo está mareado
        const giro = mareo ? 1.8 * Math.sin(t * 2.3) : 0; cuarto.setAttribute('transform', mareo ? `rotate(${giro.toFixed(2)} ${W / 2} ${H / 2}) translate(${W / 2} ${H / 2}) scale(1.08) translate(${-W / 2} ${-H / 2})` : '');
        tr(sillA, sx, sy - 10, SK); tr(coj, sx, sy - 10, SK); tr(sillF, sx, sy - 10, SK);
        const habR = habla('rodrigo', t), susto = final && t > t_.n150 - .1, triste = LARGA && final && t > t_.tacos - .5;
        R.pose({ ojos: mareo ? 'mareado' : susto ? (triste ? 'abiertos' : 'sorpresa') : parp(t, 'abiertos'), cejas: mareo || triste ? 'dolor' : susto ? 'arriba' : 'normal',
          boca: triste && !habR ? 'ondulada' : susto ? 'o' : mareo && !habR ? 'ondulada' : 'cerrada', habla: habR ? mouthAt(t) : 0, pIzq: 'sentado', pDer: 'sentado',
          tilt: mareo ? 7 * Math.sin(t * 2.6) : habR ? 5 * Math.sin(t * 3) : 0, giro: t * 240,
          sombra: false, izq: mareo ? [160, 80 + 6 * Math.sin(t * 3), 'abierta', 250] : susto && !triste ? [150, 20, 'abierta', 172] : 'abajo',
          der: triste ? [82, 28, 'tarjeta', 0] : susto ? [150, 20, 'abierta', 172] : 'abajo' }).placeC(sx, sy - 10 + 30 * SK, ss);
        // estrellitas alrededor de la cabeza
        const hc = R.cabeza(350, 150), k = ss / .5;
        estrellas.forEach((e, i) => { const a = t * 3 + i * 2 * Math.PI / 5; ap(e, mareo ? 1 : 0, hc.x + Math.cos(a) * 150 * k, hc.y - 40 * k + Math.sin(a) * 40 * k, k * .9, t * 90); });
        // doña Lupita: preocupada, trae la charola; al final, con el monitor y quitándole la sal
        const habL = habla('lupita', t);
        L.pose({ ojos: final && habL ? 'molesto' : parp(t, 'abiertos'), cejas: final ? 'serio' : 'arriba', boca: 'cerrada', habla: habL ? mouthAt(t) : 0,
          izq: final ? (t > t_.acabo - .3 ? 'mostrar' : 'jarra') : habL ? [30 + 8 * Math.sin(t * 12), -110, 'abierta', 150] : 'abajo',
          der: final || t > t_.refresco - .4 ? 'mostrar' : habL ? [30 + 8 * Math.sin(t * 12), -110, 'abierta', 150] : 'abajo', tilt: habL ? 5 * Math.sin(t * 4) : -3 }).place(lx, ly, ls);
        const m0 = L.mano(0, 0, 0), m1 = L.mano(1, 0, 0), kl = ls / .76;
        ap(charola, mareo && t > t_.refresco - .4 ? pop(t, t_.refresco - .4, .35) : 0, m1.x + 30 * kl, m1.y - 10 * kl, kl * .62);
        ap(mon, final ? pop(t, t_.lupita2I - .2, .35) : 0, m1.x + 50 * kl, m1.y - 120 * kl, kl * .7, 4);
        if (final) { const u = eOut(prog(t, t_.lupita2I, .8)); setNum(mon, Math.round(150 * u), Math.round(95 * u), u >= 1 ? RED : '#1D3B22'); }
        ap(sal, final && t > t_.acabo - .3 ? pop(t, t_.acabo - .3, .35) : 0, m0.x - 30 * kl, m0.y - 60 * kl, kl * .55, -10);
        ap(signos, susto && !triste ? pop(t, t_.n150 - .1, .35) * (1 - prog(t, t_.acabo + .8, .2)) : 0, hc.x + 120 * k, hc.y - 60 * k, k * .8, 10 * Math.sin(t * 8));
        const mr = R.mano(1, 0, 30); ap(canasta, triste ? pop(t, t_.tacos - .5, .35) : 0, mr.x + 20 * k, mr.y - 10 * k, k * .55, -4);
        return { shake: final && t > t_.n150 - .05 && t < t_.n150 + .1 ? 6 : 0 };
      };
    };

    // 2) ¡Alto! ¿Y si no es la presión baja? (larga: «sin medirla, nadie sabe»)
    B.gancho = v => {
      setSeed(6); const s = nueva(GD.fondo.morado(W, H), v);
      const alto = G(s.st, `<path d="${Array.from({ length: 8 }, (_, i) => { const a = Math.PI / 8 + i * Math.PI / 4; return `${i ? 'L' : 'M'}${(Math.cos(a) * 150).toFixed(1)},${(Math.sin(a) * 150).toFixed(1)}`; }).join('')}Z" fill="${RED}" stroke="#fff" stroke-width="12"/>${txt('¡ALTO!', 0, 6, 74, '#fff', 900)}`);
      const mon = G(s.st, P.monitor()), q = G(s.st, rotulo('¿BAJA?', 84, '#7FF3FF')), fl = G(s.st, `<path d="M0,-50 L0,40 M-34,10 L0,46 L34,10" fill="none" stroke="#7FF3FF" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>`);
      const nadie = LARGA ? chip(s.st, 'Sin medirla, nadie sabe', 44, NAVY2, YE) : null;
      setNum(mon, '¿?', '¿?');
      return t => {
        const t0 = v[0][0];
        ap(alto, t < t_.alto - .1 ? 0 : lerp(1.8, 1, eOut(prog(t, t_.alto - .1, .2))) * (1 - prog(t, t_.baja - .6, .3)), 0, F(-60, -80), F(1.4, 1.1), -6);
        ap(mon, pop(t, t_.baja - .6, .45), F(-230, -170), F(-60, -40), F(1.15, .95), 3 * Math.sin(t * 3));
        ap(q, pop(t, t_.baja - .2, .4), F(240, 190), F(-160, -140), F(1.25, 1), -4); ap(fl, pop(t, t_.baja, .4), F(240, 190), F(40, 20), F(1.25, 1));
        if (LARGA) ap(nadie, pop(t, t_.sabe - .5, .4), 0, 330, 1.2);
        return { shake: t > t_.alto - .1 && t < t_.alto + .05 ? 6 : 0 };
      };
    };

    // 3) (larga) Qué es la presión: la fuerza de la sangre en las arterias; dos números
    B.que = v => {
      setSeed(7); const s = nueva(GD.fondo.calma(W, H), v);
      const art = G(s.st, P.arteria()), fl = art.querySelector('.flechas'), glob = Array.from({ length: 8 }, (_, i) => ({ e: G(s.st, `<g>${GD.globulo(24)}</g>`), x: -340 + i * 95, ph: rnd() * 6 }));
      const cor = G(s.st, P.corazon()), cF = chip(s.st, 'La fuerza con que la sangre empuja tus arterias', 34, '#fff', NAVY);
      const mon = G(s.st, P.monitor()), cA = chip(s.st, 'Arriba: cuando el corazón late', 34, '#fff', RED), cB = chip(s.st, 'Abajo: cuando descansa', 34, NAVY2, '#BDF7FF');
      setNum(mon, 120, 80);
      return t => {
        const t0 = v[0][0], dos = t > t_.dos - .5, k1 = 1 - prog(t, t_.dos - .5, .3);
        ap(art, pop(t, t0 + .1, .45) * k1, 0, -80, 1.1); fl.setAttribute('opacity', (.5 + .5 * Math.max(0, Math.sin(t * 6))).toFixed(2));
        glob.forEach(g => { const xx = ((g.x + (t - t0) * 160 + 800) % 700) - 350; ap(g.e, eOut(prog(t, t0 + .2, .4)) * k1, xx, -80 + 30 * Math.sin(g.ph + t * 2), 1.1, t * 50); });
        ap(cF, pop(t, t_.fuerza - .2, .4) * k1, 0, 170, 1.3);
        const lat = 1 + .1 * Math.max(0, Math.sin(t * 7)) * (t > t_.late - .2 ? 1 : 0);
        ap(cor, dos ? pop(t, t_.dos - .3, .45) : 0, -280, -110, 1.3 * lat); ap(mon, dos ? pop(t, t_.dos - .2, .45) : 0, 260, -110, 1.1);
        ap(cA, pop(t, t_.late - .3, .4), 0, 190, 1.3); ap(cB, pop(t, t_.descansa - .3, .4), 0, 300, 1.3);
      };
    };

    // 4) (larga) Las cifras: ideal, presión alta y presión baja
    B.cifras = v => {
      setSeed(8); const s = nueva(GD.fondo.lab(W, H), v);
      const tit = chip(s.st, 'Tu presión (mmHg)', 40, '#fff', NAVY), mon = G(s.st, P.monitor());
      const fs = [G(s.st, P.fila('Menos de 120/80', 'Ideal', OK)), G(s.st, P.fila('140/90 o más', 'Presión alta', RED)), G(s.st, P.fila('Menos de 90/60', 'Presión baja', AZUL))];
      return t => {
        const t0 = v[0][0]; ap(tit, pop(t, t0 + .1, .4), 230, -390, 1.2); ap(mon, pop(t, t0 + .2, .45), -400, -20, 1.1);
        const ts = [t_.c120 - .4, t_.c140 - .4, t_.menos2 - .3], vals = [[118, 76, OK], [148, 94, RED], [86, 58, AZUL]];
        let j = -1; ts.forEach((w, i) => { if (t > w) j = i; });
        if (j >= 0) setNum(mon, vals[j][0], vals[j][1], vals[j][2]); else setNum(mon, '--', '--');
        fs.forEach((e, i) => ap(e, pop(t, ts[i], .4), 260, -220 + i * 185, 1.05));
      };
    };

    // 5) El mareo puede ser muchas cosas
    B.mareo = v => {
      setSeed(9); const s = nueva(GD.fondo.calma(W, H), v);
      const L = LARGA ? [['baja', ['Presión baja'], 'mBaja'], ['alta', ['Presión alta'], 'mAlta'], ['azucar', ['Azúcar baja'], 'azucar'], ['agua', ['Falta de agua'], 'agua'], ['oido', ['Problema', 'del oído'], 'oido']]
        : [['baja', ['Presión baja'], 'mBaja'], ['alta', ['Presión alta'], 'mAlta'], ['azucar', ['Azúcar baja'], 'azucar'], ['agua', ['Falta de agua'], 'agua']];
      const it = L.map(([k, l]) => { const g = G(s.st, ''); G(g, P.icono(k)); G(g, `<g transform="translate(0 125)">${D.etiqueta(l, 32)}</g>`); return g; });
      const tit = chip(s.st, LARGA ? '¿Y el mareo? Puede ser…' : 'Un mareo puede ser…', 44, '#fff', NAVY), cP = LARGA ? chip(s.st, 'Por ejemplo, al pararte muy rápido', 32, NAVY2, YE) : null;
      const pos = LARGA ? [[-420, -210], [0, -210], [420, -210], [-210, 170], [210, 170]] : [[-210, -95], [210, -95], [-210, 205], [210, 205]];
      return t => {
        const t0 = v[0][0]; ap(tit, pop(t, t0 + .1, .4), F(0, 70), F(-400, -262), 1);
        it.forEach((g, i) => ap(g, pop(t, t_[L[i][2]] - .25, .4), pos[i][0], pos[i][1] + 4 * Math.sin(t * 2 + i), F(1.25, 1)));
        if (LARGA) ap(cP, pop(t, t_.pararte - .3, .4) * (1 - prog(t, t_.mAlta - .3, .3)), -130, 75, 1.15);
      };
    };

    // 6) La sal y el refresco no le hacen nada bien a quien tiene la presión alta o diabetes
    B.sal = v => {
      setSeed(10); const s = nueva(GD.fondo.morado(W, H), v);
      const ref = G(s.st, P.refresco()), sal = G(s.st, P.salero()), x = G(s.st, tache(70));
      const cA = chip(s.st, 'Presión alta', 44, '#fff', RED), cD = chip(s.st, 'Diabetes', 44, NAVY2, YE), cNo = LARGA ? chip(s.st, 'No hay que adivinar', 40, '#fff', NAVY) : null;
      return t => {
        const t0 = v[0][0]; if (LARGA) ap(cNo, pop(t, t0 + .1, .4) * (1 - prog(t, t_.refrescoS - .3, .3)), 0, -380, 1);
        ap(sal, pop(t, t_.salS - .3, .45), F(-200, -150), -60, F(1.6, 1.3), -6 + 4 * Math.sin(t * 3)); ap(ref, pop(t, t_.refrescoS - .3, .45), F(200, 150), -60, F(1.5, 1.25), 6 - 4 * Math.sin(t * 3));
        ap(x, t < t_.altaS - .5 ? 0 : lerp(1.8, 1, eOut(prog(t, t_.altaS - .5, .2))), 0, -60, F(1.6, 1.3));
        ap(cA, pop(t, t_.altaS - .2, .4), F(-200, -150), F(270, 260), F(1.2, 1)); ap(cD, pop(t, t_.diabetes - .2, .4), F(200, 150), F(270, 260), F(1.2, 1));
        return { shake: t > t_.altaS - .5 && t < t_.altaS - .35 ? 6 : 0 };
      };
    };

    // 7) (larga) Si te mareas: siéntate, sube las piernas, toma agua y mide tu presión
    B.hacer = v => {
      setSeed(11); const s = nueva(GD.fondo.calma(W, H), v);
      const L = [['silla', ['Siéntate', 'o acuéstate'], 'sientate'], ['piernas', ['Si te desmayas,', 'sube las piernas'], 'piernas'], ['vaso', ['Toma agua'], 'agua2'], ['medir', ['Mide tu', 'presión'], 'mide2']];
      const it = L.map(([k, l], i) => { const g = G(s.st, ''); G(g, P.icono(k)); G(g, `<g transform="translate(0 130)">${D.etiqueta(l, 30)}</g><g transform="translate(-62 -62)"><circle r="26" fill="${NAVY}" stroke="#fff" stroke-width="5"/>${txt(String(i + 1), 0, 2, 30, '#fff', 900)}</g>`); return g; });
      const tit = chip(s.st, 'Si te mareas…', 46, '#fff', NAVY);
      return t => { const t0 = v[0][0]; ap(tit, pop(t, t0 + .1, .4), 0, -380, 1.2); it.forEach((g, i) => ap(g, pop(t, t_[L[i][2]] - .3, .4), -450 + i * 335, -60 + 4 * Math.sin(t * 2 + i), 1.15)); };
    };

    // 8) (larga) Señales de alarma: llama al 9-1-1
    B.alarma = v => {
      setSeed(12); const s = nueva(`<rect width="${W}" height="${H}" fill="#3A0D14"/><rect width="${W}" height="${H}" fill="url(#gnVineta)"/>`, v);
      const L = [['pecho', ['Dolor', 'en el pecho'], 'pecho'], ['aire', ['Falta', 'de aire'], 'aire'], ['desmayo', ['Desmayo'], 'desmayas'], ['cara', ['Cara', 'chueca'], 'cara'], ['brazo', ['Brazo', 'dormido'], 'brazoA'], ['habla', ['Hablas', 'raro'], 'hablas']];
      const it = L.map(([k, l]) => { const g = G(s.st, ''); G(g, P.icono(k)); G(g, `<g transform="translate(0 122)">${D.etiqueta(l, 28)}</g>`); return g; });
      const n = G(s.st, `<rect x="-200" y="-70" width="400" height="140" rx="30" fill="${RED}" stroke="#fff" stroke-width="10"/>${txt('911', 0, 6, 100, '#fff', 900)}`), cL = chip(s.st, 'Llama de inmediato', 40, NAVY2, YE);
      return t => {
        const t0 = v[0][0], fin = t > t_.a911 - .5;
        it.forEach((g, i) => ap(g, pop(t, t_[L[i][2]] - .25, .4), -500 + (i % 3) * 290, -200 + Math.floor(i / 3) * 360, 1.25));
        ap(n, t < t_.a911 - .3 ? 0 : lerp(1.7, 1, eOut(prog(t, t_.a911 - .3, .25))), 470, -60, 1, -3 + 2 * Math.sin(t * 6)); ap(cL, pop(t, t_.a911, .4), 470, 110, 1.1);
        return { shake: t > t_.a911 - .3 && t < t_.a911 - .15 ? 6 : 0 };
      };
    };

    // 9) La presión alta casi nunca avisa (larga: 3 de cada 10 adultos; daña corazón, cerebro, riñones y vista)
    B.silencio = v => {
      setSeed(13); const s = nueva(GD.fondo.azul(W, H, rnd), v);
      const bell = G(s.st, D.sinAviso()), cAv = chip(s.st, 'Casi nunca avisa', 44, NAVY2, YE), band = G(s.st, D.mexico());
      const gente = LARGA ? Array.from({ length: 10 }, (_, i) => G(s.st, `<g class="p">${D.persona('#9AA6B8', '#C9D3E3')}</g><g class="r" opacity="0">${D.persona(RED, '#E8B48F')}</g>`)) : [];
      const c3 = LARGA ? G(s.st, D.etiqueta(['Casi 3 de cada 10 adultos', 'tiene presión alta'], 38, NAVY2)) : null;
      const mit = G(s.st, D.etiqueta(LARGA ? ['Y casi la mitad', 'no lo sabe'] : ['Casi la mitad de quienes', 'la tienen no lo saben'], F(44, 46), NAVY2, YE)), fuente = chip(s.st, 'ENSANUT 2022', 26, '#fff', '#3B4A6B');
      const org = LARGA ? [['corazonC', 'corazon', 'Corazón'], ['cerebro', 'cerebro', 'Cerebro'], ['rinon', 'rinones', 'Riñones'], ['ojo', 'vista', 'Vista']].map(([k, w, l]) => { const g = G(s.st, ''); G(g, P.icono(k)); G(g, `<g transform="translate(0 115)">${D.etiqueta([l], 30)}</g>`); return [g, w]; }) : [];
      const cDa = LARGA ? chip(s.st, 'Con los años, daña:', 40, '#fff', RED) : null;
      return t => {
        const t0 = v[0][0], fase2 = LARGA && t > t_.corazon - .8, k1 = fase2 ? 1 - prog(t, t_.corazon - .8, .3) : 1;
        ap(bell, pop(t, t0 + .1, .4) * k1, F(-300, -200), F(-330, -160), .9, 8 * Math.sin(t * 10) * pulso(t, t_.avisa - .2, .8)); ap(cAv, pop(t, t_.avisa - .3, .4) * k1, F(-20, 90), F(-330, -160), 1);
        ap(band, pop(t, t_.mexico - .3, .4) * k1, F(-400, 0), F(-110, 20), .7);
        if (LARGA) {
          gente.forEach((p, i) => { ap(p, pop(t, t_.mexico + i * .06, .3) * k1, -90 + (i % 5) * 140, -160 + Math.floor(i / 5) * 190, .95); p.querySelector('.r').setAttribute('opacity', i < 3 ? prog(t, t_.tres - .1, .3).toFixed(2) : 0); });
          ap(c3, pop(t, t_.tres, .4) * k1, 190, 260, .95);
        }
        ap(mit, pop(t, t_.mitad - .3, .4) * k1, F(-330, 0), F(260, 190), F(.9, 1)); ap(fuente, pop(t, t_.mitad, .35) * k1, F(-330, 0), F(370, 310), 1);
        if (LARGA) { ap(cDa, fase2 ? pop(t, t_.corazon - .6, .4) : 0, 0, -330, 1.25); org.forEach(([g, w], i) => ap(g, fase2 ? pop(t, t_[w] - .3, .4) : 0, -450 + i * 330, -20, 1.3)); }
      };
    };

    // 10) (corta) No adivines: ¡mídela!
    B.mide = v => {
      setSeed(14); const s = nueva(GD.fondo.calma(W, H), v);
      const mon = G(s.st, P.monitor()), cN = chip(s.st, 'No adivines', 46, '#fff', NAVY), rot = G(s.st, rotulo('¡MÍDELA!', 100, YE));
      return t => {
        const t0 = v[0][0]; ap(cN, pop(t, t_.adivines - .3, .4), 0, -360, 1); ap(mon, pop(t, t0 + .1, .45), 0, -20, 1.2, 2 * Math.sin(t * 2));
        const u = (t - t0) % 1.4; setNum(mon, u < 1 ? Math.round(60 + 120 * Math.random()) : '', u < 1 ? Math.round(40 + 60 * Math.random()) : '');
        mon.querySelector('.cor').setAttribute('opacity', Math.sin(t * 10) > 0 ? 1 : .2);
        ap(rot, t < t_.midela - .1 ? 0 : lerp(1.6, 1, eOut(prog(t, t_.midela - .1, .25))), 0, 320, 1, -4);
      };
    };

    // 11) (larga) Para medirla bien
    B.medir = v => {
      setSeed(15); const s = nueva(GD.fondo.calma(W, H), v);
      const L = [['cafe', ['Sin café'], 'cafe', true], ['cigarro', ['Sin fumar'], 'fumes', true], ['silla', ['Espalda', 'apoyada'], 'espalda'], ['pies', ['Pies', 'en el piso'], 'pies'], ['brazoApoyado', ['Brazo a la altura', 'del corazón'], 'brazoM'], ['shh', ['Sin hablar'], 'hables']];
      const it = L.map(([k, l, , no]) => { const g = G(s.st, ''); G(g, P.icono(k)); G(g, `<g transform="translate(0 122)">${D.etiqueta(l, 28)}</g><g transform="translate(56 -56)">${no ? tache(24) : palomita(24)}</g>`); return g; });
      const tit = chip(s.st, 'Para medirla bien…', 44, '#fff', NAVY), cM = chip(s.st, 'media hora antes', 30, NAVY2, YE);
      return t => {
        const t0 = v[0][0]; ap(tit, pop(t, t0 + .1, .4), 0, -400, 1.2);
        it.forEach((g, i) => ap(g, pop(t, t_[L[i][2]] - .25, .4), -420 + (i % 3) * 380, -190 + Math.floor(i / 3) * 350, 1.25));
        ap(cM, pop(t, t_.fumes + .3, .35), -230, -325, 1.1);
      };
    };

    // 12) (larga) Con esa medida, que lo revise un médico
    B.medico = v => {
      setSeed(16); const s = nueva(GD.fondo.calma(W, H), v);
      const est = G(s.st, GD.estetoscopio()), mon = G(s.st, P.monitor()), cM = chip(s.st, 'Que te revise un médico', 46, '#fff', NAVY);
      setNum(mon, 150, 95, RED);
      return t => { const t0 = v[0][0]; ap(mon, pop(t, t0 + .1, .45), -230, -40, .95, -3); ap(est, pop(t, t_.medicoW - .4, .45), 230, -60, 1.6, 4 * Math.sin(t * 2)); ap(cM, pop(t, t_.medicoW - .2, .4), 0, 300, 1.25); };
    };

    // 13) Farmacias 24 Horas: toma de presión $20 (turno nocturno $30)
    B.farmacia = v => {
      setSeed(17); const s = nueva(`<rect width="${W}" height="${H}" fill="#8FD0FF"/>`, v);
      const sol = G(s.st, N.sol(50)), su = N.sucursal(760, LOGO); G(s.st, `<rect x="-2000" y="300" width="4000" height="1400" fill="#8F98AE"/><rect x="-2000" y="300" width="4000" height="22" fill="#C9CED9"/>`);
      const tienda = G(s.st, su.fondo), neon = tienda.querySelector('.neon');
      const dia = G(s.st, D.precio('Toma de presión', '$20', N.sol(40))), noche = G(s.st, D.precio('Turno nocturno', '$30', N.luna(36), true));
      const cMed = LARGA ? chip(s.st, 'Y médico para revisarte', 38, '#fff', NAVY) : null;
      return t => {
        const t0 = v[0][0]; ap(sol, 1, F(-500, 360), F(-330, 40), 1, t * 10);
        const kt = eOut(prog(t, t0 + .05, .45)); tr(tienda, F(-170, 0), F(300, 380) + 200 * (1 - kt), F(.72, .7));
        if (neon) neon.setAttribute('opacity', (.75 + .25 * Math.sin(t * 7)).toFixed(2));

        ap(dia, pop(t, t_.f20 - .35, .45), F(410, -215), F(-200, -125), F(1.05, .98), -2); ap(noche, pop(t, t_.nocturno - .35, .45), F(410, 215), F(90, -125), F(1.05, .98), 2);
        if (LARGA) ap(cMed, pop(t, t_.medicoF - .2, .4), 410, 290, 1.1);
      };
    };

    // 14) Cierre
    B.cierre = v => {
      setSeed(18); const s = nueva(GD.fondo.calma(W, H), v);
      const logo = G(s.st, `<rect x="-300" y="-140" width="600" height="280" rx="40" fill="#fff" stroke="${NAVY2}" stroke-width="6"/><image href="${LOGO}" x="-250" y="-110" width="500" height="219"/>`);
      const contigo = G(s.st, rotulo('¡Estamos contigo!', 92, YE, 16)), cT = chip(s.st, 'Toma de presión $20 · turno nocturno $30', F(36, 32), '#fff', NAVY);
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
    function aniaRedes(t) {
      const hab = habla('ania', t), p = { t, ojos: eyesAt(t), boca: hab ? bocaAt(t) : 'cerrada' };
      p.izq = brazo(t, [[0, 'abajo'], [t_.ganchoI - .1, 'celebra'], [t_.baja - .2, 'pensar'], [t_.mareoI, 'explica'], [t_.salI, 'cadera'], [t_.silencioI, 'pensar'], [t_.mitad - .2, 'explica'], [t_.mideI, 'celebra'],
        [t_.farmaciaI - .1, 'bolsa'], [t_.cierreI - .1, 'saludo']]);
      p.der = brazo(t, [[0, 'abajo'], [t_.ganchoI - .1, NO], [t_.baja - .2, PRES], [t_.mareoI, PRES], [t_.mBaja - .2, UNO], [t_.mAlta - .2, DOS], [t_.azucar - .2, TRES], [t_.agua - .2, CUATRO],
        [t_.salI, NO], [t_.silencioI, PRES], [t_.mitad - .2, SEN], [t_.mideI, PRES], [t_.midela - .2, SEN], [t_.farmaciaI - .1, PRES], [t_.f20 - .2, SEN], [t_.cierreI - .1, 'cadera']]);
      const no = (t > t_.ganchoI && t < t_.alto + .6) || (t > t_.salI && t < t_.diabetes + .3);
      p.wigD = no ? 12 * Math.sin(t * 22) : 0; p.wigI = t > t_.cierreI ? 13 * Math.sin(t * 15) : 0;
      p.tilt = (t > t_.baja - .2 && t < t_.mareoI) || (t > t_.silencioI && t < t_.mitad - .2) ? -7 : 0;
      p.enfasis = Math.min(1, [t_.alto, t_.baja, t_.mAlta, t_.azucar, t_.altaS, t_.diabetes, t_.avisa, t_.mitad, t_.midela, t_.f20, t_.nocturno, t_.estamos].reduce((a, w) => a + pulso(t, w - .05, .4), 0));
      if (t > t_.midela - .05 && t < t_.midela + .4) p.ojos = 'guino';
      if (t > t_.estamos - .05 && t < t_.estamos + .35) p.ojos = 'cerrados';
      const k = visible(t); A.pose(p).place(AX, AY + 1100 * (1 - k), ASC);
    }
    function aniaSala(t) {
      const hab = habla('ania', t), p = { t, ojos: eyesAt(t), boca: hab ? bocaAt(t) : 'cerrada' };
      p.izq = brazo(t, [[0, 'abajo'], [t_.ganchoI - .1, 'celebra'], [t_.baja - .2, 'pensar'], [t_.queI, 'explica'], [t_.dos - .2, 'abajo'], [t_.cifrasI, 'cadera'], [t_.mareoI, 'pensar'], [t_.pararte - .2, 'explica'],
        [t_.salI, 'cadera'], [t_.hacerI, 'explica'], [t_.alarmaI, 'abajo'], [t_.a911 - .3, 'celebra'], [t_.silencioI, 'pensar'], [t_.mexico - .2, 'explica'], [t_.medirI, 'cadera'], [t_.lupita2I, 'abajo'],
        [t_.medicoI, 'explica'], [t_.farmaciaI - .1, 'bolsa'], [t_.cierreI - .1, 'saludo']]);
      p.der = brazo(t, [[0, 'abajo'], [t_.ganchoI - .1, NO], [t_.baja - .2, PRES], [t_.queI, PRES], [t_.fuerza - .2, SEN], [t_.dos - .2, DOS], [t_.late - .2, UNO], [t_.descansa - .2, DOS], [t_.cifrasI, PRES],
        [t_.c120 - .3, SEN], [t_.mareoI, PRES], [t_.mBaja - .2, UNO], [t_.mAlta - .2, DOS], [t_.azucar - .2, TRES], [t_.agua - .2, CUATRO], [t_.oido - .2, PRES], [t_.salI, NO], [t_.hacerI, PRES],
        [t_.sientate - .2, UNO], [t_.piernas - .2, DOS], [t_.agua2 - .2, TRES], [t_.mide2 - .2, CUATRO], [t_.alarmaI, PRES], [t_.pecho - .2, SEN], [t_.a911 - .3, SEN], [t_.silencioI, PRES], [t_.tres - .2, TRES],
        [t_.corazon - .2, SEN], [t_.medirI, PRES], [t_.cafe - .2, NO], [t_.espalda - .2, PRES], [t_.lupita2I, 'abajo'], [t_.medicoI, PRES], [t_.farmaciaI - .1, PRES], [t_.f20 - .2, SEN], [t_.cierreI - .1, 'cadera']]);
      const no = (t > t_.ganchoI && t < t_.alto + .6) || (t > t_.salI && t < t_.diabetes + .3) || (t > t_.cafe - .1 && t < t_.fumes + .5);
      p.wigD = no ? 12 * Math.sin(t * 22) : 0; p.wigI = t > t_.cierreI ? 13 * Math.sin(t * 15) : 0;
      p.tilt = (t > t_.baja - .2 && t < t_.sabe) || (t > t_.mareoI && t < t_.pararte - .2) ? -7 : (t > t_.lupita2I && t < t_.medicoI) ? 6 : 0;
      p.enfasis = Math.min(1, [t_.alto, t_.baja, t_.sabe, t_.fuerza, t_.late, t_.descansa, t_.c120, t_.c140, t_.menos2, t_.mAlta, t_.azucar, t_.oido, t_.altaS, t_.diabetes, t_.piernas, t_.a911, t_.avisa, t_.tres, t_.mitad, t_.corazon,
        t_.hables, t_.medicoW, t_.f20, t_.nocturno, t_.estamos].reduce((a, w) => a + pulso(t, w - .05, .4), 0));
      if (t > t_.tacos + .4 && t < t_.tacos + .9) p.ojos = 'guino';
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
        ['sala', t_.salas], ['gancho', [[t_.ganchoI - .25, t_.queI - .2]]], ['que', [[t_.queI - .2, t_.cifrasI - .2]]], ['cifras', [[t_.cifrasI - .2, t_.mareoI - .2]]], ['mareo', [[t_.mareoI - .2, t_.salI - .2]]],
        ['sal', [[t_.salI - .2, t_.hacerI - .2]]], ['hacer', [[t_.hacerI - .2, t_.alarmaI - .2]]], ['alarma', [[t_.alarmaI - .2, t_.silencioI - .2]]], ['silencio', [[t_.silencioI - .2, t_.medirI - .2]]],
        ['medir', [[t_.medirI - .2, t_.lupita2I - .3]]], ['medico', [[t_.medicoI - .2, t_.farmaciaI - .2]]], ['farmacia', [[t_.farmaciaI - .2, t_.cierreI - .15]]], ['cierre', [[t_.cierreI - .15, DUR + 5]]]
      ] : [
        ['sala', t_.salas], ['gancho', [[t_.ganchoI - .25, t_.mareoI - .2]]], ['mareo', [[t_.mareoI - .2, t_.salI - .2]]], ['sal', [[t_.salI - .2, t_.silencioI - .2]]], ['silencio', [[t_.silencioI - .2, t_.mideI - .2]]],
        ['mide', [[t_.mideI - .2, t_.lupita2I - .3]]], ['farmacia', [[t_.farmaciaI - .2, t_.cierreI - .15]]], ['cierre', [[t_.cierreI - .15, DUR + 5]]]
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
