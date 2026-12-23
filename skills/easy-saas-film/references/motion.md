# Motion

Frames are at 25 per second. Tested on 782 clean measurements from 12 films: the three main curves explain 73% of movements to within 5%, all five 75%; constant speed explains 1%. The rest are mostly true 3D turns, moves that follow a cursor, or two moves at once.

## The curves
| Curve | cubic-bezier | Typical length (middle half) | Use | After Effects influence |
|---|---|---|---|---|
| **LAND** | .18, .76, .23, .93 | 23 f (18-30) | everything that arrives, and every scene start after a cut | out 18% at ~4x average speed, in 77% |
| **LAUNCH** | .74, .05, .85, .21 | 16 f (13-21) | every scene end into a cut | out 74%, in 15% at ~5x average speed |
| **TRAVEL** | .75, .08, .10, 1 | 30 f (21-35) | a move inside a scene; titles making room | out 75%, in 90% |
| **STEEP** | .86, -.05, 0, .98 | 22 f (19-34) | a big, fast move inside a scene: logo to corner, dive to a button | out 86%, in 100% |
| **GLIDE** | .55, 0, .28, 1 | 26 f (18-32) | small, soft moves: button squeeze, slow push, a map pulling back | out 55%, in 72% |

No bounce or overshoot was found in any camera move that could be measured.

## The cut
1. Scene A ends with LAUNCH (scale 100 to 109-130%, or a slide).
2. Hard cut while it is still speeding up.
3. Scene B starts with LAND, **already moving in the same direction**: grow to grow, shrink to shrink, left to left. After a growing exit start B at 85-92% and grow; after a shrinking exit start at 107-118% and shrink.

Never let either side stop at the cut. Plain cross-fades between scenes were hardly ever used.

**Timing:** cut 2-7 frames before the first word of the new idea (typical lead 4). Across 192 cuts this happened nearly 3 times more often than by chance (46% against 17%), so it is a strong habit, not a law. Actions in the picture may lead instead.

## Ways to join scenes, best first
| Join | Recipe |
|---|---|
| Speed cut | above. The default, most cuts |
| Carrier through the cut | the ball, face or card keeps its place or its move; everything else is replaced in one frame |
| Same picture, new headline | no camera move at all: the picture stays exactly, the words flick (`P.flick`). The checker reports "standing still" here; that is fine |
| Shape match | pill to ball, title to pill, button to the real button, at the same place and size |
| Grow into white / through a shape | a shape grows until it fills the frame; the next scene starts inside it |
| Colour carries over | the glow grows before the cut and is still there after it |
| Colour wash (`P.wash`) | 6-12 f, end of a chapter only. In dark/light films: dark to light with a wash, light to dark with a bare cut |
| Lights out (`P.lights`) | 10-14 f LAUNCH; the background dims, the bright thing stays |
| Cover | the new panel slides over the old page while that still moves |
| Hide a jump | if something must jump, do it in the exact frame where something big appears |

## Entrances
- Small things: 6-10 f, start blurred 5-7 px and tinted in brand colour, end sharp and real.
- Cards: 14-34 f LAND. Colour arrives over 8-14 f, photos about 20 f.
- Groups: 1-6 f apart for many small things, 5-10 f for cards, 20-27 f when each one is a point the voice makes.
- First words of a title are already there at the cut; the rest types on.
- Build one thing at a time. The eye can follow one move.

## Camera inside a scene
- Push slowly: 1-3% over the whole scene, so nothing is dead.
- Real UI: show the whole page for a moment, then go close (UI text 2-3% of frame height), then pull back.
- Tilt: a flat panel leaning 20-30 degrees. It lands by swinging (-34 to +23 in 50 f) or by coming to flat.
- Several stops: STEEP to each, hold 20-30 f with a tiny creep.

## Clicks
Cursor arrives (LAND 16-24 f), rests 3-5 f, presses (shrinks about 12% for 3 f). The button flashes brighter in **1 frame**, then drains over 11-23 f. The state changes on that frame. Then the camera reacts, 3-6 f later.

## Numbers
Steady speed while other things move; slow down at the end if the number is the hero. Finish before or as the voice says it.

## Arrive, then light up
For a big moment let the move finish first, then change the colour and grow the glow (about 10 f).
