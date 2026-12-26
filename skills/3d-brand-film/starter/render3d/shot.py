# Sample film, invented brand "Lanea": one parcel rides one line through a city, over a bridge and through a clock, and the line becomes the logo. Replace everything below "the way" with your own story.
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from world import *
frames, K, samples, where = args(); LOOK = os.environ.get("LOOK", "white"); END = 399
s = start(LOOK, brand=os.environ.get("BRAND", "#ff5a1f"), w=int(1920 * K), h=int(1080 * K), samples=samples); sun()

# ---------- the way: where the leader is on every frame ----------
C, RR = (120.5, 6.2, 0), 3                                                                 # middle and size of the ring in the logo
loop = [(C[0] + RR * math.cos(math.radians(a)), C[1] + RR * math.sin(math.radians(a)), 0, 1.9) for a in range(-90, 206, 20)]
way = Line([(-1.2, .16, 0), (3, .16, 0), (8, .2, 0), (15, .9, -1.2), (23, 1.9, -.8), (31, 2.7, 1.3), (39, 3.0, .3), (48, 3.4, -.8), (58, 4.6, 0), (68, 5.3, 0), (78, 5.0, 0), (87, 4.6, 0), (96, 4.1, 0), (106, 3.3, 0), (114, 3.2, 0, 1.5)] + loop)
L0, L_city, L_gap, L_clock, L_loop = way.near(0), way.near(13), way.near(50), way.near(87), way.near(C[0])
T = [(30, L0), (44, L0 + 2.2), (78, L_city), (165, L_gap), (232, L_clock), (290, L_loop), (326, way.len)]
def ride(n): return track(T, n)
def when(d): return next((n for n in range(0, END) if ride(n) >= d), END)
WH = [when(way.len * i / 400) for i in range(401)]
def t_at(d): return WH[max(0, min(400, int(d / way.len * 400)))]
def x_at(x): return t_at(way.near(min(x, 116))) if x > -1 else 30

# ---------- the leader: an orange parcel, one of many white ones ----------
S = .92; START = V3((0, 1.36 + S * .5, -2.6)); tape = mat("satin", "body")
def parcel(m, stripe, name="parcel", label=None):
    label = label or mat("satin", "body"); return join([box((S, S, S), m, r=.06, seg=4), box((S + .012, S + .012, .2), stripe, r=.02, seg=2), box((.3, .22, .012), label, (.2, .16, S / 2 + .004), r=.004, seg=1)], name)
hero = parcel(mat("satin", "brand", spec=.25), mat("satin", "deep"), "leader"); quiet = master(parcel(mat("satin", "body"), mat("satin", "metal"), label=mat("satin", "metal")))
gap = 1.02
for ix in range(-7, 8):
    for iy in range(6):
        for iz in range(3):
            if ix == 0 and iy == 1 and iz == 0: continue
            o = fresh(copy(quiet, (ix * gap, .34 + S / 2 + iy * gap, -2.6 - iz * gap)))
            if iz == 0 and R.random() < .3: p = V3(o.location); f = R.uniform(0, 40); move(o, "location", [(f, p), (f + 12, p + V3((0, 0, R.uniform(.06, .22))))], "SINE")
shelf = [box((15.6, .1, 3.2), mat("aluminium", "metal"), (0, .24 + iy * gap, -3.6), .02, 1) for iy in range(7)]
def seat(d):
    p, t, a, u = way.at(d); z = way.z[int(cl(d / way.len) * way.n)]; return p + u * (.13 * z + S / 2)
CORE = V3(C) + V3((0, 0, .25)); e_land = 326
def place(n):
    if n < 8: return START
    if n < 20: return START.lerp(START + V3((0, 0, 1.5)), smooth((n - 8) / 12))
    if n < 32: a = START + V3((0, 0, 1.5)); b = seat(L0); t = (n - 20) / 12; return V3((a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t + 1.0 * 4 * t * (1 - t), a.z + (b.z - a.z) * t))
    if n < e_land: return seat(ride(n))
    return seat(way.len).lerp(CORE, back((n - e_land) / 22, 1.4))
def aim(n):
    if n < 20: return Quaternion()
    if n < 32: return Quaternion((1, 0, 0), smooth((n - 20) / 12) * math.pi * 2)
    q = way.turn(ride(n))
    return q if n < e_land else q.slerp(Quaternion((0, 1, 0), 0), smooth((n - e_land) / 20))
