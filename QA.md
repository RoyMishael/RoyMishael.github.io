# QA

What was checked, how, and the real results. Latest runs, on 3 December 2026: npm run qa passed at 10:42 Israel time, after the touch polish pass and the new motion check (Changes Made for Production), and again after these notes were updated; npm run hero:swap brought in build E's new stylesheet at 10:37. Earlier that day npm run qa passed at 09:52, after the footer's easter egg became the whole-page Confetti, and the confetti was checked in a background browser view at 09:56 (The Confetti, in a Background Browser View). On 2 December 2026: npm run hero:swap brought in the hero's build D at about 15:18 Israel time, npm ci ran at 15:29, and npm run hero:swap brought in build E, build D with the Staging Group's pull drawn before its rollout, at 17:24. npm run qa passed at 17:24, right after that swap, and again at 17:30, after these notes were updated. None of the browser checks below has run on build D, build E or that day's other changes (Changes Made for Production), apart from one check of the Work link in a background browser view (The Work Link). The browser results below are dated records of earlier builds: the WebKit checks between 10:27 and 10:34 on 1 December, on the build before any hero; the keyboard walk at 21:36 and the Argo CD to Helm drawing's checks between 22:32 and 22:37 on 1 December; and, in Microsoft Edge, the previous flow build's checks between 23:03 and 23:09 on 1 December, then the second review's fixes at 00:22 and the hero's checks again between 00:28 and 00:30 on 2 December.

## How to Run

- `npm run qa` type-checks, builds, validates the HTML and runs the link, content, motion, agent file and weight checks. It exits non-zero on any failure, including a page over its weight budget (see Performance). The publish workflow, .github/workflows/deploy.yml, runs the same command before it uploads anything (Publish Workflow).
- Browser checks: start `QA=1 node scripts/serve.mjs`, open http://127.0.0.1:4400/ in a browser, load /__qa/visual.js and await `window.SiteQA.run()`. Each page is measured in same-origin frames, so the window size does not matter. It measures 1440x900 and 390x844 by default; `run({ sizes, pages, reference })` takes other sizes, the home page, the 404 page or both, and can skip the comparison with f-merged. That comparison needs REF_ROOT set to the earlier working copy, which holds prototypes/f-merged; this repository does not, so run it here with reference: false. Its last runs, on 1 December, used a WebKit browser view on macOS.
- Keyboard, accessibility tree and the hero island's teardown: Playwright drove Microsoft Edge with key presses (Tab, Enter and Space), read each focused element's outline and position from the page, took the accessibility tree from its snapshot, and ran the island test under Browser Checks.
- The hero's checks: in Microsoft Edge driven by Playwright, qa/hero-checks.js is loaded on the home page and window.heroChecks.run() is called. At 320, 360, 390, 760, 1220 and 1920 px it loads the page twice in same-origin frames with hidden scrollbars, as on phones: once with the island held back, which shows the room kept before mounting, and once mounted. Its last runs, on the previous flow build, were once with motion on and once with reduced motion emulated. Key presses ran in the same tab, which was in the background then, so the hero's start on scroll was not observed (the hero pauses in a hidden tab by design). Its two paths and Replay are then played to their ends at 390 and 1440 px in a same-origin frame of the home page, through the hero's own buttons and frame loop: because a background tab gets no animation frames, the test replaces the frame's requestAnimationFrame and performance.now with a clock it steps at 60 frames a second.

## Build and Static Checks

From npm run qa at 10:42 on 3 December 2026, after the touch polish pass and the motion check came in. It passed again after these notes were updated.

| Check             | Tool                                                  | Result                                                                                                                                                                                                                                   |
| ----------------- | ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Types             | astro check (@astrojs/check 0.9.12, TypeScript 6.0.3) | 48 files: 0 errors, 0 warnings, 0 hints                                                                                                                                                                                                  |
| Build             | astro build (Astro 7.4.13)                            | 2 pages built in 415 ms: / and /404.html                                                                                                                                                                                                 |
| HTML              | html-validate 11.21.1, recommended rules              | Both pages valid                                                                                                                                                                                                                         |
| Links and anchors | scripts/check-links.mjs                               | 40 references on 2 pages resolve: links, anchors, assets, CSS url() files, ARIA id references and sitemap URLs. The only outside link is the LinkedIn profile                                                                            |
| Content           | scripts/check-content.mjs                             | 11 built files, 100 repository files and the 521 packages in package-lock.json pass                                                                                                                                                      |
| Motion            | scripts/check-motion.mjs                              | 6 stylesheets: every :hover inside (hover: hover) and (pointer: fine), no transition names all, nothing eases in, keyframes in src/styles move only transform and opacity, and every class in the 3 stylesheets every page loads is used |
| Agent files       | scripts/check-agents.mjs                              | 7 skills follow the Agent Skills format; 99 links and imports in 17 agent files resolve; 23 token colors written in 34 Markdown docs match tokens.css                                                                                    |
| Clean install     | npm ci                                                | 407 packages installed from the lockfile in this repository at 15:29 on 2 December 2026; its other entries are builds for other platforms. No dependency has changed since                                                               |
| Weight            | scripts/page-weight.mjs                               | Every page within its budget; see Performance                                                                                                                                                                                            |

The content check covers:

- Colors: at 10:42 on 3 December, 1,081 CSS declarations, 0 inline styles and 11 SVG paint attributes used only the seven tokens, each declared once with its approved value (7 token declarations). A var() may fall back only on its own token's approved value, as the hero's stylesheet does for --accent-3. The favicon, a standalone SVG that cannot read the tokens, may use their values only. System colors appear only inside forced colors. The black LinkedIn mark is a PNG.
- No en or em dashes in the site or in the repository's text, docs included.
- No email addresses, phone numbers, mailto or tel links, and no invitations to make contact.
- No banned words or internal codenames, matched against a hashed list.
- No outside URLs beyond the LinkedIn profile. The Archivo license file keeps its own notice URLs. Namespace names are not links: the SVG namespace, which the hero's script needs to draw, passes as an xmlns attribute does. Until that rule was added, the check flagged it. The hero's terminal shows two example registry hosts, staging.azurecr.io and production.azurecr.io, as text in its commands rather than as links; the check looks for http and https addresses, so they need no exception.
- No review leftovers: no noindex, no For Review Only switch, no hero, palette, clean or qa parameters, no qa.js, no three.js and no prototype copy.
- Package sources: every package in package-lock.json resolves on https://registry.npmjs.org/, the lockfile's only other URLs are its packages' funding links, no .npmrc names another registry or holds a credential, and no file carries a registry mirror's URL. It failed as it should on the old lockfile and on a planted .npmrc.

The agent file check covers:

- Skills: each folder in .agents/skills/ has a SKILL.md whose name matches the folder (1 to 64 lowercase letters, digits and single hyphens) and whose description has 1 to 1,024 characters, as the Agent Skills specification requires.
- Links: every relative link, reference definition and @ import in AGENTS.md, CLAUDE.md, GEMINI.md, SOURCES.md and every Markdown file under .agents/ resolves to a file or folder.
- Colors: in every Markdown doc in the repository, a hex color written beside a palette token must be that token's value in src/styles/tokens.css, and AGENTS.md and the skills carry no other hex colors.
- It failed as it should, with exit code 1 and one message for each, on a copy of the repository with four planted faults: the paper hex in DESIGN.md one digit off, a skill whose name did not match its folder, a link in AGENTS.md to a missing file and a hex outside the tokens in a skill.

