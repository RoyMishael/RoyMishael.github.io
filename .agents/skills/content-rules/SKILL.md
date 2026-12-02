---
name: content-rules
description: The rules every word on roymishael.github.io and in this repository must pass, from DESIGN.md (Content Rules) and scripts/check-content.mjs. Use before writing or editing site copy, labels, alt text, articles, docs, code comments or commit text, and when the content check fails.
---

# Content Rules

[DESIGN.md](../../../DESIGN.md), Content Rules, is the source. scripts/check-content.mjs checks what a script can, in the built site and in the repository's own text, and npm run qa fails when it finds anything.

## Facts

- Facts come only from Roy. Never invent facts, metrics, dates or achievements.
- Placeholders stay placeholders until Roy writes them. Write [Text to confirm] in Markdown or frontmatter, and the build sets it as a quiet placeholder.
- Approved wording stays exactly as approved.
- Versions, timings and states in drawings are illustrative, and the page says so.
- A failed check holds promotion and withdraws the candidate chart tag, in those words.

## Case

- Title Case for titles, headings, interface labels (tags, buttons, link labels and landmark names) and labels inside drawings and figures, such as the gate figure's case buttons.
- Sentence case for running text, captions, alt text and live-region sentences. Captions inside a drawing are captions, not labels: the hero key's release order and push or pull with ACR are approved wording that a casing cleanup leaves as they are.
- In Title Case, articles, conjunctions and prepositions of three letters or fewer stay lowercase (a, and, for, to, in), longer words are capitalized (With, After), and units keep their own case (10 h).

## Never

- En or em dashes, as characters or entities, anywhere: site, docs, code and comments. Use a hyphen, a comma, a colon or parentheses.
- Roy's location or contact details: no email address, phone number, mailto or tel link, and no invitation to contact him.
- Internal codenames, internal URLs or IDs, and colleague names.
- Outside links on the site other than Roy's LinkedIn profile, with its mark.
- Credit to, or mention of, the sites that inspired the design, on the site. The repository records them in [SOURCES.md](../../../SOURCES.md) and the research files.
- Secrets, local machine paths or third-party screenshots in the repository.

## When the Check Fails

npm run qa:content names the file and what it found. Fix the text, not the check: rephrase rather than add an exception. The banned words and codenames are stored as hashes, so the list cannot be read in the repository. To add one, add the first 16 hex characters of the SHA-256 of the lowercase word to scripts/banned-words.json ([ARCHITECTURE.md](../../../ARCHITECTURE.md), Trade-offs), and never write the word itself.
