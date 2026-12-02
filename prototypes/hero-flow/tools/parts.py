# Hero flow motion: geometry helpers on top of solids.py. Every moving piece carries data-k, its key in
# the timeline, and data-a when it is not a plain stroke: w wipe right, u wipe up, d wipe down, y type, l dashed link
# drawn through a mask, m travel along data-p, r turn the barrier arm, o show or hide at once. data-r 'a b' gives a
# piece its share of the key's progress, and data-o marks a piece the opening frame already shows.
import math
import svgbase, shapes, solids


def f1(v):
    s = ('%.1f' % v).rstrip('0').rstrip('.')
    return '0' if s in ('', '-0') else s


for _m in (svgbase, shapes, solids):
    _m.f = f1

from svgbase import el, txt, P, chevron, along, Cloud, Q, esc
from solids import Proj, obox, commit3, card3, held3, cube_g, card_g, G3, GU, hull, span, bbox, path, vp
from shapes import tot, at

SEGS = [('git', 'ci'), ('ci', 'stg'), ('stg', 'hc'), ('hc', 'sc'), ('sc', 'gate'), ('gate', 'prd'), ('prd', 'rel')]
PART = {'git': 'git-push', 'ci': 'ci-build', 'stg': 'staging-group', 'hc': 'health-check', 'sc': 'sync-check', 'gate': 'promotion-gate', 'prd': 'production-group', 'rel': 'released'}
Q_ = Q


def A(k=None, a=None, r=None, o=False, **kw):
    d = {'data-k': k, 'data-a': a, 'data-r': r, 'data-o': '' if o else None}
    d.update({x.replace('_', '-'): v for x, v in kw.items()})
    return d


def kp(cls, d, k=None, **kw):
    return el('path', {'class': cls, 'd': d, **A(k, **kw)})


def kt(x, y, s, cls, anchor='middle', k=None, **kw):
    return el('text', {'class': cls, 'x': x, 'y': y, 'text-anchor': None if anchor == 'start' else anchor, **A(k, **kw)}, esc(s))


def kg(parts, k=None, cls=None, **kw):
    return el('g', {'class': cls, **A(k, **kw)}, ''.join(parts))


def part(name, parts):
    return el('g', {'class': 'hf-part', 'data-part': name}, ''.join(parts))


def halo(pts, k, d=7.0, near=None):
    h = hull(pts)
    m = len(h)
    sg = 1 if sum(h[i][0] * h[(i + 1) % m][1] - h[(i + 1) % m][0] * h[i][1] for i in range(m)) > 0 else -1

    def nrm(a, b):
        dx, dy = b[0] - a[0], b[1] - a[1]
        L = math.hypot(dx, dy) or 1
        return (sg * dy / L, -sg * dx / L)
    out = []
    for i in range(m):
        n0, n1 = nrm(h[i - 1], h[i]), nrm(h[i], h[(i + 1) % m])
        a0 = math.atan2(n0[1], n0[0])
        da = math.atan2(n0[0] * n1[1] - n0[1] * n1[0], n0[0] * n1[0] + n0[1] * n1[1])
        n = max(1, int(abs(da) / 0.3))
        out += [(h[i][0] + d * math.cos(a0 + da * j / n), h[i][1] + d * math.sin(a0 + da * j / n)) for j in range(n + 1)]
    if near:
        i0 = min(range(len(out)), key=lambda i: math.dist(out[i], near))
        out = out[i0:] + out[:i0]
    return kp('hf-halo', P(out, True), k)


def mainline5(X, HL, gin, gout, g=5.0):
    o = []
    for k, (m0, m1) in enumerate(SEGS, 1):
        p0, h0 = (gout, None) if m0 == 'gate' else (X[m0], HL[m0])
        p1, h1 = (gin, None) if m1 == 'gate' else (X[m1], HL[m1])
        q0, q1 = span(p0, p1, h0, h1, g)
        o.append(el('g', {'class': 'hf-seg', 'data-seg': k, 'data-ends': PART[m0] + ' ' + PART[m1]}, el('path', {'class': 'hf-line', 'd': P([q0, q1])}) + el('path', {'class': 'hf-head', 'd': chevron(q0, q1, 10)})))
    return o