hero.rotation_mode = "QUATERNION"; prev = None
def aim2(n):
    global prev; q = aim(n)
    if prev and q.dot(prev) < 0: q.negate()
    prev = q; return q
bake(hero, "location", place, 0, END); bake(hero, "rotation_quaternion", aim2, 0, END); bake(hero, "scale", lambda n: (1 + .75 * smooth((n - e_land) / 20),) * 3, 0, END, 2)

# ---------- the line ----------
W = 1.5; bar = lambda x, w, y, t: [(x + a, y + b) for a, b in plate(w, t, .03, 2)]
def layers(edge): return [(plate(W, .16, .05), mat("satin", "brand", spec=.25)), (bar(-W / 2 - .09, .1, .03, .3), edge), (bar(W / 2 + .09, .1, .03, .3), edge), (bar(0, .07, .085, .02), mat("satin", "body"))]
road(way, layers(mat("satin", "deep")), t_at, 0, L_loop - 6); road(way, layers(mat("satin", "brand", spec=.25)), t_at, L_loop - 6)   # from the front the logo shows its edge, so the edge has the brand colour

# ---------- place 1 and 2: the floor and the city ----------
floor(-.6); base = lambda x, z: 26 + V3((x, 0, z)).length * 1.5 if x < 9 else x_at(x) - 20 + abs(z) * .5
def on_land(x, z): return x < 47 + 2.5 * math.sin(z * .9)
tiles(-12, 50, -15, 11, lambda x, z: None if x < 9 and abs(z) < 12 and V3((x, 0, z)).length < 3 else base(x, z), (("ground", .9), ("body", .05), ("brand", .02), ("deep", .03)), on_land)
kinds = towers(8); taken = []
for i in range(420):
    x, z = R.uniform(13, 45), R.uniform(-30, 10); lane = way.at(way.near(x))[0].z
    if abs(z - lane) < 3.1 or any((x - a) ** 2 + (z - b) ** 2 < 8.2 for a, b in taken) or (z > 0 and R.random() < .35): continue
    taken.append((x, z)); far = max(0, -z - 6) / 24; k = R.choice(kinds); o = fresh(copy(k, (x, 0, z), (0, R.choice((0, 1, 2, 3)) * math.pi / 2, 0), (1, R.uniform(.45, .85) + far * 1.0 if z < 0 else R.uniform(.25, .45), 1))); rise(o, x_at(x) - 46 + abs(z - lane) * 1.1 + R.uniform(-3, 3), 13, 24)

# ---------- place 3: the bridge ----------
white, steel, dark = mat("satin", "body"), mat("aluminium", "metal"), mat("satin", "deep")
for x in (54, 66, 78):
    p = way.at(way.near(x))[0]; f = x_at(x); top = p.y + 6.4
    for z in (-1.55, 1.55):
        o = join([box((.5, top + 1, .42), white, (0, (top - 1) / 2, 0), .06), box((.56, .22, .48), mat("satin", "brand", spec=.25), (0, top - .5, 0), .03)], "pylon"); o.location = (x, 0, z); rise(o, f - 44, 13, 26)
    cross = [box((.34, .3, 3.1), white, (x, p.y + y, 0), .05) for y in (-.75, 3.2, 5.6)]; assemble(cross, f - 24, (x, p.y + 3, 0), 3, 14, 3)
    n = 0
    for sd in (-1, 1):
        for i in range(1, 7):
            q = way.at(way.near(x + sd * i * .92))[0]
            for z in (-1.5, 1.5): a, b = V3((x, top - .6 - i * .42, z)), V3((q.x, q.y, .84 * (1 if z > 0 else -1))); o = rod(a, b, .022, dark, "cable"); g = f - 15 + i * 1.3; move(o, "scale", [(g, (1, 1, .001)), (g + 9, (1, 1, 1))]); seen(o, g)
for i in range(46):   # quiet blocks standing in the water
    x, z = R.uniform(50, 84), R.uniform(-34, -7); h = R.uniform(.3, 2.2); o = box((R.uniform(1, 3), h, R.uniform(1, 3)), white, (x, h / 2 - .6, z), .05); rise(o, x_at(x) - 34 + R.uniform(-5, 5), 3.2, 24)

