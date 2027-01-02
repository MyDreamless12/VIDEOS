// Frasco 3D de Creatina CM Nutrition 300 g con la etiqueta «plata espejo» (Three.js).
//
// Envase real (foto del cliente, 11 dic 2026): bote negro mate con tapa de rosca negra brillante y lisa.
// Lleva dos etiquetas separadas, frente y reverso, de 8 × 11 cm; entre ellas se ve el bote negro.
// La etiqueta es de BOPP metalizado con acabado brillante (dato del cliente): el plata no está pintado, es
// un material metálico casi espejo con laminado brillante encima, así que
// los reflejos se mueven cuando el frasco gira. La tinta sale de tinta-frente/reverso-plata-espejo.png
// (etiqueta-plata-espejo.html?textura=1).
//
// Uso (módulo ES; en Chromium por file:// se abre con --allow-file-access-from-files):
//   import * as THREE from 'three';
//   import { crearFrasco3D } from '.../frasco3d.js';
//   const f = await crearFrasco3D(THREE, { canvas, base: 'ruta/a/cm-nutrition/marca/', fondo: true });
//   f.frasco.rotation.y = ...; f.camara.position.set(...); f.render();
// Unidades: centímetros. El frasco va de y = 0 (base) a y = 11.5 (tapa); eje en x = z = 0.
// Con rotation.y = 0 la etiqueta del frente mira a +z (a la cámara); la del reverso, a −z.

// Medidas del envase real (cliente, 11 dic 2026): bote de 10 cm de alto sin la tapa, tapa de 1.5 cm,
// circunferencia de 29.5 cm en los dos (diámetro 9.39 cm). Dos etiquetas de 8 × 11 cm, frente y reverso,
// centradas en el alto del bote; entre ellas quedan dos franjas del bote sin etiqueta de 3.75 cm cada una.
const CIRC = 29.5, R = CIRC / (2 * Math.PI);          // 4.695 cm
const ALTO_BOTE = 10, ALTO_TAPA = 1.5;
const ETQ_ANCHO = 11, ETQ_ALTO = 8, ETQ_Y = (ALTO_BOTE - ETQ_ALTO) / 2;   // de y = 1 a y = 9
const ETQ_ANG = ETQ_ANCHO / R;                         // 134° de la vuelta por etiqueta
const TAPA_Y0 = ALTO_BOTE + 0.03, TAPA_Y1 = ALTO_BOTE + ALTO_TAPA, TAPA_R = R + 0.01;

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
  o.fillStyle = 'rgb(0,26,255)'; o.fillRect(0, 0, W, H);           // plata: rugosidad .10, metal 1 (BOPP metalizado brillante: casi espejo)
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
  gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.3, '#dcdcdc'); gr.addColorStop(0.345, '#4a4a4a'); gr.addColorStop(0.385, '#f2f2f2');
  gr.addColorStop(0.58, '#a8a8a8'); gr.addColorStop(0.8, '#5a5a5a'); gr.addColorStop(1, '#303030');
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

// Perfil del bote (se gira con LatheGeometry): base con canto redondo, pared recta, hombro redondo
// y cuello de rosca (escondido bajo la tapa). Entre el hombro y la tapa queda la ranura oscura de la foto.
function perfilCuerpo(THREE) {
  const p = [], V = (x, y) => p.push(new THREE.Vector2(x, y));
  V(0.001, 0.04); V(R - 0.6, 0.04);
  for (let i = 1; i <= 10; i++) { const a = -Math.PI / 2 + i / 10 * Math.PI / 2; V(R - 0.6 + 0.6 * Math.cos(a), 0.6 + 0.6 * Math.sin(a)); }   // canto inferior
  V(R, ALTO_BOTE - 0.35);
  for (let i = 1; i <= 10; i++) { const a = i / 10 * Math.PI / 2; V(R - 0.35 + 0.35 * Math.cos(a), ALTO_BOTE - 0.35 + 0.35 * Math.sin(a)); }   // hombro
  V(4.35, ALTO_BOTE); V(4.35, ALTO_BOTE + 1.2); V(0.001, ALTO_BOTE + 1.2);
  return p;
}

