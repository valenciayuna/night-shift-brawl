# NIGHT SHIFT BRAWL

![Night Shift Brawl banner](docs/banner.jpg)

**One night shift. Five stages. Every thug in the city.**

A 16-bit arcade beat'em up with a story, built for OpenGame Game Jam #1.
Two heroes, five stages, ten scavenged weapons, bosses with real patterns —
and a lunch worth fighting for.

**▶ Play now: https://valenciayuna.github.io/night-shift-brawl/**
(desktop keyboard/mouse, or touch on phone — portrait and landscape)

| | |
|---|---|
| ![Title screen](docs/gallery-1-title.jpg) | ![Opening cutscene](docs/gallery-2-cutscene.jpg) |
| ![Gameplay](docs/gallery-3-gameplay.jpg) | ![Boss fight](docs/gallery-4-boss.jpg) |

## The story

The **Blackout** gang shakes down every shop in the city: pay tribute, or
your lights go out for good.

- **Kai** — a night-shift courier. On his last delivery, the gang seizes
  the fried-rice lunch his mom packed him as "tonight's tribute." He chases
  it across the city before it goes cold. Soft-boiled egg and all.
- **Vex** — a former Blackout enforcer. The gang forged a debt book against
  her family and threatens her little sister **Rara**. Tonight she comes
  back to burn that book.

Each hero has their own animated opening cutscene, per-stage story
dialogue, stage transitions, and ending. Mom and Rara appear in person —
the people worth fighting for.

## Features

- **5 stages** — rooftop, neon alley, dock warehouse, station, dojo —
  each with its own instrumental music track, plus a boss theme
- **2 playable heroes** — Kai (balanced) and Vex (fast, lighter hits),
  each with a dedicated animated special move: Cyclone Kick / Phantom Cyclone
- **Bosses that fight back** — poise so they can't be mash-stunlocked,
  telegraphed signature patterns (Cutter's Phantom Slash teleport combo,
  Warden's Rush, the Landlord's jump-to-dodge Slam), chained combos,
  block-and-counter, enrage phases and summons
- **10 scavenged weapons** — bat, pipe, crate, chain, katana, bottle,
  wrench, crowbar, brick, soda can — dropped by the enemy holding them,
  each with its own swing animation, durability, and feel; weapons carry
  between stages
- **Full move set** — three-hit combo, launcher kick, jump, dash, block
  (with guard break), grab and throw, special meter, input buffering
- **Arcade feel** — hit-stop, hit-flash, screen shake, i-frames, crowd AI
  with attack tokens and body separation, combo counter, score, lives,
  breakable barrels, food and medkit pickups
- **Story presentation** — in-engine animated cutscenes with the same
  sprites as gameplay, letterboxed dialogue with living portraits,
  typewriter text, and small retro voice blips with a distinct pitch per
  character (no dub, by design)
- **Runs anywhere** — responsive, touch controls on phone (portrait and
  landscape), loading screen with progress, assets stream in per stage so
  slow phones never stare at a black screen

## Controls

| Action | Keyboard | Alt | Touch |
|---|---|---|---|
| Move (incl. 2.5D depth) | Arrow keys | WASD | D-pad |
| Punch (1-2-3 combo) / swing weapon | Z | J | HIT |
| Pick up / swap weapon | E | U | TAKE |
| Kick (launcher) | X | K | KICK |
| Jump | C | L | JMP |
| Dash | Shift | I | DASH |
| Block | V | O | BLK |
| Special (SP meter full) | B | — | SP |
| Pause | Esc / P | — | ❚❚ |
| Mute all sound | M | — | — |
| Choose Kai / Vex | 1 / 2 | click card | tap card |
| Advance dialogue / cutscene | Enter / Space | click | tap |
| Skip dialogue / cutscene | SKIP button | — | tap SKIP |

Weapons drop from defeated enemies and are only picked up with E / TAKE —
never by accident. Durability only drops on hits that actually land.
Food and medkits restore HP.

Enemies: Spike (bat), Cobra (wrench, fast), Gorate (chain, tank),
Bruno (wrench, tank). Bosses: **Warden**, **Cutter**, **The Landlord**.
Vex is hero-only — she never shows up on the enemy side.

## Tech

Three.js + Vite, orthographic 2D camera, generated pixel-art sprite sheets
(run cycles, armed-run cycles with the weapon gripped in the fist, per-weapon
swing sheets, dialogue portraits), HTML HUD overlay, fixed 60 Hz timestep,
lazy per-stage texture streaming with visible placeholders, WebAudio SFX and
music with dialogue ducking and stage/boss crossfades.

```bash
npm install
npm run dev                    # play locally
npm run build                  # static build to dist/
node scripts/sim-test.mjs      # headless end-to-end simulation
npx opengame check . --build --json
```

Jam genre: Fighting (`fighting`).
Playtest build: https://valenciayuna.github.io/night-shift-brawl/

## Credits

- Game design, code, story, and QA: built with Muse (AI pair-programming)
  for OpenGame Game Jam #1
- Pixel-art sprites, portraits, and backgrounds: AI-generated, then
  hand-audited frame by frame for identity, grip, and scale
- Music: generated instrumental loops (`scripts/generate-music.py`)
- Engine: [Three.js](https://threejs.org/) · Build: [Vite](https://vitejs.dev/)
