---
name: write-article
description: How to write or revise an article or case study on roymishael.github.io with only Roy's facts and checked sources. Use when drafting, editing or fact-checking a work entry's Markdown body, its title, lede or meta, or a figure inside it.
---

# Write an Article

An article is a work entry with a Markdown body ([add-work](../add-work/SKILL.md)). Its page lays the body out as a case study essay: src/lib/rehype-article.mjs wraps each ## heading and what follows it into a section with a side head, and turns [bracketed text] into quiet placeholders. Until Roy writes a piece up, its entry has no body, its summary reads Coming soon and it has no page ([DESIGN.md](../../../DESIGN.md), Content Rules).

## Facts First

- Facts come only from Roy: his notes, his answers and what he approves. Never invent a fact, metric, date, quote or outcome ([content-rules](../content-rules/SKILL.md)).
- Where a fact is missing, write a placeholder, [Text to confirm], and add it to [QA.md](../../../QA.md) under Content Still Needed From Roy.
- Check every technical claim against a primary source, such as the tool's command reference, its release notes or its source code, and record what was read and when in QA.md under Facts Checked.
- Quote error messages and flags exactly as the tool prints them.

## Shape

- Frontmatter: a Title Case title, a one-line summary, kind Article or Case Study, status, the illustration key, order, a lede that opens the page and is its meta description, and meta with Role and Stack.
- Body: each section starts with a ## heading in Title Case. Choose headings that tell this piece's story.
- Give the answer, and any condition it depends on, before long transcripts or error output, so the reader has it early.
- Commands, flags and error text are inline code, set in --font-mono at 0.9em and never under 14 px.
- Each caution opens with a bold lead-in.
- A figure is raw HTML, <figure class="plate stack-6">, with no blank lines inside it. An article page has no figure ([DESIGN.md](../../../DESIGN.md), Case Study Page); a case study may have one.

## Voice

Plain and specific, as the published pieces are: say what happened, why it mattered and what to watch, in sentence case and with no dashes. The article speaks for the team as we; the case study keeps I for Roy's own lesson.

## Check It

- npm run qa: the content check fails on dashes, banned words and codenames, and the link check on broken links ([site-qa](../site-qa/SKILL.md)).
- In a browser at 320, 390, 768 and 1440 px, as QA.md does for the article: no width scrolls sideways, code stays at 0.9em of its text and never under 14 px, and the widest line of code fits.
- Roy reads it, and he decides when it is published.
