# Motion and Timing

## One Timeline

`story(outcome, ord, late, xp)` in `prototypes/hero-flow/assets/hero-flow.js` writes the run as steps in base seconds. `D` draws a piece in, `X` erases it along its stroke, `S` and `H` show and hide it at once, `M` sends an icon along its path, `go()` hands the purple outline of 1.4.2 to the next part in one travel, `ty()` types a command or prints an output line, and `read()` waits until a line has been read. `xp` is true only on the tall drawing, whose lower half slides down at beat 15. A line that ends in a comment such as `// 12` starts that beat of BEATS.md. `done()` multiplies every time by `PACE`, `fit()` turns the lines on screen into the terminal frame's size, and one frame loop renders the run with transform, opacity and stroke-dashoffset only.

## Pace and Reading

- `PACE` is 1, so the base seconds are the real ones. It multiplies every move and pause, and a larger number is slower: at 1.1 the wide Healthy run would be 45.02 s.
- `DUR` holds how long each kind of move takes, `PAUSE` the four still moments (once image and chart are in Staging ACR, on Inside One Cluster, after the checks and on the result), `POD` the pod swap and its image, and `READ` one word at 238 words a minute. The Pace section of BEATS.md lists every value.
- A terminal line stays up until its new words have been read, and at least 0.5 s. That wait stays in real seconds at any `PACE`.
- The pace is Roy's: he found the 13.5 s run too fast, so it was slowed to about 20 s, and then he chose fewer and slower moves, with time to read every terminal line, which brought it to about 42 s.
- After changing any of them, run `node .agents/skills/hero-flow/scripts/beat-times.mjs` and copy its times into `prototypes/hero-flow/BEATS.md` and `prototypes/hero-flow/NOTES.md`.

| Layout | Healthy | Check Fails | Inside One Cluster |
| ------ | ------- | ----------- | ------------------ |
| Wide   | 41.56 s | 31.24 s     | 16.34 s            |
| Middle | 42.16 s | 31.84 s     | 16.34 s            |
| Tall   | 42.06 s | 31.74 s     | 16.34 s            |

The middle runs are 0.60 s longer, where the terminal moves at beat 12, and the tall runs 0.50 s longer, where the lower half slides down at the gate in beat 15. The terminal frame fits its text: `fit()` grows it 0.22 s before a line that needs more rows, and changes its size with the first line of a fresh screen.

## When It Plays

- Wide and middle play once when a third of the drawing, or 120 px of it, is on screen.
- The tall drawing rests on its opening frame with Play. It starts when its Released label is wholly on screen, or when the top of the drawing reaches the top of a screen too short to show Released first. That second rule is intended: a short phone sees the run from its opening instead of skipping it.
- It pauses off screen and in a hidden tab, and resumes where it stopped when it comes back.
- One button plays, pauses, resumes and replays. Choosing Healthy or Check Fails starts that path from 0 s.

## Reduced Motion

- Nothing moves. The drawing shows the end frame of the chosen path, Released or Held, the transport button is hidden and the path choice stays. On the tall drawing that frame has its lower half open.
- Every path choice clears the old progress text, and the end frame writes its path's result into the live region.
- The setting is read live. Turning it on during a run jumps to the end frame and hides the button; turning it off shows Replay on that frame, and nothing plays until it is pressed.

## Resizing

When the hero's width crosses 1220 px or 760 px, the component builds the other drawing at the same moment of the run. A running run carries on, a paused one keeps its time and Resume continues from it, and a finished run, or one paused past the new drawing's end, shows that drawing's end frame with Replay. The reduced motion still stays a still.
