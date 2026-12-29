"""Shared tools for the facade pictures of vexloft.com. Everything is drawn by code: 1 unit = 1 metre, x right, z up, the wall is the plane y = 0 and the viewer stands at -y.
The camera is parallel and looks 12 degrees down, so every picture fits every other one and the page can lay them on a plain CSS wall."""
import bpy, math, os, random, sys
from mathutils import Vector, Matrix, noise
R = random.Random(7); EGIM = math.radians(12)
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
sc = bpy.context.scene; KOL = sc.collection
lin = lambda h: tuple((c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4) for c in (int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)))
RENK = dict(kirec="#fffaf0", murekkep="#1b1260", mor="#2a1a9a", gok="#3a22c4", lamba="#ff9a1f", pembe="#ef9c97", fistik="#a9c77f", hardal="#f2bf49", deniz="#57b3b5", ahsap="#b9793f", koyuahsap="#6d4025", demir="#23263f", beton="#d9d0c2", toprak="#c9623c", yaprak="#3f7d46", pirinc="#d9a441")
_M = {}
def mat(renk, rough=.55, coat=0, metal=0, sss=0, isik=0, tane=.35, olcek=38, kir=.10, cam=0):
    """hand-painted look: a little bump and a little uneven colour, never a flat plastic"""
    renk = RENK.get(renk, renk); k = (renk, rough, coat, metal, sss, isik, tane, olcek, kir, cam)
    if k in _M: return _M[k]
    m = bpy.data.materials.new(str(k)[:50]); m.use_nodes = True; t = m.node_tree; b = t.nodes["Principled BSDF"]; c = lin(renk); b.inputs["Base Color"].default_value = (*c, 1)
    for n, v in (("Roughness", rough), ("Coat Weight", coat), ("Coat Roughness", .12), ("Metallic", metal), ("Subsurface Weight", sss), ("Subsurface Scale", .02), ("Transmission Weight", cam)): b.inputs[n].default_value = v
    if isik: b.inputs["Emission Color"].default_value = (*c, 1); b.inputs["Emission Strength"].default_value = isik; b.inputs["Base Color"].default_value = (0, 0, 0, 1)
    if (tane or kir) and not isik and not cam:
        g = t.nodes.new("ShaderNodeTexCoord"); n = t.nodes.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value, n.inputs["Detail"].default_value = olcek, 4; t.links.new(g.outputs["Object"], n.inputs["Vector"])
        if tane: u = t.nodes.new("ShaderNodeBump"); u.inputs["Strength"].default_value, u.inputs["Distance"].default_value = tane, .012; t.links.new(n.outputs["Fac"], u.inputs["Height"]); t.links.new(u.outputs["Normal"], b.inputs["Normal"])
        if kir:
            n2 = t.nodes.new("ShaderNodeTexNoise"); n2.inputs["Scale"].default_value, n2.inputs["Detail"].default_value = 3.1, 6; t.links.new(g.outputs["Object"], n2.inputs["Vector"]); r = t.nodes.new("ShaderNodeMapRange"); r.inputs["From Min"].default_value, r.inputs["From Max"].default_value, r.inputs["To Min"].default_value, r.inputs["To Max"].default_value = .3, .7, 1 - kir * 1.6, 1 + kir * .5
            x = t.nodes.new("ShaderNodeMix"); x.data_type, x.blend_type = "RGBA", "MULTIPLY"; x.inputs["Factor"].default_value = 1; x.inputs[6].default_value = (*c, 1); t.links.new(n2.outputs["Fac"], r.inputs["Value"]); t.links.new(r.outputs["Result"], x.inputs[7]); t.links.new(x.outputs[2], b.inputs["Base Color"])
    _M[k] = m; return m
def resim(yol, isik=.9, rough=.35):
    """a real screenshot as a lit screen"""
    m = bpy.data.materials.new(os.path.basename(yol)[:40]); m.use_nodes = True; t = m.node_tree; b = t.nodes["Principled BSDF"]; i = t.nodes.new("ShaderNodeTexImage"); i.image = bpy.data.images.load(os.path.abspath(yol)); t.links.new(i.outputs["Color"], b.inputs["Emission Color"]); b.inputs["Emission Strength"].default_value = isik; b.inputs["Base Color"].default_value = (.01, .01, .01, 1); b.inputs["Roughness"].default_value = rough; return m
def son(o, m, pah=0, seg=3, yumusak=True):
    """finish: material, rounded edges, smooth shading"""
    if m: o.data.materials.clear(); o.data.materials.append(m)
    if o.name not in KOL.objects: KOL.objects.link(o)
    if pah: b = o.modifiers.new("pah", "BEVEL"); b.width, b.segments, b.limit_method, b.angle_limit = pah, seg, "ANGLE", math.radians(35); b.harden_normals = False
    if yumusak:
        for p in o.data.polygons: p.use_smooth = True
        bpy.context.view_layer.objects.active = o; o.select_set(True); bpy.ops.object.shade_auto_smooth(angle=math.radians(38)); o.select_set(False)
    return o
