import bpy, math, random
random.seed(21)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
sc.render.engine='CYCLES'; sc.cycles.device='CPU'; sc.cycles.samples=12; sc.cycles.use_denoising=True
sc.render.resolution_x=540; sc.render.resolution_y=960; sc.render.fps=15
sc.frame_start=1; sc.frame_end=75
sc.render.image_settings.file_format='PNG'; sc.render.filepath='/home/claude/target/blender/out/f_'
sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Medium High Contrast'
sc.render.threads_mode='FIXED'; sc.render.threads=2
W=sc.world=bpy.data.worlds.new('w'); W.use_nodes=True; W.node_tree.nodes['Background'].inputs[0].default_value=(0.006,0.005,0.008,1)
def mat(name,col,rough=0.5,metal=0.0,emit=None,estr=0):
    m=bpy.data.materials.new(name); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=(*col,1); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal
    if emit: b.inputs['Emission Color'].default_value=(*emit,1); b.inputs['Emission Strength'].default_value=estr
    return m
def imgmat(name,path,estr=0,seq=False,frames=1,rough=0.5):
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']
    t=nt.nodes.new('ShaderNodeTexImage'); im=bpy.data.images.load(path)
    if seq: im.source='SEQUENCE'; t.image_user.frame_duration=frames; t.image_user.frame_start=1; t.image_user.use_auto_refresh=True
    t.image=im; b.inputs['Roughness'].default_value=rough
    if estr: b.inputs['Base Color'].default_value=(0.01,0.01,0.01,1); nt.links.new(t.outputs[0],b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=estr
    else: nt.links.new(t.outputs[0],b.inputs['Base Color'])
    return m
def box(loc,size,m,bev=0.01,rot=(0,0,0)):
    bpy.ops.mesh.primitive_cube_add(location=loc,rotation=rot); o=bpy.context.object; o.scale=(size[0]/2,size[1]/2,size[2]/2)
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    if bev: md=o.modifiers.new('b','BEVEL'); md.width=bev; md.segments=2
    o.data.materials.append(m); return o
def plane(loc,w,h,m,rot):
    bpy.ops.mesh.primitive_plane_add(size=1,location=loc,rotation=rot); o=bpy.context.object; o.scale=(w,h,1); o.data.materials.append(m); return o
# counter
box((0,0,0.45),(2.4,0.9,0.9),mat('counter',(0.08,0.08,0.09),0.3,0.2),0.02)
box((0,0,0.91),(2.45,0.95,0.03),mat('top',(0.12,0.11,0.12),0.2,0.3),0.01)
# POS terminal (tilted toward camera); screen and card parented in local coords
blk=mat('blk',(0.03,0.03,0.035),0.35,0.3)
term=box((0,0.05,1.02),(0.36,0.26,0.16),blk,0.015,(math.radians(38),0,0))
scr=imgmat('pos','/home/claude/target/blender/tex/pos_0001.png',estr=3.2,seq=True,frames=75)
bpy.ops.mesh.primitive_plane_add(size=1); p=bpy.context.object; p.scale=(0.30,0.21,1); p.data.materials.append(scr)
bpy.context.view_layer.update()
from mathutils import Matrix, Vector
TM=term.matrix_world.copy()
p.matrix_world=TM @ Matrix.Translation((0,-0.01,0.0815)) @ Matrix.Diagonal((0.30,0.21,1,1))
# card swiping along the right side, parented to terminal
card_m=imgmat('card','/home/claude/target/blender/tex/card.png',rough=0.3)
bpy.ops.mesh.primitive_cube_add(); card=bpy.context.object; card.scale=(0.0015,0.0428,0.027); bpy.ops.object.transform_apply(scale=True)
card.data.materials.append(card_m)
card.rotation_euler=term.rotation_euler.copy()
for fr,lp in ((1,(0.2,0.25,0.06)),(12,(0.2,0.25,0.06)),(28,(0.2,-0.25,0.06)),(40,(0.25,-0.32,0.12))):
    card.location=TM @ Vector(lp); card.keyframe_insert('location',frame=fr)
# gift boxes
cols=[(0.6,0.05,0.07),(0.05,0.35,0.15),(0.75,0.6,0.15)]
for k in range(5):
    x=random.choice([-1.0,-0.75,-0.5,0.6,0.85]); y=random.uniform(-0.1,0.25); s=random.uniform(0.14,0.24)
    g=box((x,y,0.925+s/2),(s,s,s),mat(f'g{k}',cols[k%3],0.4),0.004,(0,0,random.uniform(0,1)))
    box((x,y,0.925+s/2),(s*0.18,s*1.02,s*1.02),mat(f'r{k}',(0.9,0.8,0.5),0.3,0.6),0,(0,0,g.rotation_euler.z))
# christmas bokeh lights
for k in range(60):
    c=random.choice([(1,0.15,0.1),(0.1,1,0.3),(1,0.75,0.35),(1,0.75,0.35)])
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.025,location=(random.uniform(-3.5,3.5),random.uniform(3,7),random.uniform(0.6,3.4)))
    bpy.context.object.data.materials.append(mat(f'b{k}',(0,0,0),emit=c,estr=22))
# lights
bpy.ops.object.light_add(type='AREA',location=(0,-0.6,2.2)); a=bpy.context.object; a.data.energy=35; a.data.size=1.5; a.data.color=(1,0.9,0.8)
bpy.ops.object.light_add(type='POINT',location=(-1.2,0.8,1.6)); p=bpy.context.object; p.data.energy=40; p.data.color=(1,0.6,0.3)
bpy.ops.object.light_add(type='POINT',location=(0.3,-0.4,1.4)); r=bpy.context.object; r.data.color=(1,0.1,0.15); r.data.shadow_soft_size=0.3
r.data.energy=0; r.data.keyframe_insert('energy',frame=43); r.data.energy=30; r.data.keyframe_insert('energy',frame=47)
# camera
bpy.ops.object.camera_add(); cam=bpy.context.object; sc.camera=cam
cam.data.lens=40; cam.data.dof.use_dof=True; cam.data.dof.aperture_fstop=1.8
bpy.ops.object.empty_add(location=(0.05,0.0,1.12)); tgt=bpy.context.object; cam.data.dof.focus_object=tgt
c=cam.constraints.new('TRACK_TO'); c.target=tgt
cam.location=(-0.55,-1.5,1.55); cam.keyframe_insert('location',frame=1)
cam.location=(-0.2,-0.85,1.4); cam.keyframe_insert('location',frame=75)
