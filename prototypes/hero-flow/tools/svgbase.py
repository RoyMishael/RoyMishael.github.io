# Basic SVG helpers for the flow hero drawings. Static geometry only, no motion.
import math

Q = chr(34)

def f(v):
    s = ('%.2f' % v).rstrip('0').rstrip('.')
    return '0' if s in ('', '-0') else s

def el(tag, a=None, body=None):
    out = [tag]
    for k, v in (a or {}).items():
        if v is None:
            continue
        out.append(k + '=' + Q + (f(v) if isinstance(v, (int, float)) else str(v)) + Q)
    h = ' '.join(out)
    return '<%s/>' % h if body is None else '<%s>%s</%s>' % (h, body, tag)

def esc(s):
    return s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')

def grp(i, parts, cls=None, **kw):
    a = {'id': i, 'class': cls}
    for k, v in kw.items():
        a[k.replace('_', '-')] = v
    return el('g', a, ''.join(parts))

def part(i, name, parts):
    return grp(i, parts, 'hf-part', data_part=name)

def txt(x, y, s, cls, anchor='middle', i=None):
    return el('text', {'id': i, 'class': cls, 'x': x, 'y': y, 'text-anchor': None if anchor == 'start' else anchor}, esc(s))

def P(pts, close=False):
    return 'M' + ' L'.join('%s %s' % (f(x), f(y)) for x, y in pts) + (' Z' if close else '')

def chevron(p0, p1, size=9.0, spread=0.6):
    dx, dy = p1[0] - p0[0], p1[1] - p0[1]
    d = math.hypot(dx, dy)
    ux, uy = dx / d, dy / d
    bx, by = p1[0] - ux * size, p1[1] - uy * size
    nx, ny = -uy * size * spread, ux * size * spread
    return P([(bx + nx, by + ny), p1, (bx - nx, by - ny)])

def along(pts, t):
    L = [math.dist(pts[k], pts[k + 1]) for k in range(len(pts) - 1)]
    s = sum(L) * t
    for k, l in enumerate(L):
        if s <= l or k == len(L) - 1:
            u = min(s / l, 1) if l else 0
            return (pts[k][0] + (pts[k + 1][0] - pts[k][0]) * u, pts[k][1] + (pts[k + 1][1] - pts[k][1]) * u)
        s -= l

def chart(cx, cy, k=1.0):
    q = lambda pts: [(cx + x * k, cy + y * k) for x, y in pts]
    return (el('path', {'class': 'hf-new', 'd': P(q([(-8, -11), (3, -11), (8, -6), (8, 11), (-8, 11)]), True)}) +
            el('path', {'class': 'hf-new-line', 'd': ' '.join([P(q([(3, -11), (3, -6), (8, -6)])), P(q([(-4, -1), (4, -1)])), P(q([(-4, 4), (4, 4)]))])}))

def cube(cx, cy, k=1.0):
    r = 10.5 * k
    a = r * 0.866
    return (el('path', {'class': 'hf-new', 'd': P([(cx, cy - r), (cx + a, cy - r / 2), (cx + a, cy + r / 2), (cx, cy + r), (cx - a, cy + r / 2), (cx - a, cy - r / 2)], True)}) +
            el('path', {'class': 'hf-new-line', 'd': P([(cx - a, cy - r / 2), (cx, cy), (cx + a, cy - r / 2)]) + ' ' + P([(cx, cy), (cx, cy + r)])}))

GLYPH = {'chart': chart, 'image': cube}

# Cloud: compass arcs meeting at cusps, closed by a straight ground line, then tilted.
BP = [(-4.0, 1.1, 1.5), (-2.6, -0.6, 1.7), (0.4, -1.3, 2.3), (3.4, -0.7, 1.9), (5.2, 1.1, 1.5)]

def _meet(c1, c2):
    (x1, y1, r1), (x2, y2, r2) = c1, c2
    d = math.dist((x1, y1), (x2, y2))
    a = (r1 * r1 - r2 * r2 + d * d) / (2 * d)
    h = math.sqrt(max(r1 * r1 - a * a, 0))
    px, py = x1 + a * (x2 - x1) / d, y1 + a * (y2 - y1) / d
    p = (px + h * (y2 - y1) / d, py - h * (x2 - x1) / d)
    q = (px - h * (y2 - y1) / d, py + h * (x2 - x1) / d)
    return p if p[1] < q[1] else q

