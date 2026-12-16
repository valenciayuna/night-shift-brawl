#!/usr/bin/env python3
"""Key a magenta 4x2 generated run sheet into uniform alpha cells.
Usage: process-gen-sheet.py in.webp out.png cell_w cell_h
Frames keep a common scale (max bbox) and bottom-center anchor so the
run cycle does not pulse or skate."""
import sys
from PIL import Image

src, out, cw, ch = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
im = Image.open(src).convert('RGB')
W, H = im.size
frames = []
for r in range(2):
    for c in range(4):
        cell = im.crop((c*W//4, r*H//2, (c+1)*W//4, (r+1)*H//2)).convert('RGBA')
        px = cell.load()
        for y in range(cell.height):
            for x in range(cell.width):
                R, G, B, A = px[x, y]
                # magenta key with soft edge + despill
                m = min(R, B) - G
                if m > 90:
                    px[x, y] = (R, G, B, 0)
                elif m > 35:
                    px[x, y] = (R, max(G, (R+B)//2 - 30), B, int(255*(90-m)/55))
        bbox = cell.getchannel('A').getbbox()
        assert bbox, f'empty frame r{r}c{c}'
        frames.append(cell.crop(bbox))
scale = min((cw-16)/max(f.width for f in frames), (ch-12)/max(f.height for f in frames))
sheet = Image.new('RGBA', (cw*4, ch*2), (0, 0, 0, 0))
for i, f in enumerate(frames):
    nf = f.resize((max(1, round(f.width*scale)), max(1, round(f.height*scale))), Image.LANCZOS)
    x = (i % 4)*cw + (cw-nf.width)//2
    y = (i//4)*ch + ch - nf.height - 4
    sheet.alpha_composite(nf, (x, y))
    print(i, f.size, '->', nf.size)
sheet.save(out)
sheet.save(out.rsplit('.', 1)[0] + '.webp', quality=88, method=6)
print('saved', out, sheet.size)
