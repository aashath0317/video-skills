# Google Colab for a second Blender film, while the first one renders here. Rules: references/colab.md
#   python pack.py <project> [--first=0 --last=499]     -> <project>/colab/<name>-colab.zip and "Blender on Colab.ipynb": only what Blender needs. Finished pictures here are left out
#   python pack.py back <project> <zip or folder> ...   puts the pictures from Google Drive into the film. Never writes over a picture that is there
# Films made with render3d/shot.py (3d-brand-film, --style=blender) work as they are. Any other film: write colab.json into the project, the same fields as film.json below.
import json, os, re, subprocess, sys, zipfile, glob, io
from pathlib import Path
A = [a for a in sys.argv[1:] if not a.startswith("--")]; O = dict(a[2:].split("=", 1) for a in sys.argv[1:] if a.startswith("--") and "=" in a); STEP = 120
def film(P):   # what has to be drawn, in parts of up to 120 pictures, so that a stop costs little
    if (P / "colab.json").exists(): return json.loads((P / "colab.json").read_text(encoding="utf-8"))
    shot = P / "render3d/shot.py"; world = (P / "world.mjs").exists()
    if not shot.exists(): raise SystemExit("There is no render3d/shot.py. Combined films with a few 3D views draw quickly: render them here. For other films write colab.json (see the top of this file).")
    if not world and not re.search(r'bl:\s*"shot"', (P / "scenes.js").read_text(encoding="utf-8") if (P / "scenes.js").exists() else ""): raise SystemExit("This film does not use render3d/shot.py: it has its own way to draw. Write colab.json (see the top of this file).")
    n = int(subprocess.run(["node", "--input-type=module", "-e", 'import{LEN}from"./ae/film.mjs";console.log(LEN)'], cwd=P, capture_output=True, text=True, check=True).stdout.strip().splitlines()[-1]); a, b = int(O.get("first", 0)), int(O.get("last", n - 1)); parts = {}
    for i in range(a, b + 1, STEP): parts[f"P{i:05d}"] = [i, min(b, i + STEP - 1)]
    q = (P / ("world.mjs" if world else "render3d.mjs")).read_text(encoding="utf-8"); sm = re.search(r'opt\("samples",\s*(\d+)\)', q); sm = sm.group(1) if sm else "64"
    out = "render3d/raw/{n:04d}.png" if world else "render3d/pass/shot/{n:04d}.png"
    return dict(name=P.name, parts=parts, script="render3d/shot.py", args=["{range}", "1", sm] + (["render3d/raw"] if world else []), out=out, files=[])
def main(P):
    J = film(P); J.setdefault("files", []); there = lambda n, s: (P / J["out"].format(scene=s, n=n)).exists()
    J["parts"] = {s: r for s, r in J["parts"].items() if not all(there(n, s) for n in range(r[0], r[1] + 1))}
    if not J["parts"]: raise SystemExit("Everything is drawn already.")
    F = {f for g in ("render3d/*.py", "render3d/*.json", "render3d/*.svg", "render3d/tex/**/*", "fonts/*", "timing.json", "*.svg", "logo/*.svg", "brand/*.svg") for f in P.glob(g) if f.is_file()}; F |= {P / f for f in J["files"]}; code = "\n".join(f.read_text(encoding="utf-8", errors="replace") for f in F if f.suffix == ".py")
    F |= {f for f in P.rglob("*") if f.is_file() and f.suffix.lower() in (".blend", ".glb", ".gltf", ".hdr", ".exr", ".jpg", ".png", ".svg", ".ttf", ".otf") and f.name in code and not any(x in f.parts for x in ("raw", "pass", "try", "frames", "colab", "kit", "ae"))}
    far = sorted(set(re.findall(r"""["']((?:[A-Za-z]:[\\/]|/Users/|/home/)[^"']+)["']""", code)));
    if far: print("LOOK: these addresses exist only on this computer, Colab will not find them:\n  " + "\n  ".join(far))
    out = P / "colab"; out.mkdir(exist_ok=True); name = re.sub(r"[^\w-]+", "-", J["name"]).strip("-").lower(); Z = out / f"{name}-colab.zip"
    with zipfile.ZipFile(Z, "w", zipfile.ZIP_DEFLATED) as z:
        for f in sorted(F):
            n = f.relative_to(P).as_posix(); s = f.read_bytes()
            if f.suffix == ".py" and b'"OPTIX" if kind == "OPTIX"' in s:   # Colab has no OptiX noise filter: Blender's own one, on the graphics card
                t = s.decode("utf-8"); a = 'c.denoiser = "OPTIX" if kind == "OPTIX" else "OPENIMAGEDENOISE"'
                if t.count(a) != 1: raise SystemExit(f"{n}: the noise filter is set in another way, change it by hand for Colab")
                s = t.replace(a, 'c.denoiser = "OPENIMAGEDENOISE"; c.denoising_use_gpu = True').encode("utf-8")
            z.writestr(n, s)
        L = json.dumps({k: J[k] for k in ("name", "parts", "script", "args", "out")}, indent=1); z.writestr("film.json", L)
    old = out / "film.json"; have = json.loads(old.read_text(encoding="utf-8"))["parts"] if old.exists() else {}; M = json.loads(L); M["parts"] = {**have, **M["parts"]}; old.write_text(json.dumps(M, indent=1), encoding="utf-8")   # back needs it
    import notebook; notebook.write(out / "Blender on Colab.ipynb", Z.name)
    total = sum(b - a + 1 for a, b in J["parts"].values()); mb = Z.stat().st_size / 1e6; print(f"{Z}  {mb:.1f} MB | {total} pictures in {len(J['parts'])} parts" + ("\nLOOK: large. Is everything in it needed?" if mb > 200 else ""))
def back(P, src):
    J = json.loads((P / "colab/film.json").read_text(encoding="utf-8")) if (P / "colab/film.json").exists() else film(P); new = kept = bad = 0; want = {(s, n) for s, (a, b) in J["parts"].items() for n in range(a, b + 1)}
    def take(name, read):
        nonlocal new, kept, bad
        m = re.search(r"(?:^|/)raw/([^/]+)/(\d+)\.png$", name.replace("\\", "/"))
        if not m or (m[1], int(m[2])) not in want: return
        to = P / J["out"].format(scene=m[1], n=int(m[2]))
        if to.exists() and to.stat().st_size > 5000: kept += 1; return
        b = read()
        if len(b) < 5000 or b[:8] != b"\x89PNG\r\n\x1a\n" or b[-8:-4] != b"IEND": bad += 1; return   # cut off on the way
        to.parent.mkdir(parents=True, exist_ok=True); t = to.with_suffix(".part"); t.write_bytes(b); os.replace(t, to); new += 1
    for s in src:
        s = Path(s)
        if s.is_dir():
            for f in s.rglob("*.png"): take(f.as_posix(), f.read_bytes)
        else:
            with zipfile.ZipFile(s) as z:
                for i in z.namelist(): take(i, lambda i=i: z.read(i))
    miss = [(s, n) for s, n in sorted(want) if not (P / J["out"].format(scene=s, n=n)).exists()]; print(f"{new} new pictures, {kept} were there already" + (f", {bad} damaged: download them again" if bad else "") + f" | still missing: {len(miss)}" + (f" (first: {miss[0][0]} {miss[0][1]})" if miss else ". The film is complete"))
sys.path.insert(0, str(Path(__file__).resolve().parent))
if not A: print(open(__file__, encoding="utf-8").read().split("import json")[0])
elif A[0] == "back": back(Path(A[1]).resolve(), A[2:])
else: main(Path(A[0]).resolve())
