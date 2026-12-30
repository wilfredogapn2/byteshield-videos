# Plano «bóveda» (Blender/Cycles): sala oscura de suelo pulido con dos vitrinas; dentro, dos cristales de cuatro puntas que brillan:
# Gemini 4 Hydrogen (azul) y Gemini 4 Carbon (violeta). Desde el fotograma 100 salta la alarma roja giratoria y la vitrina de Carbon se queda vacía.
import bpy, bmesh, sys, math, os, mathutils
out, W, H, SPP = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4])
unico = int(sys.argv[5]) if len(sys.argv) > 5 else None
BASE = os.path.dirname(os.path.abspath(__file__))
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = SPP; sc.cycles.use_denoising = True
sc.cycles.max_bounces = 8; sc.cycles.transmission_bounces = 8; sc.render.resolution_x, sc.render.resolution_y = W, H
sc.frame_start, sc.frame_end = 1, 180
sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Medium High Contrast'
wd = bpy.data.worlds.new('w'); sc.world = wd; wd.use_nodes = True; wd.node_tree.nodes['Background'].inputs[0].default_value = (0.012, 0.015, 0.025, 1)
def mat(n, col, rough=0.5, metal=0.0, emis=None, fuerza=0, trans=0.0, ior=1.45, alpha=1.0):
    m = bpy.data.materials.new(n); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    b.inputs['Transmission Weight'].default_value = trans; b.inputs['IOR'].default_value = ior
    if emis: b.inputs['Emission Color'].default_value = (*emis, 1); b.inputs['Emission Strength'].default_value = fuerza
    return m
def caja(n, loc, dim, m, bevel=0):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc); o = bpy.context.object; o.name = n; o.scale = dim; o.data.materials.append(m)
    if bevel:
        bpy.ops.object.transform_apply(scale=True); md = o.modifiers.new('b', 'BEVEL'); md.width = bevel; md.segments = 3
    return o
def estrella(n, r, prof, m, loc):
    me = bpy.data.meshes.new(n); bm = bmesh.new()
    anillo = []
    for k in range(8):
        a = k * math.pi / 4
        rr = r if k % 2 == 0 else r * 0.22
        anillo.append(bm.verts.new((math.cos(a) * rr, 0, math.sin(a) * rr)))
    fr = bm.verts.new((0, -prof, 0)); tr = bm.verts.new((0, prof, 0))
    for k in range(8):
        a, b = anillo[k], anillo[(k + 1) % 8]
        bm.faces.new((a, b, fr)); bm.faces.new((b, a, tr))
    bm.to_mesh(me); bm.free(); o = bpy.data.objects.new(n, me); sc.collection.objects.link(o); o.location = loc; o.data.materials.append(m)
    return o
def tex(n, ruta):
    m = bpy.data.materials.new(n); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear()
    tx = nt.nodes.new('ShaderNodeTexImage'); tx.image = bpy.data.images.load(ruta)
    em = nt.nodes.new('ShaderNodeEmission'); em.inputs['Strength'].default_value = 1.2; o = nt.nodes.new('ShaderNodeOutputMaterial')
    nt.links.new(tx.outputs['Color'], em.inputs['Color']); nt.links.new(em.outputs[0], o.inputs[0]); return m