// Perfil de la tapa: pared lisa con una ranura fina cerca de la base, canto superior redondo y cara plana.
function perfilTapa(THREE) {
  const p = [], V = (x, y) => p.push(new THREE.Vector2(x, y));
  V(4.4, TAPA_Y0 + 0.05); V(TAPA_R - 0.08, TAPA_Y0);
  for (let i = 1; i <= 4; i++) { const a = -Math.PI / 2 + i / 4 * Math.PI / 2; V(TAPA_R - 0.08 + 0.08 * Math.cos(a), TAPA_Y0 + 0.08 + 0.08 * Math.sin(a)); }
  V(TAPA_R, TAPA_Y0 + 0.3); V(TAPA_R - 0.03, TAPA_Y0 + 0.33); V(TAPA_R - 0.03, TAPA_Y0 + 0.37); V(TAPA_R, TAPA_Y0 + 0.4);   // ranura
  V(TAPA_R, TAPA_Y1 - 0.22);
  for (let i = 1; i <= 12; i++) { const a = i / 12 * Math.PI / 2; V(TAPA_R - 0.22 + 0.22 * Math.cos(a), TAPA_Y1 - 0.22 + 0.22 * Math.sin(a)); }
  V(3.9, TAPA_Y1); V(0.001, TAPA_Y1 + 0.02);
  return p;
}

// Una etiqueta: un trozo de cilindro de 11 cm de arco y 8 de alto, centrado en el ángulo «centro».
// lado 0 = frente (mitad izquierda de la textura), 1 = reverso (mitad derecha).
function etiquetaMalla(THREE, material, centro, lado) {
  const g = new THREE.CylinderGeometry(R + 0.012, R + 0.012, ETQ_ALTO, 160, 1, true, centro - ETQ_ANG / 2, ETQ_ANG);
  const uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setX(i, lado * 0.5 + uv.getX(i) * 0.5);
  const m = new THREE.Mesh(g, material); m.position.y = ETQ_Y + ETQ_ALTO / 2;
  return m;
}

const MEDIDAS = { R, alto: TAPA_Y1, altoBote: ALTO_BOTE, etiquetaY: ETQ_Y, etiquetaAlto: ETQ_ALTO, etiquetaAncho: ETQ_ANCHO };

// Solo la malla del frasco (bote, etiquetas y tapa) con sus materiales, para ponerla en la escena de otro motor
// (serie-3d/comun/motor3d.js). Los materiales toman el ambiente de la escena, o el que se les ponga en envMap.
export async function armarFrasco3D(THREE, renderer, { base = './' } = {}) {
  const [tf, tr] = await Promise.all([cargarImagen(base + 'tinta-frente-plata-espejo.png'), cargarImagen(base + 'tinta-reverso-plata-espejo.png')]);
  const { mapa, rm } = texturasEtiqueta(THREE, tf, tr, renderer.capabilities.getMaxAnisotropy());

  const plastico = new THREE.MeshPhysicalMaterial({ color: 0x0d0d0e, roughness: 0.55, metalness: 0, specularIntensity: 0.75 });   // bote negro mate
  const plasticoTapa = new THREE.MeshPhysicalMaterial({ color: 0x050506, roughness: 0.16, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.03 });   // tapa negra brillante
  const etiqueta = new THREE.MeshPhysicalMaterial({ map: mapa, metalnessMap: rm, roughnessMap: rm, metalness: 1, roughness: 1, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.25 });

  const frasco = new THREE.Group();
  const cuerpo = new THREE.Mesh(new THREE.LatheGeometry(perfilCuerpo(THREE), 192), plastico);
  const tapa = new THREE.Mesh(new THREE.LatheGeometry(perfilTapa(THREE), 256), plasticoTapa);
  const etq = new THREE.Group();
  etq.add(etiquetaMalla(THREE, etiqueta, 0, 0), etiquetaMalla(THREE, etiqueta, Math.PI, 1));
  frasco.add(cuerpo, etq, tapa);
  return { renderer, frasco, cuerpo, tapa, etiqueta: etq, materiales: { plastico, plasticoTapa, etiqueta }, medidas: MEDIDAS };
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

  const { frasco, tapa, etiqueta: etq } = await armarFrasco3D(THREE, renderer, { base });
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
  return { THREE, renderer, escena, camara, frasco, tapa, etiqueta: etq, piso, telon, sombra, render, medidas: MEDIDAS };
}
