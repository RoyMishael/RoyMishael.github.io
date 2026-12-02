# Bringing a Build Into the Site

The site never loads the prototype. `npm run hero:swap` brings a checked build of it into the site in one step, and writes nothing if any check fails. The script is [`scripts/hero-swap.mjs`](../../../../scripts/hero-swap.mjs).

## Run It

From the repository root, name the hero folder and give the SHA-256 prefixes (the first 16 hex digits) of the build's script, CSS and demo page, in that order:

```sh
npm run hero:swap -- prototypes/hero-flow --expect <script>,<css>,<index.html>
```

- The prefixes are those of `prototypes/hero-flow/assets/hero-flow.js`, `prototypes/hero-flow/assets/hero-flow.css` and `prototypes/hero-flow/index.html`, from `shasum -a 256 <file> | cut -c1-16` or `sha256sum`.
- Take them from the build that was reviewed, not from the files at swap time: `--expect` is what proves the swapped files are the reviewed ones.
- The command prints the source prefixes first, so a run with prefixes that do not match shows them and stops before writing anything.

## What It Checks First

- All three prefixes match `--expect`.
- The stylesheet loads no files (`@font-face`, `@import` or `url(`). The site serves its own Archivo, and the demo page's font stays behind.
- The script still registers `window.HeroLab.flow = { mount: mount };` exactly, because the swap runs the script without a page to read its markup and its drawings.
- The three drawings' sizes, the switch points in `pick()` and each drawing's `max-width` in the CSS match the room rules in `src/styles/lead.css`. If they moved, it prints the rules to set there; set them and run it again.
- Every word of the hero section in `prototypes/hero-flow/index.html` is still in what `markup()` writes, and that markup holds one path choice, one transport button and one stage, an h2 and no h1, and no script or braces.

## What It Writes

- `public/hero/flow/hero-flow.js` and `public/hero/flow/hero-flow.css`, byte for byte, and then it checks the copies.
- `src/components/hero/FlowHero.astro`: the demo page's section holding the markup the component writes when it mounts, with the controls and the stage hidden until then, and the three prefixes in its header.
- Each file is written beside its target and renamed over it, so a run that fails keeps the last build. It never changes the hero folder.

## What the Site Calls

The island in `src/scripts/hero-island.js` mounts the hero, unmounts it on teardown and calls the handle's `pause()` when `src/scripts/work-drawings.js` starts a work preview. Keep `pause()` on the handle in every build: without it the swap still passes, but a preview and the hero can then move at once.

## After a Swap

Follow the Hero Swap section of [`QA.md`](../../../../QA.md): make the social image again with `qa/social-card.js`, run `npm run qa`, run `qa/hero-checks.js` with motion on and with reduced motion, walk the keyboard through the hero, and record the new prefixes in that section's table.
