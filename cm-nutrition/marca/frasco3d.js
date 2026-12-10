// Frasco 3D de Creatina CM Nutrition 300 g con la etiqueta «plata espejo» (Three.js).
//
// La etiqueta envuelve el frasco: el frente ocupa media vuelta y el reverso la otra media
// (416 × 302 cada lado → frasco de 10 cm de diámetro con etiqueta de 11.4 cm de alto).
// El plata no está pintado: es un material metálico real con laminado brillante, así que
// los reflejos se mueven cuando el frasco gira. La tinta sale de tinta-frente/reverso-plata-espejo.png
// (etiqueta-plata-espejo.html?textura=1).
//
// SUPUESTO: frasco y tapa negros satinados. El diseño no define el envase (pendiente de confirmar).
//
// Uso (módulo ES; en Chromium por file:// se abre con --allow-file-access-from-files):
//   import * as THREE from 'three';
//   import { crearFrasco3D } from '.../frasco3d.js';
//   const f = await crearFrasco3D(THREE, { canvas, base: 'ruta/a/cm-nutrition/marca/', fondo: true });
//   f.frasco.rotation.y = ...; f.camara.position.set(...); f.render();
// Unidades: centímetros. El frasco va de y = 0 (base) a y ≈ 16.4 (tapa); eje en x = z = 0.

const R = 5.0;            // radio del cuerpo
const ETQ_ALTO = Math.PI * R * 302 / 416;   // 11.4 cm: media vuelta mide lo que 416 px del diseño
const ETQ_Y = 0.78;       // borde inferior de la etiqueta
const TAPA_Y0 = 13.25, TAPA_Y1 = 16.4, TAPA_R = 4.78;

function cargarImagen(src) {
  return new Promise((ok, mal) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => mal(new Error('no cargó ' + src)); i.src = src; });
}

// Mapa de color y mapa de rugosidad/metal (canal G = rugosidad, canal B = metal, como los lee Three.js).
function texturasEtiqueta(THREE, frente, reverso, maxAniso) {
  const W = 4096, H = Math.round(W / 2 * frente.height / frente.width);
  const color = document.createElement('canvas'); color.width = W; color.height = H;
  const c = color.getContext('2d');
  c.fillStyle = '#C9CFD7'; c.fillRect(0, 0, W, H);                  // plata metalizada (reflectancia del metal)
  c.drawImage(frente, 0, 0, W / 2, H); c.drawImage(reverso, W / 2, 0, W / 2, H);

  const tinta = document.createElement('canvas'); tinta.width = W; tinta.height = H;
  const t = tinta.getContext('2d');
  t.drawImage(frente, 0, 0, W / 2, H); t.drawImage(reverso, W / 2, 0, W / 2, H);
  t.globalCompositeOperation = 'source-in'; t.fillStyle = 'rgb(0,104,0)'; t.fillRect(0, 0, W, H);   // tinta: rugosidad .41, sin metal
  const orm = document.createElement('canvas'); orm.width = W; orm.height = H;
  const o = orm.getContext('2d');
  o.fillStyle = 'rgb(0,46,255)'; o.fillRect(0, 0, W, H);           // plata: rugosidad .18, metal 1
  o.drawImage(tinta, 0, 0);

  const mapa = new THREE.CanvasTexture(color); mapa.colorSpace = THREE.SRGBColorSpace;
  const rm = new THREE.CanvasTexture(orm); rm.colorSpace = THREE.NoColorSpace;
  for (const x of [mapa, rm]) { x.anisotropy = maxAniso; x.wrapS = THREE.RepeatWrapping; }
  return { mapa, rm };
}

// Estudio fotográfico: cuarto oscuro con un panel frontal grande y tiras de luz. El plata espejo refleja
// lo que tiene enfrente, así que el panel frontal (con degradado y una banda diagonal) le da el brillo,
// y las tiras laterales le dan los cortes de luz y sombra de una foto de producto.
function estudio(THREE, renderer, acento) {
  const s = new THREE.Scene();
  const cuarto = new THREE.Mesh(new THREE.BoxGeometry(80, 50, 80), new THREE.MeshBasicMaterial({ color: 0x0a0b0d, side: THREE.BackSide }));
  cuarto.position.y = 12; s.add(cuarto);
  const caja = (w, h, color, k, pos, mira, mapa) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k), side: THREE.DoubleSide, map: mapa || null }));
    m.position.set(...pos); m.lookAt(...mira); s.add(m); return m;
  };
  const tc = document.createElement('canvas'); tc.width = 64; tc.height = 512;
  const g = tc.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 512);
  gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.28, '#d9d9d9'); gr.addColorStop(0.36, '#3a3a3a'); gr.addColorStop(0.42, '#f2f2f2');
  gr.addColorStop(0.55, '#9a9a9a'); gr.addColorStop(0.8, '#4a4a4a'); gr.addColorStop(1, '#262626');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 512);
  const panel = new THREE.CanvasTexture(tc); panel.colorSpace = THREE.SRGBColorSpace;
  caja(34, 30, 0xffffff, 2.4, [0, 9, 30], [0, 8, 0], panel);  // panel frontal con degradado (detrás de la cámara)
  caja(2.6, 22, 0xffffff, 10, [-14, 10, 9], [0, 8, 0]);      // tira principal, izquierda al frente
  caja(2.0, 22, 0xffffff, 7, [15, 10, 4], [0, 8, 0]);        // tira derecha
  caja(16, 10, 0xffffff, 2.2, [0, 30, 4], [0, 0, 0]);        // cenital suave
  caja(3.5, 18, acento, 5, [11, 9, -13], [0, 8, 0]);         // acento verde lima por detrás
  caja(3.5, 18, 0xffffff, 3, [-12, 9, -12], [0, 8, 0]);      // contraluz izquierdo
  const pm = new THREE.PMREMGenerator(renderer);
  const env = pm.fromScene(s, 0.02).texture; pm.dispose();
  return env;
}