def _hit(p, q, a, b):
    r = (q[0] - p[0], q[1] - p[1])
    s = (b[0] - a[0], b[1] - a[1])
    den = r[0] * s[1] - r[1] * s[0]
    if abs(den) < 1e-9:
        return None
    t = ((a[0] - p[0]) * s[1] - (a[1] - p[1]) * s[0]) / den
    u = ((a[0] - p[0]) * r[1] - (a[1] - p[1]) * r[0]) / den
    return t if 0 <= t <= 1 and 0 <= u <= 1 else None

class Cloud:
    def __init__(self, cx, cy, s, rot):
        self.cx, self.cy, self.rot = cx, cy, rot
        C = [((x - 0.6) * s, (y + 0.5) * s, r * s) for x, y, r in BP]
        pts = [(C[0][0], C[0][1] + C[0][2])] + [_meet(C[k], C[k + 1]) for k in range(len(C) - 1)] + [(C[-1][0], C[-1][1] + C[-1][2])]
        d = 'M%s %s' % (f(pts[0][0]), f(pts[0][1]))
        poly = []
        for k, c in enumerate(C):
            a, b = pts[k], pts[k + 1]
            ta = math.atan2(a[1] - c[1], a[0] - c[0])
            span = (math.atan2(b[1] - c[1], b[0] - c[0]) - ta) % (2 * math.pi)
            d += ' A%s %s 0 %d 1 %s %s' % (f(c[2]), f(c[2]), 1 if span > math.pi else 0, f(b[0]), f(b[1]))
            n = max(6, int(span * c[2] / 2))
            poly += [(c[0] + c[2] * math.cos(ta + span * j / n), c[1] + c[2] * math.sin(ta + span * j / n)) for j in range(n)]
        poly.append(pts[-1])
        self.d = d + ' Z'
        self.poly = [self.world(p) for p in poly]

    def world(self, p):
        t = math.radians(self.rot)
        c, s = math.cos(t), math.sin(t)
        return (self.cx + p[0] * c - p[1] * s, self.cy + p[0] * s + p[1] * c)

    def bbox(self):
        xs = [p[0] for p in self.poly]
        ys = [p[1] for p in self.poly]
        return min(xs), min(ys), max(xs), max(ys)

    def clip(self, p0, p1, gap=6):
        best = None
        n = len(self.poly)
        for k in range(n):
            t = _hit(p0, p1, self.poly[k], self.poly[(k + 1) % n])
            if t is not None and (best is None or t < best):
                best = t
        if best is None:
            return p1
        t = max(0.0, best - gap / math.dist(p0, p1))
        return (p0[0] + (p1[0] - p0[0]) * t, p0[1] + (p1[1] - p0[1]) * t)

    def outline(self, i):
        return el('path', {'id': i, 'class': 'hf-cloud-line', 'd': self.d, 'transform': 'translate(%s %s) rotate(%s)' % (f(self.cx), f(self.cy), f(self.rot))})

def link(i, pts, glyphs=(), label=None, ends='', k=1.0):
    parts = [el('path', {'class': 'hf-link', 'd': P(pts)}), el('path', {'class': 'hf-link-head', 'd': chevron(pts[-2], pts[-1], 9)})]
    for kind, t in glyphs:
        x, y = along(pts, t)
        parts.append(grp('%s-%s' % (i, kind), [GLYPH[kind](x, y, k)], 'hf-glyph'))
    if label:
        parts.append(txt(*label))
    return grp(i, parts, 'hf-link-g', data_ends=ends)

def seg(i, pts, ends):
    return grp(i, [el('path', {'class': 'hf-line', 'd': P(pts)}), el('path', {'class': 'hf-head', 'd': chevron(pts[-2], pts[-1], 10)})], 'hf-seg', data_ends=ends)

def thin(pts, cls='hf-thin'):
    return el('path', {'class': cls, 'd': P(pts)}) + el('path', {'class': cls + '-head', 'd': chevron(pts[-2], pts[-1], 7.5)})

