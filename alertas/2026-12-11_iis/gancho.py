# Gancho (Blender/Cycles): móvil boca arriba sobre una mesa oscura junto a un teclado y una taza; se enciende con la notificación de emergencia y la luz roja baña la mesa.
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
wd = bpy.data.worlds.new('w'); sc.world = wd; wd.use_nodes = True; wd.node_tree.nodes['Background'].inputs[0].default_value = (0.002, 0.003, 0.006, 1)
def mat(n, col, rough=0.5, metal=0.0):
    m = bpy.data.materials.new(n); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    return m
def caja(n, loc, dim, m, bevel=0.0):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc); o = bpy.context.object; o.name = n; o.scale = dim
    if bevel:
        bpy.ops.object.transform_apply(scale=True); md = o.modifiers.new('b', 'BEVEL'); md.width = bevel; md.segments = 4
    o.data.materials.append(m); return o
# mesa de madera oscura
mesa = caja('mesa', (0, 0, -0.02), (3, 3, 0.04), mat('mesa', (0.035, 0.022, 0.015), 0.45))
# móvil
caja('movil', (0, 0, 0.0045), (0.075, 0.158, 0.009), mat('cuerpo', (0.02, 0.02, 0.024), 0.25, 0.6), bevel=0.006)
bpy.ops.mesh.primitive_plane_add(size=1, location=(0, 0, 0.0093)); scr = bpy.context.object; scr.scale = (0.069, 0.1455, 1)
ms = bpy.data.materials.new('pant'); ms.use_nodes = True; nt = ms.node_tree; nt.nodes.clear()
img = bpy.data.images.load(f'{BASE}/pantalla/p0001.png'); img.source = 'SEQUENCE'
tx = nt.nodes.new('ShaderNodeTexImage'); tx.image = img; tx.image_user.frame_duration = 180; tx.image_user.frame_start = 1; tx.image_user.use_auto_refresh = True
em = nt.nodes.new('ShaderNodeEmission'); o2 = nt.nodes.new('ShaderNodeOutputMaterial')
em.inputs['Strength'].default_value = 0.05; em.inputs['Strength'].keyframe_insert('default_value', frame=12)
em.inputs['Strength'].default_value = 1.6; em.inputs['Strength'].keyframe_insert('default_value', frame=20)
nt.links.new(tx.outputs['Color'], em.inputs['Color']); nt.links.new(em.outputs[0], o2.inputs[0]); scr.data.materials.append(ms)
# teclado y taza
M_k = mat('tec', (0.03, 0.03, 0.035), 0.4)
caja('teclado', (0.0, 0.33, 0.01), (0.44, 0.14, 0.02), M_k, bevel=0.005)
for r in range(4):
    for c in range(14):
        caja(f'k{r}{c}', (-0.195 + c * 0.03, 0.285 + r * 0.03, 0.023), (0.024, 0.024, 0.008), mat(f'kk', (0.05, 0.05, 0.06), 0.5) if (r + c) == 0 else M_k)
bpy.ops.mesh.primitive_cylinder_add(radius=0.04, depth=0.1, location=(0.19, 0.06, 0.05)); t = bpy.context.object; t.data.materials.append(mat('taza', (0.75, 0.74, 0.72), 0.3))
# luces: luz azul fría de ambiente + luz roja que nace del móvil
bpy.ops.object.light_add(type='AREA', location=(-0.6, -0.5, 1.2)); l = bpy.context.object; l.data.energy = 18; l.data.color = (0.45, 0.6, 1); l.data.size = 1.0
bpy.ops.object.light_add(type='POINT', location=(0, 0, 0.12)); lr = bpy.context.object; lr.data.shadow_soft_size = 0.08
lr.data.color = (0.6, 0.7, 1); lr.data.energy = 0; lr.data.keyframe_insert('energy', frame=12); lr.data.energy = 1.5; lr.data.keyframe_insert('energy', frame=22)
lr.data.keyframe_insert('color', frame=100); lr.data.color = (1, 0.08, 0.08); lr.data.keyframe_insert('color', frame=104)
lr.data.energy = 4; lr.data.keyframe_insert('energy', frame=108)
cd = bpy.data.cameras.new('c'); cd.lens = 35; cd.sensor_fit = 'VERTICAL'; cd.dof.use_dof = True; cd.dof.aperture_fstop = 2.0; cd.dof.focus_object = scr
cam = bpy.data.objects.new('cam', cd); sc.collection.objects.link(cam); sc.camera = cam
def apunta(o, t): o.rotation_euler = (mathutils.Vector(t) - o.location).to_track_quat('-Z', 'Y').to_euler()
cam.location = (0.12, -0.55, 0.42); apunta(cam, (0, 0.02, 0)); cam.keyframe_insert('location', frame=1); cam.keyframe_insert('rotation_euler', frame=1)
cam.location = (0.0, -0.04, 0.33); apunta(cam, (0, 0.0, 0)); cam.keyframe_insert('location', frame=180); cam.keyframe_insert('rotation_euler', frame=180)
os.makedirs(out, exist_ok=True); sc.render.image_settings.file_format = 'PNG'
for fr in ([unico] if unico else range(1, 181, 2)):
    sc.frame_set(fr); sc.render.filepath = f'{out}/f{fr:04d}.png'; bpy.ops.render.render(write_still=True)
print('HECHO')
