---
name: html-to-ae-video
description: The film engine behind mgd. It builds a 3D film as an offline HTML animation and rebuilds it as an editable After Effects project with real GLB models and a matching environment light. For a new video load mgd instead, which asks "2D, 3D or Combined?" and sends 2D and Combined to easy-saas-film. Use this skill directly only when it is named, when an HTML or code animation has to be converted to After Effects, for GLB models or environment lighting in After Effects, or for changes to a film that was made with it (Nilo, Google Translate, 3D or flat 2D).
---

# Ask 3D or 2D, make the HTML film, then After Effects

The user set this order. They choose the look first; then everything is made in one go, and they get the video together with the After Effects project, because changing things there is the quickest for them (2026-12-22: "build everything after effects with video, then we can change via after effects"). The film still comes first in the work: it decides everything, and the After Effects version has to match it.

```
FIRST: ask "2D, 3D or Combined?" (skip only when their message already says which). New 2D or Combined video, or 3D "with Blender" -> load the skill easy-saas-film instead
Stage 1: HTML film in that look -> film.mp4 -> check it yourself, fix it, go straight on
Stage 2 (same turn):   3D -> GLB models + environment light      2D -> shape and text layers
                       -> editable .aep -> compare with film.mp4 -> deliver video and project together
Changes: in the After Effects project (ae-edit), not in the HTML film
```

| | 3D | 2D |
|---|---|---|
| The film shows | solid objects with soft light that turn in space | flat vector shapes with soft shadows, like a SaaS video |
| Turning over | a real turn | a flat flip: thin in the middle, then open as the next thing |
| After Effects | every object is a GLB model, lit only by the environment light calculated from the film (`light.json`); words are live 3D text layers on the models | every object is a shape layer, every word a text layer, logos are vector files; no 3D layers |
| Never | PNG sequences of the objects | PNG sequences, GLB models, 3D-looking pictures |

No PNG sequences in either look: the user rejected them, because objects in a picture sequence cannot be edited. `ae-build` stops when `scenes.jsx` breaks this. If something seems to need footage (hundreds of particles), draw fewer as real layers, or ask the user before using `--allow-footage`.

Do not stop between the stages and do not ask for approval in between, unless the user asks to see the film first. That puts the quality check on you: nobody else sees the film before After Effects.

**With `mgd` installed next to this skill, work through `mgd`** (its `references/film.md`): its `build.py` starts the project, makes the voice, times the words, runs the scripts below and checks the result. This skill also works without it.

Tools are in `scripts/` (Node 22+, Chrome, FFmpeg; After Effects 2025+ for stage 2; Blender 5 only for models made in Blender). `S` below is this skill's folder and `P` the project folder. Put `P` in the user's working folder, not in a temp folder.

## Stage 1: the HTML film

1. **Settle the look and the subject.** Ask "2D, 3D or Combined?" with one line on what each looks like, and which you would pick for this subject. In the same message ask for the subject if it is missing, and 16:9 or 9:16. Do not start, and do not guess the look, before they answer. For the rest choose sensible defaults and say what you chose.
2. **Find the idea.** Pick one shape that travels through every scene and changes role (in Nilo: badge, switch, character, zero, letter "o"). It ties the film together and makes cuts unnecessary. Write the scenes as a short time table in the chat, then carry on.
3. `node S/scripts/new.mjs P --look=3d` or `--look=2d` copies a small working film in that look. Replace its scenes; keep its structure:
   - `brief.json` look, size, fps, length, colours. `motion.js` scenes. `score.mjs` music and effects. Only for 3D: `light.json` studio light, `models.mjs` 3D objects, and `blender/*.py` only when the user asks for Blender or has a model file (`references/blender.md`).
   - Read `references/html-film.md` before writing scenes: the drawing functions, the curve letters, and the rules that make stage 2 possible.
4. `node S/scripts/build.mjs P`, then `node S/scripts/render.mjs P --sheet=0.3,1,1.7` and **look at the sheet**. Check the frames around every handover too, not only the resting frames. Fix, repeat.
5. `node S/scripts/render.mjs P` makes `film.mp4`. Check its length and look at the frames around every change. With `mgd`: `build.py check` must be within its limits. Fix it now; after stage 2 every fix costs more. Then go straight on.

## Stage 2: After Effects

