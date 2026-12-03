# Notes

## What Ships

- `assets/hero-flow.js` (the component and its three drawings) and `assets/hero-flow.css` (every rule scoped under `[data-hero=flow]`): 32,936 bytes gzipped together with `gzip -9` (30,524 and 2,412), 32.2 KiB, 856 bytes under the 33 KiB target of 33,792 bytes. Roy raised the target from 30 KiB for build D, which was 2,126 bytes larger than the 30,665 of the one before, and drawing the staging pull before the pop-up added 70 bytes; the ceiling stays 45 KiB. The header comment of `hero-flow.js` points to this file instead of repeating the layouts, start rules and reduced motion. At gzip's default level, `gzip -6`, they are 33,286 bytes, 32.5 KiB. The Archivo font in `assets/fonts/`, with its license in `assets/fonts/OFL.txt`, only serves this demo page and is not counted: the site serves its own copy, so `npm run hero:swap` leaves it behind.
- `index.html` is the demo and QA page, and `BEATS.md` is the beat list the component plays.
- `tools/` holds the Python that draws the three drawings. Nothing loads it, and it does not ship.

## Pace

`PACE`, `DUR`, `PAUSE`, `READ` and `POD` sit together at the top of the timeline in `assets/hero-flow.js`, and the Pace section of `BEATS.md` lists what each one times. The story is written in base seconds and `done()` multiplies every time by `PACE`, so a larger number is slower; `PACE` is 1, so the base seconds are the real ones. `READ` is one word at 238 words a minute: `read()` keeps a terminal line on screen until its new words have been read, and at least 0.5 s, and that wait stays in real seconds at any `PACE`. The three waiting lines of the rollout are read as one chain of 21 words.

| Layout  | Healthy | Check Fails | Inside One Cluster |
| ------- | ------- | ----------- | ------------------ |
| Desktop | 41.56 s | 31.24 s     | 16.34 s            |
| Middle  | 42.16 s | 31.84 s     | 16.34 s            |
| Phone   | 42.06 s | 31.74 s     | 16.34 s            |

The middle runs are 0.60 s longer, where its terminal moves at beat 12, and the phone's are 0.50 s longer, where its lower half slides down at beat 15. Raising `PACE` to 1.1 would make the desktop Healthy run 45.02 s and move Inside One Cluster to 17.97 s, measured with `beat-times.mjs` on a copy of the script. After a retune, run `node .agents/skills/hero-flow/scripts/beat-times.mjs` and update the times in `BEATS.md` and here.

## Minimum Drawing Width

The phone drawing keeps every label at 14 px or larger while it is at least 302 px wide, where its smallest text is 14.02 px. A page that hosts the hero must give it at least 302 px, so on a 320 px screen each side gutter can be at most 9 px. The demo page sets its side padding to `clamp(1px, (100% - 302px) / 2, var(--margin))`, which leaves 9 px a side on a 320 px phone and 1.5 px a side in a 320 px desktop window with a classic 15 px scrollbar, and nothing scrolls sideways. Below a 304 px viewport the drawing narrows and its smallest text drops under 14 px.

## Changing A Label Or A Drawing

The three drawings are SVG strings in one JSON object, the `DATA` line near the top of `assets/hero-flow.js`. Do not edit that line by hand: change the Python in `tools/` and rebuild.

