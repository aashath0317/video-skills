# Three looks: `start(look, brand)`

| | white | toy | dark |
|---|---|---|---|
| World | pale grey-white, endless, soft haze | the ground *is* a strong colour, white things on it | blue-black, far things nearly gone |
| Colour | brand colour, a little black | brand colour + one ground colour + white | brand colour glows against grey steel |
| Feels | clear, big, trustworthy | fun, young, loud | powerful, technical, night |
| For | company, logistics, energy, health, anniversary, events | games, food, shops, apps, sport, kids | industry, telecom, data, cars, security |
| Shapes | tiles, towers, ribbons, thin black details | thick, round, like toys; more overshoot | plates, steel, light lines, reflections |

Dark, glassy blockchain scenes with cuts and glitch transitions are something else: `easy-saas-film`, `references/blender-look.md`.

**Change the palette, not the parts.** Use names (`mat("satin", "body")`), then the whole film changes look with one word. Names: `brand ground body deep ink metal`, sky: `haze` (far) and `top`. Own values: `start("toy", brand="#0a7cff", ground="#ffd23a", haze="#ffd84f", top="#ffc21a")`. In toy, `haze` and `top` must be close to `ground`.

- **70 / 20 / 10:** quiet colour, second quiet colour, brand colour. The leader and the line carry the 10. One tower in eight, one tile in fifty may have it too.
- White things need edges: small gaps between tiles, ribs, thin black parts, soft shadows. White on white without them is empty.
- Materials: mostly `satin`. One hero in `metal`, `gold`, `glass` or `lacquer` is enough; glass needs something behind it.
- Haze is a trick in the material, not real fog: free and without noise. `near` = where it starts, `k` = how fast. When the logo looks pale, the camera is farther away than `near`: come closer with a shorter lens.
- Colours look weaker than the hex value: put `spec=.25` on brand surfaces, and judge a `--try` picture beside the real logo.
- The finish (glow, a trace of colour at the edges, dark corners, grain) is added by `world.mjs`. Do not add more.
