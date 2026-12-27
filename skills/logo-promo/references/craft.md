# Craft: how it moves

25 frames a second. Different from the SaaS films: here **things may bounce, squash and overshoot**, because they are toys, not screens. The user's other rules hold: slow start and soft end on every move, motion blur, nothing dead.

## The beats
| Part | 5 s | 10 s | What happens |
|---|---|---|---|
| The object arrives | 0 to 0.8 | 0 to 1.8 | On screen after 9 frames at the latest, on an empty ground. It falls, rolls, grows or turns: its own way of moving |
| It does its thing | 0.8 to 2 | 1.8 to 4 | One clear action, with a small worry or a try that fails, so the last move is a relief |
| It becomes the logo | 2 to 3.2 | 4 to 5.5 | The big moment. One shape turns into the other; the letters come out of the same event |
| The last piece | 3.2 to 3.6 | 5.5 to 7.4 | The odd thing falls into place, on the strongest hit of the music |
| Tagline, small | | 7.5 to 8.2 | Only if the brand has one |
| Still | 3.6 to 5 | 8.2 to 10 | 1.8 s or more, completely still |

More time than 10 s needs more changes of shape (three or four: house, tree, leaf, name), not slower ones. Never fill time with words.

## A story in ten seconds
Want, try, fail, try again, done. The bull film for a trading app: it stands before the raised letter as before a red cape and paws (0 to 2 s), charges, letters jump up under its hooves (2 to 3.6), throws it up on the hit at 3.6, it falls back into the row (5.4), the bull turns and pushes it from behind the letters on the hit at 7.2: now it stays. The actor leaves; the logo is alone.

## A character
- Draw it in parts that turn around their joints, each its own group with `p` at the joint and `r`: head, tail, thigh and shin of four legs, body. Origin of the whole on the ground between the feet, so it can squash and jump.
- **Life before action:** it breathes out, scrapes, looks, its tail swings. Something of it always moves.
- Run: thigh swings 36 to -44 degrees, shin folds to 74 on the way forward, one round 9 to 11 frames, back legs half a round later, body rocks 5 degrees and rises 13. It starts slowly (`fall` on its way) and leans in.
- **Before every big move a small one the other way** (7 to 10 frames), at the hit **both stand still for 2 frames**, then everything goes at once: head up, thing up, flash, sparks.
- The others react: letters duck, the bull looks after the flying I, jumps when it lands.
- Turning round: a hop, and at its highest point narrow to .12 and open again on the other side (`face` in the example). Turning on the spot looks like paper.
- **Slow motion at the hit:** both creep for 5 frames (squeezed, eyes shut, the picture shakes a little), then everything is thrown. Stronger than standing still.
- **Cartoon or serious?** Ask. Cartoon, as in the example: head almost as large as the body, two big white eyes both seen from the side, light snout, short thick legs, one tuft of hair.
- **The face tells the story:** eyes look at what matters (move the pupils first, then the head), wide open = surprise, lids slanting to the nose = anger, shut = effort, open mouth = fright. Change the face 3 to 6 frames before the body moves.
- Ears, tail and hair come 2 to 4 frames later than the body.
- `examples/character.js` is the whole bull: parts, walk, run, hop, faces and one performance.

## Things that open, fold or hinge
A book, box, lid, wing, umbrella, laptop. A first book was rejected because it opened wrongly. It was two strips of the same thickness that changed shape into each other and crossed at the spine.
1. **Look at the real thing first**, or at two or three good drawings of it: where is the joint, what stays stiff, what bends, what is thin and what is thick, which sides do you see? Write it down in three lines. Learn how it is built; never copy the drawing.
2. **Build a small model with joints and angles**, not two outlines that turn into each other: a stiff part keeps its length and turns around its joint. One function takes the angles and gives all outlines; every frame gets its own (`d` with `lin`). `examples/jointed-book.js` is a whole book: closed, a crack open, half open, flat, flapping, a letter v.
3. **Everything meets at the joint.** Look at the joint at full size in every pose and halfway between two poses: nothing sticks out, no gap, no crossing.
4. Loose parts (a page, a ribbon) follow about one frame later and swing further.
**A book:** all pages come out of ONE point at the spine and fan out; the cover is a thin stiff board on a round spine; the pages rise in a curve beside the spine; you see the top of the pages, not only their edge; closed it is a solid block with a flat back.

