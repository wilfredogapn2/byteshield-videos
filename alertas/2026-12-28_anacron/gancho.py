# Gancho (Blender/Cycles): pasillo de un centro de datos de noche; en un monitor del armario, anacron hace sus tareas,
# aparece un archivo en /tmp con la huella y la pantalla pasa a rojo: uid=0(root), PUERTA TRASERA ABIERTA.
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
# sala: pasillo de armarios
caja('suelo', (0, 0, -0.01), (8, 12, 0.02), mat('suelo', (0.04, 0.045, 0.05), 0.35, 0.3))
caja('techo', (0, 0, 2.6), (8, 12, 0.02), mat('techo', (0.02, 0.02, 0.025), 0.9))
M_rack = mat('rack', (0.03, 0.032, 0.036), 0.35, 0.6)
cols = [(0.2, 1, 0.45), (0.2, 0.6, 1), (1, 0.7, 0.2)]
M_leds = [mat(f'led{k}', (0, 0, 0), emis=c, fuerza=14) for k, c in enumerate(cols)]
import random
random.seed(7)
for lado in (-1, 1):
    for j in range(7):
        y = -1.2 + j * 0.65
        caja(f'rack{lado}{j}', (lado * 0.95, y, 1.05), (0.6, 0.6, 2.1), M_rack)
        for u in range(16):
            z = 0.2 + u * 0.115
            if random.random() < 0.8:
                bpy.ops.mesh.primitive_cube_add(size=1, location=(lado * 0.645, y + random.uniform(-0.22, 0.22), z))
                o = bpy.context.object; o.scale = (0.005, 0.012, 0.012); o.data.materials.append(M_leds[random.randrange(3)])
# monitor en el carro, al fondo del pasillo a la derecha
caja('carro', (0.35, 0.2, 0.45), (0.45, 0.4, 0.9), mat('carro', (0.12, 0.12, 0.13), 0.4, 0.6))
caja('monitor', (0.35, 0.28, 1.17), (0.62, 0.04, 0.4), M_rack)
scr = plano('pantalla', (0.35, 0.255, 1.17), (0.58, 0.36), (math.radians(90), 0, 0), tex_mat('pant', f'{BASE}/pantalla/p0001.png', 1.8, seq=True))
caja('pie', (0.35, 0.3, 0.95), (0.06, 0.04, 0.1), M_rack)
# luces
bpy.ops.object.light_add(type='AREA', location=(0, -0.5, 2.5)); l = bpy.context.object; l.data.energy = 25; l.data.color = (0.6, 0.75, 1); l.data.size = 1.2
bpy.ops.object.light_add(type='AREA', location=(0, 2.4, 2.5)); l = bpy.context.object; l.data.energy = 18; l.data.color = (0.6, 0.75, 1); l.data.size = 1.2
bpy.ops.object.light_add(type='POINT', location=(0.35, 0.0, 1.2)); lr = bpy.context.object; lr.data.color = (1, 0.08, 0.08)
lr.data.energy = 0; lr.data.keyframe_insert('energy', frame=112); lr.data.energy = 14; lr.data.keyframe_insert('energy', frame=122)
# cámara: baja y frontal, se acerca a la impresora
cd = bpy.data.cameras.new('c'); cd.lens = 26; cd.sensor_fit = 'VERTICAL'; cd.dof.use_dof = True; cd.dof.aperture_fstop = 2.8; cd.dof.focus_object = scr
cam = bpy.data.objects.new('cam', cd); sc.collection.objects.link(cam); sc.camera = cam
def apunta(o, t): o.rotation_euler = (mathutils.Vector(t) - o.location).to_track_quat('-Z', 'Y').to_euler()
cam.location = (0.0, -2.6, 1.35); apunta(cam, (0.25, 0.3, 1.1)); cam.keyframe_insert('location', frame=1); cam.keyframe_insert('rotation_euler', frame=1)
cam.location = (0.15, -0.85, 1.25); apunta(cam, (0.35, 0.26, 1.16)); cam.keyframe_insert('location', frame=180); cam.keyframe_insert('rotation_euler', frame=180)
os.makedirs(out, exist_ok=True); sc.render.image_settings.file_format = 'PNG'
for fr in ([unico] if unico else range(1, 181, 2)):
    sc.frame_set(fr); sc.render.filepath = f'{out}/f{fr:04d}.png'; bpy.ops.render.render(write_still=True)
print('HECHO')
