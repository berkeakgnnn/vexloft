"""Turns the big pictures in cikti/ into the files the site loads.
uv run --with pillow --with numpy python scripts/cephe/paketle.py"""
import glob, json, os
import numpy as np
from PIL import Image, ImageFilter
D = os.path.dirname(os.path.abspath(__file__)); C, G = D + "/cikti/", D + "/../../public/giris/"; os.makedirs(G, exist_ok=True)
SEKIL = {"genis": (1440, 1920, 2880), "dik": (750, 1080, 1290)}
def boyla(i, w): return i.resize((w, round(i.height * w / i.width)), Image.LANCZOS)
def yumusat(i, guc=.31):
    """Calms the lamp-lit orange (floor, desks) towards oak; concrete, sky and screens keep their colour."""
    a = np.asarray(i.convert("RGB"), np.float32) / 255; r, g, b = a[..., 0], a[..., 1], a[..., 2]
    mx, mn = a.max(-1), a.min(-1); c = mx - mn; s = c / np.maximum(mx, 1e-4)
    h = np.where((mx == r) & (c > 1e-4), 60 * (g - b) / np.maximum(c, 1e-4), 999)
    ss = lambda x, p, q: (lambda t: t * t * (3 - 2 * t))(np.clip((x - p) / (q - p), 0, 1))
    w = ss(s, .45, .8) * ss(h, 4, 16) * (1 - ss(h, 36, 46)) * ss(mx, .25, .6)
    l = (.2126 * r + .7152 * g + .0722 * b)[..., None]; k = w[..., None]
    o = l + (a - l) * (1 - guc * k); o = o * (1 - .05 * k)
    return Image.fromarray((np.clip(o, 0, 1) * 255 + .5).astype(np.uint8))
def yaz(kaynak, ad, boylar, avif=62, webp=82):
    if not os.path.exists(kaynak): return print("YOK", kaynak)
    i = yumusat(Image.open(kaynak))
    for w in boylar: k = boyla(i, w); k.save(f"{G}{ad}-{w}.avif", quality=avif, speed=4); k.save(f"{G}{ad}-{w}.webp", quality=webp, method=6)
for a, boylar in SEKIL.items():
    for ad in ("giris", "gece", "gece-kapali"): yaz(f"{C}{ad}-{a}.png" if ad != "gece-kapali" else f"{C}gece-{a}-kapali.png", f"{ad}-{a}", boylar)
    m = Image.open(f"{C}maske-{a}.png").convert("L").point(lambda v: 255 if v > 200 else 0).filter(ImageFilter.MinFilter(5)).convert("1")  # keep 2 px away from every edge, or the moving water gnaws at the building
    m.save(f"{G}maske-{a}.png", optimize=True)
yaz(C + "oda-dik/039.png", "oda-dik", (1080,)); yaz(C + "oda-ic/041.png", "oda-ic", (1920, 2880))      # /hakkimizda
i = Image.open(C + "sepet.png"); boyla(i, 336).save(G + "sepet.webp", quality=88)
# the camera flight: small files, one per frame
for a, w, q in (("genis", 1600, 70), ("dik", 722, 68)):
    os.makedirs(f"{G}ucus-{a}", exist_ok=True)
    for f in sorted(glob.glob(f"{C}ucus-{a}/*.png")): boyla(yumusat(Image.open(f)), w).save(f"{G}ucus-{a}/{os.path.basename(f)[:-4]}.webp", quality=q, method=6)
# where the pulley is on every frame, and the screen on the last one
def yol(a):
    f = f"{C}ucus-{a}/yol.json"; q = json.load(open(f)); cikan = []
    for n in range(len(q)):
        m, s, x = q[str(n)][:3]; cikan.append(None if m[2] < 1 or abs(m[0]) > 3 or abs(m[1]) > 3 else [m[0], m[1], s[1], round(x[0] - s[0], 4)])
    while cikan and cikan[-1] is None: cikan.pop()
    return cikan + [None] * (len(q) - len(cikan)), q[str(len(q) - 1)][3:5]
g, ekran = yol("genis"); d, _ = yol("dik"); json.dump({"wide": g, "tall": d, "screen": [ekran[0][0], ekran[0][1], ekran[1][0], ekran[1][1]]}, open(D + "/../../components/loft/flight-path.json", "w"), separators=(",", ":"))
t = {}
for k, _, fs in os.walk(G):
    for f in fs: t[os.path.relpath(k, G)] = t.get(os.path.relpath(k, G), 0) + os.path.getsize(os.path.join(k, f))
print({k: f"{v // 1024} KB" for k, v in t.items()})
