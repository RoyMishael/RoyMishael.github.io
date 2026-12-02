---
name: hero-flow
description: Change, check and ship the homepage hero, flow, an animated line drawing in which one release travels from a git push through staging to Production. Use it for the hero's story, labels, drawings, terminal lines, colors, timing, layouts, reduced motion or size budget, for checking the hero in a browser, and for bringing a new build into the site with npm run hero:swap.
compatibility: Python 3 with no packages rebuilds the drawings, Node.js runs the site and the helper scripts, and a desktop browser runs the checks.
---

# Hero Flow

The hero is the animation at the top of the homepage. In about 42 seconds it draws one release on a tilted ground: a git push, CI Build, Staging ACR, a rolling update inside one staging cluster, two checks, the Promotion Gate, Production ACR and Released. A choice between Healthy and Check Fails picks the ending. It is one dependency-free component, `window.HeroLab.flow`, made in [`prototypes/hero-flow/`](../../../prototypes/hero-flow/) and copied into the site with `npm run hero:swap`.

## When to Use This Skill

- Changing anything the hero shows or says: a part, a label, a caption, a terminal line, a color, the pace or a layout.
- Checking the hero in a browser, or reviewing a change to it.
- Bringing a new build into the site, or explaining why the hero looks or moves as it does.

The rest of the page follows [`DESIGN.md`](../../../DESIGN.md), whose Hero Slot section sets the contract every hero component keeps.

[`AGENTS.md`](../../../AGENTS.md) covers the repository as a whole, and its Skills table lists the skills beside this one.

## Read First

1. [references/story.md](references/story.md): the release the hero tells, how it is drawn and what each color means.
2. [`prototypes/hero-flow/BEATS.md`](../../../prototypes/hero-flow/BEATS.md): every beat with its time, labels and terminal line.
3. [`prototypes/hero-flow/NOTES.md`](../../../prototypes/hero-flow/NOTES.md): what ships, the pace, the layouts, the API and the last measured checks.
4. [references/process.md](references/process.md): how Roy likes hero work done, and where the hero came from.

## Hard Rules

- Tell one true release, calmly. Every part, label and terminal line is something a platform engineer would recognize from real work, with no decoration and no invented tools.
- One thing moves at a time, so the eye always knows where to look. Lines draw along their strokes and leave the same way; nothing pops in or fades at random.
- Animate only transform, opacity and stroke-dashoffset, from one timeline, with no layout work per frame.
- Colors come only from the seven tokens, each with one meaning: purple (`--accent`) is 1.4.2 and what carries it, teal (`--accent-2`) is passed, ink-2 is waiting, 1.4.1 and, on Healthy, Held as the path not taken, signal is only Held on Check Fails and a failed check, and blue (`--accent-3`) is only the command names in the terminal and the Promotion Gate name. No text sits on a purple, teal or signal fill, and every state also has a mark that is not color.
- Every word stays upright, flat to the screen and at least 14 px at every hero width from 302 px up. Labels use Title Case and captions sentence case, and no text uses an en or em dash. The key's two entries, release order and push or pull with ACR, are approved sentence-case captions: a casing cleanup must leave them as they are.
- Generic names only: app, staging, production, 1.4.1 and 1.4.2. No logos, codenames, internal URLs or people's names; ACR, AKS and Argo CD appear only as words. Production is never shortened to PRD, and a failed check holds the release at the gate rather than rolling anything back.
- Healthy never acts out a failure: nothing red moves on the Healthy path, and the Held branch it shows after Released is muted in ink-2.
- Keep the component contract: one classic script that only registers `window.HeroLab.flow`, `mount(root)` returning a handle with `unmount()` and `pause()`, every CSS rule scoped under `[data-hero="flow"]`, and no URL reads, network, storage or console calls. The site calls `pause()` when a visitor starts a work preview: it holds a running hero as the Pause button does, and only the visitor resumes it.
- Keep the three drawing sizes (1305 x 520, 960 x 560 and 390 x 1086) and the switch points at 1220 px and 760 px of hero width. The site keeps the hero's room from them, and `npm run hero:swap` refuses a build where they moved until `src/styles/lead.css` matches.
- Keep the script plus the CSS within 33 KiB (33,792 bytes) at `gzip -9`, with 45 KiB as the ceiling. The demo page's font is not counted.
- Never edit the `DATA` line of `prototypes/hero-flow/assets/hero-flow.js` by hand: change the generator in `prototypes/hero-flow/tools/` and rebuild.
- With reduced motion, show the end frame of the chosen path, Released or Held, with no transport button.
- Do not commit, push or publish unless asked.

## Where Things Live

