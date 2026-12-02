---
name: working-with-roy
description: How work on Roy Mishael's site is run, from first idea to approval. Use at the start of any design, drawing, hero or content task, before recommending an option, and whenever a decision, a fact or publishing is his to give.
---

# Working With Roy

The site is Roy's, and so is every decision on it. This is how work on it runs.

## Design First

- Settle the design before the code. DESIGN.md changes first, then the code ([DESIGN.md](../../../DESIGN.md) opens with that rule).
- Show, do not describe: a review page, a still or a capture Roy can look at, at phone and desktop widths. A change he has not seen is a proposal, not a decision.

## Research, Then Recommend

- Read primary sources before deciding: official docs, release notes, source code, a site's own CSS. Cite each one and the date it was read.
- Then recommend one option, say why, and say what was left out and why. Roy decides.
- Record research in the repository ([SOURCES.md](../../../SOURCES.md) and the research files). Third-party screenshots stay local and are never committed or published.

## A Flow on Paper, Then a Still, Then Motion

For a drawing, the hero or any figure:

1. The flow on paper: the beats in order, what each one shows and says, and how long it holds. prototypes/hero-flow/BEATS.md is the hero's.
2. The still: one frame that tells the whole story with no motion. Reduced motion shows it, so it must stand on its own.
3. Motion, once the still is agreed, and only to explain the path.

For the hero, [process.md](../hero-flow/references/process.md) is the full process.

## An Independent Critic

When the work is built, have it reviewed by someone, or a fresh agent, that did not build it, against DESIGN.md and the brief. Fix what the review finds, check again, and say what changed. The builder's own pass is not the review.

## Never Fabricate

- No invented facts, numbers, dates, quotes, sources, check results or captures. When something was not measured or not checked, say so.
- Missing content stays a placeholder, [Text to confirm], until Roy writes it.
- A fact about Roy or his work comes from Roy.

## Nothing Public Without His Approval

- No commit, push, pull request, deploy, publish or message to anyone unless Roy asks for that step. Drafts are always fine.
- Main is public: every push to main publishes the site through the GitHub Pages workflow, .github/workflows/deploy.yml.
- Approval for one step is not approval for the next.

## Handing Over

Say what changed, how it was checked and with what results, what was not checked, and what is still his to decide.
