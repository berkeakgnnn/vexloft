"""One night at the loft: everything below the entry, drawn at one place.
render.mjs gece.py <out> <scene> [dik] [golge|kapali|perde|maske]
oda is=<job>       the studio dressed for that job (esya.py)
film [perde]       midnight from the entry camera; perde = plain white light thrown on the front, the page puts the film into it
safak [golge]      dawn on the flank; golge = the minute before the sun reaches the wall
sabah [kapali]     the entry camera in the morning; kapali = the light in the studio is still off
fecir=36           camera flight film -> safak golge, night turns to dawn (out = folder)
kusluk=36          camera flight safak -> sabah kapali, the sun climbs (out = folder)
nokta              only writes where the front and the flank are in the picture (nokta-<shape>.json)
Uses the building and the bay of giris.py up to its lights, then moves the hour and the camera."""
import os, sys
D = os.path.dirname(os.path.abspath(__file__)); K_ = open(os.path.join(D, "giris.py"), encoding="utf-8").read(); exec(compile(K_[:K_.index("\nif GECE:")], "giris.py", "exec"))
SAHNE = A[1]; cam_ = sc.camera; l = bpy.data.lights["gunes"]; go = bpy.data.objects["gunes"]; fnt = bpy.data.fonts.load(os.path.join(D, "cikti/afacad700.ttf"))
def bak(yer, hedef, lens, kay=0): cam_.location = yer; d = Vector(hedef) - Vector(yer); cam_.rotation_euler = (math.pi / 2, 0, -math.atan2(d.x, d.y)); cam_.data.lens = lens; cam_.data.shift_y = kay
W, H = (1290, 2796) if DIK else (2880, 1620)

# the lamps of the studio on one dimmer: isik(0) = nobody home, isik(1) = as in the entry picture
LAMBA = [(q, q.energy) for q in bpy.data.lights if q.type != "SUN"]; YAYAN = []
for m in bpy.data.materials:
    if not m.use_nodes or m.name.startswith("dag"): continue
    for n in list(m.node_tree.nodes):
        if n.type == "BSDF_PRINCIPLED" and n.inputs["Emission Strength"].default_value > 0: YAYAN.append((n.inputs["Emission Strength"], n.inputs["Emission Strength"].default_value))
        if n.type == "EMISSION":
            s = n.inputs[1]
            if s.links: k = m.node_tree.nodes.new("ShaderNodeMath"); k.operation = "MULTIPLY"; m.node_tree.links.new(s.links[0].from_socket, k.inputs[0]); m.node_tree.links.new(k.outputs[0], s); YAYAN.append((k.inputs[1], 1))
            else: YAYAN.append((s, s.default_value))
def isik(k):
    for q, v in LAMBA: q.energy = v * k
    for s, v in YAYAN: s.default_value = v * max(k, .004)

if SAHNE == "oda":
    mx, mz = -.56, fy + .735; exec(compile(open(os.path.join(D, "esya.py"), encoding="utf-8").read(), "esya.py", "exec"))
    IS = next((a[3:] for a in A if a.startswith("is=")), "surekli-tiyatro"); kur(IS)
    if IS in UYG:
        if DIK: cam_.data.sensor_fit = "VERTICAL"; bak((mx, .74, fy + .90), (mx, 1.709, 0), 40, -.20)
        else: bak((mx - .115, .81, fy + .91), (mx - .115, 1.709, 0), 24, -.045)
    elif DIK: cam_.data.sensor_fit = "VERTICAL"; bak((mx, .12, fy + .985), (mx, 1.709, 0), 40, -.10)
    else: bak((mx - .150, .690, fy + .985), (mx - .150, 1.709, 0), 24, -.030)