## Masks that uncover something
A film was sent back because its mask was visible as a line. A straight mask edge ran through a letter: sharp on one side, blurred on the other.
- No hard straight edge across a letter or an object. Give the shape in `by` a wide soft edge (`b` about a third of a letter, 27 in a word 560 wide).
- Let the edge **trail behind** the thing that causes the change (glasses, brush, light), hidden by it where possible. Inside a lens or a window the edge may be hard: its frame covers it.
- Look at it at full size while it crosses a letter, not only before and after.

## Look
Flat is fine for toys. When the user wants it richer: a dark ground with one large soft light (`e` with `b` about 95), the actor nearly black against it, a thin light edge along its back and brow, soft shade under the belly (inside an `m`, so nothing runs over the edge), soft shadows on the ground, one accent in the brand colour (eye, nose ring, tail). The logo itself stays flat and official.

## Size and place
- While it acts the object is large: tallest moment about 60 % of the height (40 to 100). Then everything gets smaller while the name arrives. The finished logo: about 38 to 45 % of the width, in the middle, a wide empty border.
- One group "Camera" does this: `s:[[0,2],[96,2,"flow"],[128,1]]`. It never cuts and never travels sideways for show.
- **The ground comes from the logo or the brand**; say why in one line of `IDEA.md`. In this order: a shape of the logo very large, the brand's material or place, the light of the last scene, a colour of the logo. Flat drawing: one brand colour or its white is fine. Rendered 3D: never an empty black or white room, it needs a surface, depth and light (a 3D logo on plain black looks unfinished).
- Nothing bright or sharp behind the name. The ground may change once, pushed by the object.
- Colours only from the logo, plus one darker tone of the main colour for sides and shade.

## Moves that carry it (helpers in `tools.js`)
| Move | How |
|---|---|
| Falls and bounces | `arc()`: real gravity. Each bounce about a quarter of the last height and shorter. `hit()` on every landing: soft things `1`, letters `.4`, metal `.2` or less: hard things do not squash |
| Jumps | `leap()`: ducks 7 frames before, stretches in the air, a little too high, then in place |
| Comes in | `pop()`: 9 frames, 13 % too large once. Not two wobbles |
| Changes shape | `d:[[f,shape1,"flow"],[g,shape2]]` in 8 to 12 frames. Same number of points: `c4` circle, `q4` any four corners. Hide a bad change in a squash or at top speed |
| Flat thing turns | make its width small with `sinIn`, open again with `sinOut`; its side is a darker band that gets wide while the face gets narrow |
| A letter grows | the object lands as the **stem**, the rest runs out of it as thick strokes in 10 to 12 frames, letters 3 frames apart (build.md) |
| Pushes | whatever lands or jumps moves its neighbours: 5 units down, back in 7 frames |
| Dust | 3 or 4 dots in the object's colour, thrown by a landing, gone in 16 frames. No confetti |

- Something moves in about 9 of 10 pictures until the logo is complete. No pause longer than 7 frames before that.
- Things arrive one after another, 2 to 4 frames apart, never all together.
- Calm or elegant brand: same idea and beats, `hit` and `pop` at a third, longer moves (14 to 20 frames), lines that draw instead of things that jump.

## Music and sound
- Generated music does not follow second marks. Make it first, measure its hits, then **move its start** so that its strongest beats fall on your big moments (the bull film: a steady guitar pulse with one final stab; started 1.4 s late, three beats hit the throw, the fall and the push). Silence before it is good: the first sounds are the actor's.
- Effects only when the user wants them. Place and level them with `kit/effects.py` (`references/effects.md` of the skill `easy-saas-film`); real sounds for real things, cartoon sounds only for a cartoon character. One sound per action, its loudest moment on the frame of the action: breath, scrape, run, hit, spin, one pop per letter (each a little higher), brake, landing, one voice sound, a rush at the end. ElevenLabs effects: about 1.5 credits a second through the connected account; the price tool says more than is charged.
- Soft sounds from the first frame on, or the film seems broken.

## Music
A short track with clear hits. Put the arrival, the big change and the last piece exactly on hits; let it ring out under the still logo. No track yet: build the hits on frames 45, 90, 135 and 180 (1.8 s apart) and give the music maker these times.