function perfilCuerpo(THREE) {
  const p = [];
  p.push(new THREE.Vector2(0.001, 0.06), new THREE.Vector2(3.9, 0.06));
  for (let i = 0; i <= 8; i++) { const a = -Math.PI / 2 + i / 8 * Math.PI / 2; p.push(new THREE.Vector2(R - 0.5 + 0.5 * Math.cos(a), 0.5 + 0.5 * Math.sin(a))); }   // bisel inferior
  p.push(new THREE.Vector2(R, 12.55));
  for (let i = 1; i <= 10; i++) { const a = i / 10 * Math.PI / 2; p.push(new THREE.Vector2(R - 0.5 + 0.5 * Math.cos(a), 12.55 + 0.62 * Math.sin(a))); }  // hombro
  p.push(new THREE.Vector2(4.42, 13.22), new THREE.Vector2(4.42, 13.9), new THREE.Vector2(0.001, 13.9));
  return p;
}

function perfilTapa(THREE) {
  const p = [];
  p.push(new THREE.Vector2(4.3, TAPA_Y0 + 0.05), new THREE.Vector2(TAPA_R - 0.06, TAPA_Y0), new THREE.Vector2(TAPA_R, TAPA_Y0 + 0.08));
  p.push(new THREE.Vector2(TAPA_R, TAPA_Y1 - 0.42));
  for (let i = 1; i <= 10; i++) { const a = i / 10 * Math.PI / 2; p.push(new THREE.Vector2(TAPA_R - 0.4 + 0.4 * Math.cos(a), TAPA_Y1 - 0.42 + 0.42 * Math.sin(a))); }
  p.push(new THREE.Vector2(3.6, TAPA_Y1 + 0.04), new THREE.Vector2(0.001, TAPA_Y1 + 0.08));
  return p;
}

// Estrías verticales de la tapa: se empujan los vértices de la pared hacia afuera en 120 crestas.
function estriar(THREE, g) {
  const pos = g.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    if (v.y < TAPA_Y0 + 0.25 || v.y > TAPA_Y1 - 0.5) continue;
    const r = Math.hypot(v.x, v.z); if (r < TAPA_R - 0.01) continue;
    const a = Math.atan2(v.x, v.z);
    const borde = Math.min(1, (v.y - TAPA_Y0 - 0.25) / 0.25, (TAPA_Y1 - 0.5 - v.y) / 0.25);
    const k = r + 0.07 * borde * Math.pow(0.5 + 0.5 * Math.cos(a * 120), 0.6);
    pos.setXYZ(i, v.x / r * k, v.y, v.z / r * k);
  }
  g.computeVertexNormals();
  return g;
}

