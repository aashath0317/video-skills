# The second Blender film goes to Google Colab

One Blender film at a time on this computer; the next one that has to be drawn at the same time goes to Colab. Ask the user once before the first use: it needs their Google account, uses their Colab compute units, and the film's files go to Google. For client work or unpublished brands ask every time.

Measured with the same 10 full-size pictures: RTX 2080 alone 11.4 s a picture, Colab with an L4 4.8 s. Two films at once on the RTX 2080: about 24 s each instead of 6. An L4 uses about 1.7 to 1.9 units an hour; 1,000 pictures are about 3 units. Two Blenders at once on one L4 bring nothing (2.36 and 2.29 s a picture, the card is busy 79 and 95 %): free memory is not free speed.

## Is a second film coming?
`node kit/progress.mjs list` shows what is rendering. `render3d.mjs` and `world.mjs` stop by themselves when another film is drawing here ("ANOTHER FILM IS RENDERING"). Under about 150 pictures, or when the other film has less than 20 minutes left: wait instead. Paused films do not count. After Effects renders only on this computer.

## Steps
1. Test pictures and all corrections **before** that, on this computer. Colab only draws the finished film.
2. `<python> <easy-saas-film>/tools/colab/pack.py <project>` makes `<project>/colab/` with the package and a notebook. Films with their own drawing script need a `colab.json`: `{"name","parts":{"S01":[0,117]},"script":"render3d/draw.py","args":["{scene}","{range}","1","64","raw"],"out":"render3d/raw/{scene}/{n:04d}.png","files":["timing.json"]}`; the script must skip pictures that exist or accept a range.
3. `node <easy-saas-film>/tools/colab/run.mjs <project>` in the background. It opens a Colab tab through Google's `colab-mcp`, sends the film, draws, and shows the progress on http://localhost:47800.
4. **Tell the user at once what only they can do** in that tab: allow the connection (Chrome may also ask about the local network), Runtime > Change runtime type > **L4 GPU** > Save, allow Google Drive. Then leave the tab open and connected. Never tell them to disconnect a session while a film is drawing.
5. Finished: the session switches itself off. The user downloads the folder `Blender Colab/<film>/raw` from Google Drive (it comes as one or more zip files). `<python> pack.py back <project> <zip> ...` puts the pictures in, checks them and names what is missing. Then `node world.mjs` finds them and does the rest; with `--style=blender`: `node render3d.mjs --shot --drawn`.

## Good to know
- **One scene, one graphics card.** Colab has no OptiX noise filter, so the package uses Blender's own one. The grain is a little different: do not mix both inside one scene. Give Colab whole scenes, or the whole film.
- Do not let this computer draw the same pictures meanwhile: pause the film on the progress page.
- It stopped, or the tab was closed: start `run.mjs` again (or Runtime > Run all). Finished pictures are kept in Google Drive.
- No `colab-mcp`: the notebook works by hand (colab.research.google.com > Upload). Install only after the user's yes: `uv tool install --python 3.13 git+https://github.com/googlecolab/colab-mcp`.
- An answer from Colab over 1 MB closes the connection: never show large pictures in a cell.
- Colab's rules allow it (no remote desktop, no web server), but sessions end after at most 12 hours, or when the units are used up.
