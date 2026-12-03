# Research

Phase 1 (project discovery) and Section 3 (GitHub research) for the portfolio rebuild. Researched on 2026-11-30. Star counts and dates come from the GitHub API on that day, except the two rows read on 3 December 2026.

## 1. Project Discovery

### Repository

The repository before the rebuild:

| Item          | Finding                                                                                       |
| ------------- | --------------------------------------------------------------------------------------------- |
| Stack         | React 19, TypeScript 5.7, Vite 6, Tailwind CSS 4, Phosphor icons                              |
| Rendering     | Client-side SPA. `index.html` ships an empty `#root`; all content arrives through JavaScript  |
| Build         | `npm run build` runs `tsc -b && vite build` into `dist/`                                      |
| Bundle        | Last local build: 234 KB main JS and 14 KB icon chunk (uncompressed), 20 KB CSS               |
| Deploy        | `.github/workflows/deploy.yml`: push to `main`, `npm ci`, build, `actions/deploy-pages@v4`    |
| Fonts         | Geist and Geist Mono from Google Fonts (render-blocking stylesheet)                           |
| Content model | One typed file, `src/data/portfolioData.ts`: identity, artifact index, demo data, one note    |
| SEO           | Title, description, Open Graph and Twitter tags. No sitemap, robots.txt, canonical or JSON-LD |

### Verified Personal Facts

| Fact                                                     | Source                                                                                                | Status                                                  |
| -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| Name: Roy Mishael                                        | Repo data file, GitHub login                                                                          | Verified                                                |
| GitHub: github.com/RoyMishael                            | GitHub API                                                                                            | Verified. No public name, bio or own repos              |
| LinkedIn: linkedin.com/in/roy-mishael/                   | Repo data file                                                                                        | Link only. LinkedIn blocks automated fetches            |
| Role: Platform Engineer II at Microsoft, 2024 to present | LinkedIn, checked earlier in this project                                                             | Verified. Roy still needs to confirm the public wording |
| Before Microsoft: cloud SaaS and CI/CD work at SAP       | LinkedIn, checked earlier in this project                                                             | Verified. Roy still needs to confirm the public wording |
| Prometheus 30m TSDB block note                           | Decision record Roy wrote; checked against its original charts and passed this project's infra review | Roy needs to confirm it is safe to publish              |
| Promotion gate and pipeline tracker                      | This project's content audit and infra review; the gate comes from decision records Roy wrote         | Verified as Roy's real work                             |
| Runs, modes and numbers in the data file                 | Repo data file                                                                                        | Illustrative demo data, not results                     |

### Missing Information

- Professional summary in Roy's own words and his years of experience.
- Public wording of Roy's current role and earlier SAP work.
- Which case studies and metrics are safe to publish, including the Prometheus note, and the approved level of detail.
- Personal projects, open-source contributions, talks or writing. The GitHub account has no original public repositories.
- Photo or avatar, personal interests, and any preferred tone of voice.
- Custom domain plans (the site assumes roymishael.github.io).

### Assumptions

- Personal GitHub account RoyMishael will host the site at roymishael.github.io.
- No employer-internal names, systems, incidents or numbers appear unless Roy approves them as public.
- Existing design files are history, not constraints.

## 2. Repositories Investigated

Legend for fit: High = directly useful, Ref = read for ideas only, Low = not relevant enough.