def ci5(pr, a, b, hl=1.25, hw=0.7, h=0.35, k=1.0):
    plat, q = obox(pr, a, b, 1, 0, hl, hw, 0, h)
    cr, q2 = obox(pr, a - 0.5 * hl, b - 0.1, 1, 0, 0.36 * k, 0.36 * k, h, h + 0.72 * k, 'hf-new-solid')
    cd, q3 = card3(pr, a + 0.5 * hl, b + 0.15, h, 0.34 * k, 0.95 * k)
    return plat, kg([cr], 'ci-i', a='u'), kg([cd], 'ci-c', a='u'), q + q2 + q3


def stack5(pr, a, b, la=2.3, lb=1.0, h=0.6, step=1.3, n=3):
    out, pts, q = [], [], []
    for k in range(n - 1, -1, -1):
        bb = b - step * k
        s, q = obox(pr, a, bb, 1, 0, la / 2, lb / 2, 0, h)
        ins = [pr.p(a - la / 2 + 0.28, bb + lb / 2 - 0.2, h), pr.p(a + la / 2 - 0.28, bb + lb / 2 - 0.2, h), pr.p(a + la / 2 - 0.28, bb - lb / 2 + 0.2, h), pr.p(a - la / 2 + 0.28, bb - lb / 2 + 0.2, h)]
        out.append(s + path('hf-detail', ins, True))
        pts += q
    return ''.join(out), pts, q, pr.p(a, b, h / 2)


def sign5(pr, a, b, zc, r, key, bad=True, ux=1.0, uy=0.0):
    ring = vp(pr, a, b, ux, uy, [(r * math.cos(2 * math.pi * j / 40), zc + r * math.sin(2 * math.pi * j / 40)) for j in range(40)])
    q = 0.4 * r
    glass = vp(pr, a, b, ux, uy, [(-q, zc + 1.15 * q), (q, zc + 1.15 * q), (-q, zc - 1.15 * q), (q, zc - 1.15 * q)])
    tick = vp(pr, a, b, ux, uy, [(-0.42 * r, zc - 0.02 * r), (-0.12 * r, zc - 0.32 * r), (0.42 * r, zc + 0.3 * r)])
    c = 0.34 * r
    x1, x2 = vp(pr, a, b, ux, uy, [(-c, zc + c), (c, zc - c)]), vp(pr, a, b, ux, uy, [(c, zc + c), (-c, zc - c)])
    s = (path('hf-pole', [pr.p(a, b, 0), pr.p(a, b, zc - r)]) + path('hf-wait-ring', ring, True) + kp('hf-wait-glass', P(glass, True), 'hg-' + key, o=True) +
         kp('hf-okr', P(ring, True), 'ok-' + key) + kp('hf-tick', P(tick), 'tk-' + key))
    if bad:
        s += kp('hf-badr', P(ring, True), 'bad-' + key) + kp('hf-cross', P(x1) + ' ' + P(x2), 'x-' + key)
    return s, ring + [pr.p(a, b, 0)]


def flag5(pr, a, b, hgt=2.0, fl=0.9, ux=1.0, uy=0.0):
    tri = vp(pr, a, b, ux, uy, [(0, hgt), (fl, hgt - 0.3), (0, hgt - 0.6)])
    s = path('hf-pole', [pr.p(a, b, 0), pr.p(a, b, hgt)]) + path('hf-flag-wait', tri, True) + kp('hf-flag', P(tri, True), 'fl', a='u')
    return s, [pr.p(a, b, 0)] + tri


