"""The night below the entry: pictures of gece.py -> public/giris/ and components/night/night-path.json.
uv run --with pillow --with numpy python scripts/cephe/paketle_gece.py     only writes what is newer than the last time"""
import glob, json, os, sys
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from PIL import Image, ImageFilter
D = os.path.dirname(os.path.abspath(__file__)); C, G = D + "/cikti/", os.path.normpath(D + "/../../public/giris") + "/"
ISLER = ("surekli-tiyatro", "barbersparis", "alkor", "loc", "zamlandi", "astra", "5clues", "hollowcall")
EN = {"genis": (1920, 2880), "dik": (750, 1080)}
def boyla(i, w): return i if i.width == w else i.resize((w, round(i.height * w / i.width)), Image.LANCZOS)
def yumusat(i, guc=.31):
    """same as in paketle.py: calms the lamp-lit orange (floor, desks) towards oak"""
    a = np.asarray(i.convert("RGB"), np.float32) / 255; r, g, b = a[..., 0], a[..., 1], a[..., 2]
    mx, mn = a.max(-1), a.min(-1); c = mx - mn; s = c / np.maximum(mx, 1e-4); h = np.where((mx == r) & (c > 1e-4), 60 * (g - b) / np.maximum(c, 1e-4), 999)
    ss = lambda x, p, q: (lambda t: t * t * (3 - 2 * t))(np.clip((x - p) / (q - p), 0, 1)); w = ss(s, .45, .8) * ss(h, 4, 16) * (1 - ss(h, 36, 46)) * ss(mx, .25, .6)
    l = (.2126 * r + .7152 * g + .0722 * b)[..., None]; k = w[..., None]; o = (l + (a - l) * (1 - guc * k)) * (1 - .05 * k); return Image.fromarray((np.clip(o, 0, 1) * 255 + .5).astype(np.uint8))
def yeni(k, h): return os.path.exists(k) and not (os.path.exists(h) and os.path.getmtime(h) >= os.path.getmtime(k))
def resim(k, ad, enler, avif, webp, guc):
    if not yeni(k, f"{G}{ad}-{enler[-1]}.webp"): return
    i = yumusat(Image.open(k), guc)
    for w in enler:
        q = boyla(i, w)
        if avif: q.save(f"{G}{ad}-{w}.avif", quality=avif, speed=5)
        q.save(f"{G}{ad}-{w}.webp", quality=webp, method=5)
    print(ad, flush=True)
def kare(k, h, w, q):
    if yeni(k, h): boyla(yumusat(Image.open(k)), w).save(h, quality=q, method=5)
if __name__ == "__main__":
    with ProcessPoolExecutor(4) as p:
        for a, en in EN.items():
            for ad in ("film", "film-perde", "safak", "safak-golge", "sabah", "sabah-kapali"):      # textures of the water canvas: webp only
                g, _, e = ad.partition("-"); p.submit(resim, f"{C}{g}-{a}{'-' + e if e else ''}.png", f"{ad}-{a}", en, 0, 80, .31)
            for i in ISLER: p.submit(resim, f"{C}oda-{i}-{a}.png", f"oda-{i}-{a}", en, 58, 78, .22)
            for y in ("fecir", "kusluk"):
                os.makedirs(f"{G}{y}-{a}", exist_ok=True)
                for f in sorted(glob.glob(f"{C}{y}-{a}/*.png")): p.submit(kare, f, f"{G}{y}-{a}/{os.path.basename(f)[:-4]}.webp", 1600 if a == "genis" else 722, 68)
    yol = {}
    for a, ad in (("genis", "wide"), ("dik", "tall")):
        if not os.path.exists(f"{C}maske-safak-{a}.png") or not os.path.exists(f"{C}nokta-{a}.json"): print("YOK", a); continue
        m = Image.open(f"{C}maske-safak-{a}.png").convert("L").point(lambda v: 255 if v > 200 else 0); ufuk = m.getbbox()[1] / m.height
        m.filter(ImageFilter.MinFilter(5)).convert("1").save(f"{G}maske-safak-{a}.png", optimize=True); n = json.load(open(f"{C}nokta-{a}.json"))
        def makara(y):
            f = f"{C}{y}-{a}/yol.json"
            if not os.path.exists(f): return [None] * 36
            q = json.load(open(f)); return [[m_[0], m_[1], s[1], round(x[0] - s[0], 4)] for m_, s, x in (q[str(i)] for i in range(len(q)))]
        yol[ad] = dict(horizon=round(ufuk, 4), front=n["on"], frontMirror=n["on-ayna"], side=n["yan"], sideMirror=n["yan-ayna"], lines=n["satir"], dawn=makara("fecir"), morning=makara("kusluk"))
    if len(yol) == 1: yol["tall" if "wide" in yol else "wide"] = [*yol.values()][0]      # half a night, only to try things out
    if yol: json.dump(yol, open(D + "/../../components/night/night-path.json", "w"), separators=(",", ":"))
    t = {}
    for f in glob.glob(G + "**/*.*", recursive=True): k = os.path.relpath(os.path.dirname(f), G); t[k] = t.get(k, 0) + os.path.getsize(f)
    print({k: f"{v // 1024} KB" for k, v in t.items()})
