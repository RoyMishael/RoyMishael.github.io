# Inspiration

> Status on 2 December 2026: this file records the design direction phase, before Roy approved a direction. The approved direction is in [DESIGN.md](DESIGN.md), which wins where this file differs.

Where the look of this site comes from: the references behind the four prototype directions, the idea each one gives, what was left out on purpose and where each idea landed. Written in the design direction phase. Nothing is approved yet: Direction D is the candidate under review, and A, B and C stay for comparison.

Reading notes:

- Every claim about a site names its source by key (table below). Nothing was browsed or captured to write this file.
- Third-party screenshots are local only. They sit in `references/desktop/` and `references/mobile/`, which git ignores, and are named here by path. They are never embedded, copied or published.
- Hover, entrance and video behavior was not verified for any third-party site. Timing values come from computed styles only (PR, Capture conditions).
- Directions: A modern technical minimalism, B premium editorial, C infrastructure-inspired, D bright editorial with motion (the candidate).

| Key      | Source                                                                                     | What it holds                                                                  |
| -------- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| PR       | `PORTFOLIO-RESEARCH.md` in this repo                                                       | Long list, shortlist of 10, scoring matrix, principles, capture table          |
| VL       | `visual-language-research.md`, Phase 2 notes outside the repo                              | Palettes, type pairings, motion rules and anti-patterns                        |
| BM       | `0-portfolio-ux-ui-benchmark.md`, an earlier benchmark outside the repo                    | Roy's seven reference sites; PR section 2 marks these notes as not re-verified |
| P3       | `phase3-brief.md`, the shared Phase 3 brief outside the repo                               | Patterns Roy already rejected                                                  |
| DA to DD | `DIRECTION.md` in `prototypes/a-minimal`, `b-editorial`, `c-infrastructure` and `d-bright` | Each direction's notes, inspiration board and reference list                   |
| RN       | Roy's own request, passed on with this task; no file                                       | Work as blocks a visitor picks from to read an article; no blog                |
| RS, AR   | `RESEARCH.md`, `ARCHITECTURE.md`                                                           | Context only; no claims about other sites                                      |

## 1. Visual inspiration board

Principles, never layouts (DA, DB, DC). One row per cue. Capture paths are relative to `references/` and local only.

| Cue                                                                         | Seen at                        | Local capture                                                               | Used in                                               | Source           |
| --------------------------------------------------------------------------- | ------------------------------ | --------------------------------------------------------------------------- | ----------------------------------------------------- | ---------------- |
| One organizing idea carried into labels and structure                       | maggieappleton.com             | `desktop/06-maggieappleton-garden.png`                                      | A, B, C                                               | PR 7; DA; DB; DC |
| One large serif sentence up front                                           | maggieappleton.com             | `desktop/06-maggieappleton-home.png`                                        | B; D keeps the serif and sets the name large          | DB; DD           |
| One expressive move in the headline                                         | hasque.com                     | `desktop/09-hasque-home.png`                                                | B; removed in D                                       | DB; DD           |
| Figures as the proof, one idea per piece                                    | samwho.dev                     | `desktop/04-samwho-article.png`                                             | A, B, C                                               | DA; DB; DC       |
| A neutral frame that hands color to the figures                             | ciechanow.ski                  | `desktop/05-ciechanowski-article.png`                                       | A, B, C                                               | DA; DB; DC       |
| A hand annotation over a precise figure                                     | joshwcomeau.com                | `desktop/03-joshwcomeau-article.png`                                        | B                                                     | DB               |
| An explainer the reader can operate                                         | joshwcomeau.com, ciechanow.ski | `desktop/03-joshwcomeau-article.png`, `desktop/05-ciechanowski-article.png` | B, C; D keeps B's gate figure and its interaction     | DB; DC; DD       |
| A compact metadata row per case                                             | zegzulka.com, antfu.me         | `desktop/10-zegzulka-apple.png`, `desktop/02-antfu-projects.png`            | A, B, C                                               | DA; DB; DC       |
| Outcome-led experience entries and a mark on the section in view            | brittanychiang.com             | `desktop/01-brittanychiang-home.png`                                        | A, B, C                                               | DA; DB; DC       |
| One owned mark, everything else quiet                                       | rauno.me                       | `desktop/07-rauno-home.png`                                                 | A, C; D leaves C's amber lamp behind                  | DA; DC; DD       |
| Motion decided by how often it is seen                                      | emilkowal.ski, raycast.com     | `desktop/08-emilkowalski-article.png`                                       | A, B, C                                               | DA; DB; DC       |
| Drawing sheets, datasheet timing diagrams, signalling diagrams, panel lamps | Off-screen sources             | None                                                                        | C; D leaves the route map, grid plate and lamp behind | DC; DD           |

