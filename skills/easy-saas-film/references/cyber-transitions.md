# Cyber transitions: spin zoom, lens zoom with shake, glitch strips

The user asked for them (2026-12-25) after a dark "cyber technology" trailer template and saw them on the Ledger film. Rebuilt with own values from effects that After Effects brings along: never copy a template's files or presets into a film or into this skill.

**Only for 3D cyber films made with Blender (`new.mjs <project> --style=blender`)**: blockchain, crypto, security, AI, data. The user's rule (2026-12-25): "Don't add 2D, add only 3D and cyber only". So never in 2D, illustrated or Combined films, and not in light 3D product films: there the change is carried by the picture (`motion.md`). Only this starter brings the two files (`ae/transitions.jsx`, `ae/cuts.mjs`).

They exist only in After Effects, as adjustment layers on top of the MASTER ("Cut 85 spin zoom before", ...), so each one can be switched off or changed there. The browser film keeps its plain cuts; render and compare leave those frames out of the match.

## Switch them on: `ae/transitions.json`, before `node ae/make.mjs`
```json
[{"to":2,"kind":"spin","dir":"in","from":[0.3,0.55],"at":[0.36,0.42]},
 {"to":3,"kind":"strips","dir":"left","enter":0.25},
 {"to":4,"kind":"lens","dir":"out","at":[0.31,0.4]},
 {"to":6,"kind":"lens","dir":"in","twist":1}]
```
| Field | Meaning |
|---|---|
| `to` | number of the scene that comes in. (or `"f"`: the frame of the cut) |
| `kind` | `spin` whole picture turns while it zooms; `lens` zoom with a bent lens and shake; `strips` slides sideways or up in broken bands |
| `dir` | spin, lens: `in` or `out`. strips: `left` `right` `up` `down`, the way the picture moves |
| `from`, `at` | where the zoom aims before and after the cut, as parts of width and height |
| `twist` | `1`: the lens zoom also turns |
| `enter` | strips: how far away the new scene starts (0.38). A scene that itself comes in from that side: 0.04 to 0.25 |
| `big` | zoom out: how large the new scene starts (340). About 190 when a white screen would fill the picture |
| `power` | 1. Up to 1.5 for the one strongest moment |

They start 8 to 11 frames before the cut and have landed about 20 after it (the lens settles until 30), so the sentence must end about 8 frames before the cut and scenes need at least 45 frames.

## Choosing
1. Look at the frames around every cut first. **Follow the way the camera already moves:** it pushes in: `in`; it pulls back: `out`; it travels to the right: strips `left`; something is lifted away: strips `up`.
2. **Leave a cut alone when one object carries straight through it.** That link is stronger than any effect. In Ledger 9 of 12 cuts got one, 3 stayed.
3. Mix the kinds, never the same one twice in a row; `spin` once, `power` once, where the story turns.
4. **Aim at the object**, best at an opening or a light: through the ring of a key, into a chip, into a lit empty slot. Aimed at an empty dark place the picture is black for a moment; aimed at a white screen it flashes.

## Check
`node ae/make.mjs`, then `node ae/cuts.mjs` (or `node ae/cuts.mjs 2,5`): one strip per cut in `ae/cuts/`, about 45 s each. Look at every strip: black or white moments, mirrored edges still there after the landing, a title torn while it is being read. Correct `transitions.json`, build again, then `node ae/render.mjs`.
No sounds are added: the user adds effects, unless they ask for them in that film.

## Faults already made once
- Three renders at once filled the memory. The render now uses two parts when there are transitions; never start others beside it.
- After Effects sometimes hangs while it starts. `part()` ends it after 70 s without a picture and tries again.
- Effects are addressed by their English names: After Effects must run in English.