else:
    # a wider sea, and the skyline goes on to the right as its own mirror image, so the camera can turn towards the flank
    for v in bpy.data.objects["su"].data.vertices: v.co = (math.copysign(1400, v.co.x), -500 if v.co.y < 0 else 900, 0)
    d0 = next(q for q in bpy.data.objects if q.name.startswith("dag")); p = [v.co.copy() for v in d0.data.vertices]; en = p[1].x - p[0].x; a = math.radians(78); x1, y1 = p[1].x + en * math.cos(a), p[1].y - en * math.sin(a)
    me = bpy.data.meshes.new("dag2"); me.from_pydata([p[1], (x1, y1, p[1].z), (x1, y1, p[2].z), p[2]], [], [(0, 1, 2, 3)]); uv = me.uv_layers.new(); [setattr(uv.data[n], "uv", q) for n, q in enumerate(((.998, 0), (0, 0), (0, 1), (.998, 1)))]; [setattr(q.uv, "x", min(q.uv.x, .998)) for q in d0.data.uv_layers[0].data]; me.materials.append(d0.data.materials[0]); KOL.objects.link(bpy.data.objects.new("dag2", me))
    # what we do, in shallow letters on the outer side of the left arm: one leaning slab, 3 m wide, 6.3 m long
    Y_, X_ = Vector((-2.73, 0, 5.7)).normalized(), Vector((0, -1, 0)); N_ = X_.cross(Y_); T0 = Vector((-.51, 3.0, 0)); harf = mat("#16233f", .55, tane=.05, olcek=30, kir=.05)
    SATIR = [5.18 - k * 1.14 for k in range(4)]; YAZI = []; kr = lambda a, b, t: tuple(x + (y - x) * t for x, y in zip(a, b))
    for ad, y in zip(("Web sitesi", "Uygulama", "Mobil oyun", "Kısa film"), SATIR):
        q = bpy.data.curves.new("ad", "FONT"); q.body, q.font, q.size, q.extrude, q.bevel_depth, q.bevel_resolution, q.align_y = ad, fnt, .66, .0030, .0006, 1, "CENTER"; o = bpy.data.objects.new("ad", q); KOL.objects.link(o); q.materials.append(harf)
        o.matrix_world = Matrix.Translation(T0 + X_ * .22 + Y_ * y + N_ * .0032) @ Matrix((X_, Y_, N_)).transposed().to_4x4(); YAZI.append(o)
    HARF = next(n for n in harf.node_tree.nodes if n.type == "MIX").inputs[6]
    def yazi(k):
        """0 = bare wall, 1 = dark letters. From the entry camera they would only be dark specks, so they come and go on the way."""
        for o in YAZI: o.hide_render = k <= 0
        HARF.default_value = (*kr(lin("#f3efe8"), lin("#16233f"), max(0, min(1, k))), 1)
    # the wooden front below the glass glows with the lamps; by day it needs a surface of its own
    t = bpy.data.materials["zemin"].node_tree; em = next(n for n in t.nodes if n.type == "EMISSION"); oy = next(n for n in t.nodes if n.type == "MAP_RANGE" and abs(n.inputs[3].default_value - .62) < .01); ODUN = t.nodes.new("ShaderNodeVectorMath"); ODUN.operation = "SCALE"; ODUN.inputs[0].default_value = (0, 0, 0); t.links.new(oy.outputs[0], ODUN.inputs["Scale"])
    pb = t.nodes.new("ShaderNodeBsdfPrincipled"); pb.inputs["Roughness"].default_value = .6; ek = t.nodes.new("ShaderNodeAddShader"); t.links.new(ODUN.outputs[0], pb.inputs["Base Color"]); t.links.new(em.outputs[0], ek.inputs[0]); t.links.new(pb.outputs[0], ek.inputs[1]); t.links.new(ek.outputs[0], next(n for n in t.nodes if n.type == "OUTPUT_MATERIAL").inputs[0])

    # the hours: sky from the horizon up, its strength, the mountains, the sun (direction, strength, colour, size), the studio lamps, the sea
    SAAT = dict(
        film=(("#33446f", "#263560", "#18244a", "#0e1734", "#080e22", "#040816"), 1.15, .42, (.84, .52, -.22), .7, (.62, .74, 1), 1.2, .012, "#0b1a4a"),
        golge=(("#ffd9a8", "#fbc69c", "#e4b9b4", "#a3b2d6", "#6388c4", "#35599e"), .70, .80, (.50, -.85, -.085), 0, (1, .70, .42), .45, .8, "#12295f"),
        safak=(("#ffd9a8", "#fbc69c", "#e4b9b4", "#a3b2d6", "#6388c4", "#35599e"), .70, .80, (.50, -.85, -.085), 9.5, (1, .70, .42), .45, .8, "#12295f"),
        kapali=(("#fff0d8", "#fde4cc", "#eadfdf", "#c4d6ec", "#93b8e4", "#5f92d2"), 1.0, 1.0, (.62, .66, -.30), 4.4, (1, .88, .72), .6, 0, "#2c5f96"),
        sabah=(("#fff0d8", "#fde4cc", "#eadfdf", "#c4d6ec", "#93b8e4", "#5f92d2"), 1.0, 1.0, (.62, .66, -.30), 4.4, (1, .88, .72), .6, 1, "#2c5f96"))
    ka = lambda a, b, t: a + (b - a) * t; ss = lambda t: t * t * (3 - 2 * t); DAG = [n for m in bpy.data.materials if m.name.startswith("dag") for n in m.node_tree.nodes if n.type == "EMISSION"]; b_su = su.node_tree.nodes["Principled BSDF"].inputs["Base Color"]
    def saat(a, b=None, t=0):
        """sets the hour a, or a point between a and b; the old sun goes down before the new one comes up"""
        p, q = SAAT[a], SAAT[b or a]
        for s, x, y in zip(sorted(e, key=lambda q: q.position), p[0], q[0]): s.color = (*kr(lin(x), lin(y), t), 1)
        bg.inputs[1].default_value = ka(p[1], q[1], t); [setattr(n.inputs[1], "default_value", ka(p[2], q[2], t)) for n in DAG]
        yon, en, rn, bo = (p[3], p[4] * max(0, 1 - 2.2 * t), p[5], p[6]) if t < .5 else (q[3], q[4] * max(0, 1 - 2.2 * (1 - t)), q[5], q[6])
        go.rotation_euler = Vector(yon).to_track_quat("-Z", "Y").to_euler(); l.energy, l.color, l.angle = en, rn, math.radians(bo); isik(ka(p[7], q[7], ss(t))); b_su.default_value = (*kr(lin(p[8]), lin(q[8]), t), 1)
        gun = [k in ("kapali", "sabah") for k in (a, b or a)]; ODUN.inputs[0].default_value = kr(*[lin("#a0683c") if k else (0, 0, 0) for k in gun], t)
    # two places for the camera
    KE = (cam_.location.copy(), cam_.rotation_euler.z, cam_.data.lens, cam_.data.shift_y)
    if DIK: bak((-10.4, -3.6, 1.3), (-2.05, 1.55, 0), 46, .055)
    else: bak((-9.9, -4.1, 1.3), (-3.60, 2.25, 0), 32.5, .125)
    KS = (cam_.location.copy(), cam_.rotation_euler.z, cam_.data.lens, cam_.data.shift_y)
    if DIK: cam_.data.sensor_fit = "VERTICAL"
    MER = Vector((0, 1.5, 0))
    def kamera(t):
        """0 = entry camera, 1 = beside the flank; swings around the building instead of cutting through the air"""
        p = [KE[0] - MER, KS[0] - MER]; r_ = [math.hypot(v.x, v.y) for v in p]; a_ = [math.atan2(v.y, v.x) for v in p]; u = ss(t); r = math.exp(ka(math.log(r_[0]), math.log(r_[1]), u)); a = ka(a_[0], a_[1], u)
        cam_.location = (MER.x + r * math.cos(a), MER.y + r * math.sin(a), ka(p[0].z, p[1].z, u)); cam_.data.lens = math.exp(ka(math.log(KE[2]), math.log(KS[2]), u)); cam_.data.shift_y = ka(KE[3], KS[3], u)
        # keep the building on its way across the picture: blend the direction relative to the middle of the building
        yon = lambda k: math.atan2(MER.x - k[0].x, MER.y - k[0].y); fark = [-KE[1] - yon(KE), -KS[1] - yon(KS)]; cam_.rotation_euler = (math.pi / 2, 0, -(math.atan2(MER.x - cam_.location.x, MER.y - cam_.location.y) + ka(fark[0], fark[1], u)))
    if SAHNE in ("film", "sabah", "nokta"): kamera(0); yazi(0)
    if SAHNE == "safak": kamera(1)
    if SAHNE == "film":
        saat("film")
        if "perde" in A:
            m = bpy.data.materials.new("perde"); m.use_nodes = True; t = m.node_tree; t.nodes.clear(); o = t.nodes.new("ShaderNodeOutputMaterial"); em = t.nodes.new("ShaderNodeEmission"); g = t.nodes.new("ShaderNodeTexCoord"); xy = t.nodes.new("ShaderNodeSeparateXYZ"); cb = t.nodes.new("ShaderNodeCombineXYZ"); t.links.new(g.outputs["Object"], xy.inputs[0]); t.links.new(xy.outputs["X"], cb.inputs[0]); t.links.new(xy.outputs["Z"], cb.inputs[1])
            # light on concrete: the panels, joints and pores stay visible through the film
            b2 = t.nodes.new("ShaderNodeTexBrick"); [setattr(b2.inputs[n], "default_value", v) for n, v in (("Scale", 1), ("Mortar Size", .006), ("Mortar Smooth", .2), ("Brick Width", 3.2), ("Row Height", .713), ("Color1", (1, 1, 1, 1)), ("Color2", (.86, .86, .86, 1)), ("Mortar", (.34, .34, .34, 1)))]; t.links.new(cb.outputs[0], b2.inputs["Vector"]); nz = t.nodes.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value, nz.inputs["Detail"].default_value = 3.2, 9; mr = t.nodes.new("ShaderNodeMapRange"); mr.inputs[1].default_value, mr.inputs[2].default_value, mr.inputs[3].default_value, mr.inputs[4].default_value = .3, .7, .70, 1.0; t.links.new(g.outputs["Object"], nz.inputs["Vector"]); t.links.new(nz.outputs["Fac"], mr.inputs[0]); t.links.new(b2.outputs["Color"], em.inputs[0]); t.links.new(mr.outputs[0], em.inputs[1]); t.links.new(em.outputs[0], o.inputs[0])
            levha([GV], .004, m, 0, 0, y=-.004)
            # a screen of thin cloth hangs in the opening. It is only in this picture, so it is only seen where the film falls on it
            tul = bpy.data.materials.new("tul"); tul.use_nodes = True; t = tul.node_tree; t.nodes.clear(); o = t.nodes.new("ShaderNodeOutputMaterial"); em = t.nodes.new("ShaderNodeEmission"); g = t.nodes.new("ShaderNodeTexCoord"); nz = t.nodes.new("ShaderNodeTexNoise"); mp = t.nodes.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = (2.2, 1, .25); nz.inputs["Scale"].default_value = 2; mr = t.nodes.new("ShaderNodeMapRange"); mr.inputs[1].default_value, mr.inputs[2].default_value, mr.inputs[3].default_value, mr.inputs[4].default_value = .3, .7, .74, .86
            t.links.new(g.outputs["Object"], mp.inputs[0]); t.links.new(mp.outputs[0], nz.inputs["Vector"]); t.links.new(nz.outputs["Fac"], mr.inputs[0]); t.links.new(mr.outputs[0], em.inputs[1]); t.links.new(em.outputs[0], o.inputs[0])
            pay, al = .065, min(q[1] for q in zem) + .03; levha([[(-ic(al) + pay, al), (ic(al) - pay, al), (ic(ct) - pay, ct - .05), (-ic(ct) + pay, ct - .05)]], .004, tul, 0, 0, y=-.03)
    if SAHNE == "safak": saat("golge" if "golge" in A else "safak")
    if SAHNE == "sabah": saat("kapali" if "kapali" in A else "sabah")

