// Video de lanzamiento de Creatina CM Nutrition para redes (9:16). Ver index.html.
// Todo se sincroniza con los tiempos por palabra de la locución (datos.js): si se graba otra toma,
// basta con volver a alinear y regenerar datos.js.
import * as THREE from 'three';
import { crearFrasco3D } from '../../marca/frasco3d.js';

const W = 1080, H = 1920, ACENTO = '#D4FF3F', ROJO = '#FF3B30';
const TI = window.TIEMPOS, PAL = TI.palabras;
const DUR = +(TI.duracion + 1.75).toFixed(2);          // cola de la tarjeta final
window.DURACION = DUR;
const ORDEN = ['gancho', 'porque', 'efectiva', 'segura', 'esteroide', 'entrenas', 'producto', 'uso', 'cierre'];

// ---------- tiempos ----------
const ESC = {};
for (const p of PAL) (ESC[p.escena] ||= { pal: [] }).pal.push(p);
for (const e of ORDEN) { const s = ESC[e]; s.t0 = s.pal[0].t0; s.t1 = s.pal.at(-1).t1; }
const INI = {}, FIN = {};
ORDEN.forEach((e, i) => { INI[e] = i ? ESC[e].t0 - 0.2 : 0; });
ORDEN.forEach((e, i) => { FIN[e] = i < ORDEN.length - 1 ? INI[ORDEN[i + 1]] : DUR; });
const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9%.]/g, '').replace(/\.$/, '');
function palabra(esc, w, n = 1) {
  let k = 0;
  for (const p of ESC[esc].pal) if (norm(p.w) === norm(w) && ++k === n) return p;
  console.error('no está la palabra', esc, w, n); return ESC[esc].pal[0];
}
const P = (esc, w, n) => palabra(esc, w, n).t0;      // cuándo empieza la palabra
const P1 = (esc, w, n) => palabra(esc, w, n).t1;     // cuándo termina

// Planos (lo que se ve). No coinciden siempre con las escenas de la voz: «¿Por qué este?» todavía se ve en la plaza,
// y el entrenamiento cambia de la kettlebell a la barra en «más fuerza».
const PLANOS = [
  ['plaza', 0, null],
  ['papeles', P('porque', 'porque') - 0.12, 'latigo'],
  ['documento', P('efectiva', 'y') - 0.1, 'empuje'],
  ['segura', INI.segura, 'destello'],
  ['esteroide', INI.esteroide, 'latigo'],
  ['kettlebell', INI.entrenas, 'destello'],
  ['cargada', P('entrenas', 'mas', 3) - 0.1, 'corte'],
  ['producto', INI.producto, 'destello'],
  ['uso', INI.uso, 'latigo'],
  ['cierre', INI.cierre, 'destello'],
];
const PL = Object.fromEntries(PLANOS.map(([n, t0], i) => [n, { t0, t1: PLANOS[i + 1] ? PLANOS[i + 1][1] : DUR, i }]));
const planoEn = (t) => { let k = 0; PLANOS.forEach(([, t0], i) => { if (t >= t0) k = i; }); return PLANOS[k][0]; };

