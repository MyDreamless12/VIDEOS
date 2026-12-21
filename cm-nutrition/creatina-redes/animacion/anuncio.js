// Anuncio de Creatina CM Nutrition para redes (9:16). Ver index.html.
// Todo se sincroniza con los tiempos por palabra de la locución (datos.js): si se graba otra toma,
// basta con volver a alinear y regenerar datos.js.
import * as THREE from 'three';
import { crearFrasco3D } from '../../marca/frasco3d.js';

const W = 1080, H = 1920, ACENTO = '#D4FF3F';
const TI = window.TIEMPOS, PAL = TI.palabras;
const DUR = +(TI.duracion + 1.75).toFixed(2);          // cola de la tarjeta final
window.DURACION = DUR;
// v3 (dic 2026): sin la escena del cerebro (se quitó de la voz para acortar el video; el código se queda por si vuelve).
// Solo cuentan las escenas que están en la voz.
const ESC = {};
for (const p of PAL) (ESC[p.escena] ||= { pal: [] }).pal.push(p);
const ORDEN = ['gancho', 'broma', 'enemigo', 'dato', 'fuerza', 'bateria', 'mayores', 'entrenan', 'cerebro', 'producto', 'uso', 'remate'].filter((e) => ESC[e]);
const HAY_CEREBRO = !!ESC.cerebro;

// ---------- tiempos ----------
for (const e of ORDEN) { const s = ESC[e]; s.t0 = s.pal[0].t0; s.t1 = s.pal.at(-1).t1; }
const INI = {}, FIN = {};
ORDEN.forEach((e, i) => { INI[e] = i ? ESC[e].t0 - 0.2 : 0; });
ORDEN.forEach((e, i) => { FIN[e] = i < ORDEN.length - 1 ? INI[ORDEN[i + 1]] : DUR; });
const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9%]/g, '');
function palabra(esc, w, n = 1) {
  let k = 0;
  for (const p of ESC[esc].pal) if (norm(p.w) === norm(w) && ++k === n) return p;
  console.error('no está la palabra', esc, w); return ESC[esc].pal[0];
}
const P = (esc, w, n) => palabra(esc, w, n).t0;      // cuándo empieza la palabra
const P1 = (esc, w, n) => palabra(esc, w, n).t1;     // cuándo termina
const escenaEn = (t) => { let e = ORDEN[0]; for (const k of ORDEN) if (t >= INI[k]) e = k; return e; };
const FINAL = ESC.remate.t1 + 0.3;                    // empieza la tarjeta final
// cerebro: tres partes (el chiste en pantalla partida, el cerebro con sus datos y la memoria)
const CER1 = () => P('cerebro', 'pesa') - 0.15, CER2 = () => P('cerebro', 'en') - 0.15;
const RECARGA = () => P('cerebro', 'creatina', 2) - 0.1;
// gancho rápido: las dos etiquetas salen en el primer segundo (antes de que la voz diga las palabras)
const TAG_FIS = () => Math.min(P('gancho', 'fisicoculturista…'), 0.35), TAG_ABU = () => Math.min(P('gancho', 'abuelita?'), 0.75);

