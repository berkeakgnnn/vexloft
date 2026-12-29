"""The entry picture: the logo as a modern loft at dusk, standing in still water. render.mjs giris.py <out.png> <genis|dik> [gece [kapali]] [maske]
Flight into the room: render.mjs giris.py <folder> <genis|dik> ucus=<frames> [bas=<first>] [son=<last>]   writes 000.png ... and yol.json with the pulley on every frame"""
import json, os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from takim import *
A = sys.argv[sys.argv.index("--") + 1:]; DIK, GUN, GECE, KAPALI = "dik" in A, "gun" in A, "gece" in A, "kapali" in A; UCUS = next((int(a[5:]) for a in A if a.startswith("ucus=")), 0); BAS = next((int(a[4:]) for a in A if a.startswith("bas=")), 0); SON = next((int(a[4:]) for a in A if a.startswith("son=")), 999); SIRT = ("#a9c4e6", "#8fb0dc", "#7397cc") if GUN else ("#6f8fd0", "#4d6cb8", "#33509d"); S = json.load(open("sekil.json"))["kat"]; K = 3.0; Z0 = .95 * K
beton = mat("#f3efe8", .62, tane=.10, olcek=22, kir=.05); t = beton.node_tree; b = t.nodes["Principled BSDF"]; g = t.nodes.new("ShaderNodeTexCoord"); xyz = t.nodes.new("ShaderNodeSeparateXYZ"); cm = t.nodes.new("ShaderNodeCombineXYZ"); br = t.nodes.new("ShaderNodeTexBrick"); t.links.new(g.outputs["Object"], xyz.inputs[0]); t.links.new(xyz.outputs["X"], cm.inputs[0]); t.links.new(xyz.outputs["Z"], cm.inputs[1]); t.links.new(cm.outputs[0], br.inputs["Vector"])
for n, v in (("Scale", 1), ("Mortar Size", .0035), ("Mortar Smooth", .2), ("Brick Width", 3.2), ("Row Height", .713)): br.inputs[n].default_value = v
br.inputs["Color1"].default_value, br.inputs["Color2"].default_value, br.inputs["Mortar"].default_value = (1, 1, 1, 1), (.90, .895, .89, 1), (.56, .55, .56, 1); eski = b.inputs["Base Color"].links[0].from_socket; mx = t.nodes.new("ShaderNodeMix"); mx.data_type, mx.blend_type = "RGBA", "MULTIPLY"; mx.inputs["Factor"].default_value = 1; t.links.new(eski, mx.inputs[6]); t.links.new(br.outputs["Color"], mx.inputs[7]); t.links.new(mx.outputs[2], b.inputs["Base Color"])
koyu = mat("#17152b", .45, tane=0, kir=0); mese = mat("#a9794c", .5, tane=.06, olcek=30, kir=.12); siyah = mat("#101018", .35, 0, .5, tane=0, kir=0); mor = mat("#2e1c14", .8, tane=.05); ceviz = mat("#7a4e33", .55, tane=.10, olcek=26, kir=.18)
zx = lambda p: [(a * K, b * K + Z0) for a, b in p]
levha([zx(S["govde"])], 3.0, beton, .012, 0, y=1.5)
def icinde(x, z, P): return sum(((a[1] > z) != (b[1] > z)) and x < (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1]) + a[0] for a, b in zip(P, P[1:] + P[:1])) % 2 == 1
delik, GV = mat("#6f6a66", .9, tane=0, kir=0), zx(S["govde"])
for row in range(9):
    for k in range(-5, 6):
        for q in (.55, 2.65): x, z = k * 3.2 + q + (row % 2) * 1.6, (row + .5) * .713; all(icinde(x + a, z + b, GV) for a in (-.16, .16) for b in (-.12, .12)) and silindir((x, -.004, z), (x, .01, z), .020, delik)
