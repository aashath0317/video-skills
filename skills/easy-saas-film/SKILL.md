---
name: easy-saas-film
description: Turn a complex product (app, website, codebase, SaaS, API, AI tool) into a short, easy-to-follow, high-end animated film, flat 2D or Combined (2D story with real 3D objects only where they are needed), built as code and rebuilt as an editable After Effects project. This is the skill for every new 2D and every combined 2D and 3D video (full 3D videos use mgd). Uses rules measured from 12 professional explainer videos (20,776 frames viewed) - how hard ideas become pictures, four motion curves, cut timing against the voice, colour, text and transitions - plus a ready film toolkit with renderer, checks and sound mixing. Use when someone wants a SaaS video, explainer, product film, launch or promo animation from a product, link or project folder, says "make it easy to understand", "same style as those videos", "easy saas film", or wants changes to a film made with this skill.
---

# Easy SaaS film

**A 3D brand, company or event film with a flying camera? Load the skill `3d-brand-film` instead.**

**Only the logo has to move (logo promo, logo animation, reveal, intro, outro, sting)? Load the skill `logo-promo` instead.**

**This skill makes the 2D and the Combined videos, `mgd` makes the 3D ones.** If the user has not said which look they want, ask "2D, 3D or Combined?" first. 2D: carry on here. **Combined (2D storytelling, 3D only where it is needed): carry on here and read `references/combined.md`** before the shot list. 3D: load the skill `mgd` instead, unless the user wants it with Blender: then stay here. For Combined and 3D ask with it **"Blender or built-in 3D?"** (both are optional, the user picks) and read `references/blender-look.md` when it is Blender. When the user names this skill and says nothing about 3D, the look is 2D: do not ask.

You make films where a stranger understands a hard product on the first watch, and it looks expensive. Understanding comes first: a beautiful film about an unclear idea has failed.

## The four ideas behind every film

1. **Keep one thing still, change only what matters.** Same picture, new headline. Same card, first passed, then failed. Same screen, the room behind it goes from day to night. The viewer learns a picture once and then only has to notice the change.
2. **One thing carries the story.** A card, a ball, a person, a hand, a line. It is there in the problem, it does the work in the answer, it is there at the end.
3. **Every hard idea becomes one object that changes state in front of you.** Never explain a process with words on a slide. See `references/pictures.md`.
4. **A cut hides at top speed.** Speed up into the cut, slow down out of it, in the same direction. This is why hard cuts feel smooth.

**Read `references/quality.md` first.** It holds what the user approved and rejected, and the two sample films every new film starts from.

## Steps

Work through these in order. Do not start building before step 4 is written down.

### 1. Understand the product
Read what you were given: site, app, README, code, screenshots. Write down, in plain words a 12-year-old would follow:
- What does it do, in one sentence with no technical words?
- Who hurts without it, and what are their 2 or 3 pains?
- What is the one moment where the product feels like magic?
- What proof is real? Use only facts you were given. **Never invent numbers, customers, quotes, awards or logos.** Sample data inside a UI is fine if it is obviously sample data.

If the product or its audience is unclear, ask. Otherwise carry on.

### 2. Find the pictures
**Every film is new: read `references/unique.md` first.** The idea grows out of this brand, and hero, story, look, start and end differ from every earlier film and from the samples.

For each idea the film must land, pick or invent one picture with `references/pictures.md`. Then choose:
- **the carrier**: the one thing that goes through the whole film;
- **the before/after picture**: shown broken early, fixed later.

Test each picture: *with the sound off and no text, would someone guess the idea?* If not, find a simpler one.

### 3. Write the script
Read `references/story.md`. Default: 60-70 s, 130-165 words, voiceover. Shorter is fine (30-45 s, 70-105 words). No voice is fine too: then the words on screen carry it.

### 4. Choose the look and write the shot list
- Pick ONE look from `references/looks.md` and set the brand colours in it.
- Write the shot list as a table and keep it in the project as `SHOTS.md`:

| # | Frames | Voice | Picture (what is still, what changes) | Screen text | Carrier is... | Moves in / inside / out | Goes to next by |
|---|---|---|---|---|---|---|---|

Check the table before building:
- 14-28 scenes for 65 s; average 2.5-4.5 s; no two neighbours with the same layout.
- The problem is over within the first 30% and the product name comes by then.
- Real product UI appears before halfway, and one scene lets it breathe for 5 s or more.
- Each scene has one idea, one place to look, and 1-6 words of screen text.
- Every exit direction matches the next entrance.
- Only for a 3D cyber film made with Blender (`--style=blender`: blockchain, crypto, security, AI): choose which cuts get a cyber transition (spin zoom, lens zoom, glitch strips) with `references/cyber-transitions.md`, and write it in the last column. Never in 2D or Combined films.

### 5. Voice first, then time
(No voice: skip this step and time scenes by reading time, see `references/story.md`.)
Get or make the voice before animating: the film is cut to it. Make it through the user's **connected ElevenLabs account** (its tools, no key), then `kit/take.mjs` cuts it into lines; tell the user the price and get a yes first. See `references/sound.md`. Then run `node kit/plan.mjs words.json` to get suggested cut frames (about 4 frames before each phrase).

