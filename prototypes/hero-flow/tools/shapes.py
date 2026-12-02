# Helpers on top of svgbase.py: diagonal clouds, cards that carry their name, a brace, waiting checks and frame classes.
import math
from svgbase import *


class Cloud2(Cloud):
    # Lies on a diagonal plane like the Blueprint cloud: squashed, sheared, then turned.
    def __init__(self, cx, cy, s, rot=20, sq=0.85, sh=-0.35):
        t = math.radians(rot)
        c, n = math.cos(t), math.sin(t)
        self.m = (c, n, c * sh - n * sq, n * sh + c * sq)
        Cloud.__init__(self, cx, cy, s, rot)
        C = [((x - 0.6) * s, (y + 0.5) * s, r * s) for x, y, r in BP]
        self.g0 = self.world((C[0][0], C[0][1] + C[0][2]))
        self.g1 = self.world((C[-1][0], C[-1][1] + C[-1][2]))

    def world(self, p):
        a, b, c, d = self.m
        return (self.cx + a * p[0] + c * p[1], self.cy + b * p[0] + d * p[1])

    def outline(self, i):
        a, b, c, d = self.m
        return el('path', {'id': i, 'class': 'hf-cloud-line', 'd': self.d, 'vector-effect': 'non-scaling-stroke',
                           'transform': 'matrix(%.4f %.4f %.4f %.4f %s %s)' % (a, b, c, d, f(self.cx), f(self.cy))})


def tot(pts):
    return sum(math.dist(pts[k], pts[k + 1]) for k in range(len(pts) - 1))

def at(pts, d):
    return min(1.0, d / tot(pts))

def box(x, y, w, h, r=8):
    return el('rect', {'class': 'hf-box', 'x': x, 'y': y, 'width': w, 'height': h, 'rx': r})

def svg2(p, cls, w, h, label, body):
    return el('svg', {'xmlns': 'http://www.w3.org/2000/svg', 'id': p[:-1], 'class': 'hf-svg ' + cls, 'viewBox': '0 0 %d %d' % (w, h),
                      'role': 'img', 'aria-label': label}, body)

def link2(i, pts, glyphs=(), labels=(), ends='', k=1.0, frame=None):
    parts = [el('path', {'class': 'hf-link', 'd': P(pts)}), el('path', {'class': 'hf-link-head', 'd': chevron(pts[-2], pts[-1], 9)})]
    for kind, t in glyphs:
        x, y = along(pts, t)
        parts.append(grp('%s-%s' % (i, kind), [GLYPH[kind](x, y, k)], 'hf-glyph'))
    parts += [txt(*lb) for lb in labels]
    return grp(i, parts, 'hf-link-g' + (' hf-only-' + frame if frame else ''), data_ends=ends)

def only(frame, i, parts, cls='hf-note'):
    return grp(i, parts, cls + ' hf-only-' + frame)

def ncard(x, y, w, h, name, sub):
    return [box(x, y, w, h), txt(x + 16, y + 24, name, 'hf-name', 'start'), sub]

def deploy_line(x, y):
    return el('text', {'class': 'hf-mono', 'x': x, 'y': y}, '<tspan class=' + Q + 'hf-dim' + Q + '>app:1.4.1</tspan> &gt; app:1.4.2')

def brace(x0, x1, y, h=7):
    cx = (x0 + x1) / 2
    v = tuple(map(f, (x0, y + h, x0, y, x0 + h, y, cx - h, y, cx, y, cx, y - h, cx, y, cx + h, y, x1 - h, y, x1, y, x1, y + h)))
    return el('path', {'class': 'hf-brace', 'd': 'M%s %s Q%s %s %s %s L%s %s Q%s %s %s %s Q%s %s %s %s L%s %s Q%s %s %s %s' % v})

def waiting(cx, cy, r):
    k = r * 0.4
    return (el('circle', {'class': 'hf-wait-ring', 'cx': cx, 'cy': cy, 'r': r}) +
            el('path', {'class': 'hf-wait-glass', 'd': P([(cx - k, cy - k * 1.15), (cx + k, cy - k * 1.15), (cx - k, cy + k * 1.15), (cx + k, cy + k * 1.15)], True)}))

def check(p, key, name, cx, cy, r, nx, ny, anchor='middle'):
    return part(p + key, key, [grp(p + key + '-wait', [waiting(cx, cy, r)], 'hf-only-step'), grp(p + key + '-pass', [ring(cx, cy, r)], 'hf-only-done'),
                               txt(nx, ny, name, 'hf-name', anchor)])

def gate2(cx, cy, w, h, rot=0):
    x0, x1, y0, y1 = cx - w / 2, cx + w / 2, cy - h / 2, cy + h / 2
    body = (el('path', {'class': 'hf-gate', 'd': ' '.join([P([(x0, y1), (x0, y0)]), P([(x1, y1), (x1, y0)]), P([(x0 - 6, y0), (x1 + 6, y0)])])}) +
            el('path', {'class': 'hf-line hf-pass-line', 'd': P([(x0, cy), (x1, cy)])}))
    return el('g', {'transform': ('rotate(%s %s %s)' % (f(rot), f(cx), f(cy))) if rot else None}, body)

def flags(x, y0, y1, w):
    pts = [(x + 1, y0 + 1), (x + w, y0 + w * .33), (x + 1, y0 + w * .66)]
    return (el('path', {'class': 'hf-pole', 'd': P([(x, y1), (x, y0)])}) + el('path', {'class': 'hf-flag-wait hf-only-step', 'd': P(pts, True)}) +
            el('path', {'class': 'hf-flag hf-only-done', 'd': P(pts, True)}))

def legend2(p, x, y, dash, gap=28, lh=18):
    parts = [el('path', {'class': 'hf-line', 'd': P([(x, y), (x + 44, y)])}), el('path', {'class': 'hf-head', 'd': chevron((x, y), (x + 44, y), 10)}),
             txt(x + 58, y + 5, 'release order', 'hf-cap', 'start'),
             el('path', {'class': 'hf-link', 'd': P([(x, y + gap), (x + 44, y + gap)])}), el('path', {'class': 'hf-link-head', 'd': chevron((x, y + gap), (x + 44, y + gap), 9)})]
    parts += [txt(x + 58, y + gap + 5 + lh * k, s, 'hf-cap', 'start') for k, s in enumerate(dash)]
    return grp(p + 'legend', parts, 'hf-legend')

def popup_frame(x, y, w, h, tail):
    return [el('rect', {'class': 'hf-frame', 'x': x, 'y': y, 'width': w, 'height': h, 'rx': 14}), el('path', {'class': 'hf-tail', 'd': P(tail)})]
