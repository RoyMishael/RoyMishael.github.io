# Architecture

How the site is built, and why. DESIGN.md is the source of truth for how it looks, and QA.md records the checks and their results.

## Stack

| Part           | Choice                                                                                          | Why                                                                                                |
| -------------- | ----------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Site generator | Astro 7 with static output                                                                      | Pages are rendered at build time; nothing runs on a server                                         |
| Components     | Astro components, no UI framework                                                               | The pages are static; three small vanilla scripts and the hero's own script cover the interactions |
| Content        | An Astro content collection of Markdown files                                                   | One file per piece of work, validated by a schema                                                  |
| Markdown       | @astrojs/markdown-remark (the unified processor) with rehype-raw and src/lib/rehype-article.mjs | A work page lays out its Markdown body as the case study essay                                     |
| Sitemap        | @astrojs/sitemap                                                                                | sitemap-index.xml, also named in robots.txt                                                        |
| Types          | TypeScript in component frontmatter and src/lib, checked by astro check                         | Schema and prop mistakes fail before anything ships                                                |
| Fonts          | Two self-hosted Archivo subsets                                                                 | No third-party requests at runtime                                                                 |
| Hosting        | GitHub Pages through withastro/action                                                           | Static hosting on the roymishael.github.io domain                                                  |
| QA             | html-validate, four Node scripts with no dependencies and qa/visual.js in a browser             | Every rule in DESIGN.md that a script can check is checked                                         |

## Decisions

1. Static HTML and no framework. The site's own client code is three small ES modules (the hero island, the work drawings and the gate figure), which Astro inlines into the HTML because each is small: 1,284, 661 and 1,188 bytes minified. There is no client-side router, no view transitions and no framework runtime. The hero component brings one classic script of its own (The Hero, below).
2. One shared stylesheet, and the article styles only on article pages. src/layouts/Base.astro imports tokens.css, base.css and lead.css, which Astro bundles into one file that every page shares and caches. src/pages/work/[slug].astro adds figures.css and case.css in a file of their own after it, so an article page keeps the cascade that matches f-merged exactly, and the home page and 404 no longer load styles they never use. A temporary build on 3 December 2026 confirmed that cascade rule by rule (QA.md, Build and Static Checks).
3. Tokens and roles. The seven colors live only in tokens.css. base.css maps roles (paper, ink, link, ok, held and the rest) onto them and the components use the roles. The seventh, accent-3, has no role: only the hero's stylesheet uses it, for its command names and its Promotion Gate name. scripts/check-content.mjs fails on any other color in the built site.
4. Content as data. src/content.config.ts defines the work collection with a schema. The home page renders one block per entry, sorted by order, and src/pages/work/[slug].astro renders a page for each entry that has a body. Facts that are not work (the name, role, intro, tools, the line about SAP and the LinkedIn profile) live in src/lib/site.ts.
5. Drawings as components. Each work drawing is an Astro component holding its SVG, registered by key in src/components/illustrations/index.ts. The allowed keys come from src/lib/illustrations.ts, so a wrong key in a Markdown file fails the build.
6. The article layout. rehype-raw turns raw HTML in a Markdown body (a figure, a styled list) into elements, then src/lib/rehype-article.mjs wraps each h2 and what follows it into a case study section with a side head, and turns [bracketed text] into quiet placeholders. Authors write plain Markdown, and HTML only for figures.
7. The hero as an island. The hero slot is a custom element, `<hero-island>`, holding the hero component's markup, rendered at build time. src/scripts/hero-island.js mounts it with window.HeroLab[NAME].mount(root) once the component's classic script has run. When a work drawing starts playing, src/scripts/work-drawings.js calls the island's pause(), which passes it on to the hero's handle, so a running hero holds and only its own control resumes it. As a custom element it has a natural teardown: it unmounts when it leaves the document and when the page is hidden. If the component's script has not run yet, the island waits for window load; leaving the document cancels that wait, and an island outside the document never mounts, so a component never gets a detached root. On the home page it holds the flow hero (The Hero, below).
8. Folder URLs. trailingSlash is always, so every page is a folder (`/work/<file name>/`), as GitHub Pages serves it, and every internal link ends with a slash.
9. Icons from the tokens. scripts/make-icons.mjs (npm run icons) draws favicon.svg, favicon-32.png as its fallback and a 180 px apple-touch-icon.png into public/, with no dependencies, and Base.astro links all three. The content check holds the SVG to the token values.
10. A real 404 page. src/pages/404.astro builds /404.html, which GitHub Pages serves for any missing address. It passes canonical={false} to Base.astro, so it has no canonical URL, and the sitemap leaves it out. scripts/serve.mjs answers a missing address the same way.
11. Packages from the public registry. package-lock.json resolves every package on https://registry.npmjs.org/, so GitHub's runner can install them and no private registry is published. npm records the registry it installed from, so after adding or updating a dependency through a mirror, npm run lockfile (scripts/public-lockfile.mjs) rewrites the resolved URLs and keeps every version and integrity hash. The content check fails on any other registry host, in the lockfile or in an .npmrc.
12. The hero's room before it mounts. The hero mounts after its script has run, which can be after the first paint, so the slot keeps the room the mounted hero takes and nothing below it moves. The server-rendered section is the markup the component writes when it mounts, with its path choice, transport and stage hidden until then. While the slot is loading, and only with scripts on, lead.css shows those controls unseen in their places (not the transport under reduced motion, since the still has none) and gives the stage the box of the drawing the component picks for its own width, with container queries at its thresholds: the tall drawing (390 by 1086, at most 430 px wide) below 760 px, the middle one (960 by 560) from 760 px and the wide one (1305 by 520) from 1220 px. npm run hero:swap checks these sizes and thresholds against each new build.
13. The social image. Base.astro gives every page an Open Graph and Twitter image (a large summary card), https://roymishael.github.io/og-image.png at 1200 by 630, with its alt text. qa/social-card.js draws it on the built home page, the hero's wide drawing at its Released still on paper, and a screenshot of that card at its CSS size is public/og-image.png. The link check requires one social image per page, on the site's address and present in the build.

