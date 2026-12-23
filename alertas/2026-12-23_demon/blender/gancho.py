# Gancho (Blender/Cycles): portátil en un escritorio de noche con una galleta; correo falso de Adobe Sign -> código -> login falso de Microsoft 365 con doble factor -> rojo CUENTA ROBADA.
import bpy, sys, math, os, mathutils
out, W, H, SPP = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4])
unico = int(sys.argv[5]) if len(sys.argv) > 5 else None
BASE = os.path.dirname(os.path.abspath(__file__))
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = SPP; sc.cycles.use_denoising = True
sc.cycles.max_bounces = 4; sc.render.resolution_x, sc.render.resolution_y = W, H
sc.render.fps = 30; sc.frame_start, sc.frame_end = 1, 180
sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Medium High Contrast'
wd = bpy.data.worlds.new('w'); sc.world = wd; wd.use_nodes = True; wd.node_tree.nodes['Background'].inputs[0].default_value = (0.004, 0.005, 0.008, 1)
def mat(n, col, rough=0.5, metal=0.0):
    m = bpy.data.materials.new(n); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    return m
bpy.ops.mesh.primitive_cube_add(size=1); _c = bpy.context.object; CUBO = _c.data; bpy.data.objects.remove(_c)
def caja(n, loc, dim, m, rot=(0, 0, 0), parent=None):
    o = bpy.data.objects.new(n, CUBO); sc.collection.objects.link(o); o.location, o.scale, o.rotation_euler = loc, dim, rot
    if not o.data.materials: o.data.materials.append(None)
    o.material_slots[0].link = 'OBJECT'; o.material_slots[0].material = m
    if parent: o.parent = parent
    return o
M_alu = mat('alu', (0.08, 0.085, 0.1), 0.3, 0.9); M_neg = mat('neg', (0.01, 0.01, 0.012), 0.3)
caja('mesa', (0, 0, 0.74), (2.4, 1.4, 0.04), mat('mesa', (0.18, 0.12, 0.08), 0.4))
caja('pared', (0, 1.1, 1.5), (6, 0.02, 3), mat('pared', (0.05, 0.06, 0.08), 0.9))
caja('base', (0, 0, 0.769), (0.38, 0.26, 0.018), M_alu)
for r in range(5):
    for c in range(13): caja(f'k{r}{c}', (-0.16 + c * 0.0265, -0.06 + r * 0.023, 0.779), (0.022, 0.019, 0.004), M_neg)
bis = bpy.data.objects.new('bis', None); sc.collection.objects.link(bis); bis.location = (0, 0.13, 0.778); bis.rotation_euler = (math.radians(-15), 0, 0)
caja('tapa', (0, 0, 0.125), (0.38, 0.008, 0.25), M_alu, parent=bis)
bpy.ops.mesh.primitive_plane_add(size=1); scr = bpy.context.object; scr.parent = bis
scr.location = (0, -0.0045, 0.127); scr.rotation_euler = (math.radians(90), 0, 0); scr.scale = (0.355, 0.222, 1)
ms = bpy.data.materials.new('pant'); ms.use_nodes = True; nt = ms.node_tree; nt.nodes.clear()
img = bpy.data.images.load(f'{BASE}/pantalla/p0001.png'); img.source = 'SEQUENCE'
tx = nt.nodes.new('ShaderNodeTexImage'); tx.image = img; tx.image_user.frame_duration = 180; tx.image_user.frame_start = 1; tx.image_user.use_auto_refresh = True
em = nt.nodes.new('ShaderNodeEmission'); em.inputs['Strength'].default_value = 1.7; o2 = nt.nodes.new('ShaderNodeOutputMaterial')
nt.links.new(tx.outputs['Color'], em.inputs['Color']); nt.links.new(em.outputs[0], o2.inputs[0]); scr.data.materials.append(ms)
bpy.ops.mesh.primitive_cylinder_add(radius=0.04, depth=0.1, location=(0.38, 0.05, 0.81)); bpy.context.object.data.materials.append(mat('taza', (0.8, 0.8, 0.78), 0.3))
caja('movil', (-0.36, -0.05, 0.765), (0.075, 0.155, 0.008), M_neg, rot=(0, 0, math.radians(15)))
bpy.ops.object.light_add(type='AREA', location=(-0.8, -0.4, 1.5)); l = bpy.context.object; l.data.energy = 14; l.data.color = (1, 0.72, 0.45); l.data.size = 0.4; l.rotation_euler = (math.radians(50), 0, math.radians(-60))
bpy.ops.object.light_add(type='AREA', location=(0.5, 0.9, 1.8)); l = bpy.context.object; l.data.energy = 25; l.data.color = (0.35, 0.5, 1); l.data.size = 1.0; l.rotation_euler = (math.radians(210), 0, 0)
bpy.ops.object.light_add(type='POINT', location=(0, -0.15, 0.95)); lr = bpy.context.object; lr.data.color = (1, 0.1, 0.1)
lr.data.energy = 0; lr.data.keyframe_insert('energy', frame=109); lr.data.energy = 6; lr.data.keyframe_insert('energy', frame=118)

# galleta sobre la mesa (las «cookies» de sesión que se roban)
GAL = mat('galleta', (0.62, 0.38, 0.16), 0.75, 0.0); CHO = mat('choco', (0.12, 0.06, 0.03), 0.5, 0.0)
bpy.ops.mesh.primitive_cylinder_add(radius=0.045, depth=0.012, location=(0.32, -0.12, 0.761)); bpy.context.object.data.materials.append(GAL)
import random; random.seed(3)
for k in range(7):
    ang = random.random() * 6.28; r = random.random() * 0.032
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.006, location=(0.32 + math.cos(ang) * r, -0.12 + math.sin(ang) * r, 0.768)); bpy.context.object.scale[2] = 0.5; bpy.context.object.data.materials.append(CHO)
cd = bpy.data.cameras.new('c'); cd.lens = 22; cd.sensor_fit = 'VERTICAL'; cd.dof.use_dof = True; cd.dof.aperture_fstop = 2.2; cd.dof.focus_object = scr
cam = bpy.data.objects.new('cam', cd); sc.collection.objects.link(cam); sc.camera = cam
def apunta(o, t): o.rotation_euler = (mathutils.Vector(t) - o.location).to_track_quat('-Z', 'Y').to_euler()
cam.location = (0.45, -0.75, 1.15); apunta(cam, (0, 0.1, 0.88)); cam.keyframe_insert('location', frame=1); cam.keyframe_insert('rotation_euler', frame=1)
cam.location = (0.04, -0.46, 1.0); apunta(cam, (0, 0.12, 0.92)); cam.keyframe_insert('location', frame=180); cam.keyframe_insert('rotation_euler', frame=180)
os.makedirs(out, exist_ok=True); sc.render.image_settings.file_format = 'PNG'
for fr in ([unico] if unico else range(1, 181, 2)):
    sc.frame_set(fr); sc.render.filepath = f'{out}/f{fr:04d}.png'; bpy.ops.render.render(write_still=True)
print('HECHO')