The motion check covers:

- Hover: every :hover style in src/styles, and in the hero's stylesheet as the site ships it, sits inside @media (hover: hover) and (pointer: fine), so a tap never leaves a hover look behind (DESIGN.md, Motion).
- Timing: no transition or transition-property names all, and no timing eases in.
- Keyframes in src/styles move only transform and opacity.
- Unused styles: every class in the stylesheets that src/layouts/Base.astro imports, which every page loads, is named in a source file under src/ or in the hero's script.
- It failed as it should, with exit code 1 and 37 messages, on the code before the polish pass of 3 December 2026: the two :hover rules outside the media query in the hero's stylesheet, the d-draw keyframes, which moved stroke-dashoffset, 9 classes in base.css that no source file named, and 25 in figures.css and case.css, which every page loaded then and whose markup left with the promotion gate article's body.

The article styles left the shared stylesheet on 3 December 2026 (ARCHITECTURE.md, Decisions). At about 10:38 that day, a temporary build added the promotion gate article as the last commit holds it, with its body and gate figure, as src/content/work/zz-cascade-check.md, removed right after. Each page's styles were read as rules, with each rule's declarations taken as a set and neighboring rules with the same selector merged, as the minifier merges them, and compared with the one shared file of the build before, 385 rules from the npm run qa of 10:33:

- The home page and 404 load one file of 258 rules: the old file less the article styles (figures.css, case.css and the rules that moved from base.css to figures.css) and the 7 rules and the keyframes of the retired chained pipelines drawing, plus the touch declarations on Play Preview and Confetti.
- The article page loads that file and then its own, 375 rules in all: the same cascade as the old file, apart from the retired rules and the touch declarations.
- The moved rules now come after all of base.css and lead.css. No rule there with their specificity could reach the plate or the figure of an article: the ones that set the same properties are :root, :focus-visible and classes of other elements.
- With no article built, the build still writes the article stylesheet, dist/_astro/_slug_ with a content hash (8,198 bytes on 3 December), and no page loads it. It is the eleventh built file the content check counts.

## Package Sources

npm on this machine installs through a private registry mirror and had written the mirror's address into package-lock.json. GitHub's runner cannot install from it, and it must not be published. scripts/public-lockfile.mjs (`npm run lockfile`) rewrote the lockfile on 1 December 2026:

- Resolved URLs on https://registry.npmjs.org/: 0 of 521 before, 521 of 521 after.
- Unchanged: every version, every integrity hash, every other field, and the package keys and their order. The diff is 521 lines, each a resolved URL, and each URL keeps its path after /npm/registry/.
- A second run changes nothing.
- npm ci and npm run qa pass, and the built site is the same byte for byte: 15 files, compared by SHA-256.
- 290 entries carry a sha1 integrity hash, as the mirror served them, and 231 carry sha512. npm verifies both.
- This machine cannot reach registry.npmjs.org directly, so no rewritten URL was requested from here. The first install on GitHub's runner will be the first.

## Browser Checks

Build D, build E after it and the page changes of 2 December have not been through these checks yet: qa/visual.js, qa/hero-checks.js with motion on and with reduced motion, the keyboard walk and the accessibility tree read have not run on them. Everything below is a dated record of the builds of 1 and 2 December before those changes, which still had the GitHub link and the case study and article pages. Those two pages were removed when their write-ups were withdrawn on 2 December 2026. The Work Link, at the end of this section, is the one record made since.

qa/visual.js last ran on 1 December from 10:31 to 10:34 Israel time in a WebKit browser view on macOS, reduced motion off, at every size below, on the final build with Title Case labels inside the drawings and the gate figure. The results match the earlier runs at every size. That build still had the empty hero slot; the hero's own checks follow under The Hero, in Microsoft Edge.

| Check                           | Home 1440x900                                | Home 390x844          | Case study 1440x900     | Case study 390x844      |
| ------------------------------- | -------------------------------------------- | --------------------- | ----------------------- | ----------------------- |
| Horizontal overflow             | None                                         | None                  | None                    | None                    |
| Smallest visible text           | 15 px                                        | 15 px                 | 14 px                   | 14 px                   |
| Text below its contrast minimum | None                                         | None                  | None                    | None                    |
| Lowest text pair                | 4.61, paper on accent                        | 4.61, paper on accent | 4.61, accent on paper   | 4.61, accent on paper   |
| Meaningful graphics checked     | 77                                           | 77                    | 18                      | 18                      |
| Lowest graphic                  | 3.37, Healthy mark (accent-2 on paper)       | 3.37, Healthy mark    | 4.61, gate decision dot | 4.61, gate decision dot |
| Text on accent-2 or signal      | None                                         | None                  | None                    | None                    |
| Fonts in use                    | Archivo Head 800 at 112%, Archivo 400 to 700 | The same              | The same                | The same                |
| Hero slot, before the hero      | Empty, 379 px                                | Empty, 547 px         | None                    | None                    |
| Gate figure case buttons        | None                                         | None                  | 3                       | 3                       |

Text pairs found: ink on paper 16.10, ink-2 on paper 6.69, accent on paper 4.61 and paper on accent 4.61.

The other sizes, for the home page, the case study and the 404 page:

| Check                                         | 320x568            | 768x1024         | 1024x768         | 1280x800         | 1920x1080        |
| --------------------------------------------- | ------------------ | ---------------- | ---------------- | ---------------- | ---------------- |
| Horizontal overflow                           | None               | None             | None             | None             | None             |
| Elements outside the page                     | None               | None             | None             | None             | None             |
| Smallest visible text (home, case study, 404) | 14.4, 14 and 17 px | 15, 14 and 17 px | 15, 14 and 17 px | 15, 14 and 17 px | 15, 14 and 17 px |
| Text below its contrast minimum               | None               | None             | None             | None             | None             |
| Lowest text pair                              | 4.61               | 4.61             | 4.61             | 4.61             | 4.61             |
| Lowest graphic (home, case study)             | 3.37 and 4.61      | 3.37 and 4.61    | 3.37 and 4.61    | 3.37 and 4.61    | 3.37 and 4.61    |
| Text on accent-2 or signal                    | None               | None             | None             | None             | None             |
| Hero slot, before the hero                    | Empty, 547 px      | Empty, 487 px    | Empty, 446 px    | Empty, 405 px    | Empty, 379 px    |

At 320 the smallest text on the home page is a drawing label (Deadline) at 14.4 px, because the drawings scale with their plates. The 404 page has no graphics, and its smallest text is the profile links at 17 px.

Labels inside the drawings, measured in Edge before and after they moved to Title Case (before, they matched f-merged): every drawing label stays inside its drawing and crosses no box or line, and the only labels that overlap are v1 and v2 in the GitOps drawing, which share one place by design, as before. The same check covered the case study's gate figure, which went with that page.

