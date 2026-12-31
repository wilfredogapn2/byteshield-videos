# Gancho (Blender/Cycles): dormitorio de noche. Un iPhone sobre el edredón, junto a la almohada, con una web de «mini series gratis».
# Lámpara de mesilla cálida; la cámara se acerca despacio. La pantalla pasa a rojo: iPHONE INFECTADO.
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
wd = bpy.data.worlds.new('w'); sc.world = wd; wd.use_nodes = True; wd.node_tree.nodes['Background'].inputs[0].default_value = (0.004, 0.005, 0.012, 1)
def mat(n, col, rough=0.5, metal=0.0, emis=None, fuerza=0, sheen=0.0):
    m = bpy.data.materials.new(n); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    b.inputs['Sheen Weight'].default_value = sheen
    if emis: b.inputs['Emission Color'].default_value = (*emis, 1); b.inputs['Emission Strength'].default_value = fuerza
    return m
def caja(n, loc, dim, m, rot=(0, 0, 0), bevel=0, seg=4):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc); o = bpy.context.object; o.name = n; o.scale = dim; o.rotation_euler = rot
    o.data.materials.append(m)
    if bevel:
        bpy.ops.object.transform_apply(scale=True); md = o.modifiers.new('b', 'BEVEL'); md.width = bevel; md.segments = seg
    return o
def blando(o, nivel=2):
    md = o.modifiers.new('s', 'SUBSURF'); md.levels = nivel; md.render_levels = nivel
def tex_mat(n, ruta, fuerza=1.6):
    m = bpy.data.materials.new(n); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear()
    im = bpy.data.images.load(ruta); im.source = 'SEQUENCE'; tx = nt.nodes.new('ShaderNodeTexImage'); tx.image = im
    tx.image_user.frame_duration = 180; tx.image_user.frame_start = 1; tx.image_user.use_auto_refresh = True
    o = nt.nodes.new('ShaderNodeOutputMaterial'); sh = nt.nodes.new('ShaderNodeEmission'); sh.inputs['Strength'].default_value = fuerza
    nt.links.new(tx.outputs['Color'], sh.inputs['Color']); nt.links.new(sh.outputs[0], o.inputs[0]); return m
caja('suelo', (0, 0, -0.01), (12, 12, 0.02), mat('suelo', (0.05, 0.035, 0.025), 0.5))
caja('pared', (0, 1.25, 1.3), (6, 0.05, 2.6), mat('pared', (0.12, 0.11, 0.1), 0.85))
# cama: base, colchón y edredón con arrugas (subdivisión + desplazamiento de ruido)
caja('base', (0, 0, 0.2), (1.7, 2.1, 0.3), mat('madera', (0.12, 0.07, 0.04), 0.4), bevel=0.02)
edr = caja('edredon', (0, -0.05, 0.47), (1.72, 2.0, 0.22), mat('tela', (0.55, 0.58, 0.66), 0.85, sheen=0.6), bevel=0.08, seg=6)
blando(edr, 3)
tx = bpy.data.textures.new('arrugas', 'CLOUDS'); tx.noise_scale = 0.22
dm = edr.modifiers.new('d', 'DISPLACE'); dm.texture = tx; dm.strength = 0.07
alm = caja('almohada', (0, 0.72, 0.64), (0.7, 0.36, 0.13), mat('almo', (0.85, 0.85, 0.83), 0.85, sheen=0.5), bevel=0.06, seg=6); blando(alm, 3)
caja('cabecero', (0, 1.08, 0.8), (1.8, 0.08, 1.0), mat('cab', (0.08, 0.06, 0.05), 0.6), bevel=0.02)
# iPhone sobre el edredón
M_cuerpo = mat('cuerpo', (0.05, 0.05, 0.06), 0.25, 0.85)
z = 0.612
caja('iphone', (0.12, 0.25, z), (0.072, 0.15, 0.008), M_cuerpo, rot=(0, 0, math.radians(-12)), bevel=0.006)
bpy.ops.mesh.primitive_plane_add(size=1, location=(0.12, 0.25, z + 0.0042)); p = bpy.context.object; p.scale = (0.066, 0.143, 1); p.rotation_euler = (0, 0, math.radians(-12))
p.data.materials.append(tex_mat('pant', f'{BASE}/pantalla/p0001.png', 1.6))
# mesilla con lámpara
caja('mesilla', (1.15, 0.8, 0.28), (0.45, 0.4, 0.56), mat('mes', (0.1, 0.065, 0.04), 0.45), bevel=0.01)
bpy.ops.mesh.primitive_cone_add(radius1=0.14, radius2=0.09, depth=0.18, location=(1.15, 0.85, 0.86)); pant = bpy.context.object
pant.data.materials.append(mat('pantalla_l', (1, 0.8, 0.55), 0.6, emis=(1, 0.7, 0.4), fuerza=3))
bpy.ops.object.light_add(type='POINT', location=(1.15, 0.85, 0.84)); l = bpy.context.object; l.data.energy = 60; l.data.color = (1, 0.7, 0.42); l.data.shadow_soft_size = 0.1
bpy.ops.object.light_add(type='AREA', location=(-1.5, -1.5, 2.0)); l2 = bpy.context.object; l2.data.energy = 15; l2.data.color = (0.45, 0.6, 1); l2.data.size = 1.5
bpy.ops.object.light_add(type='POINT', location=(0.12, 0.2, 0.75)); lr = bpy.context.object; lr.data.color = (1, 0.08, 0.06)
lr.data.energy = 0; lr.data.keyframe_insert('energy', frame=124); lr.data.energy = 1.5; lr.data.keyframe_insert('energy', frame=132)
cd = bpy.data.cameras.new('c'); cd.lens = 40; cd.sensor_fit = 'VERTICAL'; cd.dof.use_dof = True; cd.dof.aperture_fstop = 1.8
foco = bpy.data.objects.new('foco', None); sc.collection.objects.link(foco); cd.dof.focus_object = foco
cam = bpy.data.objects.new('cam', cd); sc.collection.objects.link(cam); sc.camera = cam
def apunta(o, t): o.rotation_euler = (mathutils.Vector(t) - o.location).to_track_quat('-Z', 'Y').to_euler()
MODO = os.environ.get('MODO', 'gancho')
mira = (0.12, 0.25, z)
CAM = [(1, (0.75, -0.6, 1.2)), (180, (0.2, -0.02, 0.92))]
if MODO == 'b':  # órbita lenta y baja alrededor del móvil, con la lámpara al fondo
    CAM = [(1, (-0.35, -0.2, 0.78)), (90, (0.05, -0.32, 0.8)), (180, (0.45, -0.15, 0.78))]
for fr, loc in CAM:
    cam.location = loc; apunta(cam, mira); cam.keyframe_insert('location', frame=fr); cam.keyframe_insert('rotation_euler', frame=fr)
foco.location = mira
os.makedirs(out, exist_ok=True); sc.render.image_settings.file_format = 'PNG'
for fr in ([unico] if unico else range(1, 181, 2)):
    sc.frame_set(fr); sc.render.filepath = f'{out}/f{fr:04d}.png'; bpy.ops.render.render(write_still=True)
print('HECHO')
