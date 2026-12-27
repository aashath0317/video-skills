# Sound effects: every visible action gets the sound it would really make, on its frame, on its side of the picture, on one loudness scale.
# Needs Python with numpy, and ffmpeg. Rules: references/effects.md. Example of a cue list: kit/effects-example.py (copy it to sfx.py in the project).
#   python kit/effects.py get <answer.txt> <generation id>=<name> ...    downloads ElevenLabs sounds to audio/sfx/<name>.mp3 (the saved answer of creative_get_flow_run_status)
#   python kit/effects.py look [names]                                   what is inside the raw sounds: length, brightness, where the hits are, too weak or not
import json, os, re, subprocess, sys, glob
try: import numpy as np
except ImportError: raise SystemExit("This Python has no numpy (about 20 MB). Ask the user, then in the project folder:  python3 -m venv .venv  and  .venv/bin/python -m pip install numpy  (Windows: python -m venv .venv  and  .venv\\Scripts\\python -m pip install numpy). Run this again with that Python.")
R = 48000; FPS = 25; F = R // FPS
BIG, MID, SMALL, SOFT, BED = -3, -7, -10, -13, -17; TALK = 3   # with a voice every effect goes down by TALK more. Loudness against the voice, without one against the music: the 2-4 main moments | an action | a small action | air at a scene change | a sound that lies under a scene
_C = {}
def load(f, ch=1):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", str(f), "-ac", str(ch), "-ar", str(R), "-f", "f32le", "-"], capture_output=True)
    if r.returncode or not r.stdout: raise SystemExit(f"cannot read {f}: {r.stderr.decode(errors='replace')[-300:]}")
    return np.frombuffer(r.stdout, np.float32).astype(float)
db = lambda x: 20 * np.log10(x + 1e-9)
def norm(y): return y / (np.abs(y).max() + 1e-9)
def ends(y, a=.003, b=.04):   # soft start and end, seconds
    i = max(1, int(min(a, len(y) / R / 2) * R)); j = max(1, int(min(b, len(y) / R / 2) * R)); y = y.copy(); y[:i] *= np.linspace(0, 1, i); y[-j:] *= np.linspace(1, 0, j) ** 1.5; return y
def pitch(y, st): return np.interp(np.arange(0, len(y) - 1, 2 ** (st / 12)), np.arange(len(y)), y) if st else y   # semitones, like tape: higher is also shorter
def cut(name, a=0, b=None, st=0, fa=.003, fb=.04):   # seconds a..b of audio/sfx/<name>, st semitones higher or lower
    if name not in _C:
        f = next((f"audio/sfx/{name}{e}" for e in (".mp3", ".wav") if os.path.exists(f"audio/sfx/{name}{e}")), None)
        if not f: raise SystemExit(f"audio/sfx/{name}.mp3 is missing")
        _C[name] = load(f)
    return pitch(ends(_C[name][int(a * R):int(b * R) if b else None], fa, fb), st)
def shape(y, f): return np.fft.irfft(np.fft.rfft(y) * f(np.maximum(np.fft.rfftfreq(len(y), 1 / R), 1)), len(y))
def high(y, hz): return shape(np.pad(y, (0, 2400)), lambda f: 1 / np.sqrt(1 + (hz / f) ** 4))   # takes the rumble below hz away
def low(y, hz): return shape(np.pad(y, (0, 2400)), lambda f: 1 / np.sqrt(1 + (f / hz) ** 4))    # makes a hissing sound softer
def row(parts, seconds):   # many small hits in one sound: [(second, sound, level 0..1), ...]
    y = np.zeros(int(seconds * R))
    for t, s, g in parts:
        i = int(max(0, t) * R); s = s[:max(0, len(y) - i)]; y[i:i + len(s)] += s * g
    return y
def _mean(q, n, mid=False): k = np.cumsum(np.pad(q, (n, n))); m = np.maximum(0, k[n:] - k[:-n]) / n; return m[n // 2:n // 2 + len(q)] if mid else m   # running mean, fast on long sounds
def ear(y): return np.sqrt(_mean(shape(y, lambda f: (1 / np.sqrt(1 + (110 / f) ** 4)) * (1 + .58 * (f / 1500) ** 2 / (1 + (f / 1500) ** 2))) ** 2, 4800))   # how loud it is to the ear, over 100 ms
def _conv(y, r): n = 2 ** int(np.ceil(np.log2(len(y) + len(r)))); return np.fft.irfft(np.fft.rfft(y, n) * np.fft.rfft(r, n), n)[:len(y)]
def _same(a, b): return os.path.exists(a) and os.path.exists(b) and open(a, "rb").read() == open(b, "rb").read()
def _used():   # what the finished After Effects project plays: never written over, or the open project counts as changed
    return set(json.load(open("ae/.sounds", encoding="utf-8"))) if os.path.exists("ae/.sounds") else set()
def _swap(new, old):   # puts the new file in its place and says what it is called now: a file that is already right stays, one that After Effects uses gets a sister with a number. node ae/patch.mjs --sound takes it in
    b, e = os.path.splitext(old); used = _used()
    for k in range(1, 99):
        f = old if k == 1 else f"{b} ({k}){e}"
        if _same(new, f): os.remove(new); return f
        if f in used: continue
        try: os.replace(new, f); return f
        except PermissionError: pass   # another program holds it
    raise SystemExit(f"{old} cannot be written")
def _gone(f):
    if f in _used(): return
    try: os.remove(f)
    except PermissionError: pass   # still open somewhere: it goes with the next run
def _wav(y, f, kind="pcm_s16le"): subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(R), "-ac", "2", "-i", "-", "-c:a", kind, "-bitexact", f], input=y.astype(np.float32).tobytes(), check=True)
def _mix(j, stems=None):
    r = subprocess.run(["node", "kit/mix.mjs", j] + (["--stems", stems] if stems else []), capture_output=True, text=True, encoding="utf-8", errors="replace")
    if r.returncode: raise SystemExit(r.stderr[-900:])
    return r.stdout.strip()

