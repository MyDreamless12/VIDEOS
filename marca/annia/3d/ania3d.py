"""Doctora Ania en 3D (Blender 4.0, estilo caricatura con contorno).

Uso:  blender -b --factory-startup --python marca/annia/3d/ania3d.py -- <salida_sin_extension> [vistas|giro|blend] [ancho]
  vistas: frente, 3/4, perfil y espalda en PNG (salida-frente.png, ...)
  giro:   cuadros PNG de un giro de 360° (salida-giro-0000.png ...)
  blend:  guarda solo el archivo .blend editable

Medidas tomadas del dibujo original (sprite pose3): X = (x - 830) / 1000, Z = (2430 - y) / 1000. La cara es la del dibujo,
proyectada de frente sobre una cabeza con su misma silueta.
"""
import bpy, bmesh, math, os, sys
from mathutils import Vector

AQUI = os.path.dirname(os.path.abspath(__file__))
args = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
SALIDA = args[0] if args else os.path.join(AQUI, 'render', 'ania3d')
MODO = args[1] if len(args) > 1 else 'vistas'
ANCHO = int(args[2]) if len(args) > 2 else 1200


def lin(h):
    h = h.lstrip('#'); c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple((x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4) for x in c) + (1.0,)


FUR, FUR2, PEACH, DARK = '#928F8B', '#7C7874', '#F4C690', '#363636'
COAT, COAT2, LINE, TOP, PANT, SHOE, SHOE2 = '#F4F6F8', '#CCDCED', '#4E4E4E', '#4680CE', '#245AA8', '#FC4E56', '#BE3C46'

# ---------------- escena ----------------
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = 'BLENDER_EEVEE'
sc.view_settings.view_transform = 'Standard'
sc.render.film_transparent = False
w = bpy.data.worlds.new('mundo'); sc.world = w; w.use_nodes = True
w.node_tree.nodes['Background'].inputs['Color'].default_value = lin('#EAF2FB'); w.node_tree.nodes['Background'].inputs['Strength'].default_value = 1.0
sc.eevee.taa_render_samples = 32


def material(nombre, color, sombra=0.78, contorno=False):
    m = bpy.data.materials.new(nombre); m.use_nodes = True
    nt = m.node_tree; N = nt.nodes; L = nt.links
    for n in list(N): N.remove(n)
    out = N.new('ShaderNodeOutputMaterial')
    if contorno:
        e = N.new('ShaderNodeEmission'); e.inputs['Color'].default_value = color; L.new(e.outputs[0], out.inputs['Surface'])
        m.use_backface_culling = True; m.shadow_method = 'NONE'
        return m
    dif = N.new('ShaderNodeBsdfDiffuse'); s2r = N.new('ShaderNodeShaderToRGB'); ramp = N.new('ShaderNodeValToRGB')
    L.new(dif.outputs[0], s2r.inputs[0]); L.new(s2r.outputs['Color'], ramp.inputs['Fac'])
    cr = ramp.color_ramp; cr.interpolation = 'CONSTANT'
    cr.elements[0].position = 0.0; cr.elements[0].color = tuple(c * sombra for c in color[:3]) + (1,)
    cr.elements[1].position = 0.18; cr.elements[1].color = color
    e = N.new('ShaderNodeEmission'); L.new(ramp.outputs['Color'], e.inputs['Color']); L.new(e.outputs[0], out.inputs['Surface'])
    m['ramp'] = ramp.name
    return m


MAT = {k: material(k, lin(v), s) for k, v, s in [
    ('pelo', FUR, .8), ('pelo2', FUR2, .82), ('durazno', PEACH, .85), ('oscuro', DARK, .9), ('bata', COAT, .86), ('bata2', COAT2, .9),
    ('filipina', TOP, .78), ('pantalon', PANT, .75), ('tenis', SHOE, .78), ('tenis2', SHOE2, .8), ('gris', '#D2D6DA', .85)]}
MAT['contorno'] = material('contorno', lin(LINE), contorno=True)
MAT['contorno_pelo'] = material('contorno_pelo', lin('#5E5B58'), contorno=True)


