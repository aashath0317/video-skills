# how clear the voice is, line by line: python kit/levels.py   in the project folder, after "node kit/mix.mjs mix.json --stems stems" or sfx.py. Needs Python with numpy, like kit/effects.py
# The standard: voice about 13 dB over the music, never under 8 in a line; about 10 dB over the effects, never under 5. Measured as the ear hears it, only where the voice speaks.
import json, os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from effects import *
c = json.load(open("stems/cues.json", encoding="utf-8")); T = json.load(open("script.json", encoding="utf-8")) if os.path.exists("script.json") else []
if not c.get("voice"): raise SystemExit("no voice in this film")
M = load("stems/" + (c["music"] if isinstance(c.get("music"), str) else "music_ducked.wav")) if c.get("music") else None; n = int(max(v["at"] for v in c["voice"]) * F) + 60 * R
E = np.zeros(n) if c.get("fx") else None
for x in c.get("fx") or []: y = load(x["file"]) * 10 ** (x.get("gain", -14) / 20); i = max(0, int(x["at"] * F)); y = y[:max(0, n - i)]; E[i:i + len(y)] += y
O = {"music": [], "effects": []}
for k, v in enumerate(c["voice"]):
    y = load(v["file"]) * 10 ** ((v.get("gain") or 0) / 20); i = int(v["at"] * F); e = ear(y); on = e > np.percentile(e, 95) * .25; row = f"{v['at'] / FPS:6.1f} s"
    for name, B, low in (("music", M, 8), ("effects", E, 5)):
        if B is None: continue
        b = ear(np.pad(B[i:i + len(y)], (0, max(0, len(y) - len(B[i:i + len(y)]))))); d = float(db(np.sqrt((e[on] ** 2).mean())) - db(np.sqrt((b[on] ** 2).mean())))
        if d < 60: O[name].append(d)
        row += f"   over {name} " + (f"{d:5.1f}" + (" <- TOO CLOSE" if d < low else "") if d < 60 else "alone")
    t = T[k] if k < len(T) else ""; print(row + "   " + str(t if isinstance(t, str) else t.get("text", ""))[:44])
for name, aim in (("music", 13), ("effects", 10)):
    if O[name]: print(f"voice over {name}: middle {np.median(O[name]):.1f} dB, lowest {min(O[name]):.1f} (the user's standard: about {aim})")