cg = bpy.data.materials.new("zemin"); cg.use_nodes = True; t = cg.node_tree; t.nodes.clear(); o = t.nodes.new("ShaderNodeOutputMaterial"); e = t.nodes.new("ShaderNodeEmission"); g = t.nodes.new("ShaderNodeTexCoord"); xyz = t.nodes.new("ShaderNodeSeparateXYZ"); w = t.nodes.new("ShaderNodeMath"); w.operation = "SINE"; m = t.nodes.new("ShaderNodeMath"); m.operation, m.inputs[1].default_value = "MULTIPLY", 2 * math.pi / .062; k = t.nodes.new("ShaderNodeMapRange"); k.inputs[1].default_value, k.inputs[2].default_value, k.inputs[3].default_value, k.inputs[4].default_value = -1, 1, .62, 1.25; h = t.nodes.new("ShaderNodeMapRange"); h.inputs[1].default_value, h.inputs[2].default_value, h.inputs[3].default_value, h.inputs[4].default_value = 0, 1, .7, 1.15
zem = zx(S["zemin"]); h.inputs[1].default_value, h.inputs[2].default_value = min(q[1] for q in zem), max(q[1] for q in zem); c = t.nodes.new("ShaderNodeMath"); c.operation = "MULTIPLY"; e.inputs[0].default_value = (*lin("#ff8f1f"), 1); t.links.new(g.outputs["Object"], xyz.inputs[0]); t.links.new(xyz.outputs["X"], m.inputs[0]); t.links.new(m.outputs[0], w.inputs[0]); t.links.new(w.outputs[0], k.inputs[0]); t.links.new(xyz.outputs["Z"], h.inputs[0]); t.links.new(k.outputs[0], c.inputs[0]); t.links.new(h.outputs[0], c.inputs[1]); t.links.new(c.outputs[0], e.inputs[1]); t.links.new(e.outputs[0], o.inputs[0]); levha([zem], 2.90, cg, .002, 0, y=1.5); fy = zem[1][1]; ic = lambda z: (.22 + .46 * ((z - Z0) / K + .01) / .96) * K
# room: dark back wall, thin roof slab, one glass front with fine mullions
ct = .80 * K + Z0; levha([[(-ic(fy), fy), (ic(fy), fy), (ic(ct), ct), (-ic(ct), ct)]], .06, mor, .002, 0, y=2.86)
for i in range(-26, 27):
    x = i * .085; z = fy; abs(x) < ic(ct) - .05 and kutu(x, 2.80, (z + ct) / 2, .052, .05, ct - z, ceviz, .003)
levha([[(-ic(ct), ct), (ic(ct), ct), (ic(ct + .16), ct + .16), (-ic(ct + .16), ct + .16)]], 2.7, beton, .008, 0, y=1.6)
cam = bpy.data.materials.new("cam"); cam.use_nodes = True; t = cam.node_tree; t.nodes.clear(); o = t.nodes.new("ShaderNodeOutputMaterial"); x = t.nodes.new("ShaderNodeMixShader"); a = t.nodes.new("ShaderNodeBsdfTransparent"); g = t.nodes.new("ShaderNodeBsdfGlossy"); g.inputs["Roughness"].default_value = .02; x.inputs[0].default_value = .07; t.links.new(a.outputs[0], x.inputs[1]); t.links.new(g.outputs[0], x.inputs[2]); t.links.new(x.outputs[0], o.inputs[0])
ag("cam", [(-ic(fy), .42, fy), (ic(fy), .42, fy), (ic(ct), .42, ct), (-ic(ct), .42, ct)], [(0, 1, 2, 3)], cam, yumusak=False)
for q in (-1.02, 0, 1.02): silindir((q, .42, fy), (q, .42, ct), .012, siyah)
# two desks facing the view, two thin screens, two chairs, one long lamp
for s in (-1, 1):
    x = s * .56; kutu(x, 1.55, fy + .72, .92, .62, .03, mese, .004); [kutu(x + b, 1.55, fy + .355, .02, .56, .71, siyah, .002) for b in (-.42, .42)]
    kutu(x, 1.72, fy + 1.02, .62, .018, .37, siyah, .006); kutu(x, 1.74, fy + .79, .035, .03, .14, siyah, .002); ekran("../../public/showcase/%s-desktop.jpg" % ("surekli-tiyatro" if s < 0 else "loc"), x, 1.709, fy + 1.02, .60, .35, isik=1.15)
    sx, krem = x + s * .24, mat("#f2e7d6", .5, .3, tane=0, kir=0); v = []
    for a in range(13):
        for b in range(9): u, w = a / 12, (b / 8 - .5) * 2; y, z = (.98 + .20 - u * .62, .012 * (1 - u)) if u < .62 else (.98 - .185 - (u - .62) * .20, (u - .62) * .70); v.append((sx + w * (.215 - .03 * max(0, u - .62)), y - .0 + .05 * w * w * (u > .55), fy + .44 + z + .035 * w * w * (u <= .62)))
    ag("koltuk", v, [(a * 9 + b, a * 9 + b + 1, a * 9 + b + 10, a * 9 + b + 9) for a in range(12) for b in range(8)], krem).modifiers.new("k", "SOLIDIFY").thickness = .014
    [silindir((sx + q * .05, .98 + w * .05, fy + .43), (sx + q * .20, .98 + w * .20, fy), .010, siyah) for q in (-1, 1) for w in (-1, 1)]
