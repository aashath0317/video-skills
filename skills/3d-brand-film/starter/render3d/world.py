# Toolbox for 3D brand films: one world, one flight, everything builds itself. Runs inside Blender 5 on top of bl_look.py. 1 unit = 1 floor tile, y is up, the flight goes towards +x, the viewer stands at +z.
import sys, os, time, math, random, bmesh
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H); from bl_look import *
R = random.Random(7); V3 = Vector; MATS = {}; END = 250

# ---------- easing: numbers in, 0..1 out ----------
def cl(t): return min(1, max(0, t))
def out(t, p=4): return 1 - (1 - cl(t)) ** p                      # arrives: fast, then soft
def smooth(t): t = cl(t); return t * t * t * (t * (6 * t - 15) + 10)   # starts and stops softly
def back(t, s=1.25): t = cl(t) - 1; return 1 + (s + 1) * t ** 3 + s * t * t   # a small overshoot, for toys and plates only
def track(keys, n):
    """keys [(frame, value)], value a number or a tuple: one curved line through all keys, no stop at a key."""
    K = [(f, v if isinstance(v, (tuple, list, Vector)) else (v,)) for f, v in keys]; one = not isinstance(keys[0][1], (tuple, list, Vector)); m = len(K)
    if n <= K[0][0]: r = K[0][1]
    elif n >= K[-1][0]: r = K[-1][1]
    else:
        i = max(j for j in range(m - 1) if K[j][0] <= n); (a, p), (b, q) = K[i], K[i + 1]; h = b - a; t = (n - a) / h; r = []
        for c in range(len(p)):
            d = (q[c] - p[c]) / h; dl = (p[c] - K[i - 1][1][c]) / (a - K[i - 1][0]) if i else 0; dr = (K[i + 2][1][c] - q[c]) / (K[i + 2][0] - b) if i + 2 < m else 0
            g = lambda x, y: 0 if x * y <= 0 else 2 * x * y / (x + y)   # never swings past a key
            u, w = (g(dl, d) if i else 0) * h, (g(d, dr) if i + 2 < m else 0) * h; r.append((2 * t ** 3 - 3 * t * t + 1) * p[c] + (t ** 3 - 2 * t * t + t) * u + (3 * t * t - 2 * t ** 3) * q[c] + (t ** 3 - t * t) * w)
    return r[0] if one else V3(r)

# ---------- keys ----------
def curves(o):
    a = o.animation_data.action
    try: return [c for l in a.layers for s in l.strips for b in s.channelbags for c in b.fcurves]
    except AttributeError: return a.fcurves
def move(o, path, keys, ease="QUART"):
    """Few keys, eased by Blender. ease: QUART arrives fast and soft, BACK with a small overshoot, SINE both ends soft, LINEAR."""
    for f, v in keys: setattr(o, path, v); o.keyframe_insert(path, frame=f)
    for c in curves(o):
        if c.data_path == path:
            for k in c.keyframe_points: k.interpolation = ease; k.easing = "EASE_IN_OUT" if ease == "SINE" else "EASE_OUT"; k.back = 1.1
def bake(o, path, fn, a, b, step=1):
    n = a
    while n <= b: setattr(o, path, fn(n)); o.keyframe_insert(path, frame=n); n += step
    for c in curves(o):
        if c.data_path == path:
            for k in c.keyframe_points: k.interpolation = "LINEAR"
def seen(o, a, b=None):
    """Only draw the object from frame a (to b): keeps the scene light."""
    for f, v in [(a - 1, True), (a, False)] + ([(b, True)] if b else []): o.hide_render = v; o.keyframe_insert("hide_render", frame=f)

# ---------- the look: palette, sky, haze, light ----------
LOOKS = {   # ground, body = quiet parts; deep = the dark accent; ink = the name at the end; haze = the colour far things sink into
    "white": dict(ground="#e9edf1", body="#f3f5f7", deep="#20252b", ink="#1b2026", metal="#c9d0d6", haze="#dfe6ec", top="#b9c6d2", sun=2.2, sky=.56, near=20, k=.022, floor=.16, view="Khronos PBR Neutral"),
    "toy":   dict(ground="#ffc222", body="#ffffff", deep="#8f0f2a", ink="#ffffff", metal="#ffdf86", haze="#ffc531", top="#ffae0a", sun=2.0, sky=.62, near=26, k=.014, floor=.5, view="Standard"),
    "dark":  dict(ground="#1b2129", body="#2a323c", deep="#0a0d11", ink="#eef3f8", metal="#8a96a3", haze="#12283c", top="#03070d", sun=.8, sky=.5, near=12, k=.024, floor=.1, view="AgX")}
