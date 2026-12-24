# Run by render3d.mjs: view.py -- <view> <frame,frame|all> [scale] [samples]. One 3D view of the film, with the film's own movement and lens.
import sys, os, json, time; H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H); from bl_look import *
A = sys.argv[sys.argv.index("--") + 1:]; V = next(v for v in json.load(open(H + "/poses.json")) if v["view"] == A[0]); M = json.load(open(H + "/models.json")); L = json.load(open(H + "/looks.json"))
K = float(A[2]) if len(A) > 2 else 1; clean(); bpy.context.preferences.edit.keyframe_new_interpolation_type = "LINEAR"; s = setup(round(V["w"] * K), round(V["h"] * K), int(A[3]) if len(A) > 3 else 64); s.render.use_motion_blur = True
mats, U = {}, .01
def mesh(m, c):
    d = M[m]; q = d["pos"]; me = bpy.data.meshes.new(m); key = {}; ids = []; co = []   # weld points that share a place, so glass is one closed body
    for i in range(0, len(q), 3):
        k = tuple(round(x, 2) for x in q[i:i + 3])
        if k not in key: key[k] = len(co); co.append([x * U for x in q[i:i + 3]])
        ids.append(key[k])
    ix = d["idx"]; F = [(a, b, e) for a, b, e in zip(ix[::3], ix[1::3], ix[2::3]) if len({ids[a], ids[b], ids[e]}) == 3]
    me.from_pydata(co, [], [[ids[x] for x in f] for f in F]); n = d["nor"]; me.polygons.foreach_set("use_smooth", [True] * len(me.polygons))
    if len(me.loops) == 3 * len(F): me.normals_split_custom_set([Vector(n[x * 3:x * 3 + 3]).normalized() for f in F for x in f])
    return me
for j, o in enumerate(V["objects"]):
    kind, col, opt = ((L.get(o["m"] + "/" + o["c"]) or L[o["m"]]) + [{}])[:3]; k = json.dumps([kind, col, opt])
    if k not in mats: mats[k] = material(kind, col, **opt)
    ob = bpy.data.objects.new(o["n"], mesh(o["m"], o["c"])); bpy.context.collection.objects.link(ob); ob.data.materials.append(mats[k]); ob.rotation_mode = "QUATERNION"; last = None
    for i, f in enumerate(V["frames"]):
        n = V["first"] + i; on, *e = f[j]; m = Matrix([e[0::4], e[1::4], e[2::4], e[3::4]]); p, r, z = m.decompose()
        if last and last.dot(r) < 0: r.negate()
        last = r.copy(); ob.location, ob.rotation_quaternion, ob.scale = p * U, r, z; ob.hide_render = not on
        for c in ("location", "rotation_quaternion", "scale", "hide_render"): ob.keyframe_insert(c, frame=n)
R = L["_rig"].get(A[0]) or L["_rig"]["*"]; rig(L["_rig"].get("light", "day"), max(V["w"], V["h"]) * U * R[0], *R[1:]); cam = camera((0, 0, V["lens"] * U), (0, 0, 0)); cam.data.sensor_fit = "VERTICAL"; cam.data.angle_y = 2 * math.atan(V["h"] / 2 / V["lens"]); cam.data.clip_end = 500
all_ = A[1] == "all"; out = f"{H}/pass/{A[0]}" if all_ else f"{H}/try"; os.makedirs(out, exist_ok=True); t = time.time(); F = range(V["from"], V["to"]) if all_ else [int(x) for x in A[1].split(",")]
for n in F: s.frame_set(n); s.render.filepath = f"{out}/{n:04d}.png" if all_ else f"{out}/{A[0]}_{n:04d}.png"; bpy.ops.render.render(write_still=True)
print(f"DONE {A[0]} {len(F)} frames {time.time() - t:.1f} s")
