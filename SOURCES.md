# Sources

Where the ideas behind this site, and behind its agent files, come from: what was taken, where from and where it is now. The site itself never credits these sources (DESIGN.md, Content Rules); this file is for the people and agents who work on the repository.

[DESIGN.md](DESIGN.md) records what was approved and wins over everything here. The detail behind most rows is in [INSPIRATION.md](INSPIRATION.md), [PORTFOLIO-RESEARCH.md](PORTFOLIO-RESEARCH.md) and [RESEARCH.md](RESEARCH.md), written before the approval while four prototype directions were compared, so what they say about those directions is history, not the current design. Section 9 of PORTFOLIO-RESEARCH.md is a later review of the published site, from 3 December 2026. Third-party screenshots were kept local and are not in the repository.

## Design References

Sites studied for principles, never copied as layouts (INSPIRATION.md, sections 1, 2 and 4; PORTFOLIO-RESEARCH.md, sections 4, 5 and 7). The last column names where the idea shows in the approved design (DESIGN.md).

| Source                                                                           | What was taken                                                                    | Where it is now                                                                                                          |
| -------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| [maggieappleton.com][maggie]                                                     | One organizing idea from the owner's own field, carried into labels and structure | The release: the hero is one release from a git push to Production, and the drawings share its states                    |
| [samwho.dev][samwho]                                                             | One systems idea per piece, shown working                                         | A drawing of its own for every piece, whose still explains it                                                            |
| [ciechanow.ski][ciechanowski]                                                    | A neutral frame that hands color to the figures, where it carries meaning         | Color carries meaning, never decoration, and each state color comes with a word and a shape                              |
| [joshwcomeau.com][comeau] and its [guide to CSS transitions][comeau-transitions] | An explainer the reader can operate; animating transform and opacity              | The promotion gate figure, followed on hover or focus and kept by selection; drawings animate transform and opacity only |
| [rauno.me][rauno]                                                                | One owned mark, used sparingly                                                    | One accent, purple, for the new version, links and the focus ring                                                        |
| [brittanychiang.com][chiang]                                                     | Outcome-led entries; accessibility as craft                                       | A one-line summary under each work title; a skip link, one h1 and measured contrast                                      |
| [antfu.me][antfu] and [zegzulka.com][zegzulka]                                   | A compact row of real specifics per case                                          | Role and Stack beside each case study's lede                                                                             |
| [emilkowal.ski][emil] and [raycast.com][raycast]                                 | Animate by how often a thing is seen; keyboard actions stay instant               | Work drawings move only when asked, and the gate figure changes instantly for the keyboard                               |
| brittanychiang.com, samwho.dev and maggieappleton.com, from computed styles      | Short motion on one ease-out curve                                                | --ease-out, cubic-bezier(0.23, 1, 0.32, 1), with 150 to 280 ms for interface motion                                      |
| [hasque.com][hasque]                                                             | One expressive type move in the headline                                          | Not carried into the approved design                                                                                     |
| Engineering drawing sheets                                                       | Figures on bounded plates                                                         | Drawings on paper plates with rounded corners                                                                            |
| Roy's own request                                                                | Work as blocks a visitor picks from to read an article, not a blog feed           | The work index: one block per piece, and a page for each piece with a body                                               |

Looked at and not taken: Roy's other picks, seyityilmaz.com, ethanchng.com, joseph.cv, perryw.ca and rocky.framer.website, whose carousel was turned down because work is blocks; mitchellh.com and jvns.ca, text-first pages, which Roy rejected; wattenberger.com; leerob.com and paco.me (INSPIRATION.md, section 2).

## Product Design Systems

Studied from their CSS for principles only, with no captures (PORTFOLIO-RESEARCH.md, section 8). In the approved design, hierarchy comes from two ink tiers and type rather than extra hues, and color appears only where it means something (DESIGN.md, Color).

| Site                                            | Principle noted                                |
| ----------------------------------------------- | ---------------------------------------------- |
| [linear.app][linear]                            | Hierarchy from text tiers, not extra hues      |
| [vercel.com][vercel]                            | Color only where it means something            |
| [apple.com][apple]                              | Text tiers carry hierarchy                     |
| [tailwindcss.com][tailwind]                     | Low-alpha hairlines that work in both themes   |
| [raycast.com][raycast]                          | Frequent actions do not animate                |
| [resend.com][resend]                            | An editorial serif over a quiet interface face |
| [stripe.com][stripe] and [railway.com][railway] | Studied; nothing credited                      |

## Method and Tools

