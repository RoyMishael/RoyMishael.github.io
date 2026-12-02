---
name: add-work
description: How to add a piece of work to roymishael.github.io as one Markdown entry in src/content/work/ with a drawing of its own in src/components/illustrations/. Use when adding, reordering or retiring a work block, or when a block needs a new drawing.
---

# Add a Piece of Work

The sources are [ARCHITECTURE.md](../../../ARCHITECTURE.md) (Content Model) and [DESIGN.md](../../../DESIGN.md) (Work Index and Work Drawings). Every piece gets a drawing of its own that tells its story, and a drawing is never reused for another piece. Roy turned reuse down when Rolling Back From Argo CD to Helm With One Flag borrowed the chained pipelines drawing, because it did not represent the article.

## 1. Agree the Story

Before drawing, write down what the drawing shows, step by step, and what its still, the last frame, says on its own. Show Roy that flow, then the still, then the motion ([working-with-roy](../working-with-roy/SKILL.md)). Everything in the drawing comes from the piece itself. Versions, timings and states are illustrative, and the index says so under the list.

## 2. Add the Entry

Add src/content/work/<url-name>.md. Its file name is its id: the block's anchor, /#<url-name>, and with a body its page, /work/<url-name>/.

| Field        | Required       | Meaning                                                                          |
| ------------ | -------------- | -------------------------------------------------------------------------------- |
| title        | Yes            | The title, in Title Case                                                         |
| summary      | No             | One line under the title in the index                                            |
| kind         | When published | What the piece is, such as Article or Case Study                                 |
| status       | Yes            | published, in-progress or coming-soon                                            |
| illustration | Yes            | The drawing's key, one of illustrationKeys in src/lib/illustrations.ts           |
| order        | Yes            | Position in the index, from 1                                                    |
| lede         | No             | The page's opening line and its meta description                                 |
| meta         | No             | Short facts beside the lede, as a list of term and value, such as Role and Stack |
| Body         | No             | Markdown. A body gives the entry its own page                                    |

- The build fails when a published entry has no kind, or when illustration names a key that is not in illustrationKeys (src/content.config.ts).
- Without a body the entry adds a block; with a body it also gets a page, and its title links there. Write the body with [write-article](../write-article/SKILL.md).
- order counts from 1. Moving an entry means renumbering the entries after it.
- A coming-soon block keeps a still drawing and has no Play Preview. A published article without a body is tagged Article Preview.

## 3. Draw It

1. Add src/components/illustrations/<Name>Art.astro: one SVG, viewBox 0 0 320 200, with class art and focusable false, and a frontmatter comment saying what it shows and what its still is. OwnershipArt.astro is the latest example.
2. Add the key to illustrationKeys in src/lib/illustrations.ts and register the component under it in src/components/illustrations/index.ts. The type check fails when a key has no component.
3. Use the drawing classes in src/styles/base.css, which map to the roles: lines, outlines and labels in ink; the new version and a new owner in accent with a paper label; a Healthy tick and running pods on accent-2; a held or failed cross on signal; everything else paper with ink outlines. Marks keep a paper halo of 4 units. Labels are Title Case at about 17.5 units, and a command line flag is set in --font-mono at the labels' size.
4. Draw the still first. With no animation at all, the SVG must show the outcome and explain the piece, because that is what reduced motion and coming-soon blocks show.

## 4. Animate It

- The animation goes in src/styles/base.css, inside the @media (prefers-reduced-motion: no-preference) block, as rules under .is-playing that use the shared keyframes (such as d-fade, d-pop and d-rise) with --ease-out and the spring curves.
- src/scripts/work-drawings.js adds is-playing to a block on hover with a mouse or pen, on focus, on a tap on its drawing or on Play Preview. It plays one block at a time and removes the class after 1.9 s, so every animation ends by then and lands on the still.
- Animate transform and opacity only.
- With reduced motion nothing plays and Play Preview is hidden.

## 5. Check It

Run npm run qa ([site-qa](../site-qa/SKILL.md)). Then in a browser at 320, 390, 768 and 1440 px: every label stays inside the drawing and crosses no box or line, no width scrolls sideways, labels stay at 14 px or more, contrast holds (ink labels 16.1:1 on paper, paper on accent 4.61:1, graphics at least 3:1), the animation ends by 1.9 s on the still, and with reduced motion nothing plays. Record the results in [QA.md](../../../QA.md), as its section on the Argo CD to Helm drawing does.
