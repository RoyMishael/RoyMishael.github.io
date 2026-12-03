# Design

The source of truth for how roymishael.github.io looks, moves and reads. It describes the page Roy approved on 1 December 2026, the f-merged review page with the Architect's Drawing hero in Harbor with Atelier's purple, as built in this Astro site. Change this file first, then the code.

## Philosophy and Audience

The site is a short, illustrated index of Roy's platform engineering work. It is written for engineers, engineering managers and recruiters who want to see how he thinks about releases, GitOps and running Kubernetes. It reads like a well set technical journal: a name, one line about the work, one drawing of a release, then the work itself. Color carries meaning, never decoration, and every claim on the page is Roy's own.

## UX Goals

- The first screen says who Roy is and what he works on, then shows the release drawing.
- Every piece of work is easy to scan: a drawing, a Title Case title, one line and a tag.
- Each work drawing explains its piece in under two seconds, and its still frame explains it without motion.
- Nothing competes with the content: no chrome, no cards around everything, no badges.
- On phones a short scroll to the drawing is fine, so its labels stay readable.
- Adding work means adding one Markdown file: it adds a block, and a page once it has a body.

## Approved Direction

- Page: f-merged, which is Direction E (vivid editorial) with one hero slot. Its copy, order, layout, icons, work drawings and their animations are kept exactly.
- Hero: an animated line drawing of one release on a tilted ground, from a git push through staging to Production (component NAME flow), which Roy approved in place of the Architect's Drawing. Healthy and Check Fails switch its path; when a check fails, the release is held and Production stays on its old version.
- Palette: Harbor with Atelier's purple as the accent. One palette, no switcher and no dark mode.
- Type: Archivo, with the system's monospace face for code and the hero's terminal lines.

## Color

Seven tokens, defined once in src/styles/tokens.css. Every other color name in the CSS is a role that points at one of them.

| Token      | Value   | Role                                                       |
| ---------- | ------- | ---------------------------------------------------------- |
| --paper    | #f3f7fc | The page and every surface, including drawing plates       |
| --ink      | #1c1923 | Text, rules and the main lines of drawings                 |
| --ink-2    | #5a5564 | Secondary text, construction lines and the Waiting state   |
| --accent   | #7c5ec2 | The new version, the image crate, links and the focus ring |
| --accent-2 | #039694 | Healthy and running pods                                   |
| --signal   | #d64b30 | Held or failed states only                                 |
| --accent-3 | #0c66b7 | Command names and the Promotion Gate name in the hero      |

Roles in src/styles/base.css map onto the tokens. Paper: --bg, --plate, --card, --highlight, --new-soft and --new-ink. Ink: --fg, --rule, --line, --accent-hover and --brand-ink. Ink-2: --fg-2, --fg-3 and --wait. Accent: --new, --link, --link-underline and --focus. Accent-2: --ok. Signal: --held. Accent-3 has no role: only the hero's stylesheet uses it, for its command names. Links use --link, so links could take a color of their own later with a one-line change.

Rules from the palette check:

- Accent also colors the focus ring.
- Purple links measure 4.61:1 on paper, just above the 4.5:1 minimum, so links sit only on paper.
- State marks sit only on paper, never on ink: New Version in accent with a sparkle, Healthy in accent-2 with a tick, Waiting in ink-2 with an hourglass, Held in signal with an octagon and bar. Waiting measures 2.41:1 on ink. Glyphs inside the marks are paper, and state words are ink.
- No text on accent-2 or signal fills.
- Accent-3 colors only two things, both in the hero and on paper: the command names in its terminal lines and the Promotion Gate's name, at weight 750. It measures 5.42:1 on paper, is never used on ink, where it measures 2.97:1, and appears nowhere else on the site.
- Shape and word always carry each state, because some states sit close together for common kinds of color blindness.
- Faint construction lines may use ink-2 at 0.4 opacity. No other token is used with opacity.
- On drawing plates, secondary text uses full ink, so every label passes 4.5:1.
- The black LinkedIn mark is the one color outside the seven, because LinkedIn allows its mark only in blue, black or white.