// ---------- utilidades ----------
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const r = (t, a, b) => cl((t - a) / (b - a));
const lerp = (a, b, x) => a + (b - a) * x;
const eo = (x) => 1 - Math.pow(1 - x, 3);
const eio = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const back = (x) => { const c = 1.7; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
function azar(semilla) { let a = semilla >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function entra(t, t0, { d = 0.26, desde = 1.35, sale = Infinity, ds = 0.2 } = {}) {
  const x = r(t, t0, t0 + d), y = sale === Infinity ? 0 : r(t, sale, sale + ds);
  return { o: (x > 0 ? cl(x * 4) : 0) * (1 - y), s: lerp(desde, 1, back(x)) * lerp(1, 0.92, y), x };
}
function ver(el, o, tr = '') { el.style.opacity = o.toFixed(3); el.style.visibility = o > 0.001 ? 'visible' : 'hidden'; if (tr !== null) el.style.transform = tr; }
async function cargar(src) { const i = new Image(); i.src = src; await i.decode(); return i; }

// ---------- fotos y clips ----------
const FOTOS = { P: 'T-gimnasio-encuadre.jpg', O: 'O-fisicoculturista-peso-muerto.jpg', Q: 'Q-atleta-kettlebell.jpg', R: 'R-polvo-agua.jpg' };
const IMG = {};
// P y R vienen alargados e interpolados a 30 cuadros/s (preparar.sh); O y Q, a 24.
const CLIPS = { P: { n: 0, fps: 30 }, O: { n: 0, fps: 24 }, Q: { n: 0, fps: 24 }, R: { n: 0, fps: 30 } };
const cache = new Map();
function cuadro(c, lt) {
  if (!CLIPS[c].n) return Promise.resolve(IMG[c]);
  const k = cl(Math.floor(lt * CLIPS[c].fps + 1e-6), 0, CLIPS[c].n - 1);
  const src = `cuadros/${c}/${String(k + 1).padStart(4, '0')}.jpg`;
  if (!cache.has(src)) { cache.set(src, cargar(src)); if (cache.size > 30) cache.delete(cache.keys().next().value); }
  return cache.get(src);
}
function cubrir(c, img, { zoom = 1, fx = 0.5, fy = 0.5, filtro = 'none' } = {}) {
  const iw = img.naturalWidth, ih = img.naturalHeight, s = Math.max(W / iw, H / ih) * zoom, dw = iw * s, dh = ih * s;
  let ox = W / 2 - fx * dw, oy = H / 2 - fy * dh;
  ox = Math.min(0, Math.max(W - dw, ox)); oy = Math.min(0, Math.max(H - dh, oy));
  c.save(); c.filter = filtro; c.drawImage(img, ox, oy, dw, dh); c.restore();
}
const GRADO = 'contrast(1.06) saturate(1.06)';
function oscurecer(c, a, color = '0,0,0') { if (a <= 0) return; c.save(); c.fillStyle = `rgba(${color},${a})`; c.fillRect(0, 0, W, H); c.restore(); }
function resplandor(c, x, y, rad, a, color = '212,255,63') {
  c.save(); c.globalCompositeOperation = 'lighter';
  const g = c.createRadialGradient(x, y, 0, x, y, rad); g.addColorStop(0, `rgba(${color},${a})`); g.addColorStop(0.5, `rgba(${color},${a * 0.3})`); g.addColorStop(1, `rgba(${color},0)`);
  c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore();
}
// fondo de las escenas de datos: una foto del gimnasio muy desenfocada y oscura, con un brillo verde lima
function fondoDatos(c, img, lt, { brillo = 0.32, tinte = null, glow = 0.22 } = {}) {
  cubrir(c, img, { zoom: 1.25 + lt * 0.015, filtro: `blur(28px) brightness(${brillo}) saturate(.6)` });
  if (tinte) { c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = tinte; c.fillRect(0, 0, W, H); c.restore(); }
  resplandor(c, 540, 760, 900, glow, tinte ? '255,70,50' : '212,255,63');
}

// Cada plano pinta su fondo en el canvas 2D. lt = tiempo local del plano.
const PINTA = {
  async plaza(c, t, lt) { cubrir(c, await cuadro('P', lt), { filtro: GRADO }); },
  async papeles(c, t, lt) { fondoDatos(c, IMG.O, lt); },
  async documento(c, t, lt) { fondoDatos(c, IMG.O, lt + PL.documento.t0 - PL.papeles.t0, { brillo: 0.26 }); },
  async segura(c, t, lt) { fondoDatos(c, IMG.Q, lt, { brillo: 0.3, glow: 0.2 }); },
  async esteroide(c, t, lt) {
    const k = r(t, P('esteroide', 'tu') - 0.12, P('esteroide', 'tu') + 0.1);   // de rojo (el mito) a verde (la realidad)
    if (k < 1) fondoDatos(c, IMG.O, lt, { brillo: 0.3, tinte: 'rgb(255,90,80)', glow: 0.25 });
    if (k > 0) { c.save(); c.globalAlpha = k; fondoDatos(c, IMG.O, lt, { brillo: 0.24, glow: 0.24 }); c.restore(); }
  },
  async kettlebell(c, t, lt) {
    cubrir(c, await cuadro('Q', lt), { zoom: lerp(1.0, 1.05, lt / 5), fx: 0.5, fy: 0.45, filtro: GRADO });
    const g = c.createLinearGradient(0, 0, 0, 520); g.addColorStop(0, 'rgba(0,0,0,.6)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 520);
  },
  async cargada(c, t, lt) {
    cubrir(c, await cuadro('O', lt), { zoom: lerp(1.04, 1.1, lt / 4.6), fx: 0.5, fy: 0.5, filtro: GRADO });
    const g = c.createLinearGradient(0, 0, 0, 560); g.addColorStop(0, 'rgba(0,0,0,.65)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 560);
  },
  async producto(c) { c.fillStyle = '#020203'; c.fillRect(0, 0, W, H); },
  async uso(c, t, lt) {
    cubrir(c, await cuadro('R', lt), { zoom: lerp(1.0, 1.06, lt / 7), fx: 0.5, fy: 0.45, filtro: GRADO });
    const g = c.createLinearGradient(0, 0, 0, 520); g.addColorStop(0, 'rgba(0,0,0,.55)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 520);
    const k = r(t, P('uso', 'si') - 0.3, P('uso', 'si') + 0.1); oscurecer(c, 0.35 * k);
  },
  async cierre(c, t, lt) {
    cubrir(c, await cuadro('P', lt), { filtro: GRADO });
    const g = c.createLinearGradient(0, 0, 0, 640); g.addColorStop(0, 'rgba(0,0,0,.62)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 640);
  },
};
const PLAZA = (p) => p === 'plaza' || p === 'cierre';

async function pintarFoto(c, t) {
  const p = planoEn(t), { t0, i } = PL[p], tipo = PLANOS[i][2];
  c.setTransform(1, 0, 0, 1, 0, 0); c.filter = 'none'; c.fillStyle = '#050506'; c.fillRect(0, 0, W, H);
  // barrido horizontal con desenfoque: empieza 0.13 s antes del corte
  const sig = PLANOS[i + 1];
  if (sig && sig[2] === 'latigo' && t >= sig[1] - 0.13) return latigo(c, t, p, sig[0], sig[1]);
  if (tipo === 'latigo' && t < t0 + 0.13) return latigo(c, t, PLANOS[i - 1][0], p, t0);
  await PINTA[p](c, t, t - t0);
}
async function latigo(c, t, a, b, tc) {
  const x = r(t, tc - 0.13, tc + 0.13), bl = 22 * Math.sin(Math.PI * x);
  c.save(); c.translate(-W * eio(x), 0); c.filter = `blur(${bl}px)`; await PINTA[a](c, t, t - PL[a].t0); c.restore();
  c.save(); c.translate(W * (1 - eio(x)), 0); c.filter = `blur(${bl}px)`; await PINTA[b](c, t, Math.max(0, t - PL[b].t0)); c.restore();
}

// ---------- el frasco gigante en el gimnasio (3D sobre el clip; en el código el plano se sigue llamando «plaza») ----------
// La cámara 3D imita la del clip: horizonte en y ≈ 1028 (la foto se recortó para eso), campo vertical de 65°,
// cámara baja mirando un poco arriba. El frasco (11.5 de alto) queda a unos 27 de distancia, con la base en y ≈ 1240
// y la tapa en y ≈ 470. En la nave (techo a unas 4.6 alturas de la cámara) mediría unos 7 m y cabe bajo el techo.
const CAMP = { pos: [0, 3.12, 26.96], mira: [0, 4.33, 0], fov: 65 };
const GIRO = -0.75;                                    // rad/s: la tornamesa (una vuelta cada 8.4 s)
const T_CAE = 0.42, ALTURA = 13;                       // en el primer cuadro ya está en el aire; toca el piso a los 0.42 s
const T_FRENTE = P('gancho', 'este') + 0.4;            // la etiqueta del frente mira a la cámara entre «este» y «¿por qué este?»
const T_FRENTE2 = P('cierre', 'cm') + 0.2;             // y en el cierre, en «CM Nutrition»
function poseFrasco(t, plano) {
  if (plano === 'cierre') return { y: 0, ry: GIRO * (t - T_FRENTE2), rx: 0, rz: 0 };
  const u = t - T_CAE;
  const y = u < 0 ? ALTURA * (1 - (t / T_CAE) ** 2) : (u < 0.2 ? 0.32 * Math.sin(Math.PI * u / 0.2) : 0);   // un rebote chiquito
  const ry = GIRO * (t - T_FRENTE) + 9 * (1 - eo(r(t, 0, 1.6)));
  const rx = u < 0 ? -0.06 : 0.05 * Math.exp(-u * 4.5) * Math.sin(u * 17);
  const rz = u < 0 ? 0.05 : 0.035 * Math.exp(-u * 4.5) * Math.sin(u * 13 + 1.2);
  return { y, ry, rx, rz };
}
let F1 = null, F3 = null, sombraLarga = null;
const gl3 = document.createElement('canvas'); gl3.width = W; gl3.height = H;
const jarra = document.getElementById('jarra').getContext('2d');
function ponerFrasco(t, plano) {
  const f = F3, s = poseFrasco(t, plano);
  f.frasco.position.y = s.y; f.frasco.rotation.set(s.rx, s.ry, s.rz);
  const k = cl(1 - s.y / 20);
  f.sombra.material.opacity = 0.8 * k; f.sombra.scale.setScalar(1 + s.y / 10);
  sombraLarga.material.opacity = 0.3 * k;
}
function frascoPlaza(t, plano) {
  jarra.clearRect(0, 0, W, H);
  const cayendo = plano === 'plaza' && t < T_CAE + 0.04, N = cayendo ? 8 : 1, dt = 0.6 / 30 / N;
  jarra.save(); jarra.globalCompositeOperation = 'lighter'; jarra.globalAlpha = 1 / N;
  for (let k = 0; k < N; k++) { ponerFrasco(Math.max(0, t - k * dt), plano); F3.renderer.render(F3.escena, F3.camara); jarra.drawImage(gl3, 0, 0); }
  jarra.restore();
  reflejoPiso();
}
// reflejo del frasco en el concreto pulido: el frasco en espejo sobre la línea del piso, borroso y que se desvanece hacia abajo
const reflejo = document.getElementById('reflejo').getContext('2d'), refl = document.createElement('canvas'); refl.width = W; refl.height = H;
function reflejoPiso() {
  const y0 = aPantalla(0, 0, 0).y, c = refl.getContext('2d');
  c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, W, H);
  c.save(); c.filter = 'blur(7px)'; c.translate(0, 2 * y0); c.scale(1, -1); c.drawImage(jarra.canvas, 0, 0); c.restore();
  const g = c.createLinearGradient(0, y0, 0, y0 + 420); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  c.globalCompositeOperation = 'destination-in'; c.fillStyle = g; c.fillRect(0, 0, W, H);
  reflejo.clearRect(0, 0, W, H); reflejo.globalAlpha = 0.3; reflejo.drawImage(refl, 0, 0); reflejo.globalAlpha = 1;
}
// Luz del gimnasio: nave de concreto gris con techo oscuro de acero, ventanales a la izquierda, lámparas lineales en el techo
// y el mismo gimnasio detrás de la cámara (la etiqueta de plata, BOPP metalizado brillante, refleja todo eso).
function entornoPlaza(f, img) {
  const s = new THREE.Scene();
  s.add(new THREE.Mesh(new THREE.SphereGeometry(40, 64, 32), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false,
    vertexShader: 'varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
    fragmentShader: `varying vec3 vD; void main(){ float y = vD.y;
      vec3 muro = vec3(.62,.62,.61), techo = vec3(.09,.09,.10), piso = vec3(.55,.55,.54);
      vec3 c = y > 0. ? mix(muro, techo, smoothstep(.25, .6, y)) : mix(muro*.8, piso*.6, pow(clamp(-y,0.,1.), .35));
      gl_FragColor = vec4(c, 1.); }`,
  })));
  // ventanales (izquierda) y lámparas lineales (techo): paneles muy brillantes que dejan reflejos largos en el plata
  const brillo = (k, col = [1, 1, 1]) => new THREE.MeshBasicMaterial({ color: new THREE.Color(...col).multiplyScalar(k), side: THREE.DoubleSide });
  for (let i = 0; i < 6; i++) {
    const v = new THREE.Mesh(new THREE.PlaneGeometry(5, 11), brillo(4.5, [0.95, 0.97, 1]));
    v.position.set(-16, 8, -30 + i * 10); v.rotation.y = Math.PI / 2; s.add(v);
  }
  for (let i = 0; i < 5; i++) {
    const l = new THREE.Mesh(new THREE.PlaneGeometry(12, 0.35), brillo(9, [1, 0.97, 0.92]));
    l.position.set(0, 17, -24 + i * 12); l.rotation.x = Math.PI / 2; s.add(l);
  }
  const tex = new THREE.Texture(img); tex.colorSpace = THREE.SRGBColorSpace; tex.needsUpdate = true;
  const panel = new THREE.Mesh(new THREE.PlaneGeometry(36, 64), new THREE.MeshBasicMaterial({ map: tex }));
  panel.position.set(0, 64 * (0.5 - 0.535), 26); panel.rotation.y = Math.PI; s.add(panel);
  const pm = new THREE.PMREMGenerator(f.renderer); const env = pm.fromScene(s, 0.02, 0.1, 100).texture; pm.dispose();
  return env;
}
function montarPlaza(f) {
  f.escena.environment = entornoPlaza(f, IMG.P);
  const luz = new THREE.DirectionalLight(0xf4f6ff, 1.3); luz.position.set(-20, 12, 8);   // luz de los ventanales f.escena.add(luz);
  f.frasco.rotation.order = 'XZY';
  // sombra proyectada: la luz entra por los ventanales de la izquierda, así que una sombra suave se va a la derecha y un poco atrás
  const sc = document.createElement('canvas'); sc.width = 64; sc.height = 256;
  const g = sc.getContext('2d');
  for (let x = 0; x < 64; x++) { const bx = Math.sin(Math.PI * (x + 0.5) / 64) ** 0.7; const gr = g.createLinearGradient(0, 0, 0, 256);
    gr.addColorStop(0, `rgba(0,0,0,${0.75 * bx})`); gr.addColorStop(0.55, `rgba(0,0,0,${0.35 * bx})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x, 0, 1, 256); }
  const dir = new THREE.Vector3(20, 0, -8).normalize(), largo = 15;
  sombraLarga = new THREE.Mesh(new THREE.PlaneGeometry(9, largo), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false }));
  sombraLarga.rotation.order = 'YXZ'; sombraLarga.rotation.set(-Math.PI / 2, Math.atan2(dir.x, dir.z), 0);   // el extremo oscuro queda junto al frasco
  sombraLarga.position.set(dir.x * largo / 2, 0.015, dir.z * largo / 2); f.escena.add(sombraLarga);
  f.camara.fov = CAMP.fov; f.camara.updateProjectionMatrix();
  f.camara.position.set(...CAMP.pos); f.camara.lookAt(...CAMP.mira); f.camara.updateMatrixWorld();
}
// proyecta un punto 3D de la plaza a la pantalla (x, y) y da su distancia a la cámara
const _v = new THREE.Vector3();
function aPantalla(x, y, z) {
  _v.set(x, y, z).applyMatrix4(F3.camara.matrixWorldInverse); const d = -_v.z;
  _v.applyMatrix4(F3.camara.projectionMatrix);
  return { x: (_v.x + 1) / 2 * W, y: (1 - _v.y) / 2 * H, d };
}
const FOCAL = H / 2 / Math.tan(CAMP.fov / 2 * Math.PI / 180);

// polvo, piedritas y onda del aterrizaje (en el piso de la plaza, proyectados con la cámara 3D)
const rp = azar(31), R0 = 4.7;
const NUBES = Array.from({ length: 64 }, () => ({ a: rp() * 6.283, v: 7 + rp() * 16, sube: 0.6 + rp() * 2.6, s: 1.6 + rp() * 2.4, vida: 1.4 + rp() * 1.6, tono: rp() }));
const PIEDRAS = Array.from({ length: 26 }, () => ({ a: rp() * 6.283, v: 5 + rp() * 12, vy: 5 + rp() * 11, s: 0.04 + rp() * 0.08, tono: rp() }));
const polvoAtras = document.getElementById('polvoAtras').getContext('2d'), polvoFrente = document.getElementById('polvo').getContext('2d');
function polvoAterrizaje(t) {
  polvoAtras.clearRect(0, 0, W, H); polvoFrente.clearRect(0, 0, W, H);
  const u = t - T_CAE; if (u < 0 || u > 3.6) return;
  // onda en el piso
  if (u < 0.6) {
    const rad = R0 + 22 * eo(u / 0.6), a = 0.5 * (1 - u / 0.6);
    for (const ctx of [polvoAtras, polvoFrente]) {
      ctx.save(); ctx.strokeStyle = `rgba(240,236,228,${a})`; ctx.lineWidth = 10; ctx.filter = 'blur(6px)'; ctx.beginPath();
      for (let i = 0; i <= 64; i++) { const ang = Math.PI * (ctx === polvoAtras ? i / 64 : 1 + i / 64), q = aPantalla(rad * Math.cos(ang), 0, -rad * Math.sin(ang)); i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y); }
      ctx.stroke(); ctx.restore();
    }
  }
  // nubes de polvo: salen del borde de la base, frenan y suben despacio
  for (const n of NUBES) {
    if (u > n.vida) continue;
    const dist = R0 + n.v * (1 - Math.exp(-u * 2.2)) / 2.2, y = n.sube * u * 0.9 + 0.3, x = dist * Math.cos(n.a), z = dist * Math.sin(n.a);
    const q = aPantalla(x, y, z), rad = (n.s + u * 2.2) * FOCAL / q.d, a = 0.55 * Math.pow(1 - u / n.vida, 1.6) * cl(u / 0.06);
    const ctx = z < 0 ? polvoAtras : polvoFrente, c0 = Math.round(lerp(188, 232, n.tono)), c1 = Math.round(lerp(184, 228, n.tono)), c2 = Math.round(lerp(176, 220, n.tono));   // polvo de concreto claro
    const g = ctx.createRadialGradient(q.x, q.y, 0, q.x, q.y, rad); g.addColorStop(0, `rgba(${c0},${c1},${c2},${a})`); g.addColorStop(0.6, `rgba(${c0},${c1},${c2},${a * 0.45})`); g.addColorStop(1, `rgba(${c0},${c1},${c2},0)`);
    ctx.fillStyle = g; ctx.fillRect(q.x - rad, q.y - rad, rad * 2, rad * 2);
  }
  // piedritas que saltan
  for (const p of PIEDRAS) {
    const y = p.vy * u - 20 * u * u; if (y < 0 && u > 0.05) continue;
    const dist = R0 + p.v * u, x = dist * Math.cos(p.a), z = dist * Math.sin(p.a), q = aPantalla(x, Math.max(0, y), z), rad = Math.max(1.2, p.s * FOCAL / q.d);
    const ctx = z < 0 ? polvoAtras : polvoFrente, g = Math.round(lerp(112, 168, p.tono)); ctx.fillStyle = `rgba(${g},${Math.round(g * 0.97)},${Math.round(g * 0.92)},.9)`; ctx.beginPath(); ctx.arc(q.x, q.y, rad, 0, 6.283); ctx.fill();
  }
}

// ---------- estudio 3D (el producto) ----------
const glCanvas = document.getElementById('gl');
function camara(f, pos, mira) { f.camara.position.set(...pos); f.camara.lookAt(...mira); }
const mezcla = (a, b, x) => a.map((v, i) => lerp(v, b[i], x));
function estudio3D(t) {
  const lt = t - INI.producto, f = F1, a = eo(r(lt, 0, 2.0));
  f.frasco.rotation.y = GIRO * (t - P('producto', 'cm')) + 2.4 * (1 - eo(r(lt, 0, 1.8)));
  f.escena.environmentRotation.y = lerp(-1.5, 0.25, eio(r(lt, 0, 2.6))) + 0.12 * Math.sin(lt * 0.35);
  // frasco a la derecha y textos a la izquierda; el acercamiento es corto para que los textos no lo tapen
  const pA = mezcla([9, 7, 24], [0, 10, 74], a), mA = mezcla([0, 6.2, 0], [-4.3, 0.6, 0], a);
  pA[2] -= lerp(0, 2.5, r(lt, 2, 10));
  camara(f, pA, mA);
  f.render();
}

// ---------- textos (DOM) ----------
const ui = document.getElementById('ui');
function nodo(html, css = '') { const d = document.createElement('div'); d.innerHTML = html.trim(); const n = d.firstChild; if (css) n.style.cssText += css; ui.appendChild(n); ver(n, 0); return n; }
const svgCheck = (s = 40) => `<svg width="${s}" height="${s}" viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" fill="#D4FF3F"/><path d="M11 20.5l6 6 12-13" fill="none" stroke="#0B0B0B" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const ICONO = {
  cuchara: '<svg width="70" height="70" viewBox="0 0 64 64" fill="none" stroke="#D4FF3F" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 26h30c0 8-6.7 14-15 14S6 34 6 26z"/><path d="M36 30l22-6"/><path d="M12 22c3-3 15-3 18 0" stroke-dasharray="2 5"/></svg>',
  vaso: '<svg width="70" height="70" viewBox="0 0 64 64" fill="none" stroke="#D4FF3F" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M14 8h36l-4 48H18z"/><path d="M16.5 30c6 3 10-3 16 0s10 3 15 0"/></svg>',
  dia: '<svg width="70" height="70" viewBox="0 0 64 64" fill="none" stroke="#D4FF3F" stroke-width="4" stroke-linecap="round"><rect x="9" y="13" width="46" height="42" rx="6"/><path d="M9 25h46M21 7v12M43 7v12"/><text x="32" y="49" fill="#D4FF3F" stroke="none" font-family="Barlow Condensed" font-weight="800" font-size="22" text-anchor="middle">1×</text></svg>',
  pesa: '<svg width="70" height="70" viewBox="0 0 64 64" fill="none" stroke="#D4FF3F" stroke-width="4" stroke-linecap="round"><path d="M20 32h24"/><rect x="10" y="20" width="9" height="24" rx="2"/><rect x="45" y="20" width="9" height="24" rx="2"/><path d="M5 26v12M59 26v12"/></svg>',
  alerta: '<svg width="84" height="76" viewBox="0 0 84 76"><path d="M42 4l38 68H4z" fill="#D4FF3F" stroke="#D4FF3F" stroke-width="6" stroke-linejoin="round"/><path d="M42 26v22" stroke="#0B0B0B" stroke-width="7" stroke-linecap="round"/><circle cx="42" cy="59" r="4.5" fill="#0B0B0B"/></svg>',
  doc: '<svg width="76" height="86" viewBox="0 0 76 86" fill="none" stroke="#D4FF3F" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"><path d="M8 4h40l20 20v58H8z"/><path d="M48 4v20h20"/><path d="M20 44h36M20 56h36M20 68h20"/></svg>',
  escudo: '<svg width="70" height="78" viewBox="0 0 70 78"><path d="M35 3L64 14v22c0 19-12.5 32-29 39C18.5 68 6 55 6 36V14z" fill="#D4FF3F"/><path d="M21 39l10 10 18-20" fill="none" stroke="#0B0B0B" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  arroba: '<svg width="78" height="78" viewBox="0 0 64 64" fill="none" stroke="#0B0B0B" stroke-width="6" stroke-linecap="round"><circle cx="32" cy="32" r="10"/><path d="M42 22v14c0 5 3 8 7 8s8-4 8-12C57 18 46 7 32 7S7 18 7 32s11 25 25 25c6 0 11-2 15-5"/></svg>',
};

// gancho (plaza)
const FLECHA = '<svg width="124" height="194" viewBox="0 0 96 150" style="vertical-align:middle;margin:0 14px"><path d="M48 8L88 60H62v82H34V60H8z" fill="#D4FF3F" stroke="#0B0B0B" stroke-width="9" stroke-linejoin="round" paint-order="stroke"/></svg>';
const G = {
  de: nodo(`<div class="placa" style="top:1330px;font-size:84px;line-height:1">
    <div class="l1">SI VAS A TOMAR</div><div class="l2 ac" style="font-size:136px;line-height:.92">UN SUPLEMENTO</div><div class="l3" style="font-size:72px">PARA ENTRENAR…</div></div>`),
  solo: nodo('<div class="placa" style="top:1300px;font-size:112px">EMPIEZA POR</div>'),
  uno: nodo(`<div class="bc grande" style="top:1440px;font-size:300px;line-height:.86;color:${ACENTO};-webkit-text-stroke:18px #0B0B0B;
    text-shadow:0 0 70px rgba(212,255,63,.55),0 24px 60px rgba(0,0,0,.6);transform-origin:50% 50%">${FLECHA}ESTE${FLECHA}</div>`),
  porque: nodo('<div class="placa" style="top:150px;font-size:118px">¿POR QUÉ <span class="ac">ESTE?</span></div>'),
};
const G_L = ['.l1', '.l2', '.l3'].map((s) => G.de.querySelector(s));
// papeles: más de 500 publicaciones (la pila va antes que los textos, para que los textos queden encima)
const pila = nodo('<div id="pila"></div>');
const PA = {
  mas: nodo('<div class="bc grande" style="top:150px;font-size:86px;letter-spacing:.06em;-webkit-text-stroke:0">MÁS DE</div>'),
  num: nodo(`<div class="bc grande" style="top:222px;font-size:340px;line-height:.86;color:${ACENTO};-webkit-text-stroke:0;text-shadow:0 0 70px rgba(212,255,63,.4)">500</div>`),
  pub: nodo('<div class="bc grande" style="top:520px;font-size:78px;-webkit-text-stroke:0;text-shadow:0 6px 24px rgba(0,0,0,.7)">PUBLICACIONES CIENTÍFICAS</div>'),
  fuente: nodo('<div class="fuente" style="top:1452px">Fuente: Antonio et al., 2021, J Int Soc Sports Nutr 18:13 («más de 500 publicaciones revisadas por pares»).</div>'),
};
const HOJAS = [];
{
  const rh = azar(11), N = 44;
  for (let i = 0; i < N; i++) {
    const d = document.createElement('div'); d.className = 'hoja';
    const a = 2 + Math.floor(rh() * 9);
    d.innerHTML = `<i class="t" style="width:${62 + rh() * 30}%"></i>` + Array.from({ length: 12 }, (_, k) => `<i class="${k === a ? 'a' : ''}" style="width:${58 + rh() * 42}%"></i>`).join('');
    pila.appendChild(d);
    HOJAS.push({ el: d, x: (rh() - 0.5) * 170, y: -i * 4.2, rz: (rh() - 0.5) * 40, dx: (rh() - 0.5) * 2600, dy: -700 - rh() * 1100, drz: (rh() - 0.5) * 540, f: i / (N - 1) });
  }
}
// documento de la ISSN
const DOC = nodo(`<div id="doc">
  <div class="cab">Postura oficial · 2017</div>
  <div class="org">Sociedad Internacional de<br>Nutrición Deportiva <span style="color:#6E7D0E">(ISSN)</span></div>
  <div class="lin" style="width:94%"></div><div class="lin" style="width:82%"></div>
  <div class="cita">«La creatina monohidratada es <mark class="m1">el suplemento nutricional ergogénico más efectivo</mark> disponible actualmente para los atletas para aumentar la <mark class="m2">capacidad de ejercicio de alta intensidad</mark> y la masa magra durante el entrenamiento.»</div>
  <div class="lin" style="width:90%"></div><div class="lin" style="width:56%"></div>
  <div class="ref">Kreider et al., 2017, J Int Soc Sports Nutr 14:18 (traducción).</div></div>`);
const MARCAS = [DOC.querySelector('.m1'), DOC.querySelector('.m2')];
// segura
const SE = {
  titulo: nodo('<div class="placa" style="top:180px;font-size:124px">¿Y ES <span class="ac">SEGURA?</span></div>'),
  sanas: nodo('<div class="etq" style="left:50%;top:362px;font-size:54px">EN PERSONAS SANAS</div>'),
  hasta: nodo('<div class="bc grande" style="top:452px;font-size:70px;letter-spacing:.05em;-webkit-text-stroke:0">ESTUDIOS DE HASTA</div>'),
  anios: nodo(`<div class="bc grande" style="top:548px;font-size:230px;line-height:.86;color:${ACENTO};-webkit-text-stroke:0;text-shadow:0 0 60px rgba(212,255,63,.35)">5 AÑOS</div>`),
  linea: nodo(`<div style="position:absolute;left:80px;right:80px;top:770px;display:flex;gap:14px">${[1, 2, 3, 4, 5].map((n) => `
    <div class="anio bc" style="flex:1;padding:12px 0 8px;text-align:center;font-size:44px;border-radius:12px;border:3px solid rgba(255,255,255,.3);color:rgba(255,255,255,.5);background:rgba(0,0,0,.5)">AÑO ${n}</div>`).join('')}</div>`),
  ok1: nodo(`<div class="chip" style="left:60px;top:900px;width:440px;padding:22px 26px">${ICONO.escudo}<div class="t bc" style="font-size:64px;line-height:1;font-family:'Barlow Condensed'">SEGURA</div></div>`),
  ok2: nodo(`<div class="chip" style="left:526px;top:900px;width:494px;padding:22px 26px">${svgCheck(70)}<div class="t bc" style="font-size:64px;line-height:1;font-family:'Barlow Condensed'">BIEN TOLERADA</div></div>`),
  fuente: nodo('<div class="fuente" style="top:1452px">Fuentes: Kreider et al., 2017, J Int Soc Sports Nutr 14:18 (hasta 30 g/día por 5 años en personas sanas); Antonio et al., 2021.</div>'),
};
const ANIOS = [...SE.linea.querySelectorAll('.anio')];
// esteroide
const ES = {
  pregunta: nodo('<div class="bc grande" style="top:380px;font-size:150px;line-height:.92">¿ES UN<br>ESTEROIDE?</div>'),
  no: nodo(`<div style="position:absolute;left:50%;top:700px;width:520px;margin-left:-260px;padding:6px 0 0;text-align:center;border:16px solid ${ROJO};border-radius:22px;
    color:${ROJO};font-family:'Barlow Condensed';font-weight:800;font-size:250px;line-height:.9;background:rgba(255,255,255,.94);box-shadow:0 24px 60px rgba(0,0,0,.55)">NO</div>`),
  cuerpo: nodo(`<svg style="position:absolute;left:50%;top:250px;margin-left:-190px" width="380" height="760" viewBox="0 0 400 800">
    <defs><filter id="brilla" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
    <g fill="rgba(255,255,255,.07)" stroke="#D4FF3F" stroke-width="4" filter="url(#brilla)">
      <circle cx="200" cy="78" r="52"/>
      <path d="M178 128h44v22c42 6 70 20 78 52l26 160c4 22-26 28-31 6l-27-128-4 118 10 368c1 26-38 30-41 4L218 470h-36l-15 260c-3 26-42 22-41-4l10-368-4-118-27 128c-5 22-35 16-31-6l26-160c8-32 36-46 78-52z"/>
    </g>
    <g class="org" filter="url(#brilla)" fill="#D4FF3F">
      <path d="M150 262c30-14 82-12 96 6 8 12-6 26-30 28-30 2-62 0-72-12-6-8-1-17 6-22z"/>
      <path d="M160 318c14-4 22 8 20 26s-12 30-24 26-14-20-10-32c2-10 6-18 14-20z"/>
      <path d="M240 318c-14-4-22 8-20 26s12 30 24 26 14-20 10-32c-2-10-6-18-14-20z"/>
    </g></svg>`),
  higado: nodo('<div class="etq" style="left:90px;top:470px;font-size:42px">HÍGADO</div>'),
  rinones: nodo('<div class="etq" style="right:90px;top:560px;font-size:42px">RIÑONES</div>'),
  produce: nodo('<div class="placa" style="top:1030px;font-size:96px">TU CUERPO <span class="ac">YA LA PRODUCE</span></div>'),
  fuente: nodo('<div class="fuente" style="top:1452px">Fuente: Antonio et al., 2021, J Int Soc Sports Nutr 18:13. El cuerpo la produce en el hígado y los riñones; también está en la carne.</div>'),
};
const ORGANOS = ES.cuerpo.querySelector('.org');
// entrenas
const EN = {
  si: nodo('<div class="placa" style="top:150px;font-size:118px">SI <span class="ac">ENTRENAS</span></div>'),
  series: nodo('<div class="etq" style="left:50%;top:330px;font-size:62px">SERIES CORTAS E INTENSAS</div>'),
  rep: nodo(`<div class="bc" style="position:absolute;right:60px;top:560px;text-align:right;color:#fff;font-size:60px;line-height:.9;text-shadow:0 6px 20px rgba(0,0,0,.8)">
    REP<br><span class="n" style="font-size:190px;color:${ACENTO}">1</span></div>`),
  mas: ['REPETICIONES', 'FUERZA', 'POTENCIA', 'MÚSCULO*'].map((w, n) => nodo(`<div class="chip" style="left:${n % 2 ? 556 : 50}px;top:${n < 2 ? 150 : 290}px;width:474px;padding:16px 24px;gap:14px">
    <span class="n" style="font-size:96px">+</span><div class="t bc" style="font-size:66px;line-height:1;font-family:'Barlow Condensed'">${w}</div></div>`)),
  fuente: nodo('<div class="fuente" style="top:1452px">*Junto con tu entrenamiento. Fuentes: Kreider et al., 2017, J Int Soc Sports Nutr 14:18 (tabla 1); Reglamento (UE) 432/2012.</div>'),
};
const REPN = EN.rep.querySelector('.n');
// Las subidas de la kettlebell en el clip Q (segundos del clip): ahí cambia el contador de repeticiones.
const SUBIDAS = [0.0, 2.0, 4.0];
// producto
const PR = {
  nuevo: nodo('<div class="etq" style="left:50px;top:150px;font-size:44px">NUEVO</div>'),
  nombre: nodo(`<div class="bc" style="position:absolute;left:50px;top:220px;font-size:84px;line-height:.92;color:#fff">CREATINA<br><span style="color:${ACENTO}">MONOHIDRATADA</span></div>`),
  c1: nodo('<div class="chip" style="left:44px;top:440px"><span class="n">1</span><div class="t">solo<br>ingrediente</div></div>'),
  c2: nodo('<div class="chip" style="left:44px;top:620px"><span class="n">99.5 %</span><div class="t">de pureza*</div></div>'),
  c3: nodo(`<div class="chip" style="left:44px;top:800px">${ICONO.doc}<div class="t">certificado de<br>análisis en cada lote</div></div>`),
  fuente: nodo('<div class="fuente" style="top:1452px">*Pureza por HPLC, según el certificado de análisis de cada lote.</div>'),
};
// uso
const US = {
  i: ['cuchara', 'vaso', 'dia', 'pesa'].map((k, n) => nodo(`<div class="chip" style="left:${n % 2 ? 556 : 50}px;top:${n < 2 ? 150 : 290}px;width:474px;padding:18px 24px">${ICONO[k]}
    <div class="t" style="font-size:46px;font-weight:700">${['5 gramos', 'En agua', 'Al día', 'A entrenar'][n]}</div></div>`)),
  alerta: nodo(`<div class="chip" style="left:50px;right:50px;top:640px;white-space:normal;padding:30px 34px;gap:28px;align-items:center">${ICONO.alerta}
    <div class="t" style="font-size:46px;line-height:1.22">Si tienes alguna enfermedad o tomas medicamentos, <b style="color:${ACENTO}">consulta a tu médico.</b></div></div>`),
};
// cierre
const CI = {
  logo: nodo('<img src="../../marca/logo-cm-nutrition.svg" style="position:absolute;left:50%;top:120px;width:660px;margin-left:-330px;filter:drop-shadow(0 10px 30px rgba(0,0,0,.6))">'),
  lema: nodo('<div class="bc grande" style="top:330px;font-size:76px;letter-spacing:.04em;-webkit-text-stroke:0;text-shadow:0 6px 24px rgba(0,0,0,.8)">PARA QUIENES <span style="color:#D4FF3F">ENTRENAN</span></div>'),
  nuevo: nodo(`<div class="bc" style="position:absolute;left:780px;top:450px;width:200px;height:200px;border-radius:50%;background:${ACENTO};color:#0B0B0B;
    font-size:58px;line-height:.92;display:flex;align-items:center;justify-content:center;text-align:center;box-shadow:0 16px 40px rgba(0,0,0,.5)">¡NUEVO!</div>`),
  cta: nodo(`<div style="position:absolute;left:50%;top:1290px;display:flex;align-items:center;gap:22px;padding:20px 36px 18px 26px;border-radius:24px;background:${ACENTO};
    color:#0B0B0B;white-space:nowrap;box-shadow:0 20px 50px rgba(0,0,0,.5)">${ICONO.arroba}<div class="bc" style="font-size:70px;line-height:.95">ETIQUETA A QUIEN<br>ENTRENA CONTIGO</div></div>`),
};
// subtítulos y leyenda
const SUBS = nodo('<div id="subs"></div>');
const LEY = nodo(`<div id="leyenda"><b>SUPLEMENTO ALIMENTICIO.</b> Este producto no es un medicamento. El consumo de este producto es responsabilidad de quien lo recomienda y de quien lo usa.</div>`);

// Bloques de subtítulos: hasta 3 palabras, cortando en pausas y signos. «CM Nutrition» y «99.5 %» van juntos.
const BLOQUES = [];
{
  let b = null;
  const LISTA = [];
  PAL.forEach((p) => { const q = LISTA.at(-1);
    if (q && (q.w === 'CM' || p.w === '%')) { LISTA[LISTA.length - 1] = { ...q, w: q.w + ' ' + p.w, t1: p.t1 }; return; }
    LISTA.push({ ...p }); });
  LISTA.forEach((p, i) => {
    const prev = LISTA[i - 1];
    const corta = !b || p.escena !== b.esc || b.pal.length >= 3 || /[.,:;?!…]$/.test(prev.w) || p.t0 - prev.t1 > 0.3;
    if (corta) { b = { esc: p.escena, pal: [] }; BLOQUES.push(b); }
    b.pal.push(p);
  });
  // un bloque no pasa al plano siguiente: se quita en el primer corte después de su última palabra
  const corte = (t) => (PLANOS.find(([, t0]) => t0 > t) || [0, 1e9])[1];
  BLOQUES.forEach((b, i) => { b.t0 = b.pal[0].t0 - 0.04; b.t1 = Math.min(BLOQUES[i + 1] ? BLOQUES[i + 1].pal[0].t0 - 0.04 : 1e9, b.pal.at(-1).t1 + 0.45, corte(b.pal.at(-1).t1)); });
}
let bloqueActual = -1;
function subtitulos(t) {
  const p = planoEn(t);
  let k = (p === 'plaza' || p === 'cierre') ? -1 : BLOQUES.findIndex((b) => t >= b.t0 && t < b.t1);
  if (k >= 0 && BLOQUES[k].pal[0].t0 < PL.papeles.t0) k = -1;    // «¿Por qué este?» se queda en la plaza, sin subtítulo
  if (k !== bloqueActual) {
    bloqueActual = k;
    SUBS.innerHTML = k < 0 ? '' : `<div class="linea">${BLOQUES[k].pal.map((q, j) => `<span data-j="${j}">${q.w.replace(/^[¿¡]+/, '').replace(/[?!,.:;…]+$/, '')}</span>`).join(' ')}</div>`;
  }
  ver(SUBS, k < 0 ? 0 : 1, null);
  if (k < 0) return;
  const b = BLOQUES[k], linea = SUBS.firstChild, x = r(t, b.t0, b.t0 + 0.12);
  linea.style.transform = `scale(${lerp(0.82, 1, back(x)).toFixed(3)})`;
  linea.querySelectorAll('span').forEach((s, j) => s.classList.toggle('on', t >= b.pal[j].t0 && (j === b.pal.length - 1 || t < b.pal[j + 1].t0)));
}

// ---------- partículas y grano ----------
const fx = document.getElementById('fx').getContext('2d');
const rnd = azar(7), CHISPAS = Array.from({ length: 140 }, () => ({ x: rnd() * W, y: rnd() * H, v: 60 + rnd() * 160, s: 2 + rnd() * 5, f: rnd() * 6.28 }));
const MOTAS = Array.from({ length: 110 }, () => ({ x: rnd() * W, y: rnd() * H, vx: -8 + rnd() * 16, vy: -14 - rnd() * 20, s: 0.8 + rnd() * 2.6, a: 0.25 + rnd() * 0.6, f: rnd() * 6.28 }));
function chispas(lt, k) {
  for (const p of CHISPAS) {
    const y = ((p.y - p.v * lt) % H + H) % H, x = (p.x + 0.35 * p.v * lt) % W, a = (0.5 + 0.5 * Math.sin(p.f + lt * 3)) * k;
    const g = fx.createRadialGradient(x, y, 0, x, y, p.s * 3); g.addColorStop(0, `rgba(230,255,140,${0.9 * a})`); g.addColorStop(1, 'rgba(212,255,63,0)');
    fx.fillStyle = g; fx.fillRect(x - p.s * 3, y - p.s * 3, p.s * 6, p.s * 6);
  }
}
function particulas(t, p) {
  fx.clearRect(0, 0, W, H);
  fx.save(); fx.globalCompositeOperation = 'lighter';
  if (p === 'papeles' || p === 'documento') chispas(t - PL.papeles.t0, 0.35);
  if (p === 'segura' && t > P('segura', 'segura', 2) - 0.1) chispas(t - P('segura', 'segura', 2), 0.6 * r(t, P('segura', 'segura', 2) - 0.1, P('segura', 'segura', 2) + 0.3));
  if (p === 'esteroide' && t > P('esteroide', 'tu') - 0.1) chispas(t - P('esteroide', 'tu'), 0.5);
  if (p === 'producto') {
    const lt = t - INI.producto;
    for (const m of MOTAS) {
      const x = ((m.x + m.vx * lt + 18 * Math.sin(m.f + lt * 0.6)) % W + W) % W, y = ((m.y + m.vy * lt) % H + H) % H;
      fx.fillStyle = `rgba(255,255,255,${m.a * 0.55})`; fx.beginPath(); fx.arc(x, y, m.s, 0, 6.283); fx.fill();
    }
  }
  fx.restore();
}
const grano = document.getElementById('grano').getContext('2d');
const RUIDO = Array.from({ length: 4 }, (_, k) => {
  const d = grano.createImageData(540, 960), q = azar(100 + k);
  for (let i = 0; i < d.data.length; i += 4) { const v = 128 + (q() - 0.5) * 90; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; }
  return d;
});

// ---------- cuadro ----------
const foto = document.getElementById('foto').getContext('2d');
const destello = document.getElementById('destello'), escenaEl = document.getElementById('escena'), mundo = document.getElementById('mundo');
const CAPAS_PLAZA = ['jarra', 'reflejo', 'polvoAtras', 'polvo'].map((id) => document.getElementById(id));
const GOLPES = [];   // [tiempo, fuerza] sacudidas de cámara

async function renderFrame(t) {
  t = Math.min(t, DUR - 1e-3);
  const p = planoEn(t);
  await pintarFoto(foto, t);

  // plaza: el frasco 3D y el polvo, dentro de #mundo (se acercan junto con el fondo)
  const c1 = PL.papeles.t0, enLat = t >= c1 - 0.13 && t < c1 + 0.13;
  if (PLAZA(p) || enLat) { frascoPlaza(t, p === 'cierre' ? 'cierre' : 'plaza'); polvoAterrizaje(p === 'cierre' ? -1 : t); }
  else { jarra.clearRect(0, 0, W, H); reflejo.clearRect(0, 0, W, H); polvoAterrizaje(-1); }
  // en el barrido de la plaza a los papeles, el frasco se va con el fondo (el fondo lo mueve latigo())
  const xl = r(t, c1 - 0.13, c1 + 0.13);
  for (const el of CAPAS_PLAZA) { el.style.transform = enLat ? `translateX(${(-W * eio(xl)).toFixed(1)}px)` : ''; el.style.filter = enLat ? `blur(${(22 * Math.sin(Math.PI * xl)).toFixed(1)}px)` : 'none'; }
  let z = 1;
  if (p === 'plaza') z = 1 + 0.05 * eo(r(t, T_CAE, c1)) + 0.035 * Math.exp(-(t - T_CAE) * 7) * (t > T_CAE);
  if (p === 'cierre') z = 1 + 0.04 * eio(r(t, PL.cierre.t0, DUR));
  mundo.style.transform = z !== 1 ? `scale(${z.toFixed(4)})` : '';

  // estudio 3D
  const v3 = p === 'producto';
  glCanvas.style.visibility = v3 ? 'visible' : 'hidden';
  if (v3) estudio3D(t);

  // destellos en los cortes
  let fl = 0;
  for (const [, t0, tipo] of PLANOS) if (tipo === 'destello') fl = Math.max(fl, 1 - Math.abs(t - t0) / 0.14);
  fl = Math.max(fl, 0.5 * (1 - Math.abs(t - P('esteroide', 'no', 2)) / 0.1));
  ver(destello, cl(fl) * 0.85, null);

  // sacudida
  let sx = 0, sy = 0;
  for (const [tg, k] of GOLPES) { const u = t - tg; if (u >= 0 && u < 0.45) { const a = k * Math.exp(-u * 10); sx += a * Math.sin(u * 95); sy += a * Math.cos(u * 77); } }
  escenaEl.style.transform = sx || sy ? `translate(${sx.toFixed(1)}px,${sy.toFixed(1)}px) scale(1.02)` : '';

  textos(t, p);
  subtitulos(t);
  particulas(t, p);
  grano.putImageData(RUIDO[Math.floor(t * 30) % 4], 0, 0);
}

function textos(t, p) {
  const tx = (s, extra = '') => `translateX(-50%) ${extra} scale(${s.toFixed(3)})`;
  const c1 = PL.papeles.t0, c2 = PL.documento.t0;
  // gancho: «Si vas a tomar un suplemento para entrenar…» entra renglón por renglón; luego «empieza por ESTE» (flechas al frasco)
  { const a = entra(t, -0.12, { desde: 1.15, d: 0.24, sale: P('gancho', 'empieza') - 0.14, ds: 0.1 }); ver(G.de, a.o, tx(a.s, 'rotate(-2deg)'));   // ya se ve en el primer cuadro
    // la placa crece hacia abajo con cada renglón
    // v3: los tres renglones están completos a los 0.8 s (gancho rápido para quien ve sin sonido)
    [-0.14, Math.min(P('gancho', 'un') - 0.04, 0.35), Math.min(P('gancho', 'para') - 0.04, 0.7)].forEach((t0, i) => { const x = r(t, t0, t0 + 0.14); G_L[i].style.opacity = x.toFixed(2); G_L[i].style.display = t >= t0 ? '' : 'none'; }); }
  { const a = entra(t, P('gancho', 'empieza') - 0.06, { desde: 1.3, sale: c1 - 0.14, ds: 0.12 }); ver(G.solo, a.o, tx(a.s, 'rotate(-2deg)')); }
  { const a = entra(t, P('gancho', 'este') - 0.05, { desde: 2.2, d: 0.2, sale: c1 - 0.14, ds: 0.12 }); ver(G.uno, a.o, `translateY(${(-10 * Math.abs(Math.sin((t - P('gancho', 'este')) * 7))).toFixed(1)}px) scale(${a.s.toFixed(3)}) rotate(-3deg)`); }
  { const a = entra(t, P('porque', '¿por') - 0.08, { desde: 1.4, sale: c1 - 0.14, ds: 0.12 }); ver(G.porque, a.o, tx(a.s, 'rotate(2deg)')); }
  // papeles: las hojas vuelan y se apilan; el contador sube a 500
  const fp = P1('porque', 'detrás,') - 0.35;
  { const o = r(t, c1, c1 + 0.15) * (1 - r(t, c2 - 0.05, c2 + 0.3)); ver(pila, o, `translateY(${(260 * eio(r(t, c2 - 0.05, c2 + 0.4))).toFixed(1)}px)`);
    if (o > 0) for (const h of HOJAS) {
      const t0 = c1 + 0.05 + (fp - c1 - 0.05) * Math.pow(h.f, 0.8), x = eo(r(t, t0, t0 + 0.42));
      if (x <= 0) { h.el.style.visibility = 'hidden'; continue; }
      h.el.style.visibility = 'visible';
      const X = 540 + h.x + h.dx * (1 - x), Y = 1110 + h.y + h.dy * (1 - x), Z = 500 * (1 - x), rx = lerp(10, 62, x), rz = h.rz + h.drz * (1 - x);
      h.el.style.transform = `translate3d(${X.toFixed(1)}px,${Y.toFixed(1)}px,${Z.toFixed(1)}px) rotateX(${rx.toFixed(1)}deg) rotateZ(${rz.toFixed(1)}deg)`;
    } }
  { const sale = c2 - 0.1, a = entra(t, P('porque', 'mas') - 0.1, { desde: 0.8, sale, ds: 0.15 }); ver(PA.mas, a.o, `scale(${a.s})`); ver(PA.pub, entra(t, P('porque', 'publicaciones') - 0.08, { desde: 0.85, sale, ds: 0.15 }).o, null);
    const n = entra(t, P('porque', 'mas') - 0.05, { desde: 0.7, sale, ds: 0.15 }); ver(PA.num, n.o, `scale(${n.s})`);
    PA.num.textContent = String(Math.round(500 * eo(r(t, P('porque', 'mas') - 0.05, P1('porque', '500') - 0.05)))); }
  ver(PA.fuente, r(t, c1 + 0.3, c1 + 0.6) * (1 - r(t, c2 - 0.2, c2)), null);
  // documento de la ISSN: sube desde abajo y se marca con el resaltador
  { const x = eo(r(t, c2, c2 + 0.55)), o = r(t, c2, c2 + 0.12) * (1 - r(t, FIN.efectiva - 0.12, FIN.efectiva));
    ver(DOC, o, `perspective(1800px) translateY(${(700 * (1 - x)).toFixed(1)}px) rotateX(${(28 * (1 - x)).toFixed(1)}deg) scale(${(lerp(0.92, 1, x) + 0.03 * r(t, c2, FIN.efectiva)).toFixed(4)})`);
    MARCAS[0].style.backgroundSize = (100 * eio(r(t, P('efectiva', 'suplemento') - 0.05, P1('efectiva', 'efectivo') - 0.05))).toFixed(1) + '% 100%';
    MARCAS[1].style.backgroundSize = (100 * eio(r(t, P('efectiva', 'ejercicio') - 0.05, P1('efectiva', 'intenso') - 0.1))).toFixed(1) + '% 100%'; }
  // segura
  const fs = FIN.segura - 0.05;
  { const a = entra(t, P('segura', '¿y') - 0.08, { desde: 1.4, sale: fs, ds: 0.1 }); ver(SE.titulo, a.o, tx(a.s, 'rotate(-2deg)')); }
  { const a = entra(t, P('segura', 'personas') - 0.12, { sale: fs, ds: 0.1 }); ver(SE.sanas, a.o, tx(a.s, 'rotate(1.5deg)')); }
  { const a = entra(t, P('segura', 'estudios') - 0.08, { desde: 0.85, sale: fs, ds: 0.1 }); ver(SE.hasta, a.o, `scale(${a.s})`); }
  { const a = entra(t, P('segura', '5') - 0.06, { desde: 1.8, d: 0.22, sale: fs, ds: 0.1 }); ver(SE.anios, a.o, `scale(${a.s})`); }
  { const o = r(t, P('segura', 'estudios'), P('segura', 'estudios') + 0.2) * (1 - r(t, fs, fs + 0.1)); ver(SE.linea, o, null);
    const a0 = P('segura', 'hasta'), a1 = P1('segura', 'años');
    ANIOS.forEach((el, i) => { const on = t >= a0 + (a1 - a0) * i / 5;
      el.style.background = on ? ACENTO : 'rgba(0,0,0,.5)'; el.style.color = on ? '#0B0B0B' : 'rgba(255,255,255,.5)'; el.style.borderColor = on ? ACENTO : 'rgba(255,255,255,.3)'; }); }
  { const a = entra(t, P('segura', 'segura', 2) - 0.08, { desde: 0.7, sale: fs, ds: 0.1 }); ver(SE.ok1, a.o, `scale(${a.s})`); }
  { const a = entra(t, P('segura', 'bien') - 0.08, { desde: 0.7, sale: fs, ds: 0.1 }); ver(SE.ok2, a.o, `scale(${a.s})`); }
  ver(SE.fuente, r(t, P('segura', 'estudios'), P('segura', 'estudios') + 0.3) * (1 - r(t, fs - 0.1, fs + 0.1)), null);
  // esteroide: la pregunta, el sello «NO» y luego el cuerpo que la produce
  const tu = P('esteroide', 'tu') - 0.12, fe = FIN.esteroide - 0.05;
  { const a = entra(t, INI.esteroide + 0.12, { desde: 0.8, d: 0.3, sale: tu - 0.1, ds: 0.12 }); ver(ES.pregunta, a.o, `scale(${a.s})`); }
  { const a = entra(t, P('esteroide', 'no', 2) - 0.04, { desde: 2.6, d: 0.18, sale: tu - 0.1, ds: 0.12 }); ver(ES.no, a.o, `rotate(-10deg) scale(${a.s})`); }
  { const a = entra(t, tu, { desde: 0.8, d: 0.3, sale: fe, ds: 0.1 }); ver(ES.cuerpo, a.o, `scale(${a.s})`);
    ORGANOS.style.opacity = (r(t, tu + 0.2, tu + 0.5) * (0.7 + 0.3 * Math.sin(t * 9))).toFixed(2); }
  { const a = entra(t, tu + 0.3, { sale: fe, ds: 0.1 }); ver(ES.higado, a.o, `scale(${a.s}) rotate(-3deg)`); }
  { const a = entra(t, tu + 0.45, { sale: fe, ds: 0.1 }); ver(ES.rinones, a.o, `scale(${a.s}) rotate(3deg)`); }
  { const a = entra(t, P('esteroide', 'ya') - 0.1, { desde: 1.3, sale: fe, ds: 0.1 }); ver(ES.produce, a.o, tx(a.s)); }
  ver(ES.fuente, r(t, tu, tu + 0.3) * (1 - r(t, fe - 0.1, fe + 0.1)), null);
  // entrenas: kettlebell con contador de repeticiones; luego los «más» se acumulan
  const fk = P('entrenas', 'mas', 2) - 0.25, fin = FIN.entrenas - 0.05;
  { const a = entra(t, P('entrenas', 'si') - 0.08, { desde: 1.4, sale: fk, ds: 0.12 }); ver(EN.si, a.o, tx(a.s, 'rotate(-2deg)')); }
  { const a = entra(t, P('entrenas', 'series') - 0.08, { sale: fk, ds: 0.12 }); ver(EN.series, a.o, tx(a.s, 'rotate(1.5deg)')); }
  { const o = r(t, INI.entrenas + 0.15, INI.entrenas + 0.35) * (1 - r(t, PL.cargada.t0 - 0.12, PL.cargada.t0)); ver(EN.rep, o, null);
    let n = 0; SUBIDAS.forEach((s) => { if (t >= PL.kettlebell.t0 + s) n++; }); REPN.textContent = String(Math.max(1, n));
    const ul = PL.kettlebell.t0 + SUBIDAS[Math.max(0, n - 1)], x = r(t, ul, ul + 0.2); REPN.style.display = 'inline-block'; REPN.style.transform = `scale(${lerp(1.5, 1, back(x)).toFixed(3)})`; }
  EN.mas.forEach((el, n) => { const w = [P('entrenas', 'mas', 2), P('entrenas', 'mas', 3), P('entrenas', 'mas', 4), P('entrenas', 'mas', 5)][n];
    const a = entra(t, w - 0.06, { desde: 1.5, d: 0.22, sale: fin, ds: 0.1 }); ver(el, a.o, `scale(${a.s})`); });
  ver(EN.fuente, r(t, P('entrenas', 'mas', 2), P('entrenas', 'mas', 2) + 0.3) * (1 - r(t, fin - 0.1, fin + 0.1)), null);
  // producto
  const fu = INI.uso - 0.15;
  { const a = entra(t, P('producto', 'creatina') - 0.05, { desde: 1.2, sale: fu, ds: 0.2 }); ver(PR.nombre, a.o, `scale(${a.s})`); }
  { const a = entra(t, P('producto', 'creatina') + 0.25, { desde: 1.6, d: 0.22, sale: fu, ds: 0.2 }); ver(PR.nuevo, a.o, `rotate(-4deg) scale(${a.s})`); }
  for (const [el, t0] of [[PR.c1, P('producto', 'solo') - 0.1], [PR.c2, P('producto', '99.5') - 0.1], [PR.c3, P('producto', 'certificado') - 0.1]]) {
    const a = entra(t, t0, { desde: 0.8, sale: fu, ds: 0.2 }); ver(el, a.o, `translateX(${(-60 * (1 - eo(a.x))).toFixed(1)}px) scale(${a.s})`); }
  ver(PR.fuente, r(t, P('producto', '99.5'), P('producto', '99.5') + 0.3) * (1 - r(t, fu - 0.05, fu + 0.15)), null);
  // uso
  const alerta = P('uso', 'si') - 0.2;
  [P('uso', '5'), P('uso', 'agua'), P('uso', 'dia'), P('uso', 'entrenar')].forEach((t0, n) => {
    const a = entra(t, t0 - 0.08, { desde: 0.7, sale: FIN.uso - 0.05, ds: 0.1 }); ver(US.i[n], a.o, `scale(${a.s})`); });
  { const a = entra(t, alerta, { desde: 0.85, sale: FIN.uso - 0.05, ds: 0.1 }); ver(US.alerta, a.o, `scale(${a.s})`); }
  // cierre
  const ci = PL.cierre.t0;
  { const a = entra(t, ci + 0.12, { desde: 0.85, d: 0.4 }); ver(CI.logo, a.o, `scale(${a.s})`); }
  { const a = entra(t, P('cierre', 'para') - 0.1, { desde: 1.15 }); ver(CI.lema, a.o, `scale(${a.s})`); }
  { const a = entra(t, ci + 0.7, { desde: 2.2, d: 0.24 }); ver(CI.nuevo, a.o, `rotate(${(12 + 4 * Math.sin((t - ci) * 2.4)).toFixed(2)}deg) scale(${(a.s * (1 + 0.03 * Math.sin((t - ci) * 5))).toFixed(3)})`); }
  { const a = entra(t, P('cierre', 'etiqueta') - 0.1, { desde: 1.3, d: 0.3 }); ver(CI.cta, a.o, tx(a.s * (1 + 0.025 * Math.max(0, Math.sin((t - P('cierre', 'etiqueta')) * 5)) * (t > P('cierre', 'contigo'))))); }
  // leyenda obligatoria: desde el producto hasta el final (más de ¼ del anuncio)
  ver(LEY, r(t, INI.producto, INI.producto + 0.3), null);
}

// ---------- arranque ----------
(async () => {
  try {
    await document.fonts.ready;
    const fuentes = ['800 40px "Barlow Condensed"', '700 40px "Barlow Condensed"', '400 20px Inter', '600 20px Inter', '700 20px Inter'];
    await Promise.all(fuentes.map((f) => document.fonts.load(f)));
    await Promise.all(Object.entries(FOTOS).map(async ([k, f]) => { IMG[k] = await cargar('../ia/' + f); }));
    try { const c = (await import('./cuadros/cuenta.js')).default; for (const k in c) CLIPS[k].n = c[k]; } catch { console.warn('faltan los cuadros de los clips: correr preparar.sh'); }
    F1 = await crearFrasco3D(THREE, { canvas: glCanvas, base: '../../marca/', fondo: true });
    F3 = await crearFrasco3D(THREE, { canvas: gl3, base: '../../marca/', fondo: false });
    montarPlaza(F3);
    GOLPES.push([T_CAE, 30], [P('gancho', 'este') - 0.02, 12], [P('esteroide', 'no', 2), 16], [PL.cargada.t0, 8], [P('entrenas', 'mas', 5) - 0.05, 8]);
    window.renderFrame = renderFrame;
    await renderFrame(0);
    window.READY = true;
  } catch (err) { console.error('error al iniciar: ' + (err && err.stack || err)); }
})();
