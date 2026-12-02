# Checks

## Two Places to Check

- **The prototype, before a swap:** `prototypes/hero-flow/index.html` in a desktop browser, with this skill's [layout check](../scripts/hero-check.js) and [beat times](../scripts/beat-times.mjs).
- **The site, after a swap:** `npm run qa`, then `qa/hero-checks.js` on the built home page, as the How to Run and Hero Swap sections of [`QA.md`](../../../../QA.md) describe.

## Open the Prototype

1. From the repository root, serve it with any static file server, for example `python3 -m http.server 8000 --bind 127.0.0.1`.
2. Open `http://127.0.0.1:8000/prototypes/hero-flow/index.html` in a desktop browser, in a tab of its own.
3. Never resize the user's window. To try a width, mount a hero in a box of that width, as the layout check does, or in an iframe; emulate reduced motion with the browser's media emulation.
4. In that page, from its console or a browser automation tool that evaluates code there, load the layout check: `(0, eval)(await (await fetch('/.agents/skills/hero-flow/scripts/hero-check.js')).text())`.

## Layout Checks

- `await heroCheck.run([1305, 1220, 1219, 960, 760, 390, 320, 302], ['open', 'step', 'end', 'held'])` checks the four holding frames at each width. Each line gives the layout, the run length, the drawing size and the smallest text, then `clean` or codes for what it found: words that overlap, a line through a word or through a part it does not join, anything out of bounds, a word on a purple, teal or signal fill, anything partly under the pop-up or the terminal, or a color outside the seven tokens. The header of the script explains each code. Words under the pop-up (`cov`) are expected at `step` on the middle and tall drawings, where the pop-up overlays labels.
- The smallest text must be at least 14 px at every width from 302 px.
- `await heroCheck.trans([1305, 960, 390], 0.05)` seeks both paths every 0.05 s and lists where a travelling icon touches a word or the terminal. The known touches, a sample or two each, are in the Checks section of NOTES.md; anything new needs a look.
- `await heroCheck.shot(1305, 'healthy', 'step')` returns one frame as a PNG data URL, for captures to compare before and after a change.

## Motion Checks

- Play both paths once at normal speed on each layout, in a visible tab in the foreground. One thing moves at a time, nothing red moves on Healthy, and the terminal never types while the drawing moves.
- The run lengths in `scene().end` and on a stopwatch match `node .agents/skills/hero-flow/scripts/beat-times.mjs` within a frame.
- Reduced motion: choose each path with it on, in both orders and from a fresh load, then turn it on and off during a run.
- Resizing: cross 1220 px and 760 px both ways when finished, paused, playing near the end and in the reduced motion still, and compare each frame with a hero mounted fresh at the new width.
- Host pages: with `--font-mono` and `--accent-3` undefined, the terminal stays monospaced and the command names and the Promotion Gate name stay blue.
- On the site, at 1440 and 390 px, start a work preview while the hero plays: the hero holds with Resume showing, stays held after the preview ends, and Resume goes on from the same frame. With the hero off screen, a preview keeps it held when it comes back into view. After the end, or with reduced motion, a preview changes nothing.

## What a Background Tab Cannot Show

A hidden tab, or one behind another, gets no animation frames and slowed timers, and the hero pauses itself while its page is hidden. So in a background tab:

- Real playback cannot be watched: its speed, its smoothness, the length of each hold and when the live region speaks.
- The start on scroll cannot be watched, because the observer that starts the wide and middle drawings reports only on rendered frames.
- Seeking still works. Layout checks, transient sweeps and captures that call `seek()` and wait on MessageChannel ticks, as the layout check does, give the same answers in any tab.
- Timing seeks there measures the main thread's cost per frame, not a frame rate on screen.

Run layout checks anywhere, but watch and time playback in a visible tab, and keep that time short in a browser someone else is using.