## 2. Reference websites

Shortlisted sites come from PR sections 4 and 5. Roy's five other picks come from BM only: PR section 2 kept them off the shortlist because they overlap hasque.com and zegzulka.com, and marks those notes as not re-verified. Used by lists the directions whose notes credit the site.

| Site                                | What it is                                                                    | Idea Roy's site takes                                                            | Deliberately left out                                                           | Used by                         | Source                   |
| ----------------------------------- | ----------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ------------------------------- | ------------------------ |
| brittanychiang.com                  | Software engineer's portfolio; the familiar, credible baseline                | Outcome-led experience entries; a mark on the section in view                    | The navy and teal default palette; the fixed left column                        | A, B, C                         | PR 4, 5; P3; DA; DB; DC  |
| antfu.me                            | Open-source maintainer's personal index                                       | Labelled rows of real specifics, such as role and stack                          | A palette with no accent; icon-only navigation; chips                           | A, C                            | PR 5; DA; DC             |
| joshwcomeau.com                     | Technical blog with the strongest personality in the set                      | One explainer per case study that the reader can operate; a hand-drawn mark      | Mascot, clouds, many hues, promotions and sound                                 | B, C; D through B's gate figure | PR 5; DB; DC; DD         |
| samwho.dev                          | Systems writing; the closest topical match to Roy                             | One systems idea per piece, shown working                                        | A home page that is only a list; a simulation without a static fallback         | A, B, C                         | PR 4, 5; DA; DB; DC      |
| ciechanow.ski                       | Interactive explanatory essays                                                | A neutral page; color belongs to the figures and carries meaning                 | An essay as the home page; weak headings and alt text                           | A, B, C                         | PR 5; DA; DB; DC         |
| maggieappleton.com                  | Warm editorial site built on one metaphor                                     | One organizing idea; a large serif statement; labels for how finished a piece is | The garden metaphor itself; illustrated covers; a third type family             | A, B, C                         | PR 5; DA; DB; DC         |
| rauno.me                            | Design engineer's site built on restraint                                     | One owned mark, used sparingly                                                   | Map-only navigation; near-empty copy; tiny labels                               | A, C; D drops C's lamp          | PR 5; DA; DC; DD         |
| emilkowal.ski                       | Design engineer's calm reading column                                         | Decide by frequency whether to animate; keyboard actions stay instant            | An identity-free first screen; 14 px body text; no h1                           | A, B, C                         | PR 5; VL 3.1; DA; DB; DC |
| hasque.com (Roy pick)               | Hand-built product designer's page with strong atmosphere                     | One expressive type move in the headline                                         | Hidden name and navigation; grain and long blur entrances; the dark reel mood   | B; removed in D                 | PR 5; DB; DD             |
| zegzulka.com (Roy pick)             | Product designer's wall of real work                                          | A compact metadata row per case                                                  | A wordless home page; uncaptioned tiles; logos as decoration; a PDF-only CV     | A, B                            | PR 5; DA; DB             |
| seyityilmaz.com (Roy pick)          | Product designer's compact project list beside a pinned bio                   | No direction credits it                                                          | Pill rows, since pill badges are rejected                                       | None                            | BM 3.1; PR 2; P3         |
| ethanchng.com (Roy pick)            | Designer's site laid out like a research paper with bracketed section numbers | No direction credits it                                                          | Numbered section labels, which are rejected                                     | None                            | BM 3.2; PR 2; P3         |
| joseph.cv via josephz.me (Roy pick) | Designer's site: a compact masthead over a large grid of work                 | No direction credits it                                                          | Nothing recorded                                                                | None                            | BM 3.3; PR 2             |
| perryw.ca (Roy pick)                | Designer's site with a quantified one-line outcome per project                | No direction credits it                                                          | A custom cursor and large staggered scroll entrances, both on the VL avoid list | None                            | BM 2, 3.6; PR 2; VL 3.3  |
| rocky.framer.website (Roy pick)     | Designer's dark site built around a horizontal prototype carousel             | No direction credits it                                                          | The carousel: Roy asked for work as blocks, not a carousel                      | None                            | BM 3.7; PR 2; DD         |