def finish(cues, mix="mix.json", even=.35):
    """cues: (name, frame, "hit" | "start" | "end", loudness, side -1..1, sound). hit = its loudest moment is on the frame, start = it begins there, end = it stops there.
    Writes audio/fx/NN name.wav, puts them into mix.json and stems/ (ae/make.mjs gives each its own named layer) and mixes the film."""
    m = json.load(open(mix, encoding="utf-8")); m["fx"] = []; N = int(m["len"]); up = m.get("voiceUp", 2); less = TALK if m.get("voice") else 0   # kit/mix.mjs lifts the voice by up
    names = [q[0] for q in cues]
    if len(set(names)) < len(names): raise SystemExit("two effects have the same name: " + ", ".join(sorted({n for n in names if names.count(n) > 1})))
    late = [q[0] for q in cues if not 0 <= q[1] <= N]
    if late: raise SystemExit(f"outside the film (0 to {N}): " + ", ".join(late))
    for d in ("audio/fx", "stems"): os.makedirs(d, exist_ok=True)
    os.makedirs("_bed", exist_ok=True)
    if m.get("voice") or m.get("music"): json.dump({**m, "out": "_bed.mp4"}, open("_bed.json", "w", encoding="utf-8")); _mix("_bed.json", "_bed")   # voice and lowered music, without effects
    bed = np.zeros(N * F + R); voice = []
    if os.path.exists("_bed/music_ducked.wav"): y = load("_bed/music_ducked.wav"); bed[:len(y)] += y[:len(bed)]
    for v in m.get("voice") or []: y = load(v["file"]) * 10 ** (((v.get("gain") or 0) + up) / 20); voice.append(db(ear(y)[::2400])); i = int(v["at"] * F); y = y[:max(0, len(bed) - i)]; bed[i:i + len(y)] += y
    for f in glob.glob("_bed*"):
        if os.path.isfile(f): os.remove(f)
    for f in glob.glob("_bed/*"): os.remove(f)
    os.rmdir("_bed"); B = db(ear(bed)); said = [x for x in (np.concatenate(voice) if voice else B[::2400]) if x > -50]
    ref = float(np.percentile(said, 75)) if said else -21.0   # the voice; a film without one: 4 dB above its music, so the effects carry it; a silent film: a fixed level
    if said and not voice: ref += 4
    under = lambda f: float(B[max(0, int(f * F) - 1200):int(f * F) + 6000].max())
    room = [np.random.default_rng(s).normal(size=int(.22 * R)) * np.exp(-np.arange(int(.22 * R)) / (.045 * R)) for s in (1, 2)]; room = [r / np.sqrt((r * r).sum()) for r in room]   # one small room for all
    out, rows, old, sum_ = [], [], set(os.listdir("audio/fx")), np.zeros((N * F, 2))
    for i, (name, f, how, want, side, y) in enumerate(sorted(cues, key=lambda q: q[1])):
        # covered by voice and music: up to 3 dB more. Alone in a gap: up to 3 dB less. So all of them feel alike
        big = want >= BIG; want -= less; lv = want + ((min(3, max(-3, -even * (ref + want - under(f) + 7))) if how != "end" else -2) if said else 0)
        y = norm(y); lead = int(np.argmax(_mean(y * y, 480, True))); n = len(y); y = np.pad(y, (0, int(.2 * R))); at = {"hit": f - lead / F, "start": f, "end": f - n / F}[how]
        wet = 0 if how == "end" else .09; a = (side * .7 + 1) * np.pi / 4; s = np.stack([y * g * 2 ** .5 + wet * _conv(y, r) for g, r in zip((np.cos(a), np.sin(a)), room)], 1); s *= .7 / np.abs(s).max()
        loud = float(db(ear(s.mean(1)).max())); top = float(db(np.abs(s).max())); g = min(ref + lv - loud, (-1 if big else -3) - top)
        if at < 0: s = s[int(-at * F):]; at = 0
        w = re.sub(r"[^\w .-]", "", f"{i + 1:02d} {name}") + ".wav"; old.discard(w); _wav(s, "audio/_new.wav"); w = os.path.basename(_swap("audio/_new.wav", "audio/fx/" + w)); old.discard(w); at, g = round(at, 2), round(g, 1)
        out.append({"file": "audio/fx/" + w, "at": at, "gain": g, "name": name}); k = int(round(at * F)); t = s[:max(0, len(sum_) - k)] * 10 ** (g / 20); sum_[k:k + len(t)] += t; rows.append((f, name, want, loud + g - ref, loud + g - under(f), g < ref + lv - loud - 1))
    for o in old:
        if re.match(r"\d\d+ .*\.wav$", o): _gone("audio/fx/" + o)   # effects of an earlier run
    _wav(sum_, "stems/_new.wav", "pcm_f32le"); _swap("stems/_new.wav", "stems/effects.wav"); json.dump(out, open("stems/effects.json", "w", encoding="utf-8"), indent=1)
    m["fx"] = [{"file": "stems/effects.wav", "at": 0, "gain": 0, "cues": "stems/effects.json"}]; json.dump(m, open(mix, "w", encoding="utf-8"), indent=1); said_ = _mix(mix, "stems/new")
    now = {n: os.path.basename(_swap("stems/new/" + n, "stems/" + n)) for n in os.listdir("stems/new")}; c = json.load(open("stems/" + now["cues.json"], encoding="utf-8"))
    if c.get("music"): c["music"] = now.get(c["music"], c["music"]); json.dump(c, open("stems/cues.json", "w", encoding="utf-8"), indent=1)
    for n in os.listdir("stems"):
        if re.match(r"music_ducked.*\.wav$", n) and n != c.get("music"): _gone("stems/" + n)
    os.rmdir("stems/new")
    for f, name, want, got, over, weak in rows: print(f"{f / FPS:6.2f} s  frame {f:<6} {name:36} {got:6.1f} (wanted {want})" + (f"  over voice and music {over:6.1f}" if said else "") + ("   <- too peaky or too low to get loud enough: cut it shorter, pitch it up or take another" if weak else "   <- covered: move it a few frames or take a brighter sound" if said and over < -15.5 - less else ""))
    if said: o = [r[4] for r in rows]; print(f"{len(rows)} effects. Over voice and music: lowest {min(o):.1f}, middle {np.median(o):.1f}, highest {max(o):.1f} dB (good: about {-14 - less}, {-7 - less}, +5)")
    gap = [(a[0], b[0]) for a, b in zip(rows, rows[1:]) if b[0] - a[0] > 75]; print("no effect for more than 3 s: " + (", ".join(f"{a / FPS:.1f}-{b / FPS:.1f} s" for a, b in gap) or "nowhere") + " (right only when nothing happens in the picture)"); print(said_)

