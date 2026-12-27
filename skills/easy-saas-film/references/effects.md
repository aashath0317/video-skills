# Sound effects

**Only when the user asks for them in this video.** Then make a full set, not a handful. What the user said about three versions of one 60 s film (2026-12-26):

| Version | Effects | Verdict |
|---|---|---|
| 1 | none | "the only issue is sound design" |
| 2 | 34, playful: pops, boings, twinkles, a "nope" | "a lot of effects need to be added, not enough, but a lot of the sounds don't match, not related"; volume uneven |
| 3 | 91, real: paper, envelopes, keys, marker, pencil, wood, glass, padlock, soft air | approved: "it's good" |

## The three rules
1. **The sound of the thing itself.** Look at the picture and ask: what would this make in a room? An envelope slides, a tile knocks on the floor, a marker rubs over paper, a padlock clacks. Screen things have their own known sounds: mouse click, key press, error tone, message ding. No pops, boings, chimes or twinkles for things that would not make them. Only a drawn cartoon character may sound like a cartoon (skill `logo-promo`).
2. **Every visible action, on its frame.** Not only the big moments: each letter typed, each tile that lands, each person who gets a file, each scene change (soft air). In the approved film 1.5 effects a second; no stretch longer than 3 s without one while something happens.
3. **One loudness scale.** Set against the voice, never by feel. `kit/effects.py` does it.

## Steps
1. **List the actions.** Go through the scene code and numbered pictures of the whole film (every 8th frame on sheets). Per action: frame, what is seen, its real sound, left or right. Frames come from the code or the pictures: where it touches, lands, closes or appears, not where the move starts.
2. **Which sounds are needed.** Group the list: about 25 to 30 different sounds carry 90 effects, because one block, cut and pitched, serves ten tiles. The user's own files come first when there are any that fit.
3. **Price and yes.** Name the number of sounds and the credits before making any: 1 to 5 credits each (1 for half a second, 5 for three seconds, half-price offer of December 2026), so 50 to 70 for a 60 s film with some repeats. Ask at the same time how it should feel only if the picture leaves it open.
4. **Make them** (connected ElevenLabs account): `creative_generate_in_flow`, `node_type` `sfx`, `model_id` `eleven_text_to_sound_v3`, `generations_count` 1, `model_parameters` `{"duration_seconds": .5 to 3, "prompt_influence": .6}`, all with one `flow_id`, many calls in one message. Then `creative_get_flow_run_status` with up to 14 `session_ids`; a long answer is saved to a file. `<python> kit/effects.py get <that file> <generation id>=<name> ...` puts them into `audio/sfx/`. Never repeat a call because it seems slow: it charges again.
5. **Look inside:** `<python> kit/effects.py look`. It shows where the hits are and which takes are too weak or too dull. Make those again once with other words.
6. **Place them:** copy `kit/effects-example.py` to `sfx.py` in the project, write the cue list, run it with a Python that has numpy (`python <skill mgd>/scripts/setup.py --python` names one; when there is none, the tool prints how to add numpy in the project folder, about 20 MB: ask first). It cuts, pitches, adds one small room, sets left and right, levels, mixes the film and writes the parts for After Effects.
7. **Read its table.** Every row about where it was wanted; "over voice and music" between -14 and +5 dB with the middle near -7. "Covered": move it a few frames into a gap, or take a brighter sound. Then transcribe the finished mix: every word must be recognised.
8. **After Effects:** `node ae/make.mjs`. Every effect is its own layer, "Effect: <name>", so the user can mute or move it. Give the names plain words.
9. Tell the user you cannot hear it, and ask for the time of anything that is wrong ("30 s, marker too loud").

## Loudness (against the voice; without a voice against the music)
The user, 2026-12-26, after several finished films: "the sfx need to be a little low, and the VO needs more sound a bit". All values below are therefore 3 dB lower than in the first approved films, and `kit/mix.mjs` lifts the voice by 2 dB (`"voiceUp"` in `mix.json`). Do not raise the effects again to make them "heard".

| Word | dB | For |
|---|---|---|
| `BIG` | -3 | the 2 to 4 main moments: logo closes, lock shuts |
| `MID` | -7 | an action the story is about |
| `SMALL` | -10 | a small action, a follow-up |
| `SOFT` | -13 | air at a scene change, one of many quick ones |
| `BED` | -17 | a sound that lies under a whole scene |

An effect that voice and music cover comes up by at most 3 dB, one that stands alone goes down by at most 3 dB. That is what made them feel even.

## How a sound sits on its frame
- `"hit"`: its loudest moment is on the frame. Landings, clicks, passes, scene changes.
- `"start"`: it begins there. Typing, writing, tones.
- `"end"`: it stops there. A storm that stops on a word.
- Many small things at once (a hundred tiles, balls on glass) are one sound made with `row(...)`: single hits at the real times, each a little higher or lower and softer or louder.
- A row of the same thing uses one sound at different pitches (`st` 0, 2, -1, 1), not different sounds.

## Prompts that worked
Short and literal: the thing, what happens once, "realistic, close-mic, dry". "Heavy steel padlock pressed shut, metal shackle sliding in and one solid locking clack". For something small add "loud, clean recording". Came out too weak at first: a mouse click, a ball on glass ("marble hitting a glass jar" worked), a glass dome ("wine glass tapped once with a fingernail" worked), a wooden figure.
Typing: ask for 3 s of clear separate key presses and cut single ones out. Air for scene changes: take the rumble out with `high(..., 130)`.

## Traps
- After Effects holds the sound files of an open project. The tool leaves files alone that did not change; for new effects in a film the user already has, work in a new version.
- Run `sfx.py` again after the voice, the music or the cut times change.
- `kit/sfx.mjs` (with a key) only when there is no connection.
- Also approved ("they're good", 2026-12-26): the FydBlock film, 136 real sounds in 56.6 s (2.4 a second), none longer than 3 s apart.
- The peak that `finish` prints stays at -1.5 dB or lower by itself: the mixer holds short peaks down with a limiter (no extra `alimiter` step any more).
- A very short sound (mouse click, marker stroke) can be too spiky to get loud enough. Take the spike off with `np.tanh(3 * norm(y))` before placing it.
