# Video skills for Claude and ChatGPT

Say what your product is. You get a finished motion-graphics video **and** an After Effects project you can edit.

> Make a 2D video for my booking app

## Install (about 10 minutes)

You don't need a GitHub account.

**[Download the zip](https://github.com/aashath0317/video-skills/archive/refs/heads/main.zip)** first.

### Windows

1. Right-click the zip and choose **Extract All**.
2. Double-click **`install.cmd`**. It copies the skills and installs the two typefaces.
3. Double-click **`install-programs.cmd`**. It installs the free programs the skills need: Node.js, Python, FFmpeg and Git. Programs you already have are skipped.

If Windows shows a blue warning, click **More info**, then **Run anyway**.

### Mac

1. Double-click the zip to unpack it.
2. Install [Homebrew](https://brew.sh) if you don't have it. It is needed for the free programs.
3. Open **Terminal**, type `bash` and a space, drag the file **`install-mac.sh`** into the window, and press Return.

On a Mac, save your work and **quit After Effects** before Claude builds a project. The first time, macOS asks whether the app may control After Effects: click **Allow**. The Mac scripts are new and have not been tested on a real Mac yet.

### Both

1. Install [Google Chrome](https://www.google.com/chrome/) and [Adobe After Effects](https://www.adobe.com/products/aftereffects.html), if you don't have them.
2. Restart Claude or ChatGPT, open a **new** chat and say:

   > Set up mgd on this computer

## For the best quality

- Use the **strongest model** and **high effort**. The films these skills were tuned on were made with Claude Opus 5.6 on high. A smaller model makes simpler scenes.
- Start a **new chat** for each video.
- Send your logo and real screenshots.

## Which app can I use?

| App | Works? | How to start |
|---|---|---|
| **Claude Code** (desktop app or terminal) | Yes. Made and tested here | Say "use mgd" |
| **ChatGPT desktop app** | Should work, not tested yet | Type `@` and choose `mgd` |
| **Codex** (terminal or code editor) | Should work, not tested yet | Type `$mgd` |
| ChatGPT or Claude in a web browser or on a phone | No | They can't open After Effects on your PC |

In ChatGPT and Codex, choose a project folder and approve the commands when it asks. After Effects and the video tools have to run on your PC.

## Make a video

| Say this | You get |
|---|---|
| "Make a **2D** video for my booking app" | Flat, clean SaaS style |
| "Make a **3D** video for my booking app" | 3D objects with soft light |
| "Make a **Combined** video for my booking app" | The 2D story, with real 3D objects only in the few scenes that need them |
| "Make a Combined video for my booking app **with Blender**" | The same, with real glass, metal and marble |
| "Make a 3D video **with Blender** for a blockchain brand, dark cyber look" | Whole scenes made in Blender |
| "Make a **3D brand film** for my company, white look" | One camera flight through a 3D world that builds itself and ends in your logo |
| "Make a **10 second logo promo** for my brand" (add your logo as an SVG) | Your logo, built by one idea that fits only your brand |
| "Make this storyboard into a video" (add your files) | Your scenes, in your order |
| "Change the end text to Try it free" | Only that text changes |

It helps to add your logo, screenshots and brand colours.

## 3D brand films

For companies whose product is hard to show on a screen: logistics, energy, industry, building, finance, telecom, events. One small object in your brand colour travels through a quiet 3D world. Floors, cities, bridges and machines build themselves around it, and the way it took becomes your logo.

- **Needs [Blender 5](https://www.blender.org/download/)** and a good graphics card.
- **Three looks:** white, toy colours or dark. The white one was made as a full film; the other two were only tested with single pictures.
- **Time:** 16 seconds took 34 minutes in Blender on an RTX 2080. You can see the whole flight as a quick grey preview first.
- **In After Effects** the titles are live text. The 3D world is a finished clip.

For an app or website, the 2D or Combined look explains it better.

**Focus blur:** in Blender films the main object is sharp, and the background is soft but still easy to recognise. Want another amount? Say "less blur" or "more blur". It is part of the Blender pictures, so changing it later means drawing them again.

## Logo promos

A logo promo is not a small product video. One character or object from your brand's world builds the logo.

1. Add your logo as an **SVG** file. A PNG doesn't work, because the letters have to move one by one.
2. Claude studies the brand and the shapes in the logo, and shows you **three ideas as picture strips**.
3. You pick one, and say whether you want sound effects. You see the price before anything is made.
4. You get the video and the After Effects project. The logo at the end is exactly your official one.

Good lengths are 5 to 10 seconds. Logo promos are flat 2D so far; 3D ones have not been tried yet.

## Blender (optional)

For 3D and Combined videos Claude asks "Blender or built-in 3D?".

- **Built-in:** soft, matte objects. Nothing to install, and you can still turn and recolour them in After Effects.
- **Blender:** real glass, metal, marble and dark cyber scenes. Install [Blender 5](https://www.blender.org/download/) first. It needs a good graphics card and more time: about 9 extra minutes for a 45-second Combined video, and about 25 minutes for every 5 seconds of a full Blender scene (measured on an RTX 2080). Tested on Windows with an NVIDIA card only.

On Windows, After Effects stays open with the finished project.

**Cyber transitions:** 3D videos made with Blender in the dark cyber look can change scenes with a spin zoom, a lens zoom with shake, or glitch strips. Claude picks the cuts that suit them. They are layers in the After Effects project, so you can switch each one off. After Effects must run in English. 2D and Combined videos do not use them.

## Live progress of long renders

While Blender or After Effects renders, open **http://localhost:47800** in any browser on the same computer. Claude opens it for you when it can. Every video that is rendering has its own card with the percentage, the time left and the newest picture. **Pause** freezes a video where it is, so another one can go faster; **Continue** carries on from there. A paused video still uses memory, and a restart of the computer ends it. Nothing leaves your computer.

**Two Blender films at once?** The second one can be drawn on Google Colab while the first runs on your computer. Claude asks first. It needs a Google account and uses your Colab compute units; an L4 card draws about 1,000 pictures for 3 units.

## Voice and music (optional)

- **ElevenLabs:** connect your own ElevenLabs account in the app (under Connectors or Plugins) and sign in. No key is needed. You see the price first, and nothing is made before you say yes.
- No connection possible? Then use a key. Windows: search for "Edit environment variables for your account", click **New**, and enter the name `ELEVENLABS_API_KEY` and your key as the value. Mac: open Terminal, run `touch ~/.zshrc && open -e ~/.zshrc`, add the line `export ELEVENLABS_API_KEY="your key"` and save. Restart the app. **Never paste the key into a chat.**
- **Your own music**, for example from Artlist: download the track and add the file to the chat.
- **Sound effects** are only added when you ask for them: write "add sound effects". Then every action you see gets its real sound (paper, keys, a padlock, a mouse click), all evenly loud. A 60-second film costs about 50 to 70 ElevenLabs credits. In After Effects each effect is its own named layer, so you can mute or move it.

Check that your plan covers client work before you publish.

## Update

Download the zip again and run `install.cmd` (Mac: `install-mac.sh`). It keeps a copy of your older version.

## Something doesn't work?

| Problem | Try this |
|---|---|
| The app doesn't know "mgd" | Run the installer again, restart the app and open a new chat |
| "winget is missing" | Install **App Installer** from the Microsoft Store |
| A program is "not found" | Restart the PC once |
| After Effects isn't found | Tell the chat which version you have and where it is installed. The newest version in the normal folder is found by itself |
| Anything else | Copy the error into the chat |

<details>
<summary>What is inside</summary>

| Skill | What it does |
|---|---|
| `mgd` | Asks "2D, 3D or Combined?" and makes the 3D videos |
| `easy-saas-film` | Makes the 2D and the Combined videos, and 3D videos with Blender |
| `html-to-ae-video` | The engine for 3D |
| `logo-promo` | Makes logo promos, logo animations, intros and outros |
| `3d-brand-film` | Makes 3D company and event films with one flying camera (Blender) |

- The skills are copied to `.claude\skills` and `.agents\skills` in your user folder.
- Six finished sample films with invented brands and one Blender scene are inside. Every new video starts from one of them.
- The timing and layout numbers were measured on professional videos. Those videos are not included.
- Work by others: [three.js](https://github.com/mrdoob/three.js) (MIT) and the typefaces [Inter](https://github.com/rsms/inter) and [DM Sans](https://github.com/googlefonts/dm-fonts) (OFL).

</details>
