# GLB models and the matched light

## Models (models.mjs)

Export a function that receives the geometry helpers `G` and returns the list of objects. The film and the GLB files use the same meshes, so shapes cannot drift apart.

- `G.roundedBox(w,h,d,r,{front})` cards, phones, envelopes, parcels. `front(p,n)` reshapes the front face, for example to raise a flap. Leave points with `n[2]<0.72` alone or a crack opens at the edge. `examples/one-cell/make-glb.mjs` has the envelope.
- `G.slab(w,h,d,corner,edge)` flat things with round corners: bank cards, phones, terminals. Add `image:'textures/card.png'` with colour `#ffffff` to put artwork on the front. To change what a screen shows, make two models with different images and swap them.
- `G.lathe([[radius,y],...])` cups, bottles, coins, bulbs. List the outside from bottom to top, then the inside from top to bottom. Put points close together for a tighter corner.
- `G.tube([[x,y,z],...],r)` handles, wires, rings. `G.sphere(r)`. `G.facets(triangles)` for folded paper, with `doubleSided:true`.
- `G.merge(...)`, `G.move(g,x,y,z)`, `G.turnX(g,degrees)`, `G.turnY(g,degrees)`, `G.bend(g,(x,y,z)=>[x,y,z])` for dents, waves and sagging cloth.
- Clean corners: `G.spin(G.poly([[radius,y,rounding],...]),seg,from,to)` for cups, dishes and cut-open things, `G.puck(r,h,edge)` for stands and lids, `G.torus(R,r)` for rings. List the line along the underside outwards, up the outside, then inwards over the top.

- `G.letters(O.name,size,depth,edge)` raised letters with a round edge. Make the outlines first: `python scripts/outlines.py P name="Exit" font.ttf`, then read `outlines.json` in `models.mjs`. Dark letters are safe: dark paint gets its finish by itself.

**One object, several jobs.** A GLB cannot change its proportions in After Effects. When the hero turns from a sign into a card into a phone, make one model for each job and swap them at the moment the object is seen edge-on, in the film as well as in After Effects. Give neighbours the same depth, and let size changes happen through scale, so the swap cannot be seen.

How the swap was built in the Google Translate film (`examples/google-translate/scenes-glb.jsx`):
- Each job has its own 3D null with one key per frame, written from the film (`rig.js`), and its own model that lives only for that job. One null for all jobs would make the angle jump inside it.
- **No angle jump on the first frame of a job.** If the first key still has the angle of the side before the flip (80, then -89), After Effects blurs through face-on and see-through copies fan out. Move that first key by 180 degrees. Look for steps over 90 degrees between neighbouring keys.
- After a half turn (words on the back), reverse `rz` too, or the tilt goes the wrong way.
- One blended frame at each swap is normal: motion blur mixes the two models.
- Start and stop each layer at the time the film draws it, not when its movement data starts.

**Words on a model** stay live. Film: `const f=faceOn(card,w,h,z)`, then `f.draw('key',x=>f.text(x,'id','Words',px,py,{size:90}))`, with `z` just in front of the surface (half the depth + 1). After Effects: `stick3d(T(c3,'id','Words (edit)'),model,w,h,z)` with the same numbers. The text layer takes no light, so its colour stays exact. The starter's tag shows both.

**No PNG sequences.** If an effect seems to need them, use fewer real models, or shape layers.

Model details as real geometry. In the film a shader can fake a fold; in After Effects only geometry and paint exist. `shade:(u,v)=>0..1` paints soft contact shadows.

A shape's surface must point outwards. If a model looks dark, flat or inside out, its normals point inwards.

Richer shapes, characters and models the user supplies come through Blender: see `blender.md`. They then appear in the film and in After Effects with the same light.

## Light (light.json)

`direction`, `dark`, `bright` and `wrap` describe the film's shading. `make3d.mjs` solves for the sky image that lights a matte surface the same way and writes `models/light.hdr`. Change the light there and both versions follow. It is the only light needed.

Tune with `probe.mjs`, which prints both colours:

| What you see in After Effects | Change |
|---|---|
| All too dark or bright | `power` (100 is normal; `--light=` overrides it) |
| Strong colours pale | that model's `tint` up. Very dark and near-white paints get the right finish by themselves, also when one model has many colours (`exact:true` keeps your own numbers). Strong yellow: `tint:1, roughness:.95` and paint about 8 % darker. `tint` near .5 with a glossy surface goes too dark |
| Highlight too weak or too sharp | `highlight` up, or `roughness` (0.38 glossy, 0.6 soft, 0.9 matte) |
| Colour cast | `balance` [red, green, blue] |

Within about 10 levels per channel reads as the same. Highlights will be a little softer than in the film.

Shadows between objects are off, like the film. `--shadow=35` turns on soft ones.
