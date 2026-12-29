"""Bloodmoon, gouache / risograph direction.

Everything is computed: the outline is a signed distance field (two circles, a round cap, a
drip made of round cones, a falling drop), the volume is a tone coordinate cut into seven flat
steps, and the edges of the steps are broken by a grain made of stipple and of dry-brush
streaks that run along the moon's arcs (and down the drip).

    python render.py [--size 2048] [--ss 1.5] [--out DIR]

writes logo.png (transparent), night.png (1024, on its background) and small.svg.
"""
import argparse
import math
import os

import numpy as np
from PIL import Image
from scipy import ndimage as ndi
from scipy.special import ndtr

PHI = (1 + 5 ** 0.5) / 2
F32 = np.float32

# ---------------------------------------------------------------- palette: wine -> peach
PALETTE = [
    (0x2E, 0x0B, 0x22),  # 0 plum black, the deepest accents only
    (0x5A, 0x10, 0x2C),  # 1 wine
    (0x93, 0x17, 0x2E),  # 2 crimson
    (0xC9, 0x2B, 0x2B),  # 3 blood red
    (0xE8, 0x55, 0x33),  # 4 vermilion
    (0xF5, 0x8B, 0x4F),  # 5 coral orange
    (0xFB, 0xBF, 0x86),  # 6 warm peach
    (0xFE, 0xE3, 0xBE),  # 7 pale peach, highlights only
]
NIGHT = (0x15, 0x0A, 0x1C)
NIGHT_HI = (0x2A, 0x10, 0x2B)

# ---------------------------------------------------------------- outline, in moon radii
C2 = np.array([0.50, -0.30])        # centre of the circle that carves the crescent
R2 = 0.86
W_MAX = 1 + float(np.hypot(*C2)) - R2   # widest part of the crescent
LIGHT = -C2 / np.hypot(*C2)         # the light comes from the fat side: lower left
RHO = 0.125                         # half width of the horn where it starts to run
R_BULB = 0.100                      # the series 0.162, 0.100, 0.062, 0.038, 0.024: each / PHI
R_DROP = R_BULB / PHI
R_NECK = R_BULB / PHI ** 2 * 1.05


# The inner circle is level at its lowest point. The outline leaves it there, stays level for a
# moment, turns over in a round shoulder and falls: the horn never points up again.
LEVEL = np.array([C2[0], C2[1] + R2])
DRIP_X = 0.785
P_TOP = np.array([0.67, float(LEVEL[1]) + RHO])
Y_NECK = float(P_TOP[1]) + 0.27
Y_BULB = Y_NECK + 0.19
Y_DROP = Y_BULB + R_BULB + 2 * R_BULB + R_DROP * 1.0   # a gap of one bulb under the bulb
DROP_TIP = Y_DROP - R_DROP * 2.5


def smin(a, b, k):
    h = np.clip(0.5 + 0.5 * (b - a) / k, 0, 1)
    return b + (a - b) * h - k * h * (1 - h)


def sstep(e0, e1, x):
    t = np.clip((x - e0) / (e1 - e0), 0, 1)
    return t * t * (3 - 2 * t)


def round_cone(X, Y, ax, ay, r1, bx, by, r2):
    """Distance to the hull of two circles (iq's sdRoundCone, in 2D)."""
    bax, bay = bx - ax, by - ay
    l2 = bax * bax + bay * bay
    rr = r1 - r2
    a2 = l2 - rr * rr
    il2 = 1.0 / l2
    pax, pay = X - ax, Y - ay
    y = pax * bax + pay * bay
    z = y - l2
    qx, qy = pax * l2 - bax * y, pay * l2 - bay * y
    x2 = qx * qx + qy * qy
    y2 = y * y * l2
    z2 = z * z * l2
    k = np.sign(rr) * rr * rr * x2
    d_end_b = np.sqrt(x2 + z2) * il2 - r2
    d_end_a = np.sqrt(x2 + y2) * il2 - r1
    d_mid = (np.sqrt(x2 * a2 * il2) + y * rr) * il2 - r1
    return np.where(np.sign(z) * a2 * z2 > k, d_end_b,
                    np.where(np.sign(y) * a2 * y2 < k, d_end_a, d_mid))


