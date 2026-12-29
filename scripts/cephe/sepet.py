"""The basket, alone on a clear background. render.mjs sepet.py <out.png>"""
import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from takim import *
A = sys.argv[sys.argv.index("--") + 1:]; dal = [mat(c, .62, tane=.5, olcek=90, kir=.25) for c in ("#c99a5b", "#b98747", "#d6ab6e")]; koyu = mat("#9a6c38", .6, tane=.5, olcek=90, kir=.25)
N, H = 26, .34; rad = lambda t: .215 + .075 * math.sin(t * math.pi * .56)
for i in range(N): a = i / N * math.tau; hortum([(math.cos(a) * rad(t) , math.sin(a) * rad(t), t * H) for t in (0, .2, .4, .6, .8, 1)], .0085, koyu, n=4)
for k in range(21):
    t = k / 20; pts = []
    for j in range(N * 2): a = j / (N * 2) * math.tau; pts.append((math.cos(a) * (rad(t) + .0115 * math.cos(math.pi * (j / 1 + k))), math.sin(a) * (rad(t) + .0115 * math.cos(math.pi * (j / 1 + k))), t * H + R.uniform(-.0012, .0012)))
    hortum(pts, .0088, dal[k % 3], True, n=4)
for f in (0, 1, 2): hortum([(math.cos(a) * (rad(1) + .012 * math.cos(a * 17 + f * 2.09)), math.sin(a) * (rad(1) + .012 * math.cos(a * 17 + f * 2.09)), H + .012 + .012 * math.sin(a * 17 + f * 2.09)) for a in [i / 102 * math.tau for i in range(102)]], .0105, dal[f], True, n=4)
torna([(.0, 0), (.215, 0), (.22, .01), (0, .012)], koyu, (0, 0, -.004), 40)
for f in (0, 1, 2): hortum([(math.cos(b) * rad(1) + .011 * math.cos(b * 13 + f * 2.09), .011 * math.sin(b * 13 + f * 2.09), H + math.sin(b) * .34) for b in [i / 60 * math.pi for i in range(61)]], .0095, dal[f], n=4)
# a white cloth and one folded letter
v, f, n = [], [], 40
for i in range(n + 1):
    for j in range(n + 1): x, y = [q * min(1, .262 / max(1e-6, math.hypot((i / n - .5) * .62, (j / n - .5) * .62))) * .62 for q in (i / n - .5, j / n - .5)]; d = math.hypot(x, y); v.append((x * .86, y * .86, H - .045 + .035 * noise.noise(Vector((x * 9, y * 9, 2))) + (.05 * min(1, d / .24) if d < .25 else .05 - (d - .25) * .9)))
f = [(i * (n + 1) + j, (i + 1) * (n + 1) + j, (i + 1) * (n + 1) + j + 1, i * (n + 1) + j + 1) for i in range(n) for j in range(n)]; ag("bez", v, f, mat("#fbf7ef", .9, tane=.15, olcek=200, kir=.03)).modifiers.new("k", "SOLIDIFY").thickness = .004
o = kutu(-.03, -.03, H + .085, .26, .008, .19, mat("#fffdf8", .85, tane=.05, kir=0), .002, (-.22, .16, .1)); o = ag("kapak", [(-.13, 0, .095), (.13, 0, .095), (0, -.004, -.015)], [(0, 2, 1)], mat("#ece6da", .85, tane=0, kir=0), yumusak=False); o.location, o.rotation_euler = (-.03, -.036, H + .085), (-.22, .16, .1)
hortum([(0, 0, H + .355), (0, 0, H + .60)], .0075, mat("#efe2c6", .9, tane=0, kir=0), yumusak=False); hortum([(.02 * math.cos(a), .02 * math.sin(a) , H + .345 + .016 * math.sin(a * 1.5)) for a in [i / 12 * math.tau for i in range(13)]], .009, mat("#efe2c6", .9, tane=0, kir=0))
gunes(3.6, .75); cek(A[0], -.36, .36, -.05, 1.0, ppm=1400)
