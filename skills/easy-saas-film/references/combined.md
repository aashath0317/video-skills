# Combined: a 2D story with real 3D only where it is needed

The user's words (2026-12-24): "I love the 2D storytelling ... use 3D where only needed". So this is a 2D film. Story, script, shot list, people, screens, type and cuts follow this skill unchanged. A few scenes hold one solid object.

**The objects can be built-in models or drawn by Blender; the user picks: `blender-look.md`** (`--blender`; there metal, glass and marble are allowed, the rule "no chrome, glass" below is for the built-in way).

Start: `node <skill>/starter/new.mjs <project> --style=combined` (the approved 2D sample with four combined scenes: logo, chart, laptop and phone, end card). It needs the skill `html-to-ae-video` next to this one.

## When a scene may be 3D
Write the shot list as for a 2D film first. Then add a column "3D?" and put a reason in it, or "no". Only these reasons count:
| Reason | Example |
|---|---|
| **The big moment:** the product or logo appears | flat cards collapse, turn edge-on and open as the solid logo |
| **It is a real object** people hold or own | phone, laptop, card, parcel, bottle, device |
| **The idea is about depth or volume** | things stacked, taken apart, inside each other; amounts as solid columns |
| **One thing becomes another** by turning round | a card turns and its back is the receipt |
Never 3D: text to be read, app screens the viewer must understand (show them flat and close), people and faces, lists, cursors, backgrounds, and anything that is 3D "because it looks nice". If the scene is as clear flat, it stays flat.

- **2 to 4 scenes of 13, about a quarter of the film, one 3D object (or one set) at a time.** The first at the product's name; the last on the end card, so it feels planned. Never in the first scene of the problem: flat and dull there makes the solid answer stronger.
- **Every 3D object begins as the drawing that is already on screen, and gives the story back to a drawing.** See "Blend" below. This is the rule the user cares about most.
- Same colours as the drawings, soft light, satin paint. No chrome, glass, glow or dark studio.
- It keeps turning slowly after it has landed (25 to 35 degrees until the cut), lands with LAND, no bounce, and is seen from the front when it must be read: at most 25 degrees to the side.
- Things on the object's face are the film's own live layers, so words stay sharp and editable.

## Blend: flat to solid and back
The user's second note (2026-12-24) was "Blend with 2D": objects that just appear feel like another film. Four ways that work, all in the sample:
| Way | How | Sample |
|---|---|---|
| **The card turns over** | a solid copy of the drawn card takes its place on one frame: same size, place and words (`face`). It turns, and its back is the new object | `TURNCARD`: total cards become the logo, in scene 5 and at the end |
| **The screen was a screen** | the flat sheet fills the picture, seen straight on (`rx ry` 0). Then the view turns and shows the device around it | laptop |
| **It comes out of the drawing** | parts leave from under a drawn row and tumble to their place; they start facing the viewer, like flat discs | coins from each row; the phone grows out of the laptop's screen |
| **Many become one drawing** | at the end of the scene the objects fly to one point, and there the next scene's drawn card grows | coins become the Total card |
- The first frame of the solid thing must match the last frame of the drawing: same centre, same size, same colour. Look at both frames side by side. When the scene camera is not at 1 (`shot.from`), divide by it.
- `UNTURN(rx, ry, [x, y])` gives the place inside a turned view that appears at `[x, y]` of the flat scene, so an object starts exactly on something drawn. Keep the view's turn still while it is used.
- The turn starts slowly, is fastest edge-on and lands softly (`travel`). Hide the old side once it has turned away (`z`).

## Look: soft and premium
Third note: "Look of the objects". One flat paint looks like plastic.
- `soft(name, shape, light colour, darker colour)` in `models.mjs` paints a gradient over the whole object, from the top left to the bottom right. Its colour in `scenes.js` is `"own"`. Two related tones of one brand colour, about 25 to 35 % apart in lightness.
- `light.json` gives cool, light shadows (white things shade to pale mint-blue, never pink or grey). For a warm brand turn `dark` warmer.
- Shadows under objects are tinted with the brand's dark colour, large and faint: `sh:[20,46,"#0a6b45",.34]`.
- Screens carry a pure white layer first, so they stay bright when the device turns.
- White and silver objects: keep the base a little darker than white, or its edges disappear.

