# Gancho (Blender/Cycles): móvil en un soporte sobre una mesa de noche con una tarjeta bancaria delante; compra de Black Friday, se teclea la tarjeta -> pago completado -> rojo SUS DATOS ROBADOS.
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
wd = bpy.data.worlds.new('w'); sc.world = wd; wd.use_nodes = True; wd.node_tree.nodes['Background'].inputs[0].default_value = (0.004, 0.005, 0.009, 1)
def mat(n, col, rough=0.5, metal=0.0):
    m = bpy.data.materials.new(n); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    return m
def caja(n, loc, dim, m, rot=(0, 0, 0), parent=None, bevel=0):
    bpy.ops.mesh.primitive_cube_add(size=1); o = bpy.context.object; o.name = n
    o.location, o.scale, o.rotation_euler = loc, dim, rot; o.data.materials.append(m)
    if bevel:
        md = o.modifiers.new('b', 'BEVEL'); md.width = bevel; md.segments = 4
    if parent: o.parent = parent
    return o
M_neg = mat('neg', (0.012, 0.012, 0.015), 0.25, 0.3); M_marco = mat('marco', (0.25, 0.26, 0.3), 0.2, 1.0)
caja('mesa', (0, 0, 0.72), (2.4, 1.4, 0.04), mat('mesa', (0.2, 0.14, 0.09), 0.35))
caja('pared', (0, 0.9, 1.5), (6, 0.02, 3), mat('pared', (0.05, 0.06, 0.08), 0.9))
# soporte inclinado + móvil vertical (75º)
piv = bpy.data.objects.new('piv', None); sc.collection.objects.link(piv); piv.location = (0, 0.05, 0.745); piv.rotation_euler = (math.radians(-15), 0, 0)
caja('cuerpo', (0, 0, 0.085), (0.078, 0.009, 0.165), M_marco, parent=piv, bevel=0.004)
bpy.ops.mesh.primitive_plane_add(size=1); scr = bpy.context.object; scr.parent = piv
scr.location = (0, -0.0047, 0.085); scr.rotation_euler = (math.radians(90), 0, 0); scr.scale = (0.072, 0.158, 1)
ms = bpy.data.materials.new('pant'); ms.use_nodes = True; nt = ms.node_tree; nt.nodes.clear()
img = bpy.data.images.load(f'{BASE}/pantalla/p0001.png'); img.source = 'SEQUENCE'
tx = nt.nodes.new('ShaderNodeTexImage'); tx.image = img; tx.image_user.frame_duration = 180; tx.image_user.frame_start = 1; tx.image_user.use_auto_refresh = True
em = nt.nodes.new('ShaderNodeEmission'); em.inputs['Strength'].default_value = 1.6; o2 = nt.nodes.new('ShaderNodeOutputMaterial')
nt.links.new(tx.outputs['Color'], em.inputs['Color']); nt.links.new(em.outputs[0], o2.inputs[0]); scr.data.materials.append(ms)
caja('base', (0, 0.06, 0.744), (0.1, 0.09, 0.006), M_neg)
# atrezo: libreta, bolígrafo, taza, portátil cerrado al fondo
caja('libreta', (-0.22, -0.05, 0.745), (0.15, 0.21, 0.01), mat('lib', (0.55, 0.12, 0.1), 0.6), rot=(0, 0, math.radians(-12)))
bpy.ops.mesh.primitive_cylinder_add(radius=0.005, depth=0.14, location=(-0.2, -0.08, 0.755), rotation=(0, math.radians(90), math.radians(30))); bpy.context.object.data.materials.append(M_marco)
bpy.ops.mesh.primitive_cylinder_add(radius=0.04, depth=0.1, location=(0.22, 0.0, 0.79)); bpy.context.object.data.materials.append(mat('taza', (0.85, 0.85, 0.82), 0.3))
caja('portatil', (0.05, 0.45, 0.75), (0.36, 0.25, 0.02), M_marco, bevel=0.005)
# tarjeta bancaria física delante del móvil
mt = bpy.data.materials.new('tarj'); mt.use_nodes = True; ntt = mt.node_tree; bs = ntt.nodes['Principled BSDF']
it = ntt.nodes.new('ShaderNodeTexImage'); it.image = bpy.data.images.load(f'{BASE}/tarjeta.png'); ntt.links.new(it.outputs['Color'], bs.inputs['Base Color'])
bs.inputs['Roughness'].default_value = 0.28; bs.inputs['Metallic'].default_value = 0.15
bpy.ops.mesh.primitive_plane_add(size=1, location=(0.07, -0.13, 0.7415), rotation=(0, 0, math.radians(14))); tj = bpy.context.object; tj.scale = (0.0856, 0.054, 1); tj.data.materials.append(mt)
bpy.ops.mesh.primitive_cube_add(size=1, location=(0.07, -0.13, 0.7408), rotation=(0, 0, math.radians(14))); bpy.context.object.scale = (0.0858, 0.0542, 0.0012); bpy.context.object.data.materials.append(mat('canto', (0.1, 0.15, 0.35), 0.3))
bpy.ops.object.light_add(type='AREA', location=(-0.7, -0.5, 1.4)); l = bpy.context.object; l.data.energy = 12; l.data.color = (1, 0.7, 0.45); l.data.size = 0.4; l.rotation_euler = (math.radians(50), 0, math.radians(-55))
bpy.ops.object.light_add(type='AREA', location=(0.5, 0.7, 1.7)); l = bpy.context.object; l.data.energy = 22; l.data.color = (0.35, 0.5, 1); l.data.size = 1.0; l.rotation_euler = (math.radians(210), 0, 0)
bpy.ops.object.light_add(type='POINT', location=(0, -0.12, 0.9)); lr = bpy.context.object; lr.data.color = (1, 0.1, 0.1)
lr.data.energy = 0; lr.data.keyframe_insert('energy', frame=127); lr.data.energy = 5; lr.data.keyframe_insert('energy', frame=135)
cd = bpy.data.cameras.new('c'); cd.lens = 30; cd.sensor_fit = 'VERTICAL'; cd.dof.use_dof = True; cd.dof.aperture_fstop = 2.0; cd.dof.focus_object = scr
cam = bpy.data.objects.new('cam', cd); sc.collection.objects.link(cam); sc.camera = cam
def apunta(o, t): o.rotation_euler = (mathutils.Vector(t) - o.location).to_track_quat('-Z', 'Y').to_euler()
cam.location = (0.34, -0.6, 1.08); apunta(cam, (0.03, -0.02, 0.8)); cam.keyframe_insert('location', frame=1); cam.keyframe_insert('rotation_euler', frame=1)
cam.location = (0.02, -0.33, 0.87); apunta(cam, (0, 0.07, 0.83)); cam.keyframe_insert('location', frame=180); cam.keyframe_insert('rotation_euler', frame=180)
os.makedirs(out, exist_ok=True); sc.render.image_settings.file_format = 'PNG'
for fr in ([unico] if unico else range(1, 181, 2)):
    sc.frame_set(fr); sc.render.filepath = f'{out}/f{fr:04d}.png'; bpy.ops.render.render(write_still=True)
print('HECHO')
