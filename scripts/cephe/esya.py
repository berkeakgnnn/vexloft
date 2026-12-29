"""The studio dressed for one job at a time (used by gece.py oda is=<id>). Same desk: a site stands on the big screen, an app on a phone close to the camera (UYG). Light, wall and things change.
Everything is built from the helpers of takim.py. mx, my, mz = middle of the desk, its front third, its top."""

UYG = ("loc", "zamlandi", "astra", "hollowcall")      # what lives on a phone is shown on a phone

def temizle():
    """takes the two small desks, screens and chairs out; walls, shelf and the long lamp stay"""
    for o in list(KOL.objects):
        if o.type in ("LIGHT", "CAMERA") or o.name.startswith(("levha", "cam", "su", "dag")): continue
        v = [o.matrix_world @ Vector(c) for c in o.bound_box]; m = sum(v, Vector()) / 8
        if .5 < m.y < 2.0 and fy + .01 < m.z < fy + 1.36 and abs(m.x) < 1.25: bpy.data.objects.remove(o)
        elif 2.55 < m.y < 2.80 and fy + 1.5 < m.z < fy + 1.95: bpy.data.objects.remove(o)      # the book shelf
def karart():
    for q in list(bpy.data.lights):
        if q.type != "SUN": q.energy = 0
    for m in bpy.data.materials:
        for n in (m.node_tree.nodes if m.use_nodes else ()):
            if m.name.startswith("dag"): continue
            if n.type == "EMISSION" and m.name.startswith("zemin"): [m.node_tree.links.remove(k) for k in list(n.inputs[1].links)]; n.inputs[1].default_value = .02
            if n.type == "BSDF_PRINCIPLED" and n.inputs["Emission Strength"].default_value > 5: n.inputs["Emission Strength"].default_value = 0
def alan(yer, hedef, guc, renk, w=.3, h=.3, ad="k"):
    l = bpy.data.lights.new(ad, "AREA"); l.shape, l.size, l.size_y, l.energy, l.color = "RECTANGLE", w, h, guc, lin(renk); o = bpy.data.objects.new(ad, l); o.location = yer; o.rotation_euler = (Vector(hedef) - Vector(yer)).to_track_quat("-Z", "Y").to_euler(); KOL.objects.link(o); o.visible_camera = False; return o
def huzme(yer, hedef, guc, renk, aci=38, yum=.35, r=.02):
    l = bpy.data.lights.new("h", "SPOT"); l.energy, l.color, l.spot_size, l.spot_blend, l.shadow_soft_size = guc, lin(renk), math.radians(aci), yum, r; o = bpy.data.objects.new("h", l); o.location = yer; o.rotation_euler = (Vector(hedef) - Vector(yer)).to_track_quat("-Z", "Y").to_euler(); KOL.objects.link(o); return o
def cevir(o, yer=None, rot=None, s=None):
    if yer is not None: o.location = yer
    if rot is not None: o.rotation_euler = rot
    if s is not None: o.scale = (s,) * 3 if isinstance(s, (int, float)) else s
    return o
def telefon(id_, x, y, w=.082, dz=11, yat=-13, z=0):
    """a phone on a small stand, showing the live site as a phone sees it"""
    h = w * 1298 / 600; b = bpy.data.objects.new("tel", None); KOL.objects.link(b); g = kutu(0, 0, h / 2, w + .007, .009, h + .007, siyah, .004); e = ekran("../../public/showcase/%s-mobile.jpg" % id_, 0, -.0052, h / 2, w, h, isik=1.25); a = kutu(0, .034, .036, .05, .004, .085, mat("#8d8f96", .3, 0, .9, tane=0, kir=0), .002, (-.62, 0, 0))
    for o in (g, e, a): o.parent = b
    b.location, b.rotation_euler = (x, y, mz + .006 + z), (math.radians(yat), 0, math.radians(dz)); return b
