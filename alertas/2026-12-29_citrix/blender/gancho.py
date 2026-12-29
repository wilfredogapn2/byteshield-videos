# Gancho (Blender/Cycles): sala de reuniones de noche; cinco móviles de empresa sobre la mesa, gestionados desde la nube.
# Las claves «salen» y todas las pantallas pasan a rojo a la vez: CLAVES ROBADAS.
import bpy, sys, math, os, mathutils, random
out, W, H, SPP = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4])
unico = int(sys.argv[5]) if len(sys.argv) > 5 else None
BASE = os.path.dirname(os.path.abspath(__file__))
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = SPP; sc.cycles.use_denoising = True
sc.cycles.max_bounces = 4; sc.render.resolution_x, sc.render.resolution_y = W, H
sc.render.fps = 30; sc.frame_start, sc.frame_end = 1, 180
sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Medium High Contrast'
wd = bpy.data.worlds.new('w'); sc.world = wd; wd.use_nodes = True; wd.node_tree.nodes['Background'].inputs[0].default_value = (0.004, 0.006, 0.012, 1)
def mat(n, col, rough=0.5, metal=0.0, emis=None, fuerza=0):
    m = bpy.data.materials.new(n); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    if emis: b.inputs['Emission Color'].default_value = (*emis, 1); b.inputs['Emission Strength'].default_value = fuerza
    return m
def caja(n, loc, dim, m, rot=(0, 0, 0), bevel=0):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc); o = bpy.context.object; o.name = n; o.scale = dim; o.rotation_euler = rot
    o.data.materials.append(m)
    if bevel:
        bpy.ops.object.transform_apply(scale=True); md = o.modifiers.new('b', 'BEVEL'); md.width = bevel; md.segments = 4
    return o
def tex_mat(n, ruta, fuerza=1.6):
    m = bpy.data.materials.new(n); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear()
    im = bpy.data.images.load(ruta); im.source = 'SEQUENCE'; tx = nt.nodes.new('ShaderNodeTexImage'); tx.image = im
    tx.image_user.frame_duration = 180; tx.image_user.frame_start = 1; tx.image_user.use_auto_refresh = True
    o = nt.nodes.new('ShaderNodeOutputMaterial'); em = nt.nodes.new('ShaderNodeEmission'); em.inputs['Strength'].default_value = fuerza
    nt.links.new(tx.outputs['Color'], em.inputs['Color']); nt.links.new(em.outputs[0], o.inputs[0]); return m
# sala: suelo, mesa de madera oscura, pared de cristal con la ciudad de noche desenfocada
caja('suelo', (0, 0, -0.01), (12, 12, 0.02), mat('suelo', (0.03, 0.03, 0.035), 0.6))
caja('mesa', (0, 0, 0.74), (2.6, 1.3, 0.05), mat('mesa', (0.06, 0.035, 0.022), 0.28), bevel=0.01)
caja('pata1', (-1.0, 0, 0.36), (0.08, 0.8, 0.72), mat('pata', (0.02, 0.02, 0.02), 0.3, 0.8))
caja('pata2', (1.0, 0, 0.36), (0.08, 0.8, 0.72), mat('pata', (0.02, 0.02, 0.02), 0.3, 0.8))
random.seed(3)
cols = [(1, 0.75, 0.4), (0.6, 0.8, 1), (1, 0.9, 0.7)]
M_v = [mat(f'v{k}', (0, 0, 0), emis=c, fuerza=6) for k, c in enumerate(cols)]
for k in range(140):
    caja(f'ventana{k}', (random.uniform(-6, 6), 4.5 + random.uniform(0, 3), random.uniform(0.3, 3.5)), (0.12, 0.02, 0.18), M_v[k % 3])
