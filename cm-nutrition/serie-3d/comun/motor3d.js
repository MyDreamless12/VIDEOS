// Motor 3D de la serie «creatina en 3D» de CM Nutrition (Three.js, sin tarjeta de video).
//
// Cada cuadro se arma sumando N tomas de la misma escena. En cada toma se mueven un poco:
//   · la cámara dentro del pixel            → bordes lisos
//   · la cámara dentro del lente            → profundidad de campo (fondo desenfocado)
//   · el tiempo dentro del obturador        → desenfoque de movimiento
//   · la luz principal dentro de su panel   → sombras suaves
//   · la luz del domo sobre la media esfera → sombra de ambiente en rincones y contactos
// El patrón es el mismo en todos los cuadros, así que la imagen no parpadea.
// Después: brillo (bloom), curva de color de cine y viñeta.

export function crearMotor(THREE, { canvas, W = 1080, H = 1920, N = 12 } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(1); renderer.setSize(W, H, false);
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;          // el color final lo convierte la última pasada
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.shadowMap.autoUpdate = true;
  renderer.autoClear = false;

  const op = (w, h, tipo, depth = false) => new THREE.WebGLRenderTarget(w, h, { type: tipo, format: THREE.RGBAFormat, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: depth, stencilBuffer: false });
  const rtToma = op(W, H, THREE.HalfFloatType, true), rtSuma = op(W, H, THREE.HalfFloatType);
  const b = [4, 8, 16, 32].map(k => [op(W / k | 0, H / k | 0, THREE.HalfFloatType), op(W / k | 0, H / k | 0, THREE.HalfFloatType)]);

  const camQ = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), esQ = new THREE.Scene();
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); quad.frustumCulled = false; esQ.add(quad);
  const V = 'varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0., 1.); }';
  const mk = (uniforms, frag, extra = {}) => new THREE.ShaderMaterial({ uniforms, vertexShader: V, fragmentShader: 'varying vec2 u;\n' + frag, depthTest: false, depthWrite: false, ...extra });
  const mSuma = mk({ t: { value: null }, k: { value: 1 } }, 'uniform sampler2D t; uniform float k; void main(){ vec3 c = min(texture2D(t, u).rgb, vec3(24.)); gl_FragColor = vec4(c * k, k); }',
    { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendEquation: THREE.AddEquation, transparent: true });
  const mBaja = mk({ t: { value: null }, px: { value: new THREE.Vector2() }, umbral: { value: 0 } }, `uniform sampler2D t; uniform vec2 px; uniform float umbral;
    vec3 s(vec2 o){ vec3 c = texture2D(t, u + o * px).rgb; if (umbral > 0.) { float l = max(c.r, max(c.g, c.b)); c *= smoothstep(umbral, umbral * 2.2, l); } return c; }
    void main(){ gl_FragColor = vec4((s(vec2(0.)) * 4. + s(vec2(-1.,-1.)) * 2. + s(vec2(1.,-1.)) * 2. + s(vec2(-1.,1.)) * 2. + s(vec2(1.,1.)) * 2. + s(vec2(0.,2.)) + s(vec2(0.,-2.)) + s(vec2(2.,0.)) + s(vec2(-2.,0.))) / 16., 1.); }`);
  const mBlur = mk({ t: { value: null }, d: { value: new THREE.Vector2() } }, `uniform sampler2D t; uniform vec2 d;
    void main(){ vec3 c = texture2D(t, u).rgb * .227; c += (texture2D(t, u + d * 1.385).rgb + texture2D(t, u - d * 1.385).rgb) * .3162; c += (texture2D(t, u + d * 3.231).rgb + texture2D(t, u - d * 3.231).rgb) * .0703; gl_FragColor = vec4(c, 1.); }`);
  const mFin = mk({ t: { value: null }, b0: { value: b[0][0].texture }, b1: { value: b[1][0].texture }, b2: { value: b[2][0].texture }, b3: { value: b[3][0].texture }, bloom: { value: 0.5 }, expo: { value: 1 }, vin: { value: 0.35 }, sat: { value: 1.06 }, negro: { value: 0 }, flash: { value: 0 } }, `
    uniform sampler2D t, b0, b1, b2, b3; uniform float bloom, expo, vin, sat, negro, flash;
    // curva tipo cine (ajuste de ACES de S. Hill), con un poco menos de contraste
    vec3 aces(vec3 v){ const mat3 a = mat3(.59719,.07600,.02840, .35458,.90834,.13383, .04823,.01566,.83777); const mat3 o = mat3(1.60475,-.10208,-.00327, -.53108,1.10813,-.07276, -.07367,-.00605,1.07602);
      v = a * v; vec3 n = v * (v + .0245786) - .000090537, d = v * (.983729 * v + .4329510) + .238081; return clamp(o * (n / d), 0., 1.); }
    void main(){ vec3 c = texture2D(t, u).rgb;
      c += bloom * (texture2D(b0, u).rgb * .9 + texture2D(b1, u).rgb * .8 + texture2D(b2, u).rgb * .7 + texture2D(b3, u).rgb * .6) * .33;
      vec2 q = (u - .5) * vec2(1., 1.25); c *= 1. - vin * smoothstep(.25, .95, length(q));
      c = aces(c * expo * 1.55); float l = dot(c, vec3(.2126, .7152, .0722)); c = max(mix(vec3(l), c, sat), 0.);
      c = mix(c, vec3(1.), flash) * (1. - negro);
      c = mix(c * 12.92, 1.055 * pow(c, vec3(1. / 2.4)) - .055, step(.0031308, c));
      float g = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5; gl_FragColor = vec4(c + g / 255., 1.); }`);
  const pasa = (mat, destino, limpia = true) => { quad.material = mat; renderer.setRenderTarget(destino); if (limpia) { renderer.setClearColor(0x000000, 0); renderer.clear(); } renderer.render(esQ, camQ); };

  // patrones fijos de las N tomas
  const halton = (i, b0) => { let f = 1, r = 0; while (i > 0) { f /= b0; r += f * (i % b0); i = Math.floor(i / b0); } return r; };
  const patrones = {};
  const patron = (n) => patrones[n] ||= Array.from({ length: n }, (_, i) => {
    const a = i * 2.399963, r = Math.sqrt((i + .5) / n);
    const j = (i * 5 + 2) % n, aj = j * 2.399963 + 1.3, rj = Math.sqrt((j + .5) / n);
    const m = (i * 7 + 3) % n, am = m * 2.399963 + .4, z = 1 - (m + .5) / n * .92;                 // domo: cenit → casi horizonte
    return { px: halton(i + 1, 2) - .5, py: halton(i + 1, 3) - .5, lx: r * Math.cos(a), ly: r * Math.sin(a), sx: rj * Math.cos(aj), sy: rj * Math.sin(aj), dt: ((i * 3 + 1) % n + .5) / n - .5, domo: [Math.sqrt(1 - z * z) * Math.cos(am), z, Math.sqrt(1 - z * z) * Math.sin(am)] };
  });

  const _d = new THREE.Vector3(), _u = new THREE.Vector3(), _r = new THREE.Vector3(), _f = new THREE.Vector3(), _p = new THREE.Vector3(), _q = new THREE.Quaternion();
  const ahora = { n: N };

  // pantalla dividida: E.corte = { x0, x1, lado } → solo se dibuja a un lado (lado 1 = derecha) de la línea que va de x0 (abajo) a x1 (arriba), de 0 a 1
  const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Vector3(), _pl = new THREE.Plane();
  function planoCorte(E, c) { const k = E.corte; c.updateProjectionMatrix(); c.matrixWorldInverse.copy(c.matrixWorld).invert(); _a.set(k.x0 * 2 - 1, -1, .5).unproject(c); _b.set(k.x1 * 2 - 1, 1, .5).unproject(c); c.getWorldPosition(_c); _pl.setFromCoplanarPoints(_c, _a, _b); _d.set(k.lado > 0 ? 1 : -1, 0, .5).unproject(c); if (_pl.distanceToPoint(_d) < 0) _pl.negate(); return _pl; }

  // capas: [{ esc, x0, x1 }] — cada capa es una escena creada con luces(); rect opcional para pantalla dividida
  function toma(E, s, W2, H2) {
    const c = E.camara;
    _p.copy(c.position); _q.copy(c.quaternion);
    if (E.lente > 0) {                                                    // lente: se mueve la cámara y se vuelve a apuntar al foco
      c.getWorldDirection(_f); const dist = E.foco; _d.copy(c.position).addScaledVector(_f, dist);
      _r.setFromMatrixColumn(c.matrixWorld, 0); _u.setFromMatrixColumn(c.matrixWorld, 1);
      c.position.addScaledVector(_r, s.lx * E.lente).addScaledVector(_u, s.ly * E.lente);
      const up = c.up.clone(); c.up.copy(_u); c.lookAt(_d); c.up.copy(up);
    }
    c.aspect = W2 / H2; c.setViewOffset(W2, H2, s.px + (E.dx || 0) * W2, s.py + (E.dy || 0) * H2, W2, H2); c.updateMatrixWorld();
    renderer.clippingPlanes = E.corte ? [planoCorte(E, c)] : [];
    if (E.sol) { const k = E.sol, b = k.userData.base; k.position.set(b.x + s.sx * k.userData.panel, b.y + s.sy * k.userData.panel * .6, b.z - s.sx * k.userData.panel * .5); }
    if (E.domo) { const k = E.domo, o = k.target.position; k.position.set(o.x + s.domo[0] * k.userData.r, o.y + s.domo[1] * k.userData.r, o.z + s.domo[2] * k.userData.r); }
    renderer.render(E.escena, c);
    c.position.copy(_p); c.quaternion.copy(_q); c.updateMatrixWorld();
  }

  // cuadro(t, lista, opciones): lista = [{ E, actualiza(tt), recorte? }]
  function cuadro(t, lista, o = {}) {
    const n = o.n || N, P = patron(n), obt = (o.obturador ?? .5) / 30;
    renderer.setRenderTarget(rtSuma); renderer.setClearColor(0x000000, 0); renderer.clear();
    for (const s of P) {
      renderer.setRenderTarget(rtToma); renderer.setScissorTest(false); renderer.setClearColor(0x000000, 1); renderer.clear();
      lista.forEach((L, i) => { L.actualiza(t + s.dt * obt); const fo = L.E.escena.background; if (i) L.E.escena.background = null;      // el fondo de la segunda escena borraría la primera
        renderer.setRenderTarget(rtToma); if (L.recorte) L.recorte(renderer); renderer.clearDepth(); toma(L.E, s, W, H); L.E.escena.background = fo; });
      mSuma.uniforms.t.value = rtToma.texture; mSuma.uniforms.k.value = 1 / n; pasa(mSuma, rtSuma, false);
    }
    let src = rtSuma, w = W, h = H;
    b.forEach(([a, c], i) => { mBaja.uniforms.t.value = src.texture; mBaja.uniforms.px.value.set(1 / w, 1 / h).multiplyScalar(i ? 1 : 1.6); mBaja.uniforms.umbral.value = i ? 0 : (o.umbral ?? .95); pasa(mBaja, a);
      w = a.width; h = a.height; for (let k = 0; k < 2; k++) { mBlur.uniforms.t.value = a.texture; mBlur.uniforms.d.value.set(1 / w, 0); pasa(mBlur, c); mBlur.uniforms.t.value = c.texture; mBlur.uniforms.d.value.set(0, 1 / h); pasa(mBlur, a); } src = a; });
    const U = mFin.uniforms; U.t.value = rtSuma.texture; U.bloom.value = o.bloom ?? .5; U.expo.value = o.expo ?? 1; U.vin.value = o.vin ?? .35; U.sat.value = o.sat ?? 1.06; U.negro.value = o.negro ?? 0; U.flash.value = o.flash ?? 0;
    pasa(mFin, null); renderer.setRenderTarget(null);
  }

  // escena con sus dos luces: sol (panel con sombra suave) y domo (sombra de ambiente)
  function escena({ fondo = 0x202020, niebla = null, sol = 0xffffff, kSol = 3, posSol = [6, 10, 8], panel = 1.2, domo = 0xbfd0ff, kDomo = 1.6, radio = 12, centro = [0, 0, 0], fov = 32, lente = 0, foco = 20, mapa = 1024, env = null, kEnv = .5 } = {}) {
    const s = new THREE.Scene(); s.background = new THREE.Color(fondo); if (niebla) s.fog = new THREE.Fog(niebla[0], niebla[1], niebla[2]);
    const pon = (L, r, tam) => { L.castShadow = true; L.shadow.mapSize.set(tam, tam); const k = L.shadow.camera; k.left = -r; k.right = r; k.top = r; k.bottom = -r; k.near = .1; k.far = r * 6; L.shadow.bias = -.0006; L.shadow.normalBias = r * .004; L.target.position.set(...centro); s.add(L, L.target); return L; };
    const S = pon(new THREE.DirectionalLight(sol, kSol), radio, mapa); S.userData.base = new THREE.Vector3(...posSol).normalize().multiplyScalar(radio * 2.5).add(S.target.position); S.userData.panel = panel; S.position.copy(S.userData.base);
    const D = pon(new THREE.DirectionalLight(domo, kDomo), radio, Math.max(512, mapa / 2)); D.userData.r = radio * 2.5; D.shadow.radius = 2.5;
    if (env) { s.environment = env; s.environmentIntensity = kEnv; }
    const c = new THREE.PerspectiveCamera(fov, W / H, .1, 400);
    return { escena: s, sol: S, domo: D, camara: c, lente, foco };
  }

  // ambiente para reflejos: cuarto con paneles de luz
  function ambiente(paneles, cielo = 0x22262c, piso = 0x0c0d10) {
    const s = new THREE.Scene();
    const g = new THREE.SphereGeometry(60, 24, 16), col = new Float32Array(g.attributes.position.count * 3), a = new THREE.Color(cielo), c = new THREE.Color(piso), m = new THREE.Color();
    for (let i = 0; i < g.attributes.position.count; i++) { const y = g.attributes.position.getY(i) / 60; m.copy(c).lerp(a, Math.min(1, Math.max(0, y * 1.5 + .5))); m.toArray(col, i * 3); }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3)); s.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
    for (const [w, h, color, k, pos] of paneles) { const q = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k), side: THREE.DoubleSide })); q.position.set(...pos); q.lookAt(0, 0, 0); s.add(q); }
    const pm = new THREE.PMREMGenerator(renderer), e = pm.fromScene(s, .02).texture; pm.dispose(); return e;
  }
  return { renderer, cuadro, escena, ambiente, ahora };
}
