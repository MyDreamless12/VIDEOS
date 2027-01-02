// Modelos 3D de la serie «creatina en 3D» de CM Nutrition: todo se construye aquí con código (sin archivos externos).
// const G = modelos(THREE, motor, recursos) → un juego de piezas con materiales propios; se llama una vez por escena.
// recursos = await cargarRecursos(THREE, motor, base): texturas de la etiqueta y piezas que se comparten.
import { armarFrasco3D } from '../../marca/frasco3d.js';
import { extras3D } from '../../presentacion-producto/animacion/extras3d.js';
import { S, ruido3, mallaSDF } from './sdf.js';

export const LIMA = 0xd4ff3f, ROJO = 0xff3b30, AZUL = 0x38a8ff, NARANJA = 0xff8a1f;
const suave = (u) => u * u * (3 - 2 * u), lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mz = (a, b, u) => a + (b - a) * u;
export const azar = (i, s = 1) => { let h = (i * 374761393 + s * 668265263) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };

export async function cargarRecursos(THREE, motor, base) {
  const F = await armarFrasco3D(THREE, motor.renderer, { base });
  // estudio del frasco: casi todo lo que tiene enfrente es luz pareja con cortes oscuros, así la etiqueta se lee plata espejo (BOPP metalizado)
  const envFrasco = motor.ambiente([
    [60, 40, 0xffffff, .95, [0, 10, 30]], [3.2, 40, 0x0c0d0f, 1, [-8.5, 9, 27]], [1.6, 40, 0x0c0d0f, 1, [10.5, 9, 27]], [4.5, 40, 0xffffff, 3.2, [-3.5, 9, 27.5]], [2.2, 40, 0xffffff, 2.4, [14, 9, 24]],
    [5, 34, 0xffffff, 6, [-26, 10, 8]], [5, 34, 0xffffff, 4.5, [27, 10, 2]], [4, 30, LIMA, 3.5, [18, 9, -22]], [5, 30, 0xffffff, 3, [-18, 9, -22]], [30, 20, 0xffffff, 1.6, [0, 32, 4]]], 0x5a6068, 0x1c1e21);
  return { F, envFrasco, geo: {} };
}

