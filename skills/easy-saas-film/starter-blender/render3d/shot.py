# Run by render3d.mjs --shot: shot.py -- <frame,frame | from-to> [scale] [samples]. A whole scene made in Blender (dark cyber look). Blocks land in a chain, light runs through them, the last one locks.
import sys, os, time, random; H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H); from bl_look import *
A = sys.argv[sys.argv.index("--") + 1:]; K = float(A[1]) if len(A) > 1 else 1; clean(); s = setup(int(1920 * K), int(1080 * K), int(A[2]) if len(A) > 2 else 96, False, "AgX"); s.view_settings.look = "AgX - Medium High Contrast"; s.render.use_motion_blur = True; s.cycles.max_bounces = 16
TEAL, BLUE, GOLD = "#25c4ff", "#3a5bff", "#ffb84a"; R = random.Random(4)
def ease(t, a=3): t = min(1, max(0, t)); return 1 - (1 - t) ** a
def smooth(t): t = min(1, max(0, t)); return t * t * t * (t * (6 * t - 15) + 10)
def bake(o, path, f, a, b):
    for n in range(a, b + 1):
        setattr(o, path, f(n)); o.keyframe_insert(path, frame=n)
bpy.context.preferences.edit.keyframe_new_interpolation_type = "LINEAR"; END = 135
glass, frost = material("glass", "#e6f8ff", rough=.015), material("frosted", "#0d6fa8", rough=.25, solid=.2); steel, gold, black = material("brushed", "#8f989e"), material("gold", rough=.16), material("satin", "#0b0f12"); gold2 = material("gold", rough=.22)
floor = material("black marble", vein="#c98d34", scale=.16)
bpy.ops.mesh.primitive_plane_add(size=160, location=(0, -1.02, 0), rotation=(-math.pi / 2, 0, 0)); bpy.context.object.data.materials.append(floor)
def join(objs, name):
    with bpy.context.temp_override(active_object=objs[0], selected_editable_objects=objs, object=objs[0], selected_objects=objs): bpy.ops.object.convert(target="MESH"); bpy.ops.object.join()
    objs[0].name = name; return objs[0]
def keyhole(d, m):
    c = bpy.data.curves.new("keyhole", "CURVE"); c.dimensions = "2D"; c.fill_mode = "BOTH"; c.extrude = d; c.bevel_depth = .025; c.bevel_resolution = 4; r = .24; a0 = math.radians(-62); P = [(r * math.cos(a0 + (math.pi * 2 - math.radians(56)) * i / 40), .14 + r * math.sin(a0 + (math.pi * 2 - math.radians(56)) * i / 40)) for i in range(41)] + [(-.21, -.44), (.21, -.44)]
    q = c.splines.new("POLY"); q.points.add(len(P) - 1); q.use_cyclic_u = True
    for x, (u, v) in zip(q.points, P): x.co = (u, v, 0, 1)
    o = bpy.data.objects.new("keyhole", c); bpy.context.collection.objects.link(o); c.materials.append(m); return o
def link(at, turn):
    c = bpy.data.curves.new("link", "CURVE"); c.dimensions = "3D"; c.bevel_depth = .085; c.bevel_resolution = 8; P = [(.2 * (1 if math.cos(t) >= 0 else -1) + .25 * math.cos(t), .25 * math.sin(t), 0) for t in [i / 48 * 2 * math.pi for i in range(48)]]; q = c.splines.new("POLY"); q.points.add(47); q.use_cyclic_u = True; q.use_smooth = True
    for x, p in zip(q.points, P): x.co = (*p, 1)
    o = bpy.data.objects.new("link", c); bpy.context.collection.objects.link(o); c.materials.append(gold); o.location = at; o.rotation_euler = (turn, 0, 0); return o
