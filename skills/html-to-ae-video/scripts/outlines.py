"""Letter outlines for raised 3D letters.  python outlines.py <project> name="Word" font.ttf [name2="Word 2" font2.ttf ...]
Needs numpy, pillow and opencv (mgd's Python has them). Writes <project>/outlines.json for G.letters()."""
import json, sys
from pathlib import Path
import cv2, numpy as np
from PIL import Image, ImageDraw, ImageFont

P = Path(sys.argv[1]); a = sys.argv[2:]; S, M = 2400, 200; f = P / "outlines.json"
out = json.loads(f.read_text(encoding="utf-8")) if f.exists() else {}
for item, font in zip(a[::2], a[1::2]):
    name, word = item.split("=", 1); ft = ImageFont.truetype(font, S); w = int(ft.getlength(word)) + 2 * M
    im = Image.new("L", (w, 2 * S)); ImageDraw.Draw(im).text((M, int(1.3 * S)), word, 255, font=ft, anchor="ls")
    b = ((np.array(im)[::-1] > 127) * 255).astype(np.uint8); cs, _ = cv2.findContours(b, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)
    out[name] = [[[round((x - M) / S, 5), round(y / S, 5)] for x, y in cv2.approxPolyDP(c, 1.3, True)[:, 0].tolist()] for c in cs if cv2.contourArea(c) > 900]
    print(name, len(out[name]), "outlines")
f.write_text(json.dumps(out), encoding="utf-8")
