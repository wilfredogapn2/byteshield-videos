# Gancho (Blender/Cycles): oficina de noche en vacaciones (árbol con luces). La impresora recibe un trabajo «desde internet»,
# su pantalla pasa a rojo SERVIDOR TOMADO y empieza a sacar hojas «ACCESO TOTAL» solas.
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
caja('suelo', (0, 0, -0.01), (8, 8, 0.02), mat('suelo', (0.06, 0.06, 0.065), 0.6))
caja('pared', (0, 0.9, 1.5), (8, 0.02, 3), mat('pared', (0.07, 0.075, 0.09), 0.9))
plano('ventana', (1.1, 0.885, 1.5), (0.9, 1.1), (math.radians(90), 0, 0), mat('ven', (0, 0, 0), emis=(0.15, 0.25, 0.6), fuerza=1.2))
caja('mueble', (0, 0, 0.35), (0.8, 0.6, 0.7), mat('mueble', (0.22, 0.2, 0.18), 0.5))
# impresora
M_pl = mat('plast', (0.62, 0.63, 0.64), 0.45); M_os = mat('oscuro', (0.06, 0.06, 0.07), 0.4)
caja('cuerpo', (0, 0, 0.86), (0.48, 0.42, 0.32), M_pl)
caja('bandeja', (0, -0.215, 0.76), (0.42, 0.02, 0.09), mat('band', (0.5, 0.51, 0.52), 0.5))
caja('hueco', (0, -0.03, 1.018), (0.36, 0.3, 0.006), M_os)
caja('tapa_atras', (0, 0.16, 1.05), (0.48, 0.1, 0.06), M_pl)
caja('ranura', (0, 0.105, 1.035), (0.34, 0.008, 0.02), M_os)
panel = caja('panel', (0.15, -0.185, 1.01), (0.2, 0.125, 0.02), M_os, rot=(math.radians(35), 0, 0))
scr = plano('pantalla', (0.15, -0.191, 1.022), (0.168, 0.1), (math.radians(35), 0, 0), tex_mat('pant', f'{BASE}/pantalla/p0001.png', 1.8, seq=True))
bpy.ops.mesh.primitive_uv_sphere_add(radius=0.006, location=(0.205, -0.218, 0.93)); bpy.context.object.data.materials.append(mat('led', (0, 0, 0), emis=(0.1, 1, 0.3), fuerza=8))
# hojas que salen solas
M_hoja = tex_mat('hoja', f'{BASE}/hoja.png', 0)
for k, t0 in enumerate([92, 122, 150]):
    h = plano(f'hoja{k}', (0, 0.17, 1.04), (0.21, 0.297), (0, 0, 0), M_hoja)
    h.keyframe_insert('location', frame=t0); h.keyframe_insert('rotation_euler', frame=t0)
    h.location = (0.01 * k - 0.01, -0.07, 1.025 + 0.002 * k); h.rotation_euler = (math.radians(-6), 0, math.radians(4 * (k - 1)))
    h.keyframe_insert('location', frame=t0 + 26); h.keyframe_insert('rotation_euler', frame=t0 + 26)
# árbol de navidad con luces (fondo izquierdo)
bpy.ops.mesh.primitive_cone_add(radius1=0.38, depth=1.4, location=(-0.95, 0.55, 0.7)); bpy.context.object.data.materials.append(mat('arbol', (0.02, 0.09, 0.04), 0.8))
cols = [(1, 0.2, 0.1), (1, 0.8, 0.2), (0.2, 0.5, 1), (0.2, 1, 0.4)]
for k in range(18):
    a = k * 2.4; zz = 0.15 + k * 0.07; rr = 0.36 * (1 - zz / 1.4) + 0.02
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.016, location=(-0.95 + rr * math.cos(a), 0.55 + rr * math.sin(a), zz))
    bpy.context.object.data.materials.append(mat(f'bola{k}', (0, 0, 0), emis=cols[k % 4], fuerza=25))
# luces
bpy.ops.object.light_add(type='AREA', location=(0.9, -0.6, 1.9)); l = bpy.context.object; l.data.energy = 30; l.data.color = (0.55, 0.65, 1); l.data.size = 0.8; l.rotation_euler = (math.radians(40), 0, math.radians(50))
bpy.ops.object.light_add(type='AREA', location=(-0.9, -0.3, 1.4)); l = bpy.context.object; l.data.energy = 10; l.data.color = (1, 0.6, 0.35); l.data.size = 0.5; l.rotation_euler = (math.radians(55), 0, math.radians(-60))
bpy.ops.object.light_add(type='POINT', location=(0.15, -0.35, 1.1)); lr = bpy.context.object; lr.data.color = (1, 0.08, 0.08)
lr.data.energy = 0; lr.data.keyframe_insert('energy', frame=104); lr.data.energy = 9; lr.data.keyframe_insert('energy', frame=114)
# cámara: baja y frontal, se acerca a la impresora
cd = bpy.data.cameras.new('c'); cd.lens = 24; cd.sensor_fit = 'VERTICAL'; cd.dof.use_dof = True; cd.dof.aperture_fstop = 2.4; cd.dof.focus_object = scr
cam = bpy.data.objects.new('cam', cd); sc.collection.objects.link(cam); sc.camera = cam
def apunta(o, t): o.rotation_euler = (mathutils.Vector(t) - o.location).to_track_quat('-Z', 'Y').to_euler()
cam.location = (0.55, -1.45, 1.5); apunta(cam, (-0.12, 0.05, 0.95)); cam.keyframe_insert('location', frame=1); cam.keyframe_insert('rotation_euler', frame=1)
cam.location = (0.22, -0.82, 1.36); apunta(cam, (0.04, -0.05, 1.0)); cam.keyframe_insert('location', frame=180); cam.keyframe_insert('rotation_euler', frame=180)
os.makedirs(out, exist_ok=True); sc.render.image_settings.file_format = 'PNG'
for fr in ([unico] if unico else range(1, 181, 2)):
    sc.frame_set(fr); sc.render.filepath = f'{out}/f{fr:04d}.png'; bpy.ops.render.render(write_still=True)
print('HECHO')