P = {}
def start(look="white", brand="#ff5a1f", w=1920, h=1080, samples=48, **change):
    clean(); P.clear(); P.update(LOOKS[look]); P.update(change); P["brand"] = brand; P["look"] = look; MATS.clear()
    s = setup(w, h, samples, False, P["view"]); s.render.use_motion_blur = True; s.render.motion_blur_shutter = .42; s.cycles.max_bounces = 7; s.cycles.transmission_bounces = 7; s.cycles.diffuse_bounces = 2; s.cycles.adaptive_threshold = .03
    if P["view"] == "AgX": s.view_settings.look = "AgX - Medium High Contrast"
    sky(); return s
def sky():
    w = bpy.data.worlds.new("sky"); bpy.context.scene.world = w; w.use_nodes = True; t = w.node_tree; bg = next(n for n in t.nodes if n.type == "BACKGROUND")
    N_ = lambda k: t.nodes.new("ShaderNode" + k); c, s, r, lp, m = N_("TexCoord"), N_("SeparateXYZ"), N_("ValToRGB"), N_("LightPath"), N_("Mix"); e = r.color_ramp.elements
    e[0].position, e[0].color = .02, lin(P["haze"]); e[1].position, e[1].color = .55, lin(P["top"])
    t.links.new(c.outputs["Generated"], s.inputs[0]); t.links.new(s.outputs[1], r.inputs[0]); 
    lamp = N_("Mix"); lamp.data_type = "RGBA"; t.links.new(lp.outputs["Is Camera Ray"], lamp.inputs[0]); lamp.inputs[6].default_value = lin({"white": "#e4ebf1", "toy": "#fff4e2", "dark": "#1c3a58"}[P["look"]]); t.links.new(r.outputs[0], lamp.inputs[7]); t.links.new(lamp.outputs[2], bg.inputs[0])   # light from the sky is nearly white, so white things stay white in a yellow world
    m.data_type = "FLOAT"; t.links.new(lp.outputs["Is Camera Ray"], m.inputs[0]); m.inputs[2].default_value = P["sky"]; m.inputs[3].default_value = 1; t.links.new(m.outputs[0], bg.inputs[1])   # what the camera sees is the haze colour exactly; the light it gives is set apart
def haze(m):
    """Far things sink into the sky colour. A shader trick instead of real fog: no noise, no extra time."""
    t = m.node_tree; o = next(n for n in t.nodes if n.type == "OUTPUT_MATERIAL"); src = o.inputs[0].links[0].from_socket
    def N_(k, **q):
        x = t.nodes.new("ShaderNode" + k); [setattr(x, a, b) for a, b in q.items()]; return x
    cam, lp, em, mx = N_("CameraData"), N_("LightPath"), N_("Emission"), N_("MixShader"); em.inputs[0].default_value = lin(P["haze"])
    def mt(op, a, b=None):
        x = N_("Math", operation=op)
        for i, v in enumerate((a, b)):
            if v is None: continue
            if isinstance(v, (int, float)): x.inputs[i].default_value = v
            else: t.links.new(v, x.inputs[i])
        return x.outputs[0]
    d = mt("MAXIMUM", mt("SUBTRACT", cam.outputs["View Distance"], P["near"]), 0); f = mt("SUBTRACT", 1, mt("EXPONENT", mt("MULTIPLY", d, -P["k"]))); f = mt("MULTIPLY", f, lp.outputs["Is Camera Ray"])
    t.links.new(f, mx.inputs[0]); t.links.new(src, mx.inputs[1]); t.links.new(em.outputs[0], mx.inputs[2]); t.links.new(mx.outputs[0], o.inputs[0]); return m
def mat(kind, colour=None, **o):
    """Same as material() in bl_look.py, but reused and with haze. colour: a hex value or a palette name (brand, ground, body, deep, ink, metal)."""
    c = P.get(colour, colour) or "#ffffff"; k = (kind, c, str(sorted(o.items())))
    if k not in MATS: MATS[k] = haze(material(kind, c, **o))
    return MATS[k]
