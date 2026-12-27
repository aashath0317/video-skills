# What makes a film good enough

Learned from films the user approved ("amazing") and rejected. Read this before the shot list and again before you show a film. Passing the checks is not the goal: a film once passed every check and was still "not good".

## Approved, so start from these
| Sample film | Look | Why it works |
|---|---|---|
| `starter/` (Onetable, 45 s) | light, product screens, people | one budget file becomes five that disagree, then one sheet. The first picture comes back solved |
| `starter-art/` (Tween Studio, 54 s) | dark violet, drawn story | one poster sits still, is scrolled past, is taken apart, and at the end comes alive |
Both: 13 scenes in about 50 s, one sentence and one picture per scene, about 3.5 s each. Problem over and name said by a quarter of the film.

## Idea first
- **One thing carries the story** and comes back changed: a file, a poster, a cell. Every scene does something to it.
- **A small true story beats a list of features.** "You send out the budget. Four people change it. Now there are five budgets." Name the everyday trouble in things people have seen on their own screen (`Budget_final_USE_THIS.xlsx`).
- **The end answers the beginning:** the same picture as scene 1 or 4, now right.
- Sample numbers must add up, on every screen where they appear.

## Rejected, so never again
| The user said | What was wrong | Do |
|---|---|---|
| "motion looks stopped", dead cuts | the old scene vanished, the new one built up from an empty frame | the main things of the new scene are on screen at the cut, already moving |
| "every video looks like a desk" | everything on one canvas, the camera slid between places | every scene is its own place with its own layout and scale |
| "every scene looks the same layout" | title top, card left, person right, 21 times | no two neighbours share a layout; change the size of things before the content |
| "the circle is not needed" | a dot was added to every scene to link them | link scenes with the real object, never with decoration |
| "VO with animation mismatch" | parts arrived up to 2.6 s before their word | a part arrives from 0.4 s before its word to 0.24 s after; a counter lands on its number as it is said; the scene changes after the sentence has ended |
| "it's using placeholder, it's weird" | grey boxes with file names | draw finished flat art; use real logos and screens whenever they can be had |
| "logo not added" | the brand's own mark was missing | get the official file (their site or press kit, or the installed app), use its outlines unchanged |
| the end looks unfinished | a 3D logo alone on empty black | the last ground comes from the logo or the brand: its shape very large, its material, the scene before, its colour; calm behind the name. Only flat 2D may end on one flat brand colour |
| "finger was very long" | a hand drawn as one long shape | look at every drawn hand, face, animal and vehicle at full size: are the proportions right? |
| "pencil drawing not match to drawn on" | the tool drifted from the line it draws | tie the tip to the end of the line (`follow()` in `starter-art`) |
| "camera looks not good" | the camera slid and pumped inside scenes | inside a scene only a slow push of 1 to 3 %; text being read stands still |
| the small line at the end was hard to read | 44 px grey, partly covered | what must be read is large and nothing passes over it |

## Drawing well
- People, objects and places are drawn from many simple shapes with real detail: hair, eyes, a sleeve, windows, wheels with spokes. A single circle or a grey rectangle is not a drawing.
- UI is rebuilt from the real product: real labels, spacing, small text, one thing lit. Work from a screenshot when the product is real; ask for one if you cannot get it.
- One colour means one thing for the whole film. Problem scenes are dull, answer scenes have the brand's light.
- Soft shadow tinted with the ground colour, large round corners, one typeface (its files are in the starter, so it looks the same on every computer).

## Before you show it
1. `node kit/check.mjs film.html frames` and `node kit/alive.mjs film.mp4 film-info.json`. Fix or explain every line.
2. **Look at the frames yourself:** one sheet of the whole film, every cut, and every scene at full size at 15, 50 and 90 %. Write down three faults and fix them. If you find none, look again: the first version always had some.
3. Put your sheet next to the sample film's (`node kit/sheet.mjs`). Is yours as rich, as large and as clear? If a scene looks empty or like a slide, draw more or show the thing closer.
4. Sound off: can a stranger tell the story?
Two or three rounds are normal. A first version is not a delivery.

## Movement, measured
Share of the picture that changes from one frame to the next, at 25 fps: the two approved films 1.2 % and 2.0 %, professional reference films about 3.7 %. Under 1 %, or more than 20 % still frames, looks stopped. (3D films by `mgd` need 3 % or more.)
