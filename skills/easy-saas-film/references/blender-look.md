# Blender or built-in: two ways to make the 3D objects

The user's words (2026-12-24): "lighting only perfectly match by blender and material also", then "blender and inbuild glb both are optional". So neither replaces the other. **For a Combined or 3D video ask "Blender or built-in 3D?" in the same question as the look** (skip it when they said it; 2D has no such question).

| | Built-in (GLB) | Blender |
|---|---|---|
| Look | soft, matte | real glass, metal, marble, shadows and reflections; dark cyber scenes |
| In After Effects | live models you can turn and recolour | a finished clip with see-through ground; words on it stay live text |
| Time | none extra | about 1 to 3 s a picture for objects, about 10 s for a whole dark scene (RTX 2080) |
| Needs | nothing | Blender 5 and a good graphics card (tested with NVIDIA on Windows only; on a Mac it uses Metal, untested). No Blender: say so and use built-in |

## Objects in a 2D story: `new.mjs <project> --style=combined --blender`
Everything in `combined.md` holds. `FILM.blender:true` in `scenes.js` makes every 3D view a Blender clip with the same movement and lens. Order:
1. `scenes.js`, `models.mjs`, then `node make3d.mjs`.
2. `render3d/looks.json`: a material for every model (`"coin":["metal","#2fd68e"]`, or `"cell/green"` for one colour of a model). `_rig`: light per view `[distance, front light, front light visible in mirrors]`; `"*"` is for all others.
3. `node render3d.mjs --try=30,55`, look at `render3d/try` at full size, correct, then `node render3d.mjs`. Unchanged views are skipped. Open the live progress page before the full run ("Long renders" in `SKILL.md`).
4. The browser film, `make.mjs`, `compare.mjs`, then **`node ae/turns.mjs turns.jpg 1022-1052-3 ...`** over every turn, and look at it. Then `render.mjs`.
After every change of movement or size of a 3D object run step 3 again.

## Whole scenes: `new.mjs <project> --style=blender`
For a full 3D film with Blender and for blockchain, crypto, security, AI and data brands. `render3d/shot.py` is one approved-size example (glass blocks land in a gold chain, light runs through, the last one locks): learn its parts, then build your own scene for the story; do not reuse the blocks for every brand. `node render3d.mjs --shot --try=8,60,120`, look, then `--shot`. Titles are layers in `scenes.js` over `V("Blender shot",...,{bl:"shot"})`. Tell the user the time before drawing: a 30 s film is hours. **Scene changes: `references/cyber-transitions.md`** (spin zoom, lens zoom, glitch strips; decide them in the shot list, column "Goes to next by").

## Materials (`bl_look.py`)
`glass` `frosted` `ribbed` `prism` `iridescent` `chrome` `brushed` `aluminium` `titanium` `gold` `copper` `metal` (coloured) `marble` `black marble` `porcelain` `lacquer` `satin` `neon`. Options: `rough`, `solid` (glass with a body colour, 0 to 1), `fade` (second colour at the bottom), `spec` (less mirror), `ribs`, `scale`, `vein`, `power`. `render3d/sheet.py` draws them all in one picture.
Learned by eye from professional 3D films. When the user gives references, take the light and the material, never the design or logo.
- **Light product film (`day`):** white and pale surroundings, one large soft light from the top left, narrow lights at the sides for clean edges. One hero material and one quiet one: metal coins on marble, aluminium with black keys.
- **Cyber (`cyber`):** nearly black room, one bright edge colour and one deeper one, gold or steel as the second material, glass with light inside, shiny black floor that mirrors, background blocks out of focus. Leave a dark, calm area for the title.
- Glass needs something bright behind or beside it, or it is black.

## Focus blur (`focus_on`, `glide`, `behind_title` in `bl_look.py`)
The approved amount comes from a 60 s film shown at three strengths: the first version was rejected as far too blurred, a quarter of it was approved (2026-12-26).
- **One sharp thing at a time.** `focus_on(cam, place, soft, frame)` on every frame, after the camera is placed. Focus on the thing, not on the point the camera looks at.
- **Soft, but still recognisable.** The test: cover the main object. Can you still say what the things behind it are? Yes: right. Only coloured spots: too much. No difference to `soft=0`: too little.
- `soft` is a part of the picture's width, so it means the same at every distance and lens. **`.035` is the approved amount** for objects and rooms, `.02` for wide views where the size is the message. Above `.05` only for a moment, never for a whole scene.
- **Names, labels, faces and screens the viewer should read are sharp while they are the subject.** Two things to read at the same time stand at the same distance.
- **The focus moves with the voice:** `glide([(word - 10, here), (word, there)])`, 8 to 12 frames, there on the word. Never let the main object go fully soft as an effect.
- **Less blur shows what lies behind a title.** `behind_title(bits, (x0, x1, y0, y1), from, to)` takes floating things away there; look at the title's first, middle and last frame.
- It is in the picture: After Effects cannot take it away. Show test pictures before the long render, and when the user asks for "strong" blur, show two strengths side by side.
- Objects in a 2D story (`view.py`) have no focus blur on purpose: flat drawings are sharp, so soft objects beside them look like a fault.
- Motion blur is something else (fast things smear) and stays on. Focus blur costs about 2 % time, motion blur about 9 %.

## Faults already made once
- **Copies of one object look like a repeated picture** (the user saw it, 2026-12-27): give every copy its own surface, by its own cloth simulation or its own offset of the texture.
- **Long sides of glossy letters seem to fade away:** seen flat they mirror the wall. Take coat and gloss off the sides: weight them by how much the normal (`TexCoord` Normal, z) points to the viewer.
- **Parts that touch come apart when something turns:** enlarge the pictures at both ends of the turn. Put a crack or a line on a surface with a ray onto it, not with a guessed depth.
- **Words showed through the back of an object** (the user saw it): a clip cannot cover a live layer. `view3d.jsx` hides a face that has turned away. A sample every 1.5 s misses it: use `turns.mjs`.
- Front lights showed as hard white patches on the logo and the black screen frame: third value of `_rig` `false`.
- Brand colour went pale, sides grey: more `solid`, `spec` about .12 on the sides, a darker `fade`.
- Coins and the tray in two clips have no real contact shadow: things that touch belong in one view.
- **Blender and After Effects at the same time nearly stand still** on one card (13 s became 1 to 3 minutes a picture). `render3d.mjs` and `ae/render.mjs` wait for each other; never start other renders beside them.
- Every scene needs `s.len` (last line of `scenes.js`), or After Effects builds nothing and the video is black.