- Labels, positions and line wraps live in the layout files: `tools/desktop.py` (1305 x 520), `tools/middle.py` (960 x 560) and `tools/phone.py` (390 x 1086, the 900 unit drawing under a 186 unit terminal band).
- The terminal lines are `BLOCKS` in `tools/parts.py`. A line too long for its terminal wraps at a space, and a registry path breaks before the last single slash that fits or after a `//`, so on the phone `production.azurecr.io/app:1.4.2` wraps before `/app:1.4.2`. `tlines` draws a command line's `$` in ink-2 (`hf-dim`), its command name in blue (`hf-cmd`, the `--accent-3` token) and its arguments and every output line in ink, the way a shell colors a command apart from its arguments. On the terminal's paper the blue is 5.42:1, ink-2 6.69:1 and ink 16.10:1.
- `term5()` draws the terminal frame in three parts so it can fit its text: a fixed bar, then a body that scales in Y and a foot that moves with it, both keyed `tz1` (`tz2` for the middle layout's second terminal) with `data-a z`. Each terminal line carries `data-tn`, its terminal, and `data-row`, its row, and `fit()` in `hero-flow.js` turns the lines on screen into the rows the frame shows.
- On the phone, `xwrap()` and the `xp` groups (`data-a v` with a `data-m` matrix) hold the lower half 100 units up and the line from the gate at 38.39 percent of its length until beat 15, when the timeline slides them to their drawn place.
- The shared parts (solids, clouds, links, the pop-up and the terminal) are in `tools/parts.py`, on top of `tools/solids.py`, `tools/shapes.py` and `tools/svgbase.py`.
- Keep each piece's `data-k` name: the timeline in `assets/hero-flow.js` finds pieces by it. The rest of `hero-flow.js`, `hero-flow.css` and `index.html` are edited by hand.

To rebuild:

1. Run `python3 prototypes/hero-flow/tools/build.py` from the repo root. It finds its files from its own path, so any folder works, and it needs Python 3 and no packages.
2. It rewrites only the `DATA` line, prints `drawings unchanged` when the drawings match the ones already there, then each file's SHA-256 prefix, bytes and gzipped bytes, and the gzipped total of what ships.
3. Check that no label is smaller than 14 px at hero widths of 302, 760 and 1220 px and that no labels overlap, as in the checks below.

The tools as they ship reproduce the `DATA` line of `assets/hero-flow.js` exactly: building the three drawings from them, without writing anything, gives the same JSON, and the script's SHA-256 prefix is `b8bd78aedc5a36ce`.

## API

`window.HeroLab.flow.mount(root)` fills a `section[data-hero=flow]` and returns a handle whose `unmount()` restores the section. While mounted, the section carries `data-out`, `healthy` or `failed` for the chosen path, and the CSS reads it to draw Held muted on Healthy and in signal on Check Fails.

`pause()` on that handle is the one call a host page makes while the hero runs. The site calls it when a visitor starts a work preview, so only one drawing moves at a time. It holds the run exactly as the Pause button does: the button turns to Resume and the live region keeps its last step. It also holds a run that is still waiting to start, as Pause does before the autoplay, and a run paused off screen, which then waits for Resume instead of going on when it scrolls back into view. It does nothing once the run has finished, when it is already paused, on the tall layout's opening frame with Play, or with reduced motion. The host never resumes the hero: the visitor does, with its own button.

For the demo page and the checks the handle also has `play()`, `seek(t)`, `still()`, `time()`, `state()`, `outcome()`, `setOutcome(name)`, `scene()` and `tokens()`. The component never reads the URL.

## Colors

Colors come from the six palette tokens and one more, `--accent-3`, a blue (#0c66b7) with two uses: the command names in the terminal (git, docker, helm, kubectl and argocd) and the Promotion Gate name, set at weight 750 because the gate decides the run. On the paper (#f3f7fc), which the terminal and the page share, it is 5.42:1. It reads as blue rather than as the 1.4.2 purple: its OKLCH hue is 252.5 against 294.9 for the purple, at nearly the same chroma (0.149 against 0.151), and its CIEDE2000 distance is 18.8 from the purple and 30.8 from the teal. The demo page defines it with the other tokens, `hero-flow.css` falls back to #0c66b7 where a host does not define it yet, and `tokens()` reports it with the others. On Healthy the Held branch takes ink-2 instead of signal: an outline octagon with an ink-2 bar, pole and name, so nothing red shows on that path. On Check Fails its octagon fills signal.

## Fonts

Text and labels use the page's `--font-text` and `--font-label`, and the terminal uses `--font-mono`. Each has a fallback stack in `hero-flow.css` that ends in a generic family, so on a page without `--font-mono` the terminal stays monospaced and its lines wrap as drawn. Titles use weight 700, the heaviest the site's Archivo carries, so the lab and the site match. The Promotion Gate name asks for 750: the demo page declares its Archivo for weights 400 to 800, but the site declares its text Archivo for 400 to 700 in `src/styles/base.css`, so there the name cannot be drawn heavier than 700. How it renders on the site has not been compared in a browser.

## Layouts

| Layout  | Hero Width        | Drawing                         | Smallest Text                                                                         | Healthy | Check Fails |
| ------- | ----------------- | ------------------------------- | ------------------------------------------------------------------------------------- | ------- | ----------- |
| Desktop | 1220 px and wider | 1305 x 520                      | 14.02 px at 1220, 15.00 px at 1305                                                    | 41.56 s | 31.24 s     |
| Middle  | 760 to 1219 px    | 960 x 560, 960 px wide at most  | 14.09 px at 760, 17.80 px from 960                                                    | 42.16 s | 31.84 s     |
| Phone   | 302 to 759 px     | 390 x 1086, 430 px wide at most | 14.02 px at 302, 14.85 px at 320, 16.71 px at 360, 18.10 px at 390, 19.96 px from 430 | 42.06 s | 31.74 s     |

The smallest text follows from each drawing's smallest CSS size (15, 17.8 and 18.1 units) and its width on screen. This build changed neither, and the values match the last browser measurement.

## Motion

- One timeline per path, built from `BEATS.md`. Strokes draw and erase with `stroke-dashoffset`, wipes and typing move a clip with `transform`, icons travel, the barrier arm turns, the terminal frame fits its rows and the phone's lower half slides with `transform`, and pieces show or hide with `opacity`. Nothing else is animated and no layout is read per frame.
- Desktop and middle play once when a third of the drawing, or 120 px of it, is on screen. The phone rests on the opening frame with Play and starts when its Released label is wholly on screen. On a screen shorter than the drawing it also starts when the top of the drawing reaches the top of the screen while Released is still below it. That second rule is intended: a short phone sees the run from its opening instead of skipping it.
- The motion pauses off screen and in a hidden tab and goes on once it is back, unless the host's `pause()` held it in the meantime. The palette tokens, `--accent-3` included, are read again on `palettechange`.
- Only Check Fails draws the Held branch at the gate. On Healthy nothing red moves: after the terminal closes on Released, the branch fades in, already drawn and muted in ink-2, as the path not taken, and Held reads if any check fails. On Check Fails Held reads Production stays on 1.4.1 in the same place.
- With reduced motion nothing moves: the drawing shows the Released frame, or the held frame when Check Fails is chosen, on the phone with its lower half open, the button is hidden and the path choice stays. If reduced motion turns on during a run, the drawing jumps to its end frame and the button hides; when it turns off again, the button comes back as Replay on that frame. Every path choice clears the old progress text in the polite live region, and the reduced-motion frame writes its path's result there.
- The caption, the button and the path choice are HTML. The drawing is `aria-hidden`, a hidden text alternative describes the sequence, and a polite live region announces each step.

## Checks

What this build has been through, and what is still to run:

- Roy reviewed this build and approved it, and accepted the known issues below for now.
- `node .agents/skills/hero-flow/scripts/beat-times.mjs` gives the run lengths and the beat times in `BEATS.md` and above.
- Building the three drawings from `tools/` gives the `DATA` line exactly as it ships, and the script plus the CSS is 32,936 bytes at `gzip -9`.
- On 3 December 2026 the stylesheet changed for touch, approved by Roy: the hover styles of the transport button and the path choice apply only with a mouse or pen, both buttons drop the tap highlight and keep their labels from a long-press selection, they press to 0.97 instead of 0.96, and with reduced motion they do not scale. The script and the drawings did not change, and `npm run hero:swap` brought the stylesheet into the site at 10:37 (QA.md, Hero Swap).
- Not yet run on this build: the layout check (`heroCheck.run`) and the transient sweep (`heroCheck.trans`) described in `.agents/skills/hero-flow/references/checks.md`, playback and frame cost in a visible tab, reduced motion in both orders and during a run, `pause()`, the `--font-mono` and `--accent-3` fallbacks on a host page, and the 320 px window. The results recorded for the build before this one no longer apply, because the timeline and the drawings changed.
- The layout check finds the terminal by its frame's fill, `.hf-term-g .hf-pfill`, and the pop-up by its own, `.hf-popup .hf-pfill`: the frame is now drawn in parts, and the phone draws its terminal before its pop-up.

### Known Issues

Roy accepted these for now:

- Middle layout: Held, Production Group and Released sit on one staggered line, and the second line of the checks caption nearly shares a baseline with Promotion Gate.
- Phone: and image, 1.4.2 shares a baseline with Production ACR, pulls chart and image sits 9 px above Health Check, and Production ACR is 5 px from the right edge.