| Source                                                                                                                          | Used for                                                                                            |
| ------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| [Radix Colors][radix-colors]                                                                                                    | One job per color step; input for the palette research                                              |
| [OKLCH Color Picker][oklch]                                                                                                     | Judging colors in OKLCH, where flat chroma keeps neutrals from going muddy                          |
| [Realtime Colors][realtime], [Coolors][coolors] and [Huemint][huemint]                                                          | Judging a palette on a page, locking the neutral first, then picking the accent against it          |
| [WCAG 2.2][wcag]                                                                                                                | The accessibility bar, AA, and the contrast math behind every ratio in DESIGN.md                    |
| [Open Props][open-props]                                                                                                        | Easing and size scales, studied                                                                     |
| [Web Interface Guidelines][wig]                                                                                                 | An audit list for the interface                                                                     |
| [axe-core][axe] and [Lighthouse CI][lhci]                                                                                       | Shortlisted for automated accessibility and performance checks; QA.md records which checks have run |
| [Astro][astro]                                                                                                                  | The site generator (ARCHITECTURE.md)                                                                |
| [developer-portfolios][dev-portfolios], [portfolio-ideas][portfolio-ideas] and [awesome-portfolio-websites][awesome-portfolios] | Discovery lists for the portfolio research                                                          |
| [Emil Kowalski's skills][emil-skills]                                                                                           | Motion and interface standards for the review in PORTFOLIO-RESEARCH.md, section 9                   |
| [awwwards-mcp][awwwards-mcp]                                                                                                    | Tried for award references on 3 December 2026; Awwwards blocked its requests                        |
| [browser-compat-data][bcd]                                                                                                      | Browser support for view transitions between pages                                                  |

Also investigated and not used: shadcn/ui, Magic UI's portfolio template, Motion, Radix Primitives and Style Dictionary (RESEARCH.md, section 2).

## Type and Palette

- Archivo, by Omnibus-Type, under the SIL Open Font License 1.1 (public/fonts/OFL.txt): [its source][archivo] and [Google Fonts][archivo-gf]. The approved design sets display in Archivo Head, 800 at width 112%, and text in Archivo, 400 to 700 (DESIGN.md, Typography). The pairings compared before it are in INSPIRATION.md, section 5.
- The palette, Harbor with Atelier's purple, came out of the palette review before approval. Its seven tokens, roles and measured contrast are in DESIGN.md (Color) and [src/styles/tokens.css](src/styles/tokens.css), and the [design-system](.agents/skills/design-system/SKILL.md) skill repeats them. The palettes compared before it, and the method behind them, are in INSPIRATION.md, section 6.

## The Hero

The hero, flow, has its own skill, [hero-flow](.agents/skills/hero-flow/SKILL.md), for its story, drawings, motion and checks, with its beat list in [prototypes/hero-flow/BEATS.md](prototypes/hero-flow/BEATS.md) and its notes in [prototypes/hero-flow/NOTES.md](prototypes/hero-flow/NOTES.md).

## Agent Files

Read on 1 and 2 December 2026 in each tool's own documentation. They set this repository's layout: [AGENTS.md](AGENTS.md) at the root, skills in .agents/skills/, and two one-line pointer files.

| Tool or format  | Instruction file                                                           | Project skills folder                                                                                                                                                  | Docs                                                   |
| --------------- | -------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| Agent Skills    | None                                                                       | A folder per skill with a SKILL.md: a name of 1 to 64 lowercase letters, digits and single hyphens that matches the folder, and a description of 1 to 1,024 characters | [Specification][skills-spec]                           |
| AGENTS.md       | AGENTS.md, a README for agents that many tools share                       | None                                                                                                                                                                   | [agents.md][agents-md]                                 |
| Codex           | AGENTS.md                                                                  | .agents/skills/, from the working directory up to the repository root                                                                                                  | [AGENTS.md][codex-agents], [Skills][codex-skills]      |
| GitHub Copilot  | The nearest AGENTS.md, or one CLAUDE.md or GEMINI.md at the root           | .github/skills/, .claude/skills/ or .agents/skills/                                                                                                                    | [Instructions][gh-instructions], [Skills][gh-skills]   |
| VS Code         | AGENTS.md and .github/copilot-instructions.md                              | One per agent harness: .github/skills/ for Copilot, .claude/skills/ for Claude, .agents/skills/ for Codex                                                              | [Skills][vscode-skills], [Skill locations][vscode-ref] |
| Claude Code     | AGENTS.md when no CLAUDE.md is present, from v2.1.277; otherwise CLAUDE.md | .claude/skills/                                                                                                                                                        | [Memory][claude-memory], [Skills][claude-skills]       |
| Gemini CLI      | GEMINI.md; AGENTS.md through the context.fileName setting                  | .gemini/skills/, or the .agents/skills/ alias, which takes precedence                                                                                                  | [GEMINI.md][gemini-md], [Skills][gemini-skills]        |
| Antigravity CLI | GEMINI.md and AGENTS.md                                                    | .agents/skills/                                                                                                                                                        | [Migration][agy-migration]                             |
| Cursor          | AGENTS.md, in the root and in subdirectories                               | .agents/skills/ or .cursor/skills/, in the Agents Window                                                                                                               | [Skills][cursor-skills], [Rules][cursor-rules]         |

- .agents/skills/ is the one project folder that Codex, GitHub Copilot, Gemini CLI, Antigravity CLI and Cursor's Agents Window all read. Claude Code reads project skills only from .claude/skills/, so AGENTS.md lists every skill with its path, which any agent can open.
- AGENTS.md is read by Codex, GitHub Copilot, Cursor, Antigravity CLI, Claude Code (v2.1.277 or later, when no CLAUDE.md is present) and the tools listed on agents.md.
- Gemini CLI reads GEMINI.md unless its context.fileName setting names AGENTS.md, so [GEMINI.md](GEMINI.md) imports AGENTS.md with Gemini's @ syntax.
- Claude Code before v2.1.277, and some sessions such as the first after an upgrade, read only CLAUDE.md, so [CLAUDE.md](CLAUDE.md) imports AGENTS.md. Its documentation says the import never makes it read AGENTS.md twice.
- Gemini CLI was replaced by Antigravity CLI for unpaid tier and Google One users on 18 June 2026 ([the announcement][gemini-update]). Antigravity CLI reads GEMINI.md and AGENTS.md, and it moved workspace skills from .gemini/skills/ to .agents/skills/.
- cursor.com/docs now redirects to Grok Build's documentation, which the Cursor row cites. Its Terminal UI reads project skills from .grok/skills/ but does read AGENTS.md, so it finds the skills through AGENTS.md.

[maggie]: https://maggieappleton.com
[samwho]: https://samwho.dev
[ciechanowski]: https://ciechanow.ski
[comeau]: https://www.joshwcomeau.com
[comeau-transitions]: https://www.joshwcomeau.com/animation/css-transitions/
[rauno]: https://rauno.me
[chiang]: https://brittanychiang.com
[antfu]: https://antfu.me
[zegzulka]: https://zegzulka.com
[emil]: https://emilkowal.ski
[raycast]: https://www.raycast.com
[hasque]: https://hasque.com
[linear]: https://linear.app
[vercel]: https://vercel.com
[apple]: https://www.apple.com
[tailwind]: https://tailwindcss.com
[resend]: https://resend.com
[stripe]: https://stripe.com
[railway]: https://railway.com
[radix-colors]: https://github.com/radix-ui/colors
[oklch]: https://github.com/evilmartians/oklch-picker
[realtime]: https://www.realtimecolors.com
[coolors]: https://coolors.co
[huemint]: https://huemint.com
[wcag]: https://www.w3.org/TR/WCAG22/
[open-props]: https://github.com/argyleink/open-props
[wig]: https://github.com/vercel-labs/web-interface-guidelines
[axe]: https://github.com/dequelabs/axe-core
[lhci]: https://github.com/GoogleChrome/lighthouse-ci
[astro]: https://github.com/withastro/astro
[dev-portfolios]: https://github.com/emmabostian/developer-portfolios
[portfolio-ideas]: https://github.com/Evavic44/portfolio-ideas
[awesome-portfolios]: https://github.com/Arif-un/awesome-portfolio-websites
[archivo]: https://github.com/Omnibus-Type/Archivo
[archivo-gf]: https://fonts.google.com/specimen/Archivo
[agents-md]: https://agents.md/
[skills-spec]: https://agentskills.io/specification
[codex-agents]: https://learn.chatgpt.com/docs/agent-configuration/agents-md
[codex-skills]: https://learn.chatgpt.com/docs/build-skills
[gh-instructions]: https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/add-custom-instructions/add-repository-instructions
[gh-skills]: https://docs.github.com/en/copilot/concepts/customizations/agent-skills
[vscode-skills]: https://code.visualstudio.com/docs/agent-customization/agent-skills
[vscode-ref]: https://code.visualstudio.com/docs/agents/reference/agent-skills-reference
[claude-memory]: https://code.claude.com/docs/en/memory
[claude-skills]: https://code.claude.com/docs/en/skills
[gemini-md]: https://geminicli.com/docs/cli/gemini-md/
[gemini-skills]: https://geminicli.com/docs/cli/skills/
[gemini-update]: https://developers.googleblog.com/an-important-update-transitioning-gemini-cli-to-antigravity-cli/
[agy-migration]: https://antigravity.google/docs/cli/gcli-migration
[cursor-skills]: https://docs.grok.com/build/agents-window/skills
[cursor-rules]: https://docs.grok.com/build/agents-window/rules
[emil-skills]: https://github.com/emilkowalski/skills
[awwwards-mcp]: https://github.com/INSANE0777/Awwwards-mcp
[bcd]: https://github.com/mdn/browser-compat-data
