# The flat 2D look

Vector shapes, soft shadows, big type: a SaaS video, not a 3D film with the light removed.

## In the HTML film

No `models.mjs`, no `light.json`. Draw with `box`, `circle`, paths on `c`, `text`, `words` and `shadow(.26,44,100,()=>...)`.

- **Turning over:** `c.scale(squash(t,a,b),1)` (or `1,squash(...)` for a turn the other way) and swap the colour and words at the middle of `a..b`. Lift the card a little during the turn.
- **Depth without 3D:** layers that overlap, soft shadows, size, a slow pattern behind. Give each object a gentle movement of its own, so nothing stands still while it is read.
- **Shape changes** are easy here: the same rectangle grows, shrinks and rounds into a card, a circle, a bubble, a phone.

## In After Effects (`assets/ae-flat.jsx`)

Each object is a stack: **control** (null with the keys) > **float** (gentle movement) > **flip** (turning over) > shape and words.

| Use | Call |
|---|---|
| Null in the stack | `n=nul(c,'Card - control',x,y)`, `f=nul(c,'Card - float',0,0);kid(f,n,0,0);floating(f,12,9)` |
| Shape | `l=plate(c,'Card - shape',f,w,h,radius,'sun')`; keys on `plateSize(l)`, `plateRound(l)`, `plateFill(l)` |
| Shadow | `soft(l,.26,44,100)` |
| Turning over | `flipK(f,[[1.5,2.2],[4,4.7,'y']])`, matches `squash()` |
| Words | `F1=card('EDIT Card front',w,h)`, text inside, then `onto(M,F1,f,'Card - words',from,to)` |

- Put the words of every object in a comp whose name starts with `EDIT`, so the user finds them at once. For very large close-ups build that comp 1.5 times larger and scale the layer back.
- A see-through part (a phone screen) is a comp with a shape as alpha matte.
- Logos: use the real vector file. An SVG becomes a PDF with the browser (`page.pdf`), and After Effects reads that as vector.

## Traps

- Gaussian Blur on a shape layer is cut to a square. For a soft glow use a solid with a feathered mask.
- Rectangle roundness is the radius, not the diameter.
- Letter spacing must be a whole number.
- `setParentWithJump` on a null that is scaled to 0 at that moment is fine; `l.parent=` is not, because it tries to compensate.
- Japanese needs its font loaded in Windows before After Effects starts, or it falls back to MS Gothic without an error dialog.
