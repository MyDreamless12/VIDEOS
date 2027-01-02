// Escenas 1 a 3: los dos elevadores. La cabina se queda quieta y lo que se mueve es el edificio (así las sombras no tiemblan).
import { LIMA3 as LIMA, ROJO3 as ROJO } from '../../comun/serie3d.js';

export const integra = (v, t0, t1, n = 240) => { const m = Math.ceil((t1 - t0) * n) + 2, T = new Float32Array(m); let s = 0; for (let i = 0; i < m; i++) { T[i] = s; s += v(t0 + i / n) / n; } return (t) => { const u = Math.max(0, Math.min(m - 1.001, (t - t0) * n)), i = Math.floor(u); return T[i] + (T[i + 1] - T[i]) * (u - i); }; };
const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ss = (a, b, t) => { const u = lim((t - a) / (b - a)); return u * u * (3 - 2 * u); }, mz = (a, b, u) => a + (b - a) * u;

// ---------- ayunas: pozo negro con aros de luz lima; arriba se vuelve rojo (la sangre) ----------
export function pozoAyunas(C, { Y, rojoDesde = 1e9, frente = 0 }) {
  const { THREE, M, G } = C; const env = C.env('lima');
  const E = M.escena({ fondo: 0x0a0d04, niebla: [0x1c2608, 24, 78], env, kEnv: .9, sol: 0xffffff, kSol: 2.5, posSol: [5, 9, 9], domo: 0xe6ffb0, kDomo: 1.3, radio: 8, centro: [0, 2.6, 0], panel: 1.6, fov: 30, lente: .05, foco: 24 }), s = E.escena;
  const cab = G.cabina(s, LIMA, { cuerpo: 0xc9cfd7 }), fr = G.frasco(cab.g, 0, .05, .1, .31); cab.puertas(0);
  const tex = (r) => G.textura(1024, 1024, (g, w, h) => { g.fillStyle = r ? '#5a0a0e' : '#14171b'; g.fillRect(0, 0, w, h); for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { const x = i * 512, y = j * 512; g.fillStyle = r ? (i ^ j ? '#7a1015' : '#4c070b') : (i ^ j ? '#1e2227' : '#15181c'); g.fillRect(x + 10, y + 10, 492, 492); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(x, y, 512, 8); g.fillRect(x, y, 8, 512); g.fillStyle = 'rgba(255,255,255,.28)'; for (const [a, b] of [[34, 34], [478, 34], [34, 478], [478, 478]]) { g.beginPath(); g.arc(x + a, y + b, 9, 0, 7); g.fill(); } } }, [1, 8]);
  const tA = tex(false), tR = tex(true), mA = G.std(0xffffff, .55, .1, { map: tA }), muros = [];
  for (const [x, z, ry, w] of [[0, -4.2, 0, 12], [-6, 1, Math.PI / 2, 12], [6, 1, -Math.PI / 2, 12]]) { const p = G.malla(new THREE.PlaneGeometry(w, 96), mA, x, 20, z, s, false); p.rotation.y = ry; p.receiveShadow = true; muros.push(p); }
  // aros de luz: marco en U alrededor del pozo
  const fm = new THREE.Shape(); [[-5.9, 6], [-5.9, -5.2], [5.9, -5.2], [5.9, 6], [5.62, 6], [5.62, -4.92], [-5.62, -4.92], [-5.62, 6]].forEach((p, i) => i ? fm.lineTo(...p) : fm.moveTo(...p)); fm.closePath();       // abierto al frente para no tapar la cabina
  const ga = new THREE.ExtrudeGeometry(fm, { depth: .2, bevelEnabled: false }).rotateX(Math.PI / 2).translate(0, 0, 1.1), N = 18, aros = new THREE.InstancedMesh(ga, new THREE.MeshBasicMaterial({ color: 0xffffff }), N); aros.frustumCulled = false; s.add(aros);
  const q = new THREE.Object3D(), cA = new THREE.Color(LIMA).multiplyScalar(2.2), cR = new THREE.Color(0xff3a30).multiplyScalar(2.8), c = new THREE.Color();
  for (const sx of [-1, 1]) G.malla(G.caja(.22, 90, .3, .05), G.std(0xb4bcc6, .25, .95), sx * 3.1, 20, -3.9, s, false);
  // glóbulos rojos que suben por el pozo cuando llega a la sangre
  const gl = G.geo('globulo', () => G.torno([[.001, -.09], [.2, -.1], [.38, -.17], [.5, -.12], [.55, 0], [.5, .12], [.38, .17], [.2, .1], [.001, .09]], 40)), n = 46, rb = new THREE.InstancedMesh(gl, G.std(0xe01a1f, .32, 0, { emissive: 0x5a0206, emissiveIntensity: .8 }), n); rb.castShadow = true; rb.frustumCulled = false; s.add(rb);
  const fA = new THREE.Color(0x1c2608), fR = new THREE.Color(0x5a080c);
  return { E, cab, fr, act(t) {
    const y = Y(t), paso = 5; tA.offset.y = tR.offset.y = (y / 12) % 1;
    const rojo = ss(rojoDesde - 10, rojoDesde + 4, y), m = rojo > .5 ? tR : tA; if (mA.map !== m) { mA.map = m; } s.fog.color.copy(fA).lerp(fR, rojo); s.background.copy(s.fog.color).multiplyScalar(.6); E.sol.color.set(0xffffff).lerp(c.set(0xffb0a0), rojo); E.domo.color.set(0xe6ffb0).lerp(c.set(0xff6a5a), rojo);
    for (let i = 0; i < N; i++) { const k = Math.floor(y / paso) + i - 4, yy = k * paso - y; q.position.set(0, yy, 0); q.rotation.set(0, 0, 0); q.scale.setScalar(1); q.updateMatrix(); aros.setMatrixAt(i, q.matrix); aros.setColorAt(i, k * paso > rojoDesde - 2 ? cR : cA); } aros.instanceMatrix.needsUpdate = aros.instanceColor.needsUpdate = true;
    for (let i = 0; i < n; i++) { const L = 60, yy = ((rojoDesde - 3 + i * .55 * (1 + .3 * G.azar(i, 2)) - y * (.9 + .1 * G.azar(i, 3))) ), a = G.azar(i, 5) * 6.283, r = 3.1 + 2 * G.azar(i, 6); const ang = a + t * .5; q.position.set(Math.cos(ang) * r * 1.15, yy, Math.sin(ang) * r * .7 + .6); q.rotation.set(i + t * 2, i * 2 + t * 1.3, t); q.scale.setScalar(rojoDesde < 1e8 ? .8 + .5 * G.azar(i, 7) : 0); q.updateMatrix(); rb.setMatrixAt(i, q.matrix); } rb.instanceMatrix.needsUpdate = true;
    fr.userData.giro((t - frente) * 1.9);
  } };
}

