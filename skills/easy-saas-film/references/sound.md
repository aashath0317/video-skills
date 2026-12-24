# Sound

**No sound effects unless the user asks for them in this video**. Do not choose, make, generate or place any. Deliver voice and music; the user adds effects in After Effects. Say in the delivery message that there are none. Everything about effects below applies only when they are asked for.

Work in this order: voice, picture cut to the voice, music, effects, mix.

## Voice
- Calm, close, friendly. 128-160 words per minute over the whole film, pauses included. While speaking it is faster (about 180); the pauses make it calm.
- Read the script in ONE take, then cut it into lines: separate takes sound stitched.
- Write for the ear: short sentences, full stops where you want a pause, a comma where you want a breath. A one-word sentence ("Once.") makes a long pause: use it on purpose. Spell odd names the way they sound and check them.
- Order of choice: a recording the user gives; ElevenLabs with the user's OK; an offline system voice as a placeholder only (say so in the delivery).

**ElevenLabs, through the user's connected account (always the first choice, no key needed).** The tools are named `...elevenlabs...creative_...`; when they are listed but not loaded, load them with ToolSearch. Not there: ask the user to connect ElevenLabs in the app (Connectors or Plugins; its address is `https://api.elevenlabs.io/v1/mcp`) and sign in.
1. `creative_list_voices` for the voice the user named (Jessica of the approved films: "Jessica - Playful, Bright, Warm").
2. `creative_generate_speech` with the whole script as one prompt (the lines of `script.json` with an empty line between them), `model_id` `eleven_v4`, `generations_count` **1**, `estimate_only` true. Tell the user the credits, get a yes.
3. The same call with `estimate_only` false and the same `flow_id`. Never call it again to retry: it charges again.
4. `creative_get_flow_run_status` (free) with the `flow_id` and `session_ids`. In `media[0]` are `url` (the file) and `words` (every word with its times). Write the url to `vo-url.txt` and `{"words":[...]}` to `vo-words.json`, unchanged.
5. `node kit/take.mjs script.json vo --audio @vo-url.txt --words vo-words.json` (free) cuts it into one WAV per line and writes `vo/lines.json`. All words must be recognised.
Seen on 2026-12-24: about 0.5 credits per letter (half-price offer for connected apps at that time).

**Only when there is no connection:** the scripts with a key. `node kit/voice.mjs script.json vo --dry` (price), then `--voice ID`. It gives the same files. The key comes from `ELEVENLABS_API_KEY`. Never print it, never ask for it in chat.
- It spends the user's credits: tell them the price, get a yes, make ONE take, let them hear it before anything else.
- Cloned voices belong to real people: use one only if the user names it.
- Default model: `eleven_v4` (`--model` for another). It takes stability, similarity and speed, but no style setting. Start with stability .5, speed 1. For pauses use full stops or an ellipsis; it ignores break tags.
- Price seen on a Starter plan: about 0.4 credits per letter, less than the 1 per letter that `--dry` shows. The balance can update a few minutes late.
- Not sure which voice? Record 2 or 3 lines of the real script in 3-4 voices and let the user choose before the full take.
- The word times from v4 can be 0.3 s late. `voice.mjs` therefore cuts in the real pauses and corrects the times. Check that every line file starts and ends in silence (below -45 dB): a user heard words cut off before this was fixed, although a transcript had found every word.
- To cut a take again, use `--recut` (free). Never record again just to fix a cut.
- Every voice has its own pace (the same script ran 28.7 s with one voice and 33.1 s with another), so re-time the scenes after changing the voice.

Then place the lines: each scene starts about 4 frames before its first word. Set every picture's frame from the word times, not by feel.

## Music
- Only music the user gives, licensed music, or music made for the film. Never lift it from another video.
- 3-7 dB below the voice while it speaks (four films). Quieter under the hook; it opens when the product is named.
- Drop it out for about half a second to 2 s just before a big moment and come back on it. End with the picture and a short tail.
- With no voice, choose the music first and cut to it.

**ElevenLabs music, through the connected account first:** `creative_generate_in_flow` with `node_type` `music`, `model_id` `eleven_music_v2_5`, `generations_count` 1, `model_parameters` `{"duration_seconds": <film length + 2>, "lyrics_type": "instrumental"}`. The prompt describes the sound only: style, instruments, tempo, and when it opens, lifts and ends (in seconds). `estimate_only` first (562 credits for 45 s on 2026-12-24), get a yes, run it once, then `creative_get_flow_run_status` for the `url` and `curl -L -o audio/music-1.mp3 "<url>"`. It takes about a minute. Then measure it as below.