def monitor(id_):
    kutu(mx, 1.72, fy + 1.045, .640, .018, .392, siyah, .006); kutu(mx, 1.745, fy + .80, .035, .03, .16, siyah, .002); kutu(mx, 1.75, mz + .006, .20, .14, .010, siyah, .004); ekran("../../public/showcase/%s-desktop.jpg" % id_, mx, 1.7095, fy + 1.045, .620, .372, isik=1.12, v=(.04, 1))
def perde(x0, x1, y, renk, dalga=62, gen=.034):
    v, f = [], []; n, k = 420, 24
    for i in range(n + 1):
        x = x0 + (x1 - x0) * i / n
        for j in range(k + 1): z = fy + (ct - fy) * j / k; q = math.sin(x * dalga + .6 * math.sin(z * 1.7 + x * 3)); v.append((x, y + gen * (abs(q) ** .7 * (1 if q > 0 else -1)) * (1.15 - .3 * j / k), z))
    return ag("perde", v, [(i * (k + 1) + j, (i + 1) * (k + 1) + j, (i + 1) * (k + 1) + j + 1, i * (k + 1) + j + 1) for i in range(n) for j in range(k)], mat(renk, .92, tane=.12, olcek=160, kir=.10))
def yay(cx, cz, r, a0, a1, n=16): return [(cx + r * math.cos(a0 + (a1 - a0) * i / n), cz + r * math.sin(a0 + (a1 - a0) * i / n)) for i in range(n + 1)]
def maske(yer, rot, guler, m, s=.105):
    """a stage mask: a domed face with a nose; eyes and mouth are deep dark cuts"""
    siy = mat("#120c0a", .9, tane=0, kir=0); n, k = 300, 380; v, f, ic, mal = [], [], [], []; ss = lambda t: max(0, min(1, t)) ** 2 * (3 - 2 * max(0, min(1, t)))
    def kesik(x, z):
        """how far inside a cut this point lies (above 0 = cut)"""
        q = abs(x); goz = 1 - ((q - .40) / .235) ** 2 - ((z - .30 + (.10 * ((q - .40) / .235) ** 2 if guler else -.32 * (q - .40))) / (.105 if guler else .095)) ** 2
        orta, ust, alt = (-.62, .26, -.02) if guler else (-.44, .02, -.26); e_ = (x / .56) ** 2; h0 = orta + (alt + (ust - alt) * e_ if guler else ust + (alt - ust) * e_); ag_ = .125 * math.sqrt(max(0, 1 - e_)) - abs(z - h0) if e_ < 1 else -1
        return max(goz * .1, ag_)
    for j in range(k + 1):
        for i in range(n + 1):
            a_, b_ = i / n * 2 - 1, j / k * 2 - 1; w = math.sqrt(max(0, 1 - b_ * b_)) ; z = 1.26 * b_; x = a_ * w * (1 if b_ > 0 else 1 - .16 * b_ * b_); d = math.sqrt(max(0, 1 - a_ * a_)) * w
            c = kesik(x, z)
            if abs(c) < .03:                                                       # a corner next to the edge moves onto it: the cut has a clean outline
                h = 1e-4; gx, gz = (kesik(x + h, z) - kesik(x - h, z)) / 2 / h, (kesik(x, z + h) - kesik(x, z - h)) / 2 / h; g2 = gx * gx + gz * gz
                if g2 > 1e-6 and abs(c) / math.sqrt(g2) < .0046: x -= c * gx / g2; z -= c * gz / g2; c = 0
            y = -.62 * d ** .8 - .20 * math.exp(-(x / .115) ** 2 - ((z + .02) / .22) ** 2) - .07 * math.exp(-((abs(x) - .42) / .25) ** 2 - ((z - .56) / .10) ** 2); y += .10 * ss(c / .03) - .035 * math.exp(-(c / .035) ** 2); v.append((x, y, z)); ic.append((c > 0) - (c < 0))
    for j in range(k):
        for i in range(n):
            q = (j * (n + 1) + i, j * (n + 1) + i + 1, (j + 1) * (n + 1) + i + 1, (j + 1) * (n + 1) + i); d = [ic[t] for t in q]
            for u in ((q[:3], (q[0], q[2], q[3])) if d[0] == d[2] == 0 else ((q[1:], (q[0], q[1], q[3])) if d[1] == d[3] == 0 else (q,))): f.append(u); mal.append(1 if sum(ic[t] for t in u) > 0 else 0)
    o = ag("maske", v, f, m); o.data.materials.append(siy)
    for g, t in zip(o.data.polygons, mal): g.material_index = t
    cevir(o, yer, rot, s); return o