def hexa(cx, cy, r):
    return P([(cx + r * math.cos(math.radians(30 + 60 * k)), cy + r * math.sin(math.radians(30 + 60 * k))) for k in range(6)], True)

def card(x, y, w, h):
    u = 13 if w >= 60 else 9.5
    pods = ''.join(el('rect', {'class': 'hf-detail', 'x': x + u * 0.7 + k * u, 'y': y + h - u, 'width': u * 0.7, 'height': u * 0.45, 'rx': 1.5}) for k in range(3))
    return el('rect', {'class': 'hf-box', 'x': x, 'y': y, 'width': w, 'height': h, 'rx': 6}) + el('path', {'class': 'hf-detail', 'd': hexa(x + u, y + u, u * 0.46)}) + pods

def stack(x, y, w, h, dx, dy):
    return ''.join(card(x + dx * k, y - dy * k, w, h) for k in (2, 1, 0))

def ring(cx, cy, r):
    return el('circle', {'class': 'hf-ok', 'cx': cx, 'cy': cy, 'r': r}) + el('path', {'class': 'hf-tick', 'd': P([(cx - r * .42, cy + r * .02), (cx - r * .12, cy + r * .32), (cx + r * .42, cy - r * .3)])})

def octagon(cx, cy, R):
    pts = [(cx + R * math.cos(math.radians(22.5 + 45 * k)), cy + R * math.sin(math.radians(22.5 + 45 * k))) for k in range(8)]
    return el('path', {'class': 'hf-held', 'd': P(pts, True)}) + el('rect', {'class': 'hf-held-bar', 'x': cx - R * .52, 'y': cy - R * .14, 'width': R * 1.04, 'height': R * .28, 'rx': R * .07})

def gate(cx, cy, w, h, rot=0):
    x0, x1, y0, y1 = cx - w / 2, cx + w / 2, cy - h / 2, cy + h / 2
    body = (el('path', {'class': 'hf-gate', 'd': ' '.join([P([(x0, y1), (x0, y0)]), P([(x1, y1), (x1, y0)]), P([(x0 - 6, y0), (x1 + 6, y0)])])}) +
            el('path', {'class': 'hf-line', 'd': P([(x0, cy), (x1, cy)])}))
    return el('g', {'transform': ('rotate(%s %s %s)' % (f(rot), f(cx), f(cy))) if rot else None}, body)

def flag(x, y0, y1, w):
    return el('path', {'class': 'hf-pole', 'd': P([(x, y1), (x, y0)])}) + el('path', {'class': 'hf-flag', 'd': P([(x + 1, y0 + 1), (x + w, y0 + w * .33), (x + 1, y0 + w * .66)], True)})

def commit(cx, cy, r):
    return el('circle', {'class': 'hf-box hf-commit', 'cx': cx, 'cy': cy, 'r': r}) + el('circle', {'class': 'hf-dot', 'cx': cx, 'cy': cy, 'r': r * .36})

def pod(i, x, y, w, h, ver, new):
    return grp(i, [el('rect', {'class': 'hf-pod-new' if new else 'hf-pod', 'x': x, 'y': y, 'width': w, 'height': h, 'rx': 7}), txt(x + w / 2, y + h / 2 + 4.5, ver, 'hf-mono')], 'hf-pod-g', data_version=ver)

def terminal(i, x, y, w, lines, lh):
    bar = 22
    h = bar + 14 + lh * len(lines)
    parts = [el('rect', {'class': 'hf-term', 'x': x, 'y': y, 'width': w, 'height': h, 'rx': 8}), el('path', {'class': 'hf-term-line', 'd': P([(x, y + bar), (x + w, y + bar)])})]
    parts += [el('circle', {'class': 'hf-term-dot', 'cx': x + 14 + 11 * k, 'cy': y + bar / 2, 'r': 3}) for k in range(3)]
    for k, s in enumerate(lines):
        body = esc(s)
        if s.startswith('$ '):
            body = '<tspan class=' + Q + 'hf-dim' + Q + '>$</tspan> ' + esc(s[2:])
        parts.append(el('text', {'class': 'hf-mono', 'x': x + 14, 'y': y + bar + 8 + lh * (k + 0.78)}, body))
    return part(i, 'terminal', parts), h