## Project Structure

```text
.
├── astro.config.mjs            Site URL, trailing slashes, sitemap and the Markdown processor
├── AGENTS.md                   Instructions for coding agents; CLAUDE.md and GEMINI.md import it
├── SOURCES.md                  Every inspiration and agent file convention, with links
├── .agents/skills/             The skills AGENTS.md lists, one folder each
├── src/
│   ├── content.config.ts       The work collection and its schema
│   ├── content/work/           One Markdown file per piece of work
│   ├── pages/
│   │   ├── 404.astro           The page for any missing address
│   │   ├── index.astro         Home: masthead, intro, hero slot, work index and footer
│   │   └── work/[slug].astro   A page for every work entry with a body
│   ├── layouts/Base.astro      Head, metadata, stylesheet order, SVG symbols and the skip link
│   ├── components/             Masthead, ProfileLinks, Footer, HeroSlot, WorkEntry, Copy and Sprite
│   │   ├── hero/               FlowHero.astro, the hero's markup
│   │   └── illustrations/      The eight work drawings and their registry
│   ├── lib/                    site.ts, work.ts, illustrations.ts, placeholders.ts and rehype-article.mjs
│   ├── scripts/                hero-island.js, work-drawings.js, work-link.js, confetti.js and gate.js
│   └── styles/                 tokens.css, base.css, lead.css, figures.css and case.css
├── public/                     Fonts with their license, the LinkedIn mark, the icons, the social image, the hero's script and CSS (hero/flow/), robots.txt and .nojekyll
├── scripts/                    serve.mjs, make-icons.mjs, public-lockfile.mjs, hero-swap.mjs and the content, link, agent file and weight checks
├── qa/                         visual.js (browser checks and the comparison with f-merged), hero-checks.js (the hero at six widths) and social-card.js (the social image)
└── .github/workflows/          deploy.yml, which publishes the site from main
```

## Content Model