def sun(at=(-.45, 1, .55), soft=14, power=None, colour="#fff6ea"):
    d = bpy.data.lights.new("sun", "SUN"); d.energy = power or P["sun"]; d.angle = math.radians(soft); d.color = lin(colour)[:3]; o = bpy.data.objects.new("sun", d); bpy.context.collection.objects.link(o); o.rotation_euler = (-V3(at)).to_track_quat("-Z", "Y").to_euler(); return o
def follow_light(where, a, b, at=(-6, 9, 9), size=(12, 4), power=900, colour="#ffffff"):
    """A large soft light that travels with the flight: the same clean highlight in every place."""
    o = panel(at, (0, 0, 0), size, power, colour); bake(o, "location", lambda n: V3(where(n)) + V3(at), a, b, 4); return o
def blinds(at, look, n=7, power=2600, gap=.55, colour="#fff3e0"):
    """Light through a window: soft bars across a wall or floor (calm studio scenes)."""
    s = bpy.data.lights.new("window", "SPOT"); s.energy = power; s.spot_size = math.radians(38); s.shadow_soft_size = .12; s.color = lin(colour)[:3]; o = bpy.data.objects.new("window", s); bpy.context.collection.objects.link(o); o.location = at; o.rotation_euler = (V3(look) - V3(at)).to_track_quat("-Z", "Y").to_euler()
    f = (V3(look) - V3(at)).normalized(); x = f.cross(V3((0, 1, 0))).normalized(); y = x.cross(f); m = mat("satin", "deep")
    for i in range(n):
        b = soft_box((7, gap * .5, .05), .01, m, V3(at) + f * 3 + y * (i - n / 2) * gap, 1, "blind"); b.rotation_mode = "QUATERNION"; b.rotation_quaternion = Matrix((x, y, -f)).transposed().to_quaternion(); b.visible_camera = False
    return o

# ---------- parts ----------
def copy(o, at=(0, 0, 0), turn=(0, 0, 0), size=1):
    """Another one of the same object. Costs almost nothing, use hundreds."""
    c = o.copy(); bpy.context.collection.objects.link(c); c.location = at; c.rotation_euler = turn; c.scale = (size,) * 3 if isinstance(size, (int, float)) else size; return c
def master(o): o.hide_render = o.hide_viewport = True; o.location = (0, -500, 0); return o
def fresh(o): o.hide_render = o.hide_viewport = False; return o
def solid(o):
    """Turns text, curves and round edges into one plain mesh, so copies stay cheap."""
    if o.type == "MESH" and not o.modifiers: return o
    bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); q = bpy.data.objects.new(o.name, me); bpy.context.collection.objects.link(q); q.matrix_basis = o.matrix_basis.copy(); bpy.data.objects.remove(o); return q
def join(L, name="part"):
    L = [solid(o) for o in L]; b = bmesh.new(); M = []
    for o in L:
        me = o.data.copy(); me.transform(o.matrix_basis); ids = []
        for m in me.materials:
            if m not in M: M.append(m)
            ids.append(M.index(m))
        idx = [ids[p.material_index] if ids else 0 for p in me.polygons]; me.materials.clear(); me.polygons.foreach_set("material_index", idx); b.from_mesh(me); bpy.data.objects.remove(o)
    me = bpy.data.meshes.new(name); b.to_mesh(me); b.free(); [me.materials.append(m) for m in M]; q = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(q); return q
def box(size, m, at=(0, 0, 0), r=.05, seg=3, name="box"): return soft_box(size, min(r, min(size) * .49), m, at, seg, name)
def rod(a, b, r, m, name="rod"):
    a, b = V3(a), V3(b); bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=(b - a).length, vertices=16, location=(a + b) / 2); o = bpy.context.object; o.name = name; o.rotation_euler = (b - a).to_track_quat("Z", "Y").to_euler(); o.data.materials.append(m); o.data.polygons.foreach_set("use_smooth", [True] * len(o.data.polygons)); return o
