---
name: design-system
description: The approved design system of roymishael.github.io, summarized from DESIGN.md and src/styles/tokens.css with links to both. Use when changing anything visual, such as a color, font, size, space, layout, component, motion or drawing, and before adding a color, a font or an animation.
---

# Design System

[DESIGN.md](../../../DESIGN.md) is the source of truth and [tokens.css](../../../src/styles/tokens.css) holds the colors. This skill summarizes them; if anything here differs, they win, and this file is fixed in the same change. When a rule changes, change DESIGN.md first, then the code.

## Direction

The site reads like a well set technical journal: a name, one line about the work, one drawing of a release, then the work itself. Color carries meaning, never decoration. There is one palette, Harbor with Atelier's purple, with no switcher and no dark mode. The hero is flow, an animated line drawing of one release from a git push through staging to Production ([hero-flow](../hero-flow/SKILL.md)).

## Palette

Seven tokens, defined once in tokens.css. Components use the roles in src/styles/base.css, never a value. The hero's own color roles are in [story.md](../hero-flow/references/story.md).

| Token      | Value   | Role                                                       | Roles in base.css                                         |
| ---------- | ------- | ---------------------------------------------------------- | --------------------------------------------------------- |
| --paper    | #f3f7fc | The page and every surface, including drawing plates       | --bg, --plate, --card, --highlight, --new-soft, --new-ink |
| --ink      | #1c1923 | Text, rules and the main lines of drawings                 | --fg, --rule, --line, --accent-hover, --brand-ink         |
| --ink-2    | #5a5564 | Secondary text, construction lines and the Waiting state   | --fg-2, --fg-3, --wait                                    |
| --accent   | #7c5ec2 | The new version, the image crate, links and the focus ring | --new, --link, --link-underline, --focus                  |
| --accent-2 | #039694 | Healthy and running pods                                   | --ok                                                      |
| --signal   | #d64b30 | Held or failed states only                                 | --held                                                    |
| --accent-3 | #0c66b7 | Command names in the hero's terminal lines only            | None: only the hero's stylesheet uses it                  |

Measured contrast, WCAG 2.2 relative luminance:

| Pair              | Ratio | Used for                                               |
| ----------------- | ----- | ------------------------------------------------------ |
| ink on paper      | 16.10 | Text and lines                                         |
| ink-2 on paper    | 6.69  | Secondary text, tags and meta                          |
| accent-3 on paper | 5.42  | Command names in the hero's terminal lines             |
| accent on paper   | 4.61  | Links                                                  |
| paper on accent   | 4.61  | The v2 label in drawings, the skip link, selected text |
| signal on paper   | 3.98  | Held marks only, never text                            |
| accent-2 on paper | 3.37  | Healthy marks only, never text                         |
| accent-3 on ink   | 2.97  | Never: command names stay on paper                     |
| ink-2 on ink      | 2.41  | Never: Waiting marks stay on paper                     |

- Links sit only on paper. State marks sit only on paper, never on ink, and shape and word always carry each state: New Version in accent with a sparkle, Healthy in accent-2 with a tick, Waiting in ink-2 with an hourglass, Held in signal with an octagon and bar.
- No text on accent-2 or signal fills. Accent-3 colors only the command names in the hero's terminal lines, always on paper.
- Only faint construction lines use opacity: ink-2 at 0.4. On drawing plates, secondary text uses full ink.
- The black LinkedIn mark is the one color outside the seven.
- scripts/check-content.mjs fails on any other color, color function or named color in the built site.

## Type

- Archivo, self-hosted as two Latin subsets under the SIL Open Font License 1.1. Archivo Head, 800 at width 112%, sets the name, Work, entry titles, the case title and section heads; Archivo, 400 to 700, sets running text, labels, tags, links and buttons.
- Code, flags, error text and the hero's terminal lines use --font-mono, the system's monospace face. No other font files.
- Title Case for titles, headings, interface labels (tags, buttons, link labels and landmark names) and labels inside drawings and figures. Articles, conjunctions and prepositions of three letters or fewer stay lowercase (a, and, for, to, in), longer words are capitalized (With, After), and units keep their own case (10 h).
- Sentence case for running text, captions, alt text and live-region sentences. Captions inside a drawing are captions, not labels: the hero key's release order and push or pull with ACR are approved wording that a casing cleanup leaves as they are.
- Running text is 18 to 20 px at line height 1.6, and nothing is under 14 px. The fluid scale is in DESIGN.md, Typography.

## Layout

- One centered column: content at most 1360 px (--page-max) plus the side margins, prose at most 62ch (--measure).
- Rules, not boxes: 1.5 px ink rules above the work index, under each block and above the footer. No cards around everything.
- Drawings sit on paper plates with an 18 px radius, or 22 px for case study figures.
- Space comes from --space-1 to --space-8 (4 to 64 px). The breakpoints are 48em (768 px), 56.25em (900 px) and 72em (1152 px); DESIGN.md, Space and Grid, says what each changes.

## Motion

- --ease-out, cubic-bezier(0.23, 1, 0.32, 1), for things that travel; --ease-spring and --ease-spring-soft for things that land.
- 150 ms for hover, 220 ms for state changes, 280 ms for swaps and up to 1.9 s for a work drawing.
- Hover styles only for a mouse or pen, inside (hover: hover) and (pointer: fine), the hero's included. Buttons press to 0.97 over 160 ms, drop the browser's tap highlight and keep a long press from selecting their labels.
- Drawings animate transform and opacity only. The gate figure changes instantly for the keyboard.
- The Work link glides to the work index on a click or tap and jumps at once from the keyboard.
- Confetti, at the end of the home page, is the one motion only for fun: each press throws 60 to 140 pieces, by screen width, in the release's purple and teal from it across the whole page, and they land at the bottom of the page within 2.5 s.
- One centerpiece: only the hero moves on its own. A work drawing plays only when asked, one at a time, and settles on its still, the outcome.
- With prefers-reduced-motion, no work drawing plays, Play Preview is hidden, press feedback is off, the Work link jumps without gliding, Confetti lays its pieces where they would land, at once, and the hero shows its finished drawing. Every still explains its piece on its own.

## Accessibility

WCAG 2.2 AA: text at least 4.5:1, large text and meaningful graphics at least 3:1, a 2 px accent focus ring 3 px outside the element, links underlined at 2 px, one h1 per page, profile links at least 24 px tall and Play Preview at least 44 px. DESIGN.md, Accessibility, has the rest.

## Never

Decorative gradients, glowing orbs, glass or drop shadows; bento grids and cards around everything; decorative terminals or code as decoration (the hero's terminal is the approved exception: real or plausible output of the commands its drawing shows); badges, pills or made-up statistics; icons beyond the two profile marks and the play icon; color for decoration (the footer's confetti, in the release's purple and teal and only when asked, is the approved exception) or as the only cue; a new accent, a dark mode or a palette switcher; motion that runs on its own outside the hero. DESIGN.md, Visual Anti-Patterns, is the source.

## Before Handing Over

Keep DESIGN.md, tokens.css and base.css in step, then run the checks in [site-qa](../site-qa/SKILL.md).
