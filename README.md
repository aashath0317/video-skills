# Video skills for Claude Code

Tell Claude the product and "2D" or "3D". You get a finished motion-graphics video and an editable After Effects project.

| Skill | What it does |
|---|---|
| `mgd` | The front door: asks "3D or 2D?", makes the 3D videos |
| `easy-saas-film` | Makes the flat 2D videos |
| `html-to-ae-video` | The engine `mgd` uses for 3D |

## Install on Windows (no git, no GitHub account)

1. Press **Code > Download ZIP** at the top of this page. Right-click the zip and choose **Extract All**.
2. Open the folder and double-click `install.cmd`. If Windows shows a blue warning: **More info**, then **Run anyway**.
3. Install the programs the skills use, one by one in PowerShell:

   ```powershell
   winget install --id OpenJS.NodeJS.LTS -e
   winget install --id Python.Python.3.12 -e
   winget install --id Gyan.FFmpeg -e
   ```

   You also need Google Chrome and Adobe After Effects (`easy-saas-film` expects After Effects 2026).
4. For a voice: add your own ElevenLabs key as the environment variable `ELEVENLABS_API_KEY`. Never paste it into a chat.
5. Start a new Claude Code session and say: **Set up mgd on this PC**

Then: "Make a 2D video for <product>".

To update, download the zip again and run `install.cmd`. Your older copy is kept next to the skills folder.

## Good to know

- `easy-saas-film/kit/ae` holds the scripts of an earlier film: its names, folder and length are set per project before the first build.
- The timing and layout numbers were measured on professional videos. The videos and their frames are not in this repository.
- Included work of others: [three.js](https://github.com/mrdoob/three.js) (MIT) and the typeface [Inter](https://github.com/rsms/inter) (OFL).
