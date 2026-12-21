// Piezas 3D que se agregan al frasco de ../../marca/frasco3d.js para contar el envasado (Three.js).
//
// Datos del cliente (20 dic 2026): frasco de PEAD negro mate y tapa de PP negra; sello de inducción de aluminio liso,
// sin diseño; scoop de 5 g blanco translúcido que va dentro; la creatina es un polvo blanco cristalino.
// Se cuelgan del grupo F.frasco, así que giran y se mueven con él:
//   abierto  bote con la boca abierta (cuello hueco) para ver el polvo; reemplaza al cuerpo cerrado cuando se usa
//   polvo    la creatina, casi al ras de la boca (300 g llenan casi todo el frasco)
//   sello    disco de aluminio que se pega a la boca; su orilla se pone al rojo con la inducción (calor)
//   scoop    medidor de 5 g: vaso de 3.1 cm de diámetro con mango plano
// X.reiniciar() deja todo como el frasco normal (cerrado, con tapa y etiquetas); cada cuadro acomoda lo que necesita.
// Unidades: centímetros, con el origen en la base del frasco.

function ruido(THREE, n, semilla, f) {
  const c = document.createElement('canvas'); c.width = c.height = n;
  const g = c.getContext('2d'), d = g.createImageData(n, n);
  let a = semilla >>> 0; const q = () => { a = (a * 1664525 + 1013904223) >>> 0; return a / 4294967296; };
  for (let i = 0; i < n * n; i++) { const v = f(q, i % n, Math.floor(i / n)); d.data[i * 4] = d.data[i * 4 + 1] = d.data[i * 4 + 2] = v; d.data[i * 4 + 3] = 255; }
  g.putImageData(d, 0, 0);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.NoColorSpace; return t;
}