// ---------- utilidades ----------
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const r = (t, a, b) => cl((t - a) / (b - a));
const lerp = (a, b, x) => a + (b - a) * x;
const eo = (x) => 1 - Math.pow(1 - x, 3);
const eio = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const back = (x) => { const c = 1.7; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
function azar(semilla) { let a = semilla >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
// entrada con rebote: opacidad y escala
function entra(t, t0, { d = 0.26, desde = 1.35, sale = Infinity, ds = 0.2 } = {}) {
  const x = r(t, t0, t0 + d), y = sale === Infinity ? 0 : r(t, sale, sale + ds);
  return { o: (x > 0 ? cl(x * 4) : 0) * (1 - y), s: lerp(desde, 1, back(x)) * lerp(1, 0.92, y), x };
}
function ver(el, o, tr = '') { el.style.opacity = o.toFixed(3); el.style.visibility = o > 0.001 ? 'visible' : 'hidden'; if (tr !== null) el.style.transform = tr; }

async function cargar(src) { const i = new Image(); i.src = src; await i.decode(); return i; }

// ---------- fotos y clips ----------
const FOTOS = {
  A: 'A-fisicoculturista-escenario.jpg', B: 'B-abuelita-cocina.jpg', C: 'C-fisicoculturista-toper.jpg', D: 'D-abuelita-plato.jpg',
  E: 'E-abuelita-escaleras.jpg', F: 'F-fisicoculturista-gym.jpg', G: 'G-abuelita-liga.jpg', H: 'H-abuelita-mancuernas.jpg',
  I: 'I-los-dos-cocina.jpg', J: 'J-fibras-musculo.jpg',
  K: 'K-fisicoculturista-cuenta.jpg', L: 'L-abuelita-lentes.jpg', M: 'M-cerebro-energia.jpg', N: 'N-abuelita-crucigrama.jpg',
};
const IMG = {};
const CLIPS = { A: { n: 120, fps: 24 }, B: { n: 120, fps: 24 }, I: { n: 0, fps: 30 }, L: { n: 0, fps: 24 } };
const VEL_L = 1.3;   // el clip de los lentes va un poco más rápido para que el chiste quepa en su frase
const cache = new Map();
function cuadro(c, lt) {
  const k = cl(Math.floor(lt * CLIPS[c].fps + 1e-6), 0, CLIPS[c].n - 1);
  const src = `cuadros/${c}/${String(k + 1).padStart(4, '0')}.jpg`;
  if (!cache.has(src)) { cache.set(src, cargar(src)); if (cache.size > 30) cache.delete(cache.keys().next().value); }
  return cache.get(src);
}

// Dibuja la imagen cubriendo el rectángulo; (fx, fy) es el punto de la imagen que va al centro (se ajusta para no dejar huecos).
function cubrir(c, img, R, { zoom = 1, fx = 0.5, fy = 0.5, filtro = 'none', dx = 0 } = {}) {
  const iw = img.naturalWidth, ih = img.naturalHeight, s = Math.max(R.w / iw, R.h / ih) * zoom, dw = iw * s, dh = ih * s;
  let ox = R.x + R.w / 2 - fx * dw, oy = R.y + R.h / 2 - fy * dh;
  ox = Math.min(R.x, Math.max(R.x + R.w - dw, ox)); oy = Math.min(R.y, Math.max(R.y + R.h - dh, oy));
  c.save(); c.translate(dx, 0); c.beginPath(); c.rect(R.x, R.y, R.w, R.h); c.clip(); c.filter = filtro; c.drawImage(img, ox, oy, dw, dh); c.restore();
}
const TODO = { x: 0, y: 0, w: W, h: H }, ARR = { x: 0, y: 0, w: W, h: 956 }, ABA = { x: 0, y: 964, w: W, h: 956 };
const GRADO = 'contrast(1.06) saturate(1.06)';
function divisor(c, k = 1) {
  c.save(); c.fillStyle = ACENTO; c.shadowColor = 'rgba(212,255,63,.95)'; c.shadowBlur = 34;
  const w = W * k; c.fillRect((W - w) / 2, 955, w, 10); c.restore();
}
function oscurecer(c, a, color = '0,0,0') { if (a <= 0) return; c.save(); c.fillStyle = `rgba(${color},${a})`; c.fillRect(0, 0, W, H); c.restore(); }

// Cada escena pinta su fondo fotográfico en el canvas 2D. lt = tiempo local de la escena.
const PINTA = {
  async gancho(c, t, lt) {
    const [a, b] = await Promise.all([cuadro('A', lt), cuadro('B', lt)]);
    const z = lerp(1.12, 1.0, eo(r(lt, 0, 0.7)));
    cubrir(c, a, ARR, { zoom: z, fx: 0.5, fy: 0.0, filtro: GRADO });
    cubrir(c, b, ABA, { zoom: z, fx: 0.5, fy: 0.0, filtro: GRADO });
    divisor(c);
  },
  async broma(c, t, lt) {
    const z = lerp(1.0, 1.07, lt / 2.6);
    cubrir(c, IMG.C, ARR, { zoom: z, fx: 0.5, fy: 0.0, filtro: GRADO });
    cubrir(c, IMG.D, ABA, { zoom: z, fx: 0.5, fy: 0.05, filtro: GRADO });
    divisor(c);
  },
  async enemigo(c, t, lt) {
    const golpe = P('enemigo', 'enemigo:'), k = r(t, golpe - 0.05, golpe + 0.25);
    const z = lerp(1.04, 1.12, lt / 3.6), f = `grayscale(${lerp(0.25, 0.9, k)}) contrast(1.18) brightness(${lerp(0.85, 0.7, k)})`;
    cubrir(c, IMG.A, ARR, { zoom: z, fx: 0.5, fy: 0.0, filtro: f });
    cubrir(c, IMG.B, ABA, { zoom: z, fx: 0.5, fy: 0.0, filtro: f });
    c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = `rgba(255,${Math.round(lerp(255, 70, k))},${Math.round(lerp(255, 60, k))},1)`; c.fillRect(0, 0, W, H); c.restore();
    c.save(); c.fillStyle = '#FF3B30'; c.shadowColor = 'rgba(255,59,48,.9)'; c.shadowBlur = 34; c.fillRect(0, 955, W, 10); c.restore();
  },
  async dato(c, t, lt) {
    const corte = P('dato', 'y') - 0.12;
    if (t < corte) {   // gráfica: fondo oscuro con las fibras desenfocadas
      cubrir(c, IMG.J, TODO, { zoom: 1.25 + lt * 0.02, filtro: 'blur(26px) brightness(.32) saturate(.7)' });
      oscurecer(c, 0.25);
    } else {
      const u = t - corte;
      cubrir(c, IMG.E, TODO, { zoom: lerp(1.0, 1.13, u / 3), fx: 0.48, fy: 0.42, filtro: GRADO });
    }
  },
  async fuerza(c, t, lt) {
    const z = lerp(1.0, 1.08, lt / 3.4);
    cubrir(c, IMG.F, ARR, { zoom: z, fx: 0.5, fy: 0.12, filtro: GRADO });
    cubrir(c, IMG.G, ABA, { zoom: z, fx: 0.5, fy: 0.05, filtro: GRADO });
    divisor(c);
  },
  async bateria(c, t, lt) {
    const bat = P('bateria', 'batería') - 0.25, k = r(t, bat, bat + 0.6);
    cubrir(c, IMG.J, TODO, { zoom: lerp(1.0, 1.18, lt / 6.6), fx: 0.5, fy: 0.5, filtro: `${GRADO} brightness(${lerp(1, 0.55, k)})` });
  },
  async mayores(c, t, lt) {
    cubrir(c, IMG.H, TODO, { zoom: lerp(1.04, 1.14, lt / 7.4), fx: 0.5, fy: 0.36, filtro: GRADO });
    const g = c.createLinearGradient(0, 900, 0, 1920); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.55)');
    c.fillStyle = g; c.fillRect(0, 900, W, 1020);
  },
  async entrenan(c, t, lt) {
    cubrir(c, IMG.F, TODO, { zoom: lerp(1.02, 1.12, lt / 5.4), fx: 0.5, fy: 0.2, filtro: `${GRADO} brightness(.85)` });
    const g = c.createLinearGradient(0, 700, 0, 1500); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.6)');
    c.fillStyle = g; c.fillRect(0, 700, W, 1220);
  },
  async cerebro(c, t, lt) {
    const c1 = CER1(), c2 = CER2();
    if (t < c1) {             // el chiste: él perdió la cuenta, ella busca los lentes que trae en la cabeza
      const l = CLIPS.L.n ? await cuadro('L', lt * VEL_L) : IMG.L, z = lerp(1.0, 1.07, lt / 3.4);
      cubrir(c, IMG.K, ARR, { zoom: z, fx: 0.5, fy: 0.08, filtro: GRADO });
      cubrir(c, l, ABA, { zoom: z, fx: 0.5, fy: 0.05, filtro: GRADO });
      divisor(c);
    } else if (t < c2) {      // el cerebro, con energía verde lima que se enciende en la recarga
      const u = t - c1, k = r(t, RECARGA() - 0.1, RECARGA() + 0.5), pulso = k * (0.75 + 0.25 * Math.sin((t - RECARGA()) * 9));
      const z = lerp(1.08, 1.2, u / 7.5);
      cubrir(c, IMG.M, TODO, { zoom: z, fx: 0.5, fy: 0.5, filtro: `${GRADO} brightness(${lerp(0.92, 1.2, k).toFixed(3)}) saturate(${lerp(1, 1.3, k).toFixed(3)})` });
      if (pulso > 0) {
        const s = 0.7031 * z, dh = 2752 * s, oy = Math.max(H - dh, Math.min(0, H / 2 - 0.5 * dh)), cy = oy + 0.43 * dh;
        c.save(); c.globalCompositeOperation = 'lighter';
        const g = c.createRadialGradient(540, cy, 0, 540, cy, 560 * z);
        g.addColorStop(0, `rgba(212,255,63,${(0.34 * pulso).toFixed(3)})`); g.addColorStop(0.45, `rgba(212,255,63,${(0.12 * pulso).toFixed(3)})`); g.addColorStop(1, 'rgba(212,255,63,0)');
        c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore();
      }
    } else {                  // la memoria: la abuelita con su crucigrama
      cubrir(c, IMG.N, TODO, { zoom: lerp(1.0, 1.1, (t - c2) / 4.2), fx: 0.5, fy: 0.42, filtro: GRADO });
      const g = c.createLinearGradient(0, 0, 0, 560); g.addColorStop(0, 'rgba(0,0,0,.55)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = g; c.fillRect(0, 0, W, 560);
      const g2 = c.createLinearGradient(0, 1100, 0, 1920); g2.addColorStop(0, 'rgba(0,0,0,0)'); g2.addColorStop(0.45, 'rgba(0,0,0,.6)'); g2.addColorStop(1, 'rgba(0,0,0,.7)');
      c.fillStyle = g2; c.fillRect(0, 1100, W, 820);
    }
  },
  async producto(c) { c.fillStyle = '#020203'; c.fillRect(0, 0, W, H); },
  async uso(c) { c.fillStyle = '#020203'; c.fillRect(0, 0, W, H); },
  async remate(c, t, lt) {
    const img = CLIPS.I.n ? await cuadro('I', lt) : IMG.I;
    const k = r(t, FINAL, FINAL + 0.6);
    cubrir(c, img, TODO, { zoom: lerp(1.0, 1.06, lt / 6.5), fx: 0.5, fy: 0.4, filtro: `${GRADO} blur(${(k * 10).toFixed(1)}px)` });
    oscurecer(c, 0.62 * k);
    if (k > 0) { const g = c.createRadialGradient(540, 900, 0, 540, 900, 520); g.addColorStop(0, `rgba(212,255,63,${0.32 * k})`); g.addColorStop(0.5, `rgba(212,255,63,${0.08 * k})`); g.addColorStop(1, 'rgba(212,255,63,0)');
      c.fillStyle = g; c.fillRect(0, 300, W, 1200); }
  },
};

// Transiciones al entrar a cada escena.
const TRANS = { broma: 'latigo', enemigo: 'destello', dato: 'corte', fuerza: 'latigo', bateria: 'destello', mayores: 'latigo', entrenan: 'latigo', cerebro: 'latigo', producto: 'destello', uso: null, remate: 'destello' };
const ES3D = (e) => e === 'producto' || e === 'uso';

async function pintarFoto(c, t) {
  const e = escenaEn(t), i = ORDEN.indexOf(e);
  c.setTransform(1, 0, 0, 1, 0, 0); c.filter = 'none'; c.fillStyle = '#050506'; c.fillRect(0, 0, W, H);
  const tipo = TRANS[e], tc = INI[e];
  if (tipo === 'latigo' && t < tc + 0.13 && i > 0) {         // barrido horizontal con desenfoque
    const prev = ORDEN[i - 1], x = r(t, tc - 0.13, tc + 0.13), b = 22 * Math.sin(Math.PI * x);
    c.save(); c.translate(-W * eio(x), 0); c.filter = `blur(${b}px)`; await PINTA[prev](c, t, t - INI[prev]); c.restore();
    c.save(); c.translate(W * (1 - eio(x)), 0); await PINTA[e](c, t, t - tc); c.restore();
    return;
  }
  await PINTA[e](c, t, t - tc);
}
// el barrido también empieza antes del corte: durante los últimos 0.13 s de la escena anterior
function enLatigo(t) { for (const e of ORDEN) if (TRANS[e] === 'latigo' && t >= INI[e] - 0.13 && t < INI[e]) return e; return null; }

// ---------- textos (DOM) ----------
const ui = document.getElementById('ui');
function nodo(html, css = '') { const d = document.createElement('div'); d.innerHTML = html.trim(); const n = d.firstChild; if (css) n.style.cssText += css; ui.appendChild(n); ver(n, 0); return n; }
const svgCheck = '<svg width="40" height="40" viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" fill="#D4FF3F"/><path d="M11 20.5l6 6 12-13" fill="none" stroke="#0B0B0B" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const ICONO = {
  cuchara: '<svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="#D4FF3F" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 26h30a0 0 0 0 1 0 0c0 8-6.7 14-15 14S6 34 6 26z"/><path d="M36 30l22-6"/><path d="M12 22c3-3 15-3 18 0" stroke-dasharray="2 5"/></svg>',
  vaso: '<svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="#D4FF3F" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M14 8h36l-4 48H18z"/><path d="M16.5 30c6 3 10-3 16 0s10 3 15 0"/></svg>',
  dia: '<svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="#D4FF3F" stroke-width="4" stroke-linecap="round"><rect x="9" y="13" width="46" height="42" rx="6"/><path d="M9 25h46M21 7v12M43 7v12"/><text x="32" y="49" fill="#D4FF3F" stroke="none" font-family="Barlow Condensed" font-weight="800" font-size="22" text-anchor="middle">1×</text></svg>',
  pesa: '<svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="#D4FF3F" stroke-width="4" stroke-linecap="round"><path d="M20 32h24"/><rect x="10" y="20" width="9" height="24" rx="2"/><rect x="45" y="20" width="9" height="24" rx="2"/><path d="M5 26v12M59 26v12"/></svg>',
  alerta: '<svg width="84" height="76" viewBox="0 0 84 76"><path d="M42 4l38 68H4z" fill="#D4FF3F" stroke="#D4FF3F" stroke-width="6" stroke-linejoin="round"/><path d="M42 26v22" stroke="#0B0B0B" stroke-width="7" stroke-linecap="round"/><circle cx="42" cy="59" r="4.5" fill="#0B0B0B"/></svg>',
};

