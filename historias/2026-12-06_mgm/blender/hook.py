import bpy, math, random
random.seed(7)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
sc.render.engine='CYCLES'; sc.cycles.device='CPU'; sc.cycles.samples=10; sc.cycles.use_denoising=True
sc.render.resolution_x=540; sc.render.resolution_y=960; sc.render.fps=15
sc.frame_start=1; sc.frame_end=75
sc.render.image_settings.file_format='PNG'; sc.render.filepath='/home/claude/mgm/blender/out/f_'
sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Medium High Contrast'
W=sc.world=bpy.data.worlds.new('w'); W.use_nodes=True; W.node_tree.nodes['Background'].inputs[0].default_value=(0.003,0.002,0.006,1)
def mat(name,col,rough=0.4,metal=0.0,emit=None,estr=0,img=None):
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=(*col,1); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal
    if img:
        t=nt.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(img)
        b.inputs['Base Color'].default_value=(0.01,0.01,0.01,1); nt.links.new(t.outputs[0],b.inputs['Emission Color'])
        b.inputs['Emission Strength'].default_value=estr
    elif emit:
        b.inputs['Emission Color'].default_value=(*emit,1); b.inputs['Emission Strength'].default_value=estr
    return m
def box(name,loc,size,m,bev=0.02):
    bpy.ops.mesh.primitive_cube_add(location=loc); o=bpy.context.object; o.name=name; o.scale=(size[0]/2,size[1]/2,size[2]/2)
    bpy.ops.object.transform_apply(scale=True)
    md=o.modifiers.new('b','BEVEL'); md.width=bev; md.segments=3
    o.data.materials.append(m); return o
# floor carpet + back wall
carpet=mat('carpet',(0.12,0.02,0.05),0.9)
bpy.ops.mesh.primitive_plane_add(size=60); f=bpy.context.object; f.data.materials.append(carpet)
cab=mat('cab',(0.05,0.03,0.08),0.25,0.6); chrome=mat('chrome',(0.8,0.8,0.85),0.12,1.0)
screens=[]
def plane(name,loc,w,h,m,rotz):
    bpy.ops.mesh.primitive_plane_add(size=1,location=loc); o=bpy.context.object; o.name=name
    o.scale=(w*(-1 if rotz<0 else 1),h,1); o.rotation_euler=(math.radians(90),0,rotz); o.data.materials.append(m); return o
idx=0
for side in (-1,1):
    for j in range(6):
        y=j*1.0; x=side*1.15
        rz=math.radians(90*side)   # front of cabinet faces the aisle (-x for right row)
        def place(o,dz): 
            o.location=(x,y,dz); o.rotation_euler.z=rz
        a=box(f'c{idx}',(0,0,0),(0.85,0.75,1.1),cab); place(a,0.55)
        b=box(f'u{idx}',(0,0,0),(0.85,0.65,0.9),cab); place(b,1.55)
        c=box(f'h{idx}',(0,0,0),(0.87,0.67,0.3),chrome); place(c,2.15)
        sm=mat(f'scr{idx}',(0,0,0),0.2,img=f'/home/claude/mgm/blender/tex/reel{idx%5}.png',estr=3.0)
        fx=x-side*0.335
        p=plane(f's{idx}',(fx,y,1.55),0.72,0.54,sm,rz+math.radians(180) if side>0 else rz)
        tm=mat(f'top{idx}',(0,0,0),0.3,img='/home/claude/mgm/blender/tex/top.png',estr=3.5)
        plane(f't{idx}',(x-side*0.345,y,2.15),0.78,0.24,tm,rz+math.radians(180) if side>0 else rz)
        ledm=mat(f'led{idx}',(0,0,0),emit=(1.0,0.55,0.1),estr=6)
        l=box(f'l{idx}',(0,0,0),(0.03,0.8,0.04),ledm,0.005); l.location=(x-side*0.43,y,1.12)
        screens+= [sm,tm,ledm]
        off=34+ j*4 + (0 if side<0 else 2) + random.randint(0,2)
        for m_ in (sm,tm,ledm):
            bb=m_.node_tree.nodes['Principled BSDF']; inp=bb.inputs['Emission Strength']; base=inp.default_value
            inp.keyframe_insert('default_value',frame=off-1)
            inp.default_value=base*1.8; inp.keyframe_insert('default_value',frame=off)
            inp.default_value=0.0; inp.keyframe_insert('default_value',frame=off+2)
            inp.default_value=base
        idx+=1
# red warning light that appears after shutdown
bpy.ops.object.light_add(type='POINT',location=(0,2.5,3.2)); red=bpy.context.object; red.data.color=(1,0.08,0.08); red.data.shadow_soft_size=1.5
red.data.energy=0; red.data.keyframe_insert('energy',frame=55); red.data.energy=380; red.data.keyframe_insert('energy',frame=62)
for fr in (62,66,70,74):
    red.data.energy=380; red.data.keyframe_insert('energy',frame=fr); red.data.energy=120; red.data.keyframe_insert('energy',frame=fr+2)
# ceiling warm lights (bokeh)
for k in range(14):
    bpy.ops.object.light_add(type='POINT',location=(random.uniform(-7,7),random.uniform(1,9),random.uniform(3.2,4.5)))
    l=bpy.context.object; l.data.energy=random.uniform(60,140); l.data.color=(1,0.75,0.45); l.data.shadow_soft_size=0.15
bpy.ops.object.light_add(type='AREA',location=(0,-3,3.5)); a=bpy.context.object; a.data.energy=60; a.data.size=3; a.rotation_euler=(math.radians(50),0,0)
# distant ceiling bokeh lamps
gl=mat('glow',(0,0,0),emit=(1,0.7,0.4),estr=25)
for k in range(18):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.06,location=(random.uniform(-3,3),random.uniform(6,16),random.uniform(3.0,4.2)))
    bpy.context.object.data.materials.append(gl)
# camera dolly down the aisle
bpy.ops.object.camera_add(location=(0,-3.2,1.45)); cam=bpy.context.object; sc.camera=cam
cam.data.lens=24; cam.data.dof.use_dof=True; cam.data.dof.aperture_fstop=2.8
bpy.ops.object.empty_add(location=(0,4,1.4)); tgt=bpy.context.object
cam.data.dof.focus_distance=4.0
c=cam.constraints.new('TRACK_TO'); c.target=tgt
cam.location=(0,-3.4,1.35); cam.keyframe_insert('location',frame=1)
cam.location=(0,-1.6,1.55); cam.keyframe_insert('location',frame=75)
sc.render.threads_mode='FIXED'; sc.render.threads=2