def objeto(nombre, malla, mat, suave=True, contorno=None, grosor=.006, subdiv=0):
    ob = bpy.data.objects.new(nombre, malla); bpy.context.collection.objects.link(ob)
    ob.data.materials.append(MAT[mat])
    if suave:
        for p in ob.data.polygons: p.use_smooth = True
    if subdiv:
        m = ob.modifiers.new('sub', 'SUBSURF'); m.levels = subdiv; m.render_levels = subdiv
    if contorno:
        ob.data.materials.append(MAT[contorno])
        m = ob.modifiers.new('contorno', 'SOLIDIFY'); m.thickness = grosor; m.offset = 1; m.use_flip_normals = True; m.material_offset = 1; m.use_rim = False
    return ob


def tubo(nombre, puntos, radios, mat, n=20, contorno='contorno', tapas=True, grosor=.006):
    """Tubo suave por una lista de puntos 3D con radio variable (extremidades, cuello)."""
    bm = bmesh.new(); anillos = []
    for i, (p, r) in enumerate(zip(puntos, radios)):
        p = Vector(p); t = (Vector(puntos[min(i + 1, len(puntos) - 1)]) - Vector(puntos[max(i - 1, 0)])).normalized()
        a = Vector((1, 0, 0)) if abs(t.x) < .9 else Vector((0, 0, 1)); u = (a - t * t.dot(a)).normalized(); v = t.cross(u).normalized()
        if v.y < 0: v = -v
        rx, ry = (r, r) if not isinstance(r, tuple) else r
        anillos.append([bm.verts.new(p + u * math.cos(2 * math.pi * k / n) * rx + v * math.sin(2 * math.pi * k / n) * ry) for k in range(n)])
    for a, b in zip(anillos, anillos[1:]):
        for k in range(n): bm.faces.new((a[k], a[(k + 1) % n], b[(k + 1) % n], b[k]))
    if tapas:
        for ring, rev in ((anillos[0], True), (anillos[-1], False)):
            c = bm.verts.new(sum((v.co for v in ring), Vector()) / n)
            for k in range(n): bm.faces.new((ring[k], ring[(k + 1) % n], c) if not rev else (ring[(k + 1) % n], ring[k], c))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(nombre); bm.to_mesh(me); bm.free()
    return objeto(nombre, me, mat, contorno=contorno, grosor=grosor)


def bezier(puntos, n=6):
    """Curva suave (Catmull-Rom) por puntos de control."""
    P = [Vector(p) for p in puntos]; out = []
    for i in range(len(P) - 1):
        p0, p1, p2, p3 = P[max(i - 1, 0)], P[i], P[i + 1], P[min(i + 2, len(P) - 1)]
        for k in range(n):
            t = k / n; t2, t3 = t * t, t * t * t
            out.append(0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3))
    out.append(P[-1]); return out


def interp(tabla, y):
    for (y0, v0), (y1, v1) in zip(tabla, tabla[1:]):
        if y0 <= y <= y1: return v0 + (v1 - v0) * (y - y0) / (y1 - y0)
    return tabla[0][1] if y < tabla[0][0] else tabla[-1][1]


# ---------------- cabeza con la silueta del dibujo ----------------
HC = Vector((-0.013, 0.0, 2.05))      # centro de la cabeza (sprite x 817, y 380)
ANCHO_CAB = [(140, 0), (148, .10), (160, .16), (180, .21), (210, .25), (260, .275), (320, .285), (380, .30), (440, .315), (500, .31), (540, .285), (575, .235), (605, .165), (625, .10), (640, .04), (645, 0)]
FONDO_CAB = [(140, 0), (160, .12), (200, .20), (260, .235), (380, .25), (500, .24), (560, .21), (610, .15), (645, 0)]
bpy.ops.mesh.primitive_uv_sphere_add(segments=72, ring_count=56, radius=1)
cab = bpy.context.active_object; cab.name = 'cabeza'
for v in cab.data.vertices:
    x, y, z = v.co; ys = 392.5 - z * 252.5; r = math.hypot(x, y)
    hw, hd = interp(ANCHO_CAB, ys), interp(FONDO_CAB, ys)
    X, Y = (x / r * hw, y / r * hd) if r > 1e-6 else (0, 0)
    if Y < 0:   # hocico al frente
        Y -= .065 * math.exp(-(X / .11) ** 2) * math.exp(-((ys - 515) / 58) ** 2)
        Y += .02 * math.exp(-((ys - 330) / 60) ** 2) * (1 - math.exp(-(X / .09) ** 2))   # cuencas de los ojos un poco hundidas
    v.co = (X, Y, (380 - ys) / 1000)
