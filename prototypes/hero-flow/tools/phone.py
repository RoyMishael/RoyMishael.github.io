# Phone motion layout, 390 wide: the release line straight down the screen across the tilted ground, the parts as
# solids on it, upright clouds on the right, and the staging rollout pop-up as an overlay below the Staging Group.
# Words are 18.1 px and names 19.1 px, so every word stays at 14 px or more down to a 302 px hero. A second terminal
# opens over the finished staging half for the promotion, so the first one, over the Production half, can close
# first. It starts just right of the solids and holds 27 characters, so a registry path wraps only at a slash.
import math
from parts import *

W, H, LH, FS, N1, N2 = 390, 900, 24, 18.1, 31, 27
SB = 186
DL = 100
XP = {'data-k': 'xp', 'data-a': 'v', 'data-m': '1 0 0 1 0 %d' % -DL}


def xwrap(s, dl):
    # The line from the gate to Production Group stretches while the lower half moves down, and its head moves with it.
    import re

    def find(tag):
        a = s.index('<path class=' + Q + tag + Q)
        b = s.index('>', a) + 1
        if s[b - 2] != '/':
            b = s.index('</path>', a) + 7
        return a, b
    a, b = find('hf-line')
    h, e = find('hf-head')
    v = [float(n) for n in re.findall('[-0-9.]+', s[a:b].split(' d=')[1])]
    y0, y1 = min(v[1], v[3]), max(v[1], v[3])
    k = (y1 - y0 - dl) / (y1 - y0)
    m1 = el('g', {'data-k': 'xp', 'data-a': 'v', 'data-m': '1 0 0 %.4f 0 %.2f' % (k, y0 * (1 - k))}, s[a:b])
    return s[:a] + m1 + s[b:h] + el('g', XP, s[h:e]) + s[e:]