The hero island against the mount contract: with the in-flight b-drawing component loaded from the earlier working copy (not copied into this branch), the island mounted it (491 px tall at 1440), unmounted it and removed its markup when the slot left the document, mounted a fresh copy when the slot came back, unmounted on pagehide and mounted again on pageshow, with no console errors.

A review found that an island which left the document before window load still mounted its component at load, into a root outside the document. The island now cancels its wait for load when it leaves the document, and never mounts while it is outside. The test ran in Microsoft Edge driven by Playwright. It held the home page's load open with an image request that it kept pending and then aborted. Before load it added one island and removed it, added a second island, removed it and added it back, and only then registered both islands' components. Then it let the page finish loading.

| Result                                                  | Earlier build                                                        | This build                      |
| ------------------------------------------------------- | -------------------------------------------------------------------- | ------------------------------- |
| Mount calls at load, removed island                     | 1, into a root outside the document                                  | None, and its state stays unset |
| Mount calls at load, connected island                   | 1, into a connected root                                             | 1, into a connected root        |
| After load, remove the connected island and add it back | Unmount, then one mount into a connected root, with one hero section | The same                        |
| After load, pagehide then pageshow                      | Unmount, then mount                                                  | The same                        |

In both runs the only console error was that aborted image.

### The Hero, in Microsoft Edge

A dated record of the previous flow build. Build D, swapped in on 2 December at about 15:18, and build E, which replaced it at 17:24, have not been through these checks. Their tall drawing is now 390 x 1086, so the rows that use the tall drawing, 320 to 760, no longer describe the hero; neither build has been measured.

On 1 December from 23:03 to 23:09 Israel time, on this branch's build with the flow build of that day (script 69d13bafd4fc8856, CSS 8eb388cc0c99c6ba, markup from index.html 46db46f96c67c797), in Microsoft Edge driven by Playwright, with qa/hero-checks.js (How to Run). Each pair of heights is before mounting, then mounted, in px. The same checks ran again on 2 December at 00:30, with motion on and with reduced motion, on the build with the hero's pause() hold (script 98501b5e5a244300, the same CSS and markup), and every row below came out the same.

| Window | Hero width | Drawing               | Hero, motion on  | Hero, reduced motion | Work moves | Smallest drawing text | Smallest control text |
| ------ | ---------- | --------------------- | ---------------- | -------------------- | ---------- | --------------------- | --------------------- |
| 320    | 302        | Tall, 302 x 696.92    | 914.67, 914.67   | 861.08, 861.08       | 0          | 14.02                 | 14                    |
| 360    | 320        | Tall, 320 x 738.45    | 902.61, 902.61   | 902.61, 902.61       | 0          | 14.85                 | 14                    |
| 390    | 347.78     | Tall, 347.78 x 802.56 | 942.08, 942.08   | 942.08, 942.08       | 0          | 16.14                 | 14                    |
| 760    | 690.38     | Tall, 430 x 992.3     | 1113.58, 1113.58 | 1057.58, 1057.58     | 0          | 19.96                 | 15                    |
| 1220   | 1116.31    | Middle, 960 x 560     | 625.28, 625.28   | 625.28, 625.28       | 0          | 17.8                  | 15                    |
| 1920   | 1360       | Wide, 1305 x 520      | 585.28, 585.28   | 585.28, 585.28       | 0          | 15                    | 15                    |

- At every width and with either motion setting, the stage, the hero and the top of Work keep their place and size from before mounting to after it, so nothing below the hero moves. Before mounting the slot reads loading, and after it, mounted.
- No width scrolls sideways, with scrollbars hidden as on phones. At 320 the hero is 302 px wide, the width its tall drawing needs for 14 px text.
- The drawing's smallest label is any check fails: 14.02 px at 320 and 14.85 px or more from 360 up. The smallest control text is Healthy and Check Fails, 14 px below 760 and 15 px from there.
- With reduced motion the hero opens on its Released still at every width, with Released fully shown and the transport button hidden.
- With motion on, the tall drawing waits at rest, and the middle and wide ones wait to be scrolled into view. The frames were out of view in a background tab, so the start itself was not observed in that round (Known Limitations).
- Both paths play to their ends in a same-origin frame of the home page at 390 px, on the tall drawing, and at 1440 px, on the wide one. Choosing Healthy or Check Fails sets aria-pressed on that button, writes its caption and starts its path from 0 s, with the button reading Pause. Healthy ends at 20.56 s on the tall drawing and 20.26 s on the wide one, on Released, after eight steps in the polite live region, the last "1.4.2 is released: healthy and synced in Production." Check Fails ends at 15.36 s on both, on Held, after seven steps, the last "The release is held at the Promotion Gate. Nothing is pushed, and Production stays on 1.4.1." Both end with the button reading Replay.
- Replay starts the same path again from 0 s, with the button reading Pause. One second later the run is at 1 s and has announced its first step, "A git push starts CI Build." It then plays to its end again.
- The test tab was in the background, where Edge gives a page no animation frames, so each run went through the hero's own buttons and frame loop with the test frame's animation clock stepped at 60 frames a second: 1,234 frames for Healthy on the tall drawing, 1,216 on the wide one and 922 for Check Fails on each.
- With reduced motion, at 390 and 1440 px, the hero opens on its Released still with the transport hidden and its result announced. Check Fails switches it to the Held frame at 15.36 s, still without the transport, and announces the held result.
- The command names in the hero's terminal lines are filled with --accent-3, rgb(12, 102, 183), which the hero reads from the page's tokens.
- The island's teardown and remount on pagehide and pageshow were tested with b-drawing (above) and have not changed.

### The Argo CD to Helm Drawing, in Microsoft Edge

A dated record. Since the article was withdrawn on 2 December 2026, the block's title no longer links to a page. On 1 December between 22:32 and 22:37 Israel time, on this branch's build with the new drawing, the home page's block for Rolling Back From Argo CD to Helm With One Flag was checked in same-origin frames with hidden scrollbars, as on phones, in Microsoft Edge driven by Playwright. Sizes are in px.

| Window | Drawing width | Label size | Scrolls sideways |
| ------ | ------------- | ---------- | ---------------- |
| 320    | 280           | 15.31      | No               |
| 390    | 347.8         | 19.02      | No               |
| 768    | 352           | 19.25      | No               |
| 1440   | 352           | 19.25      | No               |

