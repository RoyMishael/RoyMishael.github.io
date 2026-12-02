# The axonometric ground of the drawings (its plan turned 25 degrees, z up), solids standing
# on it, upright clouds and 3D glyphs. Every label stays upright and flat to the screen.
import math
from svgbase import f, el, grp, part, txt, P, chevron, along, Cloud, Q, seg, thin, pod, terminal

C30 = math.cos(math.pi / 6)
NAMES = {'git': 'git-push', 'ci': 'ci-build', 'stg': 'staging-group', 'hc': 'health-check', 'sc': 'sync-check', 'gate': 'promotion-gate', 'prd': 'production-group', 'rel': 'released'}
SEGS = [('git', 'ci'), ('ci', 'stg'), ('stg', 'hc'), ('hc', 'sc'), ('sc', 'gate'), ('gate', 'prd'), ('prd', 'rel')]
GU = {'image': 11, 'chart': 19}


class Proj:
    def __init__(self, s, ox, oy, th=-25.0):
        t = math.radians(th)
        co, si = math.cos(t), math.sin(t)
        self.EA = ((co - si) * C30, (co + si) / 2)
        self.EB = (-(si + co) * C30, (co - si) / 2)
        self.s, self.ox, self.oy = s, ox, oy
        self.V = (-self.EB[0], self.EA[0], self.EA[0] * self.EB[1] - self.EB[0] * self.EA[1])

    def p(self, a, b, z=0.0):
        return (self.ox + (a * self.EA[0] + b * self.EB[0]) * self.s, self.oy + (a * self.EA[1] + b * self.EB[1] - z) * self.s)

    def plan(self, x, y):
        X, Y = (x - self.ox) / self.s, (y - self.oy) / self.s
        d = self.EA[0] * self.EB[1] - self.EB[0] * self.EA[1]
        return ((X * self.EB[1] - self.EB[0] * Y) / d, (self.EA[0] * Y - X * self.EA[1]) / d)


def path(cls, pts, close=False):
    return el('path', {'class': cls, 'd': P(pts, close)})


def vp(pr, a, b, ux, uy, pts):
    return [pr.p(a + i * ux, b + i * uy, z) for i, z in pts]


def obox(pr, ca, cb, ux, uy, hl, hw, z0, z1, cls='hf-solid'):
    wx, wy = -uy, ux
    V = {}
    for i in (-1, 1):
        for j in (-1, 1):
            for k in (0, 1):
                V[(i, j, k)] = pr.p(ca + i * hl * ux + j * hw * wx, cb + i * hl * uy + j * hw * wy, z1 if k else z0)
    faces = [((ux, uy, 0), [(1, -1, 0), (1, 1, 0), (1, 1, 1), (1, -1, 1)]), ((-ux, -uy, 0), [(-1, -1, 0), (-1, 1, 0), (-1, 1, 1), (-1, -1, 1)]),
             ((wx, wy, 0), [(-1, 1, 0), (1, 1, 0), (1, 1, 1), (-1, 1, 1)]), ((-wx, -wy, 0), [(-1, -1, 0), (1, -1, 0), (1, -1, 1), (-1, -1, 1)]),
             ((0, 0, 1), [(-1, -1, 1), (1, -1, 1), (1, 1, 1), (-1, 1, 1)])]
    out = ''.join(path(cls, [V[k] for k in ks], True) for n, ks in faces if n[0] * pr.V[0] + n[1] * pr.V[1] + n[2] * pr.V[2] > 1e-6)
    return out, list(V.values())


def drum(pr, a, b, r, h):
    c0, c1 = pr.p(a, b, 0), pr.p(a, b, h)
    rx, ry = 1.2247 * r * pr.s, 0.7071 * r * pr.s
    A = 'A%s %s 0 ' % (f(rx), f(ry))
    q = lambda c, dx: '%s %s' % (f(c[0] + dx), f(c[1]))
    fill = 'M' + q(c0, -rx) + ' ' + A + '0 0 ' + q(c0, rx) + ' L' + q(c1, rx) + ' ' + A + '0 0 ' + q(c1, -rx) + ' Z'
    top = 'M' + q(c1, -rx) + ' ' + A + '1 1 ' + q(c1, rx) + ' ' + A + '1 1 ' + q(c1, -rx)
    pts = [(c0[0] + rx * math.cos(math.pi * k / 12), c0[1] + ry * math.sin(math.pi * k / 12)) for k in range(13)]
    pts += [(c1[0] + rx * math.cos(math.pi + math.pi * k / 12), c1[1] + ry * math.sin(math.pi + math.pi * k / 12)) for k in range(13)]
    return el('path', {'class': 'hf-solid', 'd': fill}) + el('path', {'class': 'hf-edge', 'd': top}), pts, c1, rx, ry


def commit3(pr, a, b, r=0.5, h=0.32):
    s, pts, c1, rx, ry = drum(pr, a, b, r, h)
    return s + el('ellipse', {'class': 'hf-dot', 'cx': c1[0], 'cy': c1[1], 'rx': rx * 0.3, 'ry': ry * 0.3}), pts