def ag(ad, v, f, m=None, pah=0, **k): me = bpy.data.meshes.new(ad); me.from_pydata([tuple(p) for p in v], [], f); me.validate(); me.update(); return son(bpy.data.objects.new(ad, me), m, pah, **k)
def kutu(x, y, z, w, d, h, m, pah=.015, rot=(0, 0, 0), egri=0):
    """box by centre; egri = hand-made wobble of the corners"""
    v = [Vector((sx * w / 2 + R.uniform(-egri, egri), sy * d / 2 + R.uniform(-egri, egri), sz * h / 2 + R.uniform(-egri, egri))) for sx in (-1, 1) for sy in (-1, 1) for sz in (-1, 1)]
    o = ag("kutu", v, [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)], m, min(pah, w * .45, d * .45, h * .45)); o.location = (x, y, z); o.rotation_euler = rot; return o
def torna(prof, m, yer=(0, 0, 0), n=48, rot=(0, 0, 0), olcek=1, pah=0):
    """lathe: profile of (radius, height)"""
    v, f, k = [], [], len(prof)
    for i in range(n):
        a = i / n * math.tau
        for r, h in prof: v.append((math.cos(a) * r, math.sin(a) * r, h))
    for i in range(n):
        j = (i + 1) % n
        for q in range(k - 1): f.append((i * k + q, j * k + q, j * k + q + 1, i * k + q + 1))
    f.append(tuple(i * k for i in reversed(range(n)))); f.append(tuple(i * k + k - 1 for i in range(n))); o = ag("torna", v, f, m, pah); o.location, o.rotation_euler, o.scale = yer, rot, (olcek,) * 3; return o
def silindir(p, q, r, m, r2=None, n=28, pah=.004): p, q = Vector(p), Vector(q); d = q - p; o = torna([(r, 0), (r if r2 is None else r2, d.length)], m, p, n, pah=min(pah, r * .3)); o.rotation_mode = "QUATERNION"; o.rotation_quaternion = d.to_track_quat("Z", "Y"); return o
def kure(x, y, z, r, m, ez=(1, 1, 1), n=32):
    me = bpy.data.meshes.new("kure"); import bmesh; b = bmesh.new(); bmesh.ops.create_uvsphere(b, u_segments=n, v_segments=n // 2, radius=r); b.to_mesh(me); b.free(); o = son(bpy.data.objects.new("kure", me), m); o.location, o.scale = (x, y, z), ez; return o
def hortum(pts, r, m, kapali=False, yumusak=True, n=6):
    """tube through points: rope, cable, handle, rail"""
    c = bpy.data.curves.new("hortum", "CURVE"); c.dimensions, c.bevel_depth, c.bevel_resolution, c.resolution_u, c.use_fill_caps = "3D", r, n, 10, True; s = c.splines.new("BEZIER" if yumusak else "POLY"); P = s.bezier_points if yumusak else s.points; P.add(len(pts) - 1); s.use_cyclic_u = kapali
    for i, p in enumerate(pts):
        if yumusak: P[i].co = p; P[i].handle_left_type = P[i].handle_right_type = "AUTO"
        else: P[i].co = (*p, 1)
    o = bpy.data.objects.new("hortum", c); c.materials.append(m); KOL.objects.link(o); return o
def yuvarla(p, r):
    out, n = [], len(p)
    for i in range(n):
        a, b, c = (Vector(p[(i + k) % n]) for k in (-1, 0, 1)); u, v = (a - b), (c - b); lu, lv = u.length, v.length; u.normalize(); v.normalize(); w = u.angle(v); d = min(r / math.tan(w / 2), lu * .45, lv * .45) if 0 < w < math.pi - .01 else 0; s, e = b + u * d, b + v * d
        for t in ((j / 8 for j in range(9)) if d else (0,)): out.append((1 - t) ** 2 * s + 2 * t * (1 - t) * b + t * t * e)
    return out
def levha(cizgiler, derin, m, pah=.02, r=.05, y=0, x=0, z=0, olcek=1, duz=True):
    """outlines in x,z (first = body, others = holes) given a thickness, all edges rounded; y = centre of the thickness"""
    c = bpy.data.curves.new("levha", "CURVE"); c.dimensions, c.fill_mode, c.extrude, c.bevel_depth, c.bevel_resolution, c.offset = "2D", "BOTH", max(derin / 2 - pah, .0005), pah, 4, -pah
    for p in cizgiler:
        q = yuvarla([Vector(a) * olcek for a in p], r) if r else [Vector(a) * olcek for a in p]; s = c.splines.new("POLY"); s.points.add(len(q) - 1); s.use_cyclic_u = True
        for i, v in enumerate(q): s.points[i].co = (v.x, v.y, 0, 1)
    o = bpy.data.objects.new("levha", c); KOL.objects.link(o); o.rotation_euler.x = math.pi / 2; bpy.context.view_layer.update(); me = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); me.transform(o.matrix_world); bpy.data.objects.remove(o); k = bpy.data.objects.new("levha", me); k.location = (x, y, z); return son(k, m)