- Every label stays inside the drawing and crosses no box or line. Invalid Ownership Metadata and --take-ownership share one place by design and show one at a time, crossing over for about 60 ms at 1.3 s. The two Helm labels, ink on the outlined box and paper on the accent owner, share one place too.
- Contrast: every ink label 16.1:1 on paper, and the owner's Helm label, paper on accent, 4.61:1. Graphics on paper: the running pods and the tick (accent-2) 3.37:1, the cross (signal) 3.98:1, Helm's arrow and the component's outline (accent) 4.61:1 and the ink lines 16.1:1.
- Motion: Play Preview runs 11 animations of transform and opacity, and the last ends at 1,860 ms, within the 1.9 s every drawing has. At 400 ms Argo CD's arrow holds the running component and Helm has not arrived. At 1,000 ms Argo CD has let go, Helm's arrow stops at a cross and Invalid Ownership Metadata shows. At 1,860 ms the drawing matches its still.
- Reduced motion, at 390 and 1440: hovering the block, tapping its drawing and pressing Play Preview start nothing, no animation runs, Play Preview is hidden and the drawing shows its end: Helm owns the component, still running.
- Keyboard: the block's title link and Play Preview come between the Prometheus block's Play Preview and the GitOps block's, with the same markup and script as every block. The test tab was in the background, where Edge fired no focus events for this block or the gate block, so the start on a real Tab press was not observed in that round (Known Limitations). A focusin event starts it, as it starts the gate block's.
- Captures of the opening (400 ms), the fail beat (1,000 ms) and the end at 390 and 1440 were sent with this change. They are not in the repository.

### The Second Review's Fixes, in Microsoft Edge

On 2 December 2026 at 00:22 Israel time, on this repository's build, in same-origin frames with hidden scrollbars in Microsoft Edge driven by Playwright.

- The home page at 390 and 1440 shows the new intro line and the shorter summary, and the Prometheus block's tag reads Article Preview. The six playable drawings show a pointer cursor and the three Coming Soon drawings the default one; with reduced motion emulated, all nine show the default cursor and Play Preview is hidden.
- The rest of that round checked the case study's gate figure, the article and their Next links. Those pages were removed when A Promotion Gate That Waits for Evidence and Rolling Back From Argo CD to Helm With One Flag were withdrawn on 2 December 2026; their notes stay in the earlier private working copy for when Roy writes them up.

### The Hero and Work Previews, in Microsoft Edge

A dated record of the previous flow build; build D and build E have not been through it. On 2 December 2026 between 00:28 and 00:30 Israel time, on this repository's build with the hero's pause() hold (script 98501b5e5a244300), in same-origin frames of the home page at 1440x900 and 390x844, in a foreground Microsoft Edge tab driven by Playwright.

- 1440: the hero started on load. At a scroll of 520 the hero (-133 to 452) and the first block (from 623) were both in view with the hero playing. Play Preview started that block and the hero paused at once: its button read Resume and its live region kept its step. Its drawing had not changed 1.2 s later, nor after the preview ended. The hero's Resume played it on from the same frame to its end.
- 390: the tall drawing rested on Play until its top reached the top of the screen, then started. With its last 150 px on screen and the first block at 252, Play Preview held it the same way, and Resume played it on. Scrolled off screen, where the hero pauses by itself, it stayed on Resume when it came back into view after a preview, instead of going on, until Resume was pressed.
- After the hero finished, at both sizes, a preview played and the hero stayed on its end frame with Replay.
- With reduced motion, at both sizes, the hero showed its still without the transport, Play Preview was hidden and the drawings kept the default cursor. Pressing Play Preview, tapping a drawing, focusing a block and hovering one started nothing, and the hero's still did not change.
- qa/hero-checks.js, at 00:30 with motion on and with reduced motion, gave the same rows as The Hero, in Microsoft Edge.

### The Work Link, in a Background Browser View

On 2 December 2026, before build E was swapped in, on this branch's build served by scripts/serve.mjs, in the Copilot app's browser view at 1280x720 with reduced motion off. The view was in the background, so its page was hidden, and the clicks were sent to the Work link from a script on the page.

- A click with detail 0, as Enter on a link sends, jumped straight to the work index: the page scrolled to 968 px at once (the index's top, 1000 px, less the page's 32 px scroll padding), the address ended in #work, and the html element did not get is-gliding.
- A click with detail 1, as a mouse click or a tap sends, put is-gliding on the html element, whose computed scroll-behavior was then smooth. The address ended in #work, and the class was gone afterwards.
- The glide itself was not seen: in the hidden page the scroll stayed at 0 px for the 1.25 s it was sampled. Real key presses and taps, and reduced motion, were not tried.

### The Confetti, in a Background Browser View

On 3 December 2026 at 09:56 Israel time, in the app's browser view, which ran in the background: the home page was loaded in same-origin frames at 1440x900, 390x844 and 320x568, scrolled to its end, and Confetti was pressed from a script. A background view draws no frames, so each piece's keyframes were read and its animation was stepped to set times and then finished, instead of watching the flight. Reduced motion was simulated at 390x844 by making the page's reduced motion query report true; the system setting was not changed.

| Size                    | Pieces            | Flights end       | Highest point                     | Landed, from the left edge (pieces per quarter of the width) | Sideways scroll                                     |
| ----------------------- | ----------------- | ----------------- | --------------------------------- | ------------------------------------------------------------ | --------------------------------------------------- |
| 1440x900                | 140               | 1,128 to 2,406 ms | 20 px below the top of the screen | 9.8 to 1,411.3 px of 1,423 (37, 30, 43, 30)                  | None at 150, 400, 800 and 1,400 ms or after landing |
| 390x844                 | 60                | 1,117 to 2,342 ms | 35 px below the top of the screen | 9 to 358.9 px of 373 (16, 14, 13, 17)                        | None                                                |
| 320x568                 | 60                | 1,206 to 2,298 ms | 29 px below the top of the screen | 10.4 to 295 px of 303 (16, 13, 19, 12)                       | None                                                |
| 390x844, reduced motion | 60, none animated | At once           | No flight                         | 12 to 355.6 px of 373 (12, 19, 21, 8)                        | None                                                |

- At every size the footer read "If you made it this far, press here for confetti." and Confetti, with no links. The button is 91x44 px, its ring's center 86 px above the bottom of the screen at the end of the page. With the no-js class the footer is not displayed.
- The layer ran from the top of the screen to the bottom of the page across the page's full width (1,423 of 1,423 px at 1440), in body, above the content at z-index 9 and hidden from screen readers. Every piece started at the ring's center and landed 0 to 12 px above the page's bottom edge; one turned piece at 1440 reached 0.6 px past it, where the layer clips it.
- The pieces were the release's purple, rgb(124, 94, 194), and teal, rgb(3, 150, 148). The button's ring showed it playing until the last piece landed, then settled.
- A second press, 60 px up the page, grew the layer to the new top of the screen (960 px tall at 1440), left the landed pieces where they were while they faded (0 px moved) and left one set: 140 at 1440, 60 at the phone sizes.
- The page as the layer's containing block moves nothing else: at each size, the 5 absolute or fixed elements sat where they sit without it.
- The 404 page, at 390x844 in the same view at 09:54, has LinkedIn in the masthead and the footer and no Confetti.

## Keyboard

The tab order below follows the built markup of 3 December 2026, after the footer's easter egg came in. It was not walked again with real Tab presses, so no focus ring has been seen on this build. The walks recorded under the table ran on 1 December, on builds that still had the GitHub links and two work titles that linked to a page; the built markup drops those stops and keeps the rest of the order.

