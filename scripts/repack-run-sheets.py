"""Repack AI run-cycle sheets into uniform cells.

The generated sheets are NOT 8-frame grids: kai has 8 figures, spike 11,
vex 10, the rest 9, and figures are unevenly spaced. Slicing them as an
8-frame grid cuts bodies in half and makes the cycle look like sliding.
Each figure is a separate connected component, so extract components,
centre each in a 288x256 cell (preserving its original vertical offset
so airborne frames stay airborne), and write a clean N-frame sheet.
Frames drawn much smaller than the median (vex/warden/kai passing
poses) are scaled up to the median height so the character does not
visibly shrink mid-cycle. Safe to re-run on already-repacked sheets.
"""
import os
import numpy as np
from PIL import Image
from scipy import ndimage

RUN_DIR = os.path.join(os.path.dirname(__file__), '..', 'src', 'assets', 'run')
CELL_W, CELL_H = 288, 256

for name in sorted(os.listdir(RUN_DIR)):
    if not name.endswith('.png'):
        continue
    path = os.path.join(RUN_DIR, name)
    img = np.array(Image.open(path).convert('RGBA'))
    alpha = img[:, :, 3] > 10
    lab, _ = ndimage.label(alpha)
    comps = []
    for i, sl in enumerate(ndimage.find_objects(lab)):
        mask = lab[sl] == i + 1
        if mask.sum() > 500:
            comps.append((sl, mask))
    comps.sort(key=lambda c: c[0][1].start)
    heights = [sl[0].stop - sl[0].start for sl, _ in comps]
    bottoms = [sl[0].stop for sl, _ in comps]
    med_h, med_b = int(np.median(heights)), int(np.median(bottoms))
    out = Image.new('RGBA', (CELL_W * len(comps), CELL_H), (0, 0, 0, 0))
    for idx, (sl, mask) in enumerate(comps):
        src = img[sl].copy()
        src[~mask] = 0
        fig = Image.fromarray(src)
        h = sl[0].stop - sl[0].start
        if h < med_h * 0.93:  # undersized passing pose: scale to median
            fig = fig.resize((round(fig.width * med_h / h), med_h), Image.LANCZOS)
            y0 = med_b - med_h
        else:
            y0 = sl[0].start  # keep original height/bob
        x0 = idx * CELL_W + (CELL_W - fig.width) // 2
        out.alpha_composite(fig, (x0, y0))
    out.save(path)
    print(name, len(comps), 'frames ->', out.width, 'x', out.height)
