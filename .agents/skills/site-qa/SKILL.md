---
name: site-qa
description: How to check a change to roymishael.github.io before handing it over, with npm run qa and the browser checks in QA.md. Use after any change to the site, its content, its drawings or the hero, and when writing results into QA.md.
---

# Site QA

[QA.md](../../../QA.md) lists every check, how to run it and the latest results. A change is ready only when npm run qa passes and the browser checks that cover it have run, with real results written down.

## npm run qa

Run npm ci after a fresh clone, then npm run qa. It stops at the first failure:

| Step        | Command              | What it checks                                                                                                                                                         |
| ----------- | -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Types       | `npm run check`      | Type-checks the project with astro check                                                                                                                               |
| Build       | `npm run build`      | Builds dist/; an entry that breaks the content schema fails it                                                                                                         |
| HTML        | `npm run validate`   | Validates every built page with html-validate                                                                                                                          |
| Links       | `npm run qa:links`   | Every internal link, anchor, asset, CSS url(), ARIA reference, social image and sitemap URL; outside links go only to the LinkedIn profile                             |
| Content     | `npm run qa:content` | Only the seven token colors; no dashes, contact details, banned words, codenames, outside URLs or review leftovers; public package sources                             |
| Motion      | `npm run qa:motion`  | Every :hover inside (hover: hover) and (pointer: fine); no transition: all or ease-in; keyframes move only transform and opacity; every class every page loads is used |
| Agent files | `npm run qa:agents`  | Each skill's frontmatter, every link and import in the agent files, and every token color a doc repeats                                                                |
| Weight      | `npm run qa:weight`  | Each page's first-visit weight against its budget                                                                                                                      |

Each failure names the file and the problem. Fix the cause; never loosen a check to let wording or code through.

## Browser Rules

- Use Microsoft Edge. When driving Roy's own browser, attach to the Edge he has running, and never launch a fresh, temporary or isolated profile, a headless browser or another browser. If it cannot attach, stop and ask him to reconnect it.
- Never bring his tab to the front or resize his window. qa/visual.js and qa/hero-checks.js measure pages in same-origin frames, so the window size does not matter (QA.md, How to Run).
- A background tab gets no animation frames. Play motion through the component's own controls with a stepped clock, as QA.md describes for the hero, and list what could not be observed, such as the hero's start on scroll, under Known Limitations.
- Run every motion check twice: with motion on and with reduced motion emulated.
- Captures stay out of the repository.

## What to Measure

- Pages at 1440x900 and 390x844; a full sweep adds 320x568, 768x1024, 1024x768, 1280x800 and 1920x1080.
- The hero at 320, 360, 390, 760, 1220 and 1920 px with qa/hero-checks.js; [checks.md](../hero-flow/references/checks.md) has the hero's checks.
- A work drawing or an article at 320, 390, 768 and 1440 px.
- At each size: no sideways scrolling, no text under 14 px, no text under its contrast minimum, no text on accent-2 or signal, labels inside their drawing and off its lines, a visible focus ring on every stop with real Tab presses where the tab allows, names read from the accessibility tree, and nothing below the hero moving when it mounts.

## After a Hero Swap

Follow [site-swap.md](../hero-flow/references/site-swap.md), the one place for that procedure, then put the new prefixes in QA.md, Hero Swap.

## Recording Results

- Write only what was measured: what ran, in which browser, on which build, and the numbers. Say what was not checked.
- Update the matching section of QA.md and its date, and pad its tables so every pipe lines up.
- Weight budgets are 108 KiB for the home page, 62 KiB for work pages and 60 KiB for other pages, and npm run qa fails when a page is over ([ARCHITECTURE.md](../../../ARCHITECTURE.md), Performance).