| Page | Tab order                                                                                                                                          |
| ---- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Home | Skip to Content, Work, LinkedIn, the hero's Healthy, Check Fails and transport buttons, the five Play Preview buttons, then Confetti in the footer |
| 404  | Skip to Content, Roy Mishael (home), LinkedIn, Back to the Home Page, then LinkedIn in the footer                                                  |

- On 1 December every stop showed its focus: a 2 px outline 3 px outside it, in accent, or in ink on the skip link's accent fill. Each stop was in view when focused.
- Skip to Content moved focus to the main content, and the next Tab reached its first link.
- The tab order was walked on the build before the Title Case labels, which changed only the case of these names. Their new names were read from Edge's accessibility tree on 1 December.
- Fixed in that round:
  - The five Play Preview buttons shared one name, with the title only as a description. Each name now ends with its piece's title, such as "Play Preview: A Promotion Gate That Waits for Evidence". Nothing visible changed. The title now comes from an aria-label that starts with the visible words: as visually hidden text, positioned on its own, it gave the name a stray space before the colon (Play Preview : A Promotion Gate That Waits for Evidence).
  - On the case study and 404 pages the name link stretched across the masthead, and so did its focus outline (1075 px wide at 1440). The link now keeps the width of the name (220 px at 1440 and 156 px at 390), and the free space sits after it, so nothing moves.

- The hero, in Microsoft Edge at 20:18 with motion on, in a 2552 px wide tab: Tab goes from LinkedIn to Healthy, Check Fails and the transport button (Pause), then to the promotion gate's title, each with a 2 px accent ring 3 px out that matches :focus-visible. In the frames at all six widths the order through the hero is the same, and with reduced motion the transport button is hidden and Tab goes from Check Fails to the promotion gate's title. The final build, checked at 23:03 and 23:09, keeps that order at all six widths with either motion setting, and its stylesheet leaves the focus rules as they were.
- The article page and the home page with its ninth block, in Microsoft Edge at 21:36 on 1 December with real Tab presses: the orders of that build, each stop with its ring (2 px, 3 px out, in accent, or in ink on the skip link) matching :focus-visible. The home page has six Play Preview buttons, each named Play Preview: and its piece's title.

## Accessibility Tree

The landmarks and names below follow the built markup of 3 December 2026, after the footer's easter egg came in. They were not read again from Edge's accessibility tree: the last read, on 1 December, was on a build with the GitHub link and the case study and article pages. No screen reader has been used.

- Landmarks: a banner holding a navigation (Work and Profiles on the home page, Profiles on the 404 page), main, and contentinfo. Regions: Who I Am, the hero's section and Work on the home page, and Page Not Found.
- One h1 per page (Roy Mishael on the home page, Page Not Found on the 404 page), h2 for sections and h3 for work blocks.
- The profile link is named LinkedIn, in the masthead and, on the 404 page, in the footer, and its mark has empty alt text. On the home page the footer, shown only with JavaScript, holds the Confetti button instead, and the confetti is hidden from the tree with aria-hidden.
- The eight work drawings and the five Play Preview icons are hidden from the tree with aria-hidden. Each Play Preview button is named Play Preview: and its piece's title.
- The hero's heading, A Release, From Git Push to Production, is an h2 under the page's single h1 and before Work, and it names the hero's section. Its two path buttons, Healthy and Check Fails, are a group named Path with aria-pressed. Its text alternative, its polite live region and its drawing, hidden from the tree, are inside the section.
- On 1 December an Edge extension on the test machine added a Settings link of its own to every page; it is not part of the site.

## Comparison With f-merged

A dated record of 1 December. Since then build D and then build E replaced the hero, the GitHub link and one more work entry were removed, the Work link glides on a click or tap, and the case study and article pages went with their write-ups, withdrawn on 2 December 2026. The comparison has not been run again.

Both pages were compared with prototypes/f-merged, served from the earlier working copy (index.html?hero=b-drawing&clean and work.html?clean), at 1440x900 and 390x844, last at 10:09 Israel time in the WebKit view and, for the home page, at 10:16 in Microsoft Edge, where it listed the same 31 differences at each size. The labels inside the drawings and the figure changed after that, so row 8 comes from measurements in Edge before and after that change. For every masthead, intro, hero slot, work block, drawing, title, summary, tag, Play Preview, case study section, figure part, point, link and footer element, the check compared rendered text, position, size, type (weight, width, size, line height, letter spacing and family), color and background. Elements below the hero were compared after removing the difference in the hero slot's height. The 404 page and the article page have no counterpart there.

Every visible difference:

| # | Where                                   | Difference                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Why                                                      |
| - | --------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| 1 | Home, hero                              | The hero is flow's build of 1 December 2026, 942 px tall at 390 and 585 px at 1920 (The Hero, in Microsoft Edge). At 10:09 f-merged showed an earlier drawing, 516 px tall at 1440 and 988 px at 390. The comparison has not been run again since the hero changed                                                                                                                                                                                                                                          |                                                          |
| 2 | Home, below the hero                    | At 10:09, with the empty slot, everything from Work down sat 137 px higher at 1440 and 441 px higher at 390. The hero now fills the slot; not measured again against f-merged                                                                                                                                                                                                                                                                                                                               |                                                          |
| 3 | Home, first screen                      | No For Review Only tab, which f-merged shows without ?clean                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Review only                                              |
| 4 | Home, footer                            | No "Prototype for design review." line, so the footer is 34 px shorter at 1440 and 35 px at 390                                                                                                                                                                                                                                                                                                                                                                                                             | Prototype-only copy                                      |
| 5 | Case study, footer                      | No "Prototype for design review. Copy is a draft. Square brackets mark text still to be written or confirmed." line, so the footer is 34 px shorter at 1440 and 79 px at 390                                                                                                                                                                                                                                                                                                                                | Prototype-only copy                                      |
| 6 | Case study, masthead                    | The name link is as wide as the name, 220 px at 1440 and 156 px at 390, instead of the row's 1075 px and 331 px. Nothing moves                                                                                                                                                                                                                                                                                                                                                                              | Its focus outline hugs the name (see Keyboard)           |
| 7 | Home and case study, labels             | Tags, Play Preview and All Work are in Title Case where f-merged has sentence case: Case Study, In Progress, Coming Soon, Play Preview and All Work. The capitals make Case Study and Coming Soon 2 px wider (79 and 94 px) and All Work 3 px wider (65 px), so the first two Play Preview buttons sit 2 px further right. Nothing else moves                                                                                                                                                               | Title Case now covers interface labels                   |
| 8 | Home drawings and the case study figure | The labels inside the drawings and the gate figure are in Title Case: No Evidence Yet, Build Images Started, Publish Chart Started, Deploy to Staging, About 10 h After, Candidate 2.14.0 Starts, Evidence Arrives, Health Evidence, Evidence Missing, Promotion Stops, Check Fails, Failed Check and Chart Tag Withdrawn. Drawing labels grow by 0.5 to 3 of their drawing's 320 units and gate labels by up to 7 px (Chart Tag Withdrawn, 152 px at 1440); the figure's grid and tracks keep their places | Title Case now covers labels inside drawings and figures |
| 9 | Home, work index                        | A ninth block, fourth in the list: the article Rolling Back From Argo CD to Helm With One Flag, with its summary, the tag Article, Play Preview and its own drawing, Argo CD to Helm. The five blocks after it sit one block lower. Its page, /work/argo-cd-to-helm/, has no counterpart in f-merged                                                                                                                                                                                                        | New content from Roy                                     |

