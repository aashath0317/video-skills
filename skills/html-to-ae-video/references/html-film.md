# Writing the HTML film

`motion.js` defines `render(t)`, which draws the whole frame for time `t`. It must depend only on `t`: no timers, no `Math.random()`, no state carried between frames. Frames are drawn out of order and several times each for motion blur.

## Functions (assets/engine.js)

| Use | Call |
|---|---|
| Background | `fill('paper')` |
| Shapes | `circle(x,y,r,col)`, `box(x,y,w,h,radius,col)`; x,y is the centre |
| Text | `text('id','Words',x,y,{size,wt,col,al,ls},dx,dy)`; `al` is left, center or right; dx, dy are for movement |
| Letters rising in | `words('id','Words',x,y,{size},t,start,step)` |
| Move, scale, fade a group | `at2(x,y,()=>{...},{s,r,a})` |
| Soft shadow | `shadow(alpha,drop,blur,()=>{...})` |
| 3D | `const cup=model('cup','accent')`, then `draw3d([[cup,film.poses.cup(t)]])` |
| Words on a 3D model | `f=faceOn(model,w,h,z)`, `f.draw(key,x=>f.text(x,'id','Words',px,py,{size}))` |
| Flat card turning over | `c.scale(squash(t,a,b),1)` |
| Anything else | `c` is the normal canvas context |

A name that is used twice shows only as "Film did not become ready". Names already taken: `T` (Three.js), `Q on t a btn seek lab show tick stop go last` (the page), `squash faceOn film model pose text words box circle font width`, `E O S SPR`, `W H BW BH CX CY PI TAU`, `c f v3 rgb col mix clamp at`. Call your cue times `CUE`.

Colours are names from `brief.json`. Weights are 400, 500, 600 or 700 only: After Effects has those as separate fonts, so other weights would not match.

## Curves: the same letters in both stages

| Letter | Feel | Use for |
|---|---|---|
| `E(t,a,b)` | strong in and out | camera, wipes, morphs |
| `O(t,a,b)` | fast, then settles | things arriving |
| `S(t,a,b)` | soft in and out | fades, colour |
| `SPR(t,a,b)` | springy overshoot | cards, buttons, text landing |

Add `arc(e,h)` to y so travelling objects curve.

## Rules that make stage 2 easy

- Give every text an id and keep its resting place in x, y. The id is how After Effects gets the same text in the same spot.
- Put every 3D movement in `film.poses.name=t=>({x,y,z,s,rx,ry,rz})`: pixels, percent and degrees in After Effects directions (z away from the viewer, positive `rx` shows the top). The same numbers are used there.
- Share constants with stage 2 through `film.values={...}` (they arrive as `D.values`) instead of retyping measurements.
- For counting numbers use `FT` (the frame's time), not `t`. With `t`, motion blur mixes two digits into mush.
- List fast moments in `film.fast=[[from,to]]`; they get three times the blur samples, otherwise fast text shows separate ghosts.

## Making it good

- Something changes about every two seconds, and one thing leads the eye at a time.
- Objects hand over: same place, size and colour before and after a scene change. Check frames on both sides.
- Small text on a 1920 canvas: 30 px or more. A line needs about a second at rest to be read; hold the end card at least a second.
- The cursor arrives before the click and rests a moment. The button reacts on the click frame.
- When the camera zooms, what the viewer should read must stay in frame.
- One opaque panel over text, never a see-through one sliding across it.

## Sound (score.mjs)

It is code: a beat, bass and a melody. Effects only when the user asks for them (`"sfx": true` in `brief.json`; without it `fx.wav` is silent): then one per visible move, at the times used in `motion.js`. Keep that switch when you write your own `score.mjs`. Change the chords, melody and tempo for each film. Aim for about -16 LUFS: `ffmpeg -i mix.wav -af ebur128 -f null -`. It also writes `music.wav` and `fx.wav`.

A real track instead of music in code: `"music": "audio/music.mp3"` in `brief.json`, with `"musicStart": 12.5` to begin 12.5 s into it (also the place to correct a bought version that starts earlier or later than its preview). The starter levels it, lowers it under the voice and fades it out. Keep that block when you write your own `score.mjs`.

## Product-interface films (glass panels, camera moves, cursor)

`examples/ui-reveal/` is a complete 48-second film of this kind (Bybit, 2026-12-22): a scrubbed GSAP timeline, one camera travelling through one world, real backdrop blur, a hand-like cursor, and one object that keeps changing shape. Its parts are joined into `motion.js`. Any `.js` file in the project's `lib/` folder (such as `gsap.min.js`) is put into the page.

- Read a glass panel's backdrop before drawing its shadow, or the panel looks dull.
- Draw glow before the coloured shape. Adding light on top of orange turns it yellow.
- Take all displayed figures from one set of values, and calculate them with `FT`.
- When an object must stay on screen, test its position on every frame instead of looking at samples.