cab.location = HC
for p in cab.data.polygons: p.use_smooth = True
cab.data.materials.append(MAT['pelo'])
# material de la cabeza: pelo con la cara original proyectada de frente
mc = material('cara', lin(FUR), .8); cab.data.materials[0] = mc
N, L = mc.node_tree.nodes, mc.node_tree.links
ramp = N[mc['ramp']]; emi = [n for n in N if n.type == 'EMISSION'][0]
tc, sep, comb, mp, img = N.new('ShaderNodeTexCoord'), N.new('ShaderNodeSeparateXYZ'), N.new('ShaderNodeCombineXYZ'), N.new('ShaderNodeMapping'), N.new('ShaderNodeTexImage')
img.image = bpy.data.images.load(os.path.join(AQUI, 'cara-calcomania.png')); img.extension = 'CLIP'
L.new(tc.outputs['Object'], sep.inputs[0]); L.new(sep.outputs['X'], comb.inputs['X']); L.new(sep.outputs['Z'], comb.inputs['Y'])
mp.inputs['Scale'].default_value = (1 / .75, 1 / .662, 1); mp.inputs['Location'].default_value = (.377 / .75, .302 / .662, 0)
L.new(comb.outputs[0], mp.inputs['Vector']); L.new(mp.outputs[0], img.inputs['Vector'])
geo, sepn, mr, mul, mix = N.new('ShaderNodeNewGeometry'), N.new('ShaderNodeSeparateXYZ'), N.new('ShaderNodeMapRange'), N.new('ShaderNodeMath'), N.new('ShaderNodeMixRGB')
L.new(geo.outputs['Normal'], sepn.inputs[0]); L.new(sepn.outputs['Y'], mr.inputs['Value'])
mr.inputs['From Min'].default_value = -.5; mr.inputs['From Max'].default_value = -.12; mr.inputs['To Min'].default_value = 1; mr.inputs['To Max'].default_value = 0
mul.operation = 'MULTIPLY'; L.new(mr.outputs[0], mul.inputs[0]); L.new(img.outputs['Alpha'], mul.inputs[1])
L.new(mul.outputs[0], mix.inputs['Fac']); L.new(ramp.outputs['Color'], mix.inputs['Color1']); L.new(img.outputs['Color'], mix.inputs['Color2'])
L.new(mix.outputs[0], emi.inputs['Color'])
cab.data.materials.append(MAT['contorno_pelo'])
m = cab.modifiers.new('contorno', 'SOLIDIFY'); m.thickness = .006; m.offset = 1; m.use_flip_normals = True; m.material_offset = 1; m.use_rim = False


# orejas: triángulos con volumen e interior durazno
def oreja(nombre, base, ang, alto=.29, ancho=.205):
    bm = bmesh.new()
    fl, fr, tip, bk = bm.verts.new((-ancho / 2, -.012, 0)), bm.verts.new((ancho / 2, -.012, 0)), bm.verts.new((0, .02, alto)), bm.verts.new((0, .07, .02))
    for f in ((fl, fr, tip), (fl, tip, bk), (fr, bk, tip), (fl, bk, fr)): bm.faces.new(f)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(nombre); bm.to_mesh(me); bm.free()
    ob = objeto(nombre, me, 'pelo', suave=False, contorno='contorno_pelo', grosor=.005)
    ob.location = base; ob.rotation_euler = (math.radians(-8), math.radians(ang), 0)
    bm = bmesh.new(); s = .74
    a, b, c = bm.verts.new((-ancho / 2 * s, -.024, .025)), bm.verts.new((ancho / 2 * s, -.024, .025)), bm.verts.new((0, -.006, alto * .84))
    bm.faces.new((a, b, c)); me = bpy.data.meshes.new(nombre + '_in'); bm.to_mesh(me); bm.free()
    inn = objeto(nombre + '_in', me, 'durazno', suave=False); inn.parent = ob
    return ob