Nothing else differs: the copy, order, layout, sizes, type, colors, icons, drawings and their animations match. Changes that do not show: each Play Preview button's accessible name ends with its piece's title, from its aria-label; the work blocks' anchors are their file names (such as #promotion-gate instead of #gate); the hidden dark mode button and its icons are gone; and the HTML is compressed.

## Performance

scripts/page-weight.mjs, the last step of npm run qa, weighs each page's first visit and counts every resource once: the HTML with its inline scripts, styles and SVG, the CSS, any JavaScript files, the fonts, the images and the favicon. Text is gzipped at level 9. The woff2 fonts and the PNG logo count as stored, because they are compressed already, and the icon is the larger of the two favicons. Sizes are in KiB (1,024 bytes).

| Page      | HTML                            | CSS               | JavaScript        | Fonts              | Images           | Icon    | Total    | Budget  |
| --------- | ------------------------------- | ----------------- | ----------------- | ------------------ | ---------------- | ------- | -------- | ------- |
| /404.html | 0.9 KiB (inline script 0.1 KiB) | 4.5 KiB (1 file)  | 0.0 KiB (0 files) | 47.2 KiB (2 files) | 1.4 KiB (1 file) | 0.4 KiB | 54.4 KiB | 60 KiB  |
| /         | 6.5 KiB (inline script 2.0 KiB) | 6.9 KiB (2 files) | 29.8 KiB (1 file) | 47.2 KiB (2 files) | 1.4 KiB (1 file) | 0.4 KiB | 92.2 KiB | 108 KiB |

- With the hero's build E, eight work blocks, each with a drawing of its own, and the footer's Confetti, the home page weighs 92.2 KiB of its 108 KiB budget at 10:37 on 3 December 2026, 1.8 KiB less than at 09:52 that day, now that the article styles and the retired drawing's rules no longer ship with it. Its inline script is 2.0 KiB, 1.1 KiB more than before the confetti. Build E's script is 30,524 bytes gzipped at level 9 (136,278 bytes stored) and its CSS, with the touch changes of 3 December, 2,412 bytes (10,621 bytes stored): 32,936 bytes, or 32.2 KiB, together. That is within the hero's size target of 33 KiB, which Roy raised from 30 KiB on 2 December 2026, and its ceiling of 45 KiB. The demo page's own font files are not copied: the hero's CSS loads no fonts and uses the site's Archivo, so no page would load them.
- Budgets: 108 KiB for the home page, 62 KiB for work pages and 60 KiB for any other page. Each is the page's weight on 1 December 2026 rounded up to a whole KiB, plus 3 KiB for copy, and the home page adds the hero's ceiling of 45 KiB. No byte budget was set before, so these start from that day's weights. No work page is built now, since no entry has a body.
- npm run qa fails when a page is over its budget. On 1 December, with the home budget lowered to 50 KiB, the check printed "FAIL: / weighs 59.7 KiB, over the 50 KiB budget for the home page." and exited with code 1.
- The figures this file gave before (58.7, 56.9 and 54.4, labelled KB but measured in KiB) counted the inline JavaScript twice, once inside the HTML, and left out the logo and the favicon.
- The icons are small: favicon.svg is 319 bytes, favicon-32.png 439 bytes and apple-touch-icon.png 1,627 bytes. The apple-touch-icon is left out, because browsers fetch it for home screen and bookmark tiles, not to show the page.
- No third-party requests: every resource comes from the site.
- Lighthouse has not been run. It drives a browser over the DevTools protocol, so here it would have to start its own Chrome or Edge, headless or with a temporary profile, which this project's browser rules do not allow, and the Edge window in daily use has no remote debugging port to attach to (checked on 1 December 2026). The brief's targets, 95 or higher for accessibility and SEO and for performance where feasible, are still unmeasured.

## Changes Made for Production

- Removed the For Review Only switch, noindex, the hero, palette, clean and qa URL parameters, hero C with three.js, qa.js, the hero templates and the prototype notes.
- Harbor with Atelier's purple is the only palette, as seven tokens on :root; the seventh, --accent-3, colors only the hero's command names and, since build D, its Promotion Gate name. Atelier and the palette switch are gone.
- Added a title, description, canonical URL and Open Graph tags on each page, a sitemap, robots.txt, JSON-LD for Roy as a Person on the home page and a GitHub Pages workflow.
- Added a 404 page in the site layout: Page Not Found, one line and a link home. It has no canonical URL and the sitemap leaves it out. scripts/serve.mjs answers a missing address with it and a 404 status, as GitHub Pages does.
- Added a favicon drawn from the tokens by scripts/make-icons.mjs: favicon.svg, favicon-32.png as its fallback and a 180 px apple-touch-icon.png.
- Each Play Preview button is named for its piece through an aria-label that starts with its visible words, and the name link's focus outline hugs the name.
- package-lock.json resolves every package on https://registry.npmjs.org/.
- The hero island waits for window load only while it is in the document. Leaving the document cancels the wait, so a component never gets a root outside the document.
- Interface labels are in Title Case: the tags (Case Study, Article, In Progress, Coming Soon), Play Preview, Skip to Content, All Work, Back to the Home Page, and the landmark names Work and Profiles, Who I Am and More Work. Labels inside the drawings and the gate figure are in Title Case too, including the case buttons; captions, alt text, live-region sentences and the figure's explanations stay in sentence case.
- The publish workflow runs npm run qa before it uploads anything, and each job gets only the permissions it needs.
- Each page has a weight budget, and npm run qa fails when a page is over it.

- Brought in the hero, flow, in place of b-drawing: its script and CSS copied byte for byte into public/hero/flow/, its markup written into src/components/hero/FlowHero.astro, the room the slot keeps until it mounts set by container queries at its three drawing sizes, --font-mono for its terminal lines, at least 302 px for it on narrow phones, a social image from its Released still, and npm run hero:swap for the next build. b-drawing was unhooked then, and removed on 2 December (below).
- Added a work entry from Roy's notes: the article Rolling Back From Argo CD to Helm With One Flag (src/content/work/argo-cd-to-helm.md), fourth in the index with its own page. The five entries after it moved down one place. Inline code in an article is set in --font-mono, at 0.9em and never under 14 px.
- Rolling Back From Argo CD to Helm With One Flag was withdrawn on 2 December 2026; its notes stay in the earlier private working copy for when Roy writes it up.
- Gave Rolling Back From Argo CD to Helm With One Flag a drawing of its own, src/components/illustrations/OwnershipArt.astro with the key ownership, in place of another piece's drawing, which Roy turned down as not representative. Its Play Preview runs in 1.86 s, and its still is the end: Helm owns the component, still running. DESIGN.md and ARCHITECTURE.md now give every piece a drawing of its own.
- The content check treats namespace names as identifiers rather than links, so the SVG namespace in the hero's script passes as an xmlns attribute does.
- Swapped in the final build of the hero with npm run hero:swap (script 69d13bafd4fc8856, CSS 8eb388cc0c99c6ba, markup from index.html 46db46f96c67c797). Its text alternative now also says that Argo CD reports the Production rollout healthy and synced, as its beat list's Production check does. Added --accent-3 (#0c66b7, 5.42:1 on paper) as the seventh token, used only for the command names in the hero's terminal lines. The content check knows the seventh token and accepts a var() fallback only when it repeats that token's approved value. The social image was made again from the final build's Released still. The final build's drawing titles ask for weight 700, the heaviest the site's Archivo files carry.

