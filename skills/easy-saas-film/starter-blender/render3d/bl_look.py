# Materials and light rigs for rendered 3D (Cycles). Runs inside Blender 5.3. Units: 1 = 100 design pixels, y up, front towards +z (same as the film).
import bpy, math
from mathutils import Matrix, Vector, Quaternion

def lin(h):
    v = [int(h.lstrip("#")[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return (*[x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in v], 1)

class N:
    """Small helper around one material's nodes."""
    def __init__(s, name):
        s.m = bpy.data.materials.new(name); s.m.use_nodes = True; s.t = s.m.node_tree
        s.b = next(n for n in s.t.nodes if n.type == "BSDF_PRINCIPLED"); s.out = next(n for n in s.t.nodes if n.type == "OUTPUT_MATERIAL")
    def set(s, **k):
        for a, v in k.items():
            s.b.inputs[a.replace("_", " ")].default_value = v
        return s
    def new(s, kind, **k):
        n = s.t.nodes.new("ShaderNode" + kind)
        for a, v in k.items():
            if hasattr(n, a): setattr(n, a, v)
            else: n.inputs[a.replace("_", " ")].default_value = v
        return n
    def link(s, a, b): s.t.links.new(a, b)
    def math(s, op, a, b=None):
        n = s.new("Math", operation=op)
        for i, v in enumerate((a, b)):
            if v is None: continue
            if isinstance(v, (int, float)): n.inputs[i].default_value = v
            else: s.link(v, n.inputs[i])
        return n.outputs[0]
    def coord(s, scale=1, kind="Object", rot=(0, 0, 0)):
        c, m = s.new("TexCoord"), s.new("Mapping"); s.link(c.outputs[kind], m.inputs[0])
        m.inputs["Scale"].default_value = scale if isinstance(scale, tuple) else (scale,) * 3; m.inputs["Rotation"].default_value = rot
        return m.outputs[0]
    def ramp(s, fac, stops):
        r = s.new("ValToRGB"); e = r.color_ramp.elements; s.link(fac, r.inputs[0])
        while len(e) < len(stops): e.new(.5)
        for x, (p, c) in zip(e, stops): x.position = p; x.color = lin(c)
        return r.outputs[0]
    def bump(s, h, strength=.3, dist=.02):
        b = s.new("Bump", Strength=strength, Distance=dist); s.link(h, b.inputs["Height"]); s.link(b.outputs[0], s.b.inputs["Normal"])

def dull(n, amount=.06, scale=3):
    """Real surfaces are never evenly shiny: a faint cloud in the roughness."""
    x = n.new("TexNoise", Scale=scale, Detail=6); n.link(n.coord(), x.inputs["Vector"]); r = n.b.inputs["Roughness"].default_value
    n.link(n.math("ADD", n.math("MULTIPLY", n.math("SUBTRACT", x.outputs[0], .5), amount * 2), r), n.b.inputs["Roughness"])

def material(kind, colour="#ffffff", **o):
    n = N(f"{kind} {colour}"); s = n.set; c = lin(colour); name = kind
    if name in ("glass", "frosted", "ribbed"):
        s(Base_Color=c, Transmission_Weight=1 - o.get("solid", 0), IOR=o.get("ior", 1.45), Roughness={"glass": 0, "frosted": .28, "ribbed": .04}[name] if "rough" not in o else o["rough"], Coat_Weight=.6 if name == "frosted" else 0, Coat_Roughness=.03)
        if name == "ribbed":
            w = n.new("TexWave", Scale=o.get("ribs", 5), wave_type="BANDS", bands_direction=o.get("dir", "Y")); n.link(n.coord(), w.inputs["Vector"]); n.bump(w.outputs["Fac"], .35, .05)
    elif name == "prism":   # glass that splits light into colours: three glasses, each bends one colour differently
        a, b = n.new("AddShader"), n.new("AddShader"); g = [n.new("BsdfGlass", IOR=i, Roughness=.05) for i in (1.42, 1.46, 1.50)]
        for x, k in zip(g, ((1, 0, 0, 1), (0, 1, 0, 1), (0, 0, 1, 1))): x.inputs["Color"].default_value = tuple(p * q for p, q in zip(k, c))
        n.link(g[0].outputs[0], a.inputs[0]); n.link(g[1].outputs[0], a.inputs[1]); n.link(a.outputs[0], b.inputs[0]); n.link(g[2].outputs[0], b.inputs[1]); n.link(b.outputs[0], n.out.inputs[0])
    elif name == "iridescent":
        s(Base_Color=c, Metallic=o.get("metal", 1), Roughness=.12, Thin_Film_Thickness=o.get("film", 420), Thin_Film_IOR=1.6, Coat_Weight=1, Coat_Roughness=.02)
    elif name == "chrome": s(Base_Color=c, Metallic=1, Roughness=.035); dull(n, .02)
    elif name in ("gold", "copper", "titanium"):
        s(Base_Color=lin({"gold": "#f2b84b", "copper": "#e08a5f", "titanium": "#a9a59e"}[name]), Metallic=1, Roughness=o.get("rough", {"gold": .14, "copper": .18, "titanium": .3}[name])); dull(n)
    elif name in ("brushed", "aluminium"):
        s(Base_Color=c, Metallic=1, Roughness=.3 if name == "brushed" else .36, Anisotropic=.7 if name == "brushed" else .15)
        x = n.new("TexNoise", Scale=1, Detail=3); n.link(n.coord((2, 90, 90) if name == "brushed" else (160,) * 3), x.inputs["Vector"]); n.bump(x.outputs[0], .12 if name == "brushed" else .05, .004)
    elif name in ("marble", "black marble"):
        dark = name[0] == "b"; q = n.coord(o.get("scale", .9), rot=(.4, .7, .5))
        w = n.new("TexNoise", Scale=.62, Detail=10, Roughness=.55, Distortion=.5); n.link(q, w.inputs["Vector"])
        f = n.new("TexNoise", Scale=1.5, Detail=10, Roughness=.55, Distortion=.35); n.link(q, f.inputs["Vector"])
        v = n.math("ABSOLUTE", n.math("SUBTRACT", w.outputs[0], .5)); u = n.math("ABSOLUTE", n.math("SUBTRACT", f.outputs[0], .5))
        thick, fine = n.ramp(v, [(0, "#ffffff"), (.004 if dark else .008, "#9a9a9a"), (.012 if dark else .05, "#000000")]), n.ramp(u, [(0, "#8a8a8a"), (.005, "#000000")])
        k = n.math("MAXIMUM", thick, n.math("MULTIPLY", fine, .55)); mx = n.new("Mix", data_type="RGBA"); n.link(k, mx.inputs[0])
        mx.inputs[6].default_value = lin("#0d0e11" if dark else "#f4f2ee"); mx.inputs[7].default_value = lin(o.get("vein", "#e2a544" if dark else "#8c8a88")); n.link(mx.outputs[2], n.b.inputs["Base Color"])
        s(Roughness=.12, Coat_Weight=1, Coat_Roughness=.03)
        if dark: n.link(n.math("GREATER_THAN", k, .25), n.b.inputs["Metallic"])
        else: s(Subsurface_Weight=.12, Subsurface_Scale=.05)
    elif name == "metal": s(Base_Color=c, Metallic=.85, Roughness=o.get("rough", .22), Coat_Weight=.5, Coat_Roughness=.04); dull(n)   # coloured metal, like anodised aluminium
    elif name == "satin": s(Base_Color=c, Roughness=.42, Coat_Weight=.15, Coat_Roughness=.3); dull(n)
    elif name == "lacquer": s(Base_Color=c, Roughness=.35, Coat_Weight=1, Coat_Roughness=.02)
    elif name == "porcelain": s(Base_Color=c, Roughness=.22, Subsurface_Weight=.35, Subsurface_Scale=.08, Coat_Weight=.7, Coat_Roughness=.04)
    elif name == "neon": s(Base_Color=(0, 0, 0, 1), Emission_Color=c, Emission_Strength=o.get("power", 12))
    else: raise ValueError(name)
    if "power" in o and name != "neon": s(Emission_Color=lin(o.get("glow", colour)), Emission_Strength=o["power"])
    if "spec" in o: s(Specular_IOR_Level=o["spec"], Coat_Weight=o["spec"])   # less mirror: strong brand colours stay strong on the sides
    if o.get("fade"):   # colour runs from `colour` at the top to `fade` at the bottom of the object
        g = n.new("SeparateXYZ"); n.link(n.coord(kind="Generated"), g.inputs[0]); n.link(n.ramp(g.outputs[1], [(0, o["fade"]), (1, colour)]), n.b.inputs["Base Color"])
    return n.m

def panel(at, look, size, power, colour="#ffffff", shape="RECTANGLE"):
    """A softbox. Shiny things show its shape, so size and place design the highlight."""
    d = bpy.data.lights.new("softbox", "AREA"); d.shape = shape; d.size, d.size_y = size; d.energy = power; d.color = lin(colour)[:3]
    o = bpy.data.objects.new("softbox", d); bpy.context.collection.objects.link(o); o.location = at
    o.rotation_euler = (Vector(look) - Vector(at)).to_track_quat("-Z", "Y").to_euler(); o.visible_camera = False
    return o

def world(stops, strength=1):
    """Surroundings from bottom to top. Glass and metal show it even where the camera does not."""
    w = bpy.data.worlds.new("world"); bpy.context.scene.world = w; w.use_nodes = True; t = w.node_tree; bg = next(n for n in t.nodes if n.type == "BACKGROUND")
    c, s, r = [t.nodes.new("ShaderNode" + k) for k in ("TexCoord", "SeparateXYZ", "ValToRGB")]; e = r.color_ramp.elements
    m = t.nodes.new("ShaderNodeMapRange"); m.inputs[1].default_value = -1
    while len(e) < len(stops): e.new(.5)
    for x, (p, k) in zip(e, stops): x.position = p; x.color = lin(k)
    t.links.new(c.outputs["Generated"], s.inputs[0]); t.links.new(s.outputs[1], m.inputs[0]); t.links.new(m.outputs[0], r.inputs[0]); t.links.new(r.outputs[0], bg.inputs[0]); bg.inputs[1].default_value = strength

def rig(kind, size=6, front=0, mirror=True):
    """day: bright, soft, for light product films. cyber: black room, coloured edges, for blockchain, security, AI."""
    k = size / 6; p = lambda x, y, z: (x * k, y * k, z * k); e = k * k
    if kind == "day":
        world([(0, "#a9cfc0"), (.42, "#dff0ea"), (.6, "#ffffff"), (1, "#ffffff")], .62)
        panel(p(-5, 6, 5), (0, 0, 0), (5 * k, 3 * k), 210 * e); panel(p(6, 2, 3), (0, 0, 0), (1.2 * k, 6 * k), 110 * e, "#dcefff"); panel(p(0, 5, -6), (0, 0, 0), (7 * k, 2 * k), 150 * e); panel(p(-6, -3, 1), (0, 0, 0), (1 * k, 5 * k), 36 * e, "#bff5d8")
        if front:   # light from the viewer's side. mirror=False: it lights, but shiny flat faces do not show its shape (logos, screens)
            for q in (panel(p(-3.2, 4.2, 13), (0, 0, 0), (7 * k, 2.4 * k), front * e), panel(p(4, 1.5, 13), (0, 0, 0), (.7 * k, 6 * k), front * .35 * e)): q.visible_glossy = mirror
    else:
        world([(0, "#010203"), (.5, "#03070b"), (1, "#0b2a30")], .9)
        panel(p(-5, 5, -4), (0, 0, 0), (5 * k, 1.2 * k), 620 * e, "#19e6a4"); panel(p(6, 2, -3), (0, 0, 0), (1 * k, 6 * k), 520 * e, "#2f6bff"); panel(p(-3, 5, 6), (0, 0, 0), (4 * k, 1.5 * k), 330 * e, "#e6fbff"); panel(p(4, -4, 3), (0, 0, 0), (5 * k, .6 * k), 110 * e, "#7b4dff"); panel(p(0, .5, -7), (0, 0, 0), (9 * k, 2.2 * k), 260 * e, "#0fbf8a")

def setup(w, h, samples=64, clear=True, look="Standard"):
    s = bpy.context.scene; s.render.engine = "CYCLES"; p = bpy.context.preferences.addons["cycles"].preferences; kind = None
    for k in ("OPTIX", "CUDA", "METAL", "HIP", "ONEAPI"):   # NVIDIA, Mac, AMD, Intel; without a graphics card the processor does it, slowly
        try: p.compute_device_type = k; p.get_devices()
        except TypeError: continue
        if any(d.type == k for d in p.devices): kind = k; break
    for d in p.devices: d.use = d.type == kind
    print("DRAWS WITH", kind or "the processor (slow)"); c = s.cycles; c.device = "GPU" if kind else "CPU"; c.samples = samples; c.use_adaptive_sampling = True; c.adaptive_threshold = .02; c.use_denoising = True; c.denoiser = "OPTIX" if kind == "OPTIX" else "OPENIMAGEDENOISE"; c.max_bounces = 14; c.transmission_bounces = 12; c.transparent_max_bounces = 12; c.sample_clamp_indirect = 6; c.caustics_refractive = c.caustics_reflective = False; c.blur_glossy = .5
    r = s.render; r.resolution_x, r.resolution_y, r.resolution_percentage = w, h, 100; r.film_transparent = clear; r.use_persistent_data = True; r.image_settings.file_format = "PNG"; r.image_settings.color_mode = "RGBA" if clear else "RGB"; r.image_settings.compression = 25; r.use_motion_blur = False; r.motion_blur_shutter = .5
    s.view_settings.view_transform = look; return s

def camera(at, look, lens=50):
    d = bpy.data.cameras.new("cam"); o = bpy.data.objects.new("cam", d); bpy.context.collection.objects.link(o); bpy.context.scene.camera = o; d.lens = lens; o.location = at
    o.rotation_mode = "QUATERNION"; f = (Vector(look) - Vector(at)).normalized(); x = f.cross(Vector((0, 1, 0))).normalized(); o.rotation_quaternion = Matrix((x, x.cross(f), -f)).transposed().to_quaternion(); return o

def glide(keys):
    """[(frame, value or place)] -> f(n): rests on every key and moves softly to the next. For the focus: two keys 8 to 12 frames apart, the second on the spoken word."""
    K = [(f, Vector(v) if hasattr(v, "__len__") else v) for f, v in keys]
    def at(n):
        if n <= K[0][0]: return K[0][1]
        for (a, p), (b, q) in zip(K, K[1:]):
            if n < b: t = (n - a) / (b - a); t = t * t * t * (t * (6 * t - 15) + 10); return p + (q - p) * t
        return K[-1][1]
    return at
def focus_on(cam, place, soft=.035, frame=None):
    """Sharp at place; soft = how wide a far point smears, as a part of the picture's width, so it looks the same at every distance and lens. 0 = everything sharp. Call it after the camera stands."""
    d = max(.3, (Vector(place) - cam.location).dot(cam.rotation_quaternion @ Vector((0, 0, -1)))); D = cam.data.dof; D.use_dof = True; D.aperture_blades = 0
    D.focus_distance = d; D.aperture_fstop = cam.data.lens ** 2 * .001 / (max(.0005, soft) * d * 36)
    if frame is not None: D.keyframe_insert("focus_distance", frame=frame); D.keyframe_insert("aperture_fstop", frame=frame)
def behind_title(things, box, a, b, k=.55, small=.012):
    """Takes away those of things that come into box (x0, x1, y0, y1 as parts of the picture, y from below) between frames a and b. k = how much of their size counts. Specks narrower than small (a part of the picture) stay: they do not disturb. For crowds and floating bits, never for the ground or a place."""
    from bpy_extras.object_utils import world_to_camera_view as see
    s = bpy.context.scene; r = s.render.resolution_x / s.render.resolution_y; bad = set(); out = set(); names = {o.name for o in things}
    for n in range(int(a), int(b) + 1, 5):
        s.frame_set(n)
        for o in things:
            if o in bad or o.type not in ("MESH", "CURVE") or o.hide_render: continue
            c = o.matrix_world @ (sum((Vector(v) for v in o.bound_box), Vector()) / 8); q = see(s, s.camera, c)
            if q.z <= 0: continue
            m = abs(see(s, s.camera, c + s.camera.matrix_world.to_3x3() @ Vector((max(o.dimensions) / 2, 0, 0))).x - q.x)
            if m * 2 < small: continue
            m *= k
            if box[0] - m < q.x < box[1] + m and box[2] - m * r < q.y < box[3] + m * r: bad.add(o)
    for o in bad:   # one thing made of parts goes as a whole
        while o.parent and o.parent.name in names: o = o.parent
        out |= {o, *o.children_recursive}
    for o in out:
        for c in list(o.users_collection): c.objects.unlink(o)
    print("behind the title:", len(bad), "of", len(names), "taken away")

def clean():
    bpy.ops.wm.read_factory_settings(use_empty=True)

def soft_box(size, r, m, at=(0, 0, 0), seg=8, name="box"):
    import bmesh
    b = bmesh.new(); bmesh.ops.create_cube(b, size=1)
    for v in b.verts: v.co = [a * c for a, c in zip(v.co, size)]
    me = bpy.data.meshes.new(name); b.to_mesh(me); b.free(); o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o); o.location = at; me.materials.append(m)
    q = o.modifiers.new("round", "BEVEL"); q.width, q.segments, q.limit_method, q.harden_normals = r, seg, "NONE", False
    me.polygons.foreach_set("use_smooth", [True] * len(me.polygons)); return o

def ball(r, m, at=(0, 0, 0)):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, segments=64, ring_count=32, location=at); o = bpy.context.object; o.data.materials.append(m); o.data.polygons.foreach_set("use_smooth", [True] * len(o.data.polygons)); return o
