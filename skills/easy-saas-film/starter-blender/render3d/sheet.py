import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from bl_look import *
kind = sys.argv[sys.argv.index("--") + 1]; clean(); s = setup(1500, 1000, 96, False, "Standard" if kind == "day" else "AgX")
L = [("glass", "#7ff0bd", {}), ("frosted", "#23c983", {}), ("ribbed", "#35d79a", {"ribs": 4}), ("prism", "#ffffff", {}), ("iridescent", "#f2f2ff", {}), ("chrome", "#f4f6f8", {}), ("brushed", "#c4c9ce", {}), ("gold", "#ffffff", {}), ("marble", "#ffffff", {}), ("black marble", "#ffffff", {}), ("porcelain", "#ffffff", {}), ("lacquer", "#12b36c", {})]
floor = material("satin", "#eaf5f0") if kind == "day" else material("black marble", vein="#2c5a66", scale=.3)
bpy.ops.mesh.primitive_plane_add(size=60, location=(0, -.62, 0), rotation=(-math.pi / 2, 0, 0)); bpy.context.object.data.materials.append(floor)
for i, (k, c, o) in enumerate(L):
    x, z = (i % 4 - 1.5) * 2, (i // 4 - 1) * 2.2; m = material(k, c, **o); b = soft_box((1.15, 1.15, 1.15), .2, m, (x, 0, z)); b.rotation_euler = (0, .5, 0); ball(.3, m, (x + .62, -.32, z + .85))
rig(kind, 9); camera((0, 7.2, 9.4), (0, -.2, .15), 48); s.render.filepath = os.path.join(os.path.dirname(os.path.abspath(__file__)), f"sheet_{kind}.png"); bpy.ops.render.render(write_still=True)