- Added the agent layer: AGENTS.md as the entry point for any coding agent, six skills in .agents/skills/ in the open Agent Skills format beside the hero's own, SOURCES.md for every inspiration and agent file convention with links, and CLAUDE.md and GEMINI.md, each one line that imports AGENTS.md. scripts/check-agents.mjs (npm run qa:agents) checks them. README.md, ARCHITECTURE.md and this file now run the hero swap from prototypes/hero-flow in this repository and point to the hero skill's site-swap.md for the procedure, and DESIGN.md says that captions inside a drawing are captions and that the hero key's two captions stay as approved.
- Applied the second site review: the intro names five actions instead of five topics; an article without its own page is tagged Article Preview; only playable drawings show a pointer cursor, and only without reduced motion. Its fixes to the article, the case study's gate figure and their Next links went with those pages, withdrawn on 2 December 2026; their notes stay in the earlier private working copy for when Roy writes them up.
- Starting a work drawing now holds a running hero, as the hero's own Pause does, and only the hero's Resume plays it on: src/scripts/work-drawings.js calls the island's new pause(), which passes it to the hero's handle. The hero build with that hold was swapped in (script 98501b5e5a244300, CSS 8eb388cc0c99c6ba, markup from index.html 46db46f96c67c797).

- On 2 December 2026, all approved by Roy:
  - Swapped in the hero's build D with npm run hero:swap at about 15:18 Israel time (script a6707aad974964f9, CSS a89684d595ae6935, markup from index.html 46db46f96c67c797), with the Promotion Gate name in blue (accent-3 at weight 750). Its phone drawing is 390 x 1086, and src/styles/lead.css was set to match (Hero Swap).
  - Raised the hero's size target from 30 KiB to 33 KiB; its ceiling stays 45 KiB (Performance).
  - Removed the earlier hero, b-drawing: public/hero/b-drawing/ and src/components/hero/BDrawingHero.astro.
  - Removed the GitHub profile link. LinkedIn is the only outside link.
  - Withdrew three pieces until Roy writes them up: A Promotion Gate That Waits for Evidence, Prometheus With 30-Minute TSDB Blocks: What I Measured, and Rolling Back From Argo CD to Helm With One Flag keep their titles, kinds and drawings, and their summaries read Coming soon. Their ledes, meta and bodies are gone, so the site builds two pages, / and /404.html.
  - Added the publish workflow, .github/workflows/deploy.yml (Publish Workflow).

- On 2 December 2026, at Roy's request, one more work entry and its drawing were removed from the site. The index now has eight blocks, and the five that play have Play Preview.

- Later on 2 December 2026, after the site was first published, both approved by Roy:
  - Swapped in the hero's build E with npm run hero:swap at 17:24 Israel time (script b8bd78aedc5a36ce, CSS a89684d595ae6935, markup from index.html 46db46f96c67c797). The Staging Group now pulls chart and image 1.4.2 from Staging ACR right after the release reaches it, before its rolling update, as the Production Group does. The pull's dashes leave while the pop-up is open and draw back, without the chart and image, as it closes. Both paths keep their length (Hero Swap).
  - The Work link in the masthead glides down to the work index on a click or tap, with the browser's own smooth scroll: src/scripts/work-link.js and one rule in base.css. From the keyboard, and with reduced motion, it still jumps at once (The Work Link).

- On 3 December 2026, at Roy's request, the home page's footer lost its line about his work before Microsoft and its LinkedIn link, which stays in the masthead: the site shows the work, not a CV. In their place is an easter egg in Roy's words: the line "If you made it this far, press here for confetti." and the Confetti button. src/scripts/confetti.js throws its pieces, in the release's purple and teal, from the button across the whole page, up to near the top of the screen, and they land along the bottom of the page. With reduced motion they appear where they land, at once. The line points at the button, so without JavaScript the home page has no footer.

- On 3 December 2026, after the design engineering review (PORTFOLIO-RESEARCH.md, section 9), approved by Roy:
  - Hover styles apply only with a mouse or pen, the hero's included, so a tap no longer leaves the hero's transport button inverted.
  - Play Preview, Confetti and the hero's buttons drop the tap highlight and keep their labels from a long-press selection. The hero's buttons press to 0.97 like the rest, and with reduced motion not at all.
  - Swapped in build E's new stylesheet with npm run hero:swap at 10:37 Israel time (script b8bd78aedc5a36ce, CSS 611cb294c9dad3cf, markup from index.html 46db46f96c67c797).
  - Removed the styles of the retired chained pipelines drawing, among them the only keyframes that moved stroke-dashoffset.
  - figures.css and case.css load only on article pages, with the article rules that were in base.css (ARCHITECTURE.md, Decisions).
  - npm run qa runs a new motion check, scripts/check-motion.mjs (Build and Static Checks).

## Publish Workflow

.github/workflows/deploy.yml was added on 2 December 2026. Its first run, on the push of the site's first commit that day, passed and published the site: run 46898463078, with the build job in 27 s and the deploy job in 9 s. Its install from registry.npmjs.org, which this machine cannot reach directly, worked on GitHub's runner. Later runs are listed on the repository's Actions page. This is what the file and the actions define.

On 3 December 2026 at 10:14 Israel time, the confetti was pushed as a second commit, 3a875ae, on top of the first. Its run, 47064708924, passed, with the build job in 39 s and the deploy job in 9 s. At 10:15 all 17 files on the live site matched the local build byte for byte, and the live footer showed the new line and the Confetti button.

- It runs on every push to main and on demand (workflow_dispatch). The top level grants no permissions (permissions: {}).
- The build job has contents: read. It runs actions/checkout@v7, then withastro/action@v6 with build-cmd: npm run qa. withastro/action@v6 (its action.yml, read on 1 December 2026) installs with npm, runs the command in its build-cmd input and only then uploads dist/ with actions/upload-pages-artifact. A failed check ends the job before the upload, so nothing is published.
- The deploy job needs build, has pages: write and id-token: write, runs in the github-pages environment and publishes with actions/deploy-pages@v5.
- Concurrency: one group, pages, with cancel-in-progress false, so one deployment runs at a time.
- The action versions follow the withastro/action README at v6, read on 2 December 2026.
- The site publishes from a public repository, RoyMishael/RoyMishael.github.io, which gets one new commit of this tree with each publish. The repository this tree comes from, portfolio, stays private with its history. GitHub's docs, read on 2 December 2026, say a user site must be in a repository named `<owner>.github.io`, and that Pages on the Free plan needs a public repository. The public repository's Pages source is GitHub Actions (build_type workflow, HTTPS enforced), set through the API on 2 December 2026.
- The file parses as YAML: at about 15:40 Israel time on 2 December, node -e with the yaml package (2.9.1, already in node_modules) parsed it with no error into the triggers, permissions, concurrency and two jobs above. js-yaml is not installed and python3 has no yaml module, so neither was used. actionlint is not installed here, so the file was not linted.

