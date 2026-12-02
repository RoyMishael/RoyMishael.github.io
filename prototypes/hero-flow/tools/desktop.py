# Desktop motion layout, 1305 x 520: the approved still with every moving piece keyed for the timeline, plus the
# barrier arm on the Promotion Gate, the shorter Held texts and key, and icons that rest only where they live.
from parts import *

W, H, MAXC, LH, FS = 1305, 520, 46, 21, 15


def legrow(x, y, x2, dy=5):
    # The key on one row: the release order, then the dashed push or pull with ACR.
    parts = [el('path', {'class': 'hf-line', 'd': P([(x, y), (x + 44, y)])}), el('path', {'class': 'hf-head', 'd': chevron((x, y), (x + 44, y), 10)}),
             txt(x + 58, y + dy, 'release order', 'hf-cap', 'start'),
             el('path', {'class': 'hf-link', 'd': P([(x2, y), (x2 + 44, y)])}), el('path', {'class': 'hf-link-head', 'd': chevron((x2, y), (x2 + 44, y), 9)}),
             txt(x2 + 58, y + dy, 'push or pull with ACR', 'hf-cap', 'start')]
    return el('g', {'class': 'hf-legend'}, ''.join(parts))


def build():
    pr = Proj(30, 70, 216)
    A_ = dict(git=0.0, ci=4.0, stg=9.6, hc=14.3, sc=17.3, gate=21.8, prd=26.9, rel=31.4)
    X = {k: pr.p(v, 0) for k, v in A_.items()}
    git, gq = commit3(pr, A_['git'], 0)
    plat, crate, sheet, cq = ci5(pr, A_['ci'], 0)
    stg, sq, sfq, sfc = stack5(pr, A_['stg'], 0)
    prd, pq, pfq, pfc = stack5(pr, A_['prd'], 0)
    flg, fq = flag5(pr, A_['rel'], 0)
    hcs, hq = sign5(pr, A_['hc'], 0, 1.4, 0.45, 'h')
    scs, scq = sign5(pr, A_['sc'], 0, 1.4, 0.45, 's', bad=False)
    G = gate5(pr, A_['gate'], 0)
    HL = {'git': hull(gq), 'ci': hull(cq), 'stg': hull(sq), 'hc': hull(hq), 'sc': hull(scq), 'prd': hull(pq), 'rel': hull(fq)}
    gb, cb, sb, pb, rb, ub = bbox(gq), bbox(cq), bbox(sq), bbox(pq), bbox(fq), bbox(G['up'])
    sa, pa = Cloud(130, 58, 13, 0), Cloud(1215, 300, 10, 0)
    sbx, pbx = sa.bbox(), pa.bbox()
    SI, SC_ = (sa.cx - 18, sa.cy + 10), (sa.cx + 16, sa.cy + 8)
    PI, PC = (pa.cx - 16, pa.cy + 8), (pa.cx + 14, pa.cy + 6)
    o = mainline5(X, HL, pr.p(A_['gate'] - 0.5, 0), pr.p(A_['gate'] + 0.5, 0)) + [G['line']]
    # Held stands below the checks, clear of the gate name: solve for the ground point under a screen target.
    q0, qa, qb = pr.p(0, 0), pr.p(1, 0), pr.p(0, 1)
    u1, v1, u2, v2 = qa[0] - q0[0], qa[1] - q0[1], qb[0] - q0[0], qb[1] - q0[1]
    w1, w2, wd = X['gate'][0] - 146 - q0[0], X['gate'][1] + 71 - q0[1], u1 * v2 - v1 * u2
    HA, HB = (w1 * v2 - w2 * u2) / wd, (u1 * w2 - v1 * w1) / wd
    hx0, hy0 = pr.p(HA, HB)
    hb0, hb1 = pr.p(A_['gate'] - 1.0, 0), (hx0 + 14, hy0 - 34)
    o.append(el('g', {'class': 'hf-branch-g', 'data-ends': 'promotion-gate held', 'data-k': 'alt', 'data-a': 'f'}, kp('hf-branch', P([hb0, hb1]), 'hb', r='0 .8') + kp('hf-branch-head', chevron(hb0, hb1, 8), 'hb', r='.8 1') +
                kt(hx0, hy0 + 41, 'if any check fails', 'hf-cap hf-if-ok', 'middle', 'hb-t')))
    o.append(part('git-push', [git, txt(X['git'][0], gb[3] + 22, 'Git Push', 'hf-name')]))
    o.append(part('ci-build', [plat, crate, sheet, txt(X['ci'][0], cb[3] + 22, 'CI Build', 'hf-name')]))
    o.append(kt(X['ci'][0], cb[3] + 41, 'image and chart 1.4.2', 'hf-cap', 'middle', 'ci-t'))
    o.append(part('staging-group', [stg, txt(X['stg'][0], sb[3] + 22, 'Staging Group', 'hf-name')]))
    o.append(part('health-check', [hcs, txt(X['hc'][0] - 6, X['hc'][1] + 30, 'Health Check', 'hf-name')]))
    o.append(part('sync-check', [scs, txt(X['sc'][0] - 6, X['sc'][1] + 30, 'Sync Check', 'hf-name')]))
    mx, cy = (X['hc'][0] + X['sc'][0]) / 2, X['hc'][1] - 96
    o.append(kt(mx, cy, 'waiting on every', 'hf-cap', 'middle', 'ck-w', r='0 .55') + kt(mx, cy + 19, 'staging cluster', 'hf-cap', 'middle', 'ck-w', r='.45 1'))
    o.append(kt(mx, cy, '1.4.2 passed both checks', 'hf-cap', 'middle', 'ck-ok', r='0 .55') + kt(mx, cy + 19, 'on every staging cluster', 'hf-cap', 'middle', 'ck-ok', r='.45 1'))
    o.append(kt(mx, cy, '1.4.2 failed the health check', 'hf-cap', 'middle', 'ck-x', r='0 .55') + kt(mx, cy + 19, 'on one staging cluster', 'hf-cap', 'middle', 'ck-x', r='.45 1'))
    o.append(part('promotion-gate', [G['back'], G['front'], G['arm'], txt((bbox(G['pts'])[0] + bbox(G['pts'])[2]) / 2, bbox(G['pts'])[3] + 30, 'Promotion Gate', 'hf-name')]))
    hs, hqq = held5(pr, HA, HB, 0.62, 0.42)
    hx, hy = pr.p(HA, HB)
    o.append(el('g', {'class': 'hf-part', 'data-part': 'held', 'data-k': 'alt', 'data-a': 'f'}, hs + kt(hx, hy + 22, 'Held', 'hf-name', 'middle', 'ho-t', r='0 .4') + kt(hx, hy + 41, 'Production stays on 1.4.1', 'hf-cap hf-if-x', 'middle', 'ho-t', r='.3 1')))
    o.append(part('production-group', [prd, txt(X['prd'][0], pb[3] + 22, 'Production Group', 'hf-name')]))
    rx = X['rel'][0] + 26
    o.append(part('released', [flg, kt(rx, rb[3] + 24, 'Released', 'hf-name', 'middle', None, data_watch='')]))
    o.append(kt(rx, rb[3] + 43, '1.4.2 passed in Production', 'hf-cap', 'middle', 'fl-t'))
    o.append(part('staging-acr', [sa.outline(None), txt(sa.cx, sbx[3] + 22, 'Staging ACR', 'hf-name')]))
    o.append(part('production-acr', [pa.outline(None), txt(pa.cx, pbx[1] - 10, 'Production ACR', 'hf-name')]))
    o.append(icons(pr, 'sa-i', 'sa-c', SI, SC_) + icons(pr, 'pa-i', 'pa-c', PI, PC))
    cs = (X['ci'][0] + 2, cb[1] - 6)
    ci = [cs, sa.clip(cs, (190, sa.cy))]
    m = along(ci, at(ci, 46))
    o.append(link5('ps', ci, 'ci-build staging-acr') + kt(m[0] - 22, m[1] + 2, 'pushes image', 'hf-cap', 'end', 'ps-t', r='0 .6') + kt(m[0] - 22, m[1] + 20, 'and chart', 'hf-cap', 'end', 'ps-t', r='.4 1'))
    sp0 = pr.p(A_['stg'] - 0.4, -2.6, 0.6)
    sp = [sp0, sa.clip(sp0, (sa.cx + 20, sa.cy + 10))]
    m = along(sp, 0.5)
    o.append(link5('sp', sp, 'staging-group staging-acr') + kt(m[0] + 34, m[1] - 10, 'pulls chart and image', 'hf-cap', 'start', 'sp-t'))
    gp0 = pr.p(A_['gate'] + 0.9, -0.6, 1.6)
    gp = [gp0, pa.clip(gp0, (pa.cx, pa.cy))]
    m = along(gp, 0.6)
    o.append(link5('pg', gp, 'promotion-gate production-acr') + kt(m[0], m[1] - 38, 'push the same chart', 'hf-cap', 'middle', 'pg-t', r='0 .6') + kt(m[0], m[1] - 20, 'and image, 1.4.2', 'hf-cap', 'middle', 'pg-t', r='.4 1'))
    rp0 = pr.p(A_['prd'] + 0.6, -2.6, 0.6)
    rp = [rp0, pa.clip(rp0, (pa.cx - 20, pa.cy + 10))]
    o.append(link5('pr', rp, 'production-group production-acr') + kt(pa.cx, pbx[3] + 22, 'pulls chart and image', 'hf-cap', 'middle', 'pr-t'))
    for k, q in (('git', gq), ('ci', cq), ('stg', sfq), ('hc', hq), ('sc', scq), ('gate', G['pts']), ('prd', pfq)):
        o.append(halo(q, 'o-' + k, near=(X[k][0] - 60, X[k][1])))
    o.append(legrow(24, 500, 215))
    PX, PY = 391, 8
    # One row: Argo CD, kubectl apply, the Deployment, then the three pods it replaces one at a time, with the node's
    # pull running under the row and out to Staging ACR.
    pu = popup5(PX, PY, 899, 150, ('bottom', PX + 16, PX + 46, (425, 203)), 'u')
    pu.append(kt(PX + 22, PY + 30, 'During a Staging Rollout', 'hf-title', 'start', 'pu-t'))
    pu += card5(PX + 20, PY + 42, 240, 58, 'Argo CD', 'argo', 24)
    pu.append(kt(PX + 36, PY + 89, 'checks ACR every few minutes', 'hf-cap', 'start', 'argo-t'))
    ap = [(PX + 20, PY + 71)]
    ap.append(sa.clip(ap[0], (sa.cx + 10, sa.cy)))
    m = along(ap, 0.5)
    pu.append(link5('ap', ap, 'argo-cd staging-acr') + kt(m[0], m[1] - 19, 'pulls chart', 'hf-cap', 'middle', 'ap-t'))
    pu.append(arrow5([(PX + 264, PY + 71), (PX + 400, PY + 71)], 'apply') + kt(PX + 332, PY + 59, 'kubectl apply', 'hf-mono', 'middle', 'apply-t'))
    pu += card5(PX + 404, PY + 42, 220, 58, 'Deployment', 'dep', 24)
    pu.append(kt(PX + 420, PY + 89, 'app:1.4.1', 'hf-mono', 'start', 'dep-a') + kt(PX + 420, PY + 89, 'app:1.4.1', 'hf-mono hf-dim', 'start', 'dep-b', a='o') +
              kt(PX + 420 + 10 * 0.602 * FS, PY + 89, '> app:1.4.2', 'hf-mono', 'start', 'dep-c'))
    pu.append(arrow5([(PX + 628, PY + 64), (PX + 661, PY + 64)], 'roll') + kp('hf-brace', brace_d(PX + 669, PX + 879, PY + 44), 'brace') +
              kt(PX + 774, PY + 30, 'replace one at a time', 'hf-cap', 'middle', 'roll-t'))
    for i in range(3):
        x = PX + 669 + 74 * i
        pu.append(pod5(x, PY + 52, 62, 38, '1.4.1', False, i + 1, FS) + pod5(x, PY + 52, 62, 38, '1.4.2', True, i + 1, FS))
    pu.append(kt(PX + 774, PY + 112, 'Pods', 'hf-name', 'middle', 'pods-t'))
    # The pull leaves the middle of pod 1's bottom edge; its 738 px to the frame edge land mid gap in the 7 6 dash.
    pq = [(PX + 700, PY + 90), (PX + 700, PY + 128), (PX - 24, PY + 128)]
    pq.append(sa.clip(pq[-1], (sa.cx + 20, sa.cy + 20)))
    pu.append(link5('pp', pq, 'pods staging-acr') + kt(PX + 332, PY + 116, 'node pulls image', 'hf-cap', 'middle', 'pp-t'))
    o.append(el('g', {'class': 'hf-popup'}, ''.join(pu)))
    bl, rows, _ = blocks(MAXC)
    T1 = (24, 352, 446, LH, 22)
    o.append(term5(*T1, rows, 'tm', 1)[0])
    o += tlines(bl, T1)
    o += [travel(pr, 'ps-i', 'image', [ci[0], ci[1], SI], fi=.12), travel(pr, 'ps-c', 'chart', [ci[0], ci[1], SC_], fi=.12),
          travel(pr, 'ap-c', 'chart', [SC_, ap[1], ap[0]], fo=.2),
          *pulls(pr, [SI] + pq[::-1], [(PX + 700 + 74 * i, PY + 79) for i in range(3)], scale=.7),
          travel(pr, 'sp-c', 'chart', [SC_, sp[1], sp[0], sfc], fo=.2), travel(pr, 'sp-i', 'image', [SI, sp[1], sp[0], sfc], fo=.2),
          travel(pr, 'pg-i', 'image', [gp[0], gp[1], PI], fi=.12), travel(pr, 'pg-c', 'chart', [gp[0], gp[1], PC], fi=.12),
          travel(pr, 'pr-c', 'chart', [PC, rp[1], rp[0], pfc], fo=.2), travel(pr, 'pr-i', 'image', [PI, rp[1], rp[0], pfc], fo=.2)]
    return svg5('w', W, H, ''.join(o), '1 2 3'), {'w': W, 'h': H, 'max': 1305}