1. Read `references/after-effects.md` (layers, library, traps), then `references/glb-and-light.md` for 3D or `references/flat-2d.md` for 2D.
2. `node S/scripts/export.mjs P` writes the film's texts and 3D poses to `ae/data.json`.
3. Write `P/ae/scenes.jsx`: the same scenes with the same times, numbers and curve letters as `motion.js`. Everything is a real layer. 3D: `glb()` layers in a `comp3d()`, words on them with `stick3d()`. 2D: the helpers in `assets/ae-flat.jsx`.
4. `node S/scripts/ae-build.mjs P` builds the project in a second After Effects window, so a project the user has open is never touched. It refuses to overwrite a project that changed since it was built: that may be the user's work, so ask before using `--replace`.
5. `node S/scripts/ae-render.mjs P --sample=10` puts After Effects frames above film frames and prints how well they match. Look at the picture. In 3D, measure colours with `node S/scripts/probe.mjs P 1.5 x,y x,y`, tune `light.json` or the model, then rebuild. Measure rather than judge by eye: the first Nilo 3D test was rejected because its light only looked fine to Claude.
6. `node S/scripts/ae-render.mjs P` renders the full film (3D: four parts, two at a time, about 11 minutes for 20 s). After Effects can write black frames and report success when the graphics card is overloaded; the script checks for them and renders that part again. Still compare the whole film, not only samples. Send the MP4 and the `.aep`, with a small table of what to edit where, and anything that differs from the film.

## Long renders: live progress

**Every long render is shown live.** The user wants to watch the real progress of the longest task, every time Blender or After Effects renders.
1. Before the render: `node S/scripts/progress.mjs` starts one page for all films on this computer, http://localhost:47800. Start it first, then open that address in the app's browser pane (`preview_start` with the url, `tabs_select` if it is already open). No browser pane in this app: `node S/scripts/progress.mjs --open` shows it in the normal browser.
2. Start the render in the background. `ae-render.mjs` (the full film) report to the page by themselves: percent, pictures done, time left, speed and the newest Blender picture. The page shows every film that renders at the same time, one card each with **Pause** and **Continue** (of one film the job that needs the longest), never samples or tries. A film that the user has paused on the page is **not stuck**: never stop it, start it again or report it as an error. `node S/scripts/progress.mjs list` shows every render and says "PAUSED BY THE USER". Wait, or do other work, until they press Continue.
3. Any other render (your own Blender script, an older project): start `node S/scripts/progress.mjs watch <folder of the pictures> --total=<pictures in the whole film> --film="Name"` in the background next to it. It only reads. One total for the whole film, not one per scene. It also counts the `.avi` parts of After Effects.
4. Do not repeat the numbers in the chat every minute; say once that the page is open and when it should be ready. "No new picture for ..." on the page means waiting or stuck: look at it.

## Changes: in the After Effects project

After delivery the `.aep` belongs to the user. Change requests are made inside that file, never by rebuilding it, so everything they edited themselves stays.

1. `node S/scripts/ae-edit.mjs P --list` shows the comps, `--list="MAIN"` the layers of one comp with their times and words.
2. Write only the change as a small script, for example `ae/changes/01-title.jsx`: `say("EDIT Text box","Question","Where is the exit?")` for words, `L("MAIN","Title - your")` for a layer, and the helpers of `ae-lib.jsx` (`K`, `SPR`, `pos`, `scl`, `fillC` ...).
3. `node S/scripts/ae-edit.mjs P ae/changes/01-title.jsx` makes it. It stops when the user has that project open (ask them to save and close it), keeps a copy in `ae/backups/`, checks every expression, and changes nothing when something fails.
4. `ae-render.mjs P --sample=40` and look, then the whole video. The changed moments now differ from `film.mp4`: that is the change, not a fault.

Go back to the HTML film only for a different story or look, and say that this means a new After Effects build.

## What the user cares about

- One hero object that is on screen the whole time and turns into the next thing, with a lot of the picture moving (at least 3 % in a typical frame, under 10 % still frames). The Google Translate film was approved for this after a slide-like version was rejected.
- "2D" means flat vector shapes. A 3D-looking object saved as pictures is not 2D.
- In 3D, the soft clay light of the HTML film. Stock After Effects lights look hard and flat beside it, so always use the matched environment light.
- Plain words. Report what was made, what was checked and what was not.
- `examples/one-cell/` is the 3D film the user picked over a richer-looking one (2026-12-23), with an invented brand: 20.8 s, 10 % of the picture moving, one cell carries the story. **Start a new 3D film from it:** rigs and faces in `motion.js`, the same numbers in After Effects through `film.values`, and `ae/scenes.jsx` that builds any film made this way. Put your voice clips in `audio/vo/` and `"voice": {"L1": 0.35}` in `brief.json`.
- `examples/google-translate/` is the approved film (2026-12-22): `motion.js` and `models.mjs` are its 3D look, `scenes-flat.jsx` is its 2D After Effects version. It was written before `faceOn()`, `G.letters()` and `ae-flat.jsx` existed and has its own copies of them. Its full GLB build (2026-12-22, 1,176 frames compared, median 31 dB) is `scenes-glb.jsx` with `models-glb.mjs`; `rig.js` writes every object's pose per frame from the film.