## Hero Swap

The hero's files were copied on 2 December 2026 at 17:24 Israel time from prototypes/hero-flow/ in this repository with npm run hero:swap. This is build E, which Roy approved that day: build D with the Staging Group's pull of chart and image 1.4.2 drawn right after the release reaches it, before its rolling update. The --expect prefixes came from the copy Roy reviewed, which matched the prototype byte for byte. Its drawings are build D's: rebuilding them from prototypes/hero-flow/tools/ in a copy printed drawings unchanged, and the swap reported tall 390x1086 up to 430 px, middle 960x560 up to 960 px from 760 px, and wide 1305x520 up to 1305 px from 1220 px. It replaced build D, copied at about 15:18 that day (script a6707aad974964f9, CSS a89684d595ae6935), which Roy approved with the Promotion Gate name in blue (accent-3 at weight 750) and whose phone drawing, 390 x 1086, set src/styles/lead.css. At 17:24 the copies in public/hero/flow/ matched the prototype byte for byte and the prefixes and sizes below, and src/components/hero/FlowHero.astro names all three prefixes. The social image has not been made again for build D or build E (Social Image). On 3 December 2026 at 10:37 Israel time, npm run hero:swap brought in build E again with a new stylesheet, approved by Roy with the touch polish pass: hover styles only for a mouse or pen, no tap highlight or label selection on the path choice and the transport button, a press to 0.97, and no press scale with reduced motion. The script and the markup did not change, and the swap reported the same room.

| Source file          | SHA-256 prefix   | Bytes   | In this repository                                    |
| -------------------- | ---------------- | ------- | ----------------------------------------------------- |
| assets/hero-flow.js  | b8bd78aedc5a36ce | 136,278 | public/hero/flow/hero-flow.js                         |
| assets/hero-flow.css | 611cb294c9dad3cf | 10,621  | public/hero/flow/hero-flow.css                        |
| index.html           | 46db46f96c67c797 | 2,070   | src/components/hero/FlowHero.astro (its hero section) |

To swap in a new build, follow [.agents/skills/hero-flow/references/site-swap.md](.agents/skills/hero-flow/references/site-swap.md), the one place for that procedure; in this repository the command is `npm run hero:swap -- prototypes/hero-flow --expect <script>,<css>,<index.html>`. Afterwards put the new prefixes in this table.

The earlier hero, b-drawing (script d09d6d8d02d777c5, CSS fa134311f1c31772, markup from index.html b170fc58932f604a), was removed on 2 December 2026, now that Roy has signed off on flow: public/hero/b-drawing/ and src/components/hero/BDrawingHero.astro are gone.

### Social Image

public/og-image.png has not been made again for build D or build E: it still shows the Released still of the previous flow build. It was made on 1 December at 23:04 Israel time from that build. In Microsoft Edge at a device pixel ratio of 1, qa/social-card.js was added to the served home page, and the 1200 by 630 card it draws at the top left of the page was saved as a screenshot at its CSS size. The file is 77,731 bytes and opaque, with the SHA-256 prefix f2d8373abe678045. The link check confirms that every page names it on the site's address and that it is in the build. The touch changes of 3 December do not show in it: they change only hover and press states.

## Known Limitations

- The Argo CD to Helm drawing's start on a real Tab press was not observed on 1 December: the test tab was in the background, where Edge fired no focus events for any block. The block has the same markup and script as the others, and a focusin event starts its drawing as it starts the gate block's.
- The room the slot keeps before the hero mounts uses container queries, which need Chrome or Edge 105, Safari 16 or Firefox 110 or later. An older browser keeps only the tall drawing room, so there the page below a wider hero moves once when it mounts.
- The WebKit sweep (text sizes, contrast and graphics) has not been run again since the hero landed. Edge checked the hero and overflow at six widths (The Hero, in Microsoft Edge).
- The measured browser checks ran in a WebKit browser view on macOS, and the keyboard, accessibility tree and island checks in Microsoft Edge. Firefox was not tested.
- The accessibility check read the accessibility tree; no pass with VoiceOver or NVDA yet.
- No Lighthouse scores yet; Performance says why it could not run here.
- The WebKit checks ran with reduced motion off; the hero's checks ran with it on and off.
- The Edge tab ran in the background again for the final build, where the hero pauses by design, so its start on scroll at 390x844 and on load at 1440x900 was not observed. Its paths and Replay were played through its own buttons and frame loop with a stepped clock instead (The Hero, in Microsoft Edge). On 2 December at 00:28 the tab was in the foreground: the hero started on load at 1440x900 and, at 390x844, when its drawing reached the top of the screen (The Hero and Work Previews, in Microsoft Edge).
- Build D, build E and the page changes of 2 and 3 December have not been through the browser checks: qa/visual.js, qa/hero-checks.js with motion on and with reduced motion, the keyboard walk and the accessibility tree read are still to come (Browser Checks).
- public/og-image.png still shows the previous flow build's Released still. It is still to be made again from build E with qa/social-card.js (Social Image).
- The touch changes of 3 December have not been tried on a phone: hover only for a mouse or pen, no tap highlight or long-press selection on buttons, and the press at 0.97. They follow from the code and the mobile-native skill (PORTFOLIO-RESEARCH.md, section 9), and device emulation does not reproduce them.
- No article page is built now, so the article styles in their own file were checked only through the temporary build in Build and Static Checks.
- The Work link's glide has not been seen: its one check ran in a hidden browser view, where the page did not scroll, with clicks sent from a script and reduced motion off (The Work Link).
- The whole-page confetti has not been seen in flight: its one check ran in a background browser view, which draws no frames, with presses sent from a script, and reduced motion was simulated in the page rather than set in the system (The Confetti, in a Background Browser View).

## Facts Checked

- Rolling Back From Argo CD to Helm With One Flag was withdrawn on 2 December 2026; its notes stay in the earlier private working copy for when Roy writes it up.

## Content Still Needed From Roy

- The write-ups of the three withdrawn pieces, whose summaries read Coming soon: A Promotion Gate That Waits for Evidence, Prometheus With 30-Minute TSDB Blocks: What I Measured, and Rolling Back From Argo CD to Helm With One Flag. Each was withdrawn on 2 December 2026, and its notes stay in the earlier private working copy for when Roy writes it up.
- A one-line summary for each in-progress piece (GitOps Workflows With Argo CD and Right-Sizing With Karpenter and VPA), and what kind of piece each will be.
- The three coming-soon articles: The Argo CD Development Path; The Argo CD Config Management Plugin (CMP): What It Is and How We Use It; and What It's Like to Be an Early Contributor in a Big Organization.