export function extras3D(THREE, F) {
  const { R, altoBote: AB } = F.medidas;              // 4.695 y 10
  const BOCA = AB + 1.2;                               // borde de la boca (cuello de rosca), y = 11.2
  const R_CUELLO = 4.35, R_INT = 4.02;
  const cuerpo = F.frasco.children[0];
  const tapaMat = F.tapa.material, tapaOp = { transparent: tapaMat.transparent, opacity: tapaMat.opacity, depthWrite: tapaMat.depthWrite };

  // ---------- bote abierto: mismo perfil que el cerrado, pero el cuello es un tubo hueco ----------
  const p = [], V = (x, y) => p.push(new THREE.Vector2(x, y));
  V(0.001, 0.04); V(R - 0.6, 0.04);
  for (let i = 1; i <= 10; i++) { const a = -Math.PI / 2 + i / 10 * Math.PI / 2; V(R - 0.6 + 0.6 * Math.cos(a), 0.6 + 0.6 * Math.sin(a)); }
  V(R, AB - 0.35);
  for (let i = 1; i <= 10; i++) { const a = i / 10 * Math.PI / 2; V(R - 0.35 + 0.35 * Math.cos(a), AB - 0.35 + 0.35 * Math.sin(a)); }
  V(R_CUELLO, AB); V(R_CUELLO, BOCA - 0.08);
  for (let i = 1; i <= 6; i++) { const a = i / 6 * Math.PI; V((R_CUELLO + R_INT) / 2 + (R_CUELLO - R_INT) / 2 * Math.cos(a), BOCA - 0.08 + 0.08 * Math.sin(a)); }   // labio redondo
  V(R_INT, BOCA - 0.6); V(R_INT, 1.0); V(0.001, 1.0);
  const matAbierto = cuerpo.material.clone(); matAbierto.side = THREE.DoubleSide; matAbierto.color.set(0x18181b);   // un poco más claro: sin etiqueta se pierde en el fondo
  const abierto = new THREE.Mesh(new THREE.LatheGeometry(p, 192), matAbierto);

  // ---------- la creatina: polvo blanco, un poco abombado, con grano fino ----------
  const Y_POLVO = BOCA - 0.42;
  // el perfil va del fondo hacia la orilla y luego de la orilla al centro por arriba, para que la cara de arriba mire hacia arriba
  const pp = [], VP = (x, y) => pp.push(new THREE.Vector2(x, y));
  VP(0.001, 1.2); VP(R_INT - 0.03, 1.2);
  for (let i = 14; i >= 0; i--) { const x = 0.001 + i / 14 * (R_INT - 0.03); VP(x, Y_POLVO + 0.16 * (1 - (x / R_INT) ** 2) - 0.04 * Math.sin(x * 2.3)); }
  const grano = ruido(THREE, 512, 7, (q) => 140 + q() * 115 * (q() < 0.5 ? 1 : 0.4));
  grano.repeat.set(3, 3);
  const polvo = new THREE.Mesh(new THREE.LatheGeometry(pp, 160), new THREE.MeshStandardMaterial({
    color: 0xf4f4f1, roughness: 0.93, metalness: 0, bumpMap: grano, bumpScale: 1.4, roughnessMap: grano, envMapIntensity: 0.85 }));

  // ---------- sello de inducción: aluminio liso; mapa de emisión con un anillo en la orilla (donde se funde y pega) ----------
  const anillo = document.createElement('canvas'); anillo.width = anillo.height = 512;
  const ga = anillo.getContext('2d'); ga.fillStyle = '#000'; ga.fillRect(0, 0, 512, 512);
  const rg = ga.createRadialGradient(256, 256, 0, 256, 256, 256);
  rg.addColorStop(0, 'rgba(255,90,20,0)'); rg.addColorStop(0.72, 'rgba(255,90,20,0.05)'); rg.addColorStop(0.86, 'rgba(255,120,40,0.85)');
  rg.addColorStop(0.93, 'rgba(255,230,180,1)'); rg.addColorStop(0.985, 'rgba(255,120,40,0.9)'); rg.addColorStop(1, 'rgba(255,90,20,0)');
  ga.fillStyle = rg; ga.fillRect(0, 0, 512, 512);
  const emis = new THREE.CanvasTexture(anillo); emis.colorSpace = THREE.SRGBColorSpace;
  const arrugas = ruido(THREE, 256, 3, (q, x, y) => 128 + 40 * Math.sin(x * 0.21 + 3 * Math.sin(y * 0.05)) * (0.5 + q() * 0.5));
  // el sello tiene su propio entorno neutro (sin la tira verde del estudio, que lo teñía de verde olivo)
  const ne = new THREE.Scene();
  const caja = new THREE.Mesh(new THREE.BoxGeometry(80, 50, 80), new THREE.MeshBasicMaterial({ color: 0x1a1c20, side: THREE.BackSide })); caja.position.y = 12; ne.add(caja);
  const panel = (w, h, k, pos) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffffff).multiplyScalar(k), side: THREE.DoubleSide })); m.position.set(...pos); m.lookAt(0, 8, 0); ne.add(m); };
  panel(40, 40, 0.55, [0, 34, 0]); panel(5, 40, 3.4, [-9, 33.5, 0]); panel(3, 40, 2.6, [11, 33.5, 0]); panel(34, 24, 1.4, [0, 9, 30]); panel(4, 22, 3, [-16, 10, 6]); panel(4, 22, 2.4, [16, 10, -6]); panel(30, 8, 1.2, [0, 20, -26]);
  const pmN = new THREE.PMREMGenerator(F.renderer), envN = pmN.fromScene(ne, 0.03).texture; pmN.dispose();
  const selloMat = new THREE.MeshPhysicalMaterial({ envMap: envN, color: 0xd3d8de, metalness: 1, roughness: 0.26, clearcoat: 0.2, bumpMap: arrugas, bumpScale: 0.1,
    emissive: 0xffffff, emissiveMap: emis, emissiveIntensity: 0, envMapIntensity: 1.0 });
  const sello = new THREE.Mesh(new THREE.CylinderGeometry(R_CUELLO + 0.01, R_CUELLO + 0.01, 0.04, 160), selloMat);
  const Y_SELLO = BOCA + 0.02;

  // ---------- scoop de 5 g: plástico blanco translúcido ----------
  const sm = new THREE.MeshPhysicalMaterial({ color: 0xf3f5f6, roughness: 0.32, metalness: 0, clearcoat: 0.7, clearcoatRoughness: 0.2,
    transparent: true, opacity: 0.9, side: THREE.DoubleSide, envMapIntensity: 1.0 });
  const sp = [], VS = (x, y) => sp.push(new THREE.Vector2(x, y));
  VS(0.001, 0); VS(1.15, 0);
  for (let i = 1; i <= 6; i++) { const a = -Math.PI / 2 + i / 6 * Math.PI / 2; VS(1.15 + 0.25 * Math.cos(a), 0.25 + 0.25 * Math.sin(a)); }
  VS(1.55, 2.15); VS(1.62, 2.22); VS(1.48, 2.22); VS(1.42, 2.1); VS(1.08, 0.14); VS(0.001, 0.14);
  const scoop = new THREE.Group();
  const vaso = new THREE.Mesh(new THREE.LatheGeometry(sp, 96), sm);
  const mango = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.16, 0.9), sm);
  mango.position.set(1.55 + 2.0, 2.14, 0); mango.rotation.z = 0.06;
  const punta = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.16, 32), sm);
  punta.position.set(1.55 + 4.0, 2.26, 0);
  scoop.add(vaso, mango, punta);

  F.frasco.add(abierto, polvo, sello, scoop);

  const X = {
    abierto, polvo, sello, scoop, BOCA, Y_SELLO, Y_POLVO,
    // deja el frasco como en el resto de los videos: cerrado, con tapa y etiquetas, piezas extra escondidas
    reiniciar() {
      cuerpo.visible = true; abierto.visible = false; polvo.visible = false; sello.visible = false; scoop.visible = false;
      F.frasco.visible = true; F.etiqueta.visible = true; F.tapa.visible = true;
      F.tapa.position.set(0, 0, 0); F.tapa.rotation.set(0, 0, 0); F.tapa.scale.setScalar(1);
      Object.assign(tapaMat, tapaOp); tapaMat.needsUpdate = true;
      cuerpo.position.set(0, 0, 0); abierto.position.set(0, 0, 0); abierto.scale.setScalar(1); abierto.rotation.set(0, 0, 0); polvo.rotation.set(0, 0, 0);
      sello.position.set(0, Y_SELLO, 0); sello.rotation.set(0, 0, 0); sello.scale.setScalar(1); selloMat.emissiveIntensity = 0;
      scoop.position.set(0, 0, 0); scoop.rotation.set(0, 0, 0); scoop.scale.setScalar(1);
      for (const m of F.etiqueta.children) m.geometry.setDrawRange(0, Infinity);
      F.frasco.position.set(0, 0, 0); F.frasco.rotation.set(0, 0, 0); F.frasco.scale.setScalar(1);
    },
    // frasco abierto con polvo (sin tapa ni etiquetas): así se llena
    abrir({ etiquetas = false } = {}) { cuerpo.visible = false; abierto.visible = true; polvo.visible = true; F.tapa.visible = false; F.etiqueta.visible = etiquetas; },
    // tapa: sube (cm) y gira (vueltas) para enroscarse
    tapa(sube = 0, vueltas = 0) { F.tapa.position.y = sube; F.tapa.rotation.y = vueltas * Math.PI * 2; },
    // tapa semitransparente para ver el sello por dentro (como rayos X)
    tapaVidrio(k) { if (k <= 0) return; tapaMat.transparent = true; tapaMat.opacity = 1 - 0.8 * k; tapaMat.depthWrite = k < 0.5; tapaMat.needsUpdate = true; },
    // calor de la inducción en el sello (0 a 1)
    calor(k) { selloMat.emissiveIntensity = 3.4 * k; },
    // etiquetas que se van pegando alrededor del frasco (k de 0 a 1)
    envolver(k) { for (const m of F.etiqueta.children) { const n = m.geometry.index.count; m.geometry.setDrawRange(0, Math.round(n * Math.min(1, Math.max(0, k)) / 6) * 6); } },
  };
  X.reiniciar();
  return X;
}
