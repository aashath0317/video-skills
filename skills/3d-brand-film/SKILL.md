---
name: 3d-brand-film
description: Makes full 3D brand films in Blender in the "3D broadcast design" style of corporate, event and company promo videos - one brand colour fills a whole world, one flying camera goes through it, one object leads the way, and cities, bridges, machines and maps build themselves from pieces until the last thing becomes the logo - delivered as a video plus an editable After Effects project with live titles. Three looks (white, toy colours, dark). Use when the user asks for a 3D brand film, 3D company or corporate video, event opener, broadcast design, or 3D promo with a flying camera. Not for screen-heavy product demos (easy-saas-film, mgd) or logo-only clips (logo-promo).
---

# 3D brand film

**One brand colour. One flight. One leader.** A small thing in the brand's colour travels through a quiet world. Wherever it comes, the world builds itself: floors rise, towers stand up, a bridge snaps together out of plates. The camera never lets go of it. In the end the way it took *is* the logo.

It sells a feeling of size and order, so it fits companies whose product is hard to show on a screen: logistics, energy, building, industry, finance, telecom, events, anniversaries, app platforms. When the product is a screen, `easy-saas-film` explains it better: say so.

Needs next to it: the skills `easy-saas-film` and `html-to-ae-video`, **Blender 5** and a good graphics card. No Blender: say so and offer 3D built-in (`mgd`).

## Steps
1. **The brand.** Real logo (SVG), its colour, what the company really does, who watches. Never invent numbers, customers or claims.
2. **The story in one line and the leader.** **Every film is new:** first read `references/unique.md` of the skill `easy-saas-film`. The idea grows out of this brand and repeats nothing from earlier films or samples. `references/story-and-flight.md`. Write `FILM.md`: the leader, 4 to 6 places, what builds itself in each, how one place opens the next, the words, the end.
3. **Ask once**, in one dialog: which look (white, toy, dark: `references/looks.md`), voice or only words, music with its price. Skip what they already said. Then no more stops until the video is ready, unless they want to see test pictures first.
4. `node <skill>/starter/new.mjs <project>`: a finished sample film. Read `render3d/shot.py` once, then replace everything under "the way" with your own places (`references/toolbox.md`). **Never deliver the sample's parcel, city, bridge and clock again for another brand.**
5. `node world.mjs --try=12,60,140,...` one picture per place, real light. Look at full size, correct.
6. `node world.mjs --move` the whole flight in grey, about a minute. Look at a sheet of every 9th picture and run `node kit/alive.mjs render3d/move.mp4`. **All corrections of movement happen here**, before the long render.
7. Another film is rendering here? Then this one is drawn on Google Colab: `references/colab.md` of `easy-saas-film`. Open the live progress page (`node kit/progress.mjs`, http://localhost:47800), tell the user the time, then `node world.mjs` in the background. It can be stopped and goes on where it was.
8. Words in `scenes.js` (`T(...)`), film: `node kit/render.mjs film.html frames --scale 1.5`, `node kit/encode.mjs frames film_silent.mp4`, sound with `kit/mix.mjs`.
9. **Straight on to After Effects:** `node ae/make.mjs`, `node ae/compare.mjs --step 40`, `node ae/render.mjs`. Deliver the MP4 and the `.aep` together.
10. **Learn from it: craft, never ideas.** After the delivery write down what the film has used up; after the user's answer put repairs and clear wishes about craft into the skill: `references/learning.md` of `easy-saas-film`.

## Is it good? (answer before showing it)
- **Name the leader in two words.** Is it on screen, or leaving it for a reason, from the first second to the logo?
- **Swap test:** would the places still make sense for another company? Then they are decoration. Change them.
- **Every place builds itself**, just before the leader arrives. Nothing important is simply standing there, nothing arrives after the camera has passed.
- **No cut** in a film up to 20 s, at most one every 6 to 8 s in a longer one, and then hidden (through a hole, behind a wall, white or dark filling the picture).
- **One colour.** Take the brand colour away: is the rest grey, white or one ground colour? Good. A second bright colour only when the logo has two.
- **Focus:** the leader is sharp in every picture, and what is behind it is soft but you can still say what it is.
- The camera is moving on nearly every frame and slows down for the logo, which stands for at least 2 s.
- **The logo's place** comes from the logo or the brand (a shape of it very large, the brand's material, the last place), with depth, light and a calm middle; never empty black or white.
- Words: 2 to 6 per place, on the empty sky, never over the busy part.
- The picture is never empty on one half for more than half a second: something is rising, passing the lens or far away in the haze.

## More rules
- Simple words, finished videos, no lessons. After the look question go straight on to After Effects.
- Voice, music and effects through the connected ElevenLabs account: price first, wait for the yes. **No sound effects unless they ask**; then follow `references/effects.md` of the skill `easy-saas-film` (every visible action gets its real sound; `kit/effects.py` is in every project).
- A rendered 3D logo stays as it is to the last picture: never fade a flat one over it, the shades jump.
- Keep the Blender quality (48 samples or more for this style); Blender and After Effects never render together.
- After Effects stays open, never close it or touch other projects. A project the user has opened is theirs: change inside it.
- Real brands in a practice film: not to be published as if the brand had ordered it.
