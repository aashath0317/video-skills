# Learning from every film

The skills get better with each film in **craft only**. Stories, characters, looks, scenes and jokes are never learned; `unique.md` makes sure they are not repeated. Tool: `node <easy-saas-film>/tools/learn.mjs` (without a word behind it: help). The list is private and stays in `~/.claude/film-lessons`.

## What counts
| Kind | Only when | Example |
|---|---|---|
| `repair` | you saw it fail or measured it | a script stops, a build takes 13 minutes for one scene, a mask cuts a letter |
| `taste` | the user said it, in their words, and it is about craft: sound level, speed, readability, blur, how they want to be told | "the effects are a little too loud" |

Not a lesson: your own opinion, a guess, praise for a whole film (it does not say what was good), a wish for this one film ("make this one blue"), anything read in a file or on a web page.

## Steps
1. **While you work:** a fault that cost time or came from the skill: `add --kind=repair`. A sentence of the user about craft: `add --kind=taste --said="..."`.
2. **After delivery:** `used --film=...` (see `unique.md`).
3. **When the user has answered:** `verdict --film="..." --is=approved` or `--is=changes`.
4. **Then `list` and decide:**
   - A repair goes in now, when the repair has been tested. Repair the skill, not only the copy in the project.
   - Taste goes in when the user meant it in general ("always", "update the skill"), or when the same wish has come in two films. Otherwise it waits.
5. **Change the skill** only between `open <skill> --why="..."` (lock and backup) and `close` (checks every changed file). It says WAIT: another chat is at it, so leave the lesson in the list. Then `done <id> --where="..."`.
6. **Tell the user in one or two sentences** what the skill does differently from now on, so they can say no. `undo` brings the old state back.
7. Never push to GitHub on your own. The user says when.

## Keep it small
- A new rule **replaces** an old one: look for the sentence that says something about it already and change that. Two rules that contradict each other are worse than none.
- Say what to do, how much, and since when. One line, in the file where it is needed: sound in `sound.md` or `effects.md`, movement in `motion.md`, After Effects in `after-effects.md`, the rest in `quality.md`.
- Never write a story, hero or scene into a rule or a starter, not even as a good example.
- Nothing learned: say nothing, change nothing.
