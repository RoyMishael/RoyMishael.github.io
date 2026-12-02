# The Story and How It Is Drawn

## The Release

The hero tells one release of an app, from 1.4.1 to 1.4.2, in the order a platform team ships it. Each step is a part on the release line, named as the drawing names it. [`prototypes/hero-flow/BEATS.md`](../../../../prototypes/hero-flow/BEATS.md) has every beat with its time, words and terminal line.

1. **Git Push** starts the release: `$ git push origin main`.
2. **CI Build** builds container image and Helm chart 1.4.2 and pushes both to **Staging ACR**, a registry cloud outside every cluster.
3. **Staging Group**: every staging cluster pulls chart and image 1.4.2 from Staging ACR, then a pop-up, During a Staging Rollout, opens inside one of them. Argo CD checks ACR every few minutes, pulls the chart and applies it with kubectl apply. The Deployment replaces its three 1.4.1 pods one at a time, and the node pulls image 1.4.2 for each new pod.
4. **Health Check** and **Sync Check** run on every staging cluster.
5. **Promotion Gate**: when both pass, its barrier arm lifts and the same chart and image, 1.4.2, are pushed to **Production ACR**. Nothing is rebuilt.
6. **Production Group** pulls them and rolls out, Production reports healthy and synced, and **Released** fills.

On Check Fails the story is the same up to the checks. Health Check fails on one staging cluster, the arm stays down, the Held branch draws from the gate, its octagon fills signal and it reads "Held" and "Production stays on 1.4.1", and nothing is pushed. On Healthy that branch only fades in, already drawn, after Released, as the path not taken: muted in ink-2, with an outline octagon, it reads "Held" and "if any check fails".

The frames that hold are the opening frame, Inside One Cluster (beat 10, the staging rollout in the pop-up), Released and the Held end. Inside One Cluster and Released were approved as a still before any motion was built.

## Visual Language

- An architect's line drawing in axonometric 3D: the parts are solids standing on a tilted ground, and the release line runs along its diagonal.
- Thin, even lines on a bright, plain page. Fills mark only what matters: the image crate and chart sheet of 1.4.2, the new pods, a passed check, the Released flag and, on Check Fails, the Held sign.
- The two ACR clouds stand upright and untilted, off the line and outside every cluster, each with its name. They hold the image and the chart.
- Two kinds of arrow, and the key names both: the solid line is the release order, and a dashed line is a push or pull with ACR, drawn from the side that starts it. Icons rest only where they live, on CI Build and in the clouds. On a dashed line they show only while they travel, and a pull brings its icon back into the caller.
- One purple outline marks the part 1.4.2 has reached, and moves along the release line from part to part.
- Every word is upright and flat to the screen, beside its own part, and every command sits on its own arrow. Short captions on leader lines name things.
- No web of connecting lines, graph-paper grid, title block, dashboard, glow, gradient or logo, and generous empty space around the line.

## Colors

The seven tokens are defined once in [`src/styles/tokens.css`](../../../../src/styles/tokens.css), repeated on the demo page and measured in the Color section of [`DESIGN.md`](../../../../DESIGN.md). In the hero each has one meaning:

| Token        | Value   | In the Hero                                                                                                | On Paper |
| ------------ | ------- | ---------------------------------------------------------------------------------------------------------- | -------- |
| `--paper`    | #f3f7fc | The page and every fill behind words: solids, cards, the pop-up and the terminal                           |          |
| `--ink`      | #1c1923 | The release line, outlines, names and the terminal's arguments and output                                  | 16.10:1  |
| `--ink-2`    | #5a5564 | Waiting, the 1.4.1 pods, dashed ACR traffic, captions, the terminal's `$` and Held on Healthy              | 6.69:1   |
| `--accent`   | #7c5ec2 | Purple: 1.4.2, what carries it, the outline that follows it and the focus ring                             | 4.61:1   |
| `--accent-2` | #039694 | Teal: passed checks, the passed release line and the Released flag                                         | 3.37:1   |
| `--signal`   | #d64b30 | Only Held on Check Fails and a failed check: the Held sign, the failed ring and its cross                  | 3.98:1   |
| `--accent-3` | #0c66b7 | Blue: the command names git, docker, helm, kubectl and argocd in the terminal, and the Promotion Gate name | 5.42:1   |

- No word sits on a purple, teal or signal fill, and teal and signal never color words.
- Every state also has a mark that is not color: a tick, a cross, the hourglass, the raised arm and the filled flag.
- The hero's CSS points at the tokens and adds no colors of its own. Only `--accent-3` has a fallback, its own value, so a host page without the token still shows the blue.
- The blue was added at Roy's request. It reads as blue, not violet: its OKLCH hue is 252.5 against 294.9 for the purple at nearly the same chroma, and its CIEDE2000 distance from the purple is 18.8. It is never used on ink, where it measures 2.97:1. Roy then chose it for the Promotion Gate name as well, at weight 750, over setting the name in the heading face, so the part that decides the run stands apart.

## Words

- Names and labels use Title Case: Git Push, CI Build, Staging ACR, Health Check, Promotion Gate, Released. Captions use sentence case: pushes image and chart, replace one at a time, 1.4.2 passed in Production.
- The checks caption reads waiting on every staging cluster, then 1.4.2 passed both checks on every staging cluster, or 1.4.2 failed the health check on one staging cluster. Under Held one caption says the rule on Healthy, if any check fails, and the result on Check Fails, Production stays on 1.4.1, in the same place.
- The key's two entries, release order and push or pull with ACR, are approved captions in sentence case. A casing cleanup, by hand or by a script that title-cases labels, must leave them as they are.
- The hero section's heading is an h2, A Release, From Git Push to Production. The caption under it is one sentence per path, about 20 words.
- Terminal lines are real or plausible output with generic names: `docker push staging.azurecr.io/app:1.4.2`, `helm push app-1.4.2.tgz oci://staging.azurecr.io/helm`, `kubectl rollout status deploy/app` with its real messages and `argocd app get app` with Health Status and Sync Status. The registries are ACR login servers; the clouds keep the names Staging ACR and Production ACR.
- A command types before the drawing it causes and its output types after the drawing it reports, so the terminal never types while the drawing moves. Long lines wrap at a space, or before a slash inside a registry path.
- No codenames, internal URLs, people's names or brands beyond plain words such as ACR, AKS and Argo CD, and nothing that rolls back: a failed check holds the release at the gate. Production is never PRD. No en or em dashes, in the drawing or in comments.

## Accessibility

- The caption, the path choice (Healthy or Check Fails) and the transport button are HTML. The button reads Play, Pause, Resume or Replay, keeps one width and scales to 0.96 when pressed.
- The drawing is `aria-hidden`. A hidden text alternative describes the chosen path, and a polite live region announces each step as it plays.
- Reduced motion shows the chosen path's end frame with no transport button and its result in the live region, as [motion.md](motion.md) describes.
