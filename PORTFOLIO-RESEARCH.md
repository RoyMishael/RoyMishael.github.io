# Portfolio research

A benchmark of real personal websites and the visual research method behind it (Sections 4 and 5 of the portfolio brief). This file records research only and makes no design decisions. Research date: 30 November 2026; section 9, 3 December 2026.

## 1. Method

1. Long list. 64 personal domains, gathered from the brief, from earlier notes (re-verified) and from gallery and web searches, were fetched over HTTPS. Each check recorded status, final URL, title, generator tag and simple HTML signals (section 2).
2. Galleries. Awwwards, SiteInspire, Godly, Land-book, minimal.gallery, One Page Love, Killer Portfolio, arche.directory, Behance and Dribbble were searched for live personal sites (section 3).
3. Shortlist. Ten sites were chosen on visual quality, originality, credibility, relevance to platform and infrastructure engineering, user experience, technical execution and personal branding (section 4).
4. Inspection. Each shortlisted site was opened in Microsoft Edge through Playwright on one to three pages, at 1440x900 and at a 390x844 mobile viewport. The mobile size was emulated, so the real window never changed size. Scripts read computed styles: colors converted to HEX, loaded font families and how often each is used, heading and body metrics, CSS custom properties, transition and animation durations and easing curves, reduced-motion and color-scheme rules, the heading outline, navigation links, image alt coverage, page height and word count. A hover test (computed styles compared before and after hovering key elements) was prepared, but it needs a visible page, so it could not run; see Capture conditions.
5. Product design systems. linear.app, vercel.com, stripe.com, raycast.com, resend.com, railway.com, apple.com and tailwindcss.com were studied for principles only (section 8).

HEX values appear only where computed styles or CSS variables confirmed them. Descriptions paraphrase; no text, code or imagery from the sites is reproduced.

