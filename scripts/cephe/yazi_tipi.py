"""The solid font for letters cast in concrete (gece.py). From the site folder:
uv run --with fonttools --with brotli python scripts/cephe/yazi_tipi.py     (needs npm install first)"""
import pathlib
from fontTools.merge import Merger
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
K = pathlib.Path(__file__).resolve().parents[2]; D = K / "node_modules/@fontsource-variable/afacad-flux/files"; C = K / "scripts/cephe/cikti"; C.mkdir(exist_ok=True); p = []
for k in ("latin", "latin-ext"):
    f = instantiateVariableFont(TTFont(D / f"afacad-flux-{k}-wght-normal.woff2"), {"wght": 700}); f.flavor = None; f.save(C / f"{k}.ttf"); p.append(str(C / f"{k}.ttf"))
Merger().merge(p).save(C / "afacad700.ttf"); [pathlib.Path(q).unlink() for q in p]; print("cikti/afacad700.ttf")
