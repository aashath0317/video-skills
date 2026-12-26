# Story and flight

## The leader
A small, simple thing in the brand colour that has a reason to travel: a parcel, a drop, a spark in a cable, a seed, a coin, a ball, a train, a signal. Test: say "it goes from A to B because ..." with the company's own job. Beside it usually runs **the line**: road, cable, ribbon, pipe, track. The line shows where we go next and can bend into the logo.

Find it from the end: **look at the logo first.** What in it could be a way (a curve, a ring, a stroke), a place (a square, a hexagon) or the leader itself (a dot, a drop)? The last 3 seconds are the first thing to design.

## The places
4 to 6 for 15 to 20 s, one idea each, about 2.5 to 3.5 s. Each is **a different size and shape of space**, or the film feels like one long corridor:
| | Space | Example |
|---|---|---|
| close | a wall, a shelf, the inside of a machine | hundreds of white things, one coloured |
| wide low | camera near the ground, tall things left and right | a city that stands up |
| open side | far away, small leader, a lot of air | a bridge, a power line, a map |
| tunnel | straight behind the leader through round things | rings, gears, a turbine, a clock |
| from above | the floor as a picture | tiles, fields, a circuit, a country |
| calm | still air, soft floor | the logo |
Order: start close, open up, go through something, calm down.

## How one place opens the next (instead of a cut)
- the line runs on, and the new ground comes up under it
- **through a hole:** ring, gear, window, letter. The best one: use it once, for the strongest change
- a wall, a pylon or a tower passes right in front of the lens
- the thing opens or falls into pieces, and the pieces build the next thing
- the camera tilts from the floor to the side and the floor becomes a wall
- something round becomes something round (wheel, globe, coin, dial)
- the haze: far away is already the next place, pale, before we get there
A hidden cut is fine where the picture is nearly one colour for a moment.

## Building
- Things come **8 to 25 frames before the leader needs them**, tall and far ones earlier (up to 45). A plate that snaps in just ahead of the leader is the heartbeat of the style.
- Four ways, mixed: rise through the floor, plates in a row, parts from all around that lock together, rings that slide in and turn. Same way twice in a row looks cheap.
- Fast, then soft. A small overshoot only for plates and toys, never for towers.
- When something means something, let it end on a moment: the two clock hands meet at twelve exactly when the parcel passes.

## The camera
Written as keys relative to the leader (`rel(frame, offset, look)`), one curved line through all of them. In the references the picture moves on nearly every frame (99 %), the camera in about 3 of 4 seconds, and it goes in or out by 6 to 10 % a second.
- Change the side and height at every place: behind and low, side and far, above, straight behind.
- Distances from the leader: close 3 to 5, travel 6 to 8, wide 13 to 18. Lens 24 to 30 in flight, 35 to 45 for close things and calm.
- Look **ahead** of the leader (3 to 7 units), so it stays in the left or lower third and we see what is being built.
- **Focus blur:** the leader is always sharp (`flight(..., focus=place)`; the camera looks ahead of it, so without this it goes soft). `soft=.035` close and calm, `.02` where the place itself is the picture (a clock, a bridge, a skyline): at `.035` the clock lost its marks. The place must stay recognisable. All rules: "Focus blur" in `easy-saas-film/references/blender-look.md`.
- No two hard turns within a second. Slow down into the logo over 2 s, then creep.

## Words
2 to 6 words per place, a small line and a big one, on the sky, always at one of two spots. They come after the place is clear and leave before it changes; 1.4 s or more each. Never over something that turns or passes the lens (the sample had "right on time" on the clock: unreadable; just after it, on empty sky, it works better). Check every title at its first, middle and last frame. With a voice the words are fewer. Big solid 3D words may stand in the world when the number itself is the message: `text3()`.

## Length and time
15 to 20 s without voice, 30 to 60 s with one. Measured on an RTX 2080 at 1080p, white look: 5 s a picture. 16 s of film took 34 minutes, so 45 s is about an hour and a half.
