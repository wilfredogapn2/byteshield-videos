# Gancho (Blender/Cycles): mesa de bar de noche con luces de Navidad desenfocadas; un iPhone boca arriba recibe un AirDrop que se acepta solo,
# se abre una «felicitación» y la pantalla pasa a rojo iPHONE TOMADO. Al fondo, desenfocado, el portátil del atacante.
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
wd = bpy.data.worlds.new('w'); sc.world = wd; wd.use_nodes = True; wd.node_tree.nodes['Background'].inputs[0].default_value = (0.003, 0.004, 0.007, 1)
def mat(n, col, rough=0.5, metal=0.0, emis=None, fuerza=0):
    m = bpy.data.materials.new(n); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    if emis: b.inputs['Emission Color'].default_value = (*emis, 1); b.inputs['Emission Strength'].default_value = fuerza
    return m
bpy.ops.mesh.primitive_cube_add(size=1); _c = bpy.context.object; CUBO = _c.data; bpy.data.objects.remove(_c)
def caja(n, loc, dim, m, rot=(0, 0, 0)):
    o = bpy.data.objects.new(n, CUBO); sc.collection.objects.link(o); o.location, o.scale, o.rotation_euler = loc, dim, rot
    if not o.data.materials: o.data.materials.append(None)
    o.material_slots[0].link = 'OBJECT'; o.material_slots[0].material = m
    return o
def tex_mat(n, ruta, fuerza=1.6, seq=False):
    m = bpy.data.materials.new(n); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear()
    im = bpy.data.images.load(ruta); tx = nt.nodes.new('ShaderNodeTexImage'); tx.image = im
    if seq: im.source = 'SEQUENCE'; tx.image_user.frame_duration = 180; tx.image_user.frame_start = 1; tx.image_user.use_auto_refresh = True
    o = nt.nodes.new('ShaderNodeOutputMaterial')
    if fuerza:
        em = nt.nodes.new('ShaderNodeEmission'); em.inputs['Strength'].default_value = fuerza; nt.links.new(tx.outputs['Color'], em.inputs['Color']); nt.links.new(em.outputs[0], o.inputs[0])
    else:
        b = nt.nodes.new('ShaderNodeBsdfPrincipled'); b.inputs['Roughness'].default_value = 0.8; nt.links.new(tx.outputs['Color'], b.inputs['Base Color']); nt.links.new(b.outputs[0], o.inputs[0])
    return m
def plano(n, loc, dim, rot, m):
    bpy.ops.mesh.primitive_plane_add(size=1, location=loc); o = bpy.context.object; o.name = n; o.scale = (*dim, 1); o.rotation_euler = rot; o.data.materials.append(m); return o