def yazi(metin, font, boy, m, yer, derin=.01, rot=(math.pi / 2, 0, 0), hiza="CENTER"):
    c = bpy.data.curves.new("yazi", "FONT"); c.body, c.size, c.extrude, c.align_x, c.align_y = metin, boy, derin, hiza, "CENTER"; c.font = bpy.data.fonts.load(os.path.abspath(font)); c.materials.append(m); o = bpy.data.objects.new("yazi", c); KOL.objects.link(o); o.location, o.rotation_euler = yer, rot; return o
def ekran(yol, x, y, z, w, h, rot=(0, 0, 0), isik=.9, u=(0, 1), v=(0, 1)):
    me = bpy.data.meshes.new("ekran"); me.from_pydata([(-w / 2, 0, -h / 2), (w / 2, 0, -h / 2), (w / 2, 0, h / 2), (-w / 2, 0, h / 2)], [], [(0, 1, 2, 3)]); uv = me.uv_layers.new()
    for i, (a, b) in enumerate(((u[0], v[0]), (u[1], v[0]), (u[1], v[1]), (u[0], v[1]))): uv.data[i].uv = (a, b)
    me.materials.append(resim(yol, isik)); o = bpy.data.objects.new("ekran", me); KOL.objects.link(o); o.location, o.rotation_euler = (x, y, z), rot; return o
def saksi(x, y, z, r=.13, renk="toprak", tur="top", yaprak="yaprak", boy=1):
    """flower pot: top = round bush, sardunya = geranium, kaktus"""
    torna([(r * .68, 0), (r * .95, r * 1.35), (r * 1.1, r * 1.35), (r * 1.1, r * 1.62), (r * .98, r * 1.62), (r * .95, r * 1.45)], mat(renk, .8, tane=.5), (x, y, z), 40, pah=.006); t = z + r * 1.5
    if tur == "kaktus":
        silindir((x, y, t), (x, y, t + r * 2.6 * boy), r * .42, mat("#4d8a55", .7), r * .36); kure(x, y, t + r * 2.6 * boy, r * .37, mat("#4d8a55", .7)); hortum([(x + r * .3, y, t + r * 1.1), (x + r * .95, y, t + r * 1.2), (x + r * 1.0, y, t + r * 2.0)], r * .2, mat("#4d8a55", .7)); return
    for i in range(46 if tur == "top" else 34):
        a, e = R.uniform(0, math.tau), R.uniform(.05, 1.45); q = r * R.uniform(.7, 1.35) * boy; p = Vector((math.cos(a) * math.cos(e) * q, math.sin(a) * math.cos(e) * q, math.sin(e) * q * 1.15 + r * .25)); o = kure(x + p.x, y + p.y, t + p.z, r * R.uniform(.24, .36), mat(R.choice((yaprak, "#2f6b3d", "#5a9850")), .6), (1, .45, 1), 12); o.rotation_euler = (R.uniform(-1, 1), R.uniform(-1, 1), a)
        if tur == "sardunya" and i % 3 == 0: kure(x + p.x * 1.18, y + p.y * 1.18 - .01, t + p.z * 1.2 + .01, r * .2, mat(R.choice(("#e2413f", "#f05b6b")), .5), n=10)