def card3(pr, a, b, z0, hw, h, ux=1.0, uy=0.0, fo=0.22):
    out = vp(pr, a, b, ux, uy, [(-hw, z0), (hw, z0), (hw, z0 + h - fo), (hw - fo, z0 + h), (-hw, z0 + h)])
    fold = vp(pr, a, b, ux, uy, [(hw - fo, z0 + h), (hw - fo, z0 + h - fo), (hw, z0 + h - fo)])
    l1 = vp(pr, a, b, ux, uy, [(-hw + 0.14, z0 + h * 0.55), (hw - 0.14, z0 + h * 0.55)])
    l2 = vp(pr, a, b, ux, uy, [(-hw + 0.14, z0 + h * 0.3), (hw - 0.14, z0 + h * 0.3)])
    return path('hf-new', out, True) + el('path', {'class': 'hf-new-line', 'd': P(fold) + ' ' + P(l1) + ' ' + P(l2)}), out


def ci3(pr, a, b, hl=1.25, hw=0.7, h=0.35, k=1.0):
    plat, q = obox(pr, a, b, 1, 0, hl, hw, 0, h)
    cr, q2 = obox(pr, a - 0.5 * hl, b - 0.1, 1, 0, 0.36 * k, 0.36 * k, h, h + 0.72 * k, 'hf-new-solid')
    cd, q3 = card3(pr, a + 0.5 * hl, b + 0.15, h, 0.34 * k, 0.95 * k)
    return plat + cr + cd, q + q2 + q3


def stack3(pr, a, b, la=2.3, lb=1.0, h=0.6, step=1.3, n=3):
    out, pts = [], []
    for k in range(n - 1, -1, -1):
        bb = b - step * k
        s, q = obox(pr, a, bb, 1, 0, la / 2, lb / 2, 0, h)
        ins = [pr.p(a - la / 2 + 0.28, bb + lb / 2 - 0.2, h), pr.p(a + la / 2 - 0.28, bb + lb / 2 - 0.2, h), pr.p(a + la / 2 - 0.28, bb - lb / 2 + 0.2, h), pr.p(a - la / 2 + 0.28, bb - lb / 2 + 0.2, h)]
        out.append(s + path('hf-detail', ins, True))
        pts += q
    return ''.join(out), pts


def sign3(pr, a, b, zc, r, ux=1.0, uy=0.0):
    disc = vp(pr, a, b, ux, uy, [(r * math.cos(2 * math.pi * k / 40), zc + r * math.sin(2 * math.pi * k / 40)) for k in range(40)])
    k = 0.4 * r
    glass = vp(pr, a, b, ux, uy, [(-k, zc + 1.15 * k), (k, zc + 1.15 * k), (-k, zc - 1.15 * k), (k, zc - 1.15 * k)])
    tick = vp(pr, a, b, ux, uy, [(-0.42 * r, zc - 0.02 * r), (-0.12 * r, zc - 0.32 * r), (0.42 * r, zc + 0.3 * r)])
    post = path('hf-pole', [pr.p(a, b, 0), pr.p(a, b, zc - r)])
    return post, path('hf-wait-ring', disc, True) + path('hf-wait-glass', glass, True), path('hf-ok', disc, True) + path('hf-tick', tick), disc + [pr.p(a, b, 0)]


def gate3(pr, a, b, w=0.85, h=1.7, ux=1.0, uy=0.0, pw=0.08, lt=0.22, lo=0.2, lw=0.1):
    wx, wy = -uy, ux
    bk, q1 = obox(pr, a - w * wx, b - w * wy, ux, uy, pw, pw, 0, h)
    fr, q2 = obox(pr, a + w * wx, b + w * wy, ux, uy, pw, pw, 0, h)
    li, q3 = obox(pr, a, b, wx, wy, w + lo, lw, h, h + lt)
    pl = el('path', {'class': 'hf-line hf-pass-line', 'd': P([pr.p(a - 0.45 * ux, b - 0.45 * uy), pr.p(a + 0.45 * ux, b + 0.45 * uy)])})
    return pl + bk + fr + li, q1 + q2 + q3


def flag3(pr, a, b, hgt=2.0, fl=0.9, ux=1.0, uy=0.0):
    tri = vp(pr, a, b, ux, uy, [(0, hgt), (fl, hgt - 0.3), (0, hgt - 0.6)])
    pole = path('hf-pole', [pr.p(a, b, 0), pr.p(a, b, hgt)])
    return pole + path('hf-flag-wait hf-only-step', tri, True) + path('hf-flag hf-only-done', tri, True), [pr.p(a, b, 0)] + tri


def held3(pr, a, b, zc, r, ux=1.0, uy=0.0):
    t0 = math.pi / 8
    oc = vp(pr, a, b, ux, uy, [(r * math.cos(t0 + k * math.pi / 4), zc + r * math.sin(t0 + k * math.pi / 4)) for k in range(8)])
    bar = vp(pr, a, b, ux, uy, [(-0.52 * r, zc + 0.14 * r), (0.52 * r, zc + 0.14 * r), (0.52 * r, zc - 0.14 * r), (-0.52 * r, zc - 0.14 * r)])
    post = path('hf-pole', [pr.p(a, b, 0), pr.p(a, b, zc - r * math.cos(t0))])
    return post + path('hf-held', oc, True) + path('hf-held-bar', bar, True), oc + [pr.p(a, b, 0)]


