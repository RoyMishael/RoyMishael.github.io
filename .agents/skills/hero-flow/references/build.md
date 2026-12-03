# Build, Layouts and Budget

## Source Layout

| Path                                        | What It Holds                                                                                                                                                                                                              |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `prototypes/hero-flow/assets/hero-flow.js`  | The component: the `DATA` line with the three drawings, the engine, the pace (`PACE`, `DUR`, `PAUSE`, `READ` and `POD`), `story()`, `fit()`, the captions (`CAP`), the text alternatives (`ALT`), `markup()` and `mount()` |
| `prototypes/hero-flow/assets/hero-flow.css` | Every rule, scoped under `[data-hero="flow"]`: the caption bar, the controls, a line style for each role, and the Held and Promotion Gate looks                                                                            |
| `prototypes/hero-flow/index.html`           | The demo page, with the palette, the font and the homepage's width, and the hero section that `npm run hero:swap` checks the markup against                                                                                |
| `prototypes/hero-flow/tools/build.py`       | Rebuilds the `DATA` line                                                                                                                                                                                                   |
| `prototypes/hero-flow/tools/desktop.py`     | The wide drawing, 1305 x 520                                                                                                                                                                                               |
| `prototypes/hero-flow/tools/middle.py`      | The middle drawing, 960 x 560                                                                                                                                                                                              |
| `prototypes/hero-flow/tools/phone.py`       | The tall drawing, 390 x 1086: the 900 unit drawing under a 186 unit terminal band                                                                                                                                          |
| `prototypes/hero-flow/tools/parts.py`       | Shared parts: the release line, solids, clouds, links, the pop-up, the terminal (`term5()`, a frame that fits its text) and its lines (`BLOCKS`, `wrap()` and `tlines()`)                                                  |
| `prototypes/hero-flow/tools/solids.py`      | One of the three drawing primitives the shared parts are built on                                                                                                                                                          |
| `prototypes/hero-flow/tools/shapes.py`      | One of the three drawing primitives the shared parts are built on                                                                                                                                                          |
| `prototypes/hero-flow/tools/svgbase.py`     | One of the three drawing primitives the shared parts are built on                                                                                                                                                          |

## Rebuild the Drawings

1. Change the drawing, a label or a terminal line in `prototypes/hero-flow/tools/`. Labels, positions and line wraps live in the three layout files, and the terminal lines are `BLOCKS` in `prototypes/hero-flow/tools/parts.py`.
2. From the repository root run `python3 prototypes/hero-flow/tools/build.py`. It needs Python 3 and no packages, finds its files from its own path, and rewrites only the `DATA` line of `prototypes/hero-flow/assets/hero-flow.js`.
3. It prints `drawings unchanged` or `drawings rewritten`, each file's SHA-256 prefix, bytes and gzipped bytes, and the gzipped total of what ships.
4. Rebuilding unchanged tools reproduces the script byte for byte. If it prints `drawings rewritten` when nothing changed, the tools and the script have drifted apart: find out why before going on.
5. Keep every `data-k` name, because the timeline finds pieces by it. A new piece needs its own `data-k`, a `data-a` for how it moves when the default does not fit, and a step in `story()`. Terminal lines also carry `data-tn` and `data-row`, which `tlines()` writes and `fit()` reads to size the frame.
6. Check the result as [checks.md](checks.md) describes.

## Layouts and Switch Points

| Layout | Hero Width     | Drawing    | Widest  | Smallest Text                                                        |
| ------ | -------------- | ---------- | ------- | -------------------------------------------------------------------- |
| Wide   | 1220 px and up | 1305 x 520 | 1305 px | 14.02 px at 1220, 15.00 px at 1305                                   |
| Middle | 760 to 1219 px | 960 x 560  | 960 px  | 14.09 px at 760, 17.80 px from 960                                   |
| Tall   | 302 to 759 px  | 390 x 1086 | 430 px  | 14.02 px at 302, 14.85 px at 320, 18.10 px at 390, 19.96 px from 430 |

- The component picks its drawing from its own root's width in `pick()`, not from the window. Below 302 px the tall drawing's words fall under 14 px, so a host page must give the hero at least 302 px; the site's slot reaches into the side margins to do so on a 320 px phone.
- The sizes, the switch points and the widest each drawing may grow (the `max-width` of `.hf-w`, `.hf-m` and `.hf-t`) are repeated in `src/styles/lead.css`, which keeps the hero's room before it mounts. Keep them, or change both together.
- On the wide drawing the pop-up and the terminal sit in free space, the terminal in the bottom-left corner. On the middle drawing they overlay the drawing, and the terminal moves once, at beat 12. On the tall drawing the terminal has a 186 unit band of its own above the drawing, the pop-up overlays the drawing, and the lower half slides down 100 units at beat 15. The Layouts section of BEATS.md says more.

## Size Budget

- Only `prototypes/hero-flow/assets/hero-flow.js` and `prototypes/hero-flow/assets/hero-flow.css` ship. Together they must stay within 33 KiB (33,792 bytes) at `gzip -9`, and 45 KiB (46,080 bytes) is the ceiling. Roy raised the target from 30 KiB for the build with the slower pace. The demo page's font is not counted.
- That build, with the stylesheet of 3 December 2026, measures 32,936 bytes, 30,524 for the script and 2,412 for the CSS, 856 under the target. The rebuild prints the total; by hand, add up `gzip -9 -n -c <file> | wc -c` for the two files.
- When a change needs room, shorten comments first. The script's header comment already points to NOTES.md instead of repeating it.

## Component Contract and API

- One classic script that only registers the component. Keep the line `window.HeroLab.flow = { mount: mount };` as it is, and keep top-level code away from the document: `npm run hero:swap` runs the script without a page to read its markup and drawings.
- `mount(root)` fills a `section[data-hero=flow]` and returns a handle whose `unmount()` stops every observer, listener and frame and restores the section.
- While mounted, the root carries `data-out`, `healthy` or `failed` for the chosen path, and the CSS reads it: on Healthy the Held branch is drawn in ink-2 and Held says the rule, and on Check Fails it keeps signal and says the result.
- `pause()` on the same handle is the site's hook: the home page calls it when a visitor starts a work preview, so only one drawing moves at a time. It holds the run exactly as the Pause button does (the button turns to Resume and the live region keeps its last step), and it also holds a run that is waiting to start or paused off screen, so neither goes on by itself. It does nothing after the end, when already paused, on the tall layout's opening frame with Play, or with reduced motion. The site never resumes the hero; the visitor does, with Resume.
- For the demo page and the checks the handle also has `play()`, `seek(t)`, `still()`, `time()`, `state()`, `outcome()`, `setOutcome(name)`, `scene()` and `tokens()`.
- It reads the seven tokens again on a `palettechange` event, never reads the URL, and makes no network, storage or console calls.
- The CSS takes fonts only from the page's `--font-text`, `--font-label` and `--font-mono`, each with a fallback stack that ends in a generic family, and loads no files: no `@font-face`, `@import` or `url()`.
- The Hero Slot section of [`DESIGN.md`](../../../../DESIGN.md) holds the contract every hero on the site keeps.
