# Middle motion layout, 960 x 560, for heroes 760 to 1219 px wide: the desktop ground, solids and release line at a
# larger scale, Staging ACR below the start of the line, Production ACR at the top right, and the staging rollout
# pop-up as an overlay over the right of the drawing. The terminal opens at the top of the pop-up and, when the pop-up
# closes, opens again in the free band at the bottom, so it never covers the checks or the promotion.
# Words are 17.8 px and names 18.8 px: 14 px or more from a 760 px hero, where the drawing is 760 px wide.
from parts import *

W, H, LH, FS, MAXC, MAXC2 = 960, 560, 25, 17.8, 35, 57
LATE = {'ag1', 'hh1', 'sy1', 'hd', 'sy3', 'held', 'dk2', 'hl2', 'ro2', 'ok2', 'ag2', 'hh2', 'sy2'}


def mblocks():
    end, res = {}, []
    for k, after, s, _ in BLOCKS:
        late = k in LATE
        lines = wrap(s, MAXC2 if late else MAXC)
        r0 = end[after] if after else 0
        end[k] = r0 + len(lines)
        res.append((k, r0, lines, late))
    return res, max(end[b[0]] for b in res if not b[3]), max(end[b[0]] for b in res if b[3])


def build():
    pr = Proj(21, 52, 175)
    S_ = dict(git=0.0, ci=4.0, stg=9.0, hc=15.4, sc=19.8, gate=24.2, prd=29.0, rel=33.0)
    PL = {k: (v, 0.0) for k, v in S_.items()}
    X = {k: pr.p(*PL[k]) for k in PL}
    git, gq = commit3(pr, *PL['git'], r=0.55, h=0.32)
    plat, crate, sheet, cq = ci5(pr, *PL['ci'], hl=1.15, hw=0.62, h=0.3, k=0.85)
    stg, sq, sfq, sfc = stack5(pr, *PL['stg'], la=2.1, lb=0.95, h=0.55, step=1.15)
    prd, pq, pfq, pfc = stack5(pr, *PL['prd'], la=2.1, lb=0.95, h=0.55, step=1.15)
    flg, fq = flag5(pr, *PL['rel'], hgt=2.1, fl=0.95)
    hcs, hq = sign5(pr, *PL['hc'], 1.45, 0.5, 'h')
    scs, scq = sign5(pr, *PL['sc'], 1.45, 0.5, 's', bad=False)
    ga, gb_ = PL['gate']
    G = gate5(pr, ga, gb_, 1.0, 0.0, w=1.1, hp=1.1, z=0.9, la=2.55, pw=0.11)
    HL = {'git': hull(gq), 'ci': hull(cq), 'stg': hull(sq), 'hc': hull(hq), 'sc': hull(scq), 'prd': hull(pq), 'rel': hull(fq)}
    gb, cb, sb, pb, rb = bbox(gq), bbox(cq), bbox(sq), bbox(pq), bbox(fq)
    sa, pa = Cloud(122, 372, 10.5, 0), Cloud(872, 118, 10.5, 0)
    sbx, pbx = sa.bbox(), pa.bbox()
    SI, SC_ = (sa.cx - 18, sa.cy + 10), (sa.cx + 16, sa.cy + 8)
    PI, PC = (pa.cx - 18, pa.cy + 10), (pa.cx + 16, pa.cy + 8)
    o = mainline5(X, HL, pr.p(ga - 0.5, gb_), pr.p(ga + 0.5, gb_)) + [G['line']]
    hb0, hb1 = pr.p(ga, 1.35), pr.p(ga, 2.9)
    o.append(el('g', {'class': 'hf-branch-g', 'data-ends': 'promotion-gate held', 'data-k': 'alt', 'data-a': 'f'}, kp('hf-branch', P([hb0, hb1]), 'hb', r='0 .8') + kp('hf-branch-head', chevron(hb0, hb1, 8), 'hb', r='.8 1') +
                kt(pr.p(ga, 3.7)[0] - 14, pr.p(ga, 3.7)[1] + 31, 'if any check fails', 'hf-cap hf-if-ok', 'middle', 'hb-t')))
    o.append(part('git-push', [git, txt(X['git'][0], gb[3] + 24, 'Git Push', 'hf-name')]))
    o.append(part('ci-build', [plat, crate, sheet, txt(X['ci'][0], cb[1] - 12, 'CI Build', 'hf-name')]))
    o.append(part('staging-group', [stg, txt(330, sb[1] - 12, 'Staging Group', 'hf-name', 'end')]))
    o.append(part('health-check', [hcs, txt(X['hc'][0], X['hc'][1] + 40, 'Health Check', 'hf-name')]))
    o.append(part('sync-check', [scs, txt(X['sc'][0], X['sc'][1] + 46, 'Sync Check', 'hf-name')]))
    mx, ccy = X['hc'][0] + 20, X['hc'][1] - 77
    o.append(kt(mx, ccy, 'waiting on every', 'hf-cap', 'middle', 'ck-w', r='0 .55') + kt(mx, ccy + 22, 'staging cluster', 'hf-cap', 'middle', 'ck-w', r='.45 1'))
    o.append(kt(mx, ccy, '1.4.2 passed both checks', 'hf-cap', 'middle', 'ck-ok', r='0 .55') + kt(mx, ccy + 22, 'on every staging cluster', 'hf-cap', 'middle', 'ck-ok', r='.45 1'))
    o.append(kt(mx, ccy, '1.4.2 failed the health check', 'hf-cap', 'middle', 'ck-x', r='0 .55') + kt(mx, ccy + 22, 'on one staging cluster', 'hf-cap', 'middle', 'ck-x', r='.45 1'))
    o.append(part('promotion-gate', [G['back'], G['front'], G['arm'], txt(X['gate'][0] + 8, X['gate'][1] - 92, 'Promotion Gate', 'hf-name', 'middle')]))
    hs, hqq = held5(pr, ga, 3.7, 0.6, 0.42)
    hx, hy = pr.p(ga, 3.7)
    o.append(el('g', {'class': 'hf-part', 'data-part': 'held', 'data-k': 'alt', 'data-a': 'f'}, hs + kt(hx + 18, hy + 6, 'Held', 'hf-name', 'start', 'ho-t', r='0 .35') +
                kt(hx - 14, hy + 31, 'Production stays', 'hf-cap hf-if-x', 'middle', 'ho-t', r='.25 .7') + kt(hx - 14, hy + 52, 'on 1.4.1', 'hf-cap hf-if-x', 'middle', 'ho-t', r='.55 1')))
    o.append(part('production-group', [prd, txt(X['prd'][0], pb[3] + 30, 'Production Group', 'hf-name')]))
    o.append(part('released', [flg, kt(845, rb[3] + 26, 'Released', 'hf-name', 'start', None, data_watch='')]))
    o.append(kt(952, rb[3] + 52, '1.4.2 passed in Production', 'hf-cap', 'end', 'fl-t'))
    o.append(part('staging-acr', [sa.outline(None), txt(sa.cx, sbx[3] + 26, 'Staging ACR', 'hf-name')]))
    o.append(part('production-acr', [pa.outline(None), txt(pa.cx, pbx[1] - 12, 'Production ACR', 'hf-name')]))
    o.append(icons(pr, 'sa-i', 'sa-c', SI, SC_) + icons(pr, 'pa-i', 'pa-c', PI, PC))
    cs = (X['ci'][0] - 4, cb[3] + 4)
    ci = [cs, sa.clip(cs, (sa.cx + 10, sa.cy))]
    m = along(ci, 0.45)
    o.append(link5('ps', ci, 'ci-build staging-acr') + kt(m[0] - 14, m[1] - 4, 'pushes image', 'hf-cap', 'end', 'ps-t', r='0 .6') + kt(m[0] - 14, m[1] + 18, 'and chart', 'hf-cap', 'end', 'ps-t', r='.4 1'))
    sp0 = (sfc[0] - 8, sfc[1] + 14)
    sp = [sp0, sa.clip(sp0, (sa.cx + 30, sa.cy))]
    m = along(sp, 0.5)
    o.append(link5('sp', sp, 'staging-group staging-acr') + kt(m[0] + 16, m[1] + 38, 'pulls chart and image', 'hf-cap', 'start', 'sp-t'))
    gp0 = pr.p(ga + 0.6, -0.6, 1.6)
    gp = [gp0, pa.clip(gp0, (pa.cx - 20, pa.cy + 10))]
    o.append(link5('pg', gp, 'promotion-gate production-acr') + kt(742, 150, 'push the same chart', 'hf-cap', 'end', 'pg-t', r='0 .6') + kt(742, 172, 'and image, 1.4.2', 'hf-cap', 'end', 'pg-t', r='.4 1'))
    rp0 = pr.p(PL['prd'][0] + 0.5, -2.6, 0.55)
    rp = [rp0, pa.clip(rp0, (pa.cx + 10, pa.cy + 10))]
    o.append(link5('pr', rp, 'production-group production-acr') + kt(850, 226, 'pulls chart', 'hf-cap', 'start', 'pr-t', r='0 .55') + kt(850, 248, 'and image', 'hf-cap', 'start', 'pr-t', r='.45 1'))
    for k, q in (('git', gq), ('ci', cq), ('stg', sfq), ('hc', hq), ('sc', scq), ('gate', G['pts']), ('prd', pfq)):
        o.append(halo(q, 'o-' + k, near=(X[k][0] - 50, X[k][1] - 10)))
    o.append(legend5(20, 490, 26, ['push or pull with ACR'], 6))
    PX, PY, PW, PH = 336, 8, 616, 544
    pu = popup5(PX, PY, PW, PH, ('left', 172, 212, (322, 208)), 'w')
    pu.append(kt(PX + 20, PY + 32, 'During a Staging Rollout', 'hf-title', 'start', 'pu-t'))
    bl, rows, rows2 = mblocks()
    T1 = (PX + 18, PY + 44, 408, LH, 22)
    T2 = (300, 416, 648, LH, 22)
    th = 22 + 14 + LH * rows
    ay = PY + 44 + th + 18
    pu += card5(PX + 20, ay, 296, 72, 'Argo CD', 'argo', 28)
    pu.append(kt(PX + 36, ay + 58, 'checks ACR every few minutes', 'hf-cap', 'start', 'argo-t'))
    # The chart pull leaves the card's left edge level and crosses the pop-up frame square on, so it plainly starts at
    # Argo CD, then runs left under the Staging Group with its label beneath it and drops to Staging ACR.
    ry = ay + 56
    ap = [(PX + 20, ry), (226, ry)]
    ap.append(sa.clip(ap[-1], (sa.cx + 30, sa.cy)))
    pu.append(link5('ap', ap, 'argo-cd staging-acr') + kt((PX + 226) / 2, ry + 30, 'pulls chart', 'hf-cap', 'middle', 'ap-t'))
    dy = ay + 72 + 44
    pu.append(arrow5([(PX + 80, ay + 76), (PX + 80, dy - 4)], 'apply') + kt(PX + 94, ay + 104, 'kubectl apply', 'hf-mono', 'start', 'apply-t'))
    pu += card5(PX + 20, dy, 296, 72, 'Deployment', 'dep', 28)
    pu.append(kt(PX + 36, dy + 58, 'app:1.4.1', 'hf-mono', 'start', 'dep-a') + kt(PX + 36, dy + 58, 'app:1.4.1', 'hf-mono hf-dim', 'start', 'dep-b', a='o') +
              kt(PX + 36 + 10 * 0.602 * FS, dy + 58, '> app:1.4.2', 'hf-mono', 'start', 'dep-c'))
    px0 = PX + 336
    pu.append(arrow5([(PX + 316, dy + 36), (px0 + 128, dy + 36), (px0 + 128, dy + 62)], 'roll') + kp('hf-brace', brace_d(px0, px0 + 256, dy + 70), 'brace') + kt(px0 + 12, dy + 26, 'replace one at a time', 'hf-cap', 'start', 'roll-t'))
    for i in range(3):
        x = px0 + 92 * i
        pu.append(pod5(x, dy + 82, 72, 46, '1.4.1', False, i + 1, FS) + pod5(x, dy + 82, 72, 46, '1.4.2', True, i + 1, FS))
    pu.append(kt(px0 + 128, dy + 154, 'Pods', 'hf-name', 'middle', 'pods-t'))
    pq = [(px0, dy + 105), (px0 - 12, dy + 105), (px0 - 12, dy + 168), (PX + 6, dy + 168)]
    pq.append(sa.clip(pq[-1], (sa.cx + 30, sa.cy + 20)))
    pu.append(link5('pp', pq, 'pods staging-acr') + kt(px0 - 24, dy + 198, 'node pulls image', 'hf-cap', 'end', 'pp-t'))
    o.append(el('g', {'class': 'hf-popup'}, ''.join(pu)))
    o.append(term5(*T1, rows, 'tm', 1)[0])
    o.append(term5(*T2, rows2, 'tm2', 2)[0])
    o += tlines(bl, T1, T2)
    o += [travel(pr, 'ps-i', 'image', [ci[0], ci[1], SI], fi=.12), travel(pr, 'ps-c', 'chart', [ci[0], ci[1], SC_], fi=.12),
          travel(pr, 'ap-c', 'chart', [SC_] + ap[::-1], fo=.2),
          *pulls(pr, [SI] + pq[::-1], [(px0 + 36 + 92 * i, dy + 105) for i in range(3)]),
          travel(pr, 'sp-c', 'chart', [SC_, sp[1], sp[0], sfc], fo=.2), travel(pr, 'sp-i', 'image', [SI, sp[1], sp[0], sfc], fo=.2),
          travel(pr, 'pg-i', 'image', [gp[0], gp[1], PI], fi=.12), travel(pr, 'pg-c', 'chart', [gp[0], gp[1], PC], fi=.12),
          travel(pr, 'pr-c', 'chart', [PC, rp[1], rp[0], pfc], fo=.2), travel(pr, 'pr-i', 'image', [PI, rp[1], rp[0], pfc], fo=.2)]
    return svg5('m', W, H, ''.join(o), '1 2 3').replace('<svg ', '<svg data-late="12" ', 1), {'w': W, 'h': H, 'max': 960}