def cube_g(pr, x, y, u):
    ea, eb = pr.EA, pr.EB
    V = lambda i, j, k: (x + (i * ea[0] + j * eb[0]) * u, y + (i * ea[1] + j * eb[1] - k) * u)
    h = 0.5
    A, B, C, D, E, F, G = V(-h, h, -h), V(h, h, -h), V(h, -h, -h), V(h, -h, h), V(-h, -h, h), V(-h, h, h), V(h, h, h)
    return path('hf-new', [A, B, C, D, E, F], True) + el('path', {'class': 'hf-new-line', 'd': P([F, G, D]) + ' ' + P([B, G])})


def card_g(pr, x, y, u):
    ea = pr.EA
    V = lambda i, k: (x + i * ea[0] * u, y + (i * ea[1] - k) * u)
    w, h, fo = 0.4, 0.6, 0.22
    out = [V(-w, -h), V(w, -h), V(w, h - fo), V(w - fo, h), V(-w, h)]
    inner = P([V(w - fo, h), V(w - fo, h - fo), V(w, h - fo)]) + ' ' + P([V(-w + 0.16, 0.12), V(w - 0.16, 0.12)]) + ' ' + P([V(-w + 0.16, -0.2), V(w - 0.16, -0.2)])
    return path('hf-new', out, True) + el('path', {'class': 'hf-new-line', 'd': inner})


G3 = {'image': cube_g, 'chart': card_g}


def link3(pr, i, pts, glyphs=(), labels=(), ends='', frame=None, k=1.0):
    parts = [el('path', {'class': 'hf-link', 'd': P(pts)}), el('path', {'class': 'hf-link-head', 'd': chevron(pts[-2], pts[-1], 9)})]
    for kind, t in glyphs:
        x, y = along(pts, t)
        parts.append(grp('%s-%s' % (i, kind), [G3[kind](pr, x, y, GU[kind] * k)], 'hf-glyph'))
    parts += [txt(*lb) for lb in labels]
    return grp(i, parts, 'hf-link-g' + (' hf-only-' + frame if frame else ''), data_ends=ends)


def hull(pts):
    pts = sorted(set((round(x, 2), round(y, 2)) for x, y in pts))
    if len(pts) < 3:
        return pts
    cr = lambda o, a, b: (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
    lo, up = [], []
    for q in pts:
        while len(lo) >= 2 and cr(lo[-2], lo[-1], q) <= 0:
            lo.pop()
        lo.append(q)
    for q in reversed(pts):
        while len(up) >= 2 and cr(up[-2], up[-1], q) <= 0:
            up.pop()
        up.append(q)
    return lo[:-1] + up[:-1]


def _dseg(q, a, b):
    dx, dy = b[0] - a[0], b[1] - a[1]
    L = dx * dx + dy * dy
    t = 0 if L == 0 else max(0, min(1, ((q[0] - a[0]) * dx + (q[1] - a[1]) * dy) / L))
    return math.hypot(q[0] - a[0] - t * dx, q[1] - a[1] - t * dy)


def _inside(h, q):
    sg = 0
    for i in range(len(h)):
        a, b = h[i], h[(i + 1) % len(h)]
        c = (b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0])
        if abs(c) < 1e-9:
            continue
        s = 1 if c > 0 else -1
        if sg == 0:
            sg = s
        elif s != sg:
            return False
    return True


def clear(h, q, g):
    if not h:
        return True
    if len(h) > 2 and _inside(h, q):
        return False
    return min(_dseg(q, h[i], h[(i + 1) % len(h)]) for i in range(len(h))) >= g


def span(p0, p1, h0, h1, g=5.0, n=600):
    pts = [(p0[0] + (p1[0] - p0[0]) * k / n, p0[1] + (p1[1] - p0[1]) * k / n) for k in range(n + 1)]
    i0 = next(k for k in range(n + 1) if clear(h0, pts[k], g))
    i1 = next(k for k in range(n, -1, -1) if clear(h1, pts[k], g))
    return pts[i0], pts[i1]


def bbox(pts):
    xs, ys = [q[0] for q in pts], [q[1] for q in pts]
    return min(xs), min(ys), max(xs), max(ys)


def mainline(p, X, HL, gin, gout):
    o = []
    for k, (m0, m1) in enumerate(SEGS, 1):
        p0, h0 = (gout, None) if m0 == 'gate' else (X[m0], HL[m0])
        p1, h1 = (gin, None) if m1 == 'gate' else (X[m1], HL[m1])
        q0, q1 = span(p0, p1, h0, h1)
        o.append(seg(p + 'line-%d' % k, [q0, q1], NAMES[m0] + ' ' + NAMES[m1]))
    return o