export function modelos(THREE, motor, rec) {
  const geo = (k, f) => rec.geo[k] ||= f();                                   // geometría compartida entre escenas
  const std = (color, roughness = .6, metalness = 0, o = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...o });
  const luz = (color, k = 1, o = {}) => new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k), ...o });
  const malla = (g, m, x = 0, y = 0, z = 0, padre = null, sombra = true) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = sombra; o.receiveShadow = sombra; if (padre) padre.add(o); return o; };
  const grupo = (padre, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); if (padre) padre.add(g); return g; };

  // caja con cantos redondos
  const caja = (w, h, d, r = .08, seg = 3) => geo(`caja${w},${h},${d},${r},${seg}`, () => {
    const n = seg * 2 + 1, g = new THREE.BoxGeometry(1, 1, 1, n, n, n).toNonIndexed(), P = g.attributes.position, N = g.attributes.normal, b = new THREE.Vector3(w, h, d).multiplyScalar(.5).subScalar(r), p = new THREE.Vector3(), q = new THREE.Vector3(), hs = .5 / n;
    for (let i = 0; i < P.count; i++) { p.fromBufferAttribute(P, i); q.set(p.x - Math.sign(p.x) * hs, p.y - Math.sign(p.y) * hs, p.z - Math.sign(p.z) * hs).normalize(); P.setXYZ(i, b.x * Math.sign(p.x) + q.x * r, b.y * Math.sign(p.y) + q.y * r, b.z * Math.sign(p.z) + q.z * r); N.setXYZ(i, q.x, q.y, q.z); }
    return g;
  });
  const cil = (r0, r1, h, n = 48, abierto = false) => geo(`cil${r0},${r1},${h},${n},${abierto}`, () => new THREE.CylinderGeometry(r0, r1, h, n, 1, abierto));
  const esf = (r, n = 32) => geo(`esf${r},${n}`, () => new THREE.SphereGeometry(r, n, Math.round(n * .7)));
  const toro = (r, t, n = 64) => geo(`toro${r},${t},${n}`, () => new THREE.TorusGeometry(r, t, 16, n));
  const torno = (pts, n = 96) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), n);

  // letrero pintado o encendido: textura de texto en un plano. txt puede traer varios renglones
  const FUENTE = "'Barlow Condensed', Impact, sans-serif";
  function pintar(c, lineas, { fondo = '#0b0b0b', color = '#fff', tam = .62, fuente = FUENTE, peso = 800, borde = null, redondo = 0 } = {}) {
    const g = c.getContext('2d'), W = c.width, H = c.height; g.clearRect(0, 0, W, H);
    if (fondo) { g.fillStyle = fondo; if (redondo) { g.beginPath(); g.roundRect(0, 0, W, H, redondo * H); g.fill(); } else g.fillRect(0, 0, W, H); }
    if (borde) { g.strokeStyle = borde; g.lineWidth = H * .045; g.beginPath(); g.roundRect(H * .05, H * .05, W - H * .1, H - H * .1, H * .08); g.stroke(); }
    lineas = [].concat(lineas); const alto = H / lineas.length * (lineas.length > 1 ? .9 : 1), y0 = (H - alto * lineas.length) / 2; g.textAlign = 'center'; g.textBaseline = 'middle';
    lineas.forEach((l, i) => { const [t, k, col] = Array.isArray(l) ? l : [l, 1, color]; let px = alto * tam * 1.25 * k; g.font = `${peso} ${px}px ${fuente}`; const an = g.measureText(t).width; if (an > W * .9) { px *= W * .9 / an; g.font = `${peso} ${px}px ${fuente}`; } g.fillStyle = col || color; g.fillText(t, W / 2, y0 + alto * (i + .5) + px * .05); });
  }
  function letrero(lineas, w, h, o = {}) {
    const c = document.createElement('canvas'), px = o.px || 200; c.width = Math.round(w * px); c.height = Math.round(h * px); pintar(c, lineas, o);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    const m = o.encendido ? new THREE.MeshBasicMaterial({ map: t, color: new THREE.Color(1, 1, 1).multiplyScalar(o.encendido), transparent: !!o.redondo || !o.fondo && o.fondo !== undefined }) : std(0xffffff, .55, 0, { map: t, transparent: !!o.redondo || o.fondo === null });
    const q = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); q.receiveShadow = !o.encendido; let ant = JSON.stringify([lineas, o]);
    q.userData.pon = (l, o2 = {}) => { const k = JSON.stringify([l, o2]); if (k === ant) return; ant = k; pintar(c, l, { ...o, ...o2 }); t.needsUpdate = true; };
    return q;
  }
  const textura = (w, h, f, rep = null) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); } return t; };

  // vidrio o plástico transparente: casi invisible de frente, blanco en la orilla
  const vidrio = (color = 0xffffff, a0 = .07, a1 = .75, o = {}) => { const m = new THREE.MeshStandardMaterial({ color, roughness: .08, metalness: 0, transparent: true, opacity: 1, depthWrite: false, ...o });
    m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `float canto = pow(1. - abs(dot(normalize(vViewPosition), normalize(normal))), 2.2); diffuseColor.a = clamp(mix(${a0.toFixed(3)}, ${a1.toFixed(3)}, canto) + dot(reflectedLight.directSpecular + reflectedLight.indirectSpecular, vec3(.5)), 0., 1.);\n#include <opaque_fragment>`); };
    m.customProgramCacheKey = () => 'vidrio' + a0 + a1; return m; };

  // ---------- frasco CM Nutrition (el real, con su etiqueta plata espejo): siempre gira ----------
  // alto 2.3 unidades (11.5 cm × 0.2). El ambiente de estudio propio hace que el plata se lea como espejo en cualquier escena.
  function frasco(padre, x = 0, y = 0, z = 0, esc = .2) {
    const g = rec.F.frasco.clone(true); const c = new Map();
    g.traverse((o) => { if (o.isMesh) { if (!c.has(o.material)) { const m = o.material.clone(); m.envMap = rec.envFrasco; c.set(o.material, m); } o.material = c.get(o.material); o.castShadow = o.receiveShadow = true; } });
    const h = grupo(padre, x, y, z); g.scale.setScalar(esc); h.add(g); h.userData.giro = (a) => { g.rotation.y = a; }; h.userData.malla = g; return h;
  }
  // frasco abierto con polvo y el medidor de 5 g (las mismas piezas aprobadas de la presentación)
  function frascoAbierto(padre, x, y, z, esc = .2) {
    const g = rec.F.frasco.clone(true); g.traverse((o) => { if (o.isMesh) { o.material = o.material.clone(); o.material.envMap = rec.envFrasco; o.castShadow = o.receiveShadow = true; } });
    const F = { renderer: motor.renderer, frasco: g, tapa: g.children[2], etiqueta: g.children[1], medidas: rec.F.medidas };
    const X = extras3D(THREE, F); const h = grupo(padre, x, y, z); g.scale.setScalar(esc); h.add(g); return { h, F, X, giro: (a) => { g.rotation.y = a; } };
  }

  // ---------- polvo de creatina ----------
  const matPolvo = () => std(0xf7f7f4, .95, 0, { bumpMap: rec.grano ||= textura(512, 512, (g, w, h) => { const d = g.createImageData(w, h); for (let i = 0; i < w * h; i++) { const v = 120 + 135 * azar(i, 5) ** 1.6; d.data[i * 4] = d.data[i * 4 + 1] = d.data[i * 4 + 2] = v; d.data[i * 4 + 3] = 255; } g.putImageData(d, 0, 0); }, [3, 3]), bumpScale: 1.6 });
  // montón: cúpula irregular de radio r y alto h
  const monton = (r, h, semilla = 1, n = 72) => { const g = new THREE.CircleGeometry(r, n, 0, Math.PI * 2), anillos = 26, P = [], I = [], U = [];
    for (let a = 0; a <= anillos; a++) for (let b = 0; b <= n; b++) { const rr = a / anillos, an = b / n * 2 * Math.PI, x = rr * Math.cos(an), z = rr * Math.sin(an); const q = Math.cos(rr * Math.PI / 2) ** 1.15; P.push(x * r, h * q + r * .05 * (ruido3(x * 3 + semilla, z * 3, 1) * (1 - rr ** 4) + .5 * ruido3(x * 8, z * 8 + semilla, 2) * (1 - rr ** 6) + .25 * ruido3(x * 19, z * 19, 3) * (1 - rr ** 8)), z * r); U.push(x, z); }
    for (let a = 0; a < anillos; a++) for (let b = 0; b < n; b++) { const p = a * (n + 1) + b, q = p + n + 1; I.push(p, p + 1, q, q, p + 1, q + 1); }
    const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); G.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); G.setIndex(I); G.computeVertexNormals(); return G; };
  // chorro de granos: n granos que caen de «desde» a «hasta»; pon(t, k) con k = intensidad. Siempre igual en el mismo t
  function chorro(padre, n = 260, tam = .05, o = {}) {
    n = Math.round(n * 3.6); tam *= .46;                                       // grano fino: muchos y chicos, para que se vea como polvo
    const m = new THREE.InstancedMesh(geo('grano', () => new THREE.IcosahedronGeometry(1, 0)), std(0xffffff, .9, 0, { flatShading: true, emissive: 0xffffff, emissiveIntensity: .12 }), n); m.castShadow = o.sombra ?? false; m.receiveShadow = false; m.frustumCulled = false; padre.add(m);
    const q = new THREE.Object3D();
    m.userData.pon = (t, desde, hasta, { t0 = 0, t1 = 99, dur = .45, ancho = .12, abre = .2, v = 0 } = {}) => {
      let vis = 0;
      for (let i = 0; i < n; i++) {
        const per = dur, f = azar(i, 3), c = Math.floor((t - t0) / per - f), nace = t0 + (c + f) * per, u = (t - nace) / per;
        let ok = c >= 0 && nace < t1 && u >= 0 && u < 1;
        if (ok) { const a = azar(i, 7) * 6.283 + c, r = Math.sqrt(azar(i, 11)); const cae = u * (.35 + .65 * u); q.position.set(mz(desde[0], hasta[0], u) + Math.cos(a) * r * mz(ancho, abre, u), mz(desde[1], hasta[1], cae) + v * u * (1 - u), mz(desde[2], hasta[2], u) + Math.sin(a) * r * mz(ancho, abre, u)); q.rotation.set(i + t * 9, i * 2 + t * 7, 0); q.scale.setScalar(tam * (.5 + azar(i, 13))); vis++; }
        else q.scale.setScalar(0);
        q.updateMatrix(); m.setMatrixAt(i, q.matrix);
      }
      m.visible = vis > 0; m.instanceMatrix.needsUpdate = true;
    };
    return m;
  }

  // ---------- elevador ----------
  // cabina de 5 × 5.4 × 4 con el frente abierto; el piso está en y = 0. Regresa { g, puertas(k), tablero }
  function cabina(padre, acento, { cuerpo = 0xe9edf2, oscuro = 0x15171b } = {}) {
    const g = grupo(padre), m = std(cuerpo, .32, .35), ng = std(oscuro, .5, .2), W = 5.2, D = 4.2, H = 5.3;
    malla(caja(W + .3, .34, D + .2, .1), ng, 0, -.17, 0, g); malla(caja(W - .1, .05, D - .2, .02), std(0xb9c0c8, .28, .7), 0, .02, 0, g);
    malla(caja(W + .3, .55, D + .2, .12), m, 0, H + .25, 0, g); malla(caja(W - 1.2, .06, D - 1.4, .03), luz(0xffffff, 2.2), 0, H - .03, 0, g, false);
    malla(caja(W + .34, .09, .09, .04), luz(acento, 3), 0, -.02, D / 2 + .1, g, false); malla(caja(W + .34, .09, .09, .04), luz(acento, 3), 0, H + .02, D / 2 + .1, g, false);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) malla(caja(.26, H, .26, .08), m, sx * W / 2, H / 2, sz * (D / 2 - .05), g);
    const vd = vidrio(0xffffff, .05, .5); for (const sx of [-1, 1]) malla(new THREE.BoxGeometry(.05, H - .3, D - .5), vd, sx * W / 2, H / 2, 0, g, false);
    for (const sx of [-1, 1]) malla(cil(.06, .06, D - .5, 16), std(0xd6dbe0, .2, 1), sx * (W / 2 - .18), 1.9, 0, g).rotation.x = Math.PI / 2;
    const marco = std(cuerpo, .35, .4); malla(caja(W, .5, .2, .06), marco, 0, H - .25, -D / 2, g);
    const pu = [-1, 1].map((s) => { const p = grupo(g, 0, 0, -D / 2 - .02); malla(caja(2.42, 4.75, .12, .05), std(0xcfd5dc, .24, .85), s * 1.22, 2.4, 0, p); malla(caja(.1, 4.2, .05, .02), std(0x7d858e, .3, .8), s * .22, 2.4, .07, p); return p; });
    const tablero = letrero('PB', 2.5, .62, { fondo: '#08090b', color: '#fff', encendido: 1.7, redondo: .18, tam: .6 }); tablero.position.set(0, H + .27, D / 2 + .14); g.add(tablero);
    for (const sx of [-.7, .7]) malla(cil(.05, .05, 30, 10), std(0x2b2e33, .4, .9), sx, H + 15.4, 0, g, false);
    return { g, H, D, W, tablero, puertas: (k) => pu.forEach((p, i) => { p.position.x = (i ? 1 : -1) * 2.3 * lim(k); p.scale.x = 1 - .55 * lim(k); }) };
  }

  // ---------- personajes de comida ----------
  const ojos = (padre, x, y, z, r = .17, sep = .24) => { const g = grupo(padre, x, y, z), b = std(0xffffff, .2), n = std(0x0a0a0a, .15); const p = [-1, 1].map((s) => { const o = malla(esf(r, 24), b, s * sep, 0, 0, g); o.scale.z = .6; const q = malla(esf(r * .5, 16), n, 0, 0, r * .78, o); return q; });
    g.userData.mira = (dx, dy) => p.forEach((q) => q.position.set(dx * r * .42, dy * r * .42, r * .82)); g.userData.parpadea = (k) => g.children.forEach((o) => { o.scale.y = 1 - .9 * k; }); return g; };
  const boca = (padre, x, y, z, r = .13, feliz = true) => { const b = malla(geo('boca' + r, () => new THREE.TorusGeometry(r, r * .2, 10, 24, Math.PI)), std(0x2a0d08, .5), x, y, z, padre, false); b.rotation.z = feliz ? Math.PI : 0; return b; };
  const piernas = (padre, y, sep = .28, color = 0x1a1a1a) => { const m = std(color, .6), t = std(0xffffff, .5), s = std(LIMA, .5); const l = [-1, 1].map((k) => { const g = grupo(padre, k * sep, y, 0); malla(geo('pierna', () => new THREE.CapsuleGeometry(.065, .5, 6, 12)), m, 0, -.3, 0, g); const z = malla(caja(.24, .17, .4, .08), t, 0, -.6, .07, g); malla(caja(.25, .05, .42, .02), s, 0, -.08, 0, z); return g; });
    return (t2) => l.forEach((g, i) => { g.rotation.x = Math.sin(t2 + i * Math.PI) * .7; }); };
  function pollo(padre) {
    const g = grupo(padre), c = grupo(g, 0, .68, 0);
    const f = (x, y, z) => S.une(S.elip(x, y, z, [0, .72, 0], [.74, .78, .66]), S.caps(x, y, z, [.02, 1.2, 0], [.1, 1.72, 0], .36, .17), .5) + .018 * ruido3(x * 5, y * 5, z * 5) + .01 * ruido3(x * 13, y * 13, z * 13);
    malla(geo('pollo', () => mallaSDF(THREE, f, [-1, -.25, -.95, 1, 2.1, .95], .045, (x, y, z) => { const k = lim(.5 + .5 * ruido3(x * 2.6, y * 2.6, z * 2.6 + 4)), b = lim((y - 1.2) * 1.3); return [mz(.62, .4, k) * (1 - .3 * b), mz(.25, .1, k) * (1 - .35 * b), mz(.045, .016, k)]; })), std(0xffffff, .34, 0, { vertexColors: true }), 0, 0, 0, c);
    const h = (x, y, z) => S.une(S.caps(x, y, z, [.09, 1.6, 0], [.17, 2.16, 0], .11, .1), S.une(S.esfera(x, y, z, [.07, 2.26, 0], .16), S.esfera(x, y, z, [.31, 2.22, 0], .16), .05), .1);
    malla(geo('hueso', () => mallaSDF(THREE, h, [-.25, 1.3, -.3, .6, 2.55, .3], .035)), std(0xf7efe0, .5), 0, 0, 0, c);
    const o = ojos(c, 0, .98, .6), b = boca(c, 0, .66, .68); return { g, cuerpo: c, ojos: o, boca: b, pasos: piernas(g, .78) };
  }
  function arroz(padre) {
    const g = grupo(padre), c = grupo(g, 0, .66, 0); const pts = [[.001, 0], [.42, 0], [.46, .08], [.72, .32], [.9, .68], [.95, .92], [.9, .92], [.84, .7], [.66, .38], [.001, .3]];
    malla(geo('tazon', () => torno(pts)), std(0x2f6fe0, .22), 0, 0, 0, c); malla(geo('filo', () => new THREE.TorusGeometry(.925, .035, 10, 72)), std(0xffffff, .3), 0, .92, 0, c).rotation.x = Math.PI / 2;
    malla(geo('cupula', () => new THREE.SphereGeometry(.86, 40, 16, 0, 6.2832, 0, 1.45)), std(0xf3efe6, .8), 0, .78, 0, c).scale.y = .62;
    const n = 620, im = new THREE.InstancedMesh(geo('granoArroz', () => new THREE.CapsuleGeometry(.028, .085, 3, 8)), std(0xfffdf6, .55), n), q = new THREE.Object3D(); im.castShadow = im.receiveShadow = true;
    for (let i = 0; i < n; i++) { const u = (i + .5) / n, th = Math.acos(1 - u * .84), ph = i * 2.39996, r = .865 + .02 * azar(i, 2); q.position.set(r * Math.sin(th) * Math.cos(ph), .78 + r * Math.cos(th) * .62, r * Math.sin(th) * Math.sin(ph)); q.rotation.set(azar(i, 3) * 6, azar(i, 4) * 6, 1.57 + azar(i, 5) * .7); q.updateMatrix(); im.setMatrixAt(i, q.matrix); } c.add(im);
    const o = ojos(c, 0, .58, .82), b = boca(c, 0, .3, .68, .1); o.rotation.x = -.1; return { g, cuerpo: c, ojos: o, boca: b, pasos: piernas(g, .74) };
  }
  function aguacate(padre) {
    const g = grupo(padre), c = grupo(g, 0, .68, 0);
    const pera = (x, y, z) => S.une(S.elip(x, y, z, [0, .68, 0], [.74, .7, .62]), S.elip(x, y, z, [0, 1.38, 0], [.42, .56, .4]), .55);
    const f = (x, y, z) => S.resta(S.resta(pera(x, y, z), .1 - z, -.04) < -9 ? 0 : Math.max(pera(x, y, z), z - .1), S.esfera(x, y, z, [0, .62, .16], .34), .03);
    malla(geo('aguacate', () => mallaSDF(THREE, f, [-.9, -.15, -.75, .9, 2.45, .3], .034, (x, y, z, nx, ny, nz) => { if (nz < .55 || z < .02) { const k = .5 + .5 * ruido3(x * 9, y * 9, z * 9); if (Math.hypot(x, y - .62) > .4 || z < -.3) return [mz(.02, .05, k), mz(.055, .12, k), mz(.012, .025, k)]; } const d = lim(-pera(x, y, .02) / .3); return [mz(.22, .86, suave(d)), mz(.5, .78, suave(d)), mz(.05, .22, suave(d))]; })), std(0xffffff, .42, 0, { vertexColors: true }), 0, 0, 0, c);
    malla(esf(.33, 40), std(0x6b3413, .28), 0, .62, .1, c); const o = ojos(c, 0, 1.36, .16, .15, .2), b = boca(c, 0, 1.1, .13, .1); return { g, cuerpo: c, ojos: o, boca: b, pasos: piernas(g, .76) };
  }

  // ---------- brazo flexionado (músculo rojo con fibras, guante negro) ----------
  function brazo(padre, lado = 1, { guante = 0x0e0f11 } = {}) {
    const g = grupo(padre); const f0 = (x, y, z) => { let d = S.esfera(x, y, z, [.02, .04, 0], .44); d = S.une(d, S.caps(x, y, z, [0, 0, 0], [1.5, -.12, 0], .34, .27), .2); d = S.une(d, S.elip(x, y, z, [.82, .26, .03], [.54, .4, .38]), .16); d = S.une(d, S.elip(x, y, z, [.74, -.26, -.02], [.56, .26, .34]), .2); d = S.une(d, S.esfera(x, y, z, [1.56, -.1, 0], .27), .14); d = S.une(d, S.caps(x, y, z, [1.56, 0, 0], [1.4, 1.18, .06], .33, .17), .16); return S.une(d, S.elip(x, y, z, [1.6, .42, .02], [.33, .44, .3]), .2); };
    const fib = (x, y, z) => { const k = lim((y - .22) / .4) * lim((x - 1) / .25), r = 1.4 * ruido3(x * 2.2, y * 2.2, z * 2.2); return mz(Math.sin(Math.atan2(y - .05, z) * 12 + x * 1.6 + r), Math.sin(Math.atan2(z - .03, x - 1.5) * 12 + y * 1.5 + r), k); };
    const mb = std(0xffffff, .3, .55, { vertexColors: true, emissive: LIMA, emissiveIntensity: 0 });                 // grafito con las ranuras encendidas en lima (brillo 0 a 1)
    mb.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance *= smoothstep(.095, .045, vColor.r);'); }; g.userData.brillo = (k) => { mb.emissiveIntensity = k; };
    malla(geo('brazo', () => mallaSDF(THREE, (x, y, z) => f0(x, y, z) + .014 * fib(x, y, z), [-.55, -.7, -.6, 2.1, 1.35, .6], .032, (x, y, z) => { const k = suave(.5 - .5 * fib(x, y, z)), t = Math.max(lim(1 - Math.hypot(x - 1.62, y + .16, z) / .34), lim((y - .78) * 2.6)), c = mz(mz(.035, .3, k), .55, t); return [c, c * 1.04, c * 1.1]; })), mb, 0, 0, 0, g);
    const p = (x, y, z) => { let d = S.caja(x, y, z, [1.36, 1.56, .07], [.25, .24, .22], .12); for (let i = 0; i < 4; i++) d = S.une(d, S.caps(x, y, z, [1.15 + i * .135, 1.64, .28], [1.15 + i * .135, 1.44, .31], .085), .05); d = S.une(d, S.caps(x, y, z, [1.1, 1.4, .28], [1.42, 1.34, .37], .088), .05); return S.une(d, S.caps(x, y, z, [1.4, 1.2, .06], [1.38, 1.36, .06], .2), .06); };
    malla(geo('puno', () => mallaSDF(THREE, p, [.85, .9, -.3, 1.85, 2, .6], .03)), std(guante, .45), 0, 0, 0, g); malla(toro(.2, .045, 40), std(LIMA, .4), 1.41, 1.14, .06, g).rotation.x = Math.PI / 2 - .05;
    g.scale.x = lado; return g;
  }

  // ---------- tinaco (transparente, con costillas, tapa negra) ----------
  function tinaco(padre) {
    const g = grupo(padre), R0 = 1.72, H = 4.1, p = [[.001, 0], [R0 - .2, 0], [R0, .16]];
    for (let i = 0; i < 5; i++) { const y = .36 + i * .7; p.push([R0, y], [R0 + .07, y + .08], [R0 + .07, y + .3], [R0, y + .38]); }
    p.push([R0, 3.72]); for (let i = 1; i <= 10; i++) { const a = i / 10 * Math.PI / 2; p.push([.82 + (R0 - .82) * Math.cos(a), 3.72 + .62 * Math.sin(a)]); } p.push([.82, 4.34], [.82, 4.62]);
    const v1 = vidrio(0xffffff, .05, .55, { side: THREE.BackSide }), v2 = vidrio(0xffffff, .08, .82);
    const gt = geo('tinaco', () => torno(p, 96)); const a = malla(gt, v1, 0, 0, 0, g, false), b = malla(gt, v2, 0, 0, 0, g, false); a.renderOrder = 2; b.renderOrder = 6;
    for (const y of [.02, 3.7]) malla(toro(R0 + .01, .07, 72), std(0x101113, .4), 0, y + .05, 0, g).rotation.x = Math.PI / 2;
    const tapa = grupo(g, 0, 4.62, 0); malla(cil(.95, .98, .26, 64), std(0x0c0d0f, .35), 0, .12, 0, tapa); for (let i = 0; i < 16; i++) { const q = i / 16 * 6.283; malla(caja(.1, .24, .08, .03), std(0x0c0d0f, .35), Math.cos(q) * .97, .12, Math.sin(q) * .97, tapa).rotation.y = -q; } malla(cil(.3, .34, .14, 32), std(LIMA, .4), 0, .3, 0, tapa);
    malla(toro(.86, .05, 64), std(0x101113, .4), 0, 4.6, 0, g).rotation.x = Math.PI / 2;
    // relleno: cilindro de polvo con superficie irregular. nivel(k) de 0 a 1
    const mp = matPolvo(), cuerpo = malla(geo('relleno', () => new THREE.CylinderGeometry(R0 - .09, R0 - .09, 1, 72, 1, false).translate(0, .5, 0)), mp, 0, .07, 0, g), cima = malla(geo('cima', () => monton(R0 - .09, .2, 4, 72)), mp, 0, 1, 0, g); cuerpo.renderOrder = cima.renderOrder = 3;
    const nivel = (k) => { const h = Math.max(.01, k * 3.62); cuerpo.scale.y = h; cima.position.y = .07 + h - .01; const e = k > .96 ? 1 - (k - .96) * 6 : 1; cima.scale.set(1, .6 + k * .7, 1); return .07 + h; };
    return { g, tapa, nivel, R: R0, H };
  }

  // ---------- balanza ----------
  function balanza(padre) {
    const g = grupo(padre), n = std(0x0d0e10, .28, .35), l = std(0xdfe4ea, .16, 1); malla(caja(4.2, .36, 2.2, .14), n, 0, .18, 0, g); malla(caja(2.6, .26, 1.5, .1), n, 0, .48, 0, g); malla(cil(.16, .26, 5.6, 32), l, 0, 3.4, 0, g); malla(esf(.3, 32), l, 0, 6.3, 0, g);
    const viga = grupo(g, 0, 6.0, .0); const vg = geo('viga', () => { const s = new THREE.Shape(); s.moveTo(-3.1, -.08); s.quadraticCurveTo(-1.4, .3, 0, .34); s.quadraticCurveTo(1.4, .3, 3.1, -.08); s.lineTo(3.1, -.24); s.quadraticCurveTo(1.4, .02, 0, 0); s.quadraticCurveTo(-1.4, .02, -3.1, -.24); s.closePath(); return new THREE.ExtrudeGeometry(s, { depth: .22, bevelEnabled: true, bevelSize: .05, bevelThickness: .05, bevelSegments: 3, curveSegments: 24 }).translate(0, 0, -.11); });
    malla(vg, n, 0, 0, 0, viga); malla(cil(.34, .34, .5, 40), std(LIMA, .35), 0, .12, 0, viga).rotation.x = Math.PI / 2;
    const platos = [-1, 1].map((s) => { const p = grupo(g); const pl = geo('plato', () => torno([[.001, -.34], [.8, -.3], [1.32, -.08], [1.5, .1], [1.52, .1], [1.34, -.15], [.8, -.38], [.001, -.42]])); const m = malla(pl, std(0x0d0e10, .25, .3, { side: THREE.DoubleSide }), 0, -3.1, 0, p); malla(toro(1.5, .04, 64), l, 0, -3, 0, p).rotation.x = Math.PI / 2;
      for (let i = 0; i < 3; i++) { const a = i / 3 * 6.283 + .5, x = Math.cos(a) * 1.48, z = Math.sin(a) * 1.48, L = Math.hypot(1.48, 3); const c = malla(cil(.022, .022, 1, 8), l, x / 2, -1.5, z / 2, p); c.scale.y = L; c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(-x, 3, -z).normalize()); } malla(toro(.1, .03, 24), l, 0, 0, 0, p); return p; });
    return { g, viga, platos, inclina: (a) => { viga.rotation.z = a; platos.forEach((p, i) => { const s = i ? 1 : -1; p.position.set(s * 3.0 * Math.cos(a), 6.0 + s * 3.0 * Math.sin(a) - .16, 0); }); } };
  }

  // ---------- rollo de papel, futbolito ----------
  function rollo(padre, x = 0, y = 0, z = 0) { const g = grupo(padre, x, y, z); const gr = geo('rollo', () => torno([[.17, 0], [.5, 0], [.53, .03], [.53, .67], [.5, .7], [.17, .7], [.17, 0]], 48)); malla(gr, std(0xfbfbf8, .9), 0, 0, 0, g); malla(cil(.168, .168, .69, 32, true), std(0xa97b4d, .8, 0, { side: THREE.BackSide }), 0, .35, 0, g, false); return g; }
  // futbolista de futbolito: de una pieza, con la varilla a la altura del pecho (origen = varilla)
  function futbolista(padre, color, num) {
    const g = grupo(padre); const c = std(color, .3), p = std(0x17191d, .35), k = std(0x0c0d0f, .3), piel = std(0xcdd3da, .3, .25), pelo = std(0x17191d, .4);
    malla(caja(.74, .8, .46, .16), c, 0, 0, 0, g); malla(caja(.66, .36, .44, .12), p, 0, -.5, 0, g); for (const s of [-1, 1]) { malla(geo('bra', () => new THREE.CapsuleGeometry(.11, .5, 6, 14)), c, s * .44, -.02, 0, g).rotation.z = s * .12; malla(esf(.1, 16), piel, s * .48, -.38, 0, g); }
    malla(caja(.52, .74, .34, .12), piel, 0, -.98, 0, g); malla(caja(.56, .34, .38, .12), p, 0, -1.2, 0, g); malla(caja(.58, .24, .62, .1), k, 0, -1.46, .1, g);
    malla(esf(.3, 32), piel, 0, .7, 0, g); const h = malla(geo('pelo', () => new THREE.SphereGeometry(.325, 32, 16, 0, 6.283, 0, 1.45)), pelo, 0, .73, -.03, g); h.rotation.x = -.25; const o = ojos(g, 0, .72, .26, .065, .1);
    const n = letrero(String(num), .44, .44, { fondo: null, color: '#0B0B0B', tam: .8, px: 128 }); n.position.set(0, .04, .236); g.add(n); g.userData.mat = c; g.userData.ojos = o; return g;
  }

  return { THREE, std, luz, malla, grupo, caja, cil, esf, toro, torno, letrero, textura, vidrio, frasco, frascoAbierto, matPolvo, monton, chorro, cabina, ojos, boca, piernas, pollo, arroz, aguacate, brazo, tinaco, balanza, rollo, futbolista, geo, mallaSDF, S, ruido3, suave, lim, mz, azar };
}