def gate5(pr, a, b, ux=1.0, uy=0.0, w=1.3, hp=1.2, z=0.95, la=2.95, pw=0.12, side=-1, deg=78):
    # A barrier: the pivot post on one side of the line, a rest post on the other, and an arm across the line that
    # turns up in the plane of the gate. data-t gives the pivot on screen, the screen steps of one unit along the arm
    # and one unit up, and the raised angle.
    cx, cy = -uy, ux
    va, vb = a + side * w * cx, b + side * w * cy
    dx, dy = -side * cx, -side * cy
    ra, rb = a - side * w * cx, b - side * w * cy

    def pt(s, zz):
        return pr.p(va + s * dx, vb + s * dy, zz)
    post, q1 = obox(pr, va, vb, ux, uy, pw, pw, 0, hp)
    cap, q2 = obox(pr, va, vb, ux, uy, pw * 1.7, pw * 1.7, hp, hp + 0.26)
    rest, q3 = obox(pr, ra, rb, ux, uy, pw * 0.8, pw * 0.8, 0, z - 0.09)
    t = 0.085
    corners = [(-0.2, -t), (la, -t), (la, t), (-0.2, t)]
    bar = [pt(s, z + d) for s, d in corners]
    stripes = ' '.join(P([pt(la * q, z - t), pt(la * q, z + t)]) for q in (0.35, 0.6, 0.85))
    P0, E1, E2 = pt(0, z), pt(1, z), pt(0, z + 1)
    turn = ' '.join(f1(v) for v in (P0[0], P0[1], E1[0] - P0[0], E1[1] - P0[1], E2[0] - P0[0], E2[1] - P0[1])) + ' %d' % deg
    cr, sr = math.cos(math.radians(deg)), math.sin(math.radians(deg))
    up = [pt(s * cr - d * sr, z + s * sr + d * cr) for s, d in corners]
    arm = el('g', {'class': 'hf-arm-g', 'data-k': 'arm', 'data-a': 'r', 'data-o': '', 'data-t': turn},
             path('hf-arm', bar, True) + el('path', {'class': 'hf-arm-line', 'd': stripes}) + el('circle', {'class': 'hf-dot', 'cx': P0[0], 'cy': P0[1], 'r': 2}))
    line = el('path', {'class': 'hf-line', 'data-seg': 'p', 'd': P([pr.p(a - 0.45 * ux, b - 0.45 * uy), pr.p(a + 0.45 * ux, b + 0.45 * uy)])})
    return dict(back=post + cap, front=rest, arm=arm, line=line, pts=q1 + q2 + q3 + bar, up=up, top=pr.p(va, vb, hp + 0.26))


def held5(pr, a, b, zc, r, ux=1.0, uy=0.0):
    s, q = held3(pr, a, b, zc, r, ux, uy)
    return kg([s], 'ho', 'hf-held-g', a='u'), q


def travel(pr, k, kind, pts, fi=0.0, fo=0.0, scale=1.0):
    return el('g', {'class': 'hf-trav', 'data-k': k, 'data-a': 'm', 'data-p': ' '.join('%s,%s' % (f1(x), f1(y)) for x, y in pts), 'data-f': '%s %s' % (fi, fo)}, G3[kind](pr, 0, 0, GU[kind] * scale))


def pulls(pr, route, pods, fo=0.15, scale=1.0):
    # The node pulls image 1.4.2 once for each new pod. Every pull shares the dashed route from Staging ACR to the pod
    # row and lands in the pod it replaces, as pp-i1 to pp-i3, fading over the distance of the pull into the nearest pod.
    import math
    tl = lambda p: sum(math.hypot(b[0] - a[0], b[1] - a[1]) for a, b in zip(p, p[1:]))
    fd = fo * min(tl(route + [c]) for c in pods)
    return [travel(pr, 'pp-i%d' % (i + 1), 'image', route + [c], fo=round(fd / tl(route + [c]), 3), scale=scale) for i, c in enumerate(pods)]


