# The notebook that draws a packed film on Google Colab. pack.py writes it; run.mjs sends the same steps through colab-mcp
import json
A = r'''#@title 1 · Choose, then menu Runtime > Run all { display-mode: "form" }
WHAT = "Draw the rest of the film" #@param ["Draw the rest of the film", "Speed test (9 pictures)"]
TURN_OFF_WHEN_FINISHED = True #@param {type:"boolean"}
import subprocess, os, glob, json, zipfile, shutil, time, re, threading
ROOT = "/content"
q = subprocess.run("nvidia-smi --query-gpu=name --format=csv,noheader", shell=True, capture_output=True, text=True)
if q.returncode: raise RuntimeError("NO GRAPHICS CARD. Menu Runtime > Change runtime type > choose L4 GPU (or T4 GPU) > Save. Then Runtime > Run all.")
CARD = q.stdout.strip().splitlines()[0]; print("Graphics card:", CARD, "|", WHAT)'''
B = r'''#@title 2 · Your Google Drive and the film package { display-mode: "form" }
from google.colab import drive, files
drive.mount(ROOT + "/drive"); HOME = ROOT + "/drive/MyDrive/Blender Colab"; os.makedirs(HOME, exist_ok=True)
DRIVE = True; Z = glob.glob(HOME + "/@ZIP@")
if not Z:
    print("Choose the file @ZIP@"); got = files.upload()
    for n, b in got.items():
        n = re.sub(r" ?\(\d+\)", "", n); open(f"{HOME}/{n}", "wb").write(b); Z = [f"{HOME}/{n}"]
    if not Z or not Z[-1].endswith("-colab.zip"): raise RuntimeError("That was not the package. Run this step again and choose @ZIP@")
FILM = ROOT + "/film"; shutil.rmtree(FILM, ignore_errors=True); os.makedirs(FILM); zipfile.ZipFile(Z[-1]).extractall(FILM); J = json.load(open(FILM + "/film.json")); SAVE = f"{HOME}/{J['name']}"; os.makedirs(SAVE, exist_ok=True)
print(J["name"], "|", sum(b - a + 1 for a, b in J["parts"].values()), "pictures for Colab | saved in Google Drive: Blender Colab/" + J["name"])'''
C = r'''#@title 3 · Install Blender 5.3.1 (about 2 minutes) { display-mode: "form" }
V = "blender-5.3.1-linux-x64"; BL = f"{ROOT}/{V}/blender"; SHA = "32949925325bb85ee4273ea4c05841aa7abad81c5549c1543409f6824bc182fe"
if not os.path.exists(BL):
    sh = lambda c: subprocess.run(c, shell=True, check=True, capture_output=True, text=True)
    sh("apt-get -qq update && apt-get -qq install -y libxi6 libxxf86vm1 libxfixes3 libxrender1 libxkbcommon0 libsm6 libice6 libgl1 libegl1")
    sh(f"wget -q -O {ROOT}/b.tar.xz https://download.blender.org/release/Blender5.3/{V}.tar.xz")
    if sh(f"sha256sum {ROOT}/b.tar.xz").stdout.split()[0] != SHA: raise RuntimeError("The Blender download is damaged. Run this step again.")
    sh(f"tar -xf {ROOT}/b.tar.xz -C {ROOT} && rm {ROOT}/b.tar.xz")
print(subprocess.run([BL, "--version"], capture_output=True, text=True).stdout.splitlines()[0])'''
D = r'''#@title 4 · Draw { display-mode: "form" }
from IPython.display import display, clear_output, Image as Show
R = J["parts"]; WANT = [(s, n) for s, (a, b) in R.items() for n in range(a, b + 1)]; total = len(WANT); RAW = SAVE + "/raw"
path = lambda s, n: FILM + "/" + J["out"].format(scene=s, n=n)
def draw(s, a, b, tell=None):   # one Blender start draws one part of the film
    log = open(f"{ROOT}/log-{s}.txt", "w"); x = [q.format(scene=s, range=f"{a}-{b}") for q in J["args"]]
    p = subprocess.Popen([BL, "-b", "--factory-startup", "--python-exit-code", "1", "-P", J["script"], "--", *x], cwd=FILM, stdout=log, stderr=subprocess.STDOUT)
    while p.poll() is None:
        time.sleep(2)
        if tell: tell()
    log.close(); t = open(log.name, errors="replace").read()
    if p.returncode: print("\n".join([l for l in t.splitlines() if "Error" in l or 'File "' in l][-6:]) or t[-900:]); raise RuntimeError(f"Blender stopped in {s}")
def hm(s): return f"{int(s // 3600)} h {int(s % 3600 // 60)} min" if s >= 3600 else f"{s / 60:.0f} min"
RATE = next((v for k, v in {"T4": 1.2, "L4": 1.9, "A100": 5.4}.items() if k in CARD), None)   # compute units an hour, seen in 2026; Colab shows the real rate under Resources
done = lambda s, n: os.path.exists(f"{RAW}/{s}/{n:04d}.png")
if WHAT.startswith("Speed"):
    gaps, start, K = [], [], list(R); L = [K[0], K[len(K) // 2], K[-1]] if len(K) > 2 else K
    for s in dict.fromkeys(L):
        a, b = R[s]; a = (a + b) // 2; b = min(b, a + 2); t = time.time(); [os.remove(path(s, n)) for n in range(a, b + 1) if os.path.exists(path(s, n))]; draw(s, a, b); m = [os.path.getmtime(path(s, n)) for n in range(a, b + 1)]; start.append(m[0] - t); gaps += [y - x for x, y in zip(m, m[1:])]
        from PIL import Image; Image.open(path(s, a)).convert("RGB").resize((800, 450)).save(ROOT + "/show.jpg", quality=80); display(Show(filename=ROOT + "/show.jpg"))   # small: a connected Claude can only read 1 MB at once
        for n in range(a, b + 1): os.remove(path(s, n))
    each = sum(gaps) / max(1, len(gaps)); left = sum(not done(s, n) for s, n in WANT); need = left * each + len(R) * sum(start) / len(start)
    print("=" * 60 + f"\nCARD              {CARD}\nTIME A PICTURE    {each:.1f} seconds\nREST OF THE FILM  {left} pictures, about {hm(need)}" + (f", about {need / 3600 * RATE:.0f} compute units" if RATE else "") + "\n" + "=" * 60)
else:
    saved = {(s, n) for s, n in WANT if done(s, n)}; first = len(saved); born = time.time(); stop = threading.Event(); lock = threading.Lock(); last = [0]
    for s, n in saved:   # pictures of an earlier run: a small stand-in tells Blender that they exist
        k = path(s, n); os.makedirs(os.path.dirname(k), exist_ok=True)
        if not os.path.exists(k): open(k, "wb").write(b"0" * 30000)
    def keep(final=False):   # finished pictures go to Google Drive at once
        with lock:
            for s, n in WANT:
                f = path(s, n)
                if (s, n) in saved or not os.path.exists(f) or os.path.getsize(f) < 5000 or (not final and time.time() - os.path.getmtime(f) < 4): continue
                os.makedirs(f"{RAW}/{s}", exist_ok=True); t = f"{RAW}/{s}/{n:04d}"; shutil.copyfile(f, t + ".part"); os.replace(t + ".part", t + ".png"); saved.add((s, n))
    def saver():
        while not stop.wait(5):
            try: keep()
            except OSError as e: print("Google Drive:", e)
    def tell():
        if time.time() - last[0] < 15: return
        last[0] = time.time(); new = len(saved) - first; pace = (time.time() - born) / new if new > 2 else None; clear_output(wait=True); print(f"{J['name']} on {CARD}: {len(saved)} of {total} pictures, {len(saved) / total * 100:.1f} %" + (f"  |  {pace:.1f} s a picture, about {hm((total - len(saved)) * pace)} left" if pace else "") + "\nLeave this tab open and connected. If it stops: Runtime > Run all, it goes on where it was.")
    threading.Thread(target=saver, daemon=True).start()
    try:
        for s, (a, b) in R.items():
            for attempt in range(3):
                miss = [n for n in range(a, b + 1) if (s, n) not in saved]
                if not miss: break
                try: draw(s, miss[0], b, tell)
                except RuntimeError as e:
                    if attempt == 2: raise
                    print(e, "- trying again")
                keep(True)
    finally: stop.set(); keep(True)
    left = total - len(saved); print("\nFINISHED: all pictures are in Google Drive, folder Blender Colab/" + J["name"] + "/raw" if not left else f"\n{left} pictures are missing. Run it again.")
if DRIVE: drive.flush_and_unmount()
if TURN_OFF_WHEN_FINISHED:
    print("The graphics card is switched off now, so it uses no more compute units."); time.sleep(5)
    from google.colab import runtime; runtime.unassign()'''
I = "# Blender on Google Colab\n1. Menu **Runtime > Change runtime type > L4 GPU** (or T4 GPU) **> Save**\n2. Menu **Runtime > Run all**\n3. Allow Google Drive, and choose **@ZIP@** when it asks\n\nLeave this tab open until it says that it has finished."
def cell(t, kind="code"): c = dict(cell_type=kind, metadata={"cellView": "form"} if kind == "code" else {}, source=t.splitlines(True)); c.update(dict(execution_count=None, outputs=[]) if kind == "code" else {}); return c
def write(to, zipname):
    f = lambda x: x.replace("@ZIP@", zipname); c = [cell(f(I), "markdown")] + [cell(f(x)) for x in (A, B, C, D)]
    for x in (A, B, C, D): compile(f(x), "cell", "exec")
    json.dump(dict(nbformat=4, nbformat_minor=0, metadata=dict(accelerator="GPU", colab=dict(name="Blender on Colab.ipynb", gpuType="L4", provenance=[]), kernelspec=dict(name="python3", display_name="Python 3")), cells=c), open(to, "w", encoding="utf-8"), indent=1)
