# Models made in Blender

Optional: the user picked the film made without it (2026-12-23), so ask or be asked first. Blender helps when the hero needs a shape that `geometry.mjs` cannot make well: soft organic bodies, holes and cut-outs, bevelled product details, a character, or a model the user has (GLB, FBX, OBJ, STL, BLEND). Cards, phones, coins, tubes and letters stay in `models.mjs`: they are quicker and their colours can be switched. Both kinds work side by side in one film.

Blender runs without a window, started by the scripts. No Blender MCP is needed. It is found in `C:/Blender`, `D:/Blender` ..., in Program Files, or through `BLENDER_PATH`.

## Steps

1. `P/blender/<any>.py` makes the shapes and ends with `export()`:
```python
from bl_kit import *
body = rounded((3, 2, 4), .4, (0, 0, 0), "#fff6ea")
cut(body, rounded((2, 1, 1), .2, (0, -1, 0)), edge=.06)
export("robot", [body])
export("arm", [arm], pivot=(1.95, 0, -1.0), size=512)   # moves by itself, turns around the pivot
```
2. `P/models.mjs`: the second argument reads them: `export default (G,blender)=>[blender('robot'),blender('arm'),{name:'tag',...}]`
3. `motion.js`: the colour is always `'own'`: `const robot=model('robot','own'),arm=attach(model('arm','own'),robot)`. Each frame `turn(arm,{rz:20})` and `draw3d([[robot,pose]])`. An attached part is not listed in `draw3d`.
4. `ae/scenes.jsx`: `var r=glb(c,"robot","own","Robot"),a=glb(c,"arm","own","Arm");attach3d(a,r,"arm","robot")`, then key `rot(a)`, `rx(a)`, `ry(a)` with the same numbers.

`build.mjs` runs Blender by itself for scripts that changed (about 6 s for a robot of 25,000 points). By hand: `node S/scripts/blender.mjs P [name] [--force]`. It also saves `P/blender/<name>.blend`, which the user can open; edits made there are not read back, unless a script loads that file with `load()`.

## Rules

- 1 Blender unit = 100 design pixels. z is up, the front faces **-y**. Numbers in `size`, `pivot` and radius are Blender units; `height` in `load()` is design pixels.
- Helpers: `rounded(size,r,at,colour)`, `cut(object,tool,edge)`, `paint(object,'#hex')`, `smooth(object,angle)`, `load(file,height=700)`. Everything else is normal `bpy`: modifiers are applied by `export()`.
- Tools used for cutting are hidden, never exported. List only the visible objects in `export()`.
- Colours and soft contact shadows are baked into one picture. `contact` (0 to 1) sets how dark the shadows are, `reach` how far they spread. Metal, glass, glow and roughness maps of the Blender material are **not** carried over: only its colour. One `roughness` for each export.
- Contact shadows come only from the exported model itself, because other parts may move away.
- Dark, strong and light paint may share one model: dark and saturated pixels are made metallic in the GLB, otherwise After Effects turns them grey or milky (measured: green 49 196 101 instead of 12 178 91; now 21 181 95). Models made in `models.mjs` need this by hand: `tint:.85, roughness:.7` for strong colours, `tint:1, roughness:.9` for dark ones.
- Thin tips (a star, a spark): build the outline as points and round each tip. Beziers with a bevel tear there.
- No boolean cut in a large flat floor: it shades with a visible diagonal. Lay a thin plate on top.
- Stay under about 60,000 points for the hero. Subdivision level 3 is enough at 1080p.
- Look at the model from all sides on a sheet before animating. Typical faults: parts that float, a cut that shows its inside, a hand hidden behind the head.
- Characters move by separate parts with pivots. Bending meshes (bones, cloth) do not reach After Effects.

`Projects/blender-test` in the user's work folder is a small working example (robot, two arms, a card with live words). `Projects/google-sheets-3d` is a whole film: calculator, people with heads and arms, chart, and a real logo rebuilt from its SVG numbers (`blender/*.py`), with the data-driven `motion.js` and generic `ae/scenes.jsx` to copy for the next one.
