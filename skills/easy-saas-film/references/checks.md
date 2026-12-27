# Checks

Do these on the rendered frames, not on the code.

1. **Sheet of the whole film:** `node kit/sheet.mjs FRAMES_DIR sheet.jpg --every 12`. Look for: scenes that look alike, empty moments, anything cropped by accident, colour that jumps.
2. **Every scene at full size** (`node kit/look.mjs frames look.jpg 40 90 130 ...`): open the frame at 15%, 50% and 90% of each scene. Ask of each: what do I look at first, can I read it, is it the thing the voice is talking about?
3. **`node kit/check.mjs film.html FRAMES_DIR`** reports: scene lengths, still stretches, one-frame flashes, big text that leaves the frame or overlaps other big text, text on screen too briefly. Fix or explain every line. It only sees movement and big text: "no problems found" does NOT mean finished. It cannot see an object covering another, a ring that does not fit, or something landing in the wrong place.
4. **Cuts:** look at the last 3 and first 3 frames of every scene side by side (`--cuts`). Is A still moving? Is B already moving, the same way?
5. **Sound off:** go through the sheet again. Could a stranger tell the story? This is the most important check.
6. **Voice against picture:** at the frame where each key word is spoken, its picture must be there.
7. **The final video itself**, not only `frames/`: `final.mjs` prints frames, size, loudness and the match with `frames/`. Look at a sheet of the MP4, at two fast moves and at one slow zoom with words.
8. **Facts:** every number, name and claim on screen comes from what the user gave, or is clearly sample data.

## Faults the first test film had (look for these first)
- A small window covered the headline. Place things around the title's FULL width, not the part typed so far.
- Cards ran off the frame after a pull-back. Check positions at the smallest camera scale.
- A line stopped short of its label, or the label was too small to read in a moving shot (use 28 px or more there).
- A tick appeared before the person had said yes. Read the states in order: does each come after its cause?
- A big shape and a small icon that mean the same thing were in neighbouring scenes without touching: a full-width eyelid line, then a tiny closed eye in the corner. The user saw it at once. Let the big one BECOME the small one, moving across the cut (`lashLine` in `examples/fydblock-ae`).
- Two clocks disagreed: the title said 3:00 am, the label 02:38. Everything on screen that tells the same fact must agree when it appears.
- A title jumped 3 px between two scenes that share a picture. Measure its edges on the last and first frame.
- The carrier stopped at the cut. Give it one move written in film frames (`abs`) and call it from both scenes.
- A mask edge drew a straight line through a letter (sharp on one side, blurred on the other). Give the edge of every reveal a wide soft blur and let it trail behind the thing that causes it; look at it at full size while it crosses.
- A book opened wrongly: its two halves crossed at the spine and the ends of the pages stuck out. Look at every joint at full size, also halfway (`pictures.md`, "Drawing a thing that opens or folds").
- Numbers touched the edge of their box: right-align amounts and leave 14 px.
- The end card faded in weakly: it must land, already visible, on the cut.

## Usual mistakes
| You see | Fix |
|---|---|
| It feels like slides | Scenes stop before the cut. Add LAUNCH out and LAND in; let the carrier cross |
| It feels cheap | Too many things move at once, or strong colour covers too much. Remove half |
| UI looks like a toy | Give it real content, real spacing, small text; zoom in instead of enlarging the parts |
| Viewer is lost | Two ideas in one scene. Split, or keep the picture and change only the headline |
| Boring middle | No change of scale. Alternate whole page, close-up, title-only, picture |
| Text cannot be read | Dim or blur what is behind it, or move it; do not add a box |
| Everything enters the same way | Mix: tint card, typed title, line growing, slide-over, already there at the cut |