Product sites, studied from their CSS for principles only; no captures (PR 8):

| Site                    | Idea Roy's site takes                          | Left out | Used by | Source           |
| ----------------------- | ---------------------------------------------- | -------- | ------- | ---------------- |
| linear.app              | Hierarchy from text tiers, not extra hues      | Layout   | A, B, C | PR 8; DA; DB; DC |
| vercel.com              | Color only where it means something            | Layout   | A, C    | PR 8; DA; DC     |
| apple.com               | Text tiers carry hierarchy                     | Layout   | B, C    | PR 8; DB; DC     |
| tailwindcss.com         | Low-alpha hairlines that work in both themes   | Layout   | C       | PR 8; DC         |
| raycast.com             | Frequent actions do not animate                | Layout   | A       | PR 8; VL 3.1; DA |
| resend.com              | An editorial serif over a quiet interface face | Layout   | B       | PR 8; DB         |
| stripe.com, railway.com | None credited                                  | Layout   | None    | PR 8             |

Off-screen sources named on Direction C's board (DC):

| Off-screen source                       | Idea taken                                                | Used by                                          |
| --------------------------------------- | --------------------------------------------------------- | ------------------------------------------------ |
| Engineering drawing sheets              | Figures on bounded plates with a fine graph grid          | C; D keeps plates from B and drops the grid (DD) |
| Timing diagrams in component datasheets | Lanes measured against one deadline                       | C                                                |
| Railway signalling diagrams             | A route with a signal that holds a train until it is safe | C; D drops the route map (DD)                    |
| Indicator lamps on hardware panels      | One amber light for what needs attention                  | C; D drops the lamp (DD)                         |

Considered and not used (PR 3, 4):

- mitchellh.com and jvns.ca: strong infrastructure credibility, but text-first pages, the pattern Roy rejected.
- wattenberger.com: runner-up for color and data visualization.
- leerob.com and paco.me: little beyond rauno.me and emilkowal.ski.
- Gallery finds, for example the design engineer lists on arche.directory: never inspected visually; candidates for a later pass.

## 3. Screenshot references

Third-party captures, local only and git-ignored (PR 1). Paths are relative to `references/`. Each site was captured at 1440 by 900 and at an emulated 390 by 844 phone viewport. All are reduced-motion fallback captures except `desktop/01-brittanychiang-home-visitor.png`, the only capture of a visible page (PR, Capture conditions).

| Site                  | Pages                     | Files                                                               |
| --------------------- | ------------------------- | ------------------------------------------------------------------- |
| 01 brittanychiang.com | Home, project archive     | `desktop/01-brittanychiang-*.png`, `mobile/01-brittanychiang-*.png` |
| 02 antfu.me           | Home, projects, posts     | `desktop/02-antfu-*.png`, `mobile/02-antfu-*.png`                   |
| 03 joshwcomeau.com    | Home, about, article      | `desktop/03-joshwcomeau-*.png`, `mobile/03-joshwcomeau-*.png`       |
| 04 samwho.dev         | Home, article, post index | `desktop/04-samwho-*.png`, `mobile/04-samwho-*.png`                 |
| 05 ciechanow.ski      | Home, archives, essay     | `desktop/05-ciechanowski-*.png`, `mobile/05-ciechanowski-*.png`     |
| 06 maggieappleton.com | Home, garden, about       | `desktop/06-maggieappleton-*.png`, `mobile/06-maggieappleton-*.png` |
| 07 rauno.me           | Home, craft, projects     | `desktop/07-rauno-*.png`, `mobile/07-rauno-*.png`                   |
| 08 emilkowal.ski      | Home, article             | `desktop/08-emilkowalski-*.png`, `mobile/08-emilkowalski-*.png`     |
| 09 hasque.com         | Home                      | `desktop/09-hasque-*.png`, `mobile/09-hasque-*.png`                 |
| 10 zegzulka.com       | Home, case study, CV      | `desktop/10-zegzulka-*.png`, `mobile/10-zegzulka-*.png`             |

Earlier hidden-window captures of sites 01 to 05 sit in `desktop/reduced-motion/` and `mobile/reduced-motion/` as accessibility notes (PR 1).

Roy's own prototype captures, which are not in this repository:

| Direction               | Folder           | Files                                                                           |
| ----------------------- | ---------------- | ------------------------------------------------------------------------------- |
| A minimal               | a-minimal        | First screen, home and case study at 1440 and 390 px, light and dark (12 files) |
| B editorial             | b-editorial      | Home and case study at 1440 and 390 px, light and dark (8 files)                |
| C infrastructure        | c-infrastructure | Same set (8 files)                                                              |
| D bright, the candidate | d-bright         | Same set (8 files)                                                              |

## 4. Selected design influences

The principles all four directions share, in the order of PR section 7 (Strongest transferable principles).

| Influence                                   | Seen at                                                              | How the prototypes apply it                                                                                                                               | Source                       |
| ------------------------------------------- | -------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| One organizing idea from Roy's own field    | maggieappleton.com                                                   | A: releases and versions. B: the life cycle of a change. C: the path from commit to production. D: one release moving cluster by cluster on the home page | PR 7; DA; DB; DC; DD         |
| Proof shown, not claimed                    | samwho.dev, ciechanow.ski, joshwcomeau.com                           | Each work entry carries a captioned figure or drawing, with illustrative data marked                                                                      | PR 7; DA; DB; DC; DD         |
| Scarce, owned color                         | maggieappleton.com, rauno.me, ciechanow.ski                          | One accent per direction on a neutral page                                                                                                                | PR 7; DA; DB; DC; DD         |
| Personality in type, credibility in content | maggieappleton.com, hasque.com, resend.com                           | An expressive display voice over a quiet interface face                                                                                                   | PR 7, 8; DB; DD              |
| Outcome-led entries and metadata rows       | brittanychiang.com, antfu.me, zegzulka.com                           | Role and stack beside each piece of work                                                                                                                  | PR 7; DA; DB; DC             |
| Labelled, shallow navigation                | Lesson from rauno.me and hasque.com                                  | Text links, a labelled theme switch, a mark on the current section                                                                                        | PR 7; DA; DB; DC             |
| Short motion on one ease-out curve          | brittanychiang.com, samwho.dev, maggieappleton.com (computed values) | cubic-bezier(0.23, 1, 0.32, 1) in all four directions, with a reduced-motion path                                                                         | PR 7; VL 3.2; DA; DB; DC; DD |
| Accessibility as craft                      | brittanychiang.com, samwho.dev                                       | Skip link, one h1, alt text, contrast targets                                                                                                             | PR 7; P3                     |

Kept out on purpose (P3, Already rejected; PR 7, Patterns to avoid):

- Dashboards, terminal framing and imitation product interfaces (P3).
- Cobalt, vermilion and sand; near-monochrome pages with no real color (P3; VL 1.2).
- Text-heavy pages and wide screens left mostly empty (P3).
- The split layout with a fixed left column (P3; PR 7).
- Pill badges, traffic-light dots, cards inside cards, numbered or uppercase eyebrow labels, gradient blobs, glass panels and bento grids (P3).
- Many competing hues and promotional takeovers; long blur, grain or slide-in entrances without a reduced-motion path; employer logos as decoration and a PDF-only CV (PR 7).

## 5. Typography inspiration

| Influence             | What it shows                                                                      | Where it went                                                              | Source       |
| --------------------- | ---------------------------------------------------------------------------------- | -------------------------------------------------------------------------- | ------------ |
| maggieappleton.com    | A serif display at very large size; hierarchy from scale and weight in one family  | B's large serif statement; D sets the name in the same serif at weight 600 | PR 5; DB; DD |
| hasque.com            | One italic serif word as a second voice in a sans headline                         | B's single expressive move, a hand-drawn lapis underline; removed in D     | PR 5; DB; DD |
| resend.com            | An editorial serif over a quiet interface face                                     | B and D: Newsreader over Schibsted Grotesk                                 | PR 8; DB; DD |
| linear.app, apple.com | Hierarchy from named text tiers                                                    | A's named tiers; C's three text tiers                                      | PR 8; DA; DC |
| emilkowal.ski         | A caution: 14 px text nearly everywhere, hierarchy by weight alone                 | Body text never below 16 px in any pairing                                 | PR 5; VL 2.2 |
| antfu.me, samwho.dev  | Outlined display numerals; serif headings over a system sans with no font download | Not used                                                                   | PR 5         |

Pairings from VL 2.2 and 2.3, and what was built:

| Pairing                             | Character                                                                                          | Built in                                               |
| ----------------------------------- | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| T1 Geist and Geist Mono             | One superfamily; mono only for metadata                                                            | A                                                      |
| T2 Newsreader and Schibsted Grotesk | Serif for display and reading, grotesk for interface; one optical-size file serves 84 px and 18 px | B and D                                                |
| T3 IBM Plex Sans and IBM Plex Mono  | Condensed headings for a drawing-sheet feel; mono as the annotation voice                          | C                                                      |
| T4 Mona Sans and JetBrains Mono     | Expanded headings through the width axis                                                           | Not built; VL proposed it for an earlier alternative D |

VL suggested uppercase technical labels; A and B dropped them because uppercase eyebrow labels are rejected (DA; DB; P3).

## 6. Color inspiration

| Influence                           | What it shows                                                                              | Where it went                                                                         | Source               |
| ----------------------------------- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------- | -------------------- |
| maggieappleton.com, rauno.me        | A tinted or neutral page with one owned accent (crimson on cream, electric yellow on gray) | One accent per direction                                                              | PR 7; DA; DB; DC; DD |
| ciechanow.ski                       | A neutral frame; saturated color only inside the demos                                     | A, B, C; D adds meaning colors inside drawings only, each paired with a word or shape | PR 5; DA; DB; DC; DD |
| rauno.me                            | One loud accent repeated until it becomes identity                                         | C's sodium amber lamp; D drops it                                                     | PR 5; DC; DD         |
| vercel.com                          | Color that always means something                                                          | A, C                                                                                  | PR 8; DA; DC         |
| linear.app, apple.com               | More text tiers instead of more hues                                                       | A, B, C                                                                               | PR 8; DA; DB; DC     |
| brittanychiang.com, joshwcomeau.com | Cautions: a default navy and teal palette; many competing hues                             | A runs teal light-first so it never reads as the navy and teal resume look            | PR 5, 7; P3          |
| samwho.dev, hasque.com              | Colorblind-safe accent pairs; a color stage per project                                    | Not used                                                                              | PR 5                 |

Palettes (VL 1.4 to 1.7; DD, Tokens):

| Palette                                                                                               | Character                                                               | Built in         |
| ----------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- | ---------------- |
| Bone and Lapis: warm neutral, one cool accent                                                         | Ink on good paper; editorial and calm                                   | B                |
| Slate and Signal Teal: cool neutral, one cool accent                                                  | Instrument panel; precise and quiet                                     | A                |
| Graphite and Sodium: achromatic neutral, one warm accent                                              | A single status lamp; distinctive and nocturnal                         | C                |
| D's retune of Bone and Lapis: warm white `#fffbf4`, butter plates `#fff0d2`, brighter lapis `#2b54d0` | Brighter and warmer, with healthy, waiting and held colors for drawings | D, the candidate |

Method sources (VL 1.1): Radix Colors (one job per token), OKLCH (flat chroma keeps neutrals from going muddy), Realtime Colors (judge color on a page), Coolors (lock the neutral first), Huemint (pick the accent against the neutral) and WCAG 2.2 contrast targets. Rules taken from the rejected palettes (VL 1.2): one accent that never touches another saturated color, neutral chroma at or below 0.012, red only for errors, and an accent visible on every screen.

## 7. Layout inspiration

| Influence                  | What it shows                                                        | Where it went                                                                    | Source               |
| -------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------- |
| brittanychiang.com         | A mark on the section in view; experience entries with a date column | A, B and C each mark where the visitor is; none use the fixed left column        | PR 5; P3; DA; DB; DC |
| zegzulka.com, antfu.me     | A metadata row per case                                              | Role and stack in A's rail, B's margin list and C's definition rows              | PR 5; DA; DB; DC     |
| samwho.dev                 | One concept per piece, taught with a figure                          | B's case study as a short illustrated essay; C's route and timing diagrams       | PR 5; DB; DC         |
| Engineering drawing sheets | Figures on bounded plates                                            | C's plates on a graph grid; D keeps B's tinted plates without the grid           | DC; DD               |
| Roy's own request          | Blocks a visitor picks from to read an article                       | D's work index: five entries, each a still drawing, a title, one line and a kind | RN; DD               |
| rocky.framer.website       | A horizontal carousel of work                                        | Turned down for D: blocks, not a carousel                                        | BM 3.7; DD           |
| hasque.com                 | Alternating card sizes; a numbered experiments list                  | Not used: bento grids and numbered labels are rejected                           | PR 5; P3             |