N = 5; GAP = 3.1; LAND = [-20, 4, 20, 36, 56]; LIT = [6, 22, 38, 54, 78]
for i in range(N):
    e = bpy.data.objects.new(f"block {i + 1}", None); bpy.context.collection.objects.link(e); x = i * GAP; hero = i == N - 1; g = 1 if not hero else 1.28; parts = []
    shell = soft_box((1.9, 1.9, 1.9), .16, glass, name="shell"); parts.append(shell)
    rods = []
    for u in (-1, 1):
        for v in (-1, 1):
            for ax in range(3):
                z = [.09] * 3; z[ax] = 2.04; p = [0, 0, 0]; p[(ax + 1) % 3], p[(ax + 2) % 3] = u * .97, v * .97; rods.append(soft_box(z, .03, steel, p, 4, "rod"))
    caps = [soft_box((.26, .26, .26), .05, gold2, (a * .97, b * .97, c * .97), 5, "corner") for a in (-1, 1) for b in (-1, 1) for c in (-1, 1)]
    parts += [join(rods, "steel frame"), join(caps, "gold corners")]
    lamp = N_ = None; m = material("neon", TEAL if not hero else GOLD, power=0); m = m if i in (0, 4) else m.copy() ; m.name = f"core light {i + 1}"; b = next(n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED"); top = 3.6 if not hero else 7
    for n in range(0, END + 1):
        t = n - LIT[i]; b.inputs["Emission Strength"].default_value = .12 + top * ease(t / 9) * (1 + 1.1 * math.exp(-max(0, t) / 5) * (t >= 0)); b.inputs["Emission Strength"].keyframe_insert("default_value", frame=n)
    if hero:
        core = [soft_box((1.24, 1.24, .5), .14, black, name="plate")]; k = keyhole(.06, m); k.location = (0, .04, .3); core.append(k); ring = [soft_box((1.1, .035, .04), .012, m, (0, y * .55, .27), 3, "line") for y in (-1, 1)] + [soft_box((.035, 1.1, .04), .012, m, (y * .55, 0, .27), 3, "line") for y in (-1, 1)]; core += ring
    else:
        core = [soft_box((1.05, 1.05, 1.05), .13, frost, name="core glass")] + [soft_box((1.11, .028, 1.11), .012, m, (0, y, 0), 3, "light ring") for y in (-.3, 0, .3)]
    for o in core: parts.append(o)
    for o in parts: o.parent = e
    e.scale = (g,) * 3; y1 = g - 1 + .02; a = LAND[i]
    bake(e, "location", lambda n: (x + (.35 if hero else 0), y1 + 6.5 * (1 - ease((n - a + 14) / 14, 4)) if n < a + 1 else y1, 0), 0, END)
    bake(e, "rotation_euler", lambda n: (0, (1 - ease((n - a + 14) / 20, 4)) * 1.2 + (.32 * smooth((n - 70) / 60) - .32 if hero else 0), 0), 0, END)
    if i:
        for q, dx in enumerate((-.44, 0, .44)):
            l = link((x - GAP / 2 + dx * .98 + (.02 if not hero else .06), 0, 0), math.pi / 2 * (q % 2) + .3); bake(l, "scale", lambda n: (max(.001, ease((n - a - 1 - q * 1.5) / 7, 3)),) * 3, 0, END)
# a quiet city of data blocks around the chain
low, lit = material("satin", "#10161a"), [material("neon", TEAL, power=5), material("neon", BLUE, power=6)]; boxes, lamps = [], [[], []]
for gx in range(-9, 26):
    for gz in range(-22, 5):
        if abs(gz) < 3 or gz > 2 or R.random() < .3: continue
        h = R.choice([.12, .2, .35, .6, 1.1, 2]) * (1 + max(0, -gz - 6) * .13); boxes.append(soft_box((.86, h, .86), .035, low, (gx, -1.02 + h / 2, gz), 2, "city"))
        if R.random() < .13: k = R.random() < .5; lamps[k].append(soft_box((.5, .02, .05), .008, lit[k], (gx, -1.02 + h + .01, gz + .28), 2, "lamp"))
join(boxes, "city"); [join(l, "city lamps") for l in lamps if l]
fog = bpy.data.materials.new("air"); fog.use_nodes = True
world([(0, "#010304"), (.5, "#050f1c"), (.56, "#0c2a4a"), (.7, "#02060e"), (1, "#02060a")], .7)
panel((-6, 8, -9), (4, 0, 0), (12, 2), 1300, TEAL); panel((22, 6, -8), (12, 0, 0), (2.5, 9), 2300, BLUE); panel((5, 9, 9), (7, 0, 0), (9, 3), 700, "#eef8ff"); panel((21, 6.5, 6), (13, 0, 0), (1.6, 6), 1300, "#ffe6c0"); panel((6, 1.6, -7), (6, 0, 0), (22, 1.3), 170, "#1b8fd0")
cam = camera((0, 1, 8), (0, 0, 0), 42); cam.data.dof.use_dof = True; cam.data.dof.aperture_fstop = 1.1
C = [(0, (-2.6, .75, 5.2), (.4, .1, 0)), (62, (7.2, 2.1, 9.6), (7.4, .1, 0)), (134, (9.6, 1.5, 11.2), (10.3, 1.0, 0))]
for n in range(0, END + 1):
    u = smooth(n / 74) if n < 74 else 1; w = smooth((n - 40) / 94); lerp = lambda a, b, t: Vector(a).lerp(Vector(b), t); p = lerp(lerp(C[0][1], C[1][1], u), C[2][1], w); q = lerp(lerp(C[0][2], C[1][2], u), C[2][2], w)
    f = (q - p).normalized(); r = f.cross(Vector((0, 1, 0))).normalized(); cam.location = p; cam.rotation_quaternion = Matrix((r, r.cross(f), -f)).transposed().to_quaternion(); focus = lerp((0, 0, 1), (N * GAP - GAP, 0, 1.2), smooth(n / 70)); cam.data.dof.focus_distance = max(1, (focus - p).dot(f))
    cam.keyframe_insert("location", frame=n); cam.keyframe_insert("rotation_quaternion", frame=n); cam.data.dof.keyframe_insert("focus_distance", frame=n)
one = "-" not in A[0]; F = [int(x) for x in A[0].split(",")] if one else range(int(A[0].split("-")[0]), int(A[0].split("-")[1]) + 1); out = H + ("/try" if one else "/pass/shot"); os.makedirs(out, exist_ok=True); t = time.time()
for n in F: s.frame_set(n); s.render.filepath = f"{out}/{'shot_' if one else ''}{n:04d}.png"; bpy.ops.render.render(write_still=True)
print(f"DONE shot {len(F)} frames {time.time() - t:.1f} s")