# ---------- place 4: the clock, on time ----------
X = 87; M = way.at(L_clock)[0] + V3((0, .55, 0)); f = t_at(L_clock)
rings = [ring(3.3, .5, .7, white, M), ring(4.35, .26, .3, dark, M), ring(5.6, .9, .5, white, M), ring(6.5, .14, .9, mat("satin", "brand", spec=.25), M), ring(4.9, .5, .12, steel, M)]
for i, o in enumerate(rings):
    for v in (o,): p = V3(o.location); a = f - 62 + i * 5; move(o, "location", [(a, p + V3((9 + i * 3, 0, 0))), (a + 30, p)]); seen(o, a)
marks = []
for i in range(60):
    a = i * math.pi / 30; big = i % 5 == 0; o = box((.62, .62 if big else .3, .16 if big else .06), dark if big else steel, (M.x, M.y + math.cos(a) * 5.6, M.z + math.sin(a) * 5.6), .02, 2, "mark"); o.rotation_euler = (a, 0, 0); marks.append(o)
assemble(marks, f - 46, M, 2.2, 14, .45, .8)
for k, (r0, r1, w, turns) in enumerate(((1.75, 4.15, .3, 1.15), (1.75, 5.1, .16, 3.4))):   # two hands race round and meet at twelve when the parcel comes
    h = join([box((.2, r1 - r0, w), mat("satin", "brand", spec=.25) if k else dark, (0, (r0 + r1) / 2, 0), .05)], "hand"); h.location = M + V3((-.5 - k * .24, 0, 0)); bake(h, "rotation_euler", lambda n: (-turns * 2 * math.pi * (1 - out((n - f + 58) / 54, 2.6)), 0, 0), int(f - 60), END, 1); seen(h, int(f - 44))
gear = [ring(8.2, .5, .5, white, M)] + [box((.5, .7, .62), white, (M.x, M.y + math.cos(i * math.pi / 18) * 8.6, M.z + math.sin(i * math.pi / 18) * 8.6), .05) for i in range(36)]
for i, o in enumerate(gear[1:]): o.rotation_euler = (i * math.pi / 18, 0, 0)
g = join(gear, "gear"); g.data.transform(Matrix.Translation(-M)); bake(g, "location", lambda n: M + V3((.9 + 14 * (1 - out((n - f + 60) / 34)), 0, 0)), int(f - 62), END, 2); bake(g, "rotation_euler", lambda n: (n * .012, 0, 0), int(f - 62), END, 1); seen(g, int(f - 60))

# ---------- place 5: home. Small houses on both sides of the line ----------
def house(w, d, h, m):
    b = bmesh.new(); v = [b.verts.new((x, y, z)) for z in (-d / 2, d / 2) for x, y in ((-w / 2, 0), (w / 2, 0), (w / 2, h), (0, h + w * .42), (-w / 2, h))]
    for q in ((0, 1, 2, 3, 4), (9, 8, 7, 6, 5)) + tuple((i, (i + 1) % 5 + 0, (i + 1) % 5 + 5, i + 5) for i in range(5)): b.faces.new([v[i] for i in q])
    bmesh.ops.recalc_face_normals(b, faces=b.faces); me = bpy.data.meshes.new("house"); b.to_mesh(me); b.free(); me.materials.append(m); o = bpy.data.objects.new("house", me); bpy.context.collection.objects.link(o); e = o.modifiers.new("round", "BEVEL"); e.width = .04; e.segments = 2
    a = math.atan2(w * .42, w / 2); l = math.hypot(w * .42, w / 2) + .22; roof = [box((l, .12, d + .3), dark, (sx * (w / 4 + .05), h + w * .21 + .05, 0), .03, 2) for sx in (-1, 1)]
    for q, sx in zip(roof, (-1, 1)): q.rotation_euler = (0, 0, -sx * a)
    return join([o] + roof + [box((w * .26, h * .62, .1), mat("satin", "brand", spec=.25), (0, h * .31, d / 2 + .02), .02, 2)] + [box((w * .2, w * .2, .08), steel, (sx * w * .3, h * .62, d / 2 + .02), .02, 2) for sx in (-1, 1)] + [box((.3, 1, .3), m, (w * .28, h + w * .36, -d * .2), .03, 2)], "house")