def bozuk(x, y, n, r=.0135, m=None):
    for i in range(n): a, b = R.uniform(-.0012, .0012), R.uniform(-.0012, .0012); torna([(0, 0), (r, 0), (r + .0003, .0006), (r, .0019), (r - .0015, .0021), (r - .0022, .0017), (0, .0017)], m, (x + a, y + b, mz + i * .0021), 36)
def halka(c, r, kal, m, rot): o = hortum([(r * math.cos(a), r * math.sin(a), 0) for a in [i / 48 * math.tau for i in range(48)]], kal, m, True); return cevir(o, c, rot)

def kur(id_):
    global R; R.seed(11); temizle(); karart(); b0 = bpy.data.lights["gunes"]; b0.energy = .25
    kutu((mx - .55), 1.55, fy + .72, 3.1, .66, .03, mat("#8a5c36", .42, tane=.06, olcek=30, kir=.16), .004); uyg = id_ in UYG; sag, sol = ((mx + .125, mx - .19) if DIK else (mx + .345, mx - .30)) if uyg else ((mx + .19, mx - .24) if DIK else (mx + .405, mx - .42)); tx = mx if DIK else mx + .01; uyg or monitor(id_); pirinc = mat("#c9974a", .22, 0, 1, tane=0, kir=0); krom = mat("#d5d8de", .12, 0, 1, tane=0, kir=0); kagit = mat("#f3ead6", .85, tane=.05, kir=.05)
    dolgu = lambda g, r: alan((mx - .3, .75, ct - .15), (mx, 1.9, fy + .8), g, r, 1.4, .3)
    if id_ == "surekli-tiyatro":
        perde(-2.0, 2.2, 2.12, "#8a0f1c"); dolgu(1.2, "#ff9a78"); huzme((mx - .55, .62, ct - .06), (mx + .22, 1.95, fy + .95), 105, "#ffe2b4", 44, .18); huzme((mx + .9, .8, ct - .1), (mx - .7, 2.1, fy + 1.1), 16, "#ff7a50", 60, .8)
        maske((sag - .020, 1.64, mz + .160), (math.radians(-10), math.radians(-7), math.radians(-12)), True, mat("#efe2c6", .66, .06, tane=.16, kir=.20)); maske((sol + (.09 if DIK else .285), 1.47, mz + .092), (math.radians(-20), math.radians(9), math.radians(12)), False, mat("#caa04c", .28, .3, .8, tane=.05, kir=.08), .074)
        for i in range(5): kutu(sol + .02 + i * .017, 1.42 + i * .008, mz + .0012 + i * .0009, .125, .052, .0008, mat(("#f4c81e", "#f3ead6")[i % 2], .7, tane=0, kir=0), 0, (0, 0, .35 - i * .16))
    if id_ == "barbersparis":
        duv = mat("#1d2a26", .55, tane=.04, kir=.08); kutu(0, 2.30, fy + .9, 5, .03, 2.4, duv, 0); kutu(0, 2.27, fy + .78, 5, .03, .02, pirinc, .002)
        c = (sag - .02, 2.20, fy + 1.23); torna([(0, 0), (.29, 0), (.29, .012), (0, .012)], mat("#dfe6ea", .03, 0, 1, tane=0, kir=0), c, 72, (math.pi / 2, 0, 0)); halka((c[0], 2.185, c[2]), .30, .016, pirinc, (math.pi / 2, 0, 0))
        for i in range(16): a = i / 16 * math.tau; kure(c[0] + .30 * math.cos(a), 2.150, c[2] + .30 * math.sin(a), .017, mat("#ffe3b3", isik=9), n=14)
        l = alan((c[0], 2.05, c[2]), (mx, 1.0, fy + .8), 9, "#ffdca8", .6, .6); dolgu(7.0, "#ffd9ac"); huzme((mx + .5, .7, ct - .1), (sag, 1.5, mz), 26, "#fff0d8", 46, .7)
        # the pole
        x, y, r0, h = sag - .035, 1.60, .030, .235; torna([(0, 0), (.046, 0), (.046, .014), (.036, .028), (.036, .044), (0, .044)], krom, (x, y, mz), 40); torna([(0, 0), (.036, 0), (.036, .016), (.044, .024), (.030, .046), (.012, .054), (0, .056)], krom, (x, y, mz + .044 + h), 40)
        n, k = 48, 72; v = [(x + r0 * math.cos(i / n * math.tau), y + r0 * math.sin(i / n * math.tau), mz + .044 + h * j / k) for j in range(k + 1) for i in range(n)]; f = [(j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i) for j in range(k) for i in range(n)]
        o = ag("direk", v, f, mat("#f7f4ee", .2, .8, tane=0, kir=0)); o.data.materials.append(mat("#b3141d", .2, .8, tane=0, kir=0)); o.data.materials.append(mat("#1d3a86", .2, .8, tane=0, kir=0))
        for q, p in enumerate(o.data.polygons): i, j = q % n, q // n; s = (i / n * 2 + j / k * 3.2) % 1; p.material_index = 1 if s < .27 else 2 if .5 < s < .77 else 0
        torna([(0, 0), (.017, 0), (.018, .02), (.010, .036), (.013, .046), (0, .046)], mat("#1a1512", .15, .9, tane=0, kir=0), (sol + .06, 1.44, mz), 32); torna([(0, 0), (.012, 0), (.019, .03), (.016, .046), (0, .050)], mat("#e9dcc0", .95, tane=.7, olcek=260, kir=.1), (sol + .06, 1.44, mz + .046), 32)
        d = [(0, 0), (.16, 0), (.16, .012)] + [q for i in range(26) for q in ((.157 - i * .006, .012), (.157 - i * .006, .032), (.1535 - i * .006, .032), (.1535 - i * .006, .012))] + [(0, .012)]; o = levha([d], .003, mat("#22160e", .25, .6, tane=0, kir=.05), .0004, 0); cevir(o, (sol + .12, 1.42, mz + .004), (-math.pi / 2, 0, .22))
    if id_ == "alkor":
        al = mat("#b9bfc7", .26, 0, 1, tane=.02, olcek=400, kir=.03); cg = bpy.data.materials.new("camduvar"); cg.use_nodes = True; b = cg.node_tree.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = (*lin("#16324f"), 1); b.inputs["Roughness"].default_value = .04; b.inputs["Metallic"].default_value = .55
        for i in range(-3, 5): kutu(i * .56 - .16, 2.24, fy + .9, .034, .09, 2.4, al, .003)
        for z in (.34, 1.02, 1.70): kutu(0, 2.25, fy + z, 5, .07, .030, al, .003)
        kutu(0, 2.29, fy + .9, 5, .01, 2.4, cg, 0); alan((mx - 1.0, .9, ct - .1), (mx + .1, 2.2, fy + 1), 22, "#cfe4ff", .06, 1.1); alan((mx + .75, 1.0, ct - .1), (sag, 1.5, mz + .1), 14, "#eaf3ff", .3, .3); alan((mx - .5, 1.0, ct - .1), (sol, 1.5, mz), 6, "#eaf3ff", .3, .3); dolgu(4.5, "#bcd6ff")
        def profil(x, y, h, w, d, rz, ic_=2):
            q = [[(0, 0), (w, 0), (w, d), (w * .72, d), (w * .72, d * 1.35), (w * .28, d * 1.35), (w * .28, d), (0, d)]]; t = w * .085; g = (w - t * (ic_ + 1)) / ic_
            q += [[(t + i * (g + t), t), (t + i * (g + t) + g, t), (t + i * (g + t) + g, d - t), (t + i * (g + t), d - t)] for i in range(ic_)]; o = levha(q, h, al, .0008, 0); cevir(o, (x, y, mz + h / 2), (-math.pi / 2, 0, rz))
        profil(sag - .055, 1.66, .235, .062, .080, .20, 3); profil(sag + .030, 1.60, .150, .058, .072, .45); profil(sol + .235, 1.44, .085, .050, .066, .35)
        for i, c_ in enumerate(("#7fb6c9", "#2f5e86", "#b79a5a")):
            m = bpy.data.materials.new("cs"); m.use_nodes = True; b = m.node_tree.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = (*lin(c_), 1); b.inputs["Roughness"].default_value = .03; b.inputs["Transmission Weight"].default_value = .82; kutu(sol + .02 + i * .050, 1.47 + i * .02, mz + .045, .075, .006, .09, m, .001, (-.10, 0, .30))
    if id_ == "loc":
        kutu(0, 2.30, fy + .9, 5, .03, 2.4, mat("#0f6f68", .8, tane=.04, kir=.06), 0); dolgu(4.0, "#fff1dc"); alan((mx - .9, .9, ct - .1), (mx, 2.2, fy + 1.1), 8, "#d9fff6", .5, .5); huzme((mx + .7, .8, ct - .08), (sag, 1.6, mz), 22, "#ffd9a0", 50, .8)
        teal = mat("#0b8078", .35, .4, tane=0, kir=0); kutu(mx, 1.41, mz + .006, 1.06, .27, .012, mat("#eef0e6", .7, tane=.03, kir=.03), .003); kutu(mx + .39, 1.41, mz + .0125, .28, .268, .002, mat("#8fc9dc", .15, .5, tane=.10, olcek=60, kir=.05), 0)
        for i in range(31):
            for j in range(9):
                x, y = mx - .505 + i * .0245, 1.297 + j * .0285
                if x > mx + .235 + .03 * math.sin(j * 1.2) or i % 6 == 5 or j in (3, 6) or abs((x - mx) * .35 + (y - 1.41)) < .012 or R.random() < .10 or (abs(x - tx) < .075 and y < 1.375): continue
                h = R.choice((.008, .012, .016, .022, .030)) * (1.5 if R.random() < .1 else 1); kutu(x, y, mz + .012 + h / 2, .0195, .0225, h, mat(R.choice(("#ffffff", "#f3eee2", "#e6e2d6")), .7, tane=0, kir=0), .0008)
        for x, y in ((-.36, 1.33), (-.13, 1.47), (.08, 1.36), (.20, 1.44)): torna([(0, 0), (.0022, .022), (.0125, .046), (.0150, .057), (.0110, .068), (0, .072)], teal, (mx + x, y, mz + .02), 28); kure(mx + x, y - .012, mz + .077, .0052, mat("#ffffff", isik=4), n=10)
    if id_ == "zamlandi":
        kutu(0, 2.30, fy + .9, 5, .03, 2.4, mat("#b3201a", .7, tane=.05, kir=.08), 0); dolgu(4.2, "#ffeedd"); huzme((mx + .6, .75, ct - .08), (sag, 1.55, mz), 46, "#fff4e0", 52, .6); alan((mx - 1, .9, ct - .1), (mx - .2, 2.2, fy + 1), 6, "#ffd6c4", .5, .5)
        altin, gumus = mat("#d9a441", .24, 0, 1, tane=0, kir=0), mat("#cfd2d8", .24, 0, 1, tane=0, kir=0)
        for i, n in enumerate((6, 13, 24, 39, 60, 88)): bozuk(sag - .175 + i * .041, 1.52 + .006 * (i % 2), n, .0168, altin if i % 2 else gumus)
        for q, (x, w) in enumerate(((sol + .03, .062), (sol + .125, .050))):    # till rolls that run over the edge of the desk
            v, n = [], 60
            for i in range(n + 1): s = i / n * (.47 + q * .05); y, z = (1.60 - s, mz + .0015 + .006 * abs(math.sin(s * 22 + q))) if s < .383 else (1.212, mz + .004 - (s - .383)); v += [(x - w / 2 + .010 * math.sin(s * 9 + q), y, z), (x + w / 2 + .010 * math.sin(s * 9 + q), y, z)]
            ag("fis", v, [(i * 2, i * 2 + 1, i * 2 + 3, i * 2 + 2) for i in range(n)], mat("#fbf8f0", .8, tane=0, kir=0)); torna([(.006, 0), (.024, 0), (.024, w), (.006, w)], mat("#fbf8f0", .8, tane=0, kir=0), (x - w / 2, 1.622, mz + .025), 40, (0, math.pi / 2, 0))
            for i in range(9): kutu(x - .004, 1.56 - i * .030, mz + .0085, w * (.66 if i % 3 else .40), .0035, .0005, mat("#3a3733" if i % 4 else "#c22a20", .8, tane=0, kir=0), 0)
    if id_ == "astra":
        kutu(0, 2.30, fy + .9, 5, .03, 2.4, mat("#101a3a", .85, tane=.03, kir=.06), 0); dolgu(1.0, "#8fa8ff"); huzme((mx + .75, .8, ct - .08), (sag, 1.6, mz + .1), 42, "#ffd294", 40, .6); alan((mx - .9, 1.0, ct - .1), (mx - .3, 2.2, fy + 1), 2.2, "#6f8cff", .5, .5); yil = mat("#ffe9c4", isik=7)
        P = [(R.uniform(-1.9, 1.2), R.uniform(.55, 1.72)) for _ in range(120)]
        for x, z in P: kure(x, 2.282, fy + z, R.choice((.0016, .0022, .0032)), yil, n=8)
        for T in (((-.96, 1.24), (-.88, 1.36), (-.76, 1.31), (-.73, 1.17), (-.82, 1.07), (-.93, 1.12), (-.96, 1.24)), ((-.64, 1.42), (-.52, 1.33), (-.38, 1.40), (-.26, 1.30), (-.12, 1.36)), ((-.28, 1.12), (-.17, 1.22), (-.04, 1.15), (-.08, 1.00), (-.28, 1.12))):
            for a, b in zip(T, T[1:]): silindir((a[0], 2.281, fy + a[1]), (b[0], 2.281, fy + b[1]), .0009, mat("#e8c98c", isik=1.6), n=8, pah=0)
            for a in T: kure(a[0], 2.280, fy + a[1], .0058, yil, n=12)
        c = (sag - .015, 1.55, mz + .150); [halka(c, r_, k_, pirinc, q) for r_, k_, q in ((.104, .0030, (math.pi / 2, 0, .3)), (.100, .0026, (math.pi / 2, 0, 1.75)), (.096, .0036, (.42, .12, 0)), (.090, .0018, (1.05, .35, 0)), (.090, .0018, (-.35, .5, 0)))]; kure(*c, .020, mat("#d9b46a", .25, 0, 1, tane=0, kir=0)); silindir((c[0] - .055, c[1], c[2] - .11), (c[0] + .055, c[1], c[2] + .11), .0014, pirinc)
        torna([(0, 0), (.052, 0), (.050, .008), (.018, .014), (.009, .026), (.007, .046), (.011, .050), (0, .052)], pirinc, (c[0], c[1], mz), 40)
        v, n = [], 40                                                                        # an open star chart, its ends rolled up
        for i in range(n + 1): s = (i / n - .5) * 2; e_ = max(0, abs(s) - .80) / .20; x = math.copysign(min(abs(s), .80) * .20 + (.016 * math.sin(e_ * 4.4)), s); z = .0015 + .016 * (1 - math.cos(e_ * 4.4)); v += [(x, -.085, z), (x, .085, z)]
        o = ag("harita", v, [(i * 2, i * 2 + 2, i * 2 + 3, i * 2 + 1) for i in range(n)], mat("#dcc79a", .85, tane=.05, kir=.10)); cevir(o, (sol - .02, 1.40, mz + .001), (0, 0, -.10)); [cevir(halka((sol - .02, 1.40, mz + .004), r_, .0007, mat("#6b5433", .7, tane=0, kir=0), (0, 0, 0))) for r_ in (.030, .052, .072)]
    if id_ == "5clues":
        kutu(0, 2.30, fy + .9, 5, .03, 2.4, mat("#2f3b2c", .8, tane=.05, kir=.10), 0); dolgu(1.6, "#ffcf96"); alan((mx - 1, 1.0, ct - .1), (mx - .4, 2.2, fy + .9), 5.5, "#ffbe82", .4, .4); huzme((mx + .2, .8, ct - .06), (mx + .15, 2.3, fy + 1.1), 16, "#ffcf8c", 64, .9)
        lx, ly = sag - (.045 if DIK else .085), 1.64; torna([(0, 0), (.062, 0), (.060, .010), (.022, .018), (.008, .030), (.007, .215), (0, .215)], pirinc, (lx, ly, mz), 44); yesil = bpy.data.materials.new("yesil"); yesil.use_nodes = True; b = yesil.node_tree.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = (*lin("#07452a"), 1); b.inputs["Roughness"].default_value = .10; b.inputs["Coat Weight"].default_value = 1; b.inputs["Emission Color"].default_value = (*lin("#128048"), 1); b.inputs["Emission Strength"].default_value = .16
        v, n = [], 24                                                                        # banker's lamp: a half round glass shade
        for i in range(n + 1): a = math.pi * (.03 + .94 * i / n); v += [(-.096, -.048 * math.cos(a), .046 * math.sin(a)), (.096, -.048 * math.cos(a), .046 * math.sin(a))]
        o = ag("abajur", v, [(i * 2, i * 2 + 1, i * 2 + 3, i * 2 + 2) for i in range(n)] + [tuple(range(0, 2 * n + 2, 2)), tuple(range(2 * n + 1, 0, -2))], yesil); o.modifiers.new("k", "SOLIDIFY").thickness = .003; cevir(o, (lx, ly - .030, mz + .205), (.18, 0, -.10)); alan((lx, ly - .035, mz + .215), (lx, ly - .05, mz), 3.4, "#ffd58f", .17, .03); huzme((mx, .75, ct - .06), (mx, 1.45, mz), 14, "#ffd9a0", 44, .8)
        fnt = bpy.data.fonts.load(os.path.join(D, "cikti/afacad700.ttf"))
        for i in range(5):                                                                    # five pieces of evidence, five numbered cards
            x = (mx - .215 + i * .098) if DIK else (mx - .335 + i * .128); rz = R.uniform(-.16, .16); o1 = kutu(x, 1.415, mz + .031, .058, .0012, .064, kagit, 0, (-.42, 0, rz)); kutu(x + .006 * math.sin(rz), 1.445, mz + .031, .058, .0012, .064, kagit, 0, (.42, 0, rz))
            q = bpy.data.curves.new("no", "FONT"); q.body, q.font, q.size, q.align_x, q.align_y, q.extrude = str(i + 1), fnt, .062, "CENTER", "CENTER", .0002; o = bpy.data.objects.new("no", q); KOL.objects.link(o); q.materials.append(mat("#a5241c", .7, tane=0, kir=0)); o.rotation_euler = (math.pi / 2 - .42, 0, rz); o.location = (x + .0016 * math.sin(rz), 1.4140, mz + .0315)
        for i in range(4): kutu(sag + .16 - i * .004, 1.46, mz + .006 + i * .011, .20, .15, .010, mat(("#c9a66b", "#b98f55")[i % 2], .85, tane=.05, kir=.08), .001, (0, 0, -.25 + i * .07))
    if id_ == "hollowcall":
        kutu(0, 2.30, fy + .9, 5, .03, 2.4, mat("#3a3631", .9, tane=.10, kir=.20), 0); dolgu(.35, "#6f86b0")
        # bare branches between a cold lamp and the wall: only their shadow is seen
        def dal_(p, d_, l_, r_, n):
            q = [Vector(p)]
            for i in range(5): d_ = (d_ + Vector((R.uniform(-.34, .34), 0, R.uniform(-.22, .30)))).normalized(); q.append(q[-1] + d_ * l_ / 5)
            hortum([tuple(k) for k in q], r_, siyah, n=3)
            if n: [dal_(tuple(q[k]), (d_ + Vector((R.choice((-1, 1)) * R.uniform(.5, 1.1), 0, R.uniform(-.1, .7)))).normalized(), l_ * .66, r_ * .58, n - 1) for k in (2, 3, 5)]
        for x, k in ((mx - .40, .3), (mx - .16, -.2), (mx + .02, .1)): dal_((x, .60, fy + .70), Vector((k * .2, 0, 1)), .20, .0021, 3)
        for o in KOL.objects:
            if o.name.startswith("hortum"): o.visible_camera = False
        soguk = huzme((mx - .20, .24, fy + .80), (mx - .20, 2.3, fy + 1.10), 170, "#8fb0d8", 80, .6, .003)
        q = bpy.data.collections.new("duvar"); [q.objects.link(o) for o in KOL.objects if o.type == "MESH"]; soguk.light_linking.receiver_collection = q      # this lamp is for the wall, not for the things that come after it
        x, y = sag - .030, 1.56; torna([(0, 0), (.040, 0), (.044, .006), (.030, .009), (0, .009)], pirinc, (x, y, mz), 40); torna([(0, 0), (.0175, 0), (.0175, .104), (.0150, .112), (.008, .110), (0, .108)], mat("#efe3c8", .5, .2, sss=.4, tane=.10, olcek=50, kir=.05), (x, y, mz + .009), 32); torna([(0, 0), (.0045, .006), (.0060, .015), (.0030, .030), (0, .040)], mat("#ffb347", isik=60), (x, y, mz + .122), 20); nokta(x, y - .01, mz + .150, 2.6, lin("#ff9a40"), .006)
        kul, h_ = mat("#1b1b1f", .35, .3, tane=.03, kir=0), mat("#2a2a2f", .6, tane=.3, olcek=200, kir=0); kx, ky = sol + .13, 1.43      # headphones lying on the desk
        hortum([(kx + .085 * math.cos(a), ky + .098 * math.sin(a), mz + .036) for a in [math.pi * (-.06 + 1.12 * i / 24) for i in range(25)]], .0085, kul); [torna([(0, 0), (.030, 0), (.040, .010), (.040, .022), (.034, .030), (.020, .030), (.020, .022), (0, .022)], q, (kx + s * .098, ky - .024, mz + .040), 40, (0, -s * math.pi / 2, 0)) for s, q in ((-1, h_), (1, h_))]
    if uyg: telefon(id_, tx, 1.31, w=.122, dz=-7, yat=-11, z=.012 if id_ == "loc" else 0)
    elif not DIK: telefon(id_, mx + .235, 1.375, w=.076, dz=-8)      # on a phone the visitor holds the phone