oreja('oreja_izq', HC + Vector((-.16, .03, .17)), -14)
oreja('oreja_der', HC + Vector((.16, .03, .18)), 12)
# bigotes
for lado in (-1, 1):
    for k, (dz, dy, ln) in enumerate([(.02, .00, .30), (-.02, .02, .33), (-.06, .04, .28)]):
        cu = bpy.data.curves.new(f'bigote{lado}{k}', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = .0028; cu.bevel_resolution = 2
        sp = cu.splines.new('POLY'); pts = [HC + Vector((lado * .075, -.24, -.06 + dz * .5)), HC + Vector((lado * (.075 + ln * .5), -.20 + dy, -.05 + dz)), HC + Vector((lado * (.075 + ln), -.14 + dy, -.06 + dz * 1.8))]
        sp.points.add(len(pts) - 1)
        for p, q in zip(sp.points, pts): p.co = (q.x, q.y, q.z, 1)
        ob = bpy.data.objects.new(cu.name, cu); bpy.context.collection.objects.link(ob); ob.data.materials.append(MAT['oscuro'])

# mechones de pelo en las mejillas (como en el dibujo)
for lado in (-1, 1):
    for k, (dz, ln, ang) in enumerate([(-.09, .07, -10), (-.13, .065, -32), (-.165, .05, -52)]):
        bpy.ops.mesh.primitive_cone_add(vertices=12, radius1=.032, radius2=0, depth=ln, location=HC + Vector((lado * .285, -.02, dz)))
        c = bpy.context.active_object; c.name = f'cabeza_mechon{lado}{k}'; c.scale = (1, .55, 1)
        c.rotation_euler = (0, math.radians(lado * (90 + ang)), 0); c.data.materials.append(MAT['pelo'])
ctrl = bpy.data.objects.new('cabeza_ctrl', None); bpy.context.collection.objects.link(ctrl); ctrl.location = (0, 0, 1.83)
bpy.context.view_layer.update()
for ob in list(bpy.data.objects):
    if ob.name.startswith(('cabeza', 'oreja', 'bigote')) and ob is not ctrl and ob.parent is None:
        ob.parent = ctrl; ob.matrix_parent_inverse = ctrl.matrix_world.inverted()
ctrl.scale = (1.1, 1.1, 1.1)

# ---------------- cuerpo ----------------
tubo('cuello', [(0, .01, 1.60), (0, .01, 1.72), (0, .0, 1.86)], [(.088, .078), (.085, .076), (.09, .08)], 'pelo', contorno=None)
tubo('filipina', [(0, 0, 1.655), (0, 0, 1.55), (0, 0, 1.40), (0, 0, 1.25), (0, 0, 1.10), (0, 0, .98)], [(.13, .09), (.165, .105), (.165, .105), (.145, .095), (.15, .10), (.16, .105)], 'filipina', contorno=None)
# pecho en V (pelo)
bm = bmesh.new(); a, b, c = bm.verts.new((-.065, -.097, 1.655)), bm.verts.new((.065, -.097, 1.655)), bm.verts.new((0, -.106, 1.53))
bm.faces.new((a, c, b)); me = bpy.data.meshes.new('pecho'); bm.to_mesh(me); bm.free(); objeto('pecho', me, 'pelo', suave=False)


def bata():
    anillos = [(1.665, .2, .12, 30), (1.6, .235, .13, 26), (1.47, .205, .125, 17), (1.32, .19, .122, 13), (1.18, .185, .122, 13), (1.05, .205, .136, 22), (.93, .228, .152, 32), (.83, .248, .166, 40)]
    bm = bmesh.new(); n = 40; filas = []
    for z, rx, ry, gap in anillos:
        fila = []
        for k in range(n + 1):
            ph = math.radians(gap + (360 - 2 * gap) * k / n)
            fila.append(bm.verts.new((rx * math.sin(ph), -ry * math.cos(ph), z)))
        filas.append(fila)
    for a, b in zip(filas, filas[1:]):
        for k in range(n): bm.faces.new((a[k], a[k + 1], b[k + 1], b[k]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new('bata'); bm.to_mesh(me); bm.free()
    ob = objeto('bata', me, 'bata', contorno='contorno', grosor=.005)
    s = ob.modifiers.new('grosor', 'SOLIDIFY'); s.thickness = .008; s.offset = 1
    ob.modifiers.move(ob.modifiers.find('grosor'), 0)
    # cuello de la bata y solapas
    tubo('cuello_bata', [(0, .02, 1.66), (0, .02, 1.70)], [(.12, .105), (.118, .1)], 'bata', n=24, tapas=False, grosor=.004)
    for lado in (-1, 1):
        bm = bmesh.new(); ph = math.radians(30)
        p0 = (lado * .2 * math.sin(ph), -.12 * math.cos(ph) - .006, 1.66); p1 = (lado * .15, -.142, 1.56); p2 = (lado * .075, -.13, 1.40)
        a, b, c = bm.verts.new(p0), bm.verts.new(p1), bm.verts.new(p2); bm.faces.new((a, b, c) if lado > 0 else (a, c, b))
        me = bpy.data.meshes.new(f'solapa{lado}'); bm.to_mesh(me); bm.free()
        objeto(f'solapa{lado}', me, 'bata', suave=False, contorno='contorno', grosor=.004)


bata()
# gafete
bpy.ops.mesh.primitive_plane_add(size=1, location=(.098, -.142, 1.43), rotation=(math.radians(90), 0, math.radians(-12)))
g = bpy.context.active_object; g.name = 'gafete'; g.scale = (.066, .1, 1)
mg = bpy.data.materials.new('gafete'); mg.use_nodes = True; mg.blend_method = 'CLIP'
Ng, Lg = mg.node_tree.nodes, mg.node_tree.links
for n in list(Ng): Ng.remove(n)
o, e, ti, tr_ = Ng.new('ShaderNodeOutputMaterial'), Ng.new('ShaderNodeEmission'), Ng.new('ShaderNodeTexImage'), Ng.new('ShaderNodeBsdfTransparent')
ti.image = bpy.data.images.load(os.path.join(AQUI, 'gafete.png')); mx = Ng.new('ShaderNodeMixShader')
Lg.new(ti.outputs['Color'], e.inputs['Color']); Lg.new(ti.outputs['Alpha'], mx.inputs['Fac']); Lg.new(tr_.outputs[0], mx.inputs[1]); Lg.new(e.outputs[0], mx.inputs[2]); Lg.new(mx.outputs[0], o.inputs['Surface'])
g.data.materials.append(mg)

# brazos (mangas) y patitas
for lado in (-1, 1):
    S = Vector((lado * .228, .0, 1.585)); E = S + Vector((lado * .05, -.02, -.31)); W = E + Vector((lado * .0, -.04, -.285))
    pts = bezier([S, E, W], 5)
    rads = [(.058 if i == 0 else .058 - .015 * i / (len(pts) - 1)) for i in range(len(pts))]
    tubo(f'manga{lado}', pts, rads, 'bata', n=20, grosor=.005)
    tubo(f'puno{lado}', [W + Vector((0, 0, .03)), W], [.046, .047], 'bata', n=20, grosor=.005)
    bpy.ops.mesh.primitive_uv_sphere_add(segments=24, ring_count=16, radius=1, location=W + Vector((0, -.005, -.07)))
    pa = bpy.context.active_object; pa.name = f'pata{lado}'; pa.scale = (.064, .054, .086)
    for p in pa.data.polygons: p.use_smooth = True
    pa.data.materials.append(MAT['pelo'])
    for k in range(3):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=16, ring_count=10, radius=.025, location=W + Vector(((k - 1) * .03, -.035, -.135)))
        d = bpy.context.active_object; d.name = f'dedo{lado}{k}'; d.data.materials.append(MAT['pelo'])
        for p in d.data.polygons: p.use_smooth = True

# pantalón, piernas y tenis
bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=20, radius=1, location=(0, .0, .99))
cad = bpy.context.active_object; cad.name = 'cadera'; cad.scale = (.155, .11, .1); cad.data.materials.append(MAT['pantalon'])
for p in cad.data.polygons: p.use_smooth = True
for lado in (-1, 1):
    H = Vector((lado * .075, 0, .98)); K = Vector((lado * .072, -.01, .53)); A = Vector((lado * .07, 0, .1))
    pts = bezier([H, K, A], 6); n = len(pts)
    rads = [.078 - (.078 - .055) * min(1, i / (n * .5)) if i < n * .5 else (.055 + .006 * math.sin(math.pi * (i - n * .5) / (n * .5)) - .011 * (i - n * .5) / (n * .5)) for i in range(n)]
    tubo(f'pierna{lado}', pts, rads, 'pantalon', contorno=None)
    bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=20, radius=1, location=(lado * .074, -.05, .06))
    t = bpy.context.active_object; t.name = f'tenis{lado}'; t.scale = (.072, .13, .064); t.data.materials.append(MAT['tenis'])
    for p in t.data.polygons: p.use_smooth = True
    bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=12, radius=1, location=(lado * .074, -.052, .016))
    s2 = bpy.context.active_object; s2.name = f'suela{lado}'; s2.scale = (.08, .14, .022); s2.data.materials.append(MAT['tenis2'])
    for p in s2.data.polygons: p.use_smooth = True