def build():
    pr, XL, NX = Proj(16, 34, 0), 34, 84
    Y = dict(git=40, ci=128, stg=218, hc=306, sc=376, gate=478, prd=690, rel=800)
    X = {k: (XL, y) for k, y in Y.items()}
    PL = {k: pr.plan(XL, y) for k, y in Y.items()}
    o0, o1 = pr.plan(XL, 0), pr.plan(XL, 16)
    ux, uy = o1[0] - o0[0], o1[1] - o0[1]
    nn = math.hypot(ux, uy)
    ux, uy = ux / nn, uy / nn
    wx, wy = -uy, ux
    git, gq = commit3(pr, *PL['git'], r=0.6, h=0.35)
    plat, crate, sheet, cq = ci5(pr, *PL['ci'], hl=1.15, hw=0.62, h=0.3, k=0.8)
    stg, sq, sfq, sfc = stack5(pr, *PL['stg'], la=2.0, lb=0.9, h=0.5, step=1.05)
    prd, pq, pfq, pfc = stack5(pr, *PL['prd'], la=2.0, lb=0.9, h=0.5, step=1.05)
    flg, fq = flag5(pr, *PL['rel'], hgt=2.2, fl=1.0)
    hcs, hq = sign5(pr, *PL['hc'], 1.5, 0.6, 'h')
    scs, scq = sign5(pr, *PL['sc'], 1.5, 0.6, 's', bad=False)
    g = PL['gate']
    G = gate5(pr, g[0], g[1], ux, uy, w=0.85, hp=1.0, z=0.8, la=2.05, pw=0.1)
    HL = {'git': hull(gq), 'ci': hull(cq), 'stg': hull(sq), 'hc': hull(hq), 'sc': hull(scq), 'prd': hull(pq), 'rel': hull(fq)}
    sa, pa = Cloud(322, 118, 8.5, 0), Cloud(312, 620, 8.5, 0)
    sbx, pbx = sa.bbox(), pa.bbox()
    SI, SC_ = (sa.cx - 12, sa.cy + 8), (sa.cx + 11, sa.cy + 6)
    PI, PC = (pa.cx - 12, pa.cy + 8), (pa.cx + 11, pa.cy + 6)
    o = mainline5(X, HL, pr.p(g[0] - 0.5 * ux, g[1] - 0.5 * uy), pr.p(g[0] + 0.5 * ux, g[1] + 0.5 * uy)) + [G['line']]
    o[5] = xwrap(o[5], DL)
    lo = [o.pop(6)]
    hb0, hb1 = pr.p(g[0] - 1.6 * wx, g[1] - 1.6 * wy), pr.p(g[0] - 12.6 * wx, g[1] - 12.6 * wy)
    ha = (g[0] - 13.57 * wx, g[1] - 13.57 * wy)
    o.append(el('g', {'class': 'hf-branch-g', 'data-ends': 'promotion-gate held', 'data-k': 'alt', 'data-a': 'f'}, kp('hf-branch', P([hb0, hb1]), 'hb', r='0 .85') + kp('hf-branch-head', chevron(hb0, hb1, 8), 'hb', r='.85 1') +
                ''))
    o.append(part('git-push', [git, txt(NX, Y['git'] + 6, 'Git Push', 'hf-name', 'start')]))
    o.append(part('ci-build', [plat, crate, sheet, txt(NX, Y['ci'] - 16, 'CI Build', 'hf-name', 'start')]))
    o.append(part('staging-group', [stg, txt(NX + 2, Y['stg'] - 4, 'Staging Group', 'hf-name', 'start')]))
    o.append(part('health-check', [hcs, txt(NX, Y['hc'] - 18, 'Health Check', 'hf-name', 'start')]))
    o.append(part('sync-check', [scs, txt(NX, Y['sc'] - 18, 'Sync Check', 'hf-name', 'start')]))
    cy = Y['sc'] + 10
    o.append(kt(NX, cy, 'waiting on every staging cluster', 'hf-cap', 'start', 'ck-w'))
    o.append(kt(NX, cy, '1.4.2 passed both checks', 'hf-cap', 'start', 'ck-ok', r='0 .55') + kt(NX, cy + 22, 'on every staging cluster', 'hf-cap', 'start', 'ck-ok', r='.45 1'))
    o.append(kt(NX, cy, '1.4.2 failed the health check', 'hf-cap', 'start', 'ck-x', r='0 .55') + kt(NX, cy + 22, 'on one staging cluster', 'hf-cap', 'start', 'ck-x', r='.45 1'))
    o.append(part('promotion-gate', [G['back'], G['front'], G['arm'], txt(66, Y['gate'] - 32, 'Promotion Gate', 'hf-name', 'start')]))
    hs, hqq = held5(pr, ha[0], ha[1], 0.9, 0.6, -wx, -wy)
    hx = pr.p(*ha)[0]
    o.append(el('g', {'class': 'hf-part', 'data-part': 'held', 'data-k': 'alt', 'data-a': 'f'}, hs + kt(hx, Y['gate'] + 28, 'Held', 'hf-name', 'middle', 'ho-t', r='0 .35') + kt(hx, Y['gate'] + 50, 'if any check fails', 'hf-cap hf-if-ok', 'middle', 'hb-t') +
                kt(hx, Y['gate'] + 50, 'Production', 'hf-cap hf-if-x', 'middle', 'ho-t', r='.25 .7') + kt(hx, Y['gate'] + 72, 'stays on 1.4.1', 'hf-cap hf-if-x', 'middle', 'ho-t', r='.55 1')))
    lo.append(part('production-group', [prd, txt(NX + 2, Y['prd'] - 4, 'Production Group', 'hf-name', 'start')]))
    lo.append(part('released', [flg, kt(NX, Y['rel'] - 16, 'Released', 'hf-name', 'start', None, data_watch='')]))
    lo.append(kt(NX, Y['rel'] + 4, '1.4.2 passed in Production', 'hf-cap', 'start', 'fl-t'))
    o.append(part('staging-acr', [sa.outline(None), txt(sa.cx, sbx[1] - 10, 'Staging ACR', 'hf-name')]))
    lo.append(part('production-acr', [pa.outline(None), txt(pa.cx, pbx[1] - 10, 'Production ACR', 'hf-name')]))
    o.append(icons(pr, 'sa-i', 'sa-c', SI, SC_, 0.8))
    lo.append(icons(pr, 'pa-i', 'pa-c', PI, PC, 0.8))
    ci = [(64, Y['ci'])]
    ci.append(sa.clip(ci[0], (sa.cx, Y['ci'])))
    o.append(link5('ps', ci, 'ci-build staging-acr') + kt(NX, Y['ci'] + 26, 'pushes image', 'hf-cap', 'start', 'ps-t', r='0 .6') + kt(NX, Y['ci'] + 48, 'and chart', 'hf-cap', 'start', 'ps-t', r='.4 1'))
    sp = [(80, Y['stg'] + 12), (346, Y['stg'] + 12)]
    sp.append(sa.clip(sp[1], (346, sa.cy)))
    o.append(link5('sp', sp, 'staging-group staging-acr') + kt(NX + 2, Y['stg'] + 44, 'pulls chart and image', 'hf-cap', 'start', 'sp-t'))
    gp = [(58, Y['gate'] + 14), (58, pa.cy - 8)]
    gp.append(pa.clip(gp[1], (pa.cx, pa.cy - 8)))
    o.append(link5('pg', gp, 'promotion-gate production-acr') + kt(72, Y['gate'] + 88, 'push the same chart', 'hf-cap', 'start', 'pg-t', r='0 .6') + kt(72, Y['gate'] + 110, 'and image, 1.4.2', 'hf-cap', 'start', 'pg-t', r='.4 1'))
    rq = [(80, Y['prd'] + 10), (350, Y['prd'] + 10)]
    rq.append(pa.clip(rq[1], (350, pa.cy)))
    lo.append(link5('pr', rq, 'production-group production-acr') + kt(NX + 2, Y['prd'] + 36, 'pulls chart and image', 'hf-cap', 'start', 'pr-t'))
    for k, q in (('git', gq), ('ci', cq), ('stg', sfq), ('hc', hq), ('sc', scq), ('gate', G['pts']), ('prd', pfq)):
        (lo if k == 'prd' else o).append(halo(q, 'o-' + k, d=6, near=(XL, Y[k] - 30)))
    lo.append(legend5(12, 856, 26, ['push or pull with ACR'], 6))
    pu = popup5(4, 240, 382, 392, ('top', 26, 54, (40, 231)), 'd')
    pu.append(kt(24, 270, 'During a Staging Rollout', 'hf-title', 'start', 'pu-t'))
    pu += card5(24, 284, 290, 70, 'Argo CD', 'argo', 27)
    pu.append(kt(40, 340, 'checks ACR every few minutes', 'hf-cap', 'start', 'argo-t'))
    ap = [(314, 319), (350, 319)]
    ap.append(sa.clip(ap[1], (350, sa.cy)))
    pu.append(link5('ap', ap, 'argo-cd staging-acr') + kt(344, 232, 'pulls chart', 'hf-cap', 'end', 'ap-t'))
    pu.append(arrow5([(100, 358), (100, 398)], 'apply') + kt(112, 384, 'kubectl apply', 'hf-mono', 'start', 'apply-t'))
    pu += card5(24, 402, 290, 70, 'Deployment', 'dep', 27)
    pu.append(kt(40, 458, 'app:1.4.1', 'hf-mono', 'start', 'dep-a') + kt(40, 458, 'app:1.4.1', 'hf-mono hf-dim', 'start', 'dep-b', a='o') + kt(40 + 10 * 0.602 * FS, 458, '> app:1.4.2', 'hf-mono', 'start', 'dep-c'))
    pu.append(arrow5([(120, 476), (120, 506)], 'roll') + kp('hf-brace', brace_d(24, 254, 514), 'brace') + kt(132, 498, 'replace one at a time', 'hf-cap', 'start', 'roll-t'))
    for i in range(3):
        x = 24 + 82 * i
        pu.append(pod5(x, 526, 66, 44, '1.4.1', False, i + 1, FS) + pod5(x, 526, 66, 44, '1.4.2', True, i + 1, FS))
    pu.append(kt(139, 594, 'Pods', 'hf-name', 'middle', 'pods-t'))
    pq = [(254, 548), (362, 548)]
    pq.append(sa.clip(pq[1], (362, sa.cy)))
    pu.append(link5('pp', pq, 'pods staging-acr') + kt(356, 612, 'node pulls image', 'hf-cap', 'end', 'pp-t'))
    o.append(el('g', {'class': 'hf-popup'}, ''.join(pu)))
    bl, r1, r2 = blocks(N1)
    TB = (12, 12, 366, LH, 22)
    band = term5(*TB, max(r1, r2), 'tm', 1)[0] + ''.join(tlines(bl, TB))
    o += [travel(pr, 'ps-i', 'image', [ci[0], ci[1], SI], fi=.12, scale=.8), travel(pr, 'ps-c', 'chart', [ci[0], ci[1], SC_], fi=.12, scale=.8),
          travel(pr, 'ap-c', 'chart', [SC_] + ap[::-1], fo=.2, scale=.8),
          *pulls(pr, [SI] + pq[::-1], [(57 + 82 * i, 548) for i in range(3)], scale=.8),
          travel(pr, 'sp-c', 'chart', [SC_] + sp[::-1] + [sfc], fo=.2, scale=.8), travel(pr, 'sp-i', 'image', [SI] + sp[::-1] + [sfc], fo=.2, scale=.8),
          travel(pr, 'pg-i', 'image', gp + [PI], fi=.12, scale=.8), travel(pr, 'pg-c', 'chart', gp + [PC], fi=.12, scale=.8),
          el('g', XP, travel(pr, 'pr-c', 'chart', [PC] + rq[::-1] + [pfc], fo=.2, scale=.8) + travel(pr, 'pr-i', 'image', [PI] + rq[::-1] + [pfc], fo=.2, scale=.8))]
    o.insert(6, el('g', XP, ''.join(lo)))
    return svg5('t', W, H + SB, band + el('g', {'transform': 'translate(0 %d)' % SB}, ''.join(o)), '3 2 1'), {'w': W, 'h': H + SB, 'max': 430}
