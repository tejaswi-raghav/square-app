# Bakes the device into the film's last frame: one graded RGBA layer per edition (public/film/arrival-*.webp).
# Run from the repo root: python3 scripts/film-arrival.py
import numpy as np, sys
from PIL import Image, ImageFilter
bg = Image.open('public/film/still-end.webp').convert('RGB')
W,H = bg.size  # 1920x1080
B = np.asarray(bg).astype(np.float32)/255
# reference: sunlit road region stats
road = B[700:1000, 700:1300].reshape(-1,3)
def layer(code, out):
    dev = Image.open(f'public/renders/{code}-three-quarter.webp').convert('RGBA')
    al = np.asarray(dev)[...,3]
    m = al > 160
    ysx, xsx = np.where(m)
    dev = dev.crop((xsx.min(), ysx.min(), xsx.max()+1, ysx.max()+1))
    arr = np.asarray(dev).copy(); arr[...,3] = np.where(arr[...,3] > 70, arr[...,3], 0); dev = Image.fromarray(arr, 'RGBA')
    h = int(H*0.44); w = int(dev.width*h/dev.height)
    dev = dev.resize((w,h), Image.LANCZOS)
    D = np.asarray(dev).astype(np.float32)/255
    rgb, a = D[...,:3], D[...,3:]
    # grade: warm the render toward the scene's light (multiply by normalised scene tint, lift blacks to haze)
    tint = road.mean(0)/road.mean()
    g = rgb * (0.45 + 0.55*tint)
    g = np.clip((g-0.5)*1.18+0.5, 0, 1) * 0.80          # contrast, then sit into scene exposure
    xs = np.linspace(0,1,w)[None,:,None]; ys = np.linspace(0,1,h)[:,None,None]
    g = g * (0.68 + 0.5*xs**1.6)                          # key light from the right
    g = g + np.array([0.22,0.12,0.05])*0.16*ys**3         # warm bounce off the sand
    g = g*0.9 + np.array([0.78,0.55,0.38])*0.1            # atmospheric haze
    g = np.clip(g,0,1)
    A0 = Image.fromarray((a[...,0]*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.8))
    a = (np.asarray(A0).astype(np.float32)/255)[...,None]
    L = np.zeros((H,W,4),np.float32)
    cx = W//2 + 40; base = int(H*0.90)
    x0 = cx - w//2; y0 = base - h
    # contact + cast shadow (sun right-behind: cast falls left-forward)
    sh = Image.new('L',(W,H),0)
    from PIL import ImageDraw
    d = ImageDraw.Draw(sh)
    d.ellipse([x0-int(w*0.04), base-18, x0+int(w*1.04), base+20], fill=255)
    d.polygon([(x0+int(w*0.15),base-4),(x0+int(w*0.92),base-2),(x0-int(w*0.15),base-58),(x0-int(w*0.85),base-62)], fill=185)
    sh = sh.filter(ImageFilter.GaussianBlur(14))
    S = np.asarray(sh).astype(np.float32)/255
    shadow_col = np.array([0.18,0.11,0.07])
    L[...,:3] = shadow_col; L[...,3] = S*0.82
    # place device over shadow
    reg = L[y0:y0+h, x0:x0+w]
    A = a[...,0]
    reg[...,:3] = g*A[...,None] + reg[...,:3]*(1-A[...,None])
    reg[...,3] = A + reg[...,3]*(1-A)
    # unpremultiply-safe: where alpha>0 colors already composited relative; fine for display
    img = Image.fromarray((np.clip(L,0,1)*255).astype(np.uint8),'RGBA')
    img.save(out, 'WEBP', quality=88, alpha_quality=100, method=6)
for c in ['CL','CM','OS']:
    layer(c, f'public/film/arrival-{c}.webp')
