# `render3d/world.py`: what is there

Units: 1 = one floor tile, y up, flight towards +x, viewer at +z. All frames at 25 per second.

| | |
|---|---|
| `start(look, brand, w, h, samples)`, `sun()`, `follow_light(where, a, b)` | world, haze, light. `follow_light` travels with the leader, so every place has the same clean highlight |
| `mat(kind, colour, **options)` | material with haze, reused. Kinds as in `bl_look.py`: satin, metal, aluminium, brushed, chrome, gold, glass, frosted, marble, lacquer, neon ... |
| `Line(points)` `.at(d)` `.near(x)` `.turn(d)` `.len` | the way. A point may have a 4th number: how thick. It can loop. `at` gives place, direction, side, up |
| `road(line, layers, when, d0, d1)` | builds the line out of plates. `layers` = outlines and materials: `plate(w, t)` moved sideways or up |
| `tiles(x0, x1, z0, z1, when, colours, keep)` | the floor in a wave. `when(x, z)` = frame or None (is there already), `keep(x, z)` = shape of the land |
| `rise(o, frame, deep, dur)` | through the floor |
| `assemble(parts, frame, middle, spread, dur, gap)` | parts from around lock together |
| `towers(n)`, `box`, `rod`, `ring(r, w, d, m, at, axis)`, `sweep`, `text3(word, size, m, depth)` | shapes. `text3` gives one object per letter |
| `join(parts)`, `master(o)`, `fresh(copy(o, at, turn, size))` | one object out of many; keep one hidden, place hundreds: copies cost nearly nothing |
| `bits(where, n, a, b)` | small things in the air: speed and depth |
| `move(o, path, [(frame, value)], ease)`, `bake(o, path, fn, a, b)`, `seen(o, a, b)` | movement with few keys, movement from a function, on and off |
| `flight([(frame, place, look, lens)], a, b, sway, soft, focus)` | the camera. `focus` = the sharp thing, `f(n)` or `[(frame, place)]`: pass the leader's `place`, because the camera looks ahead of it. `soft` = focus blur, a number or `[(frame, value)]` |
| `behind_title(things, box, a, b)` | takes floating bits and crowds away behind a title (tiny specks stay). After `flight`, before `draw` |
| `blinds(at, look)` | window light with soft bars for calm rooms |
| `draw(s, frames, where, quick)` | last line of every `shot.py` |

New things (a turbine, a ship, a phone): build them from `box`, `ring`, `sweep`, `join`, 20 to 60 parts, every side designed; or load a model file the user gives. Then give the parts to `assemble`.

## Good order in `shot.py`
the way and its timetable (`T`, `ride`, `when`) → the leader → the line → places → logo → `flight` → `behind_title` → `draw`. **Time everything from the leader** (`x_at(x) - 20`), never with fixed frames: then the story can be made faster or slower in one line.

## Traps
- The last road plates and the logo ring show their *edge* from the front: give the edge the brand colour there.
- Towers must rise about 45 frames ahead, or the camera behind the leader sees an empty plain.
- Between two places there must always be something in the haze.
- `seat(d)` puts the leader on the line: half its size plus half the line's thickness times the thickness factor.
- Turning things (hands, gears): `bake` every frame, few keys turn the wrong way round.
- Glass rings with flat bands show noisy streaks. Use metal, or glass only for round, thick things.
- After the finish compare one picture of `render3d/raw` with `render3d/pass/shot`: same colours, only softer edges.
- Do not start two full renders at once, and none beside an After Effects render.
- After Effects holds the sound files of an open project: `kit/mix.mjs` then fails with "Permission denied". When only words or pictures changed, skip the mix.
