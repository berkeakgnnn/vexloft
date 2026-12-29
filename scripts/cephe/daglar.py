"""The real Bey mountains as seen from the old town of Antalya, from open elevation data (Terrain Tiles on AWS Open Data: SRTM, GMTED and others).
uv run --with numpy --with pillow python daglar.py <tile cache dir> <out.png>    out: colour = haze already mixed in, alpha = mountain"""
import math, os, sys, urllib.request, numpy as np
from PIL import Image
C, OUT = sys.argv[1:3]; Z = 11; LAT, LON, GOZ = 36.8835, 30.7030, 25.0; os.makedirs(C, exist_ok=True)
fx = lambda lon: (lon + 180) / 360 * 2 ** Z; fy = lambda lat: (1 - math.asinh(math.tan(math.radians(lat))) / math.pi) / 2 * 2 ** Z
x0, x1, y0, y1 = int(fx(29.75)), int(fx(30.80)), int(fy(37.20)), int(fy(36.15)); H = np.zeros(((y1 - y0 + 1) * 256, (x1 - x0 + 1) * 256), np.float32)
for x in range(x0, x1 + 1):
    for y in range(y0, y1 + 1):
        f = f"{C}/{Z}-{x}-{y}.png"
        if not os.path.exists(f): open(f, "wb").write(urllib.request.urlopen(f"https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{Z}/{x}/{y}.png", timeout=30).read())
        a = np.asarray(Image.open(f).convert("RGB")).astype(np.float32); H[(y - y0) * 256:(y - y0 + 1) * 256, (x - x0) * 256:(x - x0 + 1) * 256] = a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
rg = np.random.default_rng(4)
def ince(n, b): k = Image.fromarray(rg.standard_normal((H.shape[0] // n + 2, H.shape[1] // n + 2)).astype(np.float32)).resize((H.shape[1], H.shape[0]), Image.BICUBIC); return np.asarray(k) * b
H += np.clip(H / 700, 0, 1) * (ince(3, 12) + ince(2, 9))   # the open data is smooth below 100 m: a little rock is added, the skyline stays the real one
print("yukseklik", H.shape, H.max()); m = 156543.034 * math.cos(math.radians(LAT)) / 2 ** Z; gy, gx = np.gradient(np.maximum(H, 0), m); NZ = 1 / np.sqrt(gx ** 2 + gy ** 2 + 1); NX, NY = -gx * NZ, gy * NZ   # x east, y north
W, AZ0, AZ1 = 4800, 205.0, 285.0; PD = W / (AZ1 - AZ0); BOY = int(PD * 5.6); az = np.radians(np.linspace(AZ0, AZ1, W)); px, py = (fx(LON) - x0) * 256, (fy(LAT) - y0) * 256
def al(M, X, Y): X, Y = np.clip(X, 0, M.shape[1] - 1.01), np.clip(Y, 0, M.shape[0] - 1.01); i, j = Y.astype(int), X.astype(int); a, b = Y - i, X - j; return (M[i, j] * (1 - a) * (1 - b) + M[i + 1, j] * a * (1 - b) + M[i, j + 1] * (1 - a) * b + M[i + 1, j + 1] * a * b)
img = np.zeros((BOY, W, 3), np.float32); alfa = np.zeros((BOY, W), np.float32); ust = np.zeros(W); lin = lambda h: np.array([(int(h[i:i + 2], 16) / 255) for i in (1, 3, 5)])
gunes = np.array([math.sin(math.radians(150)) * .80, math.cos(math.radians(150)) * .80, .42]); gunes /= np.linalg.norm(gunes); kaya, golge, pus = lin("#7d85a6"), lin("#26396f"), lin("#a9b4cf"); d = 3000.0
while d < 78000:
    X, Y = px + np.sin(az) * d / m, py - np.cos(az) * d / m; h = al(H, X, Y) - d * d / (2 * 6371000 * 1.15); a = np.degrees(np.arctan2(h - GOZ, d)) * 1.12; r = a * PD; yeni = (r > ust) & (h > 2)
    if yeni.any():
        sh = np.clip(al(NX, X, Y) * gunes[0] + al(NY, X, Y) * gunes[1] + al(NZ, X, Y) * gunes[2], 0, 1) ** 1.7; k = .06 + .82 * (1 - math.exp(-max(0, d - 9000) / 24000)); k = np.clip(k + .42 * np.exp(-np.maximum(h, 0) / 210), 0, .97)[:, None]; c = (golge + (kaya - golge) * (.10 + .55 * sh[:, None])) * (1 - k) + pus * k
        for i in np.nonzero(yeni)[0]: a0, a1 = int(ust[i]), min(BOY, int(math.ceil(r[i]))); img[BOY - a1:BOY - a0, i] = c[i]; alfa[BOY - a1:BOY - a0, i] = 1
        ust = np.where(yeni, r, ust)
    d += 28 + d * .0011
print("en yuksek satir", ust.max(), "/", BOY)
Image.fromarray((np.dstack([np.clip(img, 0, 1), alfa]) * 255).astype(np.uint8), "RGBA").save(OUT)
