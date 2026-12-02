# How Roy Likes Hero Work Done

## The Order

1. **Flow on paper.** Agree the story before drawing anything: a numbered beat list that says what moves, which words show and which terminal line types, kept in `prototypes/hero-flow/BEATS.md`.
2. **One still.** Draw the frames that carry the story at their real sizes, on every layout, and review them with Roy until he approves: content first (parts, names, arrows and captions), then style. For flow these were a staging rollout seen inside one cluster, and Released.
3. **Motion.** Animate on the approved still by copying its geometry, never by redrawing it, and play the beat list. Note every place the motion bends the beat list, one line each.
4. **One review at the end.** Roy watches the motion while a second reviewer plays both paths at normal speed in a foreground tab and writes findings with frames. Their notes come back together as one polish round, done in one pass. While a build is under review it stays frozen, and likely fixes are prepared on the side.

## What He Values

- Real work over decoration: the hero shows what a platform engineer ships, and every word in it holds up for someone who runs these tools.
- Calm over busy: one thing moving at a time, generous space and a bright, professional, calm palette. In his words, it should be perfectly balanced between cool and professional.
- Choices when the direction is open: he compares two or three options side by side and picks one.
- Evidence in every handoff: what changed and why, run lengths, the smallest text, the gzipped size, the SHA-256 prefix and size of each changed file, captures of the frames that matter, and what was not checked.
- His approval before anything is committed, pushed or published.
- Plain writing: no en or em dashes, Title Case headings and labels, sentence case captions, and Markdown tables whose columns line up in the source.

## Where the Hero Came From

- Roy asked for a hero that shows his platform work rather than decoration: a build pushed to a registry and rolled out onto a cluster, pod by pod. The first tries, 3D scenes of blocks and of a busy pipeline, read as decoration or felt scrambled, so he asked for something calmer, such as an architect's drawing of a cloud with things drawn in and out, in a bright, professional and calm palette of six colors at most.
- Three directions were built side by side: a simplified 3D scene, a flat architect's line drawing, and a 3D line drawing that turns solid. The architect's drawing, redrawn in axonometric 3D, became the site's first hero, b-drawing, kept unhooked in `public/hero/b-drawing/` and `src/components/hero/BDrawingHero.astro`.
- Flow followed as the fuller story, from a git push through staging, two checks and a promotion gate to Production, with a Check Fails path. Its content was settled as a still, redrawn in the same 3D style with upright clouds, then animated in `prototypes/hero-flow/`, and it replaced b-drawing on the site.
- The first polish slowed the run to about 20 s, put real ACR login servers in the terminal and, at Roy's request, colored the command names blue, the seventh color.
- The second polish worked through review candidates with Roy. He chose fewer and slower moves, about 42 s, with every terminal line up long enough to read, a terminal that fits its text, a desktop pop-up in one row, a phone with a terminal band and a lower half that opens at the gate, a Held branch muted on Healthy, and the Promotion Gate name in the blue.

## Sources and Inspirations

Each line is what the hero took, then where it came from.

- The look, an architect's axonometric line drawing with thin, even lines, short callouts on leader lines, faint construction lines before the confident line and fills only where they matter: Roy's brief, with no single public source.
- `git push origin main` starting the release: [git push, Git documentation](https://git-scm.com/docs/git-push).
- `docker push staging.azurecr.io/app:1.4.2` pushing the image: [docker image push, Docker documentation](https://docs.docker.com/reference/cli/docker/image/push/).
- `helm push app-1.4.2.tgz oci://staging.azurecr.io/helm` pushing the chart to an OCI registry: [Use OCI-based registries, Helm documentation](https://helm.sh/docs/topics/registries/).
- The registry hosts staging.azurecr.io and production.azurecr.io, named as ACR login servers are: [Registry concepts, Azure Container Registry documentation](https://learn.microsoft.com/en-us/azure/container-registry/container-registry-concepts).
- The chart pushed under a helm path in that registry: [Store Helm charts in Azure Container Registry](https://learn.microsoft.com/en-us/azure/container-registry/container-registry-helm-repos).
- Argo CD checking ACR every few minutes: [How often does Argo CD check for changes, Argo CD FAQ](https://argo-cd.readthedocs.io/en/stable/faq/#how-often-does-argo-cd-check-for-changes-to-my-git-or-helm-repository).
- Argo CD pulling the Helm chart and applying it to the cluster: [Helm, Argo CD user guide](https://argo-cd.readthedocs.io/en/stable/user-guide/helm/).
- The Deployment replacing its pods one at a time, and the waiting and rolled-out lines the terminal prints: [Deployments, Kubernetes documentation](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/).
- `kubectl rollout status deploy/app`: [kubectl rollout status, Kubernetes reference](https://kubernetes.io/docs/reference/kubectl/generated/kubectl_rollout/kubectl_rollout_status/).
- `argocd app get app` and its Health Status and Sync Status lines: [argocd app get, Argo CD command reference](https://argo-cd.readthedocs.io/en/stable/user-guide/commands/argocd_app_get/), with sample output in [Getting Started, Argo CD](https://argo-cd.readthedocs.io/en/stable/getting_started/).
- Healthy and Degraded as the health a check reports: [Resource Health, Argo CD](https://argo-cd.readthedocs.io/en/stable/operator-manual/health/).
- The typeface, Archivo by Omnibus-Type, under the SIL Open Font License 1.1 (`prototypes/hero-flow/assets/fonts/OFL.txt`): [Archivo, the foundry's source repository](https://github.com/Omnibus-Type/Archivo).
- The palette, Harbor with Atelier's purple: the site's own, in `src/styles/tokens.css` and the Color section of [`DESIGN.md`](../../../../DESIGN.md).
- Each color's contrast with the paper: [contrast ratio, WCAG 2.2](https://www.w3.org/TR/WCAG22/#dfn-contrast-ratio).
- The blue told apart from the purple by hue: [Oklab and OkLCh, CSS Color Module Level 4](https://www.w3.org/TR/css-color-4/#ok-lab).
- The blue's distance from the purple, measured as CIEDE2000, the CIE color-difference formula: no free primary source, so it stays plain text.
- What inspires the site as a whole: [`INSPIRATION.md`](../../../../INSPIRATION.md), and the repository's sources map, [`SOURCES.md`](../../../../SOURCES.md).
