---
name: logo-promo
description: Makes a logo promo, logo animation, logo reveal, logo intro, outro, sting or brand ident (3 to 15 seconds) from a brand's real logo - studies the brand and the shapes in its logo, finds one idea that fits only this brand, lets one object from the brand's world build the logo, and delivers a video plus an editable After Effects project. Not a small SaaS film - no feature scenes, no screens, no slogans before the logo. Use whenever the thing to show is the logo itself, also when the user says "10 second logo promo", "animate my logo", "intro for my channel" or "like the Fiverr logo animations". For a video that explains a product use mgd.
---

# Logo promo

**The logo is the whole film.** One object from the brand's world does what it always does, and by doing it, it builds the logo. Popcorn bucket, popcorn flies, popcorn becomes the letters. Shop, the shop turns, its awning is the T.

It is **not** a short SaaS video. A first try for a trading app was rejected for that: three scenes with a word each (Trade, Pay, Earn), then an end card. Banned here:
- scenes with cuts, features, benefits, screens, cards, cursors, pointers, a word per scene, "problem and answer"
- a slogan before the logo. The only words are the name in the logo and, at the very end, one small tagline
- a generic effect that would fit any logo: light sweep, particles that gather, glitch, letters that only fade or slide in, a ring that draws itself around it

## Steps
1. **Get the real logo as SVG** and look at the brand. No SVG: ask for it, or take it from the brand's own press page (say which file, from where). Never redraw a logo, never trace a PNG by hand.
2. **`node <skill>/starter/new.mjs <project> logo.svg`** starts the project and cuts the logo into its real parts: look at `logo-parts.png`.
3. **Find the idea** with `references/brand-to-idea.md`. **Every film is new:** first read `references/unique.md` of the skill `easy-saas-film`. The idea grows out of this brand and repeats nothing from earlier films or samples. Write `IDEA.md`: brand facts, what each shape of the logo looks like, 5 or more ideas, the tests, the choice.
4. **Show the best three ideas as pictures and ask once.** Draw a strip of four moments for each (one HTML page, screenshot, about 1900 wide, with the real logo parts), send it, then one question dialog: which idea, and 2D or 3D if they have not said it. If they said "just make it", take the best idea and go on. After that no more stops.
5. **Write the beats** (`references/craft.md`): what happens on which frame, and what turns into what. Put them on the hits of the music.
6. **Build `scenes.js`** (`references/build.md`). Learn from the sample that is in it, then replace it. Render, look at a sheet of every 4th frame, then close-ups of every change of shape.
7. **`node check.mjs`**, correct every LOOK. Then sound, then **straight on to After Effects** without asking: `ae/make.mjs`, `ae/compare.mjs`, `ae/render.mjs`. Deliver the MP4 and the `.aep` together.
8. **Learn from it: craft, never ideas.** After the delivery write down what the film has used up; after the user's answer put repairs and clear wishes about craft into the skill: `references/learning.md` of `easy-saas-film`.

3D: read `references/3d.md`. The idea and the rules stay the same.

## Is it good? (answer before showing it)
- **Swap test:** put another company's logo at the end. Does it still work? Then the idea is not good enough. Go back to step 3.
- **Silent test:** someone who does not know the brand can say what it does, or feels the right thing about it.
- **One object:** can you name it in two words? Is it on screen from the first half second, and does it end up *inside* the logo?
- **The odd thing:** if the logo has something odd (a raised letter, a gap, a tail), does the film explain it?
- Every change is a change of shape or a push, never a cut or a fade.
- **The ground** behind the finished logo comes from the logo or the brand. Would it fit another brand too? Then change it.
- Things that open or fold turn around a real joint, and no mask edge draws a line through a letter (`references/craft.md`).
- The finished logo is exactly the official one and stands still for at least 1.8 seconds (1.5 in a 5 second film).

## More rules
- Voice: none. Music: yes, ElevenLabs through the connected account (price first, wait for the yes) or a file of theirs. **No sound effects unless they ask**; a logo promo gains a lot from them, so offer them in the same dialog as the ideas, with the price.
- Words simple, no lessons, deliver finished videos. Real brands: a practice film is not to be published as if the brand had ordered it, and a brand guide may forbid moving the logo: say so once.
- After Effects stays open; never close it or touch other projects.
