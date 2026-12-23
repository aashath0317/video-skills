# Runs inside Blender (started by blender.mjs). A model script is P/blender/<name>.py and starts with: from bl_kit import *
# Work at 1 Blender unit = 100 design pixels, z up, the front faces -y (Blender's front view).
# export() writes one mesh with its colours and soft contact shadows baked into one picture. HTML film and GLB both use exactly that.
import bpy, json, math, os, sys
import numpy as np
from mathutils import Matrix, Vector

PX = 100.0
_a = sys.argv[sys.argv.index("--") + 1:]
PROJECT, NAME = _a[0], _a[1]
OUT = os.path.join(PROJECT, "blender", "out")
_done = []


def _lin(h):
    v = [int(h.lstrip("#")[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return [x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in v] + [1]


def material(colour, name=None):
    """Plain paint, '#rrggbb'. The same colour gives the same material."""
    name = name or "paint " + colour
    m = bpy.data.materials.get(name)
    if not m:
        m = bpy.data.materials.new(name)
        m.use_nodes = True
        next(n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED").inputs["Base Color"].default_value = _lin(colour)
    return m


def paint(o, colour):
    o.data.materials.clear()
    o.data.materials.append(material(colour))
    return o


def smooth(o, angle=40):
    """Round shading, but edges sharper than the angle stay crisp."""
    with bpy.context.temp_override(object=o, active_object=o, selected_objects=[o], selected_editable_objects=[o]):
        bpy.ops.object.shade_smooth_by_angle(angle=math.radians(angle))
    return o


def rounded(size, r, at=(0, 0, 0), colour="#ffffff", seg=8, name="box"):
    """Box with round edges. size (x, y, z), radius and place in Blender units."""
    bpy.ops.mesh.primitive_cube_add(size=1, location=at)
    o = bpy.context.object
    o.name = name
    o.data.transform(Matrix.Diagonal((*size, 1)))
    b = o.modifiers.new("round", "BEVEL")
    b.width, b.segments, b.limit_method = min(r, min(size) / 2 - 1e-4), seg, "NONE"
    return smooth(paint(o, colour))


def cut(o, tool, edge=0.0, seg=4):
    """Takes the shape of tool out of o; edge > 0 rounds the new edge."""
    m = o.modifiers.new("cut", "BOOLEAN")
    m.object, m.operation, m.solver = tool, "DIFFERENCE", "EXACT"
    if edge:
        b = o.modifiers.new("cut edge", "BEVEL")
        b.width, b.segments, b.limit_method, b.angle_limit = edge, seg, "ANGLE", math.radians(50)
    tool.hide_render = True
    tool.display_type = "WIRE"
    return o


def load(file, height=None, width=None):
    """A model the user has (.glb .gltf .obj .fbx .stl .blend, path inside the project), centred; height or width in design pixels."""
    f = file if os.path.isabs(file) else os.path.join(PROJECT, file)
    e = os.path.splitext(f)[1].lower()
    was = set(bpy.data.objects)
    if e in (".glb", ".gltf"):
        bpy.ops.import_scene.gltf(filepath=f)
    elif e == ".fbx":
        bpy.ops.import_scene.fbx(filepath=f)
    elif e == ".obj":
        bpy.ops.wm.obj_import(filepath=f)
    elif e == ".stl":
        bpy.ops.wm.stl_import(filepath=f)
    elif e == ".blend":
        with bpy.data.libraries.load(f) as (src, dst):
            dst.objects = src.objects
        for o in dst.objects:
            if o and not o.users_collection:
                bpy.context.collection.objects.link(o)
    else:
        raise ValueError("Cannot read " + e)
    bpy.context.view_layer.update()
    new = [o for o in bpy.data.objects if o not in was]
    mesh = [o for o in new if o.type == "MESH"]
    if not mesh:
        raise ValueError("No mesh in " + file)
    p = np.array([o.matrix_world @ Vector(c) for o in mesh for c in o.bound_box])
    lo, hi = p.min(0), p.max(0)
    k = (height / PX / (hi[2] - lo[2])) if height else (width / PX / (hi[0] - lo[0])) if width else 1
    move = Matrix.Scale(k, 4) @ Matrix.Translation(Vector(-(lo + hi) / 2))
    for o in new:
        if o.parent not in new:
            o.matrix_world = move @ o.matrix_world
    bpy.context.view_layer.update()
    return mesh


def _joined(objects):
    dg = bpy.context.evaluated_depsgraph_get()
    made = []
    for o in objects:
        me = bpy.data.meshes.new_from_object(o.evaluated_get(dg), preserve_all_data_layers=True, depsgraph=dg)
        if not me or not len(me.polygons):
            raise ValueError(o.name + " has no surface")
        me.transform(o.matrix_world)
        if o.matrix_world.determinant() < 0:
            me.flip_normals()
        if me.uv_layers:
            src = me.uv_layers.active
            src.name = "src"
        if not me.materials:
            me.materials.append(material("#ffffff"))
        n = bpy.data.objects.new("tmp", me)
        bpy.context.collection.objects.link(n)
        made.append(n)
    bpy.ops.object.select_all(action="DESELECT")
    for n in made:
        n.select_set(True)
    bpy.context.view_layer.objects.active = made[0]
    if len(made) > 1:
        bpy.ops.object.join()
    return bpy.context.view_layer.objects.active


def _gpu():
    p = bpy.context.preferences.addons["cycles"].preferences
    for k in ("OPTIX", "CUDA", "HIP", "METAL", "ONEAPI"):
        try:
            p.compute_device_type = k
            p.get_devices()
            if any(d.type == k for d in p.devices):
                for d in p.devices:
                    d.use = d.type == k
                bpy.context.scene.cycles.device = "GPU"
                return
        except TypeError:
            pass
    bpy.context.scene.cycles.device = "CPU"


def _bake(o, size, samples, reach):
    sc = bpy.context.scene
    sc.render.engine = "CYCLES"
    _gpu()
    sc.render.bake.margin = max(8, size // 64)
    sc.render.bake.use_clear = True
    sc.world = sc.world or bpy.data.worlds.new("World")
    sc.world.light_settings.distance = reach
    mats, undo = [], []
    for i, m in enumerate(o.data.materials):  # copies, so the .blend keeps the real materials
        m = m.copy() if m else material("#ffffff").copy()
        o.data.materials[i] = m
        m.use_nodes = True
        nt = m.node_tree
        im = nt.nodes.new("ShaderNodeTexImage")
        nt.nodes.active = im
        mats.append((m, nt, im))
        bs = next((n for n in nt.nodes if n.type == "BSDF_PRINCIPLED"), None)
        out = next((n for n in nt.nodes if n.type == "OUTPUT_MATERIAL" and n.is_active_output), None)
        if bs and out:  # bake the paint itself: metal and glass would bake black
            em = nt.nodes.new("ShaderNodeEmission")
            s = bs.inputs["Base Color"]
            if s.is_linked:
                nt.links.new(s.links[0].from_socket, em.inputs["Color"])
            else:
                em.inputs["Color"].default_value = s.default_value
            nt.links.new(em.outputs[0], out.inputs["Surface"])
    got = []
    for kind, n in (("EMIT", 4), ("AO", samples)):
        img = bpy.data.images.new("bake " + kind, size, size, alpha=False, float_buffer=False)
        img.colorspace_settings.name = "sRGB" if kind == "EMIT" else "Non-Color"
        for m, nt, im in mats:
            im.image = img
            nt.nodes.active = im
        sc.cycles.samples = n
        bpy.ops.object.bake(type=kind)
        a = np.empty(size * size * 4, dtype=np.float32)
        img.pixels.foreach_get(a)
        got.append(a.reshape(size, size, 4)[::-1, :, :3])
        bpy.data.images.remove(img)
    for m, _, _ in mats:
        undo.append(m)
    return got[0], got[1], undo


def export(name, objects, pivot=(0, 0, 0), size=1024, contact=.55, reach=1.2, samples=96, roughness=.5, tint=.1):
    """One model for models.mjs. pivot: the point it turns around (Blender units). contact: how dark the soft contact
    shadows get, 0 to 1. reach: how far they spread. size: picture size; 2048 only when a texture has fine detail."""
    objects = list(objects) if isinstance(objects, (list, tuple)) else [objects]
    o = _joined(objects)
    others = [x for x in bpy.data.objects if x is not o and not x.hide_render]
    for x in others:  # the shadows must come from this model only: other parts may move away
        x.hide_render = True
    me = o.data
    uv = me.uv_layers.new(name="bake", do_init=False)
    if me.uv_layers.get("src"):
        me.uv_layers["src"].active_render = True
    me.uv_layers.active = me.uv_layers["bake"]
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.uv.smart_project(angle_limit=math.radians(66), island_margin=.006)
    bpy.ops.object.mode_set(mode="OBJECT")
    paintmap, ao, tmp = _bake(o, size, samples, reach)
    for x in others:
        x.hide_render = False
    rgb = np.clip(paintmap * (1 - contact + contact * ao), 0, 1)

    me = o.data
    me.calc_loop_triangles()
    nl = len(me.loops)
    vi = np.empty(nl, np.int32); me.loops.foreach_get("vertex_index", vi)
    co = np.empty(len(me.vertices) * 3, np.float32); me.vertices.foreach_get("co", co)
    no = np.empty(nl * 3, np.float32); me.corner_normals.foreach_get("vector", no)
    uvs = np.empty(nl * 2, np.float32); me.uv_layers["bake"].data.foreach_get("uv", uvs)
    tri = np.empty(len(me.loop_triangles) * 3, np.int32); me.loop_triangles.foreach_get("loops", tri)
    pos = (co.reshape(-1, 3)[vi] - np.array(pivot, np.float32)) * PX
    no, uvs = no.reshape(-1, 3), uvs.reshape(-1, 2)
    turn = lambda a: np.stack([a[:, 0], a[:, 2], -a[:, 1]], 1)  # to y up, front +z
    rows = np.concatenate([turn(pos).round(2), turn(no).round(3), uvs[:, :1].round(5), (1 - uvs[:, 1:]).round(5)], 1) + 0.0
    keep, idx = np.unique(rows, axis=0, return_inverse=True)
    idx = idx.reshape(-1)[tri]
    if not np.isfinite(keep).all():
        raise ValueError(name + " has broken points")
    if len(keep) > 120000:
        print(f"WARNING {name}: {len(keep)} points is heavy for the film; use fewer segments or a Decimate modifier")
    os.makedirs(OUT, exist_ok=True)
    f = lambda a, n: [round(float(x), n) for x in a.reshape(-1)]
    pv = [round(pivot[0] * PX, 2), round(pivot[2] * PX, 2), round(-pivot[1] * PX, 2)]
    lo, hi = keep[:, :3].min(0), keep[:, :3].max(0)
    (np.round(rgb * 255).astype(np.uint8)).tofile(os.path.join(OUT, name + ".rgb"))
    with open(os.path.join(OUT, name + ".json"), "w") as h:
        json.dump({"name": name, "size": size, "pivot": pv, "roughness": roughness, "tint": tint,
                   "geo": {"pos": f(keep[:, :3], 2), "nor": f(keep[:, 3:6], 3), "uv": f(keep[:, 6:], 5), "idx": idx.tolist()}}, h)
    _done.append(name)
    print(f"MODEL {name}: {len(keep)} points, {len(idx) // 3} triangles, {hi[0] - lo[0]:.0f} x {hi[1] - lo[1]:.0f} x {hi[2] - lo[2]:.0f} px, pivot {pv}")
    bpy.data.objects.remove(o, do_unlink=True)
    for m in tmp:
        bpy.data.materials.remove(m)


def _main():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.context.preferences.filepaths.save_version = 0
    script = os.path.join(PROJECT, "blender", NAME + ".py")
    g = {"__name__": "__model__", "__file__": script}
    exec(compile(open(script, encoding="utf-8").read(), script, "exec"), g)
    if not _done:
        raise ValueError(NAME + ".py never called export()")
    os.makedirs(OUT, exist_ok=True)
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(PROJECT, "blender", NAME + ".blend"), compress=True)
    with open(os.path.join(OUT, NAME + ".done"), "w") as h:
        json.dump(_done, h)

