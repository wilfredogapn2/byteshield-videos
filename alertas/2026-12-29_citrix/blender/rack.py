# Plano de rack (Blender/Cycles): sala de servidores; el servidor «XenMobile» pasa de verde a rojo y la sala se tiñe de rojo.
import bpy, sys, math, os, mathutils, random
out, W, H, SPP = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4])
unico = int(sys.argv[5]) if len(sys.argv) > 5 else None
BASE = os.path.dirname(os.path.abspath(__file__))
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = SPP; sc.cycles.use_denoising = True
sc.cycles.max_bounces = 4; sc.render.resolution_x, sc.render.resolution_y = W, H
sc.frame_start, sc.frame_end = 1, 180
sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Medium High Contrast'
wd = bpy.data.worlds.new('w'); sc.world = wd; wd.use_nodes = True; wd.node_tree.nodes['Background'].inputs[0].default_value = (0.003, 0.005, 0.01, 1)
def mat(n, col, rough=0.5, metal=0.0, emis=None, fuerza=0):
    m = bpy.data.materials.new(n); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    if emis: b.inputs['Emission Color'].default_value = (*emis, 1); b.inputs['Emission Strength'].default_value = fuerza
    return m
def caja(n, loc, dim, m, bevel=0):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc); o = bpy.context.object; o.name = n; o.scale = dim
    o.data.materials.append(m)
    if bevel:
        bpy.ops.object.transform_apply(scale=True); md = o.modifiers.new('b', 'BEVEL'); md.width = bevel; md.segments = 3
    return o