homes = [master(house(2.6, 2.6, 1.9, white)), master(house(2.1, 3, 2.5, white)), master(house(3.1, 2.4, 1.7, mat("satin", "ground")))]
tiles(92, 115, -19, 9, lambda x, z: x_at(x) - 26 + abs(z) * .6, (("ground", .93), ("body", .05), ("brand", .02)), lambda x, z: x > 93 + 1.5 * math.sin(z * .8) and x < 113.5 + 1.2 * math.sin(z * 1.1 + 1))
for row, z in enumerate((-4.6, -9, -13.6, 5.2)):
    for i in range(5):
        x = 95.6 + i * 4.1 + row % 2 * 1.3
        if z > 0 and x > 108: continue
        o = fresh(copy(R.choice(homes), (x, 0, z + R.uniform(-.4, .4)), (0, R.uniform(-.1, .1) + (math.pi if z > 0 else 0), 0))); rise(o, x_at(x) - 24 + abs(z) * .8, 5.5, 20, "BACK")

# ---------- place 6: the logo ----------
name, wide = text3("lanea", 5.2, mat("satin", "ink"), .32); X0 = C[0] + RR + 1.9; base_y = C[1] - 1.72
for i, (o, x) in enumerate(name):
    p = V3((X0 + x, base_y, 0)); a = e_land - 10 + i * 3.5; o.location = p; o.rotation_mode = "XYZ"
    move(o, "location", [(a, p + V3((0, -.4, -9))), (a + 20, p)]); move(o, "rotation_euler", [(a, (0, -1.7, 0)), (a + 22, (0, 0, 0))]); seen(o, int(a))
air = bits(lambda n: place(n) + V3((3, 0, -1)), 110, 20, 300)

# ---------- one flight ----------
rel = lambda n, a, b: (tuple(place(n) + V3(a)), tuple(place(n) + V3(b))); mx = (C[0] - RR + X0 + wide) / 2
keys = [(0, (.9, 2.1, 1.7), (0, 1.9, -2.6), 38), (16, *rel(16, (-1.2, .5, 4.2), (.2, 0, -.6)), 36), (36, *rel(36, (-4.4, 2.6, 6.4), (1.2, .4, -.3)), 32), (70, *rel(70, (-6.6, 2.8, 4.3), (4, .7, -.8)), 27), (104, *rel(104, (-5.6, 1.5, 2.6), (6, 1.0, -.6)), 25), (138, *rel(138, (1.5, 5.4, 9.5), (.8, -.2, -1.2)), 30), (172, *rel(172, (3, 3.2, 15), (3, 1.4, 0)), 28), (204, *rel(204, (-7.5, 3.2, 6), (7, .9, 0)), 26), (228, *rel(228, (-5.6, 1.5, .5), (6, .5, 0)), 24), (248, *rel(248, (-5.2, 1.4, .9), (6, 0, 0)), 25), (266, *rel(266, (-5.4, 2.7, 5.4), (4.5, .3, -1)), 26), (288, *rel(288, (-4, 3.4, 13), (3.5, 2, 0)), 30), (328, (mx - 3.5, C[1] + 1.2, 17), (mx - .8, C[1], 0), 28), (END, (mx - .3, C[1] + .15, 18.6), (mx - .3, C[1] - .1, 0), 28.5)]
flight(keys, 0, END, soft=[(80, .035), (130, .02), (290, .02), (330, .035)], focus=place);   # the leader is sharp; less blur where the place itself is the picture (bridge, clock)
follow_light(place, 0, END, power=1100 if LOOK != "dark" else 2600)
if LOOK == "dark": follow_light(place, 0, END, (9, 5, -9), (3, 9), 2600, P["brand"])
for a, b, x in ((36, 80, .58), (88, 123, .58), (148, 198, .6), (231, 263, .04), (264, 296, .04)): behind_title(air, (x, x + .38, .7, .93), a, b)   # nothing floats behind the titles of scenes.js
print("KEY TIMES clock", f, "end", e_land, "way", round(way.len, 1), "objects", len(bpy.data.objects))
draw(s, frames, where, os.environ.get("QUICK") == "1")