| Path                                        | What It Holds                                                                                                                                |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `prototypes/hero-flow/index.html`           | The demo and check page; its hero section is what the site renders before the hero mounts                                                    |
| `prototypes/hero-flow/assets/hero-flow.js`  | The component: engine, `PACE`, `DUR`, `PAUSE`, `READ`, `POD`, `story()`, `fit()`, captions, markup and the three drawings on its `DATA` line |
| `prototypes/hero-flow/assets/hero-flow.css` | Every style, scoped under `[data-hero="flow"]`                                                                                               |
| `prototypes/hero-flow/assets/fonts/`        | Archivo and its license, for the demo page only                                                                                              |
| `prototypes/hero-flow/tools/`               | The Python that draws the three drawings into the `DATA` line                                                                                |
| `prototypes/hero-flow/BEATS.md`             | The beat list the motion plays                                                                                                               |
| `prototypes/hero-flow/NOTES.md`             | What ships, the pace, layouts, API and the last checks                                                                                       |
| `public/hero/flow/`                         | The site's byte-for-byte copy of the script and CSS                                                                                          |
| `src/components/hero/FlowHero.astro`        | The hero's section on the site, written by the swap                                                                                          |
| `src/scripts/hero-island.js`                | Mounts and unmounts the hero, and passes a work preview's start on to `pause()`                                                              |
| `src/scripts/work-drawings.js`              | Plays the work previews; each start holds a running hero                                                                                     |
| `src/styles/lead.css`                       | The room the site keeps for the hero until it mounts                                                                                         |
| `src/styles/tokens.css`                     | The seven color tokens                                                                                                                       |
| `scripts/hero-swap.mjs`                     | `npm run hero:swap`                                                                                                                          |
| `qa/hero-checks.js`                         | The site's browser checks for the hero                                                                                                       |
| `.agents/skills/hero-flow/scripts/`         | This skill's helpers: beat times and layout checks                                                                                           |

## Common Tasks

- **Change a label, a drawing or a terminal line.** Edit the generator in `prototypes/hero-flow/tools/`, run `python3 prototypes/hero-flow/tools/build.py` from the repository root, then check. See [references/build.md](references/build.md).
- **Change a caption, the text alternative or the controls.** They live in `prototypes/hero-flow/assets/hero-flow.js` (`CAP`, `ALT` and `markup()`), and the hero section in `prototypes/hero-flow/index.html` may only say what `markup()` writes. See [references/site-swap.md](references/site-swap.md).
- **Retune the pace.** Change `PACE`, `DUR`, `PAUSE`, `READ` or `POD` above `story()` in `prototypes/hero-flow/assets/hero-flow.js`, run `node .agents/skills/hero-flow/scripts/beat-times.mjs`, then copy the new times into `prototypes/hero-flow/BEATS.md` and `prototypes/hero-flow/NOTES.md`. See [references/motion.md](references/motion.md).
- **Change a color.** The tokens live in `src/styles/tokens.css` and on the demo page; the hero's CSS only points at them. Keep each color's one meaning and check its contrast on paper. See [references/story.md](references/story.md).
- **Check it.** See [references/checks.md](references/checks.md).
- **Bring a build into the site.** See [references/site-swap.md](references/site-swap.md).

## Before You Hand Off

- The rebuild prints `drawings unchanged`, or the drawings changed on purpose.
- The four holding frames (opening, Inside One Cluster, Released and Held) are clean at hero widths of 1305, 1220, 1219, 960, 760, 390, 320 and 302 px, and the smallest text is at least 14 px.
- Both paths played once at normal speed in a visible browser tab, and with reduced motion the hero shows its end frame with no transport button.
- The script plus the CSS is at most 33,792 bytes at `gzip -9`.
- The beat list and the notes in `prototypes/hero-flow/` match the build, times included.
- The report names every changed file with its SHA-256 prefix (the first 16 hex digits) and size, and says what was not checked.

## Deeper Reading

- [references/story.md](references/story.md): the story, its visual language, colors, words and accessibility.
- [references/build.md](references/build.md): the source layout, rebuilding the drawings, layouts and switch points, the size budget and the API.
- [references/motion.md](references/motion.md): beats and timing, when the motion starts and pauses, reduced motion and resizing.
- [references/checks.md](references/checks.md): the checks, the helper scripts and what a background tab cannot show.
- [references/site-swap.md](references/site-swap.md): bringing a build into the site with `npm run hero:swap` and `--expect`.
- [references/process.md](references/process.md): how Roy likes hero work done, where the hero came from and what it draws on.

## Related Skills

- [design-system](../design-system/SKILL.md): the palette and type the hero shares with the site.
- [content-rules](../content-rules/SKILL.md): the wording rules for the hero's labels, captions and text alternative.
- [site-qa](../site-qa/SKILL.md): the site's checks once a build is swapped in.
- [working-with-roy](../working-with-roy/SKILL.md): how Roy runs the work, from first idea to approval.