Measured contrast, WCAG 2.2 relative luminance:

| Pair              | Ratio | Used for                                               |
| ----------------- | ----- | ------------------------------------------------------ |
| ink on paper      | 16.10 | Text and lines                                         |
| ink-2 on paper    | 6.69  | Secondary text, tags and meta                          |
| accent-3 on paper | 5.42  | Hero command names and the Promotion Gate name         |
| accent on paper   | 4.61  | Links                                                  |
| paper on accent   | 4.61  | The v2 label in drawings, the skip link, selected text |
| signal on paper   | 3.98  | Held marks only, never text                            |
| accent-2 on paper | 3.37  | Healthy marks only, never text                         |
| accent-3 on ink   | 2.97  | Never: accent-3 text stays on paper                    |
| ink-2 on ink      | 2.41  | Never: Waiting marks stay on paper                     |

## Typography

Archivo, self-hosted as two Latin subsets in public/fonts/ under the SIL Open Font License 1.1 (public/fonts/OFL.txt). Both files are preloaded and use font-display: swap, with system-ui as the fallback. Code (commands, flags and error text in an article) and the hero's terminal lines use --font-mono, the system's monospace face (ui-monospace, SF Mono, Menlo, Consolas, then monospace), so no font file is loaded for them.

| File                                | Family in CSS | Weights           | Used for                                                                                                                   |
| ----------------------------------- | ------------- | ----------------- | -------------------------------------------------------------------------------------------------------------------------- |
| archivo-800-112-latin.woff2 (15 KB) | Archivo Head  | 800 at width 112% | The name, Work, entry titles, the case title and section heads                                                             |
| archivo-text-latin.woff2 (33 KB)    | Archivo       | 400 to 700        | Running text at 400; the tools line and drawing labels at 500; labels, tags, links and buttons at 600; the v2 label at 700 |

- Title Case for titles, headings, interface labels (tags, buttons, link labels and landmark names) and the labels inside drawings and figures: A Promotion Gate That Waits for Evidence, Case Study, Play Preview, All Work, Evidence Arrives, No Evidence Yet. Articles, conjunctions and prepositions of three letters or fewer stay lowercase (a, and, for, to, in), longer words are capitalized (With, After), and units keep their own case (10 h).
- Sentence case for running text, captions, alt text and live-region sentences. The gate figure's explanations are running text, so each starts with its case in sentence case: Evidence arrives. Captions inside a drawing are captions, not labels: the hero's are in sentence case, and the two in its key, release order and push or pull with ACR, are approved wording that a casing cleanup leaves as they are.
- Headings use text-wrap: balance and paragraphs text-wrap: pretty.

The type scale is fluid with the window width, clamped to these sizes:

| Token                        | Size        | Used for                                           |
| ---------------------------- | ----------- | -------------------------------------------------- |
| --step-name                  | 44 to 84 px | The name on the home page                          |
| --step-display               | 40 to 76 px | The case study title                               |
| --step-title                 | 30 to 44 px | The Work heading                                   |
| --step-entry, --step-heading | 24 to 32 px | Entry titles and case study section heads          |
| --step-lede                  | 20 to 25 px | The intro line, the case lede and the closing line |
| --step-body                  | 18 to 20 px | Running text, line height 1.6                      |
| --step-ui, --step-caption    | 15 px       | Meta, figure captions and the gate figure          |

Fixed sizes: the role line 19 px at 600; profile links 17 px at 600; the tools line 16 px at 500; tags, Play Preview, Confetti, the work note and the footer 15 px; gate labels and placeholders 14 px, the smallest text on the site. Code in an article is 0.9em of its text and never under 14 px. Drawing labels are 17.5 units in a drawing 320 units wide, about 19 px at the drawing's full width of 22rem.

## Space and Grid

| Token      | Value                                                       |
| ---------- | ----------------------------------------------------------- |
| --space-1  | 4 px                                                        |
| --space-2  | 8 px                                                        |
| --space-3  | 12 px                                                       |
| --space-4  | 16 px                                                       |
| --space-5  | 24 px                                                       |
| --space-6  | 32 px                                                       |
| --space-7  | 48 px                                                       |
| --space-8  | 64 px                                                       |
| --margin   | 20 to 60 px, the page's side margin                         |
| --gutter   | 16 to 28 px, the gap between columns of the case study grid |
| --page-max | 85rem (1360 px), the widest content                         |
| --measure  | 62ch, the longest line of prose                             |