# cola: del lado derecho de la cadera, sube y se enrosca
cu = bpy.data.curves.new('cola', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = .024; cu.bevel_resolution = 4; cu.use_fill_caps = True
sp = cu.splines.new('BEZIER'); pts = [(.1, .1, .95), (.27, .16, .9), (.4, .18, 1.02), (.43, .18, 1.25), (.42, .16, 1.45), (.47, .14, 1.58), (.55, .13, 1.56), (.56, .12, 1.49)]
sp.bezier_points.add(len(pts) - 1)
for i, (bp, q) in enumerate(zip(sp.bezier_points, pts)):
    bp.co = q; bp.handle_left_type = bp.handle_right_type = 'AUTO'; bp.radius = 1 - .35 * i / (len(pts) - 1)
cola = bpy.data.objects.new('cola', cu); bpy.context.collection.objects.link(cola); cola.data.materials.append(MAT['pelo'])

# ---------------- luz y cámaras ----------------
sol = bpy.data.objects.new('sol', bpy.data.lights.new('sol', 'SUN')); bpy.context.collection.objects.link(sol)
sol.data.energy = 3.2; sol.rotation_euler = (math.radians(50), math.radians(-25), math.radians(-35))
piv = bpy.data.objects.new('pivote', None); bpy.context.collection.objects.link(piv); piv.location = (0, 0, 1.27)
cam = bpy.data.objects.new('camara', bpy.data.cameras.new('camara')); bpy.context.collection.objects.link(cam); sc.camera = cam
cam.parent = piv; cam.location = (0, -6.4, 0); cam.rotation_euler = (math.radians(90), 0, 0); cam.data.lens = 84


def vista(nombre, ang, w=ANCHO, h=None):
    sc.render.resolution_x = w; sc.render.resolution_y = h or int(w * 1.25)
    piv.rotation_euler = (0, 0, math.radians(ang))
    sc.render.filepath = f'{SALIDA}-{nombre}.png'; bpy.ops.render.render(write_still=True)


bpy.ops.wm.save_as_mainfile(filepath=os.path.join(AQUI, 'ania3d.blend'))
if MODO == 'vistas':
    for nombre, ang in (('frente', 0), ('tres-cuartos', -35), ('perfil', -90), ('espalda', 180)): vista(nombre, ang)
elif MODO == 'giro':
    tot = int(args[3]) if len(args) > 3 else 96
    for f in range(tot): vista(f'giro-{f:04d}', -360 * f / tot)
