# roymishael.github.io

Roy Mishael's personal site: who he is and the platform engineering work he writes about. It is a static Astro site, published on GitHub Pages at https://roymishael.github.io.

- DESIGN.md: the approved look, and the rules for color, type, motion, accessibility and content.
- ARCHITECTURE.md: how the site is built, the content model and how to add work.
- QA.md: the checks and their latest results.
- RESEARCH.md, PORTFOLIO-RESEARCH.md and INSPIRATION.md: the research behind the design.
- SOURCES.md: every inspiration, what was taken and where from, with links.
- AGENTS.md: instructions for coding agents, with the skills in .agents/skills/.

## Work Locally

```sh
npm ci           # install exactly what package-lock.json records
npm run dev      # http://127.0.0.1:4400/
npm run qa       # type-check, build and every check
npm run serve    # serve the built site on http://127.0.0.1:4400/
```

## Dependencies

package-lock.json records every package only on https://registry.npmjs.org/, so GitHub's runner can install them and no private registry is published. npm writes the registry it installed from into the lockfile, so after adding or updating a dependency through a registry mirror, run `npm run lockfile` before committing: it points every resolved URL back at registry.npmjs.org and keeps each version and integrity hash. `npm run qa` fails on any other registry host.

## Add a Piece of Work

Add one Markdown file to src/content/work/. Without a body it adds a block to the work index; with a body it also gets its own page. ARCHITECTURE.md lists the fields.

## Update the Hero

The hero, flow, is made in prototypes/hero-flow/ in this repository. A new build comes into the site in one step, run from the repository root with the SHA-256 prefixes (the first 16 hex digits) of its script, CSS and index.html:

```sh
npm run hero:swap -- prototypes/hero-flow --expect <script>,<css>,<index.html>
```

[.agents/skills/hero-flow/references/site-swap.md](.agents/skills/hero-flow/references/site-swap.md) is the one place for the procedure: what the command checks, what it writes and what to run afterwards.

## Publish

Every push to main runs the GitHub Pages workflow, .github/workflows/deploy.yml. It runs npm run qa (the type check, the build and every check) and deploys the built site to GitHub Pages only when all of it passes. Main is public: every push to it publishes the site. Pages uses GitHub Actions as its source, and ARCHITECTURE.md, Deployment, has the details.