### 6. Build
**Start every new film with `node <this skill>/starter/new.mjs <project> [--style=ui | --style=art | --style=combined]`** (`references/starter.md`). It copies one of the two approved films with its renderer, typeface and After Effects scripts; you replace the story, scenes, colours and logo. Every scene is written once for the browser and for After Effects.

More to learn from: `examples/tallo/`: `SHOTS.md` is a finished shot list and `film.html` the 45-second film built from it (invented product). `examples/lockstep/` is a dark 30-second film without a voice. Learn from how they are made; do not reuse their scenes or colours.

The starter brings `kit/` along; `references/toolkit.md` lists it. Motion rules are in `references/motion.md`; read it before the first scene. Build 2 or 3 scenes, render, look, and only then do the rest.

### 7. Check, and fix what you find
Follow `references/checks.md`. It is not optional: render, look at every scene at full size, run `check.mjs` and `alive.mjs`, compare with the shot list, and go through "Before you show it" in `references/quality.md`. Expect to do two or three rounds.

### 8. Sound and delivery
No sound effects unless the user asks for them in this video. When they do: `references/effects.md` (every visible action gets its real sound, evenly loud). Mix with `kit/mix.mjs`, deliver a 1920x1080 MP4, and say plainly what is a placeholder (voice, music, photos, data).

### 9. After Effects, in the same go
**Do not stop and do not ask: go straight on to After Effects** when the film has passed its checks, with `node ae/make.mjs` and `node ae/compare.mjs` from the starter (Windows and Mac). A big film takes 8 to 13 minutes to build: run it in the background. A change inside one scene: `node ae/patch.mjs <scene>`, about a minute.

**The final video.** 2D film: `node kit/final.mjs film.html "Name.mp4"`, from the browser film with the motion blur of After Effects. Film with 3D objects or cyber transitions: `node ae/render.mjs`. Both take `--mb 46` when the file has a size limit.

`references/after-effects.md` has the traps. 3D cyber films only: the transitions from the shot list go into `ae/transitions.json` before `make.mjs`; look at them with `node ae/cuts.mjs`. Deliver the MP4 and the `.aep` together. Other sizes only when the user asks for them.

### 10. Changes: into After Effects first, no new video
**After the first delivery every change goes only into the After Effects project, and the user checks it there. No new MP4 until they say that everything is right**. This holds for picture and sound.
1. Change the source, then put it into the project: a scene with `node ae/patch.mjs <scene>`, a new mix with `node ae/patch.mjs --sound` (both: `<scene> --sound`). About a minute; After Effects stays open with the project.
2. Tell the user where to look: the composition and the second ("open the MASTER composition, second 3.7"), what changed, and that the MP4 is still the old one. No numbers they did not ask for.
3. Go round until they say it is right. Never start `final.mjs` or `ae/render.mjs` in between, also not "to be on the safe side". Single pictures for your own check are fine.
4. Then render once. If the user has changed anything by hand in the project, the video must come from After Effects (`node ae/render.mjs`), or their changes are missing. `final.mjs` stops when it sees that.

### 11. Learn from it: craft, never ideas
After the delivery write down what the film has used up, and after the user's answer put repairs and clear wishes about craft into the skill: `references/learning.md`. Stories, heroes and looks are never learned.

### Long renders: live progress
**Two Blender films at the same time: the second one is drawn on Google Colab** (`references/colab.md`). Never start a second one beside a running one.
**Every long render is shown live.** The user wants to watch the real progress of the longest task, every time Blender or After Effects renders.
1. Before the render: `node kit/progress.mjs` starts one page for all films on this computer, http://localhost:47800. Start it first, then open that address in the app's browser pane (`preview_start` with the url, `tabs_select` if it is already open). No browser pane in this app: `node kit/progress.mjs --open` shows it in the normal browser.
2. Start the render in the background. `render3d.mjs`, `ae/render.mjs` and `kit/final.mjs` report to the page by themselves: percent, pictures done, time left, speed and the newest Blender picture. The page shows every film that renders at the same time, one card each with **Pause** and **Continue** (of one film the job that needs the longest), never samples or tries. A film that the user has paused on the page is **not stuck**: never stop it, start it again or report it as an error. `node kit/progress.mjs list` shows every render and says "PAUSED BY THE USER". Wait, or do other work, until they press Continue.
3. Any other render (your own Blender script, an older project): start `node kit/progress.mjs watch <folder of the pictures> --total=<pictures in the whole film> --film="Name"` in the background next to it. It only reads. One total for the whole film, not one per scene. It also counts the `.avi` parts of After Effects.
4. Do not repeat the numbers in the chat every minute; say once that the page is open and when it should be ready. "No new picture for ..." on the page means waiting or stuck: look at it.

## Rules that are easy to break
- Text is read, not decorated: titles stay long enough to read (times in `references/story.md`), dark on light or light on dark, never over busy UI.
- Real UI: flat, sharp, rebuilt as HTML, zoomed until the part you talk about is readable. One thing lit, the rest quiet.
- No bounce, no overshoot, no linear moves (except steady turning or creeping).
- Nothing is fully still except the end card. A held scene still drifts 1-3%.
- Do not copy other companies' logos, faces or screens. Known app icons only when the product really connects to them.
- The rules here are habits, measured. Break one when the picture needs it, on purpose, and only one at a time.