kutu(0, 1.45, ct - .42, 1.9, .035, .035, siyah, .004); kutu(0, 1.45, ct - .441, 1.86, .026, .008, mat("#ffd9a3", isik=16), 0); [silindir((s * .8, 1.45, ct - .4), (s * .8, 1.45, ct), .004, siyah) for s in (-1, 1)]
l = bpy.data.lights.new("ic", "AREA"); l.shape, l.size, l.size_y, l.energy, l.color = "RECTANGLE", 1.8, .3, 130, (1, .70, .40); o = bpy.data.objects.new("ic", l); o.location = (0, 1.45, ct - .47); KOL.objects.link(o); nokta(0, .8, fy + .25, 52, (1, .50, .12), .3)
kutu(0, 2.70, fy + 1.62, 1.7, .22, .025, mese, .002)
for i in range(13): b = R.uniform(.16, .27); kutu(-.72 + i * .062, 2.70, fy + 1.632 + b / 2, R.uniform(.03, .05), .16, b, mat(R.choice(("#e8e2d8", "#d98a3a", "#8d9ab0", "#2f3c58", "#d9d2c6")), .7, tane=0, kir=0), .002)
# the slim beam that lets the basket down; there is no stair, the basket is the only way up
bz = fy + 1.55; KISA = .75 if DIK else 0; kutu(ic(bz) + 1.30 - KISA / 2, .9, bz, 2.3 - KISA, .07, .10, siyah, .004); bx = ic(bz) + 2.30 - KISA; torna([(0, -.02), (.10, -.02), (.085, 0), (.10, .02), (0, .02)], mat("#d9a441", .25, 0, 1, tane=0), (bx, .9, bz - .15), 40, (0, math.pi / 2, math.pi / 2)); "ip" in A and hortum([(bx + .09, .9, bz - .15), (bx + .09, .9, -.6)], .011, mat("#efe2c6", .9, tane=0, kir=0), yumusak=False)
# the bay: the real skyline (daglar.py, 80 degrees wide, 5.6 high) on a far plane, then still water
def daglar(y, orta, x):
    im = bpy.data.images.load(os.path.abspath("cikti/daglar.png")); D = y + 21; w, h = D * math.radians(80) * 1.04, D * math.radians(5.6) * 1.04; m = bpy.data.materials.new("dag"); m.use_nodes = True; t = m.node_tree; t.nodes.clear(); o = t.nodes.new("ShaderNodeOutputMaterial"); i = t.nodes.new("ShaderNodeTexImage"); i.image, i.extension = im, "CLIP"; e = t.nodes.new("ShaderNodeEmission"); e.inputs[1].default_value = 1 if GUN else .80; a = t.nodes.new("ShaderNodeBsdfTransparent"); k = t.nodes.new("ShaderNodeMixShader")
    t.links.new(i.outputs[0], e.inputs[0]); t.links.new(i.outputs[1], k.inputs[0]); t.links.new(a.outputs[0], k.inputs[1]); t.links.new(e.outputs[0], k.inputs[2]); t.links.new(k.outputs[0], o.inputs[0]); x0 = x - w * (orta - 205) / 80
    me = bpy.data.meshes.new("dag"); me.from_pydata([(x0, y, -.3), (x0 + w, y, -.3), (x0 + w, y, h), (x0, y, h)], [], [(0, 1, 2, 3)]); uv = me.uv_layers.new(); [setattr(uv.data[n], "uv", q) for n, q in enumerate(((0, 0), (1, 0), (1, 1), (0, 1)))]; me.materials.append(m); KOL.objects.link(bpy.data.objects.new("dag", me))