def kedi(x, y, z, b=1, renk="#e9e2d6", leke="#e08a3c", bak=0):
    """a sitting cat, seen from the front"""
    G = []; k = lambda *a, **q: G.append(kure(*a, **q)); m, l, s = mat(renk, .8), mat(leke, .8), mat("#1d1a2e", .25, .6)
    k(x, y, z + .15 * b, .13 * b, m, ez=(1, .95, 1.25)); k(x, y - .02 * b, z + .35 * b, .10 * b, m, ez=(1.12, .95, .95)); k(x + .05 * b, y + .03 * b, z + .2 * b, .10 * b, l, ez=(.9, .9, 1.2)); k(x + .035 * b, y + .0 * b, z + .40 * b, .066 * b, l, ez=(1, .95, .8))
    for sx in (-1, 1):
        o = ag("kulak", [(-.035, 0, 0), (.035, 0, 0), (0, .03, 0), (sx * .012, .01, .075)], [(0, 1, 3), (1, 2, 3), (2, 0, 3), (0, 2, 1)], l if sx > 0 else m, .006); o.location, o.scale = (x + sx * .062 * b, y - .02 * b, z + .425 * b), (b,) * 3
        k(x + (sx * .040 + bak * .012) * b, y - .112 * b, z + .362 * b, .0135 * b, s, n=12); k(x + sx * .055 * b, y - .10 * b, z + .03 * b, .04 * b, m, ez=(1, 1.3, .7))
    k(x + bak * .014 * b, y - .122 * b, z + .335 * b, .010 * b, mat("#d9787a", .4), n=10); hortum([(x + .1 * b, y + .05 * b, z + .04 * b), (x + .23 * b, y, z + .04 * b), (x + .25 * b, y - .05 * b, z - .10 * b), (x + .21 * b, y - .06 * b, z - .22 * b)], .024 * b, l); return G
def gunes(guc=4.2, fill=.55, gece=False):
    """the same late sun in every picture, from the upper left in front of the wall"""
    l = bpy.data.lights.new("gunes", "SUN"); l.energy, l.color, l.angle = guc, (1, .90, .74), math.radians(1.1); o = bpy.data.objects.new("gunes", l); KOL.objects.link(o); o.rotation_euler = Vector((.62, .62, -.60)).to_track_quat("-Z", "Y").to_euler()
    w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True; g = w.node_tree.nodes["Background"]; g.inputs[0].default_value = (.60, .66, 1, 1); g.inputs[1].default_value = fill
    if gece: l.energy, l.color, l.angle = guc * .10, (.55, .62, 1), math.radians(3); g.inputs[0].default_value = (.16, .15, .75, 1); g.inputs[1].default_value = fill * .55
def nokta(x, y, z, guc, renk=(1, .62, .22), r=.08): l = bpy.data.lights.new("n", "POINT"); l.energy, l.color, l.shadow_soft_size = guc, renk, r; o = bpy.data.objects.new("n", l); o.location = (x, y, z); KOL.objects.link(o); return o
def duvar(delik=None, x0=-9, x1=9, z0=-9, z1=9):
    """the wall only catches shadows; its colour comes from the page"""
    if delik: a, b, c, d = delik; v = [(x0, 0, z0), (x1, 0, z0), (x1, 0, z1), (x0, 0, z1), (a, 0, c), (b, 0, c), (b, 0, d), (a, 0, d)]; f = [(0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)]
    else: v, f = [(x0, 0, z0), (x1, 0, z0), (x1, 0, z1), (x0, 0, z1)], [(0, 1, 2, 3)]
    o = ag("duvar", v, f, mat("#ffffff", .9, tane=0, kir=0), yumusak=False); o.is_shadow_catcher = True; return o
def cek(cikti, x0, x1, z0, z1, ppm=480, ornek=128, poz=0, y=0):
    """picture of the wall area x0..x1, z0..z1 (as measured on the plane y)"""
    H = (z1 - z0) * math.cos(EGIM); w = x1 - x0; c = bpy.data.cameras.new("k"); c.type, c.ortho_scale, c.clip_end = "ORTHO", max(w, H), 200; o = bpy.data.objects.new("k", c); KOL.objects.link(o); m = Vector(((x0 + x1) / 2, y, (z0 + z1) / 2)); o.location = m + Vector((0, -math.cos(EGIM), math.sin(EGIM))) * 40; o.rotation_euler = (math.pi / 2 - EGIM, 0, 0); sc.camera = o
    r = sc.render; olc = float(os.environ.get("OLCEK", "1")); r.engine = "CYCLES"; r.resolution_x, r.resolution_y, r.film_transparent = round(w * ppm * olc), round(H * ppm * olc), True; r.filepath = os.path.abspath(cikti); r.image_settings.file_format, r.image_settings.color_mode = "PNG", "RGBA"
    c = sc.cycles; c.samples, c.use_denoising, c.denoiser, c.max_bounces, c.transparent_max_bounces, c.sample_clamp_indirect = int(os.environ.get("ORNEK", ornek)), True, "OPENIMAGEDENOISE", 8, 12, 6; p = bpy.context.preferences.addons["cycles"].preferences
    for tur in ("OPTIX", "METAL"):
        try: p.compute_device_type = tur
        except TypeError: continue
        p.get_devices()
        for d in p.devices: d.use = d.type == tur
        if any(d.use for d in p.devices): c.device = "GPU"; break
    sc.view_settings.view_transform = "Khronos PBR Neutral"; sc.view_settings.exposure = poz; bpy.ops.render.render(write_still=True); print("BITTI", cikti, r.resolution_x, r.resolution_y)
