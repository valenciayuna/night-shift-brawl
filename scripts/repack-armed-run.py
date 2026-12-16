"""Key magenta + repack generated armed-run sheets into uniform cells.

Raw sheets land in src/assets/armed-run-raw/<kind>.png (solid magenta bg).
Each figure is a connected component after keying; extract, centre in a
320x256 cell preserving vertical offset, normalize undersized frames to
median height, write src/assets/armed-run/<kind>.png. Prints frame counts
so RUN_ARMED_FRAMES in main.js can be set from real counts, never assumed.
"""
import os
import numpy as np
from PIL import Image
from scipy import ndimage

RAW = os.path.join(os.path.dirname(__file__), '..', 'src', 'assets', 'armed-run-raw')
OUT = os.path.join(os.path.dirname(__file__), '..', 'src', 'assets', 'armed-run')
CELL_W, CELL_H = 384, 256
os.makedirs(OUT, exist_ok=True)

for name in sorted(os.listdir(RAW)):
    if not name.endswith('.png'):
        continue
    img = np.array(Image.open(os.path.join(RAW, name)).convert('RGB')).astype(int)
    r, g, b = img[:, :, 0], img[:, :, 1], img[:, :, 2]
    # magenta key: red+blue high, green low
    magenta = (r > 140) & (b > 140) & (g < 130) & ((r - g) > 70) & ((b - g) > 70)
    alpha = np.where(magenta, 0, 255).astype(np.uint8)
    # despill: pull magenta fringe toward green channel
    spill = np.minimum(r, b) - g
    fix = (spill > 30) & (alpha > 0)
    img[fix, 0] -= (spill[fix] * 0.7).astype(int)
    img[fix, 2] -= (spill[fix] * 0.7).astype(int)
    rgba = np.dstack([np.clip(img, 0, 255).astype(np.uint8), alpha])
    lab, _ = ndimage.label(alpha > 10)
    comps = []
    for i, sl in enumerate(ndimage.find_objects(lab)):
        mask = lab[sl] == i + 1
        if mask.sum() > 800:
            comps.append((sl, mask))
    comps.sort(key=lambda c: c[0][1].start)
    # split merged double-figures (vex last cell) at the emptiest column
    widths=[sl[1].stop-sl[1].start for sl,_ in comps]
    med_w=int(np.median(widths)); split=[]
    for sl,mask in comps:
        if sl[1].stop-sl[1].start>med_w*1.55:
            colsum=mask.sum(axis=0); lo=len(colsum)//3; hi=2*len(colsum)//3
            cut=lo+int(np.argmin(colsum[lo:hi]))
            for a,b in [(0,cut),(cut,mask.shape[1])]:
                m=mask[:,a:b]
                ys,xs=np.where(m)
                if len(ys)<800: continue
                sub=(slice(sl[0].start+ys.min(),sl[0].start+ys.max()+1),
                     slice(sl[1].start+a+xs.min(),sl[1].start+a+xs.max()+1))
                split.append((sub,m[ys.min():ys.max()+1,xs.min():xs.max()+1]))
        else:
            split.append((sl,mask))
    comps=split
    # drop tiny stray fragments merged into a figure's bbox column range
    heights = [sl[0].stop - sl[0].start for sl, _ in comps]
    med_h = int(np.median(heights))
    bottoms = [sl[0].stop for sl, _ in comps]
    med_b = int(np.median(bottoms))
    scale = CELL_H / rgba.shape[0] if rgba.shape[0] != CELL_H else 1.0
    out = Image.new('RGBA', (CELL_W * len(comps), CELL_H), (0, 0, 0, 0))
    for idx, (sl, mask) in enumerate(comps):
        src = rgba[sl].copy()
        src[~mask] = 0
        fig = Image.fromarray(src)
        if scale != 1.0:
            fig = fig.resize((max(1, round(fig.width * scale)),
                              max(1, round(fig.height * scale))), Image.LANCZOS)
        # normalize every figure to ~225px tall in the 256 cell, feet at
        # 245, matching the unarmed run sheets' figure scale
        target_h = 225
        fig = fig.resize((max(1, round(fig.width * target_h / fig.height)),
                          target_h), Image.LANCZOS)
        y0 = 245 - target_h
        if fig.width > CELL_W:
            fig = fig.resize((CELL_W, round(fig.height * CELL_W / fig.width)),
                             Image.LANCZOS)
        x0 = idx * CELL_W + (CELL_W - fig.width) // 2
        out.alpha_composite(fig, (x0, max(0, min(CELL_H - fig.height, y0))))
    out.save(os.path.join(OUT, name))
    print(name, len(comps), 'frames ->', out.width, 'x', out.height)