- One centered column: .page is at most 1360 px wide plus its margins.
- Rules, not boxes: 1.5 px ink rules sit above the work index, under each block and above the footer.
- Plates: drawings sit on paper plates with an 18 px radius (work drawings) or 22 px (case study figures).
- Vertical rhythm: the masthead starts 20 to 44 px from the top, the work section 48 to 88 px below the hero, each block has 20 to 40 px above and below, case study sections start 64 to 112 px apart, and the footer sits 48 to 96 px below the content.

Breakpoints:

| Width            | What changes                                                                                                        |
| ---------------- | ------------------------------------------------------------------------------------------------------------------- |
| 48em (768 px)    | The profile links move beside the name; each work block becomes two columns, the drawing (15 to 22rem) and the text |
| 56.25em (900 px) | The case study uses a 12 column grid: side heads and meta in columns 1 to 4, text in columns 5 to 11                |
| 72em (1152 px)   | The intro sits above the hero at full width with a 54rem measure, and the hero spans the full width                 |

## Components

### Masthead

- Home: the name as the page's h1 (Archivo Head 800, 44 to 84 px), then a navigation of two links: Work (a jump to the work index, which glides there on a click or tap) and LinkedIn.
- Other pages: the name links home at 24 to 34 px, and the navigation holds LinkedIn. The link is only as wide as the name, so its focus outline hugs it.
- The profile link is ink, 17 px at 600, with LinkedIn's official black mark as a PNG at 1.2em. It is the only outside link on the site.
- Below 768 px the links wrap under the name.

### Intro

- Three lines: the role (Platform Engineer at Microsoft Security, 19 px at 600), what Roy works on (20 to 25 px) and the tools he uses (16 px at 500 in ink-2, introduced to screen readers as Tools I use).
- 36rem measure, 54rem from 1152 px where it sits above the hero.

### Hero Slot