// gancho
const G = {
  titulo: nodo('<div class="placa" style="top:884px;font-size:108px">¿QUÉ TIENEN <span class="ac">EN COMÚN?</span></div>'),
  fisico: nodo('<div class="etq" style="left:40px;top:770px">FISICOCULTURISTA</div>'),
  abue: nodo('<div class="etq" style="left:40px;top:1080px">TU ABUELITA</div>'),
};
// broma
const B = {
  titulo: nodo('<div class="placa" style="top:890px;font-size:96px">¿COMER CADA <span class="ac">3 HORAS?</span></div>'),
  sello: nodo(`<div style="position:absolute;left:50%;top:850px;width:640px;margin-left:-320px;padding:10px 0 4px;text-align:center;border:12px solid #FF3B30;border-radius:18px;
    color:#FF3B30;font-family:'Barlow Condensed';font-weight:800;font-size:120px;line-height:1;background:rgba(255,255,255,.92);box-shadow:0 20px 50px rgba(0,0,0,.5)">NO ES ESO</div>`),
};
// enemigo
const EN = {
  uno: nodo('<div class="placa" style="top:700px;font-size:92px;background:#0B0B0B;box-shadow:0 18px 50px rgba(0,0,0,.6),0 0 0 3px #FF3B30">EL ENEMIGO:</div>'),
  dos: nodo(`<div class="bc" style="position:absolute;left:0;right:0;top:830px;text-align:center;font-size:178px;line-height:.9;color:#fff;
    text-shadow:0 0 40px rgba(255,59,48,.85),0 12px 30px rgba(0,0,0,.7)">PERDER<br><span style="color:#FF3B30">MÚSCULO</span></div>`),
};
// dato
const ANIOS = [30, 40, 50, 60, 70, 80];
const D = {
  desde: nodo('<div class="bc" style="position:absolute;left:0;right:0;top:236px;text-align:center;font-size:64px;color:#fff;letter-spacing:.04em">DESDE LOS 30 AÑOS</div>'),
  num: nodo(`<div class="bc" style="position:absolute;left:0;right:0;top:318px;text-align:center;font-size:250px;line-height:.86;color:${ACENTO};text-shadow:0 0 50px rgba(212,255,63,.35)">−3 A 5 %</div>`),
  sub: nodo('<div class="bc" style="position:absolute;left:0;right:0;top:546px;text-align:center;font-size:66px;color:#fff">DE MÚSCULO CADA DÉCADA</div>'),
  barras: nodo(`<div style="position:absolute;left:120px;top:700px;width:840px;height:470px">${ANIOS.map((a, i) => `
    <div class="barra" style="position:absolute;bottom:62px;left:${i * 142}px;width:110px;height:0;border-radius:14px 14px 4px 4px;
      background:linear-gradient(180deg,#E9FF8A,#B8E62A 40%,#6E8F12);box-shadow:inset 0 2px 0 rgba(255,255,255,.6),0 0 30px rgba(212,255,63,.25)"></div>
    <div class="bc" style="position:absolute;bottom:0;left:${i * 142}px;width:110px;text-align:center;font-size:48px;color:#fff">${a}</div>`).join('')}
    <div style="position:absolute;right:-6px;bottom:-40px;font-family:Inter;font-size:22px;color:rgba(255,255,255,.7)">años · ilustrativo</div></div>`),
  esc: nodo('<div class="etq" style="left:50px;top:250px;font-size:60px">SUBIR ESCALERAS</div>'),
  man: nodo('<div class="etq" style="right:50px;top:350px;font-size:60px">CARGAR EL MANDADO</div>'),
  fuente: nodo('<div class="fuente" style="top:1452px">Fuente: NIH (salud.nih.gov), «Desacelerando la sarcopenia».</div>'),
};
const BARRAS = [...D.barras.querySelectorAll('.barra')];
// fuerza
const FU = {
  pesas: nodo('<div class="etq" style="left:40px;top:780px">CON PESAS</div>'),
  ligas: nodo('<div class="etq" style="left:40px;top:1090px">CON LIGAS</div>'),
  titulo: nodo('<div class="placa" style="top:884px;font-size:104px">EJERCICIOS <span class="ac">DE FUERZA</span></div>'),
};
// batería
const BA = {
  titulo: nodo(`<div class="bc" style="position:absolute;left:0;right:0;top:300px;text-align:center;font-size:230px;line-height:.9;
    background:linear-gradient(118deg,#8E959D 0%,#F4F6F8 18%,#A9AFB6 34%,#FFFFFF 52%,#9AA1A9 70%,#E6E9EC 86%,#8E959D 100%);-webkit-background-clip:text;background-clip:text;color:transparent;
    filter:drop-shadow(0 14px 30px rgba(0,0,0,.7))">CREATINA</div>`),
  raya: nodo(`<div style="position:absolute;left:300px;width:480px;top:520px;height:12px;background:${ACENTO};box-shadow:0 0 30px rgba(212,255,63,.9)"></div>`),
  produce: nodo(`<div class="chip" style="left:50%;top:600px"><div class="t" style="font-size:54px">Tu cuerpo la <b style="color:${ACENTO}">produce</b></div></div>`),
  guarda: nodo(`<div class="chip" style="left:50%;top:760px"><span class="n" style="font-size:120px">≈95 %</span><div class="t">se guarda<br>en tus músculos</div></div>`),
  pila: nodo(`<div style="position:absolute;left:50%;top:620px;width:520px;height:260px;margin-left:-260px">
    <div style="position:absolute;left:0;top:0;width:480px;height:260px;border-radius:40px;padding:22px;
      background:linear-gradient(180deg,#F2F4F6,#9AA1A9 45%,#D9DDE1 60%,#7E858D);box-shadow:0 30px 70px rgba(0,0,0,.6),inset 0 2px 0 #fff">
      <div style="position:relative;width:100%;height:100%;border-radius:22px;background:#0B0C0E;overflow:hidden;box-shadow:inset 0 4px 14px rgba(0,0,0,.9)">
        <div class="lleno" style="position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(180deg,#F1FFB8,#D4FF3F 35%,#93BF12);box-shadow:0 0 40px rgba(212,255,63,.9)"></div>
        <svg style="position:absolute;left:50%;top:50%;margin:-70px 0 0 -48px" width="96" height="140" viewBox="0 0 96 140"><path d="M58 4L12 80h30l-8 56 50-82H52z" fill="#fff" stroke="#0B0B0B" stroke-width="6" stroke-linejoin="round"/></svg>
      </div></div>
    <div style="position:absolute;left:486px;top:80px;width:34px;height:100px;border-radius:0 12px 12px 0;background:linear-gradient(180deg,#E6E9EC,#8E959D)"></div></div>`),
  energia: nodo('<div class="placa" style="top:930px;font-size:96px">ENERGÍA <span class="ac">RÁPIDA</span></div>'),
  fuente: nodo('<div class="fuente" style="top:1452px">Fuente: Kreider et al., 2017, J Int Soc Sports Nutr 14:18.</div>'),
};
const LLENO = BA.pila.querySelector('.lleno');
// mayores
const MA = {
  tarjeta: nodo(`<div style="position:absolute;left:50px;right:50px;top:760px;padding:30px 36px;border-radius:26px;color:#fff;font-family:Inter;
    background:linear-gradient(180deg,rgba(18,20,24,.9),rgba(6,7,9,.9));border:1.5px solid rgba(255,255,255,.16);box-shadow:0 30px 70px rgba(0,0,0,.55)">
    <div class="bc" style="font-size:62px;line-height:1;color:${ACENTO}">22 ESTUDIOS · 721 ADULTOS MAYORES</div>
    <div class="f1" style="display:flex;align-items:center;gap:18px;margin-top:22px;font-size:33px;font-weight:600">${svgCheck}<span>Ejercicios de fuerza <b style="color:${ACENTO}">+ creatina</b></span></div>
    <div class="f2" style="display:flex;align-items:center;gap:18px;margin-top:16px;font-size:33px;font-weight:600">${svgCheck}<span>Un poco más de fuerza y músculo<br><span style="font-weight:400;font-size:27px;color:#c9ced4">en promedio, que solo con ejercicio</span></span></div></div>`),
  fuente: nodo('<div class="fuente" style="top:1452px">Fuente: Chilibeck et al., 2017, Open Access J Sports Med 8:213 (metaanálisis).</div>'),
};
const MA1 = MA.tarjeta.querySelector('.f1'), MA2 = MA.tarjeta.querySelector('.f2');
// entrenan
const ET = {
  titulo: nodo('<div class="placa" style="top:800px;font-size:84px">ESFUERZOS <span class="ac">CORTOS E INTENSOS</span></div>'),
  series: nodo(`<div style="position:absolute;left:90px;right:90px;top:950px;display:flex;justify-content:space-between">${[1, 2, 3].map((n) => `
    <div class="serie bc" style="width:270px;padding:12px 0 8px;text-align:center;font-size:58px;border-radius:14px;border:3px solid rgba(255,255,255,.35);color:rgba(255,255,255,.55);background:rgba(0,0,0,.55)">SERIE ${n}</div>`).join('')}</div>`),
  barra: nodo(`<div style="position:absolute;left:90px;right:90px;top:1068px;height:40px;border-radius:20px;background:rgba(0,0,0,.6);border:2px solid rgba(255,255,255,.3);overflow:hidden">
    <div class="en" style="position:absolute;left:0;top:0;bottom:0;width:100%;background:linear-gradient(90deg,#93BF12,#D4FF3F);box-shadow:0 0 30px rgba(212,255,63,.8)"></div></div>`),
  fuente: nodo('<div class="fuente" style="top:1452px">Fuente: EFSA, 2016; Reglamento (UE) 2017/672. Animación ilustrativa.</div>'),
};
const SERIES = [...ET.series.querySelectorAll('.serie')], ENER = ET.barra.querySelector('.en');
// cerebro
const CE = {
  cuenta: nodo('<div class="etq" style="left:40px;top:700px">¿IBAN 8 O 9?</div>'),
  lentes: nodo('<div class="etq" style="left:40px;top:1690px">¿Y MIS LENTES?</div>'),
  titulo: nodo('<div class="placa" style="top:868px;font-size:92px">TU CEREBRO TAMBIÉN<br><span class="ac">USA CREATINA</span></div>'),
  peso: nodo(`<div class="chip" style="left:44px;top:140px;width:478px;padding:20px 26px"><span class="n">2 %</span><div class="t">del peso<br>de tu cuerpo</div></div>`),
  energia: nodo(`<div class="chip" style="left:558px;top:140px;width:478px;padding:20px 26px;border-color:rgba(212,255,63,.7)"><span class="n">20 %</span><div class="t">de tu<br>energía</div></div>`),
  recarga: nodo(`<div class="placa" style="top:170px;font-size:100px">RECARGA <span class="ac">RÁPIDA</span>
    <svg style="vertical-align:-6px;margin-left:8px" width="56" height="84" viewBox="0 0 96 140"><path d="M58 4L12 80h30l-8 56 50-82H52z" fill="#D4FF3F" stroke="#0B0B0B" stroke-width="6" stroke-linejoin="round"/></svg></div>`),
  fuente1: nodo('<div class="fuente" style="top:1452px">Fuentes: Raichle y Gusnard, 2002, PNAS 99:10237; Andres et al., 2008, Brain Res Bull 76:329.</div>'),
  letras: nodo(`<div style="position:absolute;left:50%;top:170px;margin-left:-415px;width:830px;display:flex;gap:10px">${[...'MEMORIA'].map((l) => `
    <div class="casilla bc" style="width:110px;height:120px;border-radius:8px;background:#F4F1E8;border:4px solid #0B0B0B;color:#0B0B0B;font-size:96px;line-height:120px;text-align:center;
      box-shadow:0 14px 34px rgba(0,0,0,.5)"><span style="display:inline-block">${l}</span></div>`).join('')}</div>`),
  mayores: nodo('<div class="bc" style="position:absolute;left:0;right:0;top:318px;text-align:center;font-size:54px;color:#fff;letter-spacing:.04em;text-shadow:0 4px 18px rgba(0,0,0,.8)">EN ADULTOS MAYORES · ALGUNOS ESTUDIOS</div>'),
  fuente2: nodo('<div class="fuente" style="top:1452px">Fuente: Prokopidis et al., 2023, Nutrition Reviews 81(4):416 (metaanálisis).</div>'),
};
const CASILLAS = [...CE.letras.querySelectorAll('.casilla')];
// producto
const PR = {
  nombre: nodo(`<div class="bc" style="position:absolute;left:50px;top:200px;font-size:84px;line-height:.92;color:#fff">CREATINA<br><span style="color:${ACENTO}">MONOHIDRATADA</span></div>`),
  c1: nodo(`<div class="chip" style="left:44px;top:440px"><span class="n">1</span><div class="t">solo<br>ingrediente</div></div>`),
  c2: nodo(`<div class="chip" style="left:44px;top:620px"><span class="n">99.5 %</span><div class="t">de pureza*</div></div>`),
  c3: nodo(`<div class="chip" style="left:44px;top:800px"><span class="n">60</span><div class="t">porciones<br>de 5 g</div></div>`),
  fuente: nodo('<div class="fuente" style="top:1452px">*Pureza por HPLC, según el certificado de análisis de cada lote.</div>'),
};
// uso
const US = {
  i: ['cuchara', 'vaso', 'dia', 'pesa'].map((k, n) => nodo(`<div class="chip" style="left:${n % 2 ? 556 : 50}px;top:${n < 2 ? 925 : 1060}px;width:474px;padding:22px 26px">${ICONO[k].replace(/width="64" height="64"/, 'width="78" height="78"')}
    <div class="t" style="font-size:44px;font-weight:700">${['5 gramos', 'En agua', '1 vez al día', 'Con ejercicio'][n]}</div></div>`)),
  alerta: nodo(`<div class="chip" style="left:50px;right:50px;top:930px;white-space:normal;padding:30px 34px;gap:28px;align-items:center">${ICONO.alerta}
    <div class="t" style="font-size:44px;line-height:1.22">Si tienes alguna enfermedad o tomas medicamentos, <b style="color:${ACENTO}">consulta a tu médico.</b></div></div>`),
};
// remate y tarjeta final
const RE = {
  globo: nodo(`<div style="position:absolute;left:560px;top:180px;padding:18px 28px 16px;border-radius:30px;background:#fff;color:#0B0B0B;font-family:Inter;font-weight:700;font-size:40px;
    white-space:nowrap;box-shadow:0 16px 40px rgba(0,0,0,.45);transform-origin:70% 100%">¿Ya comiste, mijo?
    <div style="position:absolute;left:70%;bottom:-22px;width:0;height:0;border-left:16px solid transparent;border-right:16px solid transparent;border-top:26px solid #fff"></div></div>`),
  logo: nodo('<img src="../../marca/logo-cm-nutrition.svg" style="position:absolute;left:50%;top:240px;width:600px;margin-left:-300px">'),
  lema: nodo('<div class="bc" style="position:absolute;left:0;right:0;top:470px;text-align:center;font-size:64px;color:#fff;letter-spacing:.04em">CREATINA MONOHIDRATADA · 300 <span style="text-transform:none">g</span></div>'),
};
// subtítulos y leyenda
const SUBS = nodo('<div id="subs"></div>');
const LEY = nodo(`<div id="leyenda"><b>SUPLEMENTO ALIMENTICIO.</b> Este producto no es un medicamento. El consumo de este producto es responsabilidad de quien lo recomienda y de quien lo usa.</div>`);

// Bloques de subtítulos: hasta 3 palabras, cortando en pausas y signos.
const BLOQUES = [];
{
  let b = null;
  const LISTA = [];
  PAL.forEach((p, i) => { const q = LISTA.at(-1);
    if (q && q.w === 'CM') { LISTA[LISTA.length - 1] = { ...q, w: q.w + ' ' + p.w, t1: p.t1 }; return; }
    LISTA.push({ ...p }); });
  LISTA.forEach((p, i) => {
    const prev = LISTA[i - 1];
    if (p.w === 'Creatina' && p.escena === 'producto') { b = { esc: p.escena, pal: [] }; BLOQUES.push(b); b.pal.push(p); return; }
    const corta = !b || p.escena !== b.esc || b.pal.length >= 3 || /[.,:;?!…]$/.test(prev.w) || p.t0 - prev.t1 > 0.3;
    if (corta) { b = { esc: p.escena, pal: [] }; BLOQUES.push(b); }
    b.pal.push(p);
  });
  BLOQUES.forEach((b, i) => { b.t0 = b.pal[0].t0 - 0.04; b.t1 = Math.min(BLOQUES[i + 1] ? BLOQUES[i + 1].pal[0].t0 - 0.04 : 1e9, b.pal.at(-1).t1 + 0.45); });
}
let bloqueActual = -1;
function subtitulos(t) {
  const e = escenaEn(t);
  let k = (e === 'gancho' || t > FINAL || (e === 'cerebro' && t < CER1())) ? -1 : BLOQUES.findIndex((b) => t >= b.t0 && t < b.t1);
  if (k >= 0 && e === 'cerebro' && BLOQUES[k].pal[0].t0 < CER1()) k = -1;   // la frase del chiste no se arrastra al corte
  if (k !== bloqueActual) {
    bloqueActual = k;
    SUBS.innerHTML = k < 0 ? '' : `<div class="linea">${BLOQUES[k].pal.map((p, j) => `<span data-j="${j}">${p.w.replace(/^[¿¡]+/, '').replace(/[?!,.:;…]+$/, '')}</span>`).join(' ')}</div>`;
  }
  ver(SUBS, k < 0 ? 0 : 1, null);
  if (k < 0) return;
  const b = BLOQUES[k], linea = SUBS.firstChild, x = r(t, b.t0, b.t0 + 0.12);
  linea.style.transform = `scale(${lerp(0.82, 1, back(x)).toFixed(3)})`;
  linea.querySelectorAll('span').forEach((s, j) => s.classList.toggle('on', t >= b.pal[j].t0 && (j === b.pal.length - 1 || t < b.pal[j + 1].t0)));
}

// ---------- 3D ----------
let F1 = null, F2 = null;
const glCanvas = document.getElementById('gl'), gl2Canvas = document.getElementById('gl2');
function camara(f, pos, mira) { f.camara.position.set(...pos); f.camara.lookAt(...mira); }
const mezcla = (a, b, x) => a.map((v, i) => lerp(v, b[i], x));
// El frasco gira siempre, como en una tornamesa, para que se vean las dos etiquetas (una vuelta cada 8.4 s).
// El giro es continuo del producto al uso; la etiqueta del frente mira a la cámara cuando la voz dice «CM Nutrition».
const GIRO = -0.75;   // rad/s (negativo: la etiqueta pasa de derecha a izquierda y se lee de inicio a fin)
const giro = (t) => GIRO * (t - P('producto', 'cm'));
function estudio3D(t) {
  const lt = t - INI.producto, f = F1;
  const a = eo(r(lt, 0, 2.0)), u = eio(r(t, INI.uso - 0.1, INI.uso + 1.0));
  // entra girando más rápido y se asienta en la velocidad de la tornamesa
  f.frasco.rotation.y = giro(t) + 2.4 * (1 - eo(r(lt, 0, 1.8)));
  f.escena.environmentRotation.y = lerp(-1.5, 0.25, eio(r(lt, 0, 2.6))) + 0.12 * Math.sin(lt * 0.35);
  // producto: frasco a la derecha, textos a la izquierda · uso: frasco arriba al centro, íconos abajo
  const pA = mezcla([9, 7, 24], [0, 10, 70], a), mA = mezcla([0, 6.2, 0], [-3.6, 0.6, 0], a);
  pA[2] -= lerp(0, 4.5, r(lt, 2, 8));
  const pB = [2.5, 11, 64 - lerp(0, 4, r(t, INI.uso, FIN.uso))], mB = [0, -2.6, 0];
  camara(f, mezcla(pA, pB, u), mezcla(mA, mB, u));
  f.render();
}
function frascoFinal(t) {
  const f = F2, k = eo(r(t, FINAL + 0.15, FINAL + 0.95));
  f.frasco.position.y = lerp(-11, 0, k);
  f.frasco.rotation.y = GIRO * (t - FINAL - 1.0) + 1.6 * (1 - k);
  f.escena.environmentRotation.y = lerp(-1, 0.3, k);
  camara(f, [0, 12, 72], [0, 2.3, 0]);
  f.render();
}

// ---------- partículas y grano ----------
const fx = document.getElementById('fx').getContext('2d');
const rnd = azar(7), CHISPAS = Array.from({ length: 160 }, () => ({ x: rnd() * W, y: rnd() * H, v: 60 + rnd() * 160, s: 2 + rnd() * 5, f: rnd() * 6.28 }));
const POLVO = Array.from({ length: 110 }, () => ({ x: rnd() * W, y: rnd() * H, vx: -8 + rnd() * 16, vy: -14 - rnd() * 20, s: 0.8 + rnd() * 2.6, a: 0.25 + rnd() * 0.6, f: rnd() * 6.28 }));
function particulas(t) {
  fx.clearRect(0, 0, W, H);
  const e = escenaEn(t);
  fx.save(); fx.globalCompositeOperation = 'lighter';
  if (e === 'bateria') {
    const lt = t - INI.bateria;
    for (const p of CHISPAS) {
      const y = ((p.y - p.v * lt) % H + H) % H, x = (p.x + 0.35 * p.v * lt) % W, a = 0.5 + 0.5 * Math.sin(p.f + lt * 3);
      const g = fx.createRadialGradient(x, y, 0, x, y, p.s * 3); g.addColorStop(0, `rgba(230,255,140,${0.9 * a})`); g.addColorStop(1, 'rgba(212,255,63,0)');
      fx.fillStyle = g; fx.fillRect(x - p.s * 3, y - p.s * 3, p.s * 6, p.s * 6);
    }
  }
  if (e === 'cerebro' && t >= RECARGA() - 0.1 && t < CER2()) {
    const lt = t - RECARGA(), k = r(t, RECARGA() - 0.1, RECARGA() + 0.3);
    for (const p of CHISPAS) {
      const y = ((p.y - p.v * lt) % H + H) % H, x = (p.x + 0.35 * p.v * lt) % W, a = (0.5 + 0.5 * Math.sin(p.f + lt * 3)) * k;
      const g = fx.createRadialGradient(x, y, 0, x, y, p.s * 3); g.addColorStop(0, `rgba(230,255,140,${0.9 * a})`); g.addColorStop(1, 'rgba(212,255,63,0)');
      fx.fillStyle = g; fx.fillRect(x - p.s * 3, y - p.s * 3, p.s * 6, p.s * 6);
    }
  }
  if (ES3D(e)) {
    const lt = t - INI.producto;
    for (const p of POLVO) {
      const x = ((p.x + p.vx * lt + 18 * Math.sin(p.f + lt * 0.6)) % W + W) % W, y = ((p.y + p.vy * lt) % H + H) % H;
      fx.fillStyle = `rgba(255,255,255,${p.a * 0.55})`; fx.beginPath(); fx.arc(x, y, p.s, 0, 6.283); fx.fill();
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
const destello = document.getElementById('destello'), escenaEl = document.getElementById('escena');
const GOLPES = [];   // [tiempo, fuerza] sacudidas de cámara

async function renderFrame(t) {
  t = Math.min(t, DUR - 1e-3);
  const e = escenaEn(t), lat = enLatigo(t);
  // fondo fotográfico (si hay barrido en curso antes del corte, se pinta como transición)
  if (lat) {
    const i = ORDEN.indexOf(lat), prev = ORDEN[i - 1], tc = INI[lat], x = r(t, tc - 0.13, tc + 0.13), b = 22 * Math.sin(Math.PI * x);
    foto.setTransform(1, 0, 0, 1, 0, 0); foto.fillStyle = '#050506'; foto.fillRect(0, 0, W, H);
    foto.save(); foto.translate(-W * eio(x), 0); foto.filter = `blur(${b}px)`; await PINTA[prev](foto, t, t - INI[prev]); foto.restore();
    foto.save(); foto.translate(W * (1 - eio(x)), 0); await PINTA[lat](foto, t, t - tc); foto.restore();
  } else await pintarFoto(foto, t);

  // 3D
  const v3 = ES3D(e);
  glCanvas.style.visibility = v3 ? 'visible' : 'hidden';
  if (v3) estudio3D(t);
  const vf = t >= FINAL;
  gl2Canvas.style.visibility = vf ? 'visible' : 'hidden';
  if (vf) frascoFinal(t);

  // destellos en los cortes
  let fl = 0;
  for (const k of ORDEN) if (TRANS[k] === 'destello') fl = Math.max(fl, 1 - Math.abs(t - INI[k]) / 0.14);
  fl = Math.max(fl, 0.8 * (1 - Math.abs(t - P('enemigo', 'enemigo:')) / 0.12), HAY_CEREBRO ? 0.7 * (1 - Math.abs(t - CER1()) / 0.12) : 0);
  ver(destello, cl(fl) * 0.85, null);
  destello.style.background = Math.abs(t - P('enemigo', 'enemigo:')) < 0.15 ? '#FF3B30' : '#fff';

  // sacudida
  let sx = 0, sy = 0;
  for (const [tg, k] of GOLPES) { const u = t - tg; if (u >= 0 && u < 0.35) { const a = k * Math.exp(-u * 12); sx += a * Math.sin(u * 95); sy += a * Math.cos(u * 77); } }
  escenaEl.style.transform = sx || sy ? `translate(${sx.toFixed(1)}px,${sy.toFixed(1)}px) scale(1.02)` : '';

  textos(t, e);
  subtitulos(t);
  particulas(t);
  grano.putImageData(RUIDO[Math.floor(t * 30) % 4], 0, 0);
}

function textos(t, e) {
  const tx = (o, s, extra = '') => `translateX(-50%) ${extra} scale(${s.toFixed(3)})`;
  // gancho
  { const a = entra(t, -0.12, { desde: 1.22, d: 0.3, sale: INI.broma - 0.14, ds: 0.12 }); ver(G.titulo, a.o, tx(a.o, a.s, 'rotate(-2deg)')); }
  { const a = entra(t, TAG_FIS(), { sale: INI.broma - 0.14, ds: 0.12 }); ver(G.fisico, a.o, `scale(${a.s}) rotate(-3deg)`); }
  { const a = entra(t, TAG_ABU(), { sale: INI.broma - 0.14, ds: 0.12 }); ver(G.abue, a.o, `scale(${a.s}) rotate(2deg)`); }
  // broma
  { const a = entra(t, P('broma', 'coman') - 0.1, { sale: FIN.broma - 0.05, ds: 0.1 }); ver(B.titulo, a.o, tx(a.o, a.s)); }
  { const a = entra(t, P1('broma', 'horas.') + 0.05, { desde: 2.4, d: 0.2, sale: FIN.broma - 0.05, ds: 0.1 }); ver(B.sello, a.o, `rotate(-9deg) scale(${a.s})`); }
  // enemigo
  { const a = entra(t, P('enemigo', 'el') - 0.05, { sale: FIN.enemigo, ds: 0.1 }); ver(EN.uno, a.o, tx(a.o, a.s)); }
  { const a = entra(t, P('enemigo', 'perder') - 0.05, { desde: 1.6, d: 0.22, sale: FIN.enemigo, ds: 0.1 });
    const g = Math.sin(t * 90) * 6 * (1 - a.x); ver(EN.dos, a.o, `translateX(${g.toFixed(1)}px) scale(${a.s})`); }
  // dato
  const corte = P('dato', 'y') - 0.12;
  { const a = entra(t, P('dato', 'desde') - 0.05, { sale: corte - 0.1, ds: 0.15 }); ver(D.desde, a.o, `scale(${a.s})`); }
  { const a = entra(t, P('dato', '3') - 0.05, { desde: 1.5, sale: corte - 0.1, ds: 0.15 }); ver(D.num, a.o, `scale(${a.s})`); }
  { const a = entra(t, P('dato', 'musculo') - 0.1, { sale: corte - 0.1, ds: 0.15 }); ver(D.sub, a.o, `scale(${a.s})`); }
  { const a = entra(t, P('dato', 'perdemos'), { desde: 1, d: 0.3, sale: corte - 0.1, ds: 0.15 }); ver(D.barras, a.o, null);
    BARRAS.forEach((b, i) => { const k = eo(r(t, P('dato', 'perdemos') + i * 0.28, P('dato', 'perdemos') + i * 0.28 + 0.5)); b.style.height = (340 * Math.pow(0.96, i) * k).toFixed(1) + 'px'; }); }
  { const a = entra(t, P('dato', 'escaleras') - 0.1, { sale: FIN.dato - 0.1, ds: 0.12 }); ver(D.esc, a.o, `rotate(-3deg) scale(${a.s})`); }
  { const a = entra(t, P('dato', 'mandado.') - 0.12, { sale: FIN.dato - 0.1, ds: 0.12 }); ver(D.man, a.o, `rotate(2deg) scale(${a.s})`); }
  ver(D.fuente, r(t, INI.dato + 0.3, INI.dato + 0.6) * (1 - r(t, FIN.dato - 0.2, FIN.dato)), null);
  // fuerza
  { const a = entra(t, P('fuerza', 'necesitan'), { sale: FIN.fuerza - 0.05, ds: 0.1 }); ver(FU.pesas, a.o, `scale(${a.s}) rotate(-3deg)`); }
  { const a = entra(t, P('fuerza', 'lo'), { sale: FIN.fuerza - 0.05, ds: 0.1 }); ver(FU.ligas, a.o, `scale(${a.s}) rotate(2deg)`); }
  { const a = entra(t, P('fuerza', 'ejercicios') - 0.05, { desde: 1.6, sale: FIN.fuerza - 0.05, ds: 0.1 }); ver(FU.titulo, a.o, tx(a.o, a.s)); }
  // batería
  const bat = P('bateria', 'batería') - 0.25;
  { const a = entra(t, P('bateria', 'creatina:') - 0.08, { desde: 1.4, d: 0.3, sale: bat - 0.2, ds: 0.25 }); ver(BA.titulo, a.o, `scale(${a.s})`);
    ver(BA.raya, a.o, `scaleX(${eo(r(t, P('bateria', 'creatina:') + 0.15, P('bateria', 'creatina:') + 0.5)).toFixed(3)})`); }
  { const a = entra(t, P('bateria', 'produce') - 0.1, { sale: bat - 0.2, ds: 0.25 }); ver(BA.produce, a.o, tx(a.o, a.s)); }
  { const a = entra(t, P('bateria', 'guarda') - 0.05, { sale: bat - 0.2, ds: 0.25 }); ver(BA.guarda, a.o, tx(a.o, a.s)); }
  { const a = entra(t, bat + 0.1, { desde: 0.6, d: 0.4, sale: FIN.bateria - 0.05, ds: 0.1 }); ver(BA.pila, a.o, `scale(${a.s})`);
    LLENO.style.width = (100 * eio(r(t, bat + 0.3, P1('bateria', 'rápida.') + 0.1))).toFixed(1) + '%'; }
  { const a = entra(t, P('bateria', 'energía') - 0.05, { sale: FIN.bateria - 0.05, ds: 0.1 }); ver(BA.energia, a.o, tx(a.o, a.s)); }
  ver(BA.fuente, r(t, P('bateria', 'guarda'), P('bateria', 'guarda') + 0.3) * (1 - r(t, FIN.bateria - 0.2, FIN.bateria)), null);
  // mayores
  { const a = entra(t, P('mayores', 'adultos') - 0.1, { desde: 0.9, d: 0.35, sale: FIN.mayores - 0.1, ds: 0.12 }); ver(MA.tarjeta, a.o, `translateY(${(40 * (1 - eo(a.x))).toFixed(1)}px) scale(${a.s})`);
    ver(MA1, r(t, P('mayores', 'sumarle') - 0.1, P('mayores', 'sumarle') + 0.2), `translateX(${(30 * (1 - eo(r(t, P('mayores', 'sumarle') - 0.1, P('mayores', 'sumarle') + 0.3)))).toFixed(1)}px)`);
    ver(MA2, r(t, P('mayores', 'poco') - 0.1, P('mayores', 'poco') + 0.2), `translateX(${(30 * (1 - eo(r(t, P('mayores', 'poco') - 0.1, P('mayores', 'poco') + 0.3)))).toFixed(1)}px)`); }
  ver(MA.fuente, r(t, P('mayores', 'adultos'), P('mayores', 'adultos') + 0.3) * (1 - r(t, FIN.mayores - 0.2, FIN.mayores)), null);
  // entrenan: tres series; la energía baja en cada serie y se recarga entre series (ilustrativo)
  { const a = entra(t, P('entrenan', 'esfuerzos') - 0.08, { sale: FIN.entrenan - 0.05, ds: 0.1 }); ver(ET.titulo, a.o, tx(a.o, a.s));
    const s0 = P('entrenan', 'si') - 0.1, s = [s0, P('entrenan', 'esfuerzos'), P('entrenan', 'repiten.')], fin = FIN.entrenan;
    const o = r(t, s0, s0 + 0.25) * (1 - r(t, fin - 0.15, fin)); ver(ET.series, o, null); ver(ET.barra, o, null);
    let nivel = 1, activa = -1;
    s.forEach((t0, i) => { const t1 = (s[i + 1] ?? fin) - 0.05, mitad = t0 + (t1 - t0) * 0.55;
      if (t >= t0) { activa = i; nivel = t < mitad ? 1 - 0.75 * eio(r(t, t0, mitad)) : 0.25 + 0.75 * eio(r(t, mitad, t1)); } });
    SERIES.forEach((el, i) => { const on = i === activa, hecha = i < activa;
      el.style.background = on ? ACENTO : hecha ? 'rgba(212,255,63,.18)' : 'rgba(0,0,0,.55)'; el.style.color = on ? '#0B0B0B' : hecha ? ACENTO : 'rgba(255,255,255,.55)';
      el.style.borderColor = on || hecha ? ACENTO : 'rgba(255,255,255,.35)'; });
    ENER.style.width = (100 * nivel).toFixed(1) + '%'; }
  ver(ET.fuente, r(t, INI.entrenan + 0.3, INI.entrenan + 0.6) * (1 - r(t, FIN.entrenan - 0.2, FIN.entrenan)), null);
  // cerebro
  if (HAY_CEREBRO) {
  const c1 = CER1(), c2 = CER2(), rec = RECARGA();
  { const a = entra(t, INI.cerebro + 0.2, { sale: c1 - 0.12, ds: 0.12 }); ver(CE.cuenta, a.o, `scale(${a.s}) rotate(-3deg)`); }
  { const a = entra(t, INI.cerebro + 0.55, { sale: c1 - 0.12, ds: 0.12 }); ver(CE.lentes, a.o, `scale(${a.s}) rotate(2deg)`); }
  { const a = entra(t, P('cerebro', 'tu') - 0.08, { desde: 1.3, d: 0.3, sale: c1 - 0.12, ds: 0.12 }); ver(CE.titulo, a.o, tx(a.o, a.s)); }
  { const a = entra(t, P('cerebro', '2') - 0.1, { desde: 0.7, sale: rec - 0.15, ds: 0.15 }); ver(CE.peso, a.o, `scale(${a.s})`); }
  { const a = entra(t, P('cerebro', '20') - 0.1, { desde: 0.6, sale: rec - 0.15, ds: 0.15 }); ver(CE.energia, a.o, `scale(${a.s})`); }
  { const a = entra(t, rec, { desde: 1.4, sale: c2 - 0.12, ds: 0.12 }); ver(CE.recarga, a.o, tx(a.o, a.s)); }
  ver(CE.fuente1, r(t, c1 + 0.3, c1 + 0.6) * (1 - r(t, c2 - 0.2, c2)), null);
  { const fin = FIN.cerebro - 0.05, a = entra(t, c2 + 0.12, { desde: 0.8, d: 0.3, sale: fin, ds: 0.1 }); ver(CE.letras, a.o, `scale(${a.s})`);
    const l0 = P('cerebro', 'encontraron'), l1 = P1('cerebro', 'memoria.') - 0.15;
    CASILLAS.forEach((el, i) => { const ti = l0 + (l1 - l0) * i / 7, x = r(t, ti, ti + 0.18), lista = t >= l1 + 0.05;
      const span = el.firstChild; span.style.opacity = x.toFixed(2); span.style.transform = `scale(${lerp(1.6, 1, back(x)).toFixed(3)})`;
      el.style.background = lista ? ACENTO : '#F4F1E8'; }); }
  { const a = entra(t, P('cerebro', 'adultos') - 0.1, { desde: 0.9, sale: FIN.cerebro - 0.05, ds: 0.1 }); ver(CE.mayores, a.o, `scale(${a.s})`); }
  ver(CE.fuente2, r(t, c2 + 0.3, c2 + 0.6) * (1 - r(t, FIN.cerebro - 0.2, FIN.cerebro)), null);
  }
  // producto
  { const a = entra(t, P('producto', 'creatina') - 0.05, { desde: 1.2, sale: INI.uso - 0.15, ds: 0.2 }); ver(PR.nombre, a.o, `scale(${a.s})`); }
  { const a = entra(t, P('producto', 'solo') - 0.1, { desde: 0.8, sale: INI.uso - 0.15, ds: 0.2 }); ver(PR.c1, a.o, `translateX(${(-60 * (1 - eo(a.x))).toFixed(1)}px) scale(${a.s})`); }
  { const a = entra(t, P('producto', '99.5') - 0.1, { desde: 0.8, sale: INI.uso - 0.15, ds: 0.2 }); ver(PR.c2, a.o, `translateX(${(-60 * (1 - eo(a.x))).toFixed(1)}px) scale(${a.s})`); }
  { const a = entra(t, P('producto', 'pureza.') + 0.15, { desde: 0.8, sale: INI.uso - 0.15, ds: 0.2 }); ver(PR.c3, a.o, `translateX(${(-60 * (1 - eo(a.x))).toFixed(1)}px) scale(${a.s})`); }
  ver(PR.fuente, r(t, P('producto', '99.5'), P('producto', '99.5') + 0.3) * (1 - r(t, INI.uso - 0.2, INI.uso)), null);
  // uso
  const alerta = P('uso', 'alguna') - 0.25;
  [P('uso', '5'), P('uso', 'agua'), P('uso', 'dia,'), P('uso', 'ejercicio.')].forEach((t0, n) => {
    const a = entra(t, t0 - 0.08, { desde: 0.7, sale: alerta - 0.15, ds: 0.2 }); ver(US.i[n], a.o, `scale(${a.s})`); });
  { const a = entra(t, alerta, { desde: 0.85, sale: FIN.uso - 0.05, ds: 0.1 }); ver(US.alerta, a.o, `scale(${a.s})`); }
  // remate
  { const a = entra(t, P('remate', 'abuelita:') - 0.1, { desde: 0.3, d: 0.3, sale: FINAL, ds: 0.25 }); ver(RE.globo, a.o, `scale(${a.s}) rotate(-3deg)`); }
  { const a = entra(t, FINAL + 0.25, { desde: 0.85, d: 0.45 }); ver(RE.logo, a.o, `scale(${a.s})`); }
  { const a = entra(t, FINAL + 0.6, { desde: 1.1, d: 0.35 }); ver(RE.lema, a.o, `scale(${a.s})`); }
  // leyenda obligatoria: desde el producto hasta el final (más de ¼ del anuncio)
  ver(LEY, r(t, INI.producto, INI.producto + 0.3), null);
  SUBS.style.top = '1200px';
}

// ---------- arranque ----------
(async () => {
  try {
    await document.fonts.ready;
    const fuentes = ['800 40px "Barlow Condensed"', '700 40px "Barlow Condensed"', '400 20px Inter', '600 20px Inter', '700 20px Inter'];
    await Promise.all(fuentes.map((f) => document.fonts.load(f)));
    await Promise.all(Object.entries(FOTOS).map(async ([k, f]) => { IMG[k] = await cargar('../ia/' + f); }));
    // ¿hay cuadros del clip final? (preparar.sh los extrae; si no, se usa la foto fija)
    try { const c = (await import('./cuadros/cuenta.js')).default; for (const k in c) CLIPS[k].n = c[k]; } catch { CLIPS.I.n = 0; console.warn('faltan los cuadros de los clips: correr preparar.sh'); }
    F1 = await crearFrasco3D(THREE, { canvas: glCanvas, base: '../../marca/', fondo: true });
    F2 = await crearFrasco3D(THREE, { canvas: gl2Canvas, base: '../../marca/', fondo: false });
    GOLPES.push([P('enemigo', 'enemigo:'), 16], [P1('broma', 'horas.') + 0.1, 12], [P('fuerza', 'ejercicios'), 8], [P('enemigo', 'perder'), 10], [P('dato', '3'), 6]);
    if (HAY_CEREBRO) GOLPES.push([RECARGA(), 7]);
    window.renderFrame = renderFrame;
    await renderFrame(0);
    window.READY = true;
  } catch (err) { console.error('error al iniciar: ' + (err && err.stack || err)); }
})();