# sala
caja('suelo', (0, 0, -0.01), (8, 8, 0.02), mat('suelo', (0.05, 0.05, 0.055), 0.6))
caja('pared', (0, 1.6, 1.5), (8, 0.02, 3), mat('pared', (0.06, 0.055, 0.07), 0.9))
M_mesa = mat('mesa', (0.28, 0.17, 0.1), 0.35)
caja('mesa', (0, 0, 0.74), (1.1, 0.8, 0.04), M_mesa)
caja('pata', (0, 0, 0.37), (0.06, 0.06, 0.72), mat('metal', (0.2, 0.2, 0.22), 0.3, 0.8))
M_os = mat('oscuro', (0.02, 0.02, 0.025), 0.3)
# iPhone boca arriba
M_tit = mat('titanio', (0.42, 0.4, 0.38), 0.3, 0.9)
bpy.ops.mesh.primitive_cube_add(size=1, location=(0.02, -0.05, 0.765)); tel = bpy.context.object; tel.scale = (0.075, 0.155, 0.0085); tel.rotation_euler = (0, 0, math.radians(-12))
bv = tel.modifiers.new('bv', 'BEVEL'); bv.width = 0.012; bv.segments = 8; tel.data.materials.append(M_tit)
scr = plano('pantalla', (0.02, -0.05, 0.7695), (0.07, 0.15), (0, 0, math.radians(-12)), tex_mat('pant', f'{BASE}/pantalla/p0001.png', 1.6, seq=True))
caja('isla', (0.02 + 0.06 * math.sin(math.radians(12)), -0.05 + 0.06 * math.cos(math.radians(12)), 0.7699), (0.022, 0.006, 0.001), M_os, rot=(0, 0, math.radians(-12)))
# taza
bpy.ops.mesh.primitive_cylinder_add(radius=0.04, depth=0.09, location=(-0.2, 0.08, 0.805)); bpy.context.object.data.materials.append(mat('taza', (0.85, 0.83, 0.8), 0.25))
# portátil del atacante al fondo (desenfocado)
caja('base_pc', (0.35, 0.95, 0.74), (0.34, 0.24, 0.015), mat('alu', (0.5, 0.5, 0.52), 0.3, 0.8))
caja('tapa_pc', (0.35, 1.07, 0.86), (0.34, 0.012, 0.23), mat('alu2', (0.5, 0.5, 0.52), 0.3, 0.8), rot=(math.radians(-12), 0, 0))
plano('pant_pc', (0.35, 1.06, 0.86), (0.31, 0.2), (math.radians(78), 0, 0), mat('ppc', (0, 0, 0), emis=(0.9, 0.15, 0.2), fuerza=4))
caja('mesa2', (0.35, 1.0, 0.7), (0.8, 0.5, 0.04), M_mesa)
# luces de Navidad desenfocadas al fondo
cols = [(1, 0.25, 0.1), (1, 0.8, 0.25), (0.25, 0.5, 1), (0.25, 1, 0.45)]
for k in range(28):
    x = -1.2 + k * 0.09; z = 1.45 + 0.12 * math.sin(k * 0.8)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.018, location=(x, 1.55, z))
    bpy.context.object.data.materials.append(mat(f'bola{k}', (0, 0, 0), emis=cols[k % 4], fuerza=30))
# luces
bpy.ops.object.light_add(type='AREA', location=(0.6, -0.7, 1.6)); l = bpy.context.object; l.data.energy = 18; l.data.color = (1, 0.75, 0.5); l.data.size = 0.7; l.rotation_euler = (math.radians(40), 0, math.radians(40))
bpy.ops.object.light_add(type='AREA', location=(-0.8, 0.2, 1.4)); l = bpy.context.object; l.data.energy = 8; l.data.color = (0.5, 0.6, 1); l.data.size = 0.5; l.rotation_euler = (math.radians(55), 0, math.radians(-70))
bpy.ops.object.light_add(type='POINT', location=(0.02, -0.05, 0.9)); lr = bpy.context.object; lr.data.color = (1, 0.08, 0.08)
lr.data.energy = 0; lr.data.keyframe_insert('energy', frame=104); lr.data.energy = 6; lr.data.keyframe_insert('energy', frame=114)
# cámara: baja y frontal, se acerca a la impresora
cd = bpy.data.cameras.new('c'); cd.lens = 32; cd.sensor_fit = 'VERTICAL'; cd.dof.use_dof = True; cd.dof.aperture_fstop = 2.0; cd.dof.focus_object = scr
cam = bpy.data.objects.new('cam', cd); sc.collection.objects.link(cam); sc.camera = cam
def apunta(o, t): o.rotation_euler = (mathutils.Vector(t) - o.location).to_track_quat('-Z', 'Y').to_euler()
cam.location = (0.05, -0.32, 1.05); apunta(cam, (0.02, -0.04, 0.77)); cam.keyframe_insert('location', frame=1); cam.keyframe_insert('rotation_euler', frame=1)
cam.location = (0.2, -0.66, 1.06); apunta(cam, (0.05, 0.25, 0.86)); cam.keyframe_insert('location', frame=180); cam.keyframe_insert('rotation_euler', frame=180)
os.makedirs(out, exist_ok=True); sc.render.image_settings.file_format = 'PNG'
for fr in ([unico] if unico else range(1, 181, 2)):
    sc.frame_set(fr); sc.render.filepath = f'{out}/f{fr:04d}.png'; bpy.ops.render.render(write_still=True)
print('HECHO')
