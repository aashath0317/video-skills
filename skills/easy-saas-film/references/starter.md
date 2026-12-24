# The two starters

`node <skill>/starter/new.mjs <project> [--style=ui | --style=art]` copies a finished, approved sample film with the kit, fonts and After Effects scripts. **Every scene is written once** and drawn by the browser and by After Effects, so the two always match. Keep the renderers, replace the scenes, words, colours, logo and story. Never hand over the sample's story with new names.

| | `--style=ui` (default) | `--style=art` |
|---|---|---|
| For | software shown on screen: tables, cards, chats, people | an idea told with drawings: objects, hands, characters, tools, places |
| Scenes | data in `scenes.js` | code in `ae/scenes.jsx` (plain old JavaScript: `var` and `function` only, no arrow functions, brackets round a nested `? :`) |
| Browser side | `draw.js` | `shim.js` |
| Typeface | DM Sans | Inter |
`--style=combined` is the `ui` film with real 3D objects in four scenes: `combined.md`. With `--blender` Blender draws those objects, `--style=blender` is a film of whole Blender scenes: `blender-look.md`.

Read the sample's scenes before writing your own: they show how a face, a sheet, a cursor, a pencil, a car or a phone is built.

## Order
1. `new.mjs`, then the shot list (`SHOTS.md`), voice, and the scene lengths from the voice.
2. Write 2 or 3 scenes, `node kit/render.mjs film.html frames --scale 1.5`, look, then the rest.
3. Film without sound: `ffmpeg -y -framerate 25 -i frames/%05d.jpg -c:v libx264 -crf 14 -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -colorspace bt709 film_silent.mp4`. Then `mix.json` with `"video":"film_silent.mp4","out":"film.mp4"`, `node kit/mix.mjs mix.json`, and `node kit/mix.mjs mix.json --stems stems`.
4. `node ae/make.mjs` builds `ae/<name>.aep`, `node ae/compare.mjs` shows both versions one above the other, `node ae/render.mjs` makes the final video and checks it. The same commands on Windows and on a Mac.

**Mac:** After Effects has only one window there, so the user must save and quit it before `make.mjs`; it opens and closes by itself there. The first time macOS asks whether this app may control After Effects: the user clicks Allow. **Windows:** After Effects **stays open** with the finished project (the user's rule: "when you open after effects don't close"). A rebuild uses that window; another open project is never touched; with unsaved changes it stops and says so. Never force-stop After Effects.
`make.mjs` refuses to overwrite a project that was changed after it was built: those are the user's edits.

## `scenes.js` (ui)
25 frames a second, 1280 x 720 units. `CUT` holds the film frame of every cut, `S` the scenes: `{id, name, bg:{base,g:[lights]}, shot:{from,to,...}, k:[layers]}`. Frames inside a scene count from 0.
A value is a number, or a track `[[frame, value, curve], ...]` with curve `land launch travel steep lin hold`; positions are `[x,y]`, colours can be tracks too.

| Helper | Makes |
|---|---|
| `G(name,p,layers,o)` | a group that moves its children |
| `K(name,w,h,p,layers,o)` | a card with its own box (a comp in After Effects); can fade, clip (`clip:1`); `S` = sharpness when it is shown large |
| `R(name,x,y,w,h,radius,fill,o)` `E(name,x,y,r,fill,o)` `P(name,path,o)` | box, circle, svg path (`M L C Z`, absolute) |
| `X(words,x,y,size,o)` | text: `w` weight, `c` colour, `al` l c r, `ty:[from,letters per frame]` types it, `vals:[[frame,"text"],...]` changes it |
| `TT(words,y,size,first,t0,rate,o)` | a title that types on |
| `{t:"logo",p,z}` | the logo from `LOGO`, width `z` |
Options for all: `s` scale, `r` turn, `o` opacity, `a` first frame, `z` last frame (`z2` for text), `path:[[frame,x,y],...]` for a cursor, `sh` soft shadow, `st`/`sw` line, `tr` how much of a line is drawn. Ready parts to reuse: `FACE`, `CUR`, `BTN`, `TICK`, `PAPER`, `SHEET`.

## `ae/scenes.jsx` (art)
`TIMES` holds the length and the first frame of every scene; `SCN.<id>=function(d){...return X}` builds one. `sh` shapes, `txt` text, `words` words that arrive one by one, `nul` a control, `add` a comp, `pos sc rot op kf` keys, `path` a smooth route, `blur glow shadow shot`, `chars` letter by letter, `osc` steady swinging, `matte` cut-out, `ride` a thing on the end of a line, `follow` a pencil that draws lines, `person`, `cursor`.