| Repository                           | Stars       | Last push  | License    | Fit  | Notes                                                                                                |
| ------------------------------------ | ----------- | ---------- | ---------- | ---- | ---------------------------------------------------------------------------------------------------- |
| radix-ui/colors                      | 1758        | 2025-12-17 | MIT        | Ref  | Proven 12-step scales with defined roles per step. Input for the color research                      |
| shadcn-ui/ui                         | 129504      | 2026-11-30 | MIT        | Ref  | Copy-in components. Default look is a known generic tell; only primitives would be useful            |
| magicuidesign/portfolio              | 1547        | 2026-01-13 | MIT        | Low  | Next.js 16 template with Motion. The look of a thousand portfolios; not a reference for identity     |
| BunsDev/portfolio-ideas-awesome-list | 0           | 2025-01-31 | MIT        | Low  | Exists but has no adoption and no activity. Evavic44/portfolio-ideas (6436 stars) is the active list |
| emmabostian/developer-portfolios     | 27879       | 2026-11-30 | none       | Ref  | Huge unfiltered link list. Discovery input for the portfolio benchmark                               |
| amitozdeol/awesome-dev-websites      | 507         | 2021-09-04 | CC0-1.0    | Low  | Unmaintained since 2021                                                                              |
| Arif-un/awesome-portfolio-websites   | 67          | 2026-11-23 | MIT        | Ref  | Small curated creative list                                                                          |
| topics/portfolio-website             | 30782 repos | n/a        | n/a        | Low  | Dominated by templates (academicpages, al-folio, vCard, developerFolio)                              |
| vercel-labs/web-interface-guidelines | 1290        | 2026-10-05 | MIT        | Ref  | Vercel's interface checklist; useful as a final audit list                                           |
| style-dictionary/style-dictionary    | 4904        | 2026-11-03 | Apache-2.0 | Low  | Token build pipeline; overkill for one site                                                          |
| argyleink/open-props                 | 5592        | 2026-10-11 | MIT        | Ref  | Good easing and size scales to study                                                                 |
| evilmartians/oklch-picker            | 2029        | 2026-11-13 | other      | Ref  | OKLCH tool for the color research                                                                    |
| dequelabs/axe-core                   | 7925        | 2026-11-25 | MPL-2.0    | High | Automated accessibility checks for Phase 6 and 8                                                     |
| GoogleChrome/lighthouse-ci           | 7166        | 2026-11-17 | Apache-2.0 | High | Repeatable Lighthouse budgets for Phase 8                                                            |
| motiondivision/motion                | 35859       | 2026-11-30 | MIT        | Ref  | Only if CSS transitions prove insufficient                                                           |
| radix-ui/primitives                  | 19680       | 2026-10-14 | MIT        | Ref  | Accessible primitives if interactive widgets are needed                                              |
| withastro/astro                      | 64344       | 2026-11-30 | other      | Ref  | See ARCHITECTURE.md                                                                                  |
| emilkowalski/skills                  | 62296       | 2026-12-02 | MIT        | High | Emil Kowalski's motion and interface standards; read 3 December 2026 (PORTFOLIO-RESEARCH.md, 9)      |
| INSANE0777/Awwwards-mcp              | 1077        | 2026-12-02 | MIT        | Ref  | Awwwards references for agents; Awwwards blocked it on 3 December 2026 (PORTFOLIO-RESEARCH.md, 9)    |
| rauno/craft                          | n/a         | n/a        | n/a        | n/a  | Not found (404)                                                                                      |

## 3. Limitations

- LinkedIn could not be read on 30 November 2026 (HTTP 999, its block on automated fetches). The role facts in the verified personal facts table come from a LinkedIn check earlier in this project.
- Stars are a popularity signal only.

## 4. Sources

- https://github.com/radix-ui/colors
- https://github.com/shadcn-ui/ui
- https://github.com/magicuidesign/portfolio
- https://github.com/BunsDev/portfolio-ideas-awesome-list
- https://github.com/Evavic44/portfolio-ideas
- https://github.com/emmabostian/developer-portfolios
- https://github.com/amitozdeol/awesome-dev-websites
- https://github.com/Arif-un/awesome-portfolio-websites
- https://github.com/topics/portfolio-website
- https://github.com/vercel-labs/web-interface-guidelines
- https://github.com/style-dictionary/style-dictionary
- https://github.com/argyleink/open-props
- https://github.com/evilmartians/oklch-picker
- https://github.com/dequelabs/axe-core
- https://github.com/GoogleChrome/lighthouse-ci
- https://github.com/motiondivision/motion
- https://github.com/radix-ui/primitives
- https://github.com/withastro/astro
- https://github.com/emilkowalski/skills
- https://github.com/INSANE0777/Awwwards-mcp
- https://github.com/mdn/browser-compat-data