caja('suelo', (0, 0, -0.01), (20, 20, 0.02), mat('suelo', (0.01, 0.012, 0.016), 0.08, 0.3))
caja('pared', (0, 4, 2), (20, 0.1, 4), mat('pared', (0.015, 0.017, 0.022), 0.6))
M_ped = mat('ped', (0.02, 0.022, 0.026), 0.25, 0.6)
M_vid = mat('vidrio', (1, 1, 1), 0.02, 0, trans=1.0, ior=1.5)
cristales = {}
for nombre, x, col in [('hydrogen', -0.55, (0.25, 0.6, 1.0)), ('carbon', 0.55, (0.65, 0.35, 1.0))]:
    caja(f'ped_{nombre}', (x, 0, 0.5), (0.5, 0.5, 1.0), M_ped, bevel=0.01)
    for k, (dx, dy, sx, sy) in enumerate([(0, -0.23, 0.46, 0.008), (0, 0.23, 0.46, 0.008), (-0.23, 0, 0.008, 0.46), (0.23, 0, 0.008, 0.46)]):
        caja(f'vit_{nombre}{k}', (x + dx, dy, 1.28), (sx, sy, 0.56), M_vid)
    caja(f'vit_{nombre}t', (x, 0, 1.56), (0.46, 0.46, 0.008), M_vid)
    led = mat(f'led_{nombre}', (0, 0, 0), emis=col, fuerza=12)
    for k, (dx, dy, sx, sy) in enumerate([(0, -0.235, 0.47, 0.006), (0, 0.235, 0.47, 0.006), (-0.235, 0, 0.006, 0.47), (0.235, 0, 0.006, 0.47)]):
        caja(f'led_{nombre}{k}', (x + dx, dy, 1.003), (sx, sy, 0.006), led)
    bpy.ops.mesh.primitive_plane_add(size=1, location=(x, -0.252, 0.82)); p = bpy.context.object; p.scale = (0.36, 0.1, 1); p.rotation_euler = (math.radians(90), 0, 0)
    p.data.materials.append(tex(f'placa_{nombre}', f'{BASE}/placa_{nombre}.png'))
    vid = mat(f'cristal_{nombre}', (0.85, 0.9, 1.0), 0.04, 0, trans=1.0, ior=1.6)
    e = estrella(f'est_{nombre}', 0.19, 0.06, vid, (x, 0, 1.28))
    nuc = estrella(f'nuc_{nombre}', 0.09, 0.025, mat(f'luz_{nombre}', (0, 0, 0), emis=col, fuerza=40), (x, 0, 1.28))
    bpy.ops.object.light_add(type='POINT', location=(x, -0.05, 1.28)); pl = bpy.context.object; pl.data.energy = 40; pl.data.color = col; pl.data.shadow_soft_size = 0.05
    bpy.ops.object.light_add(type='SPOT', location=(x, 0, 3.0)); sp = bpy.context.object; sp.data.energy = 120; sp.data.spot_size = math.radians(12); sp.data.spot_blend = 0.4
    for o in (e, nuc):
        o.rotation_euler = (0, 0, 0); o.keyframe_insert('rotation_euler', frame=1)
        o.rotation_euler = (0, math.radians(70), 0); o.keyframe_insert('rotation_euler', frame=180)
        for fc in (o.animation_data.action.fcurves if hasattr(o.animation_data.action, 'fcurves') else []):
            for kp in fc.keyframe_points: kp.interpolation = 'LINEAR'
    cristales[nombre] = (e, nuc, pl)
bpy.ops.object.light_add(type='POINT', location=(0, -0.8, 2.0)); rp = bpy.context.object; rp.data.color = (1, 0.06, 0.04); rp.data.energy = 0; rp.data.keyframe_insert('energy', frame=100); rp.data.energy = 120; rp.data.keyframe_insert('energy', frame=106)
# Carbon desaparece de su vitrina a partir del fotograma 104 (robado)
for o in cristales['carbon'][:2]:
    o.hide_render = False; o.keyframe_insert('hide_render', frame=103); o.hide_render = True; o.keyframe_insert('hide_render', frame=104)
pl = cristales['carbon'][2]; pl.data.keyframe_insert('energy', frame=103); pl.data.energy = 0; pl.data.keyframe_insert('energy', frame=104)
bpy.ops.object.light_add(type='AREA', location=(0, -3.0, 0.6)); fl = bpy.context.object; fl.data.energy = 0; fl.data.size = 2; fl.data.color = (0.6, 0.7, 1); fl.rotation_euler = (math.radians(90), 0, 0)
sc.view_settings.exposure = 0.6
# alarma roja giratoria en el techo
bpy.ops.object.light_add(type='SPOT', location=(0, 0.8, 2.8)); al = bpy.context.object; al.data.color = (1, 0.05, 0.03); al.data.spot_size = math.radians(50); al.data.spot_blend = 0.6
al.data.energy = 0; al.data.keyframe_insert('energy', frame=99); al.data.energy = 1500; al.data.keyframe_insert('energy', frame=104)
for fr in range(100, 181, 10):
    a = (fr - 100) / 30 * 2 * math.pi
    al.rotation_euler = (math.radians(30), 0, a); al.keyframe_insert('rotation_euler', frame=fr)
cd = bpy.data.cameras.new('c'); cd.lens = 30; cd.sensor_fit = 'VERTICAL'; cd.dof.use_dof = True; cd.dof.aperture_fstop = 2.4
foco = bpy.data.objects.new('foco', None); sc.collection.objects.link(foco); cd.dof.focus_object = foco
cam = bpy.data.objects.new('cam', cd); sc.collection.objects.link(cam); sc.camera = cam
def apunta(o, t): o.rotation_euler = (mathutils.Vector(t) - o.location).to_track_quat('-Z', 'Y').to_euler()
for fr, loc, mira in [(1, (-0.9, -2.2, 1.5), (-0.55, 0, 1.25)), (100, (0.2, -2.0, 1.45), (0.0, 0, 1.2)), (180, (0.85, -1.6, 1.45), (0.55, 0, 1.25))]:
    cam.location = loc; apunta(cam, mira); cam.keyframe_insert('location', frame=fr); cam.keyframe_insert('rotation_euler', frame=fr)
    foco.location = mira; foco.keyframe_insert('location', frame=fr)
os.makedirs(out, exist_ok=True); sc.render.image_settings.file_format = 'PNG'
for fr in ([unico] if unico else range(1, 181, 2)):
    sc.frame_set(fr); sc.render.filepath = f'{out}/f{fr:04d}.png'; bpy.ops.render.render(write_still=True)
print('HECHO')