export async function crearFrasco3D(THREE, { canvas, base = './', fondo = true, acento = 0xD4FF3F } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: !fondo, preserveDrawingBuffer: true, premultipliedAlpha: true });
  renderer.setPixelRatio(1);
  renderer.setSize(canvas.width, canvas.height, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  if (!fondo) renderer.setClearColor(0x000000, 0);

  const escena = new THREE.Scene();
  escena.environment = estudio(THREE, renderer, acento);
  const camara = new THREE.PerspectiveCamera(28, canvas.width / canvas.height, 1, 400);
  camara.position.set(0, 9, 52); camara.lookAt(0, 8, 0);

  const [tf, tr] = await Promise.all([cargarImagen(base + 'tinta-frente-plata-espejo.png'), cargarImagen(base + 'tinta-reverso-plata-espejo.png')]);
  const { mapa, rm } = texturasEtiqueta(THREE, tf, tr, renderer.capabilities.getMaxAnisotropy());

  const plastico = new THREE.MeshPhysicalMaterial({ color: 0x0b0b0c, roughness: 0.38, metalness: 0, clearcoat: 0.35, clearcoatRoughness: 0.25 });
  const plasticoTapa = new THREE.MeshPhysicalMaterial({ color: 0x0c0c0d, roughness: 0.5, metalness: 0, clearcoat: 0.15, clearcoatRoughness: 0.4 });
  const etiqueta = new THREE.MeshPhysicalMaterial({ map: mapa, metalnessMap: rm, roughnessMap: rm, metalness: 1, roughness: 1, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.25 });

  const frasco = new THREE.Group();
  const cuerpo = new THREE.Mesh(new THREE.LatheGeometry(perfilCuerpo(THREE), 160), plastico);
  const tapa = new THREE.Mesh(estriar(THREE, new THREE.LatheGeometry(perfilTapa(THREE), 960)), plasticoTapa);
  const etq = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.012, R + 0.012, ETQ_ALTO, 256, 1, true, -Math.PI / 2, Math.PI * 2), etiqueta);
  etq.position.y = ETQ_Y + ETQ_ALTO / 2;
  frasco.add(cuerpo, etq, tapa);
  escena.add(frasco);

  // Sombra de contacto (degradado radial bajo el frasco).
  const sc = document.createElement('canvas'); sc.width = sc.height = 256;
  const g = sc.getContext('2d'), gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, 'rgba(0,0,0,0.85)'); gr.addColorStop(0.35, 'rgba(0,0,0,0.55)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  const sombra = new THREE.Mesh(new THREE.PlaneGeometry(15, 15), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false }));
  sombra.rotation.x = -Math.PI / 2; sombra.position.y = 0.02; escena.add(sombra);

  // Con fondo: piso negro brillante con el reflejo del frasco y un telón con brillo verde lima.
  let piso = null, reflejo = null, telon = null;
  if (fondo) {
    reflejo = frasco.clone(); reflejo.scale.y = -1; escena.add(reflejo);
    const pc = document.createElement('canvas'); pc.width = pc.height = 512;
    const pg = pc.getContext('2d'), pr = pg.createRadialGradient(256, 256, 0, 256, 256, 256);
    pr.addColorStop(0, 'rgba(255,255,255,0.72)'); pr.addColorStop(0.18, 'rgba(255,255,255,0.86)'); pr.addColorStop(0.5, 'rgba(255,255,255,1)');
    pg.fillStyle = pr; pg.fillRect(0, 0, 512, 512);
    piso = new THREE.Mesh(new THREE.CircleGeometry(200, 96), new THREE.MeshStandardMaterial({ color: 0x040405, roughness: 0.22, metalness: 0, envMapIntensity: 0.25, transparent: true, alphaMap: new THREE.CanvasTexture(pc) }));
    piso.material.alphaMap.repeat.set(1, 1);
    piso.geometry.attributes.uv.array.forEach((u, i, a) => { a[i] = 0.5 + (u - 0.5) * 200 / 40; });   // el degradado cubre 40 cm de radio
    piso.material.alphaMap.wrapS = piso.material.alphaMap.wrapT = THREE.ClampToEdgeWrapping;
    piso.rotation.x = -Math.PI / 2; escena.add(piso);
    telon = new THREE.Mesh(new THREE.PlaneGeometry(400, 220), new THREE.ShaderMaterial({
      uniforms: { acento: { value: new THREE.Color(acento) }, brillo: { value: 0.07 } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
      fragmentShader: `uniform vec3 acento; uniform float brillo; varying vec2 vUv;
        void main(){ vec2 p = (vUv - vec2(.5,.30)) * vec2(400., 220.) / vec2(34., 26.); float d = length(p);
          vec3 c = mix(vec3(.022,.024,.027), vec3(.004,.004,.005), smoothstep(0., 2.2, d));
          c += acento * brillo * exp(-d*d*1.1);
          gl_FragColor = vec4(c, 1.); }`,
      depthWrite: false }));
    telon.position.set(0, 40, -90); escena.add(telon);
    escena.background = new THREE.Color(0x020203);
    escena.fog = new THREE.Fog(0x030304, 70, 150);
    telon.material.fog = false;
  }

  const render = () => {
    if (reflejo) { reflejo.rotation.copy(frasco.rotation); reflejo.position.set(frasco.position.x, -frasco.position.y, frasco.position.z); reflejo.visible = frasco.visible; }
    sombra.position.x = frasco.position.x; sombra.position.z = frasco.position.z;
    sombra.material.opacity = Math.max(0, 1 - frasco.position.y / 6);
    renderer.render(escena, camara);
  };
  return { THREE, renderer, escena, camara, frasco, tapa, etiqueta: etq, piso, telon, sombra, render, medidas: { R, alto: TAPA_Y1, etiquetaY: ETQ_Y, etiquetaAlto: ETQ_ALTO } };
}