def sweep(P_, prof, m, closed=False, name="sweep", smooth_=True):
    """A shape pulled along a list of (place, side, up, size). prof: [(across, up)] going round."""
    b = bmesh.new(); L = [[b.verts.new(c + s * (u * z) + w * (v * z)) for u, v in prof] for c, s, w, z in P_]; k = len(prof)
    for i in range(len(L) - (0 if closed else 1)):
        A, B = L[i], L[(i + 1) % len(L)]
        for j in range(k): b.faces.new((A[j], A[(j + 1) % k], B[(j + 1) % k], B[j]))
    if not closed: b.faces.new(L[0][::-1]); b.faces.new(L[-1])
    bmesh.ops.recalc_face_normals(b, faces=b.faces); me = bpy.data.meshes.new(name); b.to_mesh(me); b.free(); me.materials.append(m); me.polygons.foreach_set("use_smooth", [smooth_] * len(me.polygons)); me.set_sharp_from_angle(angle=math.radians(35)); o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o); return o
def plate(w, t, r=.05, n=3):
    """Outline of a flat bar with round corners, for sweep()."""
    r = min(r, w / 2 - .001, t / 2 - .001); return [(sx * (w / 2 - r) + r * math.cos(a), sy * (t / 2 - r) + r * math.sin(a)) for sx, sy, a0 in ((1, 1, 0), (-1, 1, 90), (-1, -1, 180), (1, -1, 270)) for a in [math.radians(a0 + 90 * i / n) for i in range(n + 1)]]
def ring(r, w, d, m, at=(0, 0, 0), axis="x", a0=0, a1=360, n=128, name="ring"):
    """Flat ring: radius, width of the band, depth. axis: the way you look or fly through it."""
    full = a1 - a0 >= 360; q = []; n = max(8, int(n * (a1 - a0) / 360))
    for i in range(n if full else n + 1):
        a = math.radians(a0 + (a1 - a0) * i / n); e = V3((0, math.cos(a), math.sin(a))) if axis == "x" else V3((math.sin(a), math.cos(a), 0)) if axis == "z" else V3((math.cos(a), 0, math.sin(a))); ax = V3({"x": (1, 0, 0), "y": (0, 1, 0), "z": (0, 0, 1)}[axis]); q.append((V3(at) + e * r, ax, e, 1))
    return sweep(q, plate(d, w, min(w, d) * .18, 3), m, full, name)
def text3(s, size, m, depth=.18, font="fonts/DMSans24pt-Bold.ttf", bevel=.018):
    """Solid letters, one object each, standing on y = 0, reading along +x. Returns [(object, x)] and the whole width."""
    f = bpy.data.fonts.load(os.path.abspath(font) if os.path.exists(font) else os.path.join(H, "..", font)); L = []; x = 0
    def width(q):
        c = bpy.data.curves.new("w", "FONT"); c.body = q; c.font = f; c.size = size; o = bpy.data.objects.new("w", c); bpy.context.collection.objects.link(o); bpy.context.view_layer.update(); w = o.dimensions.x; bpy.data.objects.remove(o); return w
    bar = width("||")
    for i, ch in enumerate(s):
        adv = width("|" + s[:i] + "|") - bar if i else 0
        if ch == " ": continue
        c = bpy.data.curves.new(ch, "FONT"); c.body = ch; c.font = f; c.size = size; c.extrude = depth; c.bevel_depth = bevel; c.bevel_resolution = 3; c.materials.append(m); o = bpy.data.objects.new("letter " + ch, c); bpy.context.collection.objects.link(o); L.append((solid(o), adv))
    return L, width(s)

# ---------- things that build themselves ----------
def rise(o, f, deep=2.5, dur=16, ease="QUART"):
    """Comes up through the floor and lands where it stands now."""
    p = V3(o.location); move(o, "location", [(f, p - V3((0, deep, 0))), (f + dur, p)], ease); seen(o, f)
def assemble(L, f, middle, spread=5, dur=20, gap=.6, turn=1.6, order=None):
    """Parts fly in from around and lock together. The last ones land with a rhythm: gap = frames between two parts."""
    for i, o in enumerate(sorted(L, key=order) if order else L):
        p, r = V3(o.location), V3(o.rotation_euler); d = p - V3(middle); d = (d.normalized() if d.length > .01 else V3((0, 1, 0))) + V3([R.uniform(-.5, .5) for _ in range(3)]); a = f + i * gap
        move(o, "location", [(a, p + d * spread * R.uniform(.7, 1.3)), (a + dur, p)]); move(o, "rotation_euler", [(a, r + V3([R.uniform(-turn, turn) for _ in range(3)])), (a + dur, r)]); move(o, "scale", [(a, V3(o.scale) * .001), (a + dur * .5, V3(o.scale))]); seen(o, a)