r.resolution_x, r.resolution_y = round(W * f), round(H * f); sc.view_settings.view_transform = "Khronos PBR Neutral"
from bpy_extras.object_utils import world_to_camera_view as wv
yeri = lambda k: [round(q, 5) for q in (lambda c: (c.x, 1 - c.y, c.z))(wv(sc, cam_, Vector(k)))]
if SAHNE == "nokta":
    c_ = {}; ay = lambda v: Vector((v[0], v[1], -v[2]))
    for ad, t, k in (("on", 0, [Vector((x, 0, z)) for x, z in ((-3.24, 0), (3.24, 0), (3.24, 5.7), (-3.24, 5.7))]), ("yan", 1, [T0 + X_ * x + Y_ * y for x, y in ((0, 0), (3, 0), (3, 6.32), (0, 6.32))])):
        kamera(t); bpy.context.view_layer.update(); c_[ad] = [yeri(v)[:2] for v in k]; c_[ad + "-ayna"] = [yeri(ay(v))[:2] for v in k]
    c_["satir"] = [[yeri(T0 + X_ * x + Y_ * (y + d))[:2] for x, d in ((.1, -.42), (2.95, -.42), (2.95, .42), (.1, .42))] for y in SATIR]; json.dump(c_, open(os.path.abspath(A[0]), "w")); print("BITTI", A[0]); sys.exit(0)