## The 3D objects must be rich
The user's first note on this look (2026-12-24) was "Better 3D objects": plain blocks, an empty laptop base and small turns were not enough. If an object would look like a coloured box, it is not finished.
- **Build it from parts:** a body, a second layer on it, raised details, round edges, two or three colours. The sample's phone has a frame, side buttons, a coloured back, a camera bump, three lenses with a glint, a screen with live content. The laptop has a hinge, a dark bezel, a badge on the lid, a recessed field and 43 raised keys.
- **Every side is designed,** because it turns: back of the phone, back of the logo, lid of the laptop.
- **Big, meaningful moves:** a logo spins three quarters and lands, a phone comes in showing its back and turns to its screen, a laptop opens, coins drop one by one into stacks. Then a slow turn of 25 to 35 degrees until the cut.
- **Choose the object from the story:** money = coins, not columns; time = a clock, not a bar; a parcel, a key, a ticket. Amounts must be true: in the sample one coin is 120, so 15 + 10 + 7 + 3 coins = 4,200.
- One short burst of small pieces at the biggest moment is allowed (`CELLS`), gone within a second, never over text that must be read.
- Look at each 3D scene at full size at four moments: entering, widest turn, resting, leaving. Fix what is cut off, covers a title, floats, or looks empty.

## How
`models.mjs` holds the objects, made from simple shapes in film units (the picture is 1280 x 720). After every change: `node make3d.mjs`. In `scenes.js`:
```
V("Phone in 3D",460,680,[1062,380],[                       // a window: name, width, height, place in the scene
  O("Body","phone","ink"),                                  // name, model, colour from models.mjs
  O("Glass","glass","white",{p:[0,0,-14],face:{w:234,h:488,z:5,q:33,k:[...2D layers...]}})
],{ry:[[24,-78,"land"],[50,-20,"travel"],[62,-16]],rx:4,a:24,S:2.6,sh:[24,50,"#10281c",.36]})
```
- The view moves, scales and fades like a card: `p s o a z`. `rx ry` turn everything in it: positive `rx` shows the top, negative `ry` shows the left side. `sh` is the soft shadow `[down, blur, colour, strength]`. `S` is sharpness: 2 for large, 3 and more when the view is shown enlarged.
- An object: `p` [x right, y down, z away from the viewer] from the middle of the view; `rx ry rz s`; `sy` stretches its height (columns that stand on 0 grow from the floor); `a z` first and last frame. Values can be tracks. Keys on `s` or on `sy`, not both.
- `face`: live 2D layers on the front, `z` = half the model's depth + 1 or more, `q` its corner radius, `x y` when the middle of the front is not the middle of the model (a lid that turns on its hinge). Faces always lie on top in the browser, so no other object may pass in front of one: put a floor that carries a face into its own view behind (tray and coins in the sample).
- A part that opens or swings: build its model so that the hinge is at 0,0,0, give all its parts the same `p` and the same `rx` track.
- Things that lie flat (keyboard, tray): build them standing and give them `rx:-90`; their front becomes the top.
- **Make the window large enough.** What sticks out is cut off with a straight edge. Look at every 3D scene at full size at its widest turn.
- One model per object that turns by itself; several slabs in one view make a device. The sample's laptop, phone and tile are there to be reused.
- A model from the user (GLB, FBX) or from Blender: `html-to-ae-video/references/blender.md`; the script goes into `<project>/blender/`.

`ae/make.mjs`, `compare.mjs` and `render.mjs` work as always. In After Effects each view is a comp "3D - name" with real GLB models, a camera and one environment light. To change it: "TURN ALL" turns the whole set, "<object> - control" one object, comps named "EDIT ..." hold the words. All 3D frames should match at 26 dB or more.