def stroke(grow, n=140):
    """The drip's circles: centre and radius, from inside the horn down to the bulb."""
    neck = R_NECK * grow
    y0 = float(P_TOP[1])
    a, b = np.array([LEVEL[0], y0]), np.array([DRIP_X - 0.10, y0])
    c, e = np.array([DRIP_X, y0 + 0.01]), np.array([DRIP_X, Y_NECK])
    for t in np.linspace(0, 1, n):
        p = (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * c + t ** 3 * e
        yield p[0], p[1], RHO + (neck - RHO) * t * t * (3 - 2 * t)
    for y in np.linspace(Y_NECK, Y_BULB - R_BULB * 0.6, 40):
        yield DRIP_X, y, neck


def shape(X, Y, small=False):
    """Signed distances: whole mark, crescent part, drip part, drop."""
    d1 = np.hypot(X, Y) - 1.0
    d2 = np.hypot(X - C2[0], Y - C2[1]) - R2
    cres = np.maximum(d1, -d2)
    # end the horn: past the level point it stays under the shoulder
    over = np.maximum(X - LEVEL[0], 0)
    cres = np.maximum(cres, np.where(X > LEVEL[0], LEVEL[1] + 1.3 * over ** 2 - Y, -9.0))
    # the drip: one stroke that leaves the horn at its own width, turns over and thins to the
    # neck. It is a sweep of circles, so that no joint can swell.
    grow = 1.45 if small else 1.0
    drip = np.full_like(X, 9.0)
    for px_, py_, r in stroke(grow):
        drip = np.minimum(drip, np.hypot(X - px_, Y - py_) - r)
    bulb = np.hypot(X - DRIP_X, Y - Y_BULB) - R_BULB
    drip = smin(drip, bulb, 0.085)
    # fill the corner under the horn only: the top keeps its line
    under = sstep(0.0, RHO, Y - P_TOP[1])
    body = smin(cres, drip, 0.002 + 0.07 * under)
    drop = round_cone(X, Y, DRIP_X, Y_DROP, R_DROP * (1.25 if small else 1.0), DRIP_X, DROP_TIP, 0.004)
    return np.minimum(body, drop), cres, drip, drop, d1, d2


def bbox():
    g = np.linspace(-1.4, 2.4, 1900)
    X, Y = np.meshgrid(g, g)
    d = shape(X, Y)[0]
    ys, xs = np.nonzero(d < 0)
    return g[xs.min()], g[xs.max()], g[ys.min()], g[ys.max()]


# ---------------------------------------------------------------- grain
def uniform(z):
    z = (z - z.mean()) / (z.std() + 1e-9)
    return ndtr(z).astype(F32)


def white(rng, shape_):
    return rng.standard_normal(shape_, dtype=F32)


def stipple(rng, n, sigma):
    return ndi.gaussian_filter(white(rng, (n, n)), sigma, mode="wrap")


def norm(z):
    return (z - z.mean()) / (z.std() + 1e-9)


def arc_streaks(rng, X, Y, s, px, length, width):
    """Streaks that follow circles around the moon's centre: a blurred noise in (angle, radius)."""
    rn = int(2.6 * s) + 8
    tn = int(2 * math.pi * s)
    tex = white(rng, (tn, rn))
    tex = ndi.gaussian_filter1d(tex, length * px, axis=0, mode="wrap")
    tex = ndi.gaussian_filter1d(tex, width * px, axis=1, mode="reflect")
    th = (np.arctan2(Y, X) + math.pi) / (2 * math.pi) * tn
    r = np.hypot(X, Y) * s
    out = ndi.map_coordinates(tex, [th, r], order=1, mode="grid-wrap")
    return norm(out)


def fall_streaks(rng, n, px, length, width):
    tex = white(rng, (n, n))
    tex = ndi.gaussian_filter1d(tex, length * px, axis=0, mode="wrap")
    tex = ndi.gaussian_filter1d(tex, width * px, axis=1, mode="wrap")
    return norm(tex)


# ---------------------------------------------------------------- the picture
MARIA = [  # (angle in degrees around the centre, radius, size, squash, turn): designed, not noise
    # one sea made of three lobes
    [(196, 0.705, 0.150), (214, 0.770, 0.105), (181, 0.660, 0.085)],
    # a smaller sea, lower
    [(128, 0.790, 0.092), (116, 0.800, 0.062)],
]
CRATERS = [  # (angle, radius, size): sizes step down by PHI towards the horn
    (158, 0.585, 0.062),
    (97, 0.835, 0.038),
    (243, 0.845, 0.038),
    (78, 0.905, 0.024),
    (146, 0.900, 0.024),
]


def polar(a, r):
    a = math.radians(a)
    return r * math.cos(a), r * math.sin(a)


def render(size, ss, seed=7):
    n = int(round(size * ss))
    px = n / 2048.0                      # work pixels per pixel of the 2048 master
    x0, x1, y0, y1 = bbox()
    s = 0.80 * n / (y1 - y0)             # work pixels per moon radius
    cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    lin = (np.arange(n, dtype=F32) + 0.5 - n / 2) / s
    X, Y = np.meshgrid(lin + cx, lin + cy)
    X = X.astype(F32)
    Y = Y.astype(F32)
    d, cres, drip, drop, d1, d2 = shape(X, Y)
    rng = np.random.default_rng(seed)

    # --- grain: one field g in [0,1], stipple plus streaks along the form
    liquid = sstep(-0.035, 0.035, cres - np.minimum(drip, drop)) * sstep(0.50, 0.88, X + 0.35 * (Y - P_TOP[1]))   # 0 on the moon, 1 in the blood
    st1 = norm(stipple(rng, n, 1.25 * px))
    st2 = norm(stipple(rng, n, 2.6 * px))
    arcs = arc_streaks(rng, X, Y, s, px, 46, 1.7)
    arcs2 = arc_streaks(rng, X, Y, s, px, 120, 3.4)
    falls = fall_streaks(rng, n, px, 60, 1.8)
    brush_moon = 0.75 * arcs + 0.55 * arcs2
    brush = norm(brush_moon) * (1 - liquid) + falls * liquid
    brush = brush / np.sqrt((1 - liquid) ** 2 + liquid ** 2)
    g = uniform(0.62 * st1 + 0.38 * st2 + 0.95 * brush)
    g_b = uniform(np.roll(st1, (n // 3, n // 5), (0, 1)) + 0.7 * np.roll(st2, n // 7, 0) + 0.8 * brush)
    del st2, arcs, arcs2, falls, brush_moon

    # --- tone coordinate of the moon: 0 at the terminator, 1 at the lit limb
    depth = np.maximum(-d1, 0)
    inner = np.maximum(d2, 0)
    u = inner / (inner + depth + 1e-4)
    v = 0.50 * u + 0.50 * inner / W_MAX
    # the hand is not a compass: let the bands wander a little
    wob = ndi.gaussian_filter(white(rng, (n // 8, n // 8)), 5.0 * px, mode="wrap")
    wob = norm(ndi.zoom(wob, n / (n // 8), order=1)[:n, :n])
    v = v + 0.022 * wob
    bounds = np.array([0.0, 0.115, 0.290, 0.500, 0.715, 0.890, 1.04])   # v at tone 1..7
    tone_moon = 1.0 + np.interp(v, bounds, np.arange(len(bounds))).astype(F32)   # 1 .. 7

    # --- the blood: a pillow lit by the same light
    gy, gx = np.gradient(np.minimum(drip, drop), 1.0 / s)
    gl = np.hypot(gx, gy) + 1e-6
    half = np.interp(Y, [P_TOP[1], Y_NECK, Y_BULB, Y_BULB + R_BULB, DROP_TIP, Y_DROP],
                     [RHO, R_NECK, R_BULB, R_BULB, R_DROP * 0.35, R_DROP]).astype(F32)
    fall = np.clip(1 + np.minimum(drip, drop) / half, 0, 1) ** 1.35
    lit = (gx * LIGHT[0] + gy * LIGHT[1]) / gl * fall
    tone_blood = (3.35 + 2.15 * lit).astype(F32)
    tone = tone_moon * (1 - liquid) + tone_blood * liquid
    # blood gathers in the horn before it runs: pull the horn towards the red
    run = sstep(0.62, 0.0, np.hypot(X - P_TOP[0], Y - P_TOP[1])) * (1 - liquid)
    tone = tone - 0.55 * run * sstep(4.2, 6.0, tone)

    # --- seas and craters, as flat shapes with a grainy edge
    def edge(dist, soft, grain):
        """1 inside a shape whose edge breaks up over `soft`, using `grain`."""
        return (-dist / soft + 0.5 > grain).astype(F32)

    sea = np.full_like(X, 9.0)
    for lobes in MARIA:
        one = np.full_like(X, 9.0)
        for a, r, size in lobes:
            mx, my = polar(a, r)
            # squashed along the radius, so that the seas lie along the arcs
            ca, sa = mx / r, my / r
            rx = (X - mx) * ca + (Y - my) * sa
            ty = -(X - mx) * sa + (Y - my) * ca
            one = smin(one, (np.hypot(rx * 1.45, ty) - size) / 1.2, 0.07)
        sea = np.minimum(sea, one)
    sea = sea + 0.012 * wob
    tone = tone - 1.15 * edge(sea, 0.026, g_b) * (1 - liquid)
    tone = tone - 1.0 * edge(sea + 0.050, 0.020, np.roll(g_b, n // 4, 1)) * (1 - liquid) * (tone > 4.2)

    lx, ly = LIGHT
    for a, r, size in CRATERS:
        mx, my = polar(a, r)
        disc = np.hypot(X - mx, Y - my) - size
        towards = np.hypot(X - mx - lx * size * 0.55, Y - my - ly * size * 0.55) - size
        away = np.hypot(X - mx + lx * size * 0.42, Y - my + ly * size * 0.42) - size
        shadow = np.maximum(disc, -away)        # the wall under the rim, on the lit side
        glint = np.maximum(disc, -towards)      # the far wall, which catches the light
        soft = 0.012
        tone = tone + 1.0 * edge(glint, soft, g_b) * (1 - edge(shadow, soft, g_b))
        tone = tone - 1.25 * edge(shadow, soft, g_b)

    # --- highlights on the liquid: small crescents, like the crater rims
    for hx, hy, hr in [(DRIP_X, Y_BULB, R_BULB), (DRIP_X, Y_DROP, R_DROP)]:
        big = np.hypot(X - hx - lx * hr * 0.16, Y - hy - ly * hr * 0.16) - hr * 0.66
        cut = np.hypot(X - hx + lx * hr * 0.06, Y - hy + ly * hr * 0.06) - hr * 0.66
        cresc = np.maximum(big, -cut)
        side = (X - hx) * (-ly) + (Y - hy) * lx           # keep it short: not a full ring
        cresc = np.maximum(cresc, np.abs(side) - hr * 0.50)
        tone = np.where(edge(cresc, 0.010, g_b) > 0, np.maximum(tone, 6.2), tone)

    # --- cut into flat steps; the grain decides near each edge
    feather = 0.66 - 0.22 * liquid          # the blood is wetter: its edges break up less
    t = tone + feather * (0.42 - g ** 1.6)
    idx = np.clip(np.floor(t), 1, 7).astype(np.int8)
    # pinholes: specks of the layer below, where the paint did not take
    pin = uniform(np.roll(st1, (n // 2, n // 2), (0, 1)) * 1.0 + 0.35 * brush)
    idx = np.where((pin > 0.988) & (idx > 1), idx - 1, idx)
    idx = np.where((pin < 0.004) & (idx < 6), idx + 1, idx)

    pal = np.array(PALETTE, dtype=F32) / 255.0
    rgb = pal[idx]
    # a little tooth of the paper inside each tone
    tooth = 1.0 + 0.030 * norm(np.roll(st1, n // 9, 0))[..., None] + 0.018 * brush[..., None]
    rgb = np.clip(rgb * tooth, 0, 1)
    alpha = np.clip(0.5 - d * s / 1.2, 0, 1).astype(F32)
    return rgb, alpha, dict(X=X, Y=Y, s=s, n=n, px=px, d=d, d1=d1, d2=d2, g=g, st1=st1, brush=brush,
                            rng=rng, cx=cx, cy=cy)


def to_image(rgb, alpha, size):
    a = np.clip(alpha, 0, 1)
    arr = np.dstack([rgb, a[..., None]])
    im = Image.fromarray((arr * 255 + 0.5).astype(np.uint8), "RGBA")
    if im.size[0] != size:
        # premultiply, so that the dark outside does not bleed into the edge
        p = np.asarray(im).astype(F32) / 255
        p[..., :3] *= p[..., 3:]
        chans = [Image.fromarray(p[..., i]).resize((size, size), Image.LANCZOS) for i in range(4)]
        q = np.dstack([np.asarray(c) for c in chans])
        q[..., :3] /= np.maximum(q[..., 3:], 1e-4)
        im = Image.fromarray((np.clip(q, 0, 1) * 255 + 0.5).astype(np.uint8), "RGBA")
    return im


def night(rgb, alpha, f, zoom=0.84):
    """The mark on its night: a flat plum, the unlit disc in stipple, a few specks."""
    n, s, g, st1 = f["n"], f["s"] * zoom, f["g"], f["st1"]
    X = f["cx"] + (f["X"] - f["cx"]) / zoom
    Y = f["cy"] + (f["Y"] - f["cy"]) / zoom - 0.03
    lo = np.array(NIGHT, F32) / 255
    hi = np.array(NIGHT_HI, F32) / 255
    grain = uniform(norm(st1) + 0.45 * norm(np.roll(st1, (n // 3, n // 4), (0, 1))))
    # the unlit disc, barely there: full near the terminator, thinning out to its own limb
    disc = np.hypot(X, Y) - 1.0
    dark_side = (-disc / 0.36 + 0.04) > grain ** 0.7
    # and a breath of light outside the lit limb, also in stipple
    halo_d = np.hypot(X - 0.06 * LIGHT[0], Y - 0.06 * LIGHT[1]) - 1.0
    halo = ((1.0 - halo_d / 0.30) * 0.62 > np.roll(grain, n // 2, 1) ** 0.5) & (halo_d > -0.3)
    m = (dark_side | halo).astype(F32)[..., None]
    bg = lo * (1 - m) + hi * m
    bg = bg * (1.0 + 0.05 * norm(np.roll(st1, n // 6, 1))[..., None])
    # specks: three sizes, placed by hand, none inside the disc
    stars = [(-1.30, -1.12, 3), (1.22, -0.98, 2), (-1.52, 0.62, 1), (1.58, 0.10, 3), (-0.78, 1.62, 2),
             (1.42, 1.58, 1), (0.10, -1.52, 1), (-1.66, -0.30, 2), (1.10, -1.62, 1), (-0.25, 1.95, 1),
             (1.80, 0.98, 1), (-1.75, 1.45, 1)]
    peach = np.array(PALETTE[6], F32) / 255
    for sx, sy, k in stars:
        rad = [0.0, 0.010, 0.016, 0.024][k]
        dd = np.hypot(X - sx, Y - sy) - rad
        a = (np.clip(0.5 - dd * s / 1.5, 0, 1) * [0, 0.6, 0.8, 1.0][k])[..., None]
        bg = bg * (1 - a) + peach * a
    out = Image.fromarray((np.clip(bg, 0, 1) * 255 + 0.5).astype(np.uint8), "RGB").convert("RGBA")
    m = int(round(n * zoom))
    mark = to_image(rgb, alpha, m)
    off = (n - m) // 2
    out.alpha_composite(mark, (off, off + int(round(0.03 * s))))
    return out.convert("RGB")


def contour(level_fn, lo, hi, n=1400):
    """Outline polygons of a distance field, by marching squares."""
    g = np.linspace(lo, hi, n)
    X, Y = np.meshgrid(g, g)
    d = level_fn(X, Y)
    segs = {}
    def interp(i0, j0, i1, j1):
        a, b = d[i0, j0], d[i1, j1]
        t = a / (a - b)
        return (g[j0] + t * (g[j1] - g[j0]), g[i0] + t * (g[i1] - g[i0]))
    inside = d < 0
    code = (inside[:-1, :-1] * 1 + inside[:-1, 1:] * 2 + inside[1:, 1:] * 4 + inside[1:, :-1] * 8)
    table = {1: [(3, 0)], 2: [(0, 1)], 3: [(3, 1)], 4: [(1, 2)], 5: [(3, 0), (1, 2)], 6: [(0, 2)],
             7: [(3, 2)], 8: [(2, 3)], 9: [(2, 0)], 10: [(0, 1), (2, 3)], 11: [(2, 1)], 12: [(1, 3)],
             13: [(1, 0)], 14: [(0, 3)]}
    ii, jj = np.nonzero((code > 0) & (code < 15))
    def edge_pt(i, j, e):
        if e == 0:
            return ((i, j, i, j + 1), interp(i, j, i, j + 1))
        if e == 1:
            return ((i, j + 1, i + 1, j + 1), interp(i, j + 1, i + 1, j + 1))
        if e == 2:
            return ((i + 1, j, i + 1, j + 1), interp(i + 1, j, i + 1, j + 1))
        return ((i, j, i + 1, j), interp(i, j, i + 1, j))
    nxt, pts = {}, {}
    for i, j in zip(ii, jj):
        for ea, eb in table[int(code[i, j])]:
            ka, pa = edge_pt(i, j, ea)
            kb, pb = edge_pt(i, j, eb)
            pts[ka], pts[kb] = pa, pb
            nxt[ka] = kb
    loops = []
    while nxt:
        k0 = next(iter(nxt))
        loop, k = [], k0
        while k in nxt:
            loop.append(pts[k])
            k = nxt.pop(k)
        loops.append(loop)
    return loops


def simplify(loop, tol):
    """Ramer-Douglas-Peucker on a closed loop."""
    p = np.array(loop)
    def rdp(a, b):
        if b <= a + 1:
            return []
        seg = p[b] - p[a]
        l = np.hypot(*seg) + 1e-12
        dist = np.abs(seg[0] * (p[a + 1:b, 1] - p[a, 1]) - seg[1] * (p[a + 1:b, 0] - p[a, 0])) / l
        k = int(dist.argmax())
        if dist[k] < tol:
            return []
        k += a + 1
        return rdp(a, k) + [k] + rdp(k, b)
    far = int(np.hypot(*(p - p[0]).T).argmax())
    keep = [0] + rdp(0, far) + [far] + rdp(far, len(p) - 1)
    return p[keep]


def smooth_path(p, fmt):
    """Closed path through the midpoints, with the points as quadratic controls."""
    mids = (p + np.roll(p, -1, 0)) / 2
    out = "M" + fmt(mids[-1])
    for i in range(len(p)):
        out += "Q" + fmt(p[i]) + " " + fmt(mids[i])
    return out + "Z"


def small_svg(path):
    """Flat mark: body, a shadow along the terminator, a highlight inside the limb."""
    x0, x1, y0, y1 = bbox()
    cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    span = (y1 - y0) / 0.90          # the mark takes 90% of the square
    k = 64 / span
    def fmt(q):
        return "%.2f %.2f" % ((q[0] - cx) * k + 32, (q[1] - cy) * k + 32)
    def paths(fn, tol=0.0016):
        loops = contour(fn, -1.5, 2.5)
        return "".join(smooth_path(simplify(l, tol), fmt) for l in loops if len(l) > 20)
    body = paths(lambda X, Y: shape(X, Y, small=True)[0])
    def shade(X, Y):
        d, cres, drip, drop, d1, d2 = shape(X, Y, small=True)
        band = np.maximum(d2 - 0.085, d + 0.0)          # a band along the terminator
        taper = np.hypot(X - P_TOP[0], Y - P_TOP[1]) - 0.42
        return np.maximum(band, -taper)
    def light(X, Y):
        d, cres, drip, drop, d1, d2 = shape(X, Y, small=True)
        ring = np.maximum(d1 + 0.095, -(d1 + 0.175))    # a band inside the limb
        ang = np.degrees(np.arctan2(Y, X)) % 360
        return np.maximum(ring, np.maximum(118 - ang, ang - 205) / 57.3)
    svg = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><title>Bloodmoon</title>'
           '<path fill="#D8392D" d="%s"/><path fill="#8E182C" d="%s"/><path fill="#F9A56B" d="%s"/></svg>\n'
           % (body, paths(shade), paths(light)))
    with open(path, "w", encoding="utf-8") as f:
        f.write(svg)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--size", type=int, default=2048)
    ap.add_argument("--ss", type=float, default=1.5)
    ap.add_argument("--out", default=os.path.dirname(os.path.abspath(__file__)))
    ap.add_argument("--only", default="")
    a = ap.parse_args()
    if a.only != "svg":
        rgb, alpha, f = render(a.size, a.ss)
        to_image(rgb, alpha, a.size).save(os.path.join(a.out, "logo.png"))
        im = night(rgb, alpha, f)
        im.resize((a.size // 2, a.size // 2), Image.LANCZOS).save(os.path.join(a.out, "night.png"))
    if a.only != "png":
        small_svg(os.path.join(a.out, "small.svg"))


if __name__ == "__main__":
    main()
