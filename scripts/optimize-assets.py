#!/usr/bin/env python3
"""v74 mobile fix: WebP versions of every imported image + run sheets
repacked into 2 rows so no texture exceeds 2560px wide.

Why: v73 shipped ~10MB of PNG essentials; on a slow phone the 12s boot
cap released into gameplay while textures were still downloading and
the transparent placeholder made the whole world invisible (HUD +
marker + shadow only). WebP cuts payload ~6x. Run/armed-run strips
were up to 4224px wide, over the 4096 MAX_TEXTURE_SIZE of many mobile
GPUs, so those textures could never render there at all.
Originals stay in the repo as source; the game imports the .webp.
"""
import math
import os
from PIL import Image

ROOT = os.path.join(os.path.dirname(__file__), '..', 'src', 'assets')
RUN_FRAMES = {'kai': 8, 'spike': 11, 'cobra': 9, 'vex': 10,
              'gorate': 9, 'bruno': 9, 'warden': 9, 'cutter': 9}
ARMED_RUN_FRAMES = {'kai': 8, 'spike': 11, 'cobra': 9, 'gorate': 9,
                    'bruno': 9, 'vex': 10, 'warden': 9}


def save_webp(im, dst, quality=82):
    im.save(dst, 'WEBP', quality=quality, alpha_quality=90, method=6)
    print(f"{os.path.relpath(dst, ROOT)} {im.size} {os.path.getsize(dst)//1024}KB")


def repack_strip(src, n_frames):
    """Single-row strip -> 2-row grid, same cell size, frame order kept."""
    im = Image.open(src).convert('RGBA')
    cell_w = im.width // n_frames
    cell_h = im.height
    cols = math.ceil(n_frames / 2)
    out = Image.new('RGBA', (cols * cell_w, 2 * cell_h), (0, 0, 0, 0))
    for f in range(n_frames):
        cell = im.crop((f * cell_w, 0, (f + 1) * cell_w, cell_h))
        out.paste(cell, ((f % cols) * cell_w, (f // cols) * cell_h))
    return out


def main():
    total = 0
    # backgrounds + key art: cap width 1600 (canvas renders 960 wide)
    for name in ['bg-rooftop', 'bg-alley', 'bg-warehouse', 'bg-subway',
                 'bg-dojo', 'key-art']:
        im = Image.open(os.path.join(ROOT, name + '.jpg')).convert('RGB')
        if im.width > 1600:
            im = im.resize((1600, round(im.height * 1600 / im.width)),
                           Image.LANCZOS)
        dst = os.path.join(ROOT, name + '.webp')
        save_webp(im, dst, quality=80)
        total += os.path.getsize(dst)
    # plain alpha sheets / props / portraits / weapons / armed
    for sub in ['sprites', 'props', 'portraits', 'weapons', 'armed']:
        d = os.path.join(ROOT, sub)
        for fn in sorted(os.listdir(d)):
            if not fn.endswith('.png'):
                continue
            im = Image.open(os.path.join(d, fn)).convert('RGBA')
            dst = os.path.join(d, fn[:-4] + '.webp')
            save_webp(im, dst)
            total += os.path.getsize(dst)
    # run strips: repack 2 rows first (width cap), then WebP
    for sub, frames in [('run', RUN_FRAMES), ('armed-run', ARMED_RUN_FRAMES)]:
        for kind, n in frames.items():
            src = os.path.join(ROOT, sub, kind + '.png')
            im = repack_strip(src, n)
            assert im.width <= 2560, (sub, kind, im.size)
            dst = os.path.join(ROOT, sub, kind + '.webp')
            save_webp(im, dst)
            total += os.path.getsize(dst)
    print(f"TOTAL webp {total//1024}KB")


if __name__ == '__main__':
    main()
