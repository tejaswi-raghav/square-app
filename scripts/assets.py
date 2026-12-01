"""Generates product renders (public/renders) and GLB models (public/models) from the live geometry.
Run with the dev server on :3100.  python3 scripts/assets.py"""
import base64, os, sys
from playwright.sync_api import sync_playwright
from PIL import Image

B = os.environ.get("BASE", "http://localhost:3100")
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
R = os.path.join(root, "public/renders"); M = os.path.join(root, "public/models")
os.makedirs(R, exist_ok=True); os.makedirs(M, exist_ok=True)
args = ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"]
only = sys.argv[1:] or ["renders", "models"]
with sync_playwright() as p:
    b = p.chromium.launch(args=args)
    if "renders" in only:
        for code in ["CL", "CM", "OS"]:
            for view in ["three-quarter", "front", "rear"]:
                pg = b.new_page(viewport={"width": 1920, "height": 1200}, device_scale_factor=1)
                pg.goto(f"{B}/dev/render?code={code}&view={view}", wait_until="networkidle")
                pg.wait_for_function("window.__ready === true", timeout=120000)
                pg.add_style_tag(content="nextjs-portal, .hdr, .grain, .skip { display: none !important; }")
                tmp = f"/tmp/{code}-{view}.png"
                pg.screenshot(path=tmp)
                im = Image.open(tmp).convert("RGB")
                im.save(f"{R}/{code}-{view}.webp", quality=82)
                im.resize((960, 600), Image.LANCZOS).save(f"{R}/{code}-{view}-960.webp", quality=80)
                print("render", code, view)
                pg.close()
    if "models" in only:
        pg = b.new_page()
        pg.goto(f"{B}/dev/render?code=CL", wait_until="networkidle")
        pg.wait_for_function("typeof window.__exportGLB === 'function'")
        for code in ["CL", "CM", "OS"]:
            data = pg.evaluate(f"window.__exportGLB('{code}')")
            open(f"{M}/vi-{code}.glb", "wb").write(base64.b64decode(data))
            print("model", code, os.path.getsize(f"{M}/vi-{code}.glb") // 1024, "KB")
    b.close()
