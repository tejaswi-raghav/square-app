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
                pg = b.new_page(viewport={"width": 1600, "height": 1600}, device_scale_factor=1)
                pg.goto(f"{B}/dev/render?code={code}&view={view}", wait_until="networkidle")
                pg.wait_for_function("window.__ready === true", timeout=120000)
                pg.add_style_tag(content="nextjs-portal, .hdr, .grain, .skip, footer { display: none !important; } html, body, main { background: transparent !important; transition: none !important; }")
                pg.wait_for_timeout(600)
                tmp = f"/tmp/{code}-{view}.png"
                pg.screenshot(path=tmp, omit_background=True)
                im = Image.open(tmp).convert("RGBA")
                bbox = im.getchannel("A").point(lambda a: 255 if a > 8 else 0).getbbox()
                if bbox:
                    pad = 24
                    im = im.crop((max(0, bbox[0] - pad), max(0, bbox[1] - pad), min(im.width, bbox[2] + pad), min(im.height, bbox[3] + pad)))
                h = 1100
                im = im.resize((int(im.width * h / im.height), h), Image.LANCZOS)
                im.save(f"{R}/{code}-{view}.webp", quality=86)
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