def led_mat(n, fase, rojo_desde=None):
    m = bpy.data.materials.new(n); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear()
    o = nt.nodes.new('ShaderNodeOutputMaterial'); em = nt.nodes.new('ShaderNodeEmission'); nt.links.new(em.outputs[0], o.inputs[0])
    col = em.inputs['Color']; fz = em.inputs['Strength']
    for fr in range(1, 181, 6):
        rojo = rojo_desde is not None and fr >= rojo_desde
        col.default_value = (1, 0.05, 0.03, 1) if rojo else (0.1, 1, 0.35, 1); col.keyframe_insert('default_value', frame=fr)
        on = (fr // 6 + fase) % 3 != 0 or rojo
        fz.default_value = (14 if rojo else 8) if on else 1.5; fz.keyframe_insert('default_value', frame=fr)
    for fc in (m.node_tree.animation_data.action.fcurves if hasattr(m.node_tree.animation_data.action, 'fcurves') else []):
        for k in fc.keyframe_points: k.interpolation = 'CONSTANT'
    return m
M_metal = mat('metal', (0.025, 0.027, 0.03), 0.35, 0.85)
M_frente = mat('frente', (0.05, 0.055, 0.06), 0.45, 0.6)
M_rejilla = mat('rejilla', (0.01, 0.01, 0.012), 0.6, 0.3)
caja('suelo', (0, 0, -0.01), (14, 14, 0.02), mat('suelo', (0.035, 0.04, 0.045), 0.25, 0.3))
LEDS = [led_mat(f'led{k}', k) for k in range(3)]
LEDR = [led_mat(f'ledr{k}', k, 100) for k in range(3)]
M_azul = mat('azul', (0, 0, 0), emis=(0.15, 0.5, 1), fuerza=6)
random.seed(7)
def rack(x, rot, principal=False):
    g = []
    caja(f'rack{x}', (x, 0, 1.0), (0.62, 0.9, 2.0), M_metal, bevel=0.01)
    y0 = -0.455
    z = 0.12
    k = 0
    while z < 1.85:
        alto = 0.0445 * (2 if random.random() < 0.4 else 1)
        es_xen = principal and k == 9
        caja(f's{x}_{k}', (x, y0, z + alto / 2), (0.56, 0.02, alto - 0.004), M_frente, bevel=0.002)
        caja(f'r{x}_{k}', (x + 0.05, y0 - 0.011, z + alto / 2), (0.3, 0.002, alto * 0.6), M_rejilla)
        for j in range(4):
            mm = (LEDR if es_xen or (principal and k in (8, 10) ) else LEDS)[(j + k) % 3]
            caja(f'l{x}_{k}_{j}', (x - 0.24 + j * 0.025, y0 - 0.012, z + alto / 2), (0.008, 0.002, 0.008), mm)
        caja(f'b{x}_{k}', (x + 0.25, y0 - 0.012, z + alto / 2), (0.01, 0.002, 0.01), M_azul)
        if es_xen:
            m = bpy.data.materials.new('lcd'); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear()
            im = bpy.data.images.load(f'{BASE}/lcd/l0001.png'); im.source = 'SEQUENCE'; tx = nt.nodes.new('ShaderNodeTexImage'); tx.image = im
            tx.image_user.frame_duration = 180; tx.image_user.use_auto_refresh = True
            o = nt.nodes.new('ShaderNodeOutputMaterial'); em = nt.nodes.new('ShaderNodeEmission'); em.inputs['Strength'].default_value = 2.5
            nt.links.new(tx.outputs['Color'], em.inputs['Color']); nt.links.new(em.outputs[0], o.inputs[0])
            bpy.ops.mesh.primitive_plane_add(size=1, location=(x - 0.04, y0 - 0.013, z + alto / 2)); p = bpy.context.object
            p.scale = (0.2, alto * 0.62 * 0.25 / 0.0445 * 0.0445 * 4, 1); p.rotation_euler = (math.radians(90), 0, 0); p.data.materials.append(m)
            p.scale = (0.2, 0.05, 1)
        z += alto + 0.004; k += 1
rack(0, 0, True)
for x in (-0.68, 0.68, -1.36, 1.36, -2.04, 2.04): rack(x, 0)
# fila de enfrente (de espaldas a la cámara, solo para reflejos) y techo
caja('techo', (0, 0, 2.9), (14, 14, 0.02), mat('techo', (0.02, 0.02, 0.025), 0.8))
for k in range(-3, 4):
    caja(f'tubo{k}', (k * 0.7, -1.4, 2.85), (0.06, 1.2, 0.02), mat(f'tb{k}', (0, 0, 0), emis=(0.7, 0.85, 1), fuerza=5))
bpy.ops.object.light_add(type='AREA', location=(0, -2.2, 2.4)); l = bpy.context.object; l.data.energy = 60; l.data.color = (0.6, 0.75, 1); l.data.size = 2.5
l.rotation_euler = (math.radians(50), 0, 0)
bpy.ops.object.light_add(type='POINT', location=(0, -0.9, 1.0)); lr = bpy.context.object; lr.data.color = (1, 0.06, 0.04)
lr.data.energy = 0; lr.data.keyframe_insert('energy', frame=100); lr.data.energy = 28; lr.data.keyframe_insert('energy', frame=112)
cd = bpy.data.cameras.new('c'); cd.lens = 32; cd.sensor_fit = 'VERTICAL'; cd.dof.use_dof = True; cd.dof.aperture_fstop = 2.0
foco = bpy.data.objects.new('foco', None); sc.collection.objects.link(foco); cd.dof.focus_object = foco
cam = bpy.data.objects.new('cam', cd); sc.collection.objects.link(cam); sc.camera = cam
def apunta(o, t): o.rotation_euler = (mathutils.Vector(t) - o.location).to_track_quat('-Z', 'Y').to_euler()
zx = 0.12 + 9 * 0.06
for fr, loc, mira in [(1, (0.55, -1.2, 0.5), (0.0, -0.45, 0.6)), (100, (0.25, -1.35, 0.9), (0.0, -0.45, zx)), (180, (0.05, -1.05, 0.95), (-0.04, -0.46, zx))]:
    cam.location = loc; apunta(cam, mira); cam.keyframe_insert('location', frame=fr); cam.keyframe_insert('rotation_euler', frame=fr)
    foco.location = mira; foco.keyframe_insert('location', frame=fr)
os.makedirs(out, exist_ok=True); sc.render.image_settings.file_format = 'PNG'
for fr in ([unico] if unico else range(1, 181, 2)):
    sc.frame_set(fr); sc.render.filepath = f'{out}/f{fr:04d}.png'; bpy.ops.render.render(write_still=True)
print('HECHO')