daglar(420, *((231, 12) if DIK else (229, 8)))
su = bpy.data.materials.new("su"); su.use_nodes = True; t = su.node_tree; b = t.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = (*lin("#0f4f8a" if GUN else "#0b1a4a"), 1); b.inputs["Roughness"].default_value = .03; b.inputs["Specular IOR Level"].default_value = .9
g = t.nodes.new("ShaderNodeTexCoord"); m = t.nodes.new("ShaderNodeMapping"); m.inputs["Scale"].default_value = (.35, 1.5, 1); n = t.nodes.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value, n.inputs["Detail"].default_value = 1.5, 3; u = t.nodes.new("ShaderNodeBump"); u.inputs["Strength"].default_value, u.inputs["Distance"].default_value = .055, .05; t.links.new(g.outputs["Object"], m.inputs[0]); t.links.new(m.outputs[0], n.inputs[0]); t.links.new(n.outputs["Fac"], u.inputs["Height"]); t.links.new(u.outputs[0], b.inputs["Normal"])
ag("su", [(-500, -40, 0), (500, -40, 0), (500, 600, 0), (-500, 600, 0)], [(0, 1, 2, 3)], su, yumusak=False)
# dusk: the sky is a painted ramp, a last low sun comes from the left
w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True; t = w.node_tree; bg = t.nodes["Background"]; g = t.nodes.new("ShaderNodeTexCoord"); s = t.nodes.new("ShaderNodeSeparateXYZ"); c = t.nodes.new("ShaderNodeValToRGB"); t.links.new(g.outputs["Generated"], s.inputs[0]); t.links.new(s.outputs["Z"], c.inputs[0]); t.links.new(c.outputs[0], bg.inputs[0]); bg.inputs[1].default_value = 1.0 if GUN else .74
e = c.color_ramp.elements; R0 = ((0, "#cfe3f3"), (.06, "#a8cdee"), (.20, "#5c9be0"), (.42, "#2f6fce"), (.8, "#1c4aa8")) if GUN else ((0, "#ffdcb8"), (.022, "#f1cfb6"), (.052, "#bfc4d8"), (.11, "#7f9acb"), (.24, "#3c5a9c"), (.8, "#182654"))
e[0].position, e[0].color = 0, (*lin(R0[0][1]), 1); e[1].position, e[1].color = R0[-1][0], (*lin(R0[-1][1]), 1)
for p, h in R0[1:-1]: q = e.new(p); q.color = (*lin(h), 1)
l = bpy.data.lights.new("gunes", "SUN"); l.energy, l.color, l.angle = (4.2, (1, .93, .82), math.radians(.7)) if GUN else (3.1, (1, .84, .68), math.radians(1.2)); o = bpy.data.objects.new("gunes", l); KOL.objects.link(o); o.rotation_euler = Vector((.62, .66, -.52) if GUN else (.84, .52, -.22)).to_track_quat("-Z", "Y").to_euler()
# camera at eye height, long lens, verticals kept straight with a shift
c = bpy.data.cameras.new("k"); o = bpy.data.objects.new("k", c); KOL.objects.link(o); sc.camera = o; c.sensor_width = 36; c.clip_end = 900
if DIK: c.sensor_fit = "VERTICAL"; c.sensor_height = 36; c.lens = 50.5; o.location = (-1.80, -23, 1.8); hedef = Vector((.40, 1.5, 1.8)); c.shift_y = -.045; W, H = 1290, 2796
else: c.lens = 46; o.location = (-4.6, -21, 1.8); hedef = Vector((-3.3, 1.5, 1.8)); c.shift_y = .026; W, H = 2880, 1620
d = hedef - o.location; o.rotation_euler = (math.pi / 2, 0, -math.atan2(d.x, d.y))
r = sc.render; f = float(os.environ.get("OLCEK", "1")); r.engine = "CYCLES"; r.resolution_x, r.resolution_y = round(W * f), round(H * f); r.filepath = os.path.abspath(A[0]); r.image_settings.file_format, r.image_settings.color_mode = "PNG", "RGB"
c = sc.cycles; c.samples, c.use_denoising, c.denoiser, c.max_bounces, c.sample_clamp_indirect = int(os.environ.get("ORNEK", "256")), True, "OPENIMAGEDENOISE", 10, 6; p = bpy.context.preferences.addons["cycles"].preferences
for tur in ("OPTIX", "METAL"):
    try: p.compute_device_type = tur
    except TypeError: continue
    p.get_devices()
    for dv in p.devices: dv.use = dv.type == tur
    if any(dv.use for dv in p.devices): c.device = "GPU"; break