# cinco móviles en abanico sobre la mesa
MODO = os.environ.get('MODO', 'gancho')
scr = tex_mat('pant', f'{BASE}/' + ('pantalla_intro' if MODO == 'intro' else 'pantalla') + '/p0001.png', 2.2)
M_cuerpo = mat('cuerpo', (0.02, 0.02, 0.025), 0.25, 0.7)
moviles = []
for k in range(5):
    x = -0.36 + k * 0.18; y = 0.02 + abs(k - 2) * 0.04; rz = math.radians((k - 2) * -6)
    caja(f'movil{k}', (x, y, 0.775), (0.145, 0.3, 0.012), M_cuerpo, rot=(0, 0, rz), bevel=0.006)
    bpy.ops.mesh.primitive_plane_add(size=1, location=(x, y, 0.7826)); p = bpy.context.object; p.scale = (0.135, 0.288, 1); p.rotation_euler = (0, 0, rz); p.data.materials.append(scr)
    moviles.append(p)
# portátil cerrado y una taza para dar escala
caja('portatil', (0.95, 0.35, 0.775), (0.6, 0.42, 0.018), mat('alu', (0.5, 0.52, 0.55), 0.3, 0.9), rot=(0, 0, math.radians(12)), bevel=0.005)
bpy.ops.mesh.primitive_cylinder_add(radius=0.045, depth=0.1, location=(-1.0, 0.3, 0.815)); bpy.context.object.data.materials.append(mat('taza', (0.8, 0.8, 0.78), 0.4))
# luces: lámpara cálida tenue arriba, rebote frío; luz roja que entra al final
bpy.ops.object.light_add(type='AREA', location=(0, -0.3, 2.3)); l = bpy.context.object; l.data.energy = 30; l.data.color = (1, 0.85, 0.7); l.data.size = 1.0
bpy.ops.object.light_add(type='AREA', location=(-1.5, -1.5, 1.6)); l = bpy.context.object; l.data.energy = 12; l.data.color = (0.5, 0.7, 1); l.data.size = 1.5
bpy.ops.object.light_add(type='POINT', location=(0, -0.1, 1.7)); lr = bpy.context.object; lr.data.color = (1, 0.08, 0.06)
lr.data.energy = 0; lr.data.keyframe_insert('energy', frame=116)
if MODO != 'intro': lr.data.energy = 22; lr.data.keyframe_insert('energy', frame=126)
# cámara: desliza a ras de mesa por la fila de móviles y sube un poco al final
cd = bpy.data.cameras.new('c'); cd.lens = 30; cd.sensor_fit = 'VERTICAL'; cd.dof.use_dof = True; cd.dof.aperture_fstop = 2.2
foco = bpy.data.objects.new('foco', None); sc.collection.objects.link(foco)
cd.dof.focus_object = foco
cam = bpy.data.objects.new('cam', cd); sc.collection.objects.link(cam); sc.camera = cam
def apunta(o, t): o.rotation_euler = (mathutils.Vector(t) - o.location).to_track_quat('-Z', 'Y').to_euler()
CAM = [(1, (-0.7, -0.5, 0.95), (-0.3, 0.05, 0.78)), (90, (-0.15, -0.62, 1.05), (0.05, 0.05, 0.78)), (180, (0.05, -0.95, 1.62), (0.0, 0.08, 0.78))]
if MODO == 'intro':  # cenital que gira despacio sobre la fila de móviles, todo en verde
    CAM = [(1, (0.55, -0.35, 1.75), (0.0, 0.05, 0.78)), (90, (0.0, -0.45, 1.85), (0.0, 0.05, 0.78)), (180, (-0.55, -0.3, 1.75), (0.0, 0.05, 0.78))]
for fr, loc, mira in CAM:
    cam.location = loc; apunta(cam, mira); cam.keyframe_insert('location', frame=fr); cam.keyframe_insert('rotation_euler', frame=fr)
    foco.location = mira; foco.keyframe_insert('location', frame=fr)
os.makedirs(out, exist_ok=True); sc.render.image_settings.file_format = 'PNG'
for fr in ([unico] if unico else range(1, 181, 2)):
    sc.frame_set(fr); sc.render.filepath = f'{out}/f{fr:04d}.png'; bpy.ops.render.render(write_still=True)
print('HECHO')