// ---------- comida: edificio plata con pisos; la cabina se para y se sube la comida ----------
export function pozoComida(C, { Y, puertas, entradas, frente = 0 }) {
  const { THREE, M, G } = C; const env = C.env('plata');
  const E = M.escena({ fondo: 0x0d0f12, niebla: [0x23272d, 26, 70], env, kEnv: .9, sol: 0xffffff, kSol: 2.7, posSol: [-5, 9, 10], domo: 0xdfe8f5, kDomo: 1.5, radio: 8.5, centro: [0, 2.6, 0], panel: 1.8, fov: 30, lente: .05, foco: 24 }), s = E.escena;
  const cab = G.cabina(s, 0xffffff, { cuerpo: 0xe3e8ee }), fr = G.frasco(cab.g, 0, .05, .1, .31);
  cab.tablero.userData.pon('CON PARADAS');
  // piso tipo (se repite cada 9 unidades): muro de ladrillo con hueco, pasillo iluminado y número
  const ladrillo = G.textura(1024, 1024, (g, w, h) => { g.fillStyle = '#3a3f46'; g.fillRect(0, 0, w, h); const H = 64, W2 = 170; for (let j = 0; j < 16; j++) for (let i = -1; i < 7; i++) { const k = G.azar(i + 50, j + 3); g.fillStyle = `rgb(${92 + 34 * k | 0},${98 + 34 * k | 0},${106 + 34 * k | 0})`; g.beginPath(); g.roundRect(i * W2 + (j % 2) * W2 / 2 + 5, j * H + 5, W2 - 10, H - 10, 7); g.fill(); } }, [1, 1]);
  const mLad = G.std(0xffffff, .85, 0, { map: ladrillo }), mLosa = G.std(0xc9cfd7, .6), mPas = G.std(0xd9dee4, .8), marco = G.std(0x0f1114, .4);
  const uv = (w, h) => { const g = new THREE.PlaneGeometry(w, h); g.attributes.uv.array.forEach((v, i, a) => { a[i] = v * (i % 2 ? h : w) / 7; }); return g; };
  const P = []; for (let i = 0; i < 4; i++) { const p = G.grupo(s);
    for (const sx of [-1, 1]) { const m = G.malla(uv(8, 9), mLad, sx * 6.55, 4.5, -2.45, p, false); m.receiveShadow = true; }
    const t = G.malla(uv(5.1, 3.7), mLad, 0, 7.15, -2.45, p, false); t.receiveShadow = true;
    G.malla(G.caja(5.5, .3, .3, .06), marco, 0, 5.35, -2.4, p, false); for (const sx of [-1, 1]) G.malla(G.caja(.26, 5.3, .3, .06), marco, sx * 2.66, 2.65, -2.4, p, false);
    G.malla(G.caja(22, .5, 1.1, .08), mLosa, 0, -.3, -2.1, p); const pf = G.malla(new THREE.PlaneGeometry(9, 9), G.std(0x6b727a, .5), 0, -.03, -6.8, p, false); pf.rotation.x = -Math.PI / 2; pf.receiveShadow = true;
    G.malla(new THREE.PlaneGeometry(12, 9), mPas, 0, 4, -10, p, false); const lamp = G.malla(G.esf(.5, 24), G.luz(0xffffff, 3), 0, 5.6, -7.4, p, false);
    const num = G.letrero('PISO', 2.5, 1.15, { fondo: '#0B0B0B', color: '#fff', redondo: .14, tam: .66 }); num.position.set(4.35, 3.5, -2.36); p.add(num); const num2 = G.letrero('PISO', 2.5, 1.15, { fondo: '#0B0B0B', color: '#fff', redondo: .14, tam: .66 }); num2.position.set(0, 7.3, -2.36); p.add(num2); p.userData.num = [num, num2]; P.push(p); }
  const pj = { pollo: G.pollo(cab.g), arroz: G.arroz(cab.g), aguacate: G.aguacate(cab.g) };
  const fin = { pollo: [-1.72, 0, 1.05, .25, 1.08], arroz: [1.68, 0, 1.15, -.2, 1.0], aguacate: [.1, 3.55, .1, .05, .6] };
  const arriba = { v: true };                                                                 // arriba.v = false esconde los letreros de piso (quedarían detrás del titular y de la leyenda)
  return { E, cab, fr, pj, arriba, act(t) {
    const y = Y(t), k0 = Math.floor(y / 9 + .35); P.forEach((p, i) => { const k = k0 + ((i - ((k0 % 4) + 4) % 4 + 4) % 4) - 1; p.position.y = k * 9 - y; p.userData.num.forEach((n) => n.userData.pon('PISO ' + Math.max(1, k + 1))); p.userData.num[1].visible = arriba.v; });
    cab.puertas(puertas(t));
    cab.g.rotation.z = Math.sin(t * 31) * .0036;
    for (const [n, p] of Object.entries(pj)) { const [x, yy, z, ry, e] = fin[n], t0 = entradas[n]; p.g.scale.setScalar(e); const u = lim((t - t0) / .62);
      if (u <= 0) { p.g.visible = t0 - t < 1.6; p.g.position.set(n === 'aguacate' ? .3 : x * .55, 0, -5.4 + 1.2 * ss(t0 - 1.2, t0, t)); p.pasos(t * 14); p.g.rotation.set(0, 0, Math.sin(t * 7) * .05); p.ojos.userData.mira(0, .1); continue; }
      p.g.visible = true; const hop = n === 'aguacate' ? 6.4 * u * (1 - u) : 1.2 * Math.abs(Math.sin(u * Math.PI * 2)) * (1 - u * .4); const e1 = u * u * (3 - 2 * u), x0 = n === 'aguacate' ? .3 : x * .55;
      p.g.position.set(mz(x0, x, n === 'aguacate' ? e1 : Math.min(1, e1 * 1.3)), mz(0, yy, e1) + hop, mz(-4.2, z, e1)); const ap = lim((t - t0 - .62) / .5), sq = u >= 1 ? Math.exp(-ap * 5) * Math.sin(ap * 18) * .12 : 0; p.g.scale.set(e * (1 + sq), e * (1 - sq), e * (1 + sq)); p.g.rotation.set(0, ry * e1, Math.sin(t * 5 + x) * .035); p.pasos(u < 1 ? t * 22 : Math.PI * 0); p.ojos.userData.mira(Math.sin(t * 2.3 + x * 2) * .9, n === 'aguacate' ? -.3 : .35); p.ojos.userData.parpadea(Math.max(0, 1 - Math.abs(((t + x) % 1.7) - .1) * 12)); }
    const emp = lim((t - entradas.arroz - .5) / .2); fr.userData.giro((t - frente) * .96); fr.position.set(Math.sin(t * 9) * .02 * emp, .05, .1);
  } };
}