def tiles(x0, x1, z0, z1, when, colours=(("ground", 1),), keep=lambda x, z: True, step=.09, low=-.5, still=False):
    """The floor: stone plates in three sizes and small steps of height, coming up in a wave. when(x, z) = frame. colours: ((palette name or material, share), ...)."""
    size = {}; got = set(); L = []; ms = [(mat("satin", c) if isinstance(c, str) else c, s) for c, s in colours]
    for i, (m, _) in enumerate(ms):
        for a, b in ((1, 1), (2, 1), (2, 2)): size[i, a, b] = master(solid(box((a - .035, .5, b - .035), m, r=.03, seg=2, name="tile")))
    for x in range(x0, x1):
        for z in range(z0, z1):
            if (x, z) in got or not keep(x + .5, z + .5): continue
            a, b = R.choice(((1, 1), (2, 1), (2, 2), (2, 2))); cells = [(x + i, z + j) for i in range(a) for j in range(b)]
            if any(c in got or c[0] >= x1 or c[1] >= z1 or not keep(c[0] + .5, c[1] + .5) for c in cells): a = b = 1; cells = [(x, z)]
            got.update(cells); i = R.choices(range(len(ms)), [s for _, s in ms])[0]; p = V3((x + a / 2, -.25 + R.choice((0, 0, 0, 1, 1, 2)) * step, z + b / 2)); o = fresh(copy(size[i, a, b], p)); L.append(o); f = when(p.x, p.z)
            if f is not None: q = f + R.uniform(-3, 3); move(o, "location", [(q, p + V3((0, low - R.random(), 0))), (q + 15, p)], "BACK")
    return L
def floor(y=-.55, size=900):
    bpy.ops.mesh.primitive_plane_add(size=size, location=(0, y, 0), rotation=(-math.pi / 2, 0, 0)); o = bpy.context.object; o.name = "floor"; o.data.materials.append(mat("lacquer", "ground", rough=P["floor"], **({"spec": .06} if P["look"] == "toy" else {}))); return o
def towers(n=7, seed=3):
    """A set of quiet buildings with real edges: ribs, floors, roofs, one coloured one. Use copy(fresh(...)) to place them."""
    q = random.Random(seed); T = []; body, deep, br, me = mat("satin", "body"), mat("satin", "deep"), mat("satin", "brand", spec=.2), mat("aluminium", "metal")
    for i in range(n):
        w, d, h = q.uniform(1.5, 2.6), q.uniform(1.5, 2.6), q.uniform(3.5, 9.5); k = i % 4; L = [box((w, h, d), body if i != n - 1 else br, (0, h / 2, 0), .05)]
        if k == 0: L += [box((.07, h * .94, d + .16), me, (x * w / 7, h / 2, 0), .02, 1) for x in (-3, -2, -1, 0, 1, 2, 3)]
        if k == 1: L += [box((w + .16, .1, d + .16), body if i == n - 1 else deep, (0, y * .55 + .5, 0), .02, 1) for y in range(int((h - .6) / .55))]
        if k == 2: L += [box((w * .72, h * .28, d * .72), body, (0, h * 1.14, 0), .05), box((w * .4, h * .18, d * .4), br, (0, h * 1.36, 0), .04)]
        if k == 3: L += [box((w * .46, h * .8, .12), deep, (0, h * .5, d / 2 + .02), .02, 1), box((.12, h * .8, d * .46), deep, (w / 2 + .02, h * .5, 0), .02, 1)]
        T.append(master(join(L, f"tower {i + 1}")))
    return T
def bits(where, n=70, a=0, b=250, spread=(16, 7, 12), size=.09):
    """Small things in the air along the flight: cubes, plus signs, frames. They give speed and depth. where(n) = middle at a frame."""
    br, dp, wh = mat("satin", "brand", spec=.2), mat("satin", "deep"), mat("satin", "body"); s = size
    K = [solid(box((s, s, s), wh, r=.01)), join([box((s * 2, s * .3, s * .3), br, r=.005), box((s * .3, s * 2, s * .3), br, r=.005)], "plus"), join([box((s * 3, s * .16, s * .16), dp, (0, y * s * 1.5, 0), .002, 1) for y in (-1, 1)] + [box((s * .16, s * 3, s * .16), dp, (x * s * 1.5, 0, 0), .002, 1) for x in (-1, 1)], "frame")]
    [master(k) for k in K]; L = []
    for i in range(n):
        f = a + (b - a) * (i + R.random()) / n; c = V3(where(f)); u = V3([R.uniform(-1, 1) * q for q in spread]); u.y = abs(u.y) + .5
        if abs(u.z) < 1.6: u.z = 1.6 * (1 if u.z >= 0 else -1)
        o = fresh(copy(R.choice(K), c + u, [R.uniform(0, 3) for _ in range(3)], R.uniform(.6, 1.6))); r = V3(o.rotation_euler); move(o, "rotation_euler", [(f - 40, r), (f + 40, r + V3([R.uniform(-2, 2) for _ in range(3)]))], "LINEAR"); move(o, "location", [(f - 40, c + u), (f + 40, c + u + V3((0, R.uniform(.2, .9), 0)))], "LINEAR"); L.append(o)
    return L

