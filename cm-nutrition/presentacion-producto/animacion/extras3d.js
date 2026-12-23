// Piezas 3D que se agregan al frasco de ../../marca/frasco3d.js para contar el envasado (Three.js).
//
// Datos del cliente (20 y 23 dic 2026; foto en ../apoyo/foto-sello-y-medidor.jpg): frasco de PEAD negro mate y tapa de PP
// negra; sello de inducción de aluminio, impreso por arriba en azul («SEALED for YOUR PROTECTION / SELLADO para SU
// PROTECCION»); medidor de 5 g translúcido, bajito y de mango plano; la creatina es un polvo blanco cristalino.
// Se cuelgan del grupo F.frasco, así que giran y se mueven con él:
//   abierto  bote con la boca abierta (cuello hueco) para ver el polvo; reemplaza al cuerpo cerrado cuando se usa
//   polvo    la creatina: superficie irregular con grumos y grano suelto; X.asentar(k) la hunde donde cae el medidor
//   sello    disco que se pega a la boca; su orilla se pone al rojo con la inducción (calor)
//   scoop    medidor de 5 g: vaso de 3 cm de diámetro y 1.6 de alto, mango de 3.7 cm (cabe acostado dentro de la boca)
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

  // ambiente neutro para el polvo, el sello y el medidor (sin la tira verde del estudio, que los teñía de verde olivo)
  const ne = new THREE.Scene();
  const caja = new THREE.Mesh(new THREE.BoxGeometry(80, 50, 80), new THREE.MeshBasicMaterial({ color: 0x1a1c20, side: THREE.BackSide })); caja.position.y = 12; ne.add(caja);
  const panel = (w, h, k, pos) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffffff).multiplyScalar(k), side: THREE.DoubleSide })); m.position.set(...pos); m.lookAt(0, 8, 0); ne.add(m); };
  panel(40, 40, 0.55, [0, 34, 0]); panel(5, 40, 3.4, [-9, 33.5, 0]); panel(3, 40, 2.6, [11, 33.5, 0]); panel(34, 24, 1.4, [0, 9, 30]); panel(4, 22, 3, [-16, 10, 6]); panel(4, 22, 2.4, [16, 10, -6]); panel(30, 8, 1.2, [0, 20, -26]);
  const pmN = new THREE.PMREMGenerator(F.renderer), envN = pmN.fromScene(ne, 0.03).texture; pmN.dispose();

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

  // ---------- la creatina: polvo blanco con grumos, grano suelto y polvo pegado a la pared ----------
  // La superficie es una malla polar con alturas calculadas (no un disco liso); la sombra de los huecos, de la pared y del
  // medidor va en el color de cada vértice, y una luz rasante propia (solo del polvo) le saca el relieve.
  const Y_POLVO = 9.55, RP = R_INT - 0.015;
  const REPOSO = { x: -1.72, y: Y_POLVO - 0.72, z: 0.22, rz: -0.085 };      // medidor acostado: vaso medio hundido, mango sobre el polvo
  const hash = (i, j, s) => { let h = (i * 374761393 + j * 668265263 + s * 1442695041) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  const suave = (u) => u * u * (3 - 2 * u), mz = (a, b, u) => a + (b - a) * u, lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const vn = (x, z, s) => { const i = Math.floor(x), j = Math.floor(z), u = suave(x - i), v = suave(z - j); return mz(mz(hash(i, j, s), hash(i + 1, j, s), u), mz(hash(i, j + 1, s), hash(i + 1, j + 1, s), u), v) * 2 - 1; };
  const h0 = (x, z) => {
    const r = Math.hypot(x, z) / RP;
    const lomas = 0.17 * vn(x * 0.55 + 3.1, z * 0.55, 1) + 0.085 * vn(x * 1.3, z * 1.3 + 7, 2) + 0.042 * vn(x * 2.9, z * 2.9, 3);
    const grumos = 0.035 * Math.max(0, vn(x * 4.6, z * 4.6, 4)) ** 1.6 + 0.012 * vn(x * 9, z * 9, 5) + 0.009 * vn(x * 21, z * 21, 6);
    return Y_POLVO + 0.14 * (1 - r * r) + lomas + grumos;
  };
  // altura de la pared de afuera del vaso a una distancia d de su eje (para que el polvo lo rodee y no lo atraviese)
  const RB = 1.24, RT = 1.46, HV = 1.6, RF = 0.72;       // RF: radio del fondo redondeado
  const vasoAfuera = (d) => d < RB - RF ? 0 : d < RB ? RF - Math.sqrt(Math.max(0, RF ** 2 - (d - RB + RF) ** 2)) : RF + (d - RB) / (RT - RB) * (HV - RF);
  const h1 = (x, z, h) => {
    const dx = x - REPOSO.x, dz = z - REPOSO.z, d = Math.hypot(dx, dz);
    const borde = 0.2 * Math.exp(-(((d - 1.42) / 0.26) ** 2)) * (0.65 + 0.7 * vn(x * 3.1, z * 3.1, 11)) + 0.05 * Math.exp(-(((d - 1.9) / 0.3) ** 2)) * vn(x * 6, z * 6, 12);
    let y = h + Math.max(-0.05, borde);
    if (d < RT + 0.05) y = Math.min(y, REPOSO.y + vasoAfuera(d) + dx * REPOSO.rz - 0.03);
    return y;
  };
  const NA = 150, NG = 440, NV = NA * NG + 1;
  const gp = new THREE.BufferGeometry(), pos = new Float32Array(NV * 3), uvp = new Float32Array(NV * 2), col = new Float32Array(NV * 3), idp = [];
  const alt0 = new Float32Array(NV), alt1 = new Float32Array(NV);
  for (let v = 0; v < NV; v++) {
    const a = v ? ((v - 1) % NG) / NG * 2 * Math.PI : 0, rr = v ? (Math.floor((v - 1) / NG) + 1) / NA * RP : 0;
    const x = rr * Math.cos(a), z = rr * Math.sin(a);
    pos[v * 3] = x; pos[v * 3 + 2] = z; uvp[v * 2] = x / 1.7; uvp[v * 2 + 1] = z / 1.7;
    alt0[v] = h0(x, z); alt1[v] = h1(x, z, alt0[v]);
  }
  for (let g = 0; g < NG; g++) { const g2 = (g + 1) % NG; idp.push(0, 1 + g2, 1 + g); for (let i = 0; i < NA - 1; i++) { const p0 = 1 + i * NG + g, p1 = 1 + i * NG + g2, q0 = p0 + NG, q1 = p1 + NG; idp.push(p0, p1, q1, p0, q1, q0); } }
  gp.setIndex(idp); gp.setAttribute('position', new THREE.BufferAttribute(pos, 3)); gp.setAttribute('uv', new THREE.BufferAttribute(uvp, 2)); gp.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const grano = ruido(THREE, 512, 7, (q) => 110 + q() * 145 * (q() < 0.5 ? 1 : 0.35));
  // luz rasante propia del polvo, en coordenadas de la cámara (no toca al frasco ni al medidor)
  const conLuz = (mat, k) => { mat.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>',
    `#include <emissivemap_fragment>\n totalEmissiveRadiance += diffuseColor.rgb * (${k.toFixed(2)} * pow(max(0.0, dot(normalize(normal), normalize(vec3(-0.78, 0.52, 0.30)))), 1.25));`); }; return mat; };
  const supMat = conLuz(new THREE.MeshStandardMaterial({ color: 0xf6f6f3, roughness: 1, metalness: 0, vertexColors: true, bumpMap: grano, bumpScale: 1.4, envMap: envN, envMapIntensity: 0.78, side: THREE.DoubleSide }), 1.0);
  const superficie = new THREE.Mesh(gp, supMat);
  // granos y migajas sueltas sobre la superficie
  const NG2 = 9000, semilla = (i, s) => hash(i, s * 17 + 3, 99);
  const migaja = new THREE.IcosahedronGeometry(1, 0);
  const granMat = conLuz(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, metalness: 0, flatShading: true, envMap: envN, envMapIntensity: 1.05 }), 0.85);
  const granos = new THREE.InstancedMesh(migaja, granMat, NG2);
  const GR = Array.from({ length: NG2 }, (_, i) => {
    const a = semilla(i, 1) * 2 * Math.PI, rr = Math.sqrt(semilla(i, 2)) * (RP - 0.06), x = rr * Math.cos(a), z = rr * Math.sin(a);
    const u = semilla(i, 3), s = 0.006 + 0.011 * semilla(i, 4) + (u > 0.95 ? 0.018 * semilla(i, 5) : 0) + (u > 0.995 ? 0.02 : 0);
    const h = h0(x, z); return { x, z, s, a0: h, a1: h1(x, z, h), e: new THREE.Euler(6 * semilla(i, 6), 6 * semilla(i, 7), 6 * semilla(i, 8)), f: [0.8 + 0.5 * semilla(i, 9), 0.6 + 0.4 * semilla(i, 10), 0.8 + 0.5 * semilla(i, 11)] };
  });
  granos.frustumCulled = false;
  // polvo fino pegado a la pared de adentro, arriba del nivel
  const cp = document.createElement('canvas'); cp.width = 2048; cp.height = 128;
  { const g = cp.getContext('2d'); for (let i = 0; i < 9000; i++) { const y = 128 - 128 * hash(i, 1, 21) ** 2.6, x = 2048 * hash(i, 2, 22), s = 0.6 + 1.6 * hash(i, 3, 23) ** 3; g.fillStyle = `rgba(255,255,255,${(0.16 + 0.55 * hash(i, 4, 24) * (y / 128)).toFixed(2)})`; g.beginPath(); g.arc(x, y, s, 0, 6.283); g.fill(); } }
  const tp = new THREE.CanvasTexture(cp); tp.colorSpace = THREE.SRGBColorSpace;
  const pared = new THREE.Mesh(new THREE.CylinderGeometry(R_INT - 0.012, R_INT - 0.012, 1.25, 160, 1, true), new THREE.MeshBasicMaterial({ map: tp, transparent: true, opacity: 0.55, side: THREE.BackSide, depthWrite: false }));
  pared.position.y = Y_POLVO + 0.55;
  const polvo = new THREE.Group(); polvo.add(superficie, granos, pared);
  const obj = new THREE.Object3D(); let kAnt = -1, sAnt = -1;
  // Recalcula la malla, así que no se llama en reiniciar(): la escena que enseña el polvo llama asentar(k) o reposar().
  // k: hundimiento bajo el medidor (0 a 1); som: sombra del medidor sobre el polvo (0 a 1)
  function asentar(k = 0, som = k) {
    if (Math.abs(k - kAnt) < 1e-4 && Math.abs(som - sAnt) < 1e-4) return;
    if (k !== kAnt) {
      for (let v = 0; v < NV; v++) pos[v * 3 + 1] = mz(alt0[v], alt1[v], k);
      gp.attributes.position.needsUpdate = true; gp.computeVertexNormals();
      GR.forEach((g, i) => { obj.position.set(g.x, mz(g.a0, g.a1, k) + g.s * 0.1, g.z); obj.rotation.copy(g.e); obj.scale.set(g.s * g.f[0], g.s * g.f[1], g.s * g.f[2]); obj.updateMatrix(); granos.setMatrixAt(i, obj.matrix); });
      granos.instanceMatrix.needsUpdate = true;
    }
    for (let v = 0; v < NV; v++) {
      const x = pos[v * 3], y = pos[v * 3 + 1], z = pos[v * 3 + 2], rr = Math.hypot(x, z);
      let c = 1 - 0.55 * Math.exp(-(RP - rr) / 0.32);                                                       // esquina con la pared
      if (v > NG && v < NV - NG) c *= lim(1 - 5.5 * ((pos[(v - NG) * 3 + 1] + pos[(v + NG) * 3 + 1]) / 2 - y) / 0.06 * 0.2, 0.6, 1.12);   // huecos entre grumos
      if (som > 0) {
        const dx = x - REPOSO.x, dz = z - REPOSO.z, d = Math.hypot(dx, dz), m = Math.max(0, Math.hypot(Math.max(0, 1.4 - dx, dx - 5.0), dz - 0.12) - 0.42);
        c *= 1 - som * 0.5 * (d > RT - 0.12 ? Math.exp(-(d - RT + 0.12) / 0.30) : 0.55);
        c *= 1 - som * 0.42 * Math.exp(-m / 0.2);
      }
      c = 1 - (1 - c) * 0.8; col[v * 3] = c; col[v * 3 + 1] = c; col[v * 3 + 2] = c + 0.02 * (1 - c);
    }
    gp.attributes.color.needsUpdate = true; kAnt = k; sAnt = som;
  }

  // ---------- sello de inducción: aluminio impreso en azul por arriba; mapa de emisión con un anillo en la orilla (donde se funde y pega) ----------
  const anillo = document.createElement('canvas'); anillo.width = anillo.height = 512;
  const ga = anillo.getContext('2d'); ga.fillStyle = '#000'; ga.fillRect(0, 0, 512, 512);
  const rg = ga.createRadialGradient(256, 256, 0, 256, 256, 256);
  rg.addColorStop(0, 'rgba(255,90,20,0)'); rg.addColorStop(0.72, 'rgba(255,90,20,0.05)'); rg.addColorStop(0.86, 'rgba(255,120,40,0.85)');
  rg.addColorStop(0.93, 'rgba(255,230,180,1)'); rg.addColorStop(0.985, 'rgba(255,120,40,0.9)'); rg.addColorStop(1, 'rgba(255,90,20,0)');
  ga.fillStyle = rg; ga.fillRect(0, 0, 512, 512);
  const emis = new THREE.CanvasTexture(anillo); emis.colorSpace = THREE.SRGBColorSpace;
  const arrugas = ruido(THREE, 256, 3, (q, x, y) => 128 + 40 * Math.sin(x * 0.21 + 3 * Math.sin(y * 0.05)) * (0.5 + q() * 0.5));
  const selloMat = new THREE.MeshPhysicalMaterial({ envMap: envN, color: 0xd3d8de, metalness: 1, roughness: 0.26, clearcoat: 0.2, bumpMap: arrugas, bumpScale: 0.1, envMapIntensity: 1.0 });
  // cara de arriba: la impresión del sello real, renglón por renglón (foto del cliente)
  const ci = document.createElement('canvas'); ci.width = ci.height = 2048;
  { const g = ci.getContext('2d'); g.fillStyle = '#F4F5F9'; g.fillRect(0, 0, 2048, 2048); g.fillStyle = '#121258'; g.textBaseline = 'alphabetic';
    const paso = 2048 / 20.5, PAR = [['SEALED for YOUR', 'PROTECTION'], ['SELLADO para SU', 'PROTECCION']];
    for (let i = 0; i < 21; i++) {
      const [a, b] = PAR[Math.floor(i / 2) % 2], prot = i % 2 === 1, txt = prot ? b : a;
      g.font = prot ? '700 54px "Liberation Sans", Arimo, Arial, sans-serif' : 'italic 700 53px "Liberation Sans", Arimo, Arial, sans-serif'; g.letterSpacing = prot ? '11px' : '0px';
      const an = g.measureText(txt).width + (prot ? 44 : 50);
      for (let x = -an * (0.18 + 0.37 * ((i * 7) % 5) / 5); x < 2048; x += an) g.fillText(txt, x, paso * (i + 0.72));
    } }
  const impreso = new THREE.CanvasTexture(ci); impreso.colorSpace = THREE.SRGBColorSpace; impreso.center.set(0.5, 0.5); impreso.rotation = Math.PI / 2; impreso.anisotropy = F.renderer.capabilities.getMaxAnisotropy();
  const caraMat = new THREE.MeshPhysicalMaterial({ envMap: envN, map: impreso, color: 0xffffff, metalness: 0.08, roughness: 0.5, clearcoat: 0.45, clearcoatRoughness: 0.08,
    emissive: 0xffffff, emissiveMap: emis, emissiveIntensity: 0, envMapIntensity: 1.55 });
  const sello = new THREE.Mesh(new THREE.CylinderGeometry(R_CUELLO + 0.01, R_CUELLO + 0.01, 0.04, 160), [selloMat, caraMat, selloMat]);
  const Y_SELLO = BOCA + 0.02;

  // ---------- medidor de 5 g: plástico translúcido esmerilado, como el de la foto ----------
  const traslucido = (side, opacity, depthWrite) => { const m = new THREE.MeshPhysicalMaterial({ envMap: envN, color: 0xf0f3f6, roughness: 0.38, metalness: 0, clearcoat: 0.6, clearcoatRoughness: 0.25, transparent: true, opacity, side, depthWrite, envMapIntensity: 1.55 });
    // de canto se ve más opaco (más plástico que atravesar): así se le marca la orilla
    m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', 'float canto = pow(1.0 - abs(dot(normalize(vViewPosition), normalize(normal))), 1.6); diffuseColor.a = mix(diffuseColor.a, 0.96, canto);\n#include <opaque_fragment>'); };
    return m; };
  const smA = traslucido(THREE.BackSide, 0.34, false), smB = traslucido(THREE.FrontSide, 0.42, true);
  const sp = [], VS = (x, y) => sp.push(new THREE.Vector2(x, y));
  VS(0.001, 0); VS(RB - RF, 0);
  for (let i = 1; i <= 14; i++) { const a = -Math.PI / 2 + i / 14 * Math.PI / 2; VS(RB - RF + RF * Math.cos(a), RF + RF * Math.sin(a)); }
  VS(RT, HV - 0.13); VS(RT + 0.07, HV - 0.11); VS(RT + 0.09, HV - 0.05); VS(RT + 0.06, HV); VS(RT - 0.03, HV); VS(RT - 0.07, HV - 0.05);     // pared y labio
  for (let i = 0; i <= 14; i++) { const a = -i / 14 * Math.PI / 2; VS(RB - RF + (RF - 0.08) * Math.cos(a), RF + (RF - 0.08) * Math.sin(a)); } VS(0.001, 0.08);
  const gVaso = new THREE.LatheGeometry(sp, 120);
  const forma = (m) => { const s = new THREE.Shape(), x0 = RT + 0.02, x1 = 5.05, a = 0.5 - m, b = 0.4 - m, c = 0.44 - m;     // contorno del mango (m: margen hacia adentro)
    s.moveTo(x0 + m, -a - 0.12); s.bezierCurveTo(x0 + 0.3, -a, x0 + 0.5, -b, x0 + 0.9, -b); s.lineTo(x1 - 0.42, -c); s.bezierCurveTo(x1 + 0.06 - m, -c, x1 + 0.06 - m, c, x1 - 0.42, c); s.lineTo(x0 + 0.9, b); s.bezierCurveTo(x0 + 0.5, b, x0 + 0.3, a, x0 + m, a + 0.12); s.closePath(); return s; };
  const placa = new THREE.ExtrudeGeometry(forma(0), { depth: 0.07, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.025, bevelSegments: 3, curveSegments: 24 });
  const anil = forma(0); anil.holes.push(new THREE.Path(forma(0.1).getPoints(24)));
  const canal = new THREE.ExtrudeGeometry(anil, { depth: 0.16, bevelEnabled: false, curveSegments: 24 });
  const scoop = new THREE.Group();
  for (const [mat, ord] of [[smA, 4], [smB, 5]]) {
    const v = new THREE.Mesh(gVaso, mat); v.renderOrder = ord; scoop.add(v);
    const m1 = new THREE.Mesh(placa, mat); m1.rotation.x = -Math.PI / 2; m1.position.y = HV - 0.12; m1.renderOrder = ord; scoop.add(m1);
    const m2 = new THREE.Mesh(canal, mat); m2.rotation.x = -Math.PI / 2; m2.position.y = HV - 0.26; m2.renderOrder = ord; scoop.add(m2);
  }

  F.frasco.add(abierto, polvo, sello, scoop);

  const X = {
    abierto, polvo, sello, scoop, BOCA, Y_SELLO, Y_POLVO, REPOSO, asentar,
    // deja el frasco como en el resto de los videos: cerrado, con tapa y etiquetas, piezas extra escondidas
    reiniciar() {
      cuerpo.visible = true; abierto.visible = false; polvo.visible = false; sello.visible = false; scoop.visible = false;
      F.frasco.visible = true; F.etiqueta.visible = true; F.tapa.visible = true;
      F.tapa.position.set(0, 0, 0); F.tapa.rotation.set(0, 0, 0); F.tapa.scale.setScalar(1);
      Object.assign(tapaMat, tapaOp); tapaMat.needsUpdate = true;
      cuerpo.position.set(0, 0, 0); abierto.position.set(0, 0, 0); abierto.scale.setScalar(1); abierto.rotation.set(0, 0, 0); polvo.rotation.set(0, 0, 0);
      sello.position.set(0, Y_SELLO, 0); sello.rotation.set(0, 0, 0); sello.scale.setScalar(1); caraMat.emissiveIntensity = 0; caraMat.color.setScalar(1);
      scoop.position.set(0, 0, 0); scoop.rotation.set(0, 0, 0); scoop.scale.setScalar(1);
      for (const m of F.etiqueta.children) m.geometry.setDrawRange(0, Infinity);
      F.frasco.position.set(0, 0, 0); F.frasco.rotation.set(0, 0, 0); F.frasco.scale.setScalar(1);
    },
    // frasco abierto con polvo (sin tapa ni etiquetas): así se llena
    abrir({ etiquetas = false } = {}) { cuerpo.visible = false; abierto.visible = true; polvo.visible = true; F.tapa.visible = false; F.etiqueta.visible = etiquetas; },
    // medidor ya acostado en el polvo, dentro del frasco
    reposar() { scoop.visible = true; scoop.position.set(REPOSO.x, REPOSO.y, REPOSO.z); scoop.rotation.set(0, 0, REPOSO.rz); asentar(1); },
    // tapa: sube (cm) y gira (vueltas) para enroscarse
    tapa(sube = 0, vueltas = 0) { F.tapa.position.y = sube; F.tapa.rotation.y = vueltas * Math.PI * 2; },
    // tapa semitransparente para ver el sello por dentro (como rayos X)
    tapaVidrio(k) { if (k <= 0) return; tapaMat.transparent = true; tapaMat.opacity = 1 - 0.8 * k; tapaMat.depthWrite = k < 0.5; tapaMat.needsUpdate = true; },
    // calor de la inducción en el sello (0 a 1)
    calor(k) { caraMat.emissiveIntensity = 3.4 * k; caraMat.color.setScalar(1 - 0.72 * Math.min(1, k)); },
    // etiquetas que se van pegando alrededor del frasco (k de 0 a 1)
    envolver(k) { for (const m of F.etiqueta.children) { const n = m.geometry.index.count; m.geometry.setDrawRange(0, Math.round(n * Math.min(1, Math.max(0, k)) / 6) * 6); } },
  };
  X.reiniciar(); asentar(0);
  return X;
}
