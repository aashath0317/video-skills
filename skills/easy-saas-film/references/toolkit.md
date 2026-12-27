# Toolkit

Copy `kit/` next to your film. Needs Node 22+, Chrome or Edge, and ffmpeg. Everything is drawn from the frame number, so the preview in a browser (open the HTML, space = play, arrows = one frame) is exactly what gets rendered.

```html
<!doctype html><meta charset="utf8"><body><script src="kit/film.js"></script><script src="kit/parts.js"></script><script>
Object.assign(F.theme,{brand:"#0f8f6b",tint:"#a8e3cf"});
F.film({len:250,font:"Inter,sans-serif",audio:"final.wav",scenes:[
 {id:"hook",from:0,draw:(n,dur,abs)=>{F.glow("#f5f8f7",[{x:.5,y:0,rx:.4,ry:.5,c:"#c9efe2"}]);
   return F.shot(n,dur,P.type(n,"Every number checked",{first:5,t0:12,rate:.6}))}},
 {id:"next",from:110,images:["room.jpg"],draw:(n,dur)=>"..."}]});
</script>
```
`n` = frame inside the scene, `dur` = its length, `abs` = frame in the film. Stage is always 1280x720 units. Call `F.glow` first in every scene: it paints the background. List pictures in `images` so they are loaded before drawing.

```
node kit/render.mjs film.html frames --scale 1.5        1920x1080 (scale 3 = 4K), --from --to --step --jobs
node kit/render.mjs film.html frames --list 40,516-580   draws only these frames again, into the same folder
node kit/encode.mjs frames film.mp4                      always this, not plain ffmpeg: it sets the colour range right
node kit/keys.mjs                                        a second: finds what After Effects would stop on (two keys on one frame, names, too modern code). After every change of the scenes
node kit/final.mjs film.html "Name.mp4" [--mb 46]        THE FINAL VIDEO of a 2D film: motion blur, sound of film.mp4, size limit. For changes: only after the user's OK in After Effects
node kit/size.mjs in.mp4 out.mp4 46                      any finished video, at most 46 MB
node kit/check.mjs film.html frames                      then kit/sheet.mjs, kit/mix.mjs
node kit/look.mjs frames out.jpg 45 118 170 215          chosen frames, large, two per row
<python> kit/levels.py                                  voice against music and effects, line by line, with the user's standard
node kit/voice.mjs / node kit/sfx.mjs                    voice and effects with ElevenLabs (credits; both have --dry)
<python> kit/effects.py look | get                       sound effects: check and download the raw sounds; sfx.py (from kit/effects-example.py) places, levels and mixes them (references/effects.md)
```

**Final video: `final.mjs`.** It measures how far things move in every frame, draws up to 32 pictures for a fast frame and averages them (shutter 90 degrees, as in After Effects), and keeps lamps and new words sharp at the moment they switch. 1,400 frames took 4 to 8 minutes. Finished seconds stay in `final/`: after a change only the changed ones are drawn again, so just run it once more. It needs `film.mp4` (from `mix.mjs`) for the sound. Without motion blur the film looks cheap: never deliver `frames/` as they are.

Chrome puts level letters on whole pixels, so words trembled in slow moves (0.5 to 0.8 px). `film.js` now turns them by 0.04 degrees while rendering, which nobody sees: 0.1 px. Place moving things with `F.at`, `F.cam` or a transform, never by animating `left`/`top`.

For 50 fps use `--step .5` and `encode.mjs --fps 50`.

Fonts: use one that is installed (check first; Inter, Segoe UI, Arial), or load a font file with `@font-face`. For code: Cascadia Mono, Consolas, Menlo.

## film.js
| Call | What |
|---|---|
| `F.land/launch/travel/steep/lin(n,t0,len,a,b)` | value from a to b on a measured curve |
| `F.path(n,[[f,x,y..],..])` | smooth path through keys, no overshoot |
| `F.shot(n,dur,html,{from,to,dx,dy,drift})` | standard scene camera: lands, drifts, launches into the cut. Growing cut: from .9 to 1.15. Shrinking: from 1.12 to .86. Slide left: dx:[90,-140] |
| `F.cam(html,{s,x,y,dx,dy,blur})` | free camera, zoom centre x,y |
| `F.tilt(html,{x,y,rx,ry,s})` | flat panel in space; put 0,0 at the panel's middle. rx + = bottom towards you |
| `F.at(x,y,html,{s,o,blur,rot,ax,ay})` / `F.box(x,y,w,h,css,html)` | place by centre / by corner |
| `F.glow(base,[{x,y,rx,ry,c,a}])` / `F.dots(o)` | background / dot grid |
| `F.mixc(a,b,t)`, `F.alpha(c,a)`, `F.rnd(seed)`, `F.textW(t,size,weight,ls)` | helpers |

## parts.js
| Call | What |
|---|---|
| `P.type(n,txt,{first,t0,rate,x,y,size})` | typed title; `first` letters already there at the cut |
| `P.band(n,txt,{out,shine})` | colour band writes the text, can wipe it away |
| `P.words(n,[[f,"word"],..],{fade})` | words arrive blurred; fade dims old ones |
| `P.giant(n,word,[[f,"rest"]],{hold})` | huge word drops into a line |
| `P.flick(n,[[f,"headline"],..],{y})` | same picture, new headline |
| `P.tintCard(n,t0,x,y,w,h,html,{tint,len})` | card arrives as brand slab, colours fill in |
| `P.pill(n,t0,x,y,word,{ok,label,side,dark,out})`, `P.mark(r,p,ok)` | status pill, tick or cross |
| `P.cursor(n,[[f,x,y],..],{tag,photo,flip,clicks,out})` | arrow, name tag, or person |
| `P.orbit(n,[{x,y,html}],{out,outLen})` | cards on a wheel, stay upright |
| `P.wire(n,t0,len,"M..",{color})`, `P.along(d,p)` | growing line; a point on it, for a camera or ball |
| `P.tiles(n,[{x,y,w,h,html}],{gap,t0})` | empty slots fill one by one |
| `P.people(n,[{x,y,r,t,photo}])` | ring, dot, face |
| `P.hl(n,t0,{dark})` | highlight that lands and drains, inside an item; `dark:true` on dark UI |
| `P.button(n,txt,{click,after,done})` | real press |
| `P.count`, `P.bar`, `P.ring` | numbers and progress |
| `P.photo(n,dur,src,{dir})` | picture in a rounded frame |
| `P.wash(html,t)` / `P.lights(t)` | colour flood / lights out |
| `P.end(n,{logo,line,button,url,swap})` | end card |

**Carrier through a cut:** `const thru=abs=>F.travel(abs,373,42);` then use `thru(abs)` for its place and size in both scenes (cut at 399). See `examples/tallo/film.html`, scenes `meet` and `connect`. Dark, no voice: `examples/lockstep/`.

These are starting points. Every film needs 3 to 6 pictures of its own: write them as small functions of `n` in the film file. Mix parts; do not show each one off.
