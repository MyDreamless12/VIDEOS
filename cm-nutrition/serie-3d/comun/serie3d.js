// Une el motor de la serie de creatina (titulares, subtítulos, etiquetas, chips, transiciones, logo, leyenda y efectos) con
// el motor 3D. Cada escena tiene su propio canvas; M.pinta3D(ctx, t, capas, op) dibuja ahí el 3D de ese cuadro.
// Calidad por URL: ?n=12 (tomas por cuadro) y ?w=1080 (ancho del 3D); para pruebas rápidas, ?n=4&w=540.
import { Motor, THREE, MARCA } from '../../serie-creatina/comun/motor.js';
import { crearMotor } from './motor3d.js';
import { modelos, cargarRecursos, LIMA } from './modelos.js';
export * from '../../serie-creatina/comun/motor.js';
export { LIMA as LIMA3, ROJO as ROJO3, azar as az } from './modelos.js';

const Q = new URLSearchParams(location.search), N = +(Q.get('n') || 12), ANCHO = +(Q.get('w') || 1080);
export class Motor3D extends Motor {
  async cargar3D() {
    await super.cargar3D();                                                  // frasco y molécula de la serie (para el cierre con pedestal)
    this.gl3 = document.createElement('canvas');
    this.m3 = crearMotor(THREE, { canvas: this.gl3, W: ANCHO, H: Math.round(ANCHO * 16 / 9), N });
    this.rec = await cargarRecursos(THREE, this.m3, MARCA); this.envs = {};
  }
  // «ya: t» → el titular completo entra de golpe en t, sin esperar a que la voz diga cada palabra (para el gancho)
  titular(padre, esc, lineas, o = {}) {
    if (o.ya == null) return super.titular(padre, esc, lineas, o);
    const E = this.ESC[esc], pal = E.pal; let i = 0; E.pal = lineas.flatMap((l) => (l.txt || l).split(' ')).map((w) => ({ w, t0: o.ya + .06 * i++ }));
    const f = super.titular(padre, esc, lineas, { ...o, desde: -1 }); E.pal = pal; return f;
  }
  // juego de piezas para una escena 3D
  piezas() { return { THREE, M: this.m3, G: modelos(THREE, this.m3, this.rec), env: (k) => this.ambienteCM(k) }; }
  // ambientes de la marca: estudio negro con paneles blancos y contraluz lima, plata o rojo
  ambienteCM(k = 'lima') {
    const col = { lima: LIMA, plata: 0xe6edf5, rojo: 0xff3b30 }[k], m = k === 'plata' ? 2.2 : 3;
    return this.envs[k] ||= this.m3.ambiente([[24, 12, 0xffffff, 2.1, [0, 30, 10]], [7, 34, 0xffffff, 3.2, [-25, 8, 14]], [4, 34, 0xffffff, 2.2, [26, 8, 12]], [9, 30, col, m, [22, 6, -18]], [9, 30, col, m, [-22, 6, -18]], [40, 16, col, .5, [0, -14, 10]]], k === 'rojo' ? 0x2a1416 : 0x24282d, 0x0a0b0c);
  }
  // capas: [{ E, actualiza(tt) }]; se copia al canvas 2D de la escena
  pinta3D(ctx, t, capas, op = {}) { this.m3.cuadro(t, capas, { expo: 1.25, vin: .25, ...op }); ctx.drawImage(this.gl3, 0, 0, 1080, 1920); }
}

// escenario negro de la serie en 3D: piso y muro con la retícula, brillo del color del tema y pedestal con aros de neón
export function foro(C, s, { tema = 'lima', muro = -13, pedestal = null, brillo = .55, yB = 5, piso = true } = {}) {
  const { G, THREE } = C, col = { lima: LIMA, plata: 0xdfe6ee, rojo: 0xff3b30 }[tema], r = {};
  const ret = (rep) => G.textura(600, 600, (g, w, h) => { g.fillStyle = '#0d0e11'; g.fillRect(0, 0, w, h); for (let i = 0; i <= 600; i += 60) { const f = i % 300 === 0; g.fillStyle = f ? '#26292f' : '#16181c'; g.fillRect(i - 1, 0, f ? 3 : 2, 600); g.fillRect(0, i - 1, 600, f ? 3 : 2); } }, rep);
  if (piso) { const p = G.malla(new THREE.PlaneGeometry(90, 60), G.std(0xffffff, .34, .1, { map: ret([18, 12]) }), 0, 0, 0, s, false); p.rotation.x = -Math.PI / 2; p.receiveShadow = true; r.piso = p; }
  const m = G.malla(new THREE.PlaneGeometry(90, 60), G.std(0xffffff, .8, 0, { map: ret([18, 12]) }), 0, 26, muro, s, false); m.receiveShadow = true;
  const rad = G.textura(256, 256, (g) => { const d = g.createRadialGradient(128, 128, 0, 128, 128, 128); d.addColorStop(0, 'rgba(255,255,255,1)'); d.addColorStop(.4, 'rgba(255,255,255,.34)'); d.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = '#000'; g.fillRect(0, 0, 256, 256); g.fillStyle = d; g.fillRect(0, 0, 256, 256); });
  r.glow = G.malla(new THREE.PlaneGeometry(26, 30), new THREE.MeshBasicMaterial({ map: rad, color: new THREE.Color(col).multiplyScalar(brillo), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, fog: false }), 0, yB, muro + .1, s, false);
  if (pedestal) { const [R, h = .5, x = 0, z = 0] = pedestal, g = G.grupo(s, x, 0, z); G.malla(G.cil(R, R + .12, h, 96), G.std(0x101215, .26, .5), 0, h / 2, 0, g); G.malla(G.toro(R - .02, .05, 96), G.std(0xd5dbe2, .2, 1), 0, h, 0, g).rotation.x = Math.PI / 2;
    r.neon = G.luz(col, 2.6); G.malla(G.toro(R + .2, .06, 96), r.neon, 0, .08, 0, g, false).rotation.x = Math.PI / 2; G.malla(G.toro(R - .35, .03, 96), r.neon, 0, h + .01, 0, g, false).rotation.x = Math.PI / 2; r.ped = g; }
  return r;
}