Each file in src/content/work/ is one block in the work index. Its file name is its id: the anchor of its block (/#promotion-gate) and, when it has a body, its page (`/work/<file name>/`). No entry has a body now, so the site builds two pages, / and /404.html.

| Field        | Required       | Meaning                                                                                |
| ------------ | -------------- | -------------------------------------------------------------------------------------- |
| title        | Yes            | The title, in Title Case                                                               |
| summary      | No             | One line under the title in the index                                                  |
| kind         | When published | What the piece is, such as Article or Case Study                                       |
| status       | Yes            | published, in-progress or coming-soon                                                  |
| illustration | Yes            | The drawing: gate, memory, gitops, rightsizing, path, plugin, contributor or ownership |
| order        | Yes            | Position in the index, from 1                                                          |
| lede         | No             | The page's opening line and its meta description                                       |
| meta         | No             | Short facts beside the lede, as a list of term and value, such as Role and Stack       |
| Body         | No             | Markdown. A body gives the entry its own page                                          |

To add a piece of work:

1. Add src/content/work/<url-name>.md with the fields above. Without a body it adds a block; with a body it also adds a page and links the title.
2. Add a drawing of its own: an SVG component in src/components/illustrations/, its key in src/lib/illustrations.ts and its entry in src/components/illustrations/index.ts. Its animation goes in base.css, inside the prefers-reduced-motion: no-preference block, and its still is the outcome. Do not reuse another piece's drawing: Roy turned that down for Rolling Back From Argo CD to Helm With One Flag, which now has its own.
3. In the body, start each section with a `##` heading and write placeholders as [Text to confirm]. A figure is raw HTML, `<figure class="plate stack-6">`, with no blank lines inside it.
4. Run npm run qa.

## The Hero

The hero is flow, a line drawing of one release on a tilted ground, from a git push through staging to Production, that plays as a story with a Healthy and a Check Fails path. It is made in prototypes/hero-flow/ in this repository, and the site carries a copy of its build E, which Roy approved on 2 December 2026: build D with the Staging Group's pull drawn before its rollout (script b8bd78aedc5a36ce, CSS a89684d595ae6935, markup from index.html 46db46f96c67c797):

1. public/hero/flow/ holds its script and CSS, copied byte for byte so they ship as they are (Astro would turn a small script imported with ?url into a data: URL). The CSS loads no font files: the hero uses the site's Archivo through --font-text and --font-label, and its terminal lines use --font-mono, which base.css sets to the system's monospace face (Menlo in Edge on macOS). The demo page's own font files are not copied, because no page would load them.
2. src/components/hero/FlowHero.astro holds the hero's section (class hero, data-hero flow): the markup the component writes when it mounts on the Healthy path, with its path choice, transport and stage hidden until then, so mounting swaps like for like. npm run hero:swap writes it and checks that the words of the demo page's section are in it. Its heading, A Release, From Git Push to Production, is an h2 under the page's h1.
3. Base.astro has a head slot. src/pages/index.astro links the CSS there and gives HeroSlot the NAME flow, the script URL /hero/flow/hero-flow.js and the markup as its children.
4. The component reads the page's seven tokens and picks its drawing from its own width: tall below 760 px, middle from 760 px and wide from 1220 px. Nothing on the site reads the address for it: it opens on Healthy, and its own buttons switch the path. With reduced motion it shows its Released still without the transport.
5. On narrow phones the slot reaches into the page's side margins, up to 9 px from the window's edge, so the hero is at least 302 px wide, the width its tall drawing needs to keep its text at 14 px or more.
6. The earlier hero, b-drawing, was removed on 2 December 2026, once Roy signed off on flow: src/components/hero/BDrawingHero.astro and public/hero/b-drawing/ are gone, so the build no longer carries its two files.
7. A new build comes in with npm run hero:swap in one step, then the social image is made again and npm run qa and the browser checks run again. .agents/skills/hero-flow/references/site-swap.md is the one place for that procedure.

## Performance

- No third-party requests: fonts, the LinkedIn mark, CSS and scripts are all served from the site.
- Fonts are the largest cost: two subsets, preloaded on every page.
- CSS is one shared file, and the site's own JavaScript is inline: 2.0 KiB gzipped on the home page, 1.1 KiB of it added by the footer's confetti, and 0.1 KiB on the 404 page. The home page also loads the hero's script, 29.8 KiB gzipped, and its CSS, 2.3 KiB: 32.1 KiB together, within the hero's size target of 33 KiB and its ceiling of 45 KiB.
- Weight per page on a first visit, from node scripts/page-weight.mjs: every resource counted once, text gzipped at level 9, fonts and the PNG logo as stored, and the larger of the two favicons. npm run qa fails when a page is over its budget: 108 KiB for the home page (its weight on 1 December 2026 rounded up, plus 3 KiB for copy and the hero's ceiling of 45 KiB), 62 KiB for work pages and 60 KiB for other pages (each page's weight that day rounded up, plus 3 KiB).

| Page      | HTML                            | CSS               | JavaScript        | Fonts              | Images           | Icon    | Total    | Budget  |
| --------- | ------------------------------- | ----------------- | ----------------- | ------------------ | ---------------- | ------- | -------- | ------- |
| /404.html | 0.9 KiB (inline script 0.1 KiB) | 6.3 KiB (1 file)  | 0.0 KiB (0 files) | 47.2 KiB (2 files) | 1.4 KiB (1 file) | 0.4 KiB | 56.3 KiB | 60 KiB  |
| /         | 6.5 KiB (inline script 2.0 KiB) | 8.6 KiB (2 files) | 29.8 KiB (1 file) | 47.2 KiB (2 files) | 1.4 KiB (1 file) | 0.4 KiB | 94.0 KiB | 108 KiB |

## Deployment

- .github/workflows/deploy.yml publishes the site. It was added on 2 December 2026, and its first run, that day, passed and published the site. It runs on every push to main and on demand, and main is public: every push to it publishes the site. actions/checkout@v7 checks out the repository, then withastro/action@v6 installs with npm from https://registry.npmjs.org/, the only registry in package-lock.json, and with Node 24 (its default) runs npm run qa through its build-cmd input: the type check, the build, the HTML validation and the link, content, agent file and weight checks. Only when all of them pass does it upload dist/, which actions/deploy-pages@v5 then publishes. These action versions follow the withastro/action README at v6, read on 2 December 2026.
- Permissions are per job: the top level grants none, the build job may only read the repository (contents: read), and only the deploy job, in the github-pages environment, may write to Pages and request the OIDC token that proves where a deployment comes from (pages: write, id-token: write).
- Concurrency: one group, pages, with cancel-in-progress false, so one deployment runs at a time.
- The site publishes from a public repository, RoyMishael/RoyMishael.github.io, which gets one new commit of this tree with each publish. GitHub's docs, read on 2 December 2026, say a user site must be in a repository named `<owner>.github.io`, and that Pages on the Free plan needs a public repository. That repository's Pages source is GitHub Actions (build_type workflow, HTTPS enforced), set through the API on 2 December 2026.
- The site is https://roymishael.github.io with base /.

## Trade-offs

- Raw HTML for figures keeps prose in plain Markdown, but a figure is hand-written HTML with no blank lines inside it.
- The shared stylesheet means the home page also loads the case study and figure rules it does not use, in exchange for one cached file and an exact cascade.
- The banned word list is stored as hashes, so it cannot be read in the repository. To add a word, add the first 16 hex characters of the SHA-256 of the lowercase word to scripts/banned-words.json.
- Inline scripts save requests, but a strict Content Security Policy would need their hashes. GitHub Pages sends no such policy.
- 290 of the lockfile's 521 entries keep the sha1 integrity hashes the mirror recorded. npm verifies them, but sha512 is stronger, and refreshing them needs a machine that can reach registry.npmjs.org.
- scripts/serve.mjs can also serve a reference folder under /__ref/ and the browser checks under /__qa/ for QA. Run it that way only for checks.
- The room the slot keeps before the hero mounts follows the hero's three drawing sizes, the widths where it switches between them and the markup of its controls. npm run hero:swap checks the sizes and widths, and after a swap qa/hero-checks.js confirms the room at six widths.
- astro check also reads the copied hero script; on 2 December 2026 it listed no hints there. Any hint a later build brings is left to the hero's author, because the copy stays byte for byte.

## Commands

| Command            | What it does                                                                                                                      |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------- |
| npm ci             | Installs exactly what package-lock.json records; a dependency change uses npm install, then npm run lockfile                      |
| npm run dev        | Starts the Astro dev server on 127.0.0.1:4400                                                                                     |
| npm run build      | Builds the site into dist/                                                                                                        |
| npm run check      | Type-checks the project with astro check                                                                                          |
| npm run validate   | Runs html-validate on dist/                                                                                                       |
| npm run qa:links   | Checks every internal link, anchor and asset in dist/                                                                             |
| npm run qa:content | Checks colors, dashes, contact details, banned words, outside URLs and package sources                                            |
| npm run qa:motion  | Checks hover, transitions, easing and keyframes against DESIGN.md (Motion), and that every class in the shared stylesheet is used |
| npm run qa:agents  | Checks each skill against the Agent Skills format, every link and import in the agent files, and every token color a doc repeats  |
| npm run qa:weight  | Prints the weight of each page and fails when one is over its budget                                                              |
| npm run qa         | Runs all of the above, with a build                                                                                               |
| npm run serve      | Serves dist/ on 127.0.0.1:4400, with the 404 page for a missing address                                                           |
| npm run icons      | Draws the favicon set into public/ from the token values                                                                          |
| npm run lockfile   | Points every package in package-lock.json at registry.npmjs.org after a dependency change                                         |
| npm run hero:swap  | Brings in a new build of the hero in one step, after checking it (.agents/skills/hero-flow/references/site-swap.md)               |
