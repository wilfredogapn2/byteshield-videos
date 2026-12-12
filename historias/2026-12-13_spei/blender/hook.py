import bpy, math, random
random.seed(11)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
sc.render.engine='CYCLES'; sc.cycles.device='CPU'; sc.cycles.samples=12; sc.cycles.use_denoising=True
sc.render.resolution_x=540; sc.render.resolution_y=960; sc.render.fps=15
sc.frame_start=1; sc.frame_end=75
sc.render.image_settings.file_format='PNG'; sc.render.filepath='/home/claude/spei/blender/out/f_'
sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Medium High Contrast'
sc.render.threads_mode='FIXED'; sc.render.threads=2
W=sc.world=bpy.data.worlds.new('w'); W.use_nodes=True; W.node_tree.nodes['Background'].inputs[0].default_value=(0.004,0.005,0.008,1)
def mat(name,col,rough=0.5,metal=0.0,emit=None,estr=0):
    m=bpy.data.materials.new(name); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=(*col,1); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal
    if emit: b.inputs['Emission Color'].default_value=(*emit,1); b.inputs['Emission Strength'].default_value=estr
    return m
def imgmat(name,path,estr=0,seq=False,frames=1,rough=0.5):
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']
    t=nt.nodes.new('ShaderNodeTexImage'); im=bpy.data.images.load(path)
    if seq:
        im.source='SEQUENCE'; t.image_user.frame_duration=frames; t.image_user.frame_start=1; t.image_user.use_auto_refresh=True
    t.image=im
    b.inputs['Roughness'].default_value=rough
    if estr: b.inputs['Base Color'].default_value=(0.01,0.01,0.01,1); nt.links.new(t.outputs[0],b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=estr
    else: nt.links.new(t.outputs[0],b.inputs['Base Color'])
    return m
def box(loc,size,m,bev=0.01,rot=(0,0,0)):
    bpy.ops.mesh.primitive_cube_add(location=loc,rotation=rot); o=bpy.context.object; o.scale=(size[0]/2,size[1]/2,size[2]/2)
    bpy.ops.object.transform_apply(scale=True)
    if bev: md=o.modifiers.new('b','BEVEL'); md.width=bev; md.segments=2
    o.data.materials.append(m); return o
def plane(loc,w,h,m,rot):
    bpy.ops.mesh.primitive_plane_add(size=1,location=loc,rotation=rot); o=bpy.context.object; o.scale=(w,h,1); o.data.materials.append(m); return o
# floor + desk
box((0,0,-0.01),(20,20,0.02),mat('floor',(0.02,0.02,0.025),0.8),0)
wood=mat('wood',(0.09,0.05,0.03),0.35)
box((0,0.2,0.74),(2.2,1.1,0.05),wood,0.01)
for x in (-1.0,1.0):
    for y in (-0.25,0.65): box((x,y,0.37),(0.06,0.06,0.72),mat('leg',(0.05,0.05,0.05),0.4,0.8),0)
# monitor
blk=mat('blk',(0.02,0.02,0.022),0.3,0.4)
box((0,0.5,1.22),(1.0,0.05,0.62),blk,0.01)
box((0,0.56,0.9),(0.08,0.05,0.3),blk,0)
box((0,0.56,0.77),(0.35,0.22,0.02),blk,0.005)
scr=imgmat('scr','/home/claude/spei/blender/tex/scr_0001.png',estr=2.6,seq=True,frames=75)
plane((0,0.474,1.22),0.94,0.56,scr,(math.radians(90),0,0))
# keyboard
box((0,0.02,0.775),(0.62,0.2,0.02),mat('kb',(0.05,0.05,0.06),0.5),0.005)
# cash stacks (generic banknotes)
bill=imgmat('bill','/home/claude/spei/blender/tex/billete.png',rough=0.7)
side=mat('side',(0.75,0.55,0.62),0.8)
band=mat('band',(0.85,0.82,0.7),0.6)
for k in range(9):
    x=-0.95+ (k%3)*0.27 + random.uniform(-0.02,0.02); y=-0.05+(k//3)*0.16; h=random.choice([0.06,0.09,0.12])
    s=box((x,y,0.765+h/2),(0.24,0.11,h),side,0.003,(0,0,math.radians(random.uniform(-6,6))))
    t=plane((x,y,0.766+h),0.24,0.11,bill,(0,0,s.rotation_euler.z)); 
    box((x,y,0.765+h/2),(0.04,0.115,h+0.004),band,0,(0,0,s.rotation_euler.z))
# phone
box((0.75,0.0,0.77),(0.09,0.17,0.01),blk,0.005)
# lamp light (warm) + monitor glow + rim
bpy.ops.object.light_add(type='SPOT',location=(-1.1,-0.2,1.7)); l=bpy.context.object; l.data.energy=180; l.data.color=(1,0.78,0.5); l.data.spot_size=math.radians(70); l.data.shadow_soft_size=0.2
l.rotation_euler=(math.radians(35),math.radians(-35),0)
bpy.ops.object.light_add(type='AREA',location=(0,0.3,1.25)); a=bpy.context.object; a.data.energy=25; a.data.color=(0.4,0.8,1); a.data.size=0.9; a.rotation_euler=(math.radians(-90),0,0)
bpy.ops.object.light_add(type='POINT',location=(1.6,1.6,1.8)); r=bpy.context.object; r.data.energy=0; r.data.color=(1,0.1,0.12); r.data.shadow_soft_size=0.6
r.data.keyframe_insert('energy',frame=44); r.data.energy=90; r.data.keyframe_insert('energy',frame=50)
# background bokeh (office windows/city)
gl=mat('glow',(0,0,0),emit=(1,0.75,0.5),estr=20); gc=mat('glowc',(0,0,0),emit=(0.4,0.8,1),estr=16)
for k in range(26):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.02,location=(random.uniform(-4,4),random.uniform(5,10),random.uniform(0.8,3.2)))
    bpy.context.object.data.materials.append(gl if k%3 else gc)
# camera push-in
bpy.ops.object.camera_add(); cam=bpy.context.object; sc.camera=cam
cam.data.lens=35; cam.data.dof.use_dof=True; cam.data.dof.aperture_fstop=1.6
bpy.ops.object.empty_add(location=(0,0.45,1.32)); tgt=bpy.context.object
cam.data.dof.focus_object=tgt
c=cam.constraints.new('TRACK_TO'); c.target=tgt
cam.location=(-0.9,-2.6,1.45); cam.keyframe_insert('location',frame=1)
cam.location=(-0.25,-1.35,1.25); cam.keyframe_insert('location',frame=75)
