# Working in This Repository

Instructions for any coding agent. [README.md](README.md) is for people; this file adds what an agent needs before it changes anything. It follows the open AGENTS.md format, and the skills it lists follow the open Agent Skills format, so nothing here depends on one tool or model ([SOURCES.md](SOURCES.md), Agent Files).

## The Repository

Roy Mishael's personal site, https://roymishael.github.io: a short, illustrated index of his platform engineering work. It is a static Astro site with no UI framework, built for GitHub Pages. prototypes/hero-flow/ holds the source of the home page's hero, flow.

## Read First

| File                                                  | What it holds                                                                                                                                              |
| ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [DESIGN.md](DESIGN.md)                                | The approved look: palette, type, layout, components, motion, accessibility and content rules                                                              |
| [src/styles/tokens.css](src/styles/tokens.css)        | The seven colors, the only ones the site may use                                                                                                           |
| [ARCHITECTURE.md](ARCHITECTURE.md)                    | Stack, decisions, project structure, the content model, the hero and every command                                                                         |
| [QA.md](QA.md)                                        | Every check, how to run it and the latest results                                                                                                          |
| [SOURCES.md](SOURCES.md)                              | Every inspiration and agent file convention: what was taken, where from, with links                                                                        |
| [README.md](README.md)                                | Working locally, dependencies, adding work, updating the hero and publishing                                                                               |
| INSPIRATION.md, PORTFOLIO-RESEARCH.md and RESEARCH.md | The research behind the design, written before the approval, and a later review (PORTFOLIO-RESEARCH.md, section 9); DESIGN.md is current where they differ |

[DESIGN.md](DESIGN.md) is the source of truth: change it first, then the code. When a skill, a research file or this file disagrees with DESIGN.md or tokens.css, those two win; fix the stale file in the same change.

## Skills

Each skill is a folder in .agents/skills/ with a SKILL.md. Tools that support Agent Skills find them on their own. With any other tool, open the SKILL.md that matches the task before starting, and follow the files it links to.

| Skill                                                        | Use it when                                                                                   |
| ------------------------------------------------------------ | --------------------------------------------------------------------------------------------- |
| [design-system](.agents/skills/design-system/SKILL.md)       | Changing anything visual: color, type, spacing, layout, motion or a drawing's look            |
| [add-work](.agents/skills/add-work/SKILL.md)                 | Adding a piece of work: its Markdown entry and a drawing of its own                           |
| [write-article](.agents/skills/write-article/SKILL.md)       | Writing or revising an article or case study: its body, lede, meta and facts                  |
| [content-rules](.agents/skills/content-rules/SKILL.md)       | Writing any words that ship, and docs, code comments or commit text                           |
| [site-qa](.agents/skills/site-qa/SKILL.md)                   | Checking a change before handing it over: npm run qa and the browser checks                   |
| [working-with-roy](.agents/skills/working-with-roy/SKILL.md) | Starting any design or content task, and whenever a decision is Roy's                         |
| [hero-flow](.agents/skills/hero-flow/SKILL.md)               | Working on the hero, flow: its story, drawings and motion, and bringing a build into the site |

## Commands

| Command             | What it does                                                                                                 |
| ------------------- | ------------------------------------------------------------------------------------------------------------ |
| `npm ci`            | Installs the locked dependencies                                                                             |
| `npm run dev`       | Starts the dev server on http://127.0.0.1:4400/                                                              |
| `npm run qa`        | Type-checks, builds and runs every check; it must pass                                                       |
| `npm run serve`     | Serves the built site on http://127.0.0.1:4400/                                                              |
| `npm run hero:swap` | Brings a checked hero build into the site ([site-swap.md](.agents/skills/hero-flow/references/site-swap.md)) |
| `npm run lockfile`  | Points the lockfile at the public registry after a dependency change                                         |

Install with `npm ci`: it installs exactly what package-lock.json records and never rewrites it. Only a dependency change uses `npm install`, followed by `npm run lockfile`, so the lockfile keeps only public registry URLs (README.md, Dependencies). [ARCHITECTURE.md](ARCHITECTURE.md), Commands, lists the rest.

## Always

- Nothing public without Roy's approval: no commit, push, pull request, deploy or message to anyone unless he asks for that step. Main is public: every push to main publishes the site through the GitHub Pages workflow, .github/workflows/deploy.yml.
- Never fabricate. Facts, numbers, dates, quotes and results come from Roy, from a measurement you ran or from a source you read and cite. Text still to be written stays a placeholder in square brackets, such as [Text to confirm].
- Only the seven color tokens in src/styles/tokens.css: no new color, no dark mode and no palette switcher.
- No en or em dashes anywhere, docs and code comments included. Use a hyphen, a comma, a colon or parentheses.
- Title Case for titles, headings, interface labels and labels inside drawings; sentence case for running text, captions, alt text and live-region sentences.
- No contact details, location, internal codenames, internal URLs, IDs or colleague names. The site's only outside link is Roy's LinkedIn profile, and it never credits the sites that inspired it.
- Every motion has a reduced-motion path, and every still explains its piece on its own.
- No secrets, local machine paths or third-party screenshots in the repository.
- `npm run qa` passes before a change is handed over, and QA.md records what was checked, with real results.

## Where Things Live

| Path                                                     | What lives there                                                                         |
| -------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| src/content/work/                                        | One Markdown file per piece of work                                                      |
| src/components/illustrations/                            | One drawing per piece, registered by key                                                 |
| src/styles/                                              | tokens.css, then base.css, lead.css, figures.css and case.css                            |
| src/lib/site.ts                                          | The facts on the site that are not work                                                  |
| public/hero/flow/ and src/components/hero/FlowHero.astro | The hero as the site ships it: copies written by npm run hero:swap, never edited by hand |
| prototypes/hero-flow/                                    | The hero's source: component, demo page, beat list, notes and drawing tools              |
| scripts/ and qa/                                         | The checks behind npm run qa, and the browser check scripts                              |
| .agents/skills/                                          | The skills above, one folder each                                                        |

## Pointer Files

[CLAUDE.md](CLAUDE.md) and [GEMINI.md](GEMINI.md) each hold one line that imports this file, for tools that read only their own file name by default ([SOURCES.md](SOURCES.md), Agent Files). Keep every instruction here or in a skill, never in a pointer file.