def icons(pr, ki, kc, pi, pc, scale=1.0):
    return (el('g', {'class': 'hf-icon', **A(ki, a='o')}, cube_g(pr, pi[0], pi[1], GU['image'] * scale)) +
            el('g', {'class': 'hf-icon', **A(kc, a='o')}, card_g(pr, pc[0], pc[1], GU['chart'] * scale)))


def link5(k, pts, ends):
    return el('g', {'class': 'hf-link-g', 'data-ends': ends}, kp('hf-link', P(pts), k, a='l', r='0 .86') + kp('hf-link-head', chevron(pts[-2], pts[-1], 9), k, r='.86 1'))


def arrow5(pts, k, cls='hf-thin'):
    return kp(cls, P(pts), k, r='0 .85') + kp(cls + '-head', chevron(pts[-2], pts[-1], 7.5), k, r='.85 1')


def brace_d(x0, x1, y, h=7):
    cx = (x0 + x1) / 2
    v = tuple(map(f1, (x0, y + h, x0, y, x0 + h, y, cx - h, y, cx, y, cx, y - h, cx, y, cx + h, y, x1 - h, y, x1, y, x1, y + h)))
    return 'M%s %s Q%s %s %s %s L%s %s Q%s %s %s %s Q%s %s %s %s L%s %s Q%s %s %s %s' % v


def bubble(x, y, w, h, r, tail):
    side, t1, t2, tip = tail
    q = lambda *v: ' '.join(f1(u) for u in v)
    d = 'M' + q(x + r, y)
    if side == 'top':
        d += ' H' + q(t1) + ' L' + q(*tip) + ' L' + q(t2, y)
    d += ' H' + q(x + w - r) + ' A' + q(r, r) + ' 0 0 1 ' + q(x + w, y + r) + ' V' + q(y + h - r) + ' A' + q(r, r) + ' 0 0 1 ' + q(x + w - r, y + h) + ((' H' + q(t2) + ' L' + q(*tip) + ' L' + q(t1, y + h)) if side == 'bottom' else '') + ' H' + q(x + r) + ' A' + q(r, r) + ' 0 0 1 ' + q(x, y + h - r)
    if side == 'left':
        d += ' V' + q(t2) + ' L' + q(*tip) + ' L' + q(x, t1)
    return d + ' V' + q(y + r) + ' A' + q(r, r) + ' 0 0 1 ' + q(x + r, y) + ' Z'


def popup5(x, y, w, h, tail, wipe):
    d = bubble(x, y, w, h, 14, tail)
    return [kg([el('path', {'class': 'hf-pfill', 'd': d})], 'pu-b', a=wipe), kp('hf-pframe', d, 'pu-f')]


def card5(x, y, w, h, name, k, nb):
    return [el('rect', {'class': 'hf-box', 'x': x, 'y': y, 'width': w, 'height': h, 'rx': 8, **A(k, r='0 .7')}), kt(x + 16, y + nb, name, 'hf-name', 'start', k, r='.4 1')]


def pod5(x, y, w, h, ver, new, i, fs):
    c = ('n' if new else 'p') + str(i)
    return el('rect', {'class': 'hf-pod-new' if new else 'hf-pod', 'x': x, 'y': y, 'width': w, 'height': h, 'rx': 7, **A(c + 'r')}) + kt(x + w / 2, y + h / 2 + 0.33 * fs, ver, 'hf-mono', 'middle', c + 't')


