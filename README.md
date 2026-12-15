# NIGHT SHIFT BRAWL

Beat'em up arcade 16-bit untuk OpenGame Game Jam #1. Kai, petugas shift malam,
membersihkan atap, gang, dan gudang kota dari gelombang preman — satu stage,
empat wave, satu boss di ujungnya.

## Main

- **Panah** — gerak (termasuk depth 2.5D)
- **Z** — pukul (combo 1-2-3) / ambil senjata / grab musuh tumbang, tekan lagi untuk lempar
- **X** — tendang (launch)
- **C** — lompat
- **M** — suara on/off, **`** atau **P** — debug overlay (FPS, JS ms, draw calls)

Senjata jatuh dari musuh yang tumbang: tongkat (knockdown, reach jauh),
pipa (cepat, stun), peti (dilempar, kena sebaris). Semua ada durability-nya.

Musuh: Spike (pukulan berat ber-telegraph), Cobra (dash jab lalu mundur),
Gorate (tidak tumbang oleh satu combo). Boss: Warden (3 fase), Cutter
(teleport-dash), The Landlord (slam area).

## Teknis

Three.js + Vite, kamera ortografis 2D, buffer internal 320×180 di-upscale
nearest-neighbour. Semua sprite digambar prosedural ke satu texture atlas
saat runtime — tidak ada aset eksternal. Fixed timestep 60 Hz, hit-stop,
hit-flash, screen shake, i-frames, crowd AI maksimal dua penyerang bersamaan,
HUD overlay HTML.

```bash
npm install
npm run dev     # main lokal
npm run build   # output statis ke dist/
npx opengame check . --build --json
```

Genre jam yang dituju: Action & adventure.
