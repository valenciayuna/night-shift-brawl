# NIGHT SHIFT BRAWL

Beat'em up arcade 16-bit untuk OpenGame Game Jam #1. Dua hero, lima stage
(atap, gang neon, gudang, stasiun, dojo), gelombang preman, sepuluh senjata
rampasan, boss di akhir stage, dan dialog cerita per stage.

- **Kai** — kurir shift malam; tas bekal nasi gorengnya dirampas geng Lampu
  Padam, dikejar sebelum bekalnya dingin.
- **Vex** — mantan anggota Lampu Padam; buku utang keluarganya disandera geng,
  dia datang mengambilnya pulang.

## Kontrol

| Aksi | Keyboard | Alt | Mobile |
|---|---|---|---|
| Gerak (termasuk depth 2.5D) | Panah | WASD | D-pad |
| Pukul (combo 1-2-3) / ayun senjata | Z | J | HIT |
| Ambil / tukar senjata | E | U | AMBIL |
| Tendang (launch) | X | K | KICK |
| Lompat | C | L | JMP |
| Dash | Shift | I | DASH |
| Block | V | O | BLK |
| Spesial (meter SP penuh) | B | — | SP |
| Pause | Esc / P | — | ❚❚ |
| Suara on/off | M | — | — |
| Dub Inggris on/off | N | tombol DUB EN | tap DUB EN |
| Pilih hero Kai / Vex | 1 / 2 | klik kartu | tap kartu |
| Lanjut dialog | Enter / Space | klik dialog | tap dialog |
| Lewati dialog | tombol LEWATI | — | tap LEWATI |
| Debug overlay | ` (backquote) | — | — |

Senjata jatuh dari musuh yang tumbang dan hanya bisa diambil dengan
E/AMBIL: tongkat, pipa, katana, rantai, kunci inggris, linggis, botol,
bata, kaleng soda, peti — semua ada durability-nya, berkurang hanya saat
serangan kena. Makanan dan medkit memulihkan HP.

Musuh: Spike (tongkat), Cobra (kunci inggris, cepat), Gorate (rantai,
tank), Vex (katana), Bruno (kunci inggris, tank). Boss: Warden, Cutter,
The Landlord.

## Teknis

Three.js + Vite, kamera ortografis 2D, sprite sheet pixel art hasil
generate (run cycle, armed-run, swing per senjata, potret dialog), HUD
overlay HTML, fixed timestep 60 Hz, hit-stop, hit-flash, screen shake,
i-frames, crowd AI dengan separasi badan dan slot serang, musik instrumental per stage.

```bash
npm install
npm run dev     # main lokal
npm run build   # output statis ke dist/
node scripts/sim-test.mjs   # simulasi headless end-to-end
npx opengame check . --build --json
```

Genre jam: Action & adventure (`action-adventure`).
Playtest: https://valenciayuna.github.io/night-shift-brawl/


## Story, dub & music

- Animated cinematic dialogue (letterbox, living portraits: bob/blink/talking mouth/expressions) at every stage intro, mid-stage, boss intro, stage clear, and ending — separate Kai and Vex storylines.
- English voice dub for all 94 dialogue lines, distinct voice per character, Indonesian subtitles with English line below. Toggle with **N** or the DUB EN button; **M** mutes all sound.
- Generated instrumental OGG music loops per stage (rooftop/alley/warehouse/station/dojo) plus an intense boss loop, ducked under dialogue. Regenerate with `python3 scripts/generate-music.py`.