BLOCKS = [
    ('git', None, '$ git push origin main', 0),
    ('dk1', None, '$ docker push staging.azurecr.io/app:1.4.2', 0),
    ('hl1', None, '$ helm push app-1.4.2.tgz oci://staging.azurecr.io/helm', 0),
    ('ro1', None, '$ kubectl rollout status deploy/app', 0),
    ('w1', 'ro1', 'Waiting for deployment "app"\nrollout to finish: 1 out of 3\nnew replicas have been updated...', 0),
    ('w2', 'ro1', 'Waiting for deployment "app"\nrollout to finish: 2 out of 3\nnew replicas have been updated...', 0),
    ('w3', 'ro1', 'Waiting for deployment "app"\nrollout to finish: 1 old replicas\nare pending termination...', 0),
    ('ok1', 'ro1', 'deployment "app" successfully rolled out', 0),
    ('ag1', None, '$ argocd app get app', 0),
    ('hh1', 'ag1', 'Health Status: Healthy', 0),
    ('sy1', 'hh1', 'Sync Status: Synced to 1.4.2', 0),
    ('hd', 'ag1', 'Health Status: Degraded', 0),
    ('sy3', 'hd', 'Sync Status: Synced to 1.4.2', 0),
    ('held', 'sy3', 'held: health check failed', 0),
    ('dk2', None, '$ docker push production.azurecr.io/app:1.4.2', 1),
    ('hl2', None, '$ helm push app-1.4.2.tgz oci://production.azurecr.io/helm', 1),
    ('ro2', None, '$ kubectl rollout status deploy/app', 1),
    ('ok2', 'ro2', 'deployment "app" successfully rolled out', 1),
    ('ag2', None, '$ argocd app get app', 1),
    ('hh2', 'ag2', 'Health Status: Healthy', 1),
    ('sy2', 'hh2', 'Sync Status: Synced to 1.4.2', 1),
]


def wrap(s, n):
    out = []
    for seg_ in s.split('\n'):
        start, line = len(out), ''
        for w in seg_.split(' '):
            if line and len(line) + 1 + len(w) > n:
                out.append(line)
                line = w
            else:
                line = (line + ' ' + w) if line else w
            # A path longer than the line breaks before its last single slash that fits, or after a double slash,
            # the way a long address breaks in print.
            while len(line) > n:
                cuts = [i for i in range(1, n + 1) if line[i] == '/' and line[i - 1] != '/' and line[i + 1:i + 2] != '/']
                cuts += [i + 2 for i in range(n - 1) if line[i:i + 2] == '//']
                if not cuts:
                    break
                out.append(line[:max(cuts)])
                line = line[max(cuts):]
        out.append(line)
        # No short last line: while the last line of a wrapped part is short, it takes the word before it.
        while len(out) - start > 1 and len(out[-1]) < 14 and ' ' in out[-2]:
            head, word = out[-2].rsplit(' ', 1)
            if len(word) + 1 + len(out[-1]) > n:
                break
            out[-2:] = [head, word + ' ' + out[-1]]
    return out


def blocks(n, n2=None):
    end, res = {}, []
    for k, after, s, late in BLOCKS:
        lines = wrap(s, n2 if (late and n2) else n)
        r0 = end[after] if after else 0
        end[k] = r0 + len(lines)
        res.append((k, r0, lines, late))
    return res, max(end[b[0]] for b in BLOCKS if not b[3]), max(end[b[0]] for b in BLOCKS if b[3])


