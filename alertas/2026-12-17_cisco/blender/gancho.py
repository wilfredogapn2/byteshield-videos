# Gancho (Blender/Cycles): cuarto de red; cortafuegos 1U con puertos encendidos junto a un monitor con el portal VPN;
# el atacante entra sin contraseña (terminal) -> rojo ROOT EN EL CORTAFUEGOS; los puertos y LED pasan de azul/verde a rojo.
import bpy, sys, math, os, random, mathutils
out, W, H, SPP = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4])
unico = int(sys.argv[5]) if len(sys.argv) > 5 else None
BASE = os.path.dirname(os.path.abspath(__file__)); random.seed(11)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = SPP; sc.cycles.use_denoising = True
sc.cycles.max_bounces = 4; sc.render.resolution_x, sc.render.resolution_y = W, H
sc.render.fps = 30; sc.frame_start, sc.frame_end = 1, 180
sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Medium High Contrast'
wd = bpy.data.worlds.new('w'); sc.world = wd; wd.use_nodes = True; wd.node_tree.nodes['Background'].inputs[0].default_value = (0.002, 0.003, 0.006, 1)
def mat(n, col, rough=0.5, metal=0.0):
    m = bpy.data.materials.new(n); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    return m
def caja(n, loc, dim, m, rot=(0, 0, 0), parent=None):
    bpy.ops.mesh.primitive_cube_add(size=1); o = bpy.context.object; o.name = n
    o.location, o.scale, o.rotation_euler = loc, dim, rot; o.data.materials.append(m)
    if parent: o.parent = parent
    return o
def emis_anim(n, c1, c2, fr, s=6):
    m = bpy.data.materials.new(n); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear()
    e = nt.nodes.new('ShaderNodeEmission'); o = nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(e.outputs[0], o.inputs[0])
    e.inputs['Strength'].default_value = s
    e.inputs['Color'].default_value = (*c1, 1); e.inputs['Color'].keyframe_insert('default_value', frame=fr - 1)
    e.inputs['Color'].default_value = (*c2, 1); e.inputs['Color'].keyframe_insert('default_value', frame=fr + 3)
    return m
M_rack = mat('rack', (0.03, 0.035, 0.045), 0.35, 0.6); M_suelo = mat('suelo', (0.06, 0.065, 0.075), 0.25, 0.2)
caja('suelo', (0, 2, 0), (6, 10, 0.02), M_suelo)
caja('techo', (0, 2, 3), (6, 10, 0.02), mat('techo', (0.02, 0.02, 0.025), 0.9))
leds = []
for lado in (-1, 1):
    for r in range(7):
        y = -0.5 + r * 0.75; x = lado * 1.25
        caja(f'rk{lado}{r}', (x, y, 1.05), (0.6, 0.7, 2.1), M_rack)
        for k in range(10):
            fr = 60 + r * 8 + k * 3 + random.randint(0, 6)
            m = emis_anim(f'l{lado}{r}{k}', (0.15, 0.5, 1), (1, 0.05, 0.05), fr)
            caja(f'led{lado}{r}{k}', (x - lado * 0.305, y + random.uniform(-0.25, 0.25), 0.35 + k * 0.17), (0.01, 0.03, 0.015), m)
# carro + monitor
caja('carro', (0, -1.25, 0.45), (0.7, 0.45, 0.9), mat('carro', (0.12, 0.12, 0.14), 0.5, 0.5))
caja('pie', (0, -1.15, 1.0), (0.05, 0.05, 0.18), M_rack)
caja('marco', (0, -1.15, 1.31), (0.68, 0.04, 0.44), mat('mar', (0.015, 0.015, 0.02), 0.3))
bpy.ops.mesh.primitive_plane_add(size=1); scr = bpy.context.object
scr.location = (0, -1.172, 1.31); scr.rotation_euler = (math.radians(90), 0, 0); scr.scale = (0.64, 0.40, 1)
ms = bpy.data.materials.new('pant'); ms.use_nodes = True; nt = ms.node_tree; nt.nodes.clear()
img = bpy.data.images.load(f'{BASE}/pantalla/p0001.png'); img.source = 'SEQUENCE'
tx = nt.nodes.new('ShaderNodeTexImage'); tx.image = img; tx.image_user.frame_duration = 180; tx.image_user.frame_start = 1; tx.image_user.use_auto_refresh = True
em = nt.nodes.new('ShaderNodeEmission'); em.inputs['Strength'].default_value = 1.4; o2 = nt.nodes.new('ShaderNodeOutputMaterial')
nt.links.new(tx.outputs['Color'], em.inputs['Color']); nt.links.new(em.outputs[0], o2.inputs[0]); scr.data.materials.append(ms)
# cortafuegos 1U sobre el carro, delante a la izquierda
fw = caja('fw', (-0.0, -1.43, 0.97), (0.62, 0.22, 0.07), mat('fw', (0.06, 0.07, 0.09), 0.3, 0.7))
for k in range(8):
    m = emis_anim(f'p{k}', (0.1, 1, 0.35), (1, 0.05, 0.05), 112 + k * 2, 9)
    caja(f'puerto{k}', (-0.24 + k * 0.045, -1.541, 0.97), (0.028, 0.004, 0.022), m)
pw = emis_anim('pw', (0.2, 0.6, 1), (1, 0.1, 0.1), 115, 12)
caja('power', (0.25, -1.541, 0.985), (0.03, 0.004, 0.012), pw)
caja('etq', (0.17, -1.541, 0.955), (0.12, 0.003, 0.012), mat('etq', (0.7, 0.72, 0.75), 0.5))
# luces
for y in (0, 1.5, 3.0):
    bpy.ops.object.light_add(type='AREA', location=(0, y, 2.9)); l = bpy.context.object; l.data.energy = 25; l.data.color = (0.45, 0.6, 1); l.data.size = 0.6
bpy.ops.object.light_add(type='POINT', location=(0, -1.6, 1.4)); lr = bpy.context.object; lr.data.color = (1, 0.1, 0.1)
lr.data.energy = 0; lr.data.keyframe_insert('energy', frame=120); lr.data.energy = 40; lr.data.keyframe_insert('energy', frame=128)
bpy.ops.object.light_add(type='POINT', location=(0, -1.5, 1.35)); lw = bpy.context.object; lw.data.color = (0.8, 0.9, 1); lw.data.energy = 8
cd = bpy.data.cameras.new('c'); cd.lens = 28; cd.sensor_fit = 'VERTICAL'; cd.dof.use_dof = True; cd.dof.aperture_fstop = 2.8; cd.dof.focus_object = scr
cam = bpy.data.objects.new('cam', cd); sc.collection.objects.link(cam); sc.camera = cam
def apunta(o, t): o.rotation_euler = (mathutils.Vector(t) - o.location).to_track_quat('-Z', 'Y').to_euler()
cam.location = (-0.45, -3.4, 1.05); apunta(cam, (0, -1.2, 1.1)); cam.keyframe_insert('location', frame=1); cam.keyframe_insert('rotation_euler', frame=1)
cam.location = (0.05, -3.0, 1.25); apunta(cam, (0, -1.25, 1.15)); cam.keyframe_insert('location', frame=180); cam.keyframe_insert('rotation_euler', frame=180)
os.makedirs(out, exist_ok=True); sc.render.image_settings.file_format = 'PNG'
for fr in ([unico] if unico else range(1, 181, 2)):
    sc.frame_set(fr); sc.render.filepath = f'{out}/f{fr:04d}.png'; bpy.ops.render.render(write_still=True)
print('HECHO')
