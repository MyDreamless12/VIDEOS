// Motor común de animación de los anuncios con la Doctora Ania.
// Cada anuncio define window.CONFIG y una función escenas(M) que devuelve
// { build(), frame(t) } usando las utilidades de M. El render captura
// window.renderFrame(t) cuadro a cuadro (herramientas/render_video.js).
(() => {
  const $ = id => document.getElementById(id);
  const C = window.CONFIG || {};
  const Q = new URLSearchParams(location.search), FMT = Q.get('fmt') || '16x9', V = FMT !== '16x9';
  const W = V ? 1080 : 1920, H = V ? 1920 : 1080, F = (a, b) => V ? b : a;
  const D = window.TIEMPOS, SP = window.SPRITES, FPS = 30, NS = 'http://www.w3.org/2000/svg';
  const COL = { NAVY: '#245AA7', NAVY2: '#17295A', RED: '#FD4E57', BLUE: '#4680CF', MOCO: '#C9D64B', MOCO2: '#93A535' };
  $('stage').style.width = W + 'px'; $('stage').style.height = H + 'px';
  $('ui').style.width = W + 'px'; $('ui').style.height = H + 'px';
  if (Q.get('reloj')) $('reloj').style.display = 'block';

  const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, u) => a + (b - a) * u;
  const prog = (t, t0, d) => cl((t - t0) / d);
  const eOut = x => 1 - Math.pow(1 - cl(x), 3), eIn = x => Math.pow(cl(x), 3);
  const eIO = x => { x = cl(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  const eBack = (x, s = 1.7) => { x = cl(x); const c = s + 1; return 1 + c * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2); };
  const pop = (t, t0, d = .4, s = 1.7) => t < t0 ? 0 : eBack((t - t0) / d, s);
  const out = (t, t1, d = .25) => t < t1 ? 1 : 1 - eIn((t - t1) / d);
  const norm = w => w.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
  function T(esc, w, n = 1) { const k = norm(w); let c = 0; for (const p of D.palabras) if (p.escena === esc && norm(p.w).startsWith(k) && ++c === n) return p.t0; console.warn('sin palabra', esc, w); return 0; }
  function inicio(esc) { const p = D.palabras.find(p => p.escena === esc); return p ? p.t0 : 0; }
  function fin(esc) { const ps = D.palabras.filter(p => p.escena === esc); return ps.length ? ps[ps.length - 1].t1 : 0; }
  let seed = 7; const setSeed = s => { seed = s; }; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  function smooth(pts) { const n = pts.length; let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`; for (let i = 0; i < n; i++) { const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n]; d += ` C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)},${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)},${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`; } return d + 'Z'; }
  function blobPts(r, n, jit, sx = 1, sy = 1) { const p = []; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, k = r * (1 - jit + jit * 2 * rnd()); p.push([Math.cos(a) * k * sx, Math.sin(a) * k * sy]); } return p; }
  function svg(parent) { const s = document.createElementNS(NS, 'svg'); s.setAttribute('width', W); s.setAttribute('height', H); s.setAttribute('viewBox', `0 0 ${W} ${H}`); s.style.cssText = 'position:absolute;left:0;top:0;overflow:visible'; parent.appendChild(s); return s; }
  function G(parent, html = '', attrs = {}) { const e = document.createElementNS(NS, 'g'); for (const k in attrs) e.setAttribute(k, attrs[k]); e.innerHTML = html; parent.appendChild(e); return e; }
  function tr(e, x, y, s = 1, r = 0, sx = null, sy = null) { e.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(2)}) scale(${(sx ?? s).toFixed(4)} ${(sy ?? s).toFixed(4)})`); }
  function op(e, o) { o = cl(o); e.setAttribute('opacity', o.toFixed(3)); e.style.display = o <= .001 ? 'none' : ''; }
  const txt = (s, x, y, size, fill, weight = 800, anchor = 'middle', extra = '') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}" dominant-baseline="middle" ${extra}>${s}</text>`;
  const outl = (w = 12, c = COL.NAVY2) => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round" paint-order="stroke"`;
  function pill(parent, label, size, fg, bg, weight = 800, padX = 30, padY = 16) {
    const g = G(parent); const t = G(g, txt(label, 0, 0, size, fg, weight)).firstChild; const w = t.getComputedTextLength() + padX * 2, h = size + padY * 2;
    const r = document.createElementNS(NS, 'rect'); r.setAttribute('x', -w / 2); r.setAttribute('y', -h / 2); r.setAttribute('width', w); r.setAttribute('height', h); r.setAttribute('rx', h / 2); r.setAttribute('fill', bg); g.insertBefore(r, g.firstChild); g.w = w; return g;
  }
  const SCENES = [];
  function scene() { const b = document.createElement('div'), f = document.createElement('div'); b.className = f.className = 'layer'; $('scenes').appendChild(b); $('fx').appendChild(f); const s = { bd: b, fd: f, b: svg(b), f: svg(f) }; SCENES.push(s); return s; }
  function show(sc, o, extra = '') { for (const d of [sc.bd, sc.fd]) { d.style.display = o <= .001 ? 'none' : 'block'; d.style.opacity = cl(o); d.style.transform = extra; } }

  // ---------- Ania ----------
  const ACTORS = [];
  function actor(pose, parent) {
    const m = SP[pose], el = document.createElement('div'); el.className = 'actor'; el.style.width = m.w + 'px'; el.style.height = m.h + 'px';
    const imgs = {}; let head = null;
    const im = src => { const i = document.createElement('img'); i.src = C.sprites + src; return i; };
    if (m.head_box) {
      el.appendChild(im(pose + '-cuerpo.png'));
      head = document.createElement('div'); head.style.cssText = `position:absolute;left:0;top:0;width:${m.w}px;height:${m.head_box[3]}px;transform-origin:${m.pivot[0]}px ${m.pivot[1]}px`; el.appendChild(head);
      for (const k in m.states) { const i = im(m.states[k]); i.style.visibility = 'hidden'; head.appendChild(i); imgs[k] = i; }
    } else {
      el.appendChild(im(pose + '-base.png'));
      for (const k in m.states) { const i = im(m.states[k]); i.style.left = m.face_box[0] + 'px'; i.style.top = m.face_box[1] + 'px'; i.style.visibility = 'hidden'; el.appendChild(i); imgs[k] = i; }
    }
    (parent || $('actors')).appendChild(el); let cur = null;
    const a = {
      face(eyes, mouth, tilt = 0) { const k = eyes + '-' + mouth; if (cur !== k) { if (cur) imgs[cur].style.visibility = 'hidden'; imgs[k].style.visibility = 'visible'; cur = k; } if (head) head.style.transform = `rotate(${tilt.toFixed(2)}deg)`; },
      place(ax, ay, x, y, s, o = 1) { el.style.display = o > .001 ? 'block' : 'none'; el.style.opacity = cl(o); el.style.transform = `translate(${(x - ax * s).toFixed(1)}px,${(y - ay * s).toFixed(1)}px) scale(${s.toFixed(4)})`; },
      hide() { el.style.display = 'none'; }
    };
    ACTORS.push(a); return a;
  }
  const NOSE = { pose3: [780, 480], pose6: [319, 237], pose1: [638, 400] };
  const FOOT1 = [590, 1420], COUNTER1 = 749;   // pose 1: base del mostrador y su superficie (px del sprite)
  const BLINKS = []; { let b = 2.4, k = 0; while (b < 300) { BLINKS.push(b); b += 3.1 + (k++ * .7) % 1.3; } }
  function eyesAt(t) { for (const b of BLINKS) { const k = Math.round((t - b) * FPS); if (k === 0 || k === 3) return 'medio'; if (k === 1 || k === 2) return 'cerrados'; } return 'abiertos'; }
  // ---------- bocas con el ritmo de los videos originales de Ania ----------
  // Mientras habla, la boca cambia de forma cada 2–4 cuadros (≈10 veces por segundo), con las probabilidades de transición
  // medidas en los videos originales (marca/annia/sprites/bocas/movimiento-original.json), con preferencia por la forma
  // que corresponde a la letra que se dice (l/t/n/d/r → lengua, o/u → o, m/b/p → cerrada, e/i → dientes, s/f → dientes chica)
  // y por la energía de la voz. En las pausas, boca cerrada.
  const FORMAS = ['cerrada', 'dientes', 'dientes-chica', 'o', 'lengua', 'abierta', 'muy-abierta'];
  const TRANS = [[0, .18, .11, .11, .21, .18, .21], [.05, 0, 0, .12, .26, .35, .19], [.12, .12, 0, 0, .24, .29, .24], [.07, .07, 0, 0, .24, .49, .12],
    [.09, .16, .02, .05, 0, .52, .16], [.13, .19, .04, .09, .34, 0, .21], [.06, .27, .06, .14, .23, .23, 0]];
  const PISTA_LETRA = c => 'lntdr'.includes(c) ? { lengua: 3.5 } : c === 'o' ? { o: 2, 'muy-abierta': 1.8 } : c === 'u' ? { o: 3.5 } : 'mbp'.includes(c) ? { cerrada: 5 } :
    'eiy'.includes(c) ? { dientes: 2.2 } : 'szxfvc'.includes(c) ? { 'dientes-chica': 3, dientes: 1.5 } : c === 'a' || /[0-9]/.test(c) ? { abierta: 1.6, 'muy-abierta': 1.5 } : { abierta: 1.2 };
  let BOCAS_T = null;
  function construirBocas() {
    const N = Math.ceil((D.duracion || 0) * FPS) + 2, out = new Array(N).fill('cerrada');
    const letra = new Array(N).fill(null), habla = new Array(N).fill(false);
    const P = D.palabras || [];
    P.forEach((p, i) => {
      const L = norm(p.w) || 'a', pes = [...L].map(c => 'aeiou'.includes(c) || /[0-9]/.test(c) ? 2 : 1), tot = pes.reduce((a, b) => a + b, 0);
      let t = p.t0; [...L].forEach((c, k) => { const d = (p.t1 - p.t0) * pes[k] / tot; for (let f = Math.round(t * FPS); f < Math.round((t + d) * FPS) && f < N; f++) { letra[f] = c; habla[f] = true; } t += d; });
      const sig = P[i + 1]; if (sig && sig.t0 - p.t1 < .16) for (let f = Math.round(p.t1 * FPS); f < Math.round(sig.t0 * FPS) && f < N; f++) habla[f] = true;
    });
    let s = 9173; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
    let f = 0, cur = 0, lengua = 0;
    while (f < N) {
      if (!habla[f]) { out[f++] = 'cerrada'; cur = 0; continue; }
      const e = D.boca ? (D.boca[Math.min(D.boca.length - 1, f)] || 0) : .5, pista = PISTA_LETRA(letra[f] || 'a');
      const w = FORMAS.map((nom, j) => {
        let v = TRANS[cur][j] + .01; if (j === cur) v = 0;
        v *= pista[nom] || 1;
        if (e < .2) v *= { 'muy-abierta': .2, abierta: .6, lengua: 1.5, 'dientes-chica': 2, cerrada: 1.5 }[nom] || 1;
        if (e > .65) v *= { 'muy-abierta': 1.8, abierta: 1.3 }[nom] || 1;
        return v;
      });
      let r = rnd() * w.reduce((a, b) => a + b, 0), j = 0; while (j < w.length - 1 && (r -= w[j]) > 0) j++;
      let nom = FORMAS[j];
      if (nom === 'lengua') nom = 'lengua-' + (1 + (lengua = (lengua + 1 + (rnd() < .3 ? 1 : 0)) % 3));
      else if (nom === 'abierta' && e > .55) nom = 'abierta-2';
      else if (nom === 'dientes' && e > .6) nom = 'dientes-2';
      const hold = nom === 'cerrada' ? 2 : (r = rnd()) < .7 ? 2 : r < .92 ? 3 : 4;
      for (let k = 0; k < hold && f < N && habla[f]; k++) out[f++] = nom;
      cur = j;
    }
    return out;
  }
  // Boca de Ania en el instante t:
  //  - si la locución tiene «fonemas» (herramientas/visemas.py) y está la Ania articulada, la boca articulada sigue la voz
  //    sonido por sonido, mezclando cada sonido con sus vecinos (Ania.hablar): devuelve los valores de la boca;
  //  - si solo hay «visemas», el nombre de la boca original de cada cuadro; si no hay nada, el ritmo de arriba.
  function bocaAt(t) {
    if (D.fonemas && D.fonemas.length && window.Ania && window.Ania.hablar) return window.Ania.hablar(D, t);
    if (!BOCAS_T) BOCAS_T = D.visemas && D.visemas.length ? D.visemas : construirBocas(); return BOCAS_T[Math.min(BOCAS_T.length - 1, Math.max(0, Math.round(t * FPS)))];
  }
  function mouthAt(t) { const v = D.boca[Math.min(D.boca.length - 1, Math.max(0, Math.round(t * FPS)))] || 0; return v < .13 ? 0 : Math.min(4, 1 + Math.floor(v * 3.99)); }

  // ---------- subtítulos, fuente, leyenda y logo ----------
  const PH = []; { let cur = []; for (const p of D.palabras) { cur.push(p); if (/[.,:;!?…]$/.test(p.w) || cur.length >= (V ? 5 : 7)) { PH.push(cur); cur = []; } } if (cur.length) PH.push(cur); }
  const subsEl = $('subs');
  function subs(t) {
    let ph = null;
    for (let i = 0; i < PH.length; i++) { const s = PH[i][0].t0 - .05, last = PH[i][PH[i].length - 1], e = i + 1 < PH.length ? Math.min(PH[i + 1][0].t0 - .05, last.t1 + .7) : last.t1 + .9; if (t >= s && t < e) { ph = PH[i]; break; } }
    if (!ph) { subsEl.innerHTML = ''; return; }
    let h = '';
    ph.forEach((p, i) => { if (t >= p.t0 - .03) { const cur = t < (i + 1 < ph.length ? ph[i + 1].t0 - .03 : p.t1 + .25); const sc = 1.22 - .22 * eBack(prog(t, p.t0 - .03, .14)); h += `<span style="color:${cur ? '#FFD93D' : '#fff'};transform:scale(${sc.toFixed(3)})">${p.w}</span>`; } });
    subsEl.innerHTML = h;
  }
  Object.assign(subsEl.style, V ? { top: '1215px', width: '980px', left: '50px', fontSize: '64px' } : { top: '818px', width: '1500px', left: '210px', fontSize: '58px' });
  if (C.legal) $('legal').textContent = C.legal;
  Object.assign($('legal').style, V ? { left: '60px', width: '960px', top: '1458px', fontSize: '29px', padding: '12px 18px' } : { left: '150px', width: '1620px', bottom: '12px', fontSize: '26px', padding: '8px 18px' });
  Object.assign($('logo').style, V ? { left: '56px', top: '150px' } : { left: '44px', top: '34px' });
  $('logo').firstChild.style.width = F(210, 220) + 'px';
  const fuenteEl = $('fuente'); fuenteEl.style.fontSize = F(24, 26) + 'px';
  function fuente(text, x, y, o, anchor = 'left') { if (o <= .001) { fuenteEl.style.display = 'none'; return; } fuenteEl.style.display = 'block'; fuenteEl.textContent = text; fuenteEl.style.opacity = cl(o); fuenteEl.style.left = x + 'px'; fuenteEl.style.top = y + 'px'; fuenteEl.style.transform = anchor === 'right' ? 'translateX(-100%)' : anchor === 'center' ? 'translateX(-50%)' : ''; }

  const M = { $, C, FMT, V, W, H, F, D, SP, FPS, NS, COL, cl, lerp, prog, eOut, eIn, eIO, eBack, pop, out, norm, T, inicio, fin, setSeed, rnd, smooth, blobPts, svg, G, tr, op, txt, outl, pill, scene, show, actor, NOSE, FOOT1, COUNTER1, eyesAt, mouthAt, bocaAt, fuente };

  // ---------- arranque ----------
  window.arrancar = async escenas => {
    await document.fonts.ready;
    const E = escenas(M); E.build();
    const imgs = [...document.querySelectorAll('img')];
    await Promise.all(imgs.map(i => i.complete ? i.decode().catch(() => { }) : new Promise(r => { i.onload = () => i.decode().then(r, r); i.onerror = r; })));
    for (const src of C.precargar || []) { const i = new Image(); i.src = src; await i.decode().catch(() => { }); }
    window.renderFrame = t => {
      $('reloj').textContent = t.toFixed(2);
      for (const s of SCENES) show(s, 0); for (const a of ACTORS) a.hide(); fuente('', 0, 0, 0);
      const r = E.frame(t) || {};
      const lg = r.logo ?? 1; $('logo').style.opacity = cl(lg); $('logo').style.display = lg > .001 ? 'block' : 'none';
      if (r.subs === false) subs(-1); else subs(t);
      const lgl = r.legal ?? 0; $('legal').style.opacity = cl(lgl); $('legal').style.display = lgl > .001 ? 'block' : 'none';
      const sh = r.shake || 0; $('world').style.transform = sh ? `translate(${(sh * Math.sin(t * 95)).toFixed(1)}px,${(sh * Math.cos(t * 77)).toFixed(1)}px)` : '';
    };
    window.renderFrame(Number(Q.get('t') || 0));
    window.READY = true;
  };
})();