def look(names):
    for f in sorted(f"audio/sfx/{n}.mp3" if os.path.exists(f"audio/sfx/{n}.mp3") else f"audio/sfx/{n}.wav" for n in names) if names else sorted(glob.glob("audio/sfx/*.mp3") + glob.glob("audio/sfx/*.wav")):
        y = load(f); n = 480; e = np.array([db(np.sqrt(np.mean(y[i:i + n] ** 2))) for i in range(0, len(y) - n + 1, n)]); m = e.max(); a = []; P = np.abs(np.fft.rfft(y)) ** 2; H = np.fft.rfftfreq(len(y), 1 / R); hi = 10 * np.log10(P[H > 300].sum() / P.sum() + 1e-9)
        for i in range(len(e)):
            if e[i] - (e[i - 2] if i > 1 else -90) > 9 and e[i] > m - 26 and (not a or i - a[-1][0] > 4): a.append((i, int(max(e[i:i + 4]) - m)))
        bad = [w for w, x in (("nearly silent, make it again", db(np.abs(y).max()) < -36), ("only noise, no clear moment", m - np.median(e) < 6 and len(y) < R), ("dull, a phone hardly plays it: pitch it up or make it again", hi < -9)) if x]
        print(f"{os.path.basename(f):18}{len(y) / R:5.2f} s  loudest at {e.argmax() / 100:.2f} s  hits " + " ".join(f"{i / 100:.2f}({d})" for i, d in a[:16]) + ("   <- " + "; ".join(bad) if bad else ""))

def get(answer, pairs):
    t = open(answer, encoding="utf-8").read(); d = json.JSONDecoder().raw_decode(t[t.index("{"):])[0]; os.makedirs("audio/sfx", exist_ok=True); want = dict(p.split("=") for p in pairs); L = {g["generation_id"]: g["download_url"] for g in d["generation_links"]}
    for i, n in want.items():
        if i not in L: print("not ready or not in this answer:", n); continue
        subprocess.run(["curl", "-sfL", "-o", f"audio/sfx/{n}.mp3", L[i]], check=True); print("got", n)

if __name__ == "__main__":
    a = sys.argv[1:]
    if a[:1] == ["look"]: look(a[1:])
    elif a[:1] == ["get"] and len(a) > 2: get(a[1], a[2:])
    else: print(open(__file__, encoding="utf-8").read().split("import json")[0])