# ---------- the line that leads the film ----------
class Line:
    """A smooth way through the world. pts: (x, y, z) or (x, y, z, size). axis: keep this direction level (0,0,1 for flights to +x that may loop); None = roll free."""
    def __init__(s, pts, axis=(0, 0, 1), step=.1):
        q = [V3(p[:3]) for p in pts]; z = [p[3] if len(p) > 3 else 1 for p in pts]; c = [q[0] * 2 - q[1]] + q + [q[-1] * 2 - q[-2]]; zz = [z[0]] + z + [z[-1]]; raw = []; rz = []
        for i in range(1, len(c) - 2):
            a, b, d, e = c[i - 1:i + 3]; t0 = 0; t1 = t0 + max(1e-4, (b - a).length) ** .5; t2 = t1 + max(1e-4, (d - b).length) ** .5; t3 = t2 + max(1e-4, (e - d).length) ** .5; m = max(12, int((d - b).length / step * 1.5))
            for k in range(m):
                t = t1 + (t2 - t1) * k / m; l = lambda p, r, u, v: p * ((v - t) / (v - u)) + r * ((t - u) / (v - u)); A1, A2, A3 = l(a, b, t0, t1), l(b, d, t1, t2), l(d, e, t2, t3); raw.append(l(l(A1, A2, t0, t2), l(A2, A3, t1, t3), t1, t2)); rz.append(zz[i] + (zz[i + 1] - zz[i]) * smooth(k / m))
        raw.append(q[-1]); rz.append(z[-1]); D = [0]
        for u, v in zip(raw, raw[1:]): D.append(D[-1] + (v - u).length)
        s.len = D[-1]; n = int(s.len / step); s.p = []; s.z = []; j = 0
        for i in range(n + 1):
            g = s.len * i / n
            while j < len(D) - 2 and D[j + 1] < g: j += 1
            t = (g - D[j]) / max(1e-6, D[j + 1] - D[j]); s.p.append(raw[j].lerp(raw[j + 1], t)); s.z.append(rz[j] + (rz[j + 1] - rz[j]) * t)
        s.n = n; s.t = [(s.p[min(n, i + 1)] - s.p[max(0, i - 1)]).normalized() for i in range(n + 1)]; s.s = []; prev = V3((0, 0, 1))
        for t in s.t: k = V3(axis) if axis else prev; k = (k - t * k.dot(t)).normalized(); s.s.append(k); prev = k
        s.u = [a.cross(t) for a, t in zip(s.s, s.t)]
    def at(s, d):
        """Place, direction, side, up at distance d."""
        f = cl(d / s.len) * s.n; i = min(s.n - 1, int(f)); t = f - i; m = lambda L: L[i].lerp(L[i + 1], t); return m(s.p), m(s.t).normalized(), m(s.s).normalized(), m(s.u).normalized()
    def near(s, x):
        """Distance along the line where it first reaches this x."""
        return next(i for i, p in enumerate(s.p) if p.x >= x) / s.n * s.len
    def turn(s, d): p, t, a, u = s.at(d); return Matrix((t, u, a)).transposed().to_quaternion()
