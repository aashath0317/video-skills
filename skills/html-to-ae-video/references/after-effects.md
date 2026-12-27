# Rebuilding in After Effects

`ae/scenes.jsx` defines `BUILD(MAIN)` and one function per scene. All comps use the film's own time, so 5 s is 5 s everywhere. Layers are added bottom to top. See `assets/starter/ae/scenes.jsx`.

## Library (assets/ae-lib.jsx)

| Use | Call |
|---|---|
| Comp | `comp(name,FO.scenes)` or `FO.parts`; place with `use(c,other)` |
| Text from the film | `T(c,'id','Layer name')`, then `words(l,start,step,size)` for rising letters |
| Shapes | `l=shp(c,name,x,y)`; `rect(l,'Box',w,h,r,{fill:'accent'})`, `ell(...)`, `pth(...)`, `{stroke:'ink',w:8}` |
| Keys | `K(pos(l),[[t,v],[t2,v2,'E']])`; the letter describes the move arriving at that key: E, O, S, I (slow then fast), L, H |
| Spring | `SPR(prop,[[t,v],[t2,v2]])`: bounce follows the first two keys; more keys may follow |
| Arc | `ARC(pos(l),height)` on the last two keys |
| Properties | `pos scl rot opa anc`, `rSize eSize fillC gpos`, `sl(l,'Slider')` |
| Groups | `n=nul(c,name,x,y,ax,ay)`, `par(child,n,x,y)` where x,y is in the parent's space |
| In and out | `span(l,from,to)` |
| Numbers | `counter(l)` then `K(sl(l,'Amount'),...)` |
| Extras | `glow() shadow() tint() solid()` |
| Flat 2D objects | `assets/ae-flat.jsx`: `plate soft kid onto card flipK floating`, see `flat-2d.md` |
| Words on a GLB | `stick3d(T(c3,'id'),model,w,h,z)` |
| 3D | `c3=comp3d(name)`, `l=glb(c3,'cup','accent')`, `bake(l,'cup',0,DUR)` or `setPose()` with keys, `place3d(scene,c3)` |

Name layers so a designer understands them. Put controls on nulls. Prefer a few keys with curves or a small expression to baked keys. Baking is right when a motion is complex and other layers follow it; tell the user which layers are baked.

## Traps, each of which happened

- ExtendScript reads nested `a?b:c?d:e` wrongly without an error. Write `a?b:(c?d:e)`. `ae-build` warns about it.
- After adding a property to a group, earlier references are dead. Fetch them again by name (the library does).
- 3D model layers take no effects, not even sliders, and have no motion blur. `place3d` adds blur on the comp around them; controls go on a null.
- Fading a 3D model with opacity turns it grey. Swap to another colour's GLB, or fade the comp.
- Cube and sphere meshes cannot be made by script before version 26.3.
- Text expressions under motion blur are read between frames; `counter()` handles it.
- Layers on a parent inherit its movement but not its opacity.
- Scripts here may not write files. A build that fails saves its message inside `<name> - failed build.aep`, and `ae-build` prints it. The project of the last good build is not touched.
- In data from the film, object movement counts in frames, but the times of grounds and words are seconds.
- A colour name that is missing in `brief.json` stops the build and is named. `white` and `black` are always there.
- `aerender` needs full paths. H.264 straight from After Effects can fail, so the tool renders lossless parts and encodes with FFmpeg.
- Fonts: the static `Inter18pt` family matches the film's font. For another font put `font.woff2` in the project, set `"aeFont"` in brief.json to its PostScript name before the dash, and check the build prints no FONT MISSING. A typeface with a single file works too: copy its .ttf as `font.woff2` and use that one weight everywhere.

## Reading the comparison

30 dB and above is very close. 25 to 30 is usually fine grain, soft edges or highlights. Under 20 on a resting frame means something is wrong; during fast moves or changing digits one frame of difference is enough to cause it. Always look at `compare.jpg` as well.