## 8. Interaction inspiration

Third-party motion comes from computed styles only; hover, entrance and demo behavior was not verified (PR 1, Capture conditions).

| Influence                                          | What it shows                                                                           | Where it went                                                                                      | Source               |
| -------------------------------------------------- | --------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------- |
| brittanychiang.com, samwho.dev, maggieappleton.com | Short ease-out timings of 150 to 240 ms (computed)                                      | One curve, cubic-bezier(0.23, 1, 0.32, 1), in all four directions; hover color at 150 ms           | PR 7; DA; DB; DC; DD |
| emilkowal.ski, raycast.com                         | Decide by frequency; keyboard actions never animate                                     | A, B, C                                                                                            | VL 3.1; DA; DB; DC   |
| rauno.me, its essay on interaction design          | Interruptible motion; direction and momentum carry meaning                              | A cites rauno.me for motion and restraint                                                          | VL 3.1; DA           |
| joshwcomeau.com, ciechanow.ski                     | Explainers the reader operates (behavior not tested)                                    | B's gate on hover and focus; C's pinnable lanes; D keeps B's gate                                  | PR 5; DB; DC; DD     |
| samwho.dev                                         | Simulations, seen only as still frames                                                  | C's diagrams light their path on hover and focus; D plays each work drawing on hover, focus or tap | PR 5; DC; DD         |
| joshwcomeau.com guide to CSS transitions           | Name exact properties; animate transform and opacity                                    | VL motion rules; D animates only transform, opacity and named colors                               | VL 3.1, 3.2; DD      |
| hasque.com, perryw.ca                              | Long blur and grain entrances (computed); a custom cursor and staggered 3D reveals (BM) | Left out, as VL anti-patterns                                                                      | PR 5; BM 2; VL 3.3   |
| Olivier Larose tutorials                           | Scroll-linked reveals and masks                                                         | Left out as too theatrical                                                                         | VL 3.1               |

D's motion, the candidate (DD, Motion and Animation storyboard): the home release plays once when 30 percent of it is in view, about 10.8 s for a healthy run and 5.4 s for a failed check, then holds; Replay is a button. A pod swaps in 280 ms and a health check bar fills in 440 ms. Work drawings play for 1.28 to 1.66 s on hover, focus or tap. Nothing loops, and reduced motion shows stills.

## 9. How the influences combine

Direction D is the candidate under review. Roy has approved nothing, and A, B and C stay for comparison. D was built from choices Roy made after seeing A, B and C (DD, What Roy chose):

- Voice from B: Newsreader for reading and display, Schibsted Grotesk for labels and controls, figures on plates with short captions, editorial asymmetry and hairlines instead of cards (DD, Kept from B).
- Brighter and warmer than B: warm white paper, butter plates and a brighter lapis spent on the work: work titles, the new version in every drawing and the cluster that is updating (DD).
- Motion from C: one ease-out curve, short state changes and motion that explains a path. The home release plays once and holds its result; each work drawing plays under the pointer or keyboard focus (DD, Taken from C).
- Structure: work as blocks a visitor picks from, each with its own drawing; not a carousel and not a blog feed (DD; RN).
- Color stays scarce: one accent, plus healthy, waiting and held colors only inside drawings, each with a word or shape (DD; PR 7; VL 1.2).
- Left behind: C's route map, connecting lines, graph-paper plate and amber lamp, and B's hand-drawn underline (DD).
- Still open: D's notes list questions for Roy, for example whether the release should play by itself or wait for a click (DD, Questions for Roy).

## 10. Gaps

Items the brief asks for that the sources do not cover:

- No captures of Roy's five other picks. Their notes come from BM only, which PR section 2 marks as not re-verified.
- Hover, entrance, video and demo behavior was not verified for any third-party site (PR 1).
- Product sites were studied from their CSS only, with no captures (PR 8).
- Gallery finds were never inspected visually (PR 3).
- The off-screen sources on C's board (drawing sheets, datasheet timing diagrams, signalling diagrams, panel lamps) have no reference images (DC).
- The board is a table rather than an image, because the third-party captures may not be published.
- D's captures show reduced-motion stills, not frames of the running animation (DD, Not verified).
- `references/final-review/`, listed in the brief, does not exist yet.
- No source records which ideas from Roy's five other picks, if any, he wants adopted.
