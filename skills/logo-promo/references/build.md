# Build: scenes.js

One list, drawn in the browser (`draw.js`) and in After Effects (`ae/scenes.jsx`). Change only `scenes.js`. Space 1280 x 720, y goes down, times in frames.

`FILM` name and fonts, `LEN` frames, `GROUND` a colour or a colour track, `AT=[middle x, middle y, width]` the place of the finished logo, `K` the list. Later in the list = on top.

| Thing | Fields |
|---|---|
| `{t:"g"}` group | `k:[...]`. Its origin is 0,0 of its children: put the foot of a thing there, then it squashes on the ground |
| `{t:"r"}` box | `wh:[w,h]`, `q` corner. Drawn around its middle |
| `{t:"e"}` oval | `rr:[rx,ry]` |
| `{t:"p"}` outline | `d`; line: `st`, `sw`, `butt`, drawn from `t0` to `tr` (0 to 1), one line per item |
| `{t:"m"}` shown only where | `k:` what is seen, `by:` what shows it, `box:[x,y,w,h]` around both |
| `{t:"x"}` words | `str`, `size`, `w`, `c`, `al` |

All: `n` name (the layer name in After Effects: say what it is), `p` place, `s` size (number or `[sx,sy]`), `r` turn, `o` see-through, `a` first frame, `z` the frame where it is gone, `f` fill, `b` soft edge (a fixed blur, for light, shade, shadow and the edge of a mask; it grows with the camera in both renderers; shapes only, not groups).
**A track** is `[[frame,value,"curve"],...]` and works for p, s, r, o, wh, q, rr, d, f, st, sw, tr, t0. Curves: `land` arrives, `launch` leaves, `travel`, `steep`, `flow` changes, `fall`, `rise`, `sinIn`, `sinOut`, `lin`, `hold`. Outlines (`d`): `flow` or `hold`; `lin` on every key for a jointed model with a key on every frame (`examples/jointed-book.js`). Colours only `lin` or `hold`.
Two properties that belong together (a bar's height and its middle) get the same frames and curves, or it slides off its foot.

## The logo
`tools/logo.mjs` writes `logo.js`: `LOGO.parts[i]` with `x y w h` (middle and size), `f`, `d` drawn around its middle. `part(i)` draws it at its true place; `LX() LY() LK()` turn logo units into film units. **The last seconds must be drawn with `part()`** or with a box that has exactly the size of the part.

## A letter grows out of its stem
```js
{t:"g",z:138,p:xs([[96,x,"flow"],[109,stemX]],G),k:[bar(...)]},                  // the object slides to the place of the stem and gets its width and height
{t:"m",a:108,z:138,box:[...],k:[part(0)],by:[{t:"g",p:[LX(L.x),LY(L.y)],s:LK(),k:[   // the real letter, shown by thick strokes that run along it
  {t:"p",d:"M-25 -39.6L4 -39.6C33 -39.6 33 -.7 4 -.7L-25 -.7",st:"#fff",sw:30,butt:1,tr:[[108,0,"flow"],[120,1]]}]}]},
{t:"g",a:138,k:[part(0)]}                                                        // then the real letter alone
```
Strokes follow the middle of the letter's arms and are about 1.6 times as thick as them. Handwriting: one stroke along the writing, same method.

## Order of work
```bash
node <skill>/starter/new.mjs <project> logo.svg          # project, kit, logo parts
node kit/render.mjs film.html frames --scale 1 --jobs 5   # quick look; then a sheet: every 4th frame, 9 in a row, and close-ups of every change
node check.mjs                                           # 0 LOOK, or say why
node kit/render.mjs film.html frames --scale 1.5 --jobs 5 && node kit/encode.mjs frames film_silent.mp4
node kit/mix.mjs mix.json --stems stems                  # {"video":"film_silent.mp4","out":"film.mp4","len":LEN,"voice":[],"music":{"file":"audio/music.wav","gain":-3}}
node ae/make.mjs && node ae/compare.mjs --step 7 && node ae/render.mjs
```
Long renders are shown live as in `easy-saas-film` ("Long renders"). Its folder must sit next to this skill: the renderer, sound and After Effects scripts come from there. After Effects is built as ONE composition with named layers; letters that grow have two small compositions each.

## Faults already made once
- See-through (`o`) on a group is not handed on in After Effects; keys out of time order draw wrongly there without a word. `check.mjs` reports both.
- Blender letters from a font: join the overlapping parts of the outline first (or holes appear), and keep the bevel narrower than the thinnest serif.
- After Effects cannot be given gradient colours by a script: shade with soft shapes (`b`) inside an `m`.
- Metal that squashed like rubber: `hit(f,.2)`.
- The action was half as large as in good examples: check the tallest moment against 60 %.
- Half a second of empty ground at the start.
- `z` is the end frame, `size` is the size of words.
- After Effects wrote half-black pictures without an error when memory was short. `ae/render.mjs` finds them and repeats that part one picture at a time: read its last lines, and "LOOK" there means look. "freeze" at the end is the logo standing still, as wanted.
