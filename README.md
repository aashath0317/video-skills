# Video skills for Claude and ChatGPT

Say what your product is. You get a finished motion-graphics video **and** an After Effects project you can edit.

> Make a 2D video for my booking app

## Install (Windows, about 10 minutes)

You don't need a GitHub account.

1. **[Download the zip](https://github.com/aashath0317/video-skills/archive/refs/heads/main.zip)**, right-click it and choose **Extract All**.
2. Double-click **`install.cmd`**. It copies the skills for Claude and ChatGPT.
3. Double-click **`install-programs.cmd`**. It installs the free programs the skills need: Node.js, Python, FFmpeg and Git. Programs you already have are skipped.
4. Install [Google Chrome](https://www.google.com/chrome/) and [Adobe After Effects](https://www.adobe.com/products/aftereffects.html), if you don't have them.
5. Restart Claude or ChatGPT, open a **new** chat and say:

   > Set up mgd on this PC

If Windows shows a blue warning, click **More info**, then **Run anyway**.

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
| "2D, 5 seconds, logo animation, no voice" | One short clip |
| "Make this storyboard into a video" (add your files) | Your scenes, in your order |
| "Change the end text to Try it free" | Only that text changes |

It helps to add your logo, screenshots and brand colours.

## Voice and music (optional)

- **ElevenLabs:** use your own account. In Windows search, open "Edit environment variables for your account", click **New**, and enter the name `ELEVENLABS_API_KEY` and your key as the value. Restart the app. **Never paste the key into a chat.**
- **Your own music**, for example from Artlist: download the track and add the file to the chat.
- **Sound effects** are only added when you ask for them.

Check that your plan covers client work before you publish.

## Update

Download the zip again and run `install.cmd`. It keeps a copy of your older version.

## Something doesn't work?

| Problem | Try this |
|---|---|
| The app doesn't know "mgd" | Run `install.cmd` again, restart the app and open a new chat |
| "winget is missing" | Install **App Installer** from the Microsoft Store |
| A program is "not found" | Restart the PC once |
| After Effects isn't found | Tell the chat which version you have and where it is installed. The 2D scripts expect After Effects 2026 |
| Anything else | Copy the error into the chat |

<details>
<summary>What is inside</summary>

| Skill | What it does |
|---|---|
| `mgd` | Asks "3D or 2D?" and makes the 3D videos |
| `easy-saas-film` | Makes the 2D videos |
| `html-to-ae-video` | The engine for 3D |

- The skills are copied to `.claude\skills` and `.agents\skills` in your user folder.
- `easy-saas-film/kit/ae` holds the scripts of an earlier film. Its names, folder and length are set for each new project.
- The timing and layout numbers were measured on professional videos. Those videos are not included.
- Work by others: [three.js](https://github.com/mrdoob/three.js) (MIT) and the typeface [Inter](https://github.com/rsms/inter) (OFL).

</details>