- The second row of the first screen, full width from 1152 px. It is an island, `<hero-island class="hero-slot" id="hero-slot">`, in src/components/HeroSlot.astro, and it takes its height from the component.
- It holds flow. The hero opens on Healthy, only its own buttons switch the path, and nothing on the site reads the address for it.
- Until the hero mounts, the slot keeps the room the mounted hero takes, so nothing below it moves when it mounts. With scripts on, the server-rendered controls keep their places unseen (the transport button only without reduced motion, since the still has none), and the stage takes the box of the drawing the hero picks for its own width: tall, 390 by 1086 and at most 430 px wide, below 760 px; middle, 960 by 560, from 760 px; wide, 1305 by 520, from 1220 px. The rules are in src/styles/lead.css and the measured heights in QA.md.
- When the page's column is narrower than 302 px, the slot reaches into the side margins, up to 9 px from the window's edge, so the hero keeps 302 px, the width the tall drawing needs for text of 14 px or more.
- With no hero set, the empty slot keeps 379 px in a 1440 px window and 547 px in a 390 px window, on a straight line between.
- The contract for a hero component NAME:
  - Markup: one root, `<section class="hero" data-hero="NAME">`, holding the caption, controls, the drawing, a text alternative and a live region. It is rendered at build time inside the slot, so it is there at the first paint.
  - CSS: one file, every selector scoped under `[data-hero="NAME"]`, colors only from the seven tokens (a var() fallback may repeat only its own token's value) and fonts only from --font-text, --font-label, --font-head and --font-mono. No rules for html, body or :root.
  - JavaScript: one classic script that only registers `window.HeroLab[NAME] = { mount(root) { return { unmount() {} }; } }`. mount(root) starts the hero inside root, and unmount() stops every timer, observer, listener and animation frame. The handle may also have pause(), which holds a running hero as the hero's own Pause control does and does nothing when it has finished, is already paused or runs with reduced motion; flow has it.
  - The page has one palette, so it never sends a palettechange event. A hero may still listen for one.
  - With reduced motion the hero shows its finished drawing and no transport button.
- The island (src/scripts/hero-island.js) mounts the section once the script has run and keeps the handle. When a work drawing starts playing, it calls the handle's pause(), if there is one, and nothing on the page resumes the hero: the visitor does, with its own control. It unmounts when the slot leaves the document or the page is hidden, and a page restored from the back and forward cache mounts a fresh copy of the markup. Its data-state reads empty, loading, mounted, unmounted, no-component, no-markup or error.

### Work Index

- Under the Work heading (30 to 44 px), one block per Markdown file in src/content/work/, in the order the files give.
- A block: the drawing plate, then the title (24 to 32 px), one line of summary and the tag. The title links only when the entry has its own page. Until Roy writes a piece up, its line reads Coming soon.
- The tag is the kind once a piece is published (Case Study, Article), and Article Preview for an article without its own page; otherwise In Progress or Coming Soon. It is quiet text: 15 px at 600 in ink-2, never a badge.
- Play Preview: a button with a ringed play icon, at least 44 px tall, shown only with JavaScript and without reduced motion. Its ring turns accent while the drawing plays. Its aria-label adds the piece's title after the visible words, as in "Play Preview: A Promotion Gate That Waits for Evidence", so no two buttons share one name.
- Coming Soon blocks keep a still drawing and no Play Preview. Only a drawing that plays shows a pointer cursor, and only without reduced motion.
- Every piece has a drawing of its own that tells its story, and no drawing is reused for another piece. Roy turned down reuse when Rolling Back From Argo CD to Helm With One Flag borrowed another piece's drawing, because it did not represent the article.
- Under the list, in 15 px ink-2: The drawings are illustrative.

### Work Drawings

- Eight drawings in src/components/illustrations/, one per piece, each a 320 by 200 SVG built from the roles: lines and outlines in ink, labels in ink, the new version (v2) and the new owner in accent with a paper label, a Healthy tick and running pods on accent-2, a held or failed cross on signal, everything else paper with ink outlines. Marks keep a paper halo of 4 units. A command line flag in a drawing is set in --font-mono, as in an article, at the labels' size.
- One plays at a time. Hovering a block with a mouse or pen, focusing it, tapping its drawing or pressing Play Preview starts it from the beginning; it runs for up to 1.9 seconds and settles on its still, which is the outcome. Starting one also holds a running hero (Hero Slot).
- Promotion gate: v2 passes three empty evidence slots, presses into the deadline, the stop drops and Blocked lands.
- Prometheus memory: the before bar rises, then the after bar settles lower; nothing joins them.
- GitOps: a commit lands, Argo CD turns once, the pods flip to v2 one after the other and Synced lands.
- Right-sizing: the dashed requests shrink until they fit the usage.
- Argo CD to Helm: Argo CD turns once while its arrow holds the running component, then lets go, and the pods keep running throughout. Helm arrives and its install stops short of the component with a cross and Invalid Ownership Metadata. Then --take-ownership lands in that place, Helm's arrow reaches the same objects in accent and Helm becomes the accent owner. The still is the end: Helm owns the component, still running.

### Case Study Page

- One page per work entry with a Markdown body, at /work/<file name>/ (src/pages/work/[slug].astro). No entry has a body right now, so the site has no work pages until Roy writes one up.
- Head: the title (40 to 76 px, at most 14em wide), then the meta list (Role, Stack) in the side column and the lede (20 to 25 px in ink-2) in the text column.
- Body: each `##` heading starts a section with a side head (24 to 32 px) and text. A figure spans the full width under its heading on a plate. A section whose only block is a styled list or a closing line uses that element as its text column.
- Figure 1, the promotion gate: three cases on a time axis with a dashed deadline. Hover or focus a case to follow it and select it to keep it; the other cases recede but stay above 3:1. Below a plate width of 50rem, time runs downward, and each outcome sits at its marker: Chart Tag Withdrawn at the withdrawn tag and Promotion Stops at the deadline stop. In forced colors it is drawn in system colors.
- What It Does: each point carries the end mark of its case in Figure 1, the promote arrow in accent and the stop bar and withdrawn tag in ink-2.
- Next: a link to the next entry in order, and All Work. The link reads Next when it goes to the entry's page and Next in the Work Index when it goes to its block in the index.
- An article uses the same page with no figure: side heads and running text. Commands, flags and error text are inline code in --font-mono, and each caution opens with a bold lead-in, as the gate figure's explanations do.

### Placeholders

- Text Roy still has to write or confirm sits in square brackets, set in the label face at 14 px or 0.9em in ink-2. It is never highlighted, link colored or underlined.
- In Markdown and frontmatter, write `[Text to confirm]` and the build sets it.

### Footer

- A 1.5 px rule above. On the home page, an easter egg: one line in the body face, "If you made it this far, press here for confetti.", then Confetti, a button that looks like Play Preview, with the play icon in its ring. The line points at the button, so without JavaScript the home page has no footer. Other pages keep the LinkedIn link, and every page has it in the masthead.
- No CV in the footer: no past jobs and, on the home page, no second LinkedIn link. The site shows the work, and LinkedIn, in the masthead, carries the rest.

### Not Found Page

- /404.html, which GitHub Pages serves for any address that does not exist (src/pages/404.astro).
- The site layout with the case study head: the masthead, the heading Page Not Found, one line in the lede style, "There is no page at this address.", the link Back to the Home Page, then the footer.
- No search, no list of pages and no contact details. It has no canonical URL and stays out of the sitemap.

### Icons

- The favicon is a paper R, a round stroke 3.5 units wide, on an accent square with 7 unit corners, in a 32 unit box. Nothing else: no gradient, shadow or third color.
- favicon.svg for browsers that take SVG, favicon-32.png as the fallback and apple-touch-icon.png at 180 px, square and opaque, because iOS rounds the corners itself.
- scripts/make-icons.mjs draws all three from the token values (npm run icons).

### Social Image

- public/og-image.png, 1200 by 630: the hero's wide drawing at its Released still, 1120 px wide and centered on paper, with no caption or controls. Every page names it as its Open Graph and Twitter image, with the alt text: An illustrative line drawing of one release, from a git push through staging to Production.
- qa/social-card.js draws it on the built home page, and a screenshot of that card at its CSS size is the file. It is made again after every hero swap.

## Motion

- Easing: --ease-out, cubic-bezier(0.23, 1, 0.32, 1), for things that travel; --ease-spring and --ease-spring-soft, springs written with linear() and a cubic-bezier fallback, for things that land.
- Durations: 150 ms for hover, 220 ms for state changes, 280 ms for swaps, up to 1.9 s for a work drawing.
- Drawings animate transform and opacity only. The gate figure fades colors over 220 ms for the mouse and changes instantly for the keyboard.
- Hover belongs to a mouse or pen: every :hover style, the hero's included, sits inside (hover: hover) and (pointer: fine), so a tap never leaves a hover look behind.
- Buttons, the hero's included, press to 0.97 over 160 ms. They drop the browser's tap highlight, and a long press does not select their labels; text stays selectable.
- The Work link glides down to the work index on a click or tap, with the browser's own smooth scroll. From the keyboard it jumps at once.
- Confetti, at the end of the home page, is the one motion that is only for fun. Each press throws pieces in the release's two colors, purple for 1.4.2 and teal for passed, from its button across the whole page: they fan out over its full width, up to near the top of the screen, and flutter down to the bottom of the page within 2.5 s. Wider screens get more pieces, one for every 10 px of width, from 60 to 140. They stay there until the next press, which clears them first. Only transform and opacity move.
- One centerpiece: the hero is the only thing that moves on its own. Work drawings move only when asked, one at a time. Two drawings never move at once: starting a work drawing holds a running hero, which moves again only from its own control.
- prefers-reduced-motion: no work drawing plays, Play Preview is hidden, no drawing shows a pointer cursor, press feedback is off, the Work link jumps without gliding, Confetti lays its pieces where they would land, at once and still, and the hero shows its finished drawing. Every still explains its piece.

## Accessibility

- The bar is WCAG 2.2 AA.
- Landmarks: a skip link to the main content, the masthead with its navigation, main and the footer, which on the home page needs JavaScript. One h1 per page, h2 for sections and h3 for work blocks.
- Focus: a 2 px accent outline 3 px outside the element on :focus-visible, in ink on the skip link's accent fill. Every stop is in view when it takes focus.
- Names: the profile link is named LinkedIn, and each Play Preview names its piece in its aria-label, which starts with the visible words.
- Links are underlined at 2 px, so color is never the only cue.
- Targets: the profile link is at least 24 px tall, Play Preview and Confetti at least 44 px and the gate figure's case buttons have 8 px of padding above and below.
- Work drawings and the confetti are hidden from screen readers; the text of each block carries its meaning. The hero carries its own text alternative and live region.
- The gate figure works without JavaScript, where all three explanations show, and from the keyboard, where focus follows a case and Enter or Space keeps it, with aria-pressed and aria-describedby.
- Contrast: text at least 4.5:1, large text at least 3:1 and meaningful graphics at least 3:1. The smallest text is 14 px. No text sits on accent-2 or signal.

## Content Rules

- Facts come only from Roy. Never invent facts, metrics, dates or achievements.
- A piece Roy has not written up yet reads Coming soon under its title in the work index, and has no page of its own.
- Placeholders stay placeholders until Roy writes them.
- Title Case for titles, headings, interface labels (tags, buttons, link labels and landmark names) and labels inside drawings and figures, such as the gate figure's case buttons and the work drawings' labels. Sentence case for running text, captions (captions inside drawings included), alt text and live-region sentences; the hero key's captions, release order and push or pull with ACR, stay as approved (Typography).
- No en or em dashes anywhere, docs included. Use a hyphen, a comma, a colon or parentheses.
- No internal codenames, internal URLs or IDs, and no colleague names.
- Nothing about Roy's location or contact details: no email, no phone and no invitation to contact him.
- The only outside link is LinkedIn, with its mark.
- No credit to, or mention of, the sites that inspired the design.
- Versions, timings and states in drawings are illustrative, and the page says so.
- A failed check holds promotion and withdraws the candidate chart tag, in those words. scripts/check-content.mjs rejects a short, hashed list of banned words and codenames.

## Visual Anti-Patterns

- No decorative gradients, glowing orbs, glass or drop shadows.
- No bento grids and no cards around everything: blocks are separated by rules.
- No decorative terminals, code as decoration, badges, pills or made-up statistics. The hero's terminal is the approved exception: real or plausible output of the commands its drawing shows.
- No icons beyond the two profile marks and the play icon.
- No color for decoration and no color as the only cue. The footer's confetti is the approved exception: the release's purple and teal, thrown only when asked.
- No second accent, no dark mode and no palette switcher.
- No motion that runs on its own outside the hero.

## Where Things Live

| What                                                                                         | Where                                                                                                                 |
| -------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Tokens                                                                                       | src/styles/tokens.css                                                                                                 |
| Roles, type, space, page, masthead, intro, work index, drawings, footer and case study essay | src/styles/base.css                                                                                                   |
| First screen and hero slot                                                                   | src/styles/lead.css                                                                                                   |
| The hero component, flow                                                                     | public/hero/flow/ (script and CSS) and src/components/hero/FlowHero.astro (markup), brought in with npm run hero:swap |
| Social image                                                                                 | public/og-image.png, drawn by qa/social-card.js                                                                       |
| Plates and the gate figure                                                                   | src/styles/figures.css                                                                                                |
| Case study layout                                                                            | src/styles/case.css                                                                                                   |
| Facts shown on the site                                                                      | src/lib/site.ts                                                                                                       |
| Work entries                                                                                 | src/content/work/*.md                                                                                                 |
| Drawings                                                                                     | src/components/illustrations/                                                                                         |
| Not found page                                                                               | src/pages/404.astro                                                                                                   |
| Icons                                                                                        | public/favicon.svg, public/favicon-32.png and public/apple-touch-icon.png, drawn by scripts/make-icons.mjs            |
