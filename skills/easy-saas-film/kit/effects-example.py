# Copy to sfx.py in the project folder and run it there:  <python with numpy> sfx.py
# A made-up scene list. Take the frames from the scene code or from numbered pictures of the film, never by feel.
import sys; sys.path.insert(0, "kit")
from effects import *
G = np.random.default_rng(7)                                                   # the same "chance" every time
air = lambda st: high(cut("air", .1, 1.0, st, .05, .2), 130)                    # one raw sound, used again a little higher or lower
block = lambda st: cut("block", .09, .40, st, .003, .14)
key = [norm(cut("keys", a - .015, a + .1)) for a in (1.01, 1.14, 1.50, 1.80)]   # single presses, found with "effects.py look keys"
letters = 11; first, last = 634, 653                                            # the frames of the first and the last letter
typed = row([((last - first) * i / (letters - 1) / FPS, pitch(key[i % 4], G.uniform(-1.5, 1.5)), G.uniform(.7, 1)) for i in range(letters)], 1.1)
finish([
 # name (also the layer name in After Effects), frame, how it sits on the frame, loudness, side, sound
 ("camera to the desk", 75, "hit", SOFT, 0, air(0)),
 ("paper storm stops", 273, "end", MID, 0, cut("storm", .36, 1.30, 0, .15, .02)),
 *[(f"block {i + 1} lands", f, "hit", MID, (-.4, 0, .4)[i], block((0, 2, -1)[i])) for i, f in enumerate((440, 459, 482))],
 ("typing the name", first, "start", MID, -.15, typed),
 ("padlock shuts", 1162, "hit", BIG, .5, cut("padlock", .33, .60)),
])
