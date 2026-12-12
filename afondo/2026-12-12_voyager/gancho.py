# Gancho (Blender/Cycles): sonda tipo Voyager (antena parabólica, cuerpo, brazos) flotando en el espacio profundo,
# con un Sol diminuto al fondo y un campo de estrellas; la cámara la rodea despacio y se aleja.
import bpy, sys, math, os, mathutils, random
out, W, H, SPP = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4])
unico = int(sys.argv[5]) if len(sys.argv) > 5 else None
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = SPP; sc.cycles.use_denoising = True
sc.cycles.max_bounces = 3; sc.render.resolution_x, sc.render.resolution_y = W, H
sc.render.fps = 30; sc.frame_start, sc.frame_end = 1, 180
sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - High Contrast'
wd = bpy.data.worlds.new('w'); sc.world = wd; wd.use_nodes = True; wd.node_tree.nodes['Background'].inputs[0].default_value = (0, 0, 0, 1)
def mat(n, col, rough=0.4, metal=0.0, emis=None, fuerza=0):
    m = bpy.data.materials.new(n); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    if emis:
        b.inputs['Emission Color'].default_value = (*emis, 1); b.inputs['Emission Strength'].default_value = fuerza
    return m
sonda = bpy.data.objects.new('sonda', None); sc.collection.objects.link(sonda)
def add(o, m):
    o.data.materials.append(m); o.parent = sonda; return o
ORO = mat('oro', (0.85, 0.62, 0.25), 0.3, 1.0); BLANCO = mat('blanco', (0.85, 0.86, 0.88), 0.35, 0.2); GRIS = mat('gris', (0.25, 0.26, 0.28), 0.4, 0.8)
# antena parabólica (media esfera aplanada)
bpy.ops.mesh.primitive_uv_sphere_add(radius=1.8, segments=64, ring_count=32, location=(0, 0, 0.55))
d = bpy.context.object; d.scale = (1, 1, 0.28)
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='DESELECT'); bpy.ops.object.mode_set(mode='OBJECT')
for v in d.data.vertices:
    v.select = v.co.z > 0
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.delete(type='VERT'); bpy.ops.object.mode_set(mode='OBJECT')
d.modifiers.new('s', 'SOLIDIFY').thickness = 0.04; add(d, BLANCO)
bpy.ops.mesh.primitive_cylinder_add(radius=0.04, depth=0.9, location=(0, 0, 0.95)); add(bpy.context.object, GRIS)
# cuerpo decagonal
bpy.ops.mesh.primitive_cylinder_add(vertices=10, radius=0.75, depth=0.45, location=(0, 0, 0.1)); add(bpy.context.object, ORO)
# brazos (magnetómetro largo, generador RTG, instrumentos)
bpy.ops.mesh.primitive_cylinder_add(radius=0.025, depth=6.5, location=(3.5, 0, 0.0), rotation=(0, math.radians(90), 0)); add(bpy.context.object, GRIS)
bpy.ops.mesh.primitive_cylinder_add(radius=0.04, depth=2.4, location=(-1.8, 0.6, 0.0), rotation=(0, math.radians(90), math.radians(-20))); add(bpy.context.object, GRIS)
for k in range(3):
    bpy.ops.mesh.primitive_cylinder_add(vertices=12, radius=0.17, depth=0.35, location=(-2.9 - k * 0.38 * 0.94, 1.0 + k * 0.38 * 0.34, 0), rotation=(0, math.radians(90), math.radians(-20))); add(bpy.context.object, GRIS)
bpy.ops.mesh.primitive_cylinder_add(radius=0.04, depth=2.2, location=(-1.0, -1.6, 0.0), rotation=(0, math.radians(90), math.radians(60))); add(bpy.context.object, GRIS)
bpy.ops.mesh.primitive_cube_add(size=1, location=(-1.7, -2.8, 0.0)); c = bpy.context.object; c.scale = (0.5, 0.35, 0.3); add(c, ORO)
sonda.rotation_euler = (math.radians(70), 0, math.radians(-25))
# Sol diminuto y muy brillante al fondo
bpy.ops.mesh.primitive_uv_sphere_add(radius=0.35, location=(-30, 160, 8)); bpy.context.object.data.materials.append(mat('sol', (1, 1, 1), emis=(1, 0.9, 0.7), fuerza=400))
bpy.ops.object.light_add(type='SUN', location=(0, 0, 0)); s = bpy.context.object; s.data.energy = 6; s.data.angle = math.radians(0.3)
s.rotation_euler = (mathutils.Vector((0, 0, 0)) - mathutils.Vector((-30, 160, 8))).to_track_quat('-Z', 'Y').to_euler()
bpy.ops.object.light_add(type='AREA', location=(6, -9, 5)); f = bpy.context.object; f.data.energy = 900; f.data.color = (1, 0.95, 0.88); f.data.size = 3
bpy.ops.object.light_add(type='AREA', location=(-7, -5, -4)); g = bpy.context.object; g.data.energy = 250; g.data.color = (0.45, 0.6, 1); g.data.size = 4
g.rotation_euler = (mathutils.Vector((0, 0, 0)) - g.location).to_track_quat('-Z', 'Y').to_euler()
f.rotation_euler = (mathutils.Vector((0, 0, 0)) - f.location).to_track_quat('-Z', 'Y').to_euler()
# estrellas: puntitos emisivos en una esfera lejana
random.seed(7)
EST = mat('est', (1, 1, 1), emis=(1, 1, 1), fuerza=12)
bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=1); base = bpy.context.object; base.data.materials.append(EST)
for i in range(700):
    u, v = random.random(), random.random()
    th, ph = 2 * math.pi * u, math.acos(2 * v - 1)
    r = 220
    o = base.copy(); sc.collection.objects.link(o)
    o.location = (r * math.sin(ph) * math.cos(th), r * math.sin(ph) * math.sin(th), r * math.cos(ph))
    o.scale = [0.12 + random.random() ** 4 * 0.5] * 3
bpy.data.objects.remove(base)
cd = bpy.data.cameras.new('c'); cd.lens = 32; cd.sensor_fit = 'VERTICAL'; cd.clip_end = 1000
cam = bpy.data.objects.new('cam', cd); sc.collection.objects.link(cam); sc.camera = cam
def apunta(o, t): o.rotation_euler = (mathutils.Vector(t) - o.location).to_track_quat('-Z', 'Y').to_euler()
for fr, ang, dist in ((1, -40, 10.0), (90, -15, 12.5), (180, 10, 16.0)):
    a = math.radians(ang); cam.location = (dist * math.sin(a), -dist * math.cos(a), 1.6 + fr / 180)
    apunta(cam, (0, 0, 0)); cam.keyframe_insert('location', frame=fr); cam.keyframe_insert('rotation_euler', frame=fr)
os.makedirs(out, exist_ok=True); sc.render.image_settings.file_format = 'PNG'
for fr in ([unico] if unico else range(1, 181, 2)):
    sc.frame_set(fr); sc.render.filepath = f'{out}/f{fr:04d}.png'; bpy.ops.render.render(write_still=True)
print('HECHO')