if "maske" in A:
    for m in bpy.data.materials:
        if not m.use_nodes: continue
        t = m.node_tree; o = next((n for n in t.nodes if n.type == "OUTPUT_MATERIAL"), None); em = t.nodes.new("ShaderNodeEmission"); v = 1 if m.name.startswith("su") else 0; em.inputs[0].default_value = (v, v, v, 1)
        if o: t.links.new(em.outputs[0], o.inputs[0])
    bg.inputs[1].default_value = 0; l.energy = 0; sc.cycles.samples, sc.cycles.use_denoising, sc.view_settings.view_transform = 16, False, "Standard"; r.image_settings.color_mode = "BW"
for ad, a, b in (("fecir", "film", "golge"), ("kusluk", "safak", "kapali")):
    N = next((int(x.split("=")[1]) for x in A if x.startswith(ad + "=")), 0)
    if not N: continue
    os.makedirs(A[0], exist_ok=True); yol = {}; BAS = next((int(x[4:]) for x in A if x.startswith("bas=")), 0); ADIM = next((int(x[5:]) for x in A if x.startswith("adim=")), 1)
    for n in range(N):
        t = n / (N - 1); kamera(t if ad == "fecir" else 1 - t); yazi(((t if ad == "fecir" else 1 - t) - .16) / .22); saat(a, b, t); bpy.context.view_layer.update(); yol[n] = [yeri(k) for k in ((bx + .09, .8, bz - .15), (bx + .09, .9, 0), (bx + 1.09, .9, 0))]
        if n >= BAS and (n - BAS) % ADIM == 0 and not os.path.exists("%s/%03d.png" % (os.path.abspath(A[0]), n)): r.filepath = "%s/%03d.png" % (os.path.abspath(A[0]), n); bpy.ops.render.render(write_still=True); print("KARE", n, flush=True)
    json.dump(yol, open(A[0] + "/yol.json", "w")); print("BITTI", A[0]); sys.exit(0)
bpy.ops.render.render(write_still=True); print("BITTI", A[0])