def road(line, layers, when, d0=0, d1=None, piece=.8, drop=1.4, dur=11):
    """The line builds itself out of plates that snap in just before the leader comes. layers: [(outline, material)]. when(distance) = frame the leader is there."""
    d1 = d1 or line.len; a = int(d0 / line.len * line.n); b = int(d1 / line.len * line.n); k = max(2, int(piece / line.len * line.n)); L = []
    for i in range(a, b, k):
        j = min(b, i + k); mid = line.p[(i + j) // 2]; up = line.u[(i + j) // 2]; side = line.s[(i + j) // 2]; q = [(line.p[m] - mid, line.s[m], line.u[m], line.z[m]) for m in range(i, j + 1)]
        o = join([sweep(q, pr, m, name="plate") for pr, m in layers], "plate"); o.location = mid; f = when((i + j) / 2 / line.n * line.len) - dur - R.uniform(2, 7); w = R.choice((-1, 1))
        move(o, "location", [(f, mid - up * drop * R.uniform(.6, 1.3) + side * w * R.uniform(.2, 1.4)), (f + dur, mid)]); o.rotation_mode = "XYZ"; move(o, "rotation_euler", [(f, (R.uniform(-.5, .5), R.uniform(-.4, .4), R.uniform(-.7, .7))), (f + dur, (0, 0, 0))]); move(o, "scale", [(f, (.01,) * 3), (f + dur * .6, (1,) * 3)]); seen(o, max(-50, int(f))); L.append(o)
    return L

# ---------- the camera: one flight ----------
SOFT = .035
def flight(keys, a, b, sway=.05, soft=SOFT, focus=None):
    """keys [(frame, place, look at, lens)] one unbroken flight through all keys. sway = a little life, 0 for none. soft = focus blur (see focus_on in bl_look.py), a number or [(frame, value)]. focus = the sharp thing: f(n) or [(frame, place)], usually the leader; without it the place you look at."""
    fo = focus if callable(focus) or not focus else glide(focus); so = glide(soft) if isinstance(soft, (list, tuple)) else soft if callable(soft) else lambda n: soft
    o = camera(keys[0][1], keys[0][2], keys[0][3]); d = o.data; d.clip_end = 2000; q0 = None
    for n in range(a, b + 1):
        w = lambda k: sway * (math.sin(n * .037 * k + k) + .5 * math.sin(n * .083 * k + 2 * k)); hold = smooth((keys[-1][0] - n) / 50); p = track([(k[0], tuple(k[1])) for k in keys], n) + V3((w(1), w(1.3), w(.8))) * hold; l = track([(k[0], tuple(k[2])) for k in keys], n)
        f = (l - p).normalized(); r = f.cross(V3((0, 1, 0))).normalized(); q = Matrix((r, r.cross(f), -f)).transposed().to_quaternion()
        if q0 and q.dot(q0) < 0: q.negate()
        q0 = q; o.location = p; o.rotation_quaternion = q; d.lens = track([(k[0], k[3]) for k in keys], n); focus_on(o, fo(n) if fo else l, so(n), n)
        o.keyframe_insert("location", frame=n); o.keyframe_insert("rotation_quaternion", frame=n); d.keyframe_insert("lens", frame=n)
    for c in curves(o) + curves(d):
        for k in c.keyframe_points: k.interpolation = "LINEAR"
    return o

# ---------- drawing ----------
def args(default="0"):
    A = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else [default]; return A[0], float(A[1]) if len(A) > 1 else 1, int(A[2]) if len(A) > 2 else 48, A[3] if len(A) > 3 else "render3d/pass/shot"
def draw(s, frames, where, quick=False):
    """frames '8,60' or '0-399'. quick: grey movement preview, a few pictures a second."""
    F = list(range(int(frames.split("-")[0]), int(frames.split("-")[1]) + 1)) if "-" in frames else [int(x) for x in frames.split(",")]; os.makedirs(where, exist_ok=True); t = time.time()
    if quick:
        s.render.engine = "BLENDER_WORKBENCH"; g = s.display.shading; g.light = "STUDIO"; g.color_type = "MATERIAL"; g.show_shadows = False; g.show_cavity = True; s.display.render_aa = "FXAA"; s.view_settings.view_transform = "Standard"
        for m in bpy.data.materials:
            b = next((n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED"), None) if m.node_tree else None
            if b: m.diffuse_color = b.inputs["Base Color"].default_value
        g.background_type = "VIEWPORT"; g.background_color = lin(P["haze"])[:3]
    for n in F:
        f = os.path.abspath(f"{where}/{n:04d}.png")
        if "-" in frames and not quick and os.path.exists(f) and os.path.getsize(f): continue   # go on where it stopped
        s.frame_set(n); s.render.filepath = f; bpy.ops.render.render(write_still=True)
    print(f"DONE {len(F)} pictures {time.time() - t:.1f} s")