**Without a connection, with a key:** `node kit/music.mjs music.json track.mp3 --dry` shows the price, then run it without `--dry`. One part per section of the film, with its length in ms (example: `examples/tallo-ae/music.json`).
- Price seen on a Starter plan: 750 credits per minute (570 for 45.6 s). Ask first, and offer 2-3 styles in plain words.
- Pick a tempo where the big cuts fall on bar lines: at 96 BPM a bar is 2.5 s, so cuts near 12.5, 25 and 40 s fit.
- Write "instrumental only" and "vocals" in the negative styles for every part. Never name a real artist or song.
- The tempo and section starts came out exact (within 3 frames). The mood did not always: "sparse" gave 5 s of silence, and "quiet breakdown" was the loudest part. **Measure the loudness of every section before using it.**
- Repair before paying again: copy whole bars into a gap, filter and lower a part, set a level per scene (example: `examples/tallo-ae/edit_music.py`).
- The voice should be 4-9 dB above the music in EVERY scene, not only on average (check while it speaks).
- Licence: read the user's plan first. On Starter the terms (Oct 2026) say individual use only, no film, TV or radio, no release on music streaming services. Tell the user before client work.

## Effects (measured in 12 films)
**Few and small.** 71 clear separate sounds in 12 films: 0-16 in each, usually 1-9. About 7 in 10 are soft pops and small clicks, the rest whooshes and short tones. Films without a voice, or with real objects in them, use more.

| Where | Sound | Seen in |
|---|---|---|
| A click, "Send", a button that changes | small dry click, or a pop as the new state appears | 5 films |
| Something lands, drops in or joins a row | one soft pop each, same family | 3 films |
| Words that snap in one at a time | a light tick per word | 2 films |
| Something big passes or sweeps across | one airy whoosh | 4 films |
| A real object (printer, old software) | its own sound, quiet | 2 films |
| **After a cut** | a soft LOW thump, strongest 2-6 frames AFTER the cut | average of 241 cuts: +4.5 dB below 90 Hz, clearly above chance |

- **Do not put a rising whoosh before every cut.** On average the sound does not rise before cuts in these films.
- Not every cut gets a thump: choose the 4-7 strongest.
- Level: 6-14 dB under the voice for pops and clicks, a little more for thumps and whooshes. If you notice an effect as an effect, turn it down.
- One family: same softness and room for all. No cartoon sounds, no beeps, no typing noise under a voice.
- Sync to the frame where the state changes or the thing touches down, not where the move starts.

Connected account first: `creative_generate_in_flow` with `node_type` `sfx`, `model_id` `eleven_text_to_sound_v3`, one short literal description each. With a key: `node kit/sfx.mjs sfx.json OUT --dry`, then without `--dry`: makes them with ElevenLabs (credits, ask first). 5 to 7 sounds are enough for a film; use each one again.
- Price seen: about 10 credits per second of sound, so the 7 default sounds cost about 52. The tool prints the cost of each and stops at `--max` (300).
- In `mix.json` place effects with `{"file","at","under"}`: `at` is the frame of the HIT (many files hit 0.05-0.2 s after they start; the mixer lines this up) and `under` is how many dB below the voice.
- Starting levels that were used for Tallo: click 6, landing 8, pop 10-11, whoosh 10-13, tick and chime 12, thump 4 (it is so low that small speakers hardly play it).
- Do not sound every small thing: in a list of five ticks, sound only the one that matters. Tallo has 16 effects in 46 s, the most any of the 12 films had. Fewer is fine.
- Check: mix once without effects and once with them; the difference is the effects alone. Confirm each hit is on its frame, then transcribe again.

## Mix
`node kit/mix.mjs mix.json` (see the file's header). Target -16 LUFS, true peak -1.5 dB or lower. **Always do this test before sending:** transcribe the finished mix, line by line. Every word must be recognised. Loudness alone proves nothing: a film with 11 silent lines once passed the loudness check. If words are missing, first check the line files are not silent, then turn the music down 2 dB.
You cannot hear the result: say so, and ask the user to listen for name pronunciation, odd pauses and balance.