def term5(x, y, w, lh, bar, rows, k, idx, r=8):
    # The frame fits its text. Between the bar and the foot the body scales in Y and the foot moves with it, so the
    # frame shows as many rows as the lines on screen need (data-a z; data-z: row height and rows drawn, then the
    # body's top and height on the body).
    h = bar + 14 + lh * rows
    zk, hb = 'tz%d' % idx, h - bar - r
    fx = lambda *v: ' '.join(f1(u) for u in v)
    top = el('rect', {'class': 'hf-pfill', 'x': x, 'y': y, 'width': w, 'height': bar + r, 'rx': r})
    rim = 'M' + fx(x, y + bar) + ' V' + fx(y + r) + ' A' + fx(r, r) + ' 0 0 1 ' + fx(x + r, y) + ' H' + fx(x + w - r) + ' A' + fx(r, r) + ' 0 0 1 ' + fx(x + w, y + r) + ' V' + fx(y + bar)
    sides = 'M' + fx(x, y + bar) + ' V' + fx(y + h - r) + ' M' + fx(x + w, y + bar) + ' V' + fx(y + h - r)
    body = el('g', {'data-k': zk, 'data-a': 'z', 'data-z': fx(lh, rows, y + bar, hb)},
              el('rect', {'class': 'hf-pfill', 'x': x, 'y': y + bar - 0.5, 'width': w, 'height': hb + 1}) + el('path', {'class': 'hf-thin', 'd': sides}))
    fd = 'M' + fx(x, y + h - r) + ' A' + fx(r, r) + ' 0 0 0 ' + fx(x + r, y + h) + ' H' + fx(x + w - r) + ' A' + fx(r, r) + ' 0 0 0 ' + fx(x + w, y + h - r)
    foot = el('g', {'data-k': zk, 'data-a': 'z', 'data-z': fx(lh, rows)}, el('path', {'class': 'hf-pfill', 'd': fd + ' Z'}) + el('path', {'class': 'hf-thin', 'd': fd}))
    rule = el('path', {'class': 'hf-term-line', 'd': P([(x, y + bar), (x + w, y + bar)])})
    dots = ''.join(el('circle', {'class': 'hf-term-dot', 'cx': x + 14 + 11 * j, 'cy': y + bar / 2, 'r': 3}) for j in range(3))
    return el('g', {'class': 'hf-term-g', 'data-k': k, 'data-a': 'd', 'data-term': idx}, top + body + foot + el('path', {'class': 'hf-thin', 'd': rim}) + rule + dots), h


def tlines(bl, T1, T2=None, pad=14, pad2=None):
    out = []
    for k, r0, lines, late in bl:
        x, y, w, lh, bar = T2 if (late and T2) else T1
        px = pad2 if (late and T2 and pad2 is not None) else pad
        n, c = sum(len(s) for s in lines), 0
        for i, s in enumerate(lines):
            body = esc(s)
            if s.startswith('$ '):
                # The prompt is ink-2 and the command name blue (accent-3), the way a shell colors a command apart from
                # its arguments. The arguments and every output line stay ink, and no character moves or changes.
                cmd, _, rest = s[2:].partition(' ')
                body = ('<tspan class=' + Q + 'hf-dim' + Q + '>$</tspan> <tspan class=' + Q + 'hf-cmd' + Q + '>' + esc(cmd) +
                        '</tspan>' + (' ' + esc(rest) if rest else ''))
            out.append(el('text', {'class': 'hf-mono hf-tl', 'x': x + px, 'y': y + bar + 8 + lh * (r0 + i + 0.78), 'data-k': 'y' + k, 'data-a': 'y', 'data-row': r0 + i, 'data-tn': 2 if (late and T2) else 1, 'data-r': '%.3f %.3f' % (c / n, (c + len(s)) / n), 'data-n': len(s)}, body))
            c += len(s)
    return out


def legend5(x, y, gap, lines, dy=5, lh=18):
    parts = [el('path', {'class': 'hf-line', 'd': P([(x, y), (x + 44, y)])}), el('path', {'class': 'hf-head', 'd': chevron((x, y), (x + 44, y), 10)}), txt(x + 58, y + dy, 'release order', 'hf-cap', 'start'),
             el('path', {'class': 'hf-link', 'd': P([(x, y + gap), (x + 44, y + gap)])}), el('path', {'class': 'hf-link-head', 'd': chevron((x, y + gap), (x + 44, y + gap), 9)})]
    parts += [txt(x + 58, y + gap + dy + lh * j, s, 'hf-cap', 'start') for j, s in enumerate(lines)]
    return el('g', {'class': 'hf-legend'}, ''.join(parts))


def svg5(mode, w, h, body, order):
    return el('svg', {'xmlns': 'http://www.w3.org/2000/svg', 'class': 'hf-svg hf-' + mode, 'viewBox': '0 0 %d %d' % (w, h), 'data-ord': order, 'focusable': 'false'}, body)
