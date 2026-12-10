"""Procedural wallpaper: soft gradient sky, layered organic hills, faint contours.
Run: python3 tools/wallpaper.py  -> wall-{light,dark}[-m].webp in the project root."""
import numpy as np
from PIL import Image, ImageFilter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
rng = np.random.default_rng(2027)


def hexc(h):
    h = h.lstrip("#")
    return np.array([int(h[i:i + 2], 16) for i in (0, 2, 4)], float) / 255


def lerp(a, b, t):
    return a + (b - a) * t[..., None]


def smooth_noise1d(n, octaves, seed):
    r = np.random.default_rng(seed)
    x = np.linspace(0, 1, n)
    out = np.zeros(n)
    amp = 1.0
    for k in range(octaves):
        f = 2 ** k * 1.6
        ph = r.uniform(0, 2 * np.pi, 3)
        out += amp * (np.sin(2 * np.pi * f * x + ph[0]) * 0.6 + np.sin(2 * np.pi * f * 1.73 * x + ph[1]) * 0.4)
        amp *= 0.5
    return out / 1.6


def blob(h, w, cx, cy, rx, ry):
    y, x = np.mgrid[0:h, 0:w]
    return np.exp(-(((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2))


def render(w, h, pal, dark, seed):
    y = np.linspace(0, 1, h)[:, None] * np.ones((1, w))
    x = np.ones((h, 1)) * np.linspace(0, 1, w)[None, :]
    # sky: vertical gradient with a diagonal lean
    t = np.clip(y * 0.85 + (1 - x) * 0.15, 0, 1)
    img = lerp(pal["sky0"], pal["sky1"], t)
    # glow / aurora blobs
    for (cx, cy, rx, ry, col, a) in pal["glows"]:
        g = blob(h, w, cx * w, cy * h, rx * w, ry * h)
        img = img + (col - img) * (g * a)[..., None]
    # hills, back to front
    layers = pal["hills"]
    n = len(layers)
    for i, col in enumerate(layers):
        base = 0.48 + 0.12 * i
        amp = 0.10 - 0.012 * i
        ridge = base + amp * smooth_noise1d(w, 4, seed + i * 17)
        ridge_px = ridge * h
        yy = np.arange(h)[:, None]
        d = yy - ridge_px[None, :]
        mask = np.clip(d / 2.0 + 0.5, 0, 1)  # anti-aliased edge
        # each hill shades darker toward its foot: a gentle gradient, no flat fills
        depth = np.clip(d / (h * 0.35), 0, 1)
        shade = lerp(col, (col * 0.8 + hexc("#1f7a85") * 0.2) if not dark else col * 0.7, depth)
        # rim light along the ridge
        rim = np.exp(-np.clip(d, 0, None) / 6.0) * mask * (0.22 if not dark else 0.28)
        img = img * (1 - mask[..., None]) + shade * mask[..., None]
        img = img + (pal["rim"] - img) * rim[..., None]
        # contour lines inside the hill, following its ridge
        for k in range(1, 4):
            off = ridge_px + k * h * 0.028 * (1 + i * 0.15)
            dl = np.abs(yy - off[None, :])
            line = np.clip(1.2 - dl, 0, 1) * mask * (0.10 if not dark else 0.12) / k ** 0.3
            img = img + (pal["rim"] - img) * line[..., None]
    # mist between layers near the horizon
    mist = np.exp(-((y - 0.56) / 0.10) ** 2) * pal["mist_a"]
    img = img + (pal["mist"] - img) * mist[..., None]
    # dither
    img = img + (rng.random(img.shape) - 0.5) / 255 * 1.5
    out = Image.fromarray((np.clip(img, 0, 1) * 255).astype(np.uint8))
    return out.filter(ImageFilter.GaussianBlur(0.6))


LIGHT = dict(
    sky0=hexc("#e9f6f6"), sky1=hexc("#f7fbfb"),
    glows=[(0.82, 0.12, 0.35, 0.30, hexc("#ffffff"), 0.85), (0.15, 0.3, 0.4, 0.35, hexc("#cfecea"), 0.6),
           (0.6, 0.45, 0.3, 0.15, hexc("#d6efe9"), 0.5)],
    hills=[hexc("#cde8e7"), hexc("#a9d6d6"), hexc("#7dbfc2"), hexc("#4e9fa6"), hexc("#2a7f89")],
    rim=hexc("#ffffff"), mist=hexc("#eef8f7"), mist_a=0.35,
)
DARK = dict(
    sky0=hexc("#041417"), sky1=hexc("#061c20"),
    glows=[(0.78, 0.18, 0.38, 0.22, hexc("#0f5a55"), 0.75), (0.3, 0.12, 0.35, 0.14, hexc("#12604f"), 0.45),
           (0.55, 0.35, 0.25, 0.1, hexc("#1d7d70"), 0.35)],
    hills=[hexc("#0b2a2e"), hexc("#0a2428"), hexc("#081e22"), hexc("#06191c"), hexc("#041316")],
    rim=hexc("#5fd0bd"), mist=hexc("#0d3a3a"), mist_a=0.35,
)

for name, pal, dark in (("light", LIGHT, False), ("dark", DARK, True)):
    big = render(1920, 1200, pal, dark, 11)
    big.save(ROOT / f"wall-{name}.webp", quality=82, method=6)
    small = render(860, 1500, pal, dark, 23)
    small.save(ROOT / f"wall-{name}-m.webp", quality=80, method=6)
    print(name, (ROOT / f"wall-{name}.webp").stat().st_size // 1024, "KB", (ROOT / f"wall-{name}-m.webp").stat().st_size // 1024, "KB")