if GECE:
    for q, h in zip(sorted(e, key=lambda q: q.position), ("#4a5a86", "#36466f", "#223058", "#141f42", "#0c1530", "#070c1e")): q.color = (*lin(h), 1)
    bg.inputs[1].default_value = .62; l.energy, l.color = .62, (.62, .74, 1)
    for m in bpy.data.materials:
        for n in (m.node_tree.nodes if m.use_nodes else ()):
            if n.type == "EMISSION" and m.name.startswith("dag"): n.inputs[1].default_value = .24
    if KAPALI:
        for q in bpy.data.lights:
            if q.type != "SUN": q.energy = 0
        for m in bpy.data.materials:
            for n in (m.node_tree.nodes if m.use_nodes else ()):
                if m.name.startswith("dag"): continue
                if n.type == "EMISSION": [m.node_tree.links.remove(k) for k in list(n.inputs[1].links)]; n.inputs[1].default_value = .012
                if n.type == "BSDF_PRINCIPLED": n.inputs["Emission Strength"].default_value = 0
sc.view_settings.view_transform = "Khronos PBR Neutral"; sc.view_settings.exposure = float(os.environ.get("POZ", "0"))
if "maske" in A:
    for m in bpy.data.materials:
        if not m.use_nodes: continue
        t = m.node_tree; o = next((n for n in t.nodes if n.type == "OUTPUT_MATERIAL"), None); e = t.nodes.new("ShaderNodeEmission"); v = 1 if m.name.startswith("su") else 0; e.inputs[0].default_value = (v, v, v, 1)
        if m.name.startswith("dag"): [setattr(n.inputs[1], "default_value", 0) for n in t.nodes if n.type == "EMISSION"]
        if o and not m.name.startswith("dag"): t.links.new(e.outputs[0], o.inputs[0])
    bg.inputs[1].default_value = 0; sc.cycles.samples, sc.cycles.use_denoising, sc.view_settings.view_transform = 16, False, "Standard"; sc.view_settings.exposure = 0; r.image_settings.color_mode = "BW"; r.filepath = os.path.abspath(A[0]); bpy.ops.render.render(write_still=True); print("BITTI maske"); sys.exit(0)
from bpy_extras.object_utils import world_to_camera_view as wv
if UCUS:
    # the dolly closes the distance by the same share on every frame, so the approach feels even; it ends with the left screen filling the picture
    K0 = sc.camera; M = Vector((-.56, 1.709, fy + 1.02)); P0, a0, s0, f0 = K0.location.copy(), K0.rotation_euler.z, K0.data.shift_y, K0.data.lens; v0 = P0 - M; D0 = v0.length; v0.normalize(); os.makedirs(A[0], exist_ok=True); yol = {}
    D1, f1, X1, Z1 = (1.89, 46, 0, -.12) if DIK else (.952, 32, -.193, -.02)   # ends in the room: the left screen on the right side of the picture, wall for the text on the left
    for n in range(UCUS):
        u = n / (UCUS - 1); g = u * u * (3 - 2 * u); D = D0 * (D1 / D0) ** (.35 * u + .65 * g); y = min(1, g * 1.25); v = v0.lerp(Vector((0, -1, 0)), y * y * (3 - 2 * y)).normalized(); H1 = M + Vector((X1 * g, 0, Z1 * g)); K0.location = H1 + v * D
        d = H1 - K0.location; hedef = -math.atan2(d.x, d.y); w = min(1, u * 1.9); w = w * w * (3 - 2 * w); K0.rotation_euler = (math.pi / 2, 0, a0 + (hedef - a0) * w); K0.data.lens = f0 + (f1 - f0) * g; K0.data.shift_y = s0 * (1 - g); bpy.context.view_layer.update()
        yol[n] = [[round(q, 4) for q in (lambda c: (c.x, 1 - c.y, c.z))(wv(sc, K0, Vector(k)))] for k in ((bx + .09, .8, bz - .15), (bx + .09, .9, 0), (bx + 1.09, .9, 0), (M.x - .30, 1.70, M.z + .175), (M.x + .30, 1.70, M.z - .175))]
        if n >= BAS and n <= SON: r.filepath = os.path.abspath("%s/%03d.png" % (A[0], n)); bpy.ops.render.render(write_still=True); print("KARE", n, flush=True)
    json.dump(yol, open(A[0] + "/yol.json", "w")); print("BITTI ucus"); sys.exit(0)
bpy.ops.render.render(write_still=True); bpy.context.view_layer.update(); q = {n: [round(v, 4) for v in (lambda c: (c.x, 1 - c.y))(wv(sc, sc.camera, Vector(k)))] for n, k in dict(makara=(bx + .09, .8, bz - .15), su=(bx + .09, .9, 0), metre=(bx + 1.09, .9, 0)).items()}; json.dump(q, open(A[0][:-4] + ".json", "w")); print("BITTI", A[0], q)