A dictionary extension installed in the browser injects a small fixed balloon into every page, outside the captured viewport. Its three icons without `alt`, its Helvetica Neue label, its 0.3s transition and its colors (#23527c, #fff8dc, #e0dcbf) were excluded from every count and palette.

Screenshots live in `references/desktop/` and `references/mobile/`. Both folders are excluded from git, and the images are reference material that is never published.

### Capture conditions

Edge reports a page as hidden while its window is minimized or fully covered, and a hidden page does not run entrance animations or reliable hover effects. The plan was a full-motion capture whenever the page was visible, and a reduced-motion fallback once it had stayed hidden for two minutes. The page was visible for one test capture only (Brittany Chiang's home page, saved as `desktop/01-brittanychiang-home-visitor.png`). Sites 01 and 02 then waited two minutes each and fell back, so, as agreed, sites 03 to 10 used the fallback without waiting.

- Fallback captures use reduced-motion emulation, wait for network idle plus a settle delay, and scroll the page once so lazy content loads. Layout, type, color and imagery are reliable.
- Entrance motion and hover behavior are not verified for any site. Transition and animation durations and easing curves still come from computed styles, read without reduced-motion emulation.
- Earlier hidden-window captures of sites 01 to 05 are kept in the `reduced-motion/` subfolders as accessibility notes.

| Site                  | Capture mode                                        | Pages captured at both sizes                          |
| --------------------- | --------------------------------------------------- | ----------------------------------------------------- |
| 01 brittanychiang.com | Fallback, plus one visible capture of the home page | Home, project archive                                 |
| 02 antfu.me           | Fallback                                            | Home, projects, blog index                            |
| 03 joshwcomeau.com    | Fallback                                            | Home, about, flexbox article                          |
| 04 samwho.dev         | Fallback                                            | Home, load-balancing article, post index              |
| 05 ciechanow.ski      | Fallback                                            | Home (latest essay), archives, mechanical watch essay |
| 06 maggieappleton.com | Fallback                                            | Home, garden index, about                             |
| 07 rauno.me           | Fallback                                            | Home, craft, projects                                 |
| 08 emilkowal.ski      | Fallback                                            | Home, toast component article                         |
| 09 hasque.com         | Fallback                                            | Home (single-page site)                               |
| 10 zegzulka.com       | Fallback                                            | Home, Apple case study, CV                            |

### Limitations

- Mobile captures are viewport emulation inside desktop Edge, not a phone; classic scrollbars appear in some captures, and touch was not tested.
- Several full-page mobile captures (6 of 9) are 375px wide rather than 390px, because a classic scrollbar took 15px of the 390px viewport and left 375px for the page. The rauno.me home capture is 2994px wide because that page overflows horizontally.
- Long-list signals are counted in server HTML before JavaScript runs, so client-rendered sites look emptier than they are.
- Scores are design judgments backed by the observations listed, not measurements.
- Earlier notes were treated as leads; only facts re-verified here are used.

## 2. Sites investigated

Sixty-four personal domains were checked on 30 November 2026 with an HTTPS fetch that used a desktop Edge user agent. Each check recorded the status, final URL, title, generator tag and simple signals in the server HTML (image, video and canvas tags, word count). Client-rendered sites can show low numbers because the signals are counted before JavaScript runs. Sites marked "not inspected" were judged on signals and relevance only, and this document makes no visual claims about them.

| Site                  | Category                               | Build signal      | HTML signals                    | Verdict                                                                                               |
| --------------------- | -------------------------------------- | ----------------- | ------------------------------- | ----------------------------------------------------------------------------------------------------- |
| brittanychiang.com    | Software engineering                   | Next.js           | 9 img, 656 words                | Shortlisted (01)                                                                                      |
| antfu.me              | Software engineering, open source      | No generator tag  | 0 img, 229 words                | Shortlisted (02)                                                                                      |
| joshwcomeau.com       | Technical blog, design engineering     | Next.js           | 3 img, 49 svg, 1099 words       | Shortlisted (03)                                                                                      |
| samwho.dev            | Systems and infrastructure writing     | No generator tag  | 9 img, 370 words                | Shortlisted (04)                                                                                      |
| ciechanow.ski         | Systems, technical illustration        | No generator tag  | 13 img, 16748 words             | Shortlisted (05)                                                                                      |
| maggieappleton.com    | Editorial, illustration                | Astro             | 12 img, 64 svg, 643 words       | Shortlisted (06)                                                                                      |
| rauno.me              | Design engineering                     | Next.js           | 0 img, 54 words                 | Shortlisted (07)                                                                                      |
| emilkowal.ski         | Design engineering                     | Next.js           | 0 img, 173 words                | Shortlisted (08)                                                                                      |
| hasque.com            | Product design, creative (Roy pick)    | Hand-built        | 4 img, 5 video, 1 canvas        | Shortlisted (09)                                                                                      |
| zegzulka.com          | Product design, creative (Roy pick)    | Framer            | 11 img, 11 video, 18 words      | Shortlisted (10)                                                                                      |
| mitchellh.com         | Infrastructure                         | Next.js           | 0 img, 161 words                | Not shortlisted: top infrastructure credibility, but a short text-only home, the pattern Roy rejected |
| jvns.ca               | Systems teaching                       | Hugo 0.135.0      | 0 img, 5708 words               | Not shortlisted: long text archive as the home page                                                   |
| brendangregg.com      | Systems performance                    | Vim generator tag | 17 img, 10249 words             | Not shortlisted: dense text home                                                                      |
| jessfraz.com          | Containers, infrastructure             | Hugo 0.58.2       | 1 img, 7339 words               | Not shortlisted: text-heavy blog home                                                                 |
| hillelwayne.com       | Formal methods writing                 | Hugo 0.37.1       | 0 img, 1172 words               | Not shortlisted: text-first                                                                           |
| simonwillison.net     | Engineering blog                       | No generator tag  | 52 img, 2 video, 6406 words     | Not shortlisted: high-volume dense blog                                                               |
| danluu.com            | Systems essays                         | No generator tag  | No title tag, 0 img, 1449 words | Not shortlisted: bare HTML list                                                                       |
| fasterthanli.me       | Systems writing                        | No generator tag  | 10 img, 639 words               | Long list, not inspected                                                                              |
| xeiaso.net            | Infrastructure writing                 | Bot-check page    | Not measurable                  | Not triaged: automated fetch blocked                                                                  |
| charity.wtf           | Observability                          | Substack          | Hosted platform                 | Excluded: now a hosted Substack                                                                       |
| rachelbythebay.com    | Systems writing                        | None              | Timed out                       | Excluded: did not load                                                                                |
| kelseyhightower.com   | Kubernetes                             | None              | DNS failure                     | Excluded: domain does not resolve                                                                     |
| leerob.com            | Software engineering                   | Next.js           | 0 img, 170 words                | Not shortlisted: sparse text page, minimal direction covered by 07 and 08                             |
| lelandjansen.com      | Software engineering, performance      | No generator tag  | 9 img, 185 words                | Long list: case-study model worth reading, not inspected                                              |
| tomweightman.com      | Software engineering                   | Vite              | 12 img, 438 words               | Long list, not inspected                                                                              |
| sindresorhus.com      | Open source, apps                      | SiteKit (Swift)   | 3 img, 1 canvas, 155 words      | Long list, not inspected                                                                              |
| mxstbr.com            | Software engineering                   | Next.js           | 0 img, 188 words                | Not shortlisted: text-first                                                                           |
| kentcdodds.com        | Software engineering, teaching         | Vite              | 18 img, 58 svg, 548 words       | Long list: education business focus                                                                   |
| stefanzweifel.dev     | Software engineering                   | Eleventy v3.1.8   | 9 img, 370 words                | Long list, not inspected                                                                              |
| taniarascia.com       | Software engineering blog              | Gatsby 5.15.0     | 25 img, 554 words               | Long list, not inspected                                                                              |
| paco.me               | Design engineering                     | Next.js           | 0 img, 201 words                | Not shortlisted: overlaps 07 and 08                                                                   |
| shud.in               | Design engineering                     | Next.js           | 0 img, 110 words                | Long list, not inspected                                                                              |
| delba.dev             | Design engineering                     | Next.js           | 1 img, 227 words                | Long list: generic title tag                                                                          |
| jakelazaroff.com      | Design engineering                     | No generator tag  | 2 img, 143 words                | Long list, not inspected                                                                              |
| cassie.codes          | Design engineering, SVG animation      | No generator tag  | 78 words in HTML                | Long list, client-rendered                                                                            |
| ryanmulligan.dev      | Design engineering                     | Eleventy          | 52 img, 49 video                | Long list, not inspected                                                                              |
| wattenberger.com      | Data visualization, design engineering | SvelteKit         | 6 img, 29 video, 35 svg         | Runner-up: color candidate, not inspected for time                                                    |
| olivierlarose.com     | Creative development                   | Astro             | 78 img, 1138 words              | Not shortlisted: creative tutorials, low relevance                                                    |
| bruno-simon.com       | Creative development, WebGL            | Vite              | 1 canvas, 44 img                | Not shortlisted: canvas-driven experience, low relevance for hiring audiences                         |
| jesperlandberg.com    | Creative development (Awwwards)        | Nuxt              | 0 img, 399 words                | Long list, not inspected                                                                              |
| dennissnellenberg.com | Creative development (Awwwards)        | No generator tag  | 4 video, 193 words              | Long list, not inspected                                                                              |
| gianlucagradogna.com  | Multidisciplinary design (Awwwards)    | Nuxt              | 12 words in HTML                | Long list, client-rendered                                                                            |
| lynnandtonic.com      | Creative, personality                  | No generator tag  | 17 words in HTML                | Long list, client-rendered                                                                            |
| seyityilmaz.com       | Product design (Roy pick)              | Webflow           | 38 img, 19 video, 101 words     | Not shortlisted: overlaps 09 and 10; earlier notes not re-verified                                    |
| ethanchng.com         | Product design (Roy pick)              | Framer            | 4 video, 148 words              | Not shortlisted: overlaps 09 and 10; earlier notes not re-verified                                    |
| joseph.cv             | Product design (Roy pick)              | Next.js           | 10 img, 4 video, 251 words      | Not shortlisted: overlaps 09 and 10; earlier notes not re-verified                                    |
| perryw.ca             | Product design (Roy pick)              | Framer            | 42 words                        | Not shortlisted: overlaps 09 and 10; earlier notes not re-verified                                    |
| rocky.framer.website  | Product design (Roy pick)              | Framer            | 25 img, 24 video, 87 words      | Not shortlisted: overlaps 09 and 10; earlier notes not re-verified                                    |
| frankchimero.com      | Editorial, typography                  | No generator tag  | 59 words in HTML                | Long list, not inspected                                                                              |
| robinrendle.com       | Editorial, typography                  | No generator tag  | 78 img, 3580 words              | Long list, not inspected                                                                              |
| aresluna.org          | Editorial, typography                  | No generator tag  | 32 img, 1645 words              | Long list, not inspected                                                                              |
| rsms.me               | Type design                            | No generator tag  | 455 words                       | Long list, not inspected                                                                              |
| jasonsantamaria.com   | Typography, design                     | No generator tag  | 4 img, 541 words                | Long list, not inspected                                                                              |
| overreacted.io        | Editorial technical blog               | Next.js           | 1 img, 825 words                | Not shortlisted: text-first                                                                           |
| paulstamatiou.com     | Design and engineering                 | Vite              | 26 img, 275 words               | Long list, not inspected                                                                              |
| julian.digital        | Editorial                              | WordPress 6.7.12  | 94 words                        | Long list, not inspected                                                                              |
| mattstromawn.com      | Design                                 | No generator tag  | 6 img, 234 words                | Long list, not inspected                                                                              |
| daneden.me            | Design                                 | Astro             | 4 img, 4 video                  | Long list, not inspected                                                                              |
| alexanderobenauer.com | Interface research                     | No generator tag  | 13 img, 1893 words              | Long list, not inspected                                                                              |
| gkoberger.com         | Engineering, founder                   | No generator tag  | 83 img, 16 video                | Long list, not inspected                                                                              |
| sarah.dev             | Engineering leadership                 | Nuxt              | 1 canvas, 170 words             | Long list, not inspected                                                                              |
| nat.org               | Technology leadership                  | No generator tag  | 0 img, 404 words                | Not shortlisted: text-first                                                                           |
| jnnnthnn.com          | Design engineering                     | No generator tag  | 11 words in HTML                | Long list, client-rendered                                                                            |
| chriscoyier.net       | Web development                        | WordPress         | 7 img, 1564 words               | Long list, not inspected                                                                              |

## 3. Gallery sweep

Each gallery was checked with a scripted fetch. Five of them block scripts, so their listings were read through search-engine index snippets, and each person found there was located by name and verified by final URL, HTTP status and title. For those rows the gallery's own outbound link is unverified. None of the sites below were inspected visually.

| Gallery          | Access from a script              | What the listing exposes                                                                             | Live personal sites found (HTTP 200)                                                                                                                    |
| ---------------- | --------------------------------- | ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Awwwards         | Blocked (403)                     | Names, honors and Site of the Day dates through the search index                                     | maxmilkin.com (creative frontend developer), olhalazarieva.com (designer, Site of the Day per the index), pacomepertant.com (motion and sound designer) |
| SiteInspire      | Blocked (429 security checkpoint) | Names in the portfolio collections through the search index                                          | fredericlord.com, artemiilebedev.com, maximiliankaspar.com (name-matched)                                                                               |
| Godly            | Redirects to recent.design        | A server-rendered feed of 40 items with outbound links, no portfolio filter                          | harryjatkins.com (frontend developer, Astro), belenjones.com (creative developer, WebGL), cathydolle.com (interactive designer and frontend developer)  |
| Land-book        | Blocked (403 challenge)           | Names and taglines in the portfolio categories through the search index                              | michaelpumo.com (design engineer), julienpianetti.com, abrarayman.com (name-matched)                                                                    |
| minimal.gallery  | Open                              | Server-rendered cards with tags and outbound links                                                   | mathiasadolfsson.dev (creative engineer), meliketurgut.com (strong personality), kalokyeung.com (designer)                                              |
| One Page Love    | Open                              | Personal, portfolio and resume genres with reviews                                                   | oluwatobisalawu.com (full-stack engineer), dapan.es (programmer, essays, Astro), madebyigor.com (creative developer)                                    |
| Killer Portfolio | Open                              | Showcases by type and by person                                                                      | carlbeaverson.com (web developer, Gatsby), finethought.com.au (creative technologist), mackenziechild.me (designer, developer, illustrator)             |
| arche.directory  | Open                              | 20 personal-portfolio subcategories, including design engineers (11 sites) and developers (22 sites) | unvalley.me (software engineer, open source), jakub.kr (design engineer), lorenzodossi.com (design engineer, motion)                                    |
| Behance          | Blocked (403)                     | Project titles through the search index                                                              | None: results were mostly mockups and case-study images, not live sites                                                                                 |
| Dribbble         | Blocked (bot challenge)           | Shot titles through the search index                                                                 | None: results were mostly portfolio mockup shots, some from agencies                                                                                    |

What the sweep shows:

- Gallery portfolios lean heavily toward creative developers and visual designers, often WebGL or builder-made (three Framer or Webflow finds were set aside). Infrastructure and platform engineers are almost absent, so galleries are a source of craft ideas, not of positioning for Roy.
- arche.directory is the most useful gallery for this brief: its design-engineer and developer categories are curated and directly linkable.
- Behance and Dribbble mostly show mockups, which the brief asks to deprioritize; no live personal site came from them.
- No gallery find was promoted to the shortlist. The shortlist favored sites that could be inspected in depth and that combine engineering credibility with a distinct identity; the gallery finds remain candidates for a later visual pass.

## 4. Shortlist

The ten sites were picked to cover what Roy's site has to do at once: read as credible to engineering managers and recruiters within seconds, show depth to senior engineers, and carry real color and personality. Two of Roy's earlier picks stay in the set so that his own taste is represented.

| #   | Site               | Category                              | Why it made the list                                                                                               |
| --- | ------------------ | ------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| 01  | brittanychiang.com | Software engineering portfolio        | The most familiar credible engineer portfolio: the baseline a new design has to beat, and a warning about sameness |
| 02  | antfu.me           | Open-source engineer                  | Credibility through a dense project roster; generated art and outlined display type add personality without photos |
| 03  | joshwcomeau.com    | Technical blog with a strong identity | The richest personality and interaction craft in the set                                                           |
| 04  | samwho.dev         | Systems and infrastructure writing    | Infrastructure topics explained through playful simulations; the closest topical match to Roy                      |
| 05  | ciechanow.ski      | Systems and technical illustration    | Interactive explanatory illustration as the whole identity, with semantic color                                    |
| 06  | maggieappleton.com | Editorial and illustration            | A warm, illustrated editorial identity with a distinct voice                                                       |
| 07  | rauno.me           | Design engineering                    | Interaction craft through extreme restraint                                                                        |
| 08  | emilkowal.ski      | Design engineering                    | Motion craft inside a calm reading column                                                                          |
| 09  | hasque.com         | Creative product design (Roy pick)    | Atmosphere and an editorial type accent on a hand-built site                                                       |
| 10  | zegzulka.com       | Creative product design (Roy pick)    | A video wall of real work with tactile hover behavior                                                              |

Considered but not shortlisted: mitchellh.com and jvns.ca lead on infrastructure credibility but present as text-first pages, the pattern Roy rejected; wattenberger.com is the runner-up for color and data visualization; leerob.com and paco.me add little beyond 07 and 08.

## 5. Shortlisted sites in depth

Each entry follows the fields of the visual research method. Screenshot paths are relative to `references/`; an entry that starts with a hyphen continues the file name of the first path in the same folder. Colors are computed values, and type sizes are computed at the 1440px viewport unless stated. Motion values come from computed styles; behavior that needs a visible page (entrance sequences, hover, video playback) is marked not verified.

### 01. Brittany Chiang (brittanychiang.com)

- Screenshots: `desktop/01-brittanychiang-home.png`, `-home-full`, `-archive`, `-home-visitor`; `mobile/01-brittanychiang-home.png`, `-home-full`, `-archive`. The desktop home-visitor file is the only capture taken while the page was visible, after its entrance had finished.
- Philosophy: a resume made calm and navigable, one scroll, one accent, every section one click away from the left rail.
- First impression: composed and credible within a second; it reads as a senior frontend engineer before any project is seen.
- Visual identity and palette: navy page #0f172a, slate body text #94a3b8, near-white headings #e2e8f0, muted #64748b, one teal accent #5eead4 with #2dd4bf at 10 percent behind tags, hairlines #e2e8f0 at 10 percent. Every one of these values is a Tailwind default slate or teal step.
- Typography: Inter only (400 to 700); name 48px/700 with -1.2px tracking, role 20px/500, body 16px/24px, small uppercase tracked labels for navigation and dates.
- Layout and composition: two columns at 1440px, a sticky identity rail on the left and a scrolling column of about 607px on the right.
- Hero: name, role and a one-line pitch; no image and no call-to-action button.
- Navigation: section anchors (About, Experience, Projects) whose hairline indicator grows longer and brighter for the active section; social icons pinned to the bottom of the rail; an archive page lists every project as a table.
- Hierarchy, whitespace, density: three text tones carry all hierarchy; spacing is generous; about 540 words on the home page.
- Project presentation: four featured projects with thumbnails, short descriptions, proof points such as GitHub stars and install counts, and tags, then a link to the full archive table; a list of four posts follows.
- Experience presentation: six roles, each with a date column, a title with an external arrow, a short description, optional press or product links and teal technology tags; the list ends with a link to the full resume, and a footer colophon names the design and build tools.
- Personal branding: name-first with no logo; personality lives in the about copy (hobbies, a game reference), not in the visuals.
- Motion (computed): 150ms cubic-bezier(0.4, 0, 0.2, 1) on about 100 elements, plus 75ms and 300ms variants; reduced-motion rules present. Content is revealed on load: the h1 stayed at opacity 0 while the page was hidden and reached full opacity in the visible capture. Root properties `--x` and `--y` point to a cursor-following glow; hover behavior was not verified.
- Mobile: single column; socials move under the pitch; the section nav disappears and uppercase section labels act as sticky headers; no horizontal overflow.
- Accessibility: skip link to the content and `lang` set; all 9 images on the home page have an `alt` attribute (the archive page has no images).
- Strengths: instant scan path, strong credibility, disciplined restraint, excellent experience entries.
- Weaknesses: near-monochrome and imagery-free first screen; the layout and palette are widely reused (her earlier open-source site repository, bchiang7/v4, had 8295 stars and 4180 forks on GitHub on 30 November 2026), so it no longer feels distinctive.
- Distinctive characteristics: the active-section hairline indicator; tags as the only accent fills.
- Ideas for Roy: the experience-entry anatomy (date column, outcome-led description, tags); a sticky rail with section anchors for long pages; a three-tone text hierarchy.
- Ideas to avoid: the navy and teal default palette and the split layout as a whole, which echoes the sterile split layout Roy already rejected.

### 02. Anthony Fu (antfu.me)

- Screenshots: `desktop/02-antfu-home.png`, `-home-full`, `-projects`, `-posts`; `mobile/02-antfu-home.png`, `-home-full`, `-projects`, `-posts`.
- Philosophy: a personal index for a prolific open-source maintainer; content first, with decoration that is generated rather than drawn.
- First impression: quiet and literate; credibility arrives through the density of real project names.
- Visual identity and palette: white page, black title #000000, gray text #374151 and #555555, muted #888888, hairlines #e5e7eb. There is no brand accent; color comes only from project logos inside chips. Dark mode follows a toggle and the OS preference.
- Typography: Inter for interface and prose (the title is 36px), Roboto Condensed for the project chips, DM Mono for the email address, an italic serif for the podcast title.
- Layout and composition: a centered column of about 650px; the projects page widens to a three-column grid.
- Hero: the name and a one-line introduction, then labelled rows of logo chips (working at, creator of, recent work, core team of, maintaining) that do the job of a CV.
- Navigation: text links (Blog, Projects, Talks, Sponsors) plus six icon-only links and a theme toggle; a handwritten signature logo at top left.
- Hierarchy, whitespace, density: a short home page (about 200 words, 1261px); a long projects page (8060px) that uses giant outlined section titles for wayfinding; the blog groups posts under giant outlined year numbers and lists each post with its date and, for most posts, a reading time.
- Project presentation: grouped by theme (current focus, ecosystems), each with an icon, a name and a one-line description; no case studies.
- Experience presentation: no CV; affiliations appear as chips in the hero rows.
- Personal branding: a handwritten signature logo, a faint dot-grid backdrop (the page has one canvas element), and outlined display type for section titles and years.
- Motion (computed): a 1s slide-enter keyframe on every content block (15 on the home page, 65 on the posts page); link underlines 0.3s ease-in-out; icon opacity 0.2s; a 10s grow animation on the backdrop; reduced-motion rules present. The entrance sequence and hover behavior were not verified (fallback capture).
- Mobile: the text nav collapses into an icon row, chips wrap cleanly, the dot grid shows behind the text, no overflow; the projects page reaches 15172px.
- Accessibility: the posts page has no h1; icon-only links depend on accessible names that were not checked; the pages use no img elements.
- Strengths: credibility through specifics; outlined giant section titles; generated art adds personality without stock imagery.
- Weaknesses: almost no color; icon-only navigation hides meaning; long flat lists.
- Distinctive characteristics: relationship-labelled chip rows; outlined display text as section markers.
- Ideas for Roy: group work by domain (GitOps, observability, platform tooling) with one-line outcomes; a generative, data-driven background motif instead of illustration; labelled affiliation rows; large outlined year numbers to pace a writing archive.
- Ideas to avoid: a palette with no accent; unlabelled icon navigation.

### 03. Josh W. Comeau (joshwcomeau.com)

- Screenshots: `desktop/03-joshwcomeau-home.png`, `-home-full`, `-about`, `-article`; `mobile/03-joshwcomeau-home.png`, `-home-full`, `-about`, `-article`.
- Philosophy: learning should feel joyful, so every surface behaves like a small toy.
- First impression: warm, playful and unmistakably personal; the strongest personality in the set.
- Visual identity and palette: sky blue top #a0d4ee with layered clouds, ink #0a0c10, logo and links #4242fa, uppercase section labels #e60067, light blue pills #b1dff6, cream callouts #fff5cc, selection #ffec8f, a dark about page #0d0f12. Some tokens are authored in OKLCH; light and dark modes switch through a data attribute.
- Typography: Wotfard (a custom geometric sans) everywhere, Cartograph CF for code, Sriracha handwriting for annotations; section labels are 16px uppercase with 2px tracking.
- Layout and composition: two columns on the home page (articles about 627px, a sidebar with categories and popular posts); articles use a reading column with a sticky table of contents.
- Hero: an illustrated sky, a dashed rainbow arc and a 3D avatar; on capture day a seasonal sale card filled the hero.
- Navigation: text nav (Categories, Courses, Goodies, About) plus search, sound, theme and RSS icons; a hamburger menu on mobile.
- Hierarchy, whitespace, density: colored uppercase labels anchor each section; density is high but rhythmic.
- Project presentation: courses and articles instead of projects; categories as pills; a popular list with arrow bullets.
- Experience presentation: a narrative about page with a dark header, a cut-out photo of him speaking and a short career summary, followed by small cards (a map, a flag, his name's pronunciation with audio); not a CV.
- Personal branding: a logo with a playful glyph, a mascot, sound effects and handwritten hints.
- Motion (computed): a springy duration token of 833ms; a 0.5s pop keyframe with an overshooting cubic-bezier(0.07, 0.7, 0.35, 1.35); opacity fades of 125ms to 200ms; reduced-motion rules present. Entrance and hover behavior were not verified (fallback capture).
- Mobile: hamburger menu, full-width cards, no overflow; long articles reach 46589px at 390px.
- Accessibility: a visually hidden descriptive h1, reduced motion honored, a sound toggle (its default state was not verified); all 5 home images have an `alt` attribute.
- Strengths: interactive teaching, craft in every detail, a memorable identity.
- Weaknesses: promotions take over the home page on sale days; many competing hues; the tone is too whimsical for an infrastructure hiring audience.
- Distinctive characteristics: draggable demos annotated with handwriting and drawn arrows; sound design.
- Ideas for Roy: one interactive explainer per case study (for example a draggable rollout or reconciliation diagram); one springy easing reserved for small elements.
- Ideas to avoid: mascot and clouds, a multi-hue palette, promotional banners, sound.

### 04. samwho (samwho.dev)

- Screenshots: `desktop/04-samwho-home.png`, `-home-full`, `-article`, `-blog`; `mobile/04-samwho-home.png`, `-home-full`, `-article`, `-blog`.
- Philosophy: explain hard systems ideas by letting readers watch them run and poke at them; the site is only a frame for the essays.
- First impression: friendly and handmade; an illustrated keycap logo signals a builder before any text is read.
- Visual identity and palette: white page, deep navy ink #000038 instead of black, links #0072b2 and an orange accent #e69f00 (both values belong to the Okabe-Ito colorblind-safe palette), dark navy surfaces #010031 and #01006a; color tokens are OKLCH ramps.
- Typography: no web fonts are downloaded; a humanist system stack led by Seravek sets body text at 18.67px/28px, and an old-style serif stack led by Iowan Old Style sets headings at 700 (home h1 32px, article h1 48px).
- Layout and composition: one centered column (about 750px for reading) with full-width visualization bands breaking out of it.
- Hero: the keycap logo, a row of icon-and-label links, a short serif greeting, a playful personal bio and a portrait, then the essay list.
- Navigation: a centered row of five labelled links (Posts, RSS, Twitter, GitHub, Bluesky); articles have a slim header with a mini logo and a light and dark segmented toggle; the post index adds a search field and groups essays by year, separated by wavy hand-drawn rules.
- Hierarchy, whitespace, density: serif headings over a sans body; a very sparse home page (about 320 words); long, well-paced essays (load balancing: about 2500 words, 17552px).
- Project presentation: the essays are the projects, each titled by the concept it explains (load balancing, queueing, retries, hashing, Bloom filters and more).
- Experience presentation: none on the site; credibility comes from the depth of the explanations.
- Personal branding: the keycap logo, a warm and funny voice, the portrait.
- Motion (computed): tooltips and popovers at 160ms cubic-bezier(0.23, 1, 0.32, 1); a stroke-drawing keyframe; reduced-motion rules present. The simulations were seen only as still frames; their animation, the entrance and hover behavior were not verified (fallback capture).
- Mobile: the link row wraps onto two lines, the logo scales down, article titles stay 48px, no overflow.
- Accessibility: skip link present, `lang` set, accent values from a colorblind-safe set; all 9 home images have an `alt` attribute.
- Strengths: the closest topical match to Roy's work, told visually; zero font payload; a memorable logo.
- Weaknesses: the home page is a flat list with no hierarchy among essays; no professional context (roles, scope, impact) for recruiters.
- Distinctive characteristics: simulation bands at the top of articles; the keycap logo.
- Ideas for Roy: explain one platform idea per case study with a small simulation (for example canary analysis or a reconciliation loop); colorblind-safe accent pairs; system font stacks where speed matters.
- Ideas to avoid: a home page that is only an essay list; relying on a simulation alone (pair each with a static diagram and a one-line conclusion).

### 05. Bartosz Ciechanowski (ciechanow.ski)

- Screenshots: `desktop/05-ciechanowski-home.png`, `-archives`, `-article`; `mobile/05-ciechanowski-home.png`, `-archives`, `-article`. The home page is too tall for a full-page capture (106928px on desktop).
- Philosophy: the explanation is the product, and every concept gets a model the reader can manipulate.
- First impression: a plain blog frame that turns into a planetarium a few hundred pixels down.
- Visual identity and palette: a blue header band (computed #2052bb on the archives page) with the name in large white type; a light gray page #f8f8f8 with prose #444444 and titles #535353. Color is reserved for the demos: on the Moon essay the most frequent saturated text colors are #efc540, #31c0b1 and #0181eb (143, 97 and 84 elements), and the watch essay uses six hues (#4590ce, #d3a832, #e75b55, #6d9c37, #4bafa7, #ab70b6). The watch essay's 156 paragraphs contain no colored spans, so these colors belong to figure labels and controls rather than to the running prose.
- Typography: IBM Plex Sans for prose at 19.2px/30.72px; Inter variable at 600 for titles (38.4px).
- Layout and composition: a reading column of about 700px; demos sit inline, and some sections switch to full-bleed black for space scenes.
- Hero: the latest essay itself (date, title, opening paragraphs); the home page is the whole essay (106928px, about 16000 words, 120 canvases).
- Navigation: Blog and Archives links plus icon links in the header band, without nav or header elements in the markup; the archives page lists titles by year with short dates.
- Hierarchy, whitespace, density: every section heading is an h1, so the hierarchy is visual only; whitespace is calm; density is extreme but paced by demos.
- Project presentation: each essay is a project, and the archive is the portfolio.
- Experience presentation: none.
- Personal branding: the name as a wordmark on blue; the essays carry the brand.
- Motion (computed): controls change color at 150ms ease and backgrounds at 100ms linear; a 2s flicker keyframe runs on 92 elements in the watch essay; no reduced-motion rules found. Demo interaction, entrance and hover behavior were not tested (fallback capture).
- Mobile: the name wraps onto two lines, links and icons stay in one row, titles stay 38.4px, no overflow; the demos sit below the first screen, and touch interaction was not tested.
- Accessibility: several h1 elements per page, most images without `alt` (10 of 13 on the home page, all 13 on the watch essay), no `lang` on the archives page, no reduced-motion handling.
- Strengths: unmatched technical illustration; color reserved for meaning inside the demos; credibility through rigor.
- Weaknesses: the home page is one enormous essay; minimal wayfinding; accessibility gaps.
- Distinctive characteristics: a neutral reading frame that hands all color to the demos; full-bleed scene changes.
- Ideas for Roy: semantic color inside diagrams, one hue per concept (cluster, controller, rollout stage) repeated in labels and legends; one signature interactive diagram per case study; a neutral page so diagrams carry the color.
- Ideas to avoid: an essay as the home page; missing heading structure and alt text.

### 06. Maggie Appleton (maggieappleton.com)

- Screenshots: `desktop/06-maggieappleton-home.png`, `-home-full`, `-garden`, `-about`; `mobile/06-maggieappleton-home.png`, `-home-full`, `-garden`, `-about`.
- Philosophy: work is presented as a tended, growing collection rather than a finished showcase; the site calls itself a digital garden.
- First impression: warm, literate and assured; it reads like a well-made magazine first and a portfolio second.
- Visual identity and palette: cream page #f6f5f1 with lighter cream cards #fcfbf7, warm near-black ink #353534, warm grays #4a4a46, #73706d and #8e8f94, hairlines #e6e3e1. One deep crimson accent #5f023e marks links (#960462 on the about page), and teal appears in the leaf logo and in the garden item count (computed #04a5bb, the sea blue token). The token set also holds purple, salmon and gold steps for illustration. Most color in the captures comes from illustrated covers and the portrait.
- Typography: Canela Deck for display, Canela Text for long-form serif text and Lato for interface text. The home headline is 81.8px/400 at 1440px, with the first name set heavier, and scales to 47.6px at 390px; the garden subtitle uses a hairline weight (100); the subline is Lato 28.6px/300. Small uppercase tracked eyebrows (About, A little context) label sections.
- Layout and composition: left-aligned and asymmetric, with a wide empty right side on the home page; the about page pairs a serif text column with a portrait on the right; the garden index is a three-column masonry of cover cards and text entries.
- Hero: one large serif sentence that says what she makes and about which three subjects, then a two-line subline with her role and current team; no buttons. Below it come a one-line definition of a digital garden and the content types in two columns.
- Navigation: the monogram on the left; The Garden (a dropdown listing eight content types, each with a one-line description), Now and About on the right; a hamburger menu on mobile.
- Hierarchy, whitespace, density: hierarchy comes from scale and weight contrast inside one serif family; the home and about pages are airy; the garden index is dense but organized by filters.
- Project presentation: the garden index shows an item count (168), a row of topic filters, growth-stage and type filters, and cards with a cover, a type (talk, note, essay), a venue or location and a relative age.
- Experience presentation: a narrative about page under a small context label, with a portrait; no CV timeline in the captured screens.
- Personal branding: an M monogram framed by leaves, the garden metaphor carried into growth stages and sprout icons, and her own illustration style.
- Motion (computed): the dominant transition is transform 240ms on cubic-bezier(0.34, 1.36, 0.64, 1), a small overshoot spring, on more than 200 garden elements; color 180ms ease; a 260ms cascade-in on cubic-bezier(0.23, 1, 0.32, 1); page fade-out and fade-in keyframes; keyframes named for leaf sway and breathing, matching the leaf logo; reduced-motion rules present. Entrance and hover behavior were not verified (fallback capture).
- Mobile: hamburger menu; the headline still dominates the first screen; filters stack as dropdowns and cards become one column; no horizontal overflow; the garden page reaches 41443px.
- Accessibility: `lang` set; light and dark schemes; all 12 home images have an `alt` attribute; the menu's eight h3 headings come before the page h1 in the DOM, and there is no skip link.
- Strengths: the most distinctive identity in the set that still feels credible; one metaphor drives naming, icons and structure; warmth without loudness.
- Weaknesses: the garden index becomes very long on mobile; heading order is out of sequence; the metaphor is hers and would read as borrowed.
- Distinctive characteristics: maturity labels on content (growth stages), the count above the index title, a serif display face at very large size.
- Ideas for Roy: one working metaphor from his own field that shapes labels and structure (for example rollout stages such as draft, canary and stable for notes and designs); a warm tinted neutral page with one deep accent; a writing index with counts and filters.
- Ideas to avoid: the garden metaphor itself, illustration-heavy covers he cannot sustain, and three type families where two would do.

### 07. Rauno Freiberg (rauno.me)

- Screenshots: `desktop/07-rauno-home.png`, `-home-full`, `-craft`, `-projects`; `mobile/07-rauno-home.png`, `-home-full`, `-craft`, `-projects`.
- Philosophy: the site is itself an interaction piece; words are kept to a minimum and the work is shown as artifacts.
- First impression: graphic and striking (a white card on gray, an electric yellow disc, a large sans sentence); memorable, but it takes a moment to see where to go.
- Visual identity and palette: light gray page #ededed on the home page and #fcfcfc elsewhere, ink #171717 and #000000, grays #6f6f6f and #8f8f8f, white cards, and one loud accent: electric yellow #ffff02 for the home disc and the current-page marker.
- Typography: one custom grotesque (served under the family name X, weights 400 and 500) with a system fallback. The intro sentence is 32px/500 with staggered indents; letterforms are also used as graphics (a DD heading computed at 720px, an Email link at 85px). Labels on the craft and projects pages are small (the theme defines 10px and 12px steps).
- Layout and composition: the home page is a row of large cards that continues past the right edge (the next card shows a giant black letterform for Devouring Details); craft is a three-column grid of gray cards; projects is a single centered list of names and years joined by hairlines.
- Hero: a white card with one sentence (name, origin, role and the two places he works with) overlapped by a large yellow disc with a small crosshair.
- Navigation: no text menu; a thin strip of small outlined rectangles and ticks at the top acts as a map of the site, with the current page filled in yellow. The home strip also holds Craft and Projects entries (present as headings in the DOM).
- Hierarchy, whitespace, density: almost no copy (26 words on the home page, 9 on projects); hierarchy comes from scale and the one accent; whitespace is generous except in the craft grid.
- Project presentation: craft cards carry a title, a month and year, and a video or image demo (posters, a submit button, an agent input, a combobox, sticker art), many with a View Production or Read Essay button; the projects page lists work from 2020 to 2026 as plain rows.
- Experience presentation: only the intro sentence; credibility comes from the named employers and the work itself.
- Personal branding: the yellow disc and crosshair, oversized letterforms and the minimap strip.
- Motion (computed): opacity 150ms ease-in-out, background, border and opacity 200ms ease-in-out, a 350ms fade keyframe on seven home elements, craft cards at 200ms ease; no prefers-reduced-motion rules found. Entrance, hover and video behavior were not verified (fallback capture).
- Mobile: the minimap stays on top; the intro card shrinks into the lower half of the first screen under a large empty gray area; the document overflows horizontally at 390px; craft becomes one column (21231px) and projects one list.
- Accessibility: no nav landmark or text menu; the craft page has no headings and 68 of its 81 images lack `alt`; no reduced-motion rules; `lang` set.
- Strengths: an unmistakable signature from very few elements; work shown as artifacts instead of descriptions; restraint that makes one accent loud.
- Weaknesses: abstract navigation, tiny labels and almost no context for a recruiter; horizontal overflow on mobile; accessibility gaps.
- Distinctive characteristics: the minimap navigation, type used as image, a single electric accent.
- Ideas for Roy: one bold, unexpected accent used sparingly; show artifacts (short recordings of tools, diagrams) with a title and date rather than long descriptions; a compact name and year list for the long tail of work.
- Ideas to avoid: abstract or icon-only navigation, near-empty home copy, tiny labels, missing headings and alt text.

### 08. Emil Kowalski (emilkowal.ski)

- Screenshots: `desktop/08-emilkowalski-home.png`, `-home-full`, `-article`; `mobile/08-emilkowalski-home.png`, `-home-full`, `-article`.
- Philosophy: quiet text on a quiet page, so that the craft shows in the components and demos rather than in decoration.
- First impression: calm and almost austere; confident, but on first view nothing signals what is special.
- Visual identity and palette: warm off-white page #fdfdfc, surface #f9f9f8, warm near-black text #21201c, secondary #63635e, hairlines #e9e9e7. A brand token defines a warm yellow #fad657 and code uses a light syntax theme (strings #23863a, keywords #d63848, functions #7142c2); neither appears in the first screen of either page.
- Typography: one variable sans (served as Sans; 400, 500 and 550 in use) at 14px for almost all text, the name at 16px/500, monospace for code and a serif inside articles. Article section headings are 16px at 550, so hierarchy relies on weight and spacing rather than size.
- Layout and composition: one centered column about 644px wide, with left-aligned text and wide empty margins.
- Hero: the name and the title Design Engineer, then a short Today note on his current status and past teams; no headline, image or button.
- Navigation: only the name, which links home; the home page is organized as labelled lists (Today, Projects, Writing).
- Hierarchy, whitespace, density: small type and very generous spacing; the home page is about 140 words and 1854px tall.
- Project presentation: four projects, each a name and a one-line description (aiforui.dev, Sonner, animations.dev, Vaul); depth lives in the articles: the toast article opens with the library's weekly download figure and embeds a live demo of stacked toasts on a soft lavender gradient.
- Experience presentation: one sentence naming previous employers; no timeline.
- Personal branding: the work itself (widely used open-source components and a course), not visual marks.
- Motion (computed): the home page declares no transitions; articles use 150ms on cubic-bezier(0.4, 0, 0.2, 1) for opacity and color, 400ms ease for transform and opacity, and popover enter and exit keyframes; reduced-motion rules present. Demo behavior, entrance and hover were not verified (fallback capture).
- Mobile: the same single column with comfortable margins; a menu button appears on articles; no overflow; the home page is 1641px.
- Accessibility: `lang` set, reduced motion and color scheme handled; neither page has an h1 (article sections start at h2), and the article shows no title in its first screen.
- Strengths: proof through shipped, widely used components; a noise-free reading experience; demos inside the writing.
- Weaknesses: so restrained that there is no visual identity on first view; 14px text throughout; weak heading structure.
- Distinctive characteristics: a portfolio that is essentially a list, made credible by what is on it; live component demos inside articles.
- Ideas for Roy: embed small live or recorded demos in case studies; keep reading columns narrow and calm; open each write-up with a concrete, verified outcome.
- Ideas to avoid: an identity-free first screen, 14px body text and missing h1 headings.

### 09. hasque.com

- Screenshots: `desktop/09-hasque-home.png`, `-home-full`; `mobile/09-hasque-home.png`, `-home-full`.
- Philosophy: one scrolling page where shipped products and small experiments carry the story, framed by atmosphere rather than explanation.
- First impression: cinematic and personal: a near-black page with film grain, a very large headline with one italic word, and a product video playing inside a phone frame.
- Visual identity and palette: near-black page #0d0d0d, white text #ffffff, grays #535355 and #7c7c83, dark cards #202121. Saturated color is confined to the project cards, each with its own stage: blue-violet #403dff, periwinkle #5078f3 and yellow #ffe500 as solid fills, plus a warm gradient on the first card.
- Typography: PP Mori (SemiBold for the 106px headline with a 124px line height, Regular for labels and captions) with PP Editorial New Italic as a second voice, used for one word in the headline and for the whole experiments list in large lowercase italics with italic numbers.
- Layout and composition: a full-bleed first screen (headline top left, phone video right, two facts bottom left), a two-row grid of project cards whose sizes alternate (small then large, large then small), and a numbered list.
- Hero: one sentence about the kind of product he enjoys making, a live product video in a phone frame, and two facts with small icons (recent experience as a startup cofounder, with its funding, and location).
- Navigation: none; the site is a single scroll with no menu.
- Hierarchy, whitespace, density: the headline dominates; captions are small and gray; generous dark space separates sections; the page has about 67 words.
- Project presentation: four large cards, each a colored stage holding a product screen, captioned with the product name and a one-line outcome (for example a fundraise or monthly page views); then eight experiments numbered from 08 down to 01, separated by hairlines.
- Experience presentation: the recent-experience fact and the card captions; no CV or timeline.
- Personal branding: the grain, the italic serif voice and the descending experiments list; the title tag is two emoji, and no name appears in the first screen.
- Motion (computed): a 3s blur-to-sharp entrance (fadeInBlur, ease-in-out), a 5s noise animation on a canvas for the grain, 1.5s reveals on cubic-bezier(0.87, 0.14, 0.22, 0.9) for opacity, transform and filter, 450ms ease-in-out elsewhere and a slideUpBounce keyframe; no prefers-reduced-motion rules. Entrance, scroll reveals and hover behavior were not verified (fallback capture).
- Mobile: the headline wraps to two lines at 44px and keeps the italic word; the facts stack below it, followed by the phone video; no overflow; 5531px tall.
- Accessibility: `lang` set; no navigation, no meta description and an emoji-only title; the two img elements lack `alt`; long blur and grain animations ignore reduced-motion preferences.
- Strengths: the strongest atmosphere in the set from a small hand-built page; outcome captions with real figures; an experiments list that adds personality without clutter.
- Weaknesses: no name or navigation up front; a dark, grainy mood that reads as a product designer's reel; motion and accessibility basics missing.
- Distinctive characteristics: one italic serif word as the hero accent, a color stage per project, and a descending numbered experiments list.
- Ideas for Roy: a color stage per case study drawn from one shared palette; captions that pair a project name with one verified outcome; a numbered list for experiments and side projects; one expressive type voice used sparingly.
- Ideas to avoid: hiding who he is, grain and long blur entrances without a reduced-motion path, and a cinematic dark mood that suits a product reel more than an engineering portfolio.

### 10. Jakub Zeg (zegzulka.com)

- Screenshots: `desktop/10-zegzulka-home.png`, `-home-full`, `-apple`, `-cv`; `mobile/10-zegzulka-home.png`, `-home-full`, `-apple`, `-cv`.
- Philosophy: the work is the interface: a wall of images and videos with almost no words, with the context one click deeper.
- First impression: polished and confident; brand logos and product photography establish credibility at once, but nothing says who he is or what he does.
- Visual identity and palette: white page #ffffff, light gray tiles #f6f6f6, black text #000000 and white labels over media; no accent of its own, so all color comes from the work (a blue poster, a yellow tile, pixel art, product photos).
- Typography: Inter Display only, used small: a 16px name label with 0.7px tracking; case pages use a 44px/400 headline with -0.4px tracking (32px on mobile).
- Layout and composition: a three-column grid of equal-width tiles with small gaps and mixed heights; case pages open with tall white space, a metadata row and a wide gray media panel.
- Hero: none; the grid starts right under a thin top bar.
- Navigation: a thin top bar with the name on the left, Work and Play left of center and Info and Résumé on the right; case pages add a back arrow; a minimal footer holds a contact link.
- Hierarchy, whitespace, density: on the home page hierarchy comes only from tile size and position; the page has two words of text and 11 videos and 11 images at load (3630px).
- Project presentation: uncaptioned tiles mixing brand logos, product photography, interface recordings, sketches and posters; the Apple case page names the company, team, disciplines (AI, MR, 3D) and year in one metadata row, then gives a headline and a short paragraph.
- Experience presentation: employer logos on the wall, the case pages and a résumé shown as an embedded PDF.
- Personal branding: the curation and the shortened name; no logo or accent.
- Motion (computed): tiles scale over 350ms on cubic-bezier(0.34, 1.3, 0.64, 1), a slight overshoot; no keyframes; no prefers-reduced-motion rules. Hover and press behavior and video playback were not verified (fallback capture).
- Mobile: the top bar fits one line, tiles stack in one column and the case headline drops to 32px; no overflow; the home page is 7712px tall; the PDF CV is hard to read at 390px.
- Accessibility: all images have an `alt` attribute; the home page has no headings; the CV page is a PDF embed without `lang`.
- Strengths: instant credibility through recognizable work; a gallery that rewards browsing; a precise, springy tile response in the computed styles.
- Weaknesses: no statement of role or focus; uncaptioned tiles leave visitors guessing; a PDF-only CV.
- Distinctive characteristics: a wall of logos and artifacts as the entire home page; a one-line metadata row per case.
- Ideas for Roy: a compact metadata row per case study (organization, team, disciplines, year); a subtle press scale with a slight overshoot on cards; real artifacts (recordings, diagrams) shown large.
- Ideas to avoid: a wordless home page, uncaptioned tiles, employer logos as decoration (which raises trademark and confidentiality questions for an employee) and a PDF-only CV.

## 6. Benchmarking matrix

Scores run from 1 (poor) to 10 (best in class). They are design judgments based on the captures and computed data in section 5, not measurements. Relevance means relevance to the portfolio of a platform and infrastructure engineer. Interaction design scores are provisional: no hover or entrance behavior could be observed, so they rest on computed motion values and visible interactive components.

Columns: Visual = visual quality; Originality = originality; Credibility = professional credibility; Typography = typography; Color = color harmony; UX and nav = UX and navigation; Storytelling = project storytelling; Responsive = responsiveness; Interaction = interaction design; Relevance = relevance to Roy.

| Site                  | Visual | Originality | Credibility | Typography | Color | UX and nav | Storytelling | Responsive | Interaction | Relevance | Average |
| --------------------- | -----: | ----------: | ----------: | ---------: | ----: | ---------: | -----------: | ---------: | ----------: | --------: | ------: |
| 01 brittanychiang.com | 7      | 4           | 9           | 6          | 6     | 9          | 6            | 8          | 6           | 7         | 6.8     |
| 02 antfu.me           | 6      | 7           | 9           | 7          | 5     | 7          | 5            | 7          | 6           | 8         | 6.7     |
| 03 joshwcomeau.com    | 9      | 9           | 8           | 8          | 7     | 8          | 8            | 8          | 8           | 5         | 7.8     |
| 04 samwho.dev         | 7      | 8           | 8           | 7          | 7     | 7          | 8            | 8          | 8           | 9         | 7.7     |
| 05 ciechanow.ski      | 8      | 9           | 9           | 7          | 8     | 5          | 9            | 7          | 8           | 7         | 7.7     |
| 06 maggieappleton.com | 9      | 9           | 8           | 9          | 9     | 8          | 8            | 8          | 7           | 6         | 8.1     |
| 07 rauno.me           | 9      | 10          | 7           | 8          | 8     | 4          | 5            | 5          | 7           | 4         | 6.7     |
| 08 emilkowal.ski      | 6      | 4           | 8           | 6          | 6     | 7          | 7            | 8          | 7           | 6         | 6.5     |
| 09 hasque.com         | 9      | 8           | 7           | 9          | 8     | 5          | 7            | 7          | 7           | 5         | 7.2     |
| 10 zegzulka.com       | 8      | 6           | 9           | 6          | 7     | 6          | 5            | 7          | 6           | 4         | 6.4     |
| Criterion average     | 7.8    | 7.4         | 8.2         | 7.3        | 7.1   | 6.6        | 6.8          | 7.3        | 7.0         | 6.1       | 7.2     |

Ranked by average: maggieappleton.com (8.1), joshwcomeau.com (7.8), samwho.dev (7.7), ciechanow.ski (7.7), hasque.com (7.2), brittanychiang.com (6.8), antfu.me (6.7), rauno.me (6.7), emilkowal.ski (6.5), zegzulka.com (6.4).
The weakest craft criteria across the set are UX and navigation (6.6) and project storytelling (6.8), which is where a new portfolio can most easily stand out.

### Score evidence

- 01 brittanychiang.com: Credibility 9 and UX 9 from six outcome-led roles with tags, a section rail with an active indicator and a full archive table; originality 4 and color 6 because the slate and teal palette is a Tailwind default and an earlier open-source version of the layout has 4180 forks; storytelling 6 for four projects with proof points but no case studies; interaction 6 for 150ms color transitions, with the cursor glow not verified.
- 02 antfu.me: Credibility 9 from labelled rows of real projects and core-team roles; originality 7 and typography 7 from a handwritten logo and giant outlined section titles and years; color 5 because there is no accent at all; storytelling 5 for one-line descriptions only; responsive 7 for a clean reflow with icon-only navigation on mobile.
- 03 joshwcomeau.com: Visual 9 and originality 9 from an illustrated sky, 3D lettering, a mascot, handwritten annotations and sound; color 7 for a cohesive but many-hued palette; storytelling 8 and interaction 8 from draggable demos with sliders inside articles (behavior not tested); relevance 5 for a front-end teaching business with a whimsical tone.
- 04 samwho.dev: Relevance 9 because load balancing, queueing, retries and hashing are explained visually; originality 8 from the keycap logo and simulation bands; storytelling 8 for one concept per essay, ending in a playground; UX 7 for labelled links and a searchable year index but a flat home list; credibility 8 for depth without roles or impact for recruiters.
- 05 ciechanow.ski: Originality 9 and storytelling 9 from interactive explanatory demos (120 canvases in the Moon essay); color 8 for a neutral frame that hands color to the demos; UX 5 for an essay as the home page, several h1 elements and little wayfinding; responsive 7 for a clean reflow with the demos below the first screen and touch not tested.
- 06 maggieappleton.com: Typography 9 and color 9 from Canela display at 81.8px with fluid scaling, and cream and warm grays with a crimson accent and teal; originality 9 because the garden metaphor drives growth stages, icons and structure; UX 8 for a described menu and filters, with headings out of order; relevance 6 for design and anthropology topics with highly transferable editorial patterns.
- 07 rauno.me: Originality 10 and visual 9 from minimap navigation, a yellow disc and letterforms used as graphics; UX 4 for no text menu and abstract navigation; responsive 5 for horizontal overflow at 390px; storytelling 5 for artifacts with dates but no narrative; relevance 4 for interaction craft with little context for engineering recruiters.
- 08 emilkowal.ski: Credibility 8 from widely used components and named past employers; originality 4 and visual 6 for a small-text list on off-white with no visual identity; storytelling 7 because articles open with an outcome and embed live demos; typography 6 for 14px nearly everywhere and weight-only hierarchy.
- 09 hasque.com: Visual 9 and typography 9 from film grain, PP Mori with an Editorial New italic accent and a color stage per project; UX 5 for no navigation or name in the first screen; storytelling 7 for outcome captions with figures but no deeper case studies; interaction 7 for a declared blur entrance and reveals (not verified) with no reduced-motion rules.
- 10 zegzulka.com: Credibility 9 from recognizable employers and products with case metadata rows; storytelling 5 for uncaptioned tiles and short case pages; typography 6 for small Inter Display with little expression; relevance 4 for product design with few engineering cues.

## 7. Observations and transferable principles

### What separates the strongest sites

- One idea, applied everywhere. The strongest sites commit to a single concept and carry it into naming, navigation and small details: the garden at maggieappleton.com (growth stages, sprout icons, a leaf logo), the keycap logo at samwho.dev, the yellow disc and minimap at rauno.me, the italic word and film grain at hasque.com. Weaker sites assemble familiar components without a governing idea.
- Proof is shown, not claimed. Demos inside the writing (joshwcomeau.com, ciechanow.ski, samwho.dev, emilkowal.ski), real artifacts (rauno.me, zegzulka.com), outcome captions with figures (hasque.com), labelled affiliation rows (antfu.me) and outcome-led experience entries (brittanychiang.com) replace adjectives with evidence.
- Color is scarce and owned. The most harmonious palettes are a tinted neutral plus one accent the site owns (crimson on cream, electric yellow on gray, teal on navy), or a neutral frame that gives color to the work (ciechanow.ski, zegzulka.com, the colored project stages at hasque.com). The many-hue palette at joshwcomeau.com feels joyful but not senior.
- Personality lives in type and framing, credibility in content. The sites that score well on both put personality into a display face, a logo or illustration, and keep the content specific. The plainest sites (emilkowal.ski, zegzulka.com) rely on one small sans and lose their identity on first view.
- Navigation and storytelling are the weakest areas even among admired sites: abstract minimaps, no menu, icon-only mobile navigation and an essay in place of a home page all slow down a recruiter, and few sites explain a project beyond one line.
- Accessibility basics vary widely. Skip links and complete alt text (brittanychiang.com, samwho.dev) sit next to missing headings, missing alt text and no reduced-motion handling (rauno.me, ciechanow.ski, hasque.com, zegzulka.com). Six of the ten sites declare reduced-motion rules.
- Motion values converge on short, ease-out timing: 150ms cubic-bezier(0.4, 0, 0.2, 1) at brittanychiang.com, 160ms cubic-bezier(0.23, 1, 0.32, 1) at samwho.dev, 240ms cubic-bezier(0.34, 1.36, 0.64, 1) at maggieappleton.com and 350ms cubic-bezier(0.34, 1.3, 0.64, 1) at zegzulka.com, with small overshoots reserved for springy elements. Long entrances (a 3s blur at hasque.com, a 1s slide at antfu.me) are the exception.

### Strongest transferable principles for Roy

1. Pick one organizing idea from platform engineering and let it shape labels, structure and small details (for example the life cycle of a change: draft, canary, stable), instead of decorating the site with terminals, dashboards or imitation widgets.
2. Open with a plain-language sentence about what he builds, set large in an expressive display face with at most one accent word, followed by two or three verified facts (role, focus and one concrete result).
3. Use a tinted neutral base with one owned accent, and reserve any further saturated color for meaning: diagram states, rollout stages or one color stage per project.
4. Let each case study demonstrate one idea with a signature diagram or small simulation, always with a static fallback and a one-line conclusion.
5. Pair a characterful display face with a quiet, highly readable text face; keep monospace for metadata only.
6. Present experience as outcome-led entries (dates, role, outcome, technologies), group the long tail of work by domain, and keep side projects in a compact list with years.
7. Keep navigation labelled and shallow, with an active-section indicator on long pages; never rely on icons or abstract maps alone.
8. Keep motion short (150 to 250ms) on one ease-out curve, add one subtle spring for small elements, and provide a complete reduced-motion path.
9. Treat accessibility basics (skip link, a real heading outline, alt text, `lang`, contrast) as part of the credibility story, since several admired sites miss them.

### Patterns to avoid

- The navy and teal split resume layout, which is widely copied and close to the sterile split layout already rejected for this site.
- Home pages with almost no words (rauno.me, zegzulka.com) or a full essay in place of an introduction (ciechanow.ski).
- Many competing hues and promotional takeovers (joshwcomeau.com).
- Missing, abstract or icon-only navigation (hasque.com, rauno.me, antfu.me on mobile).
- Long blur, grain or slide-in entrances without a reduced-motion path (hasque.com).
- Employer logos as decoration and a PDF-only CV (zegzulka.com).

### What this means for the earlier rejections

Earlier concepts for this site drew personality from imitation interfaces (a dashboard, terminal framing, fake app widgets) and color from either a harsh cobalt, vermilion and sand mix or near-monochrome restraint. The strongest sites here get personality from a concept, an expressive type voice and real artifacts, and color from one owned accent on a warm or tinted neutral, with any further color carrying meaning.

## 8. Product design systems (principles only)

These product sites were studied for their systems, not as templates. Values come from their HTML and CSS bundles (capped near 3 MB per site); counts are occurrences in CSS, not rendered usage. Linear sets most token values at runtime, so only its token names, theme color and font file are verified.

| Product         | Type                                                     | Color and tokens (verified)                                                                                                                               | Motion (verified)                                                                                                                             | Principle worth transferring                                                                             |
| --------------- | -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| linear.app      | Inter Variable; monospace through a token                | Off-black theme color #08090a; low-alpha white overlays; four named text tiers (primary to quaternary)                                                    | Durations and easing named by intent (quick, regular, ease-out-quad); values not verified                                                     | Hierarchy from text tiers rather than extra hues; motion named by intent                                 |
| vercel.com      | Geist Sans, Geist Mono, Geist Pixel                      | Black and white canvas; color reserved for status (warning #f5a623, error #e00); blue scale in OKLCH with HSL channel twins; 4px space unit               | 150ms default on cubic-bezier(0.4, 0, 0.2, 1); a slight overshoot curve cubic-bezier(0.175, 0.885, 0.32, 1.1); overlays 300ms from scale 0.96 | A monochrome canvas where color always means something; a tiny overshoot adds life without longer timing |
| stripe.com      | Sohne variable, Source Code Pro                          | Indigo #635bff and #533afd inside gradients on near-white #f8fafd; vivid accents #ffd601, #ee30fb, #ff6118 kept inside gradients; space and radius scales | 300ms on cubic-bezier(0.25, 1, 0.5, 1) as the house ease; cards 800ms on cubic-bezier(0.165, 0.84, 0.44, 1)                                   | Light weights plus size and space build hierarchy; saturation lives in contained areas                   |
| raycast.com     | Inter, Instrument Serif, VT323, JetBrains Mono           | Near-black grays #07080a and #0c0d0f, window #111217; one red accent #ff6363; white overlays at about 10 and 6 percent                                    | 300ms and 200ms; cubic-bezier(0.23, 1, 0.32, 1); a springy cubic-bezier(0.34, 1.56, 0.64, 1) used only three times                            | Serif and pixel faces in small doses over a neutral sans; springs kept rare                              |
| resend.com      | Domaine (serif display), ABC Favorit, Commit Mono, Inter | Black and white; blue #0090ff and yellow #ffe629 with Display P3 variants; Radix-style alpha scales                                                       | 150ms on cubic-bezier(0.4, 0, 0.2, 1)                                                                                                         | An editorial serif carries the personality; P3 makes rare accents vivid                                  |
| railway.com     | Inter, Inter Tight, IBM Plex Serif, JetBrains Mono       | Violet-tinted dark base #08070c; HSL scales for blue, pink, green and a gray at hue 246                                                                   | 150ms on cubic-bezier(0.4, 0, 0.2, 1); flip transitions at 300ms and 150ms                                                                    | Tinted neutrals keep a dark theme warm; moderate saturation keeps several hues credible                  |
| apple.com       | SF Pro Text and SF Pro Display                           | One action blue #0071e3 with hover #0076df and active #006edb; text tiers rgb(29, 29, 31), rgb(110, 110, 115), rgb(134, 134, 139)                         | 80ms, 240ms and 320ms on cubic-bezier(0.4, 0, 0.6, 1)                                                                                         | One action color with explicit states; few durations on one curve                                        |
| tailwindcss.com | Inter, IBM Plex Mono                                     | Sky scale with lab() values over hex fallbacks (#0069a4, #052f4a); hairlines #ffffff1a and #0000001a                                                      | 150ms default on cubic-bezier(0.4, 0, 0.2, 1); named ease-in and ease-out                                                                     | One spacing unit (0.25rem) multiplied everywhere; low-alpha hairlines that work in both themes           |

Patterns across the eight:

- A neutral canvas with one meaningful accent; extra hues appear only for status or inside contained gradients.
- Hierarchy through named text tiers (Linear has four, Apple three) instead of more colors.
- Personality through one expressive type voice on top of a neutral interface sans: a serif display at Resend and Railway, a serif plus a pixel face at Raycast.
- Motion converges on 150ms to 300ms with an ease-out curve; signature curves are applied consistently, and springs are rare.
- Tinted neutrals (Railway's violet-tinted darks, Raycast's blue-black grays) are what keep dark themes from feeling sterile.
- Modern color spaces (OKLCH, Display P3, lab) are layered over hex fallbacks.

## 9. Design engineering review (3 December 2026)

Roy asked how the site can do better, with two repositories as the lens: emilkowalski/skills and INSANE0777/Awwwards-mcp. Like the rest of this file, this section records research only and makes no design decisions.

### Sources and method

- emilkowalski/skills, commit f2a50de of 2 December 2026 (MIT), read on 3 December 2026: 21 agent skills and two cheat sheets by Emil Kowalski, whose own site is entry 08 above. Read in full: emil-design-eng, review-animations with its STANDARDS.md, find-animation-opportunities, choreograph and both cheat sheets. Read in part: mobile-native, animation-performance, fix-layout-shift, learn-taste and apple-design.
- INSANE0777/Awwwards-mcp, commit e31f43f of 2 December 2026 (MIT), read on 3 December 2026. Its published package, version 1.22.0, was started with npx and called over standard input (Awwwards, below).
- MDN browser-compat-data: its view transition data at commit 57a9538 and its Firefox release list, both read on 3 December 2026.
- The site's source as published in 3a875ae, read file by file, and a text search of every class name in src/styles against the source and the build. Each finding names its file and line. No browser measurement was made for this review.

### Where the site already meets the bar

| Rule from the skills                                                                                                                 | Where the site meets it                                                                                                                                         |
| ------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A strong custom ease-out for interface motion (STANDARDS.md, Easing)                                                                 | `--ease-out` is the same curve, cubic-bezier(0.23, 1, 0.32, 1) (base.css:57)                                                                                    |
| Interface motion under 300 ms; explanatory motion can be longer (STANDARDS.md, Duration)                                             | 150 ms for hover, 220 ms for state changes, 280 ms for swaps and up to 1.9 s for a work drawing (DESIGN.md, Motion)                                             |
| Press feedback: scale(0.97) on :active over 160 ms (emil-design-eng; STANDARDS.md, Physicality)                                      | Play Preview and Confetti use exactly that (base.css:336, 351 and 352)                                                                                          |
| Never animate keyboard-initiated actions (STANDARDS.md, Should it animate)                                                           | The Work link jumps from the keyboard (DESIGN.md, Motion), and the gate figure, kept for article pages, changes at once for it (figures.css:284)                |
| Hover gated behind (hover: hover) and (pointer: fine), since touch fires false hovers (STANDARDS.md, Accessibility)                  | Links and the rings of Play Preview and Confetti (base.css:156 and 356)                                                                                         |
| transform and opacity by default, never `transition: all` (animation-performance, Hard Rules)                                        | No `transition: all` and no `will-change` in src/styles or the hero's CSS, and every keyframe in base.css moves transform or opacity except d-draw (finding 5)  |
| Animate by how often a thing is seen, keeping playful motion for rare moments such as celebrations (STANDARDS.md, Should it animate) | Only the hero moves on its own, work drawings move only when asked, and Confetti, the one motion only for fun, waits at the end of the page (DESIGN.md, Motion) |
| Reduced motion honored for every movement (STANDARDS.md, Accessibility)                                                              | Every motion has a reduced path, and the hero shows its finished drawing (DESIGN.md, Motion; base.css:479)                                                      |
| Programmatic motion through the Web Animations API rather than requestAnimationFrame (animation-performance, Where It Runs)          | Confetti runs on element.animate() (confetti.js:93 and 111)                                                                                                     |
| Tighter tracking on large headings and a line of about 65 characters (ui-cheatsheet)                                                 | The name tracks at -0.025em (base.css:183) and text runs to a 62ch measure (base.css:55)                                                                        |

### Findings

In the review format of emil-design-eng: one table, one row per issue, highest impact first.

| #   | Before                                                                                                                                                                                                          | After                                                                                                                                                                                    | Why                                                                                                                                                                                                                                     |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `.hf-tp:hover` and `.hf-pk[aria-pressed=false]:hover` are not gated (public/hero/flow/hero-flow.css:57 and 58)                                                                                                  | The same rules inside `@media (hover: hover) and (pointer: fine)`                                                                                                                        | On a phone a tap leaves :hover on, so the transport button stays inverted, the look of a pressed choice, until the next tap elsewhere (mobile-native, fix 1)                                                                            |
| 2   | Play Preview, Confetti and the hero's buttons keep the browser's tap highlight                                                                                                                                  | `-webkit-tap-highlight-color: transparent` on those buttons only                                                                                                                         | They already answer a press with scale, so the gray tap flash is a second, cruder feedback (mobile-native, fix 2)                                                                                                                       |
| 3   | A long press can select the labels of those buttons                                                                                                                                                             | `user-select: none`, with its -webkit- prefix for Safari, on the same buttons and never on text                                                                                          | Selection belongs to text, not to controls (mobile-native, fix 8)                                                                                                                                                                       |
| 4   | The hero's buttons press to 0.96 (hero-flow.css:59), Play Preview and Confetti to 0.97                                                                                                                          | 0.97 everywhere                                                                                                                                                                          | STANDARDS.md accepts 0.95 to 0.98 (Physicality), so no rule is broken; this is about one press feel across the page                                                                                                                     |
| 5   | Styles of the retired chained pipelines drawing remain: `.g-tick` (base.css:395), `.g-r1` to `.g-l2` (base.css:397 to 401), `.is-playing .g-link .a-line` (base.css:443) and `@keyframes d-draw` (base.css:643) | Delete them                                                                                                                                                                              | They match no file under src since PipelinesArt.astro, their drawing, was removed with its entry, and d-draw is the only keyframe that animates something other than transform and opacity, which DESIGN.md rules out for drawings      |
| 6   | Base.astro:8 and 9 import figures.css and case.css on every page, so the home page and 404 ship the styles of article pages, and no article page is built today                                                 | Import them from src/pages/work/[slug].astro, which already imports gate.js (line 66), and move the article rules in base.css with them: `.stack-6` (552) and `.plate-art` (577 and 619) | A page should not ship what it never uses. On their own the two files are 2,423 and 881 bytes at gzip -9 before minifying; the saving inside the minified bundle was not measured, and the home page is within its 108 KiB budget today |
| 7   | Color changes run on `--ease-out`: links (base.css:153), the rings of Play Preview and Confetti (base.css:347) and the gate figure (figures.css:270 to 280)                                                     | `ease` for changes of color only                                                                                                                                                         | STANDARDS.md gives ease to hover and color changes (Easing); at 150 to 220 ms the difference is small, so this is the lowest priority                                                                                                   |

The hero's CSS is written in prototypes/hero-flow/assets/hero-flow.css, at the same lines, and reaches the site through the hero's swap (hero-flow skill), so findings 1 to 4 for the hero's buttons would be made there.

### Not measured

| What                       | Why it matters                                                                                                                                                                                                   | How to measure here                                                                                                                                                                                                            |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| The font swap              | Both fonts are preloaded (Base.astro:51 and 52) and use font-display: swap (base.css:5 and 6), with no fallback face matched to the metrics of Archivo, so a slow first load may move text when Archivo arrives  | fix-layout-shift: a cold load throttled to Slow 4G with the cache off, at 390 and 1440 px in Roy's Edge, recording layout shifts. If text moves, a fallback @font-face with size-adjust and metric overrides removes the shift |
| The hero's frame cost      | The hero draws each frame from requestAnimationFrame (hero-flow.js), which always runs on the main thread and competes with the page loading; the bar is a mid-range phone, not a laptop (animation-performance) | A Performance recording in Roy's Edge with the CPU throttled, from a cold load through the hero's first run, counting dropped frames and long tasks                                                                            |
| Findings 1 to 3 on a phone | They come from the code and from how touch browsers behave, and device emulation does not reproduce them (mobile-native)                                                                                         | Tapping through the hero, a Play Preview and Confetti on a real phone                                                                                                                                                          |

### Motion worth adding

Each candidate went through the four questions of find-animation-opportunities: how often it is seen, what it is for, whether it fits the time budget, and whether it helps or hinders. Neither can ship today. The build makes two pages, the home page and 404, so there is no article page to move to, and the gate figure's markup left with the body of the promotion gate article. Both wait for the first article.

| #   | Where                                                                                    | Today                                        | Purpose             | Frequency                            | Suggested motion                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| --- | ---------------------------------------------------------------------------------------- | -------------------------------------------- | ------------------- | ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | From a work block to its page and back (WorkEntry.astro:20; src/pages/work/[slug].astro) | A full page load with nothing carried across | Spatial consistency | Occasional, one or two pages a visit | A cross-document view transition in CSS alone: `@view-transition { navigation: auto; }`, one view-transition-name shared by the title of the block and the h1 of its page, the rest crossfading in about 250 ms on `--ease-out`, and no transition under reduced motion. browser-compat-data lists it from Chrome and Edge 126, Safari 18.2 and Firefox 162, which is in beta until its release on 8 December 2026; other browsers load the page as they do today |
| 2   | The case buttons of the gate figure (gate.js:25; figures.css:286)                        | A hover underline and no :active state       | Feedback            | A few presses a visit                | scale(0.97) on :active over 160 ms on `--ease-out`, as Play Preview does, off in the figure's instant keyboard mode (figures.css:284) and under reduced motion                                                                                                                                                                                                                                                                                                    |

Considered and left out:

- Fade or slide reveals as sections scroll in: seen on every visit, with no purpose beyond decoration; the README of the skills names fade-ins on every section as motion to remove.
- A staggered entrance for the work index: the hero is the only thing that moves on its own (DESIGN.md, Motion), and the index is seen on every visit.
- Hover lift or tilt on work blocks: STANDARDS.md puts hover effects among things seen tens of times a day, to remove or drastically reduce, and this one would be decoration only.
- A custom cursor: already left out as an anti-pattern (INSPIRATION.md, section 8).

### Awwwards

- What the server offers: searches of the Awwwards gallery by tag, color, technology and award, and one site's design DNA: its palette, technologies, design elements and awards (its tool list, read on 3 December 2026). Its site data carries jury scores in four dimensions, design, usability, creativity and content, when the page shows them (src/types.ts:34 to 41). Its URL tools work on any page; the hover census, for one, does not fetch awwwards.com.
- What happened: at 10:21 and again at 10:23 Israel time on 3 December 2026, awwwards.com answered with HTTP 403, both times for the gallery at https://www.awwwards.com/websites/ and on the first try for the annual awards API. The server reports that Awwwards is blocking requests and never retries through a block (src/awwwards.ts:142). Nothing was done to get around it.
- The URL tools need a browser. The npx package ships without one, so they answer with an install hint (its README), and the full install starts a browser of its own, which this project's browser rules do not allow (site-qa, Browser Rules). An attach option instead connects to a browser the user started with a loopback debugging port and AWWWARDS_MCP_ATTACH=1, but only analyze_page_structure takes it (src/tools/capture.ts:58 to 61), and it would need Roy to start Edge with remote debugging on.
- So no new award references came in, and the gallery sweep in section 3 stands. The hover census would not have found finding 1 either: its description lists hover rules, the properties they change and their timing, not whether hover is gated, and it skips its hover loop on mobile.

### Using the skills from here

- review-animations is written as a strict reviewer that defaults to flagging. A fresh agent with it fits the independent critic step (working-with-roy) for any change to motion.
- learn-taste turns corrections into rules, with their why, in DESIGN.md, a project skill or a lint check, and prefers a check to a sentence whenever a violation can be found by matching code. DESIGN.md already holds the rules; what the project lacks is a check for motion. A small step in `npm run qa` could fail on ungated :hover, `transition: all` and keyframes in src/styles that move anything but transform and opacity, and list class names no source file uses; it would have caught findings 1 and 5.
- Left out: copying the skills into .agents/skills. 30 of their 34 Markdown files use en or em dashes, which the content check in `npm run qa` refuses, and they would sit beside DESIGN.md as a second rule book. Installing them for Roy's own agents, outside this repository, is his call.
