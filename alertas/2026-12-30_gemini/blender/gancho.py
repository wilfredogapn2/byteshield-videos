# Gancho (Blender/Cycles): Nochebuena, de madrugada. Mesa de madera, portátil abierto y la tarjeta de un empleado con su cordón.
# Luces de Navidad desenfocadas al fondo. La cámara va de la tarjeta (la credencial) a la pantalla: copia el código de Gemini 4.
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
wd = bpy.data.worlds.new('w'); sc.world = wd; wd.use_nodes = True; wd.node_tree.nodes['Background'].inputs[0].default_value = (0.004, 0.005, 0.01, 1)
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
def tex_mat(n, ruta, fuerza=1.6, secuencia=True, emite=True):
    m = bpy.data.materials.new(n); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear()
    im = bpy.data.images.load(ruta); tx = nt.nodes.new('ShaderNodeTexImage'); tx.image = im
    if secuencia:
        im.source = 'SEQUENCE'; tx.image_user.frame_duration = 180; tx.image_user.frame_start = 1; tx.image_user.use_auto_refresh = True
    o = nt.nodes.new('ShaderNodeOutputMaterial')
    if emite:
        sh = nt.nodes.new('ShaderNodeEmission'); sh.inputs['Strength'].default_value = fuerza; nt.links.new(tx.outputs['Color'], sh.inputs['Color'])
    else:
        sh = nt.nodes.new('ShaderNodeBsdfPrincipled'); sh.inputs['Roughness'].default_value = 0.35; nt.links.new(tx.outputs['Color'], sh.inputs['Base Color'])
    nt.links.new(sh.outputs[0], o.inputs[0]); return m
caja('suelo', (0, 0, -0.01), (12, 12, 0.02), mat('suelo', (0.03, 0.03, 0.035), 0.6))
caja('mesa', (0, 0, 0.74), (1.8, 1.0, 0.05), mat('mesa', (0.09, 0.05, 0.028), 0.3), bevel=0.01)
# portátil
M_alu = mat('alu', (0.32, 0.33, 0.35), 0.28, 0.95)
caja('base', (0.15, 0.1, 0.775), (0.36, 0.25, 0.016), M_alu, bevel=0.004)
tapa = caja('tapa', (0.15, 0.225 + 0.005, 0.775 + 0.115), (0.36, 0.008, 0.235), M_alu, rot=(math.radians(-10), 0, 0), bevel=0.004)
scr = tex_mat('pant', f'{BASE}/pantalla/p0001.png', 2.0)
bpy.ops.mesh.primitive_plane_add(size=1, location=(0.15, 0.225, 0.775 + 0.115)); p = bpy.context.object
p.scale = (0.335, 0.21, 1); p.rotation_euler = (math.radians(80), 0, 0); p.data.materials.append(scr)
caja('teclado', (0.15, 0.06, 0.784), (0.31, 0.12, 0.002), mat('tecl', (0.02, 0.02, 0.022), 0.6))
# tarjeta de empleado con cordón, sobre la mesa delante del portátil
tarj = tex_mat('tarj', f'{BASE}/tarjeta.png', secuencia=False, emite=False)
caja('tarjeta', (-0.22, -0.12, 0.7685), (0.054, 0.086, 0.0015), mat('borde', (0.9, 0.9, 0.92), 0.4), rot=(0, 0, math.radians(18)), bevel=0.002)
bpy.ops.mesh.primitive_plane_add(size=1, location=(-0.22, -0.12, 0.7695)); q = bpy.context.object; q.scale = (0.052, 0.084, 1); q.rotation_euler = (0, 0, math.radians(18)); q.data.materials.append(tarj)
M_cordon = mat('cordon', (0.05, 0.12, 0.45), 0.7)
pts = [(-0.225, -0.07, 0.768), (-0.25, 0.02, 0.768), (-0.33, 0.08, 0.768), (-0.42, 0.05, 0.768), (-0.45, -0.05, 0.768), (-0.4, -0.16, 0.768)]
cu = bpy.data.curves.new('cordon', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = 0.005; sp = cu.splines.new('BEZIER'); sp.bezier_points.add(len(pts) - 1)
for bp, pt in zip(sp.bezier_points, pts): bp.co = pt; bp.handle_left_type = bp.handle_right_type = 'AUTO'
ob = bpy.data.objects.new('cordon', cu); sc.collection.objects.link(ob); ob.data.materials.append(M_cordon)
# taza y luces de Navidad desenfocadas al fondo
bpy.ops.mesh.primitive_cylinder_add(radius=0.04, depth=0.09, location=(0.52, -0.05, 0.81)); bpy.context.object.data.materials.append(mat('taza', (0.75, 0.1, 0.08), 0.35))
random.seed(5)
cols = [(1, 0.25, 0.1), (1, 0.75, 0.3), (0.3, 1, 0.4), (0.3, 0.5, 1)]
MLuz = [mat(f'l{k}', (0, 0, 0), emis=c, fuerza=25) for k, c in enumerate(cols)]
for k in range(60):
    a = k / 60 * 4.5 * math.pi
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.012, location=(-1.6 + k * 0.055, 2.4 + math.sin(a) * 0.1, 1.0 + math.cos(k * 0.7) * 0.35 + k * 0.006))
    bpy.context.object.data.materials.append(MLuz[k % 4])
# luces
bpy.ops.object.light_add(type='AREA', location=(-0.9, -0.6, 1.6)); l = bpy.context.object; l.data.energy = 9; l.data.color = (1, 0.75, 0.5); l.data.size = 0.8
bpy.ops.object.light_add(type='POINT', location=(0.15, 0.0, 1.0)); lr = bpy.context.object; lr.data.color = (1, 0.08, 0.06)
lr.data.energy = 0; lr.data.keyframe_insert('energy', frame=130); lr.data.energy = 6; lr.data.keyframe_insert('energy', frame=140)
cd = bpy.data.cameras.new('c'); cd.lens = 35; cd.sensor_fit = 'VERTICAL'; cd.dof.use_dof = True; cd.dof.aperture_fstop = 1.8
foco = bpy.data.objects.new('foco', None); sc.collection.objects.link(foco); cd.dof.focus_object = foco
cam = bpy.data.objects.new('cam', cd); sc.collection.objects.link(cam); sc.camera = cam
def apunta(o, t): o.rotation_euler = (mathutils.Vector(t) - o.location).to_track_quat('-Z', 'Y').to_euler()
for fr, loc, mira in [(1, (-0.32, -0.42, 0.95), (-0.22, -0.12, 0.77)), (60, (-0.12, -0.55, 1.0), (0.0, 0.05, 0.82)), (180, (0.15, -0.72, 1.0), (0.15, 0.2, 0.88))]:
    cam.location = loc; apunta(cam, mira); cam.keyframe_insert('location', frame=fr); cam.keyframe_insert('rotation_euler', frame=fr)
    foco.location = mira; foco.keyframe_insert('location', frame=fr)
os.makedirs(out, exist_ok=True); sc.render.image_settings.file_format = 'PNG'
for fr in ([unico] if unico else range(1, 181, 2)):
    sc.frame_set(fr); sc.render.filepath = f'{out}/f{fr:04d}.png'; bpy.ops.render.render(write_still=True)
print('HECHO')
