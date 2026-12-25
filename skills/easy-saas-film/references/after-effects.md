# After Effects version

Made for every film, straight after the HTML film passes its checks, without asking. The HTML film is the plan: same frames, same curves, same coordinates (1280x720 space). Every layer stays editable: real text, vector shapes, normal keyframes.

**New films use the scripts of the starter** (`starter.md`): `ae/make.mjs`, `ae/compare.mjs`, `ae/render.mjs`. They take the name and length from the film and work on Windows and on a Mac. Transitions for 3D cyber films, never for 2D: `cyber-transitions.md` (`ae/transitions.json`, `ae/cuts.mjs`). The files below belong to older films made without the starter.

## Files (older films)
- `kit/ae/lib.jsx`: the library. `scene`-style comps with a "ROOT scale" null, `sh` (shapes), `txt`, `type` (typed title), `card`, `wire`, `mark`, `shot` (camera nulls), `glow`, `kf` (keys with the measured curves), `path`, `blur`, `finish` (motion blur).
- `examples/tallo-ae/scenes.jsx`: 13 finished scenes to copy from. `kit/ae/main.jsx` puts scenes and sound in the master comp; the map of scene names and the frame numbers come from `timing.js`.
- `run.sh` builds, `cmp.sh "18 40 100" out.jpg` puts chosen frames beside the HTML film, `render.sh 4` renders in parallel. For a new film change these in the project's own copy of the kit BEFORE the first build, or it saves over an older film: the folders (`S`, `OUTD`), the file and master comp name (the same in `build.jsx`, `main.jsx`, `run.sh`, `cmp.sh`, `render.sh`) and the number of frames (`N` in `render.sh`).
- `node kit/mix.mjs mix.json --stems DIR` writes the lowered music and a cue list for the master comp.

- `examples/fydblock-ae/`: a dark film with live charts. `price()` makes a price line driven by ONE slider ("Now"): line, dot, light and clock all follow it. `stamp`, `flick`, `logo` are useful elsewhere too.

## Rules
0. Check every sound file is as long as the film before importing it (a cut-short music file once left the last 10 s silent). `mix.mjs --stems` now stops if it is not.
1. **Open After Effects once and leave it open.** Send every build to that window (`AfterFX.exe -r script`, no `-m`, no `app.quit()`, `app.exitAfterLaunchAndEval=false`; end the script by closing and opening the saved project, never with `openInViewer()`: that gave the user "internal verification failure, no current context"). The user dislikes seeing it open and close. Render with `aerender` from a copy.
2. `build.jsx` refuses to run if another project is open. After the user has edited the project, never rebuild it: only add.
3. `-r` does not work with a script path that contains spaces: run from a folder without them.
4. Build in one go (about 25 s), then compare 8 frames at a time, in every scene, including frames in the middle of fast moves.

## Things that went wrong once
- Gaussian Blur repeats edge pixels by default, so soft shadows vanish: set property 3 to 0.
- Letter spacing (tracking) must be a whole number.
- Use the font family the browser really used (`Inter-Bold`, not `Inter28pt-Bold`): widths were 4% off.
- Motion blur on text whose words change shows both words at once: no motion blur on counters and typed titles.
- A camera always looks through the middle of its comp: put the hinge of a 3D flip at the comp's centre.
- Fonts with optical sizes (DM Sans, Inter) get tighter at large sizes in a browser but not in After Effects: titles were 9% too wide. Correct it with tracking (`TRK`).
- A background fill on a line and its shading: use one Fill effect with colour keys on each.
- To change one scene later: build only that comp in the open project, swap it into the master with `replaceSource`, and move the old comp to "Old versions". Render only those frames, join them at a hard cut, then check the frame count and look for repeated frames.
- Several `aerender` at once sometimes refuse a file for a moment: retry.
- Put the build log in the master comp's comment and save last, so the project does not look changed.
- Never nest `? :` without brackets in ExtendScript.
- CSS shadow blur B = Gaussian Blur of about 1.5 x B (in comp pixels). A soft light of size rx = ellipse mask of 1.2 x rx with feather 1.1 x that.

## Why bother: slow moves
In a browser, text and edges snap to whole pixels, so slow moves can tremble (0.48 px in Tallo's number scene). After Effects moves by parts of a pixel (0.01 px). An HTML film rendered at `--scale 4.5` gets to 0.02 px, so shaking alone is no reason to switch: After Effects is for a project the user can edit.
