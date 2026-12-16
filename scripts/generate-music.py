#!/usr/bin/env python3
"""Generate rich instrumental stage/boss loops offline.

The browser game plays these files; it contains no pitched synth music.
Each track is an exact 8-bar loop. Delay/reverb are circular, so tails wrap
from the end back to the beginning instead of creating a loop click.
"""
import subprocess
from pathlib import Path

import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfiltfilt

SR = 44100
ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "src" / "assets" / "music"
rng = np.random.default_rng(20261216)


def midi(n):
    return 440.0 * 2 ** ((n - 69) / 12)


def add(buf, sig, start, pan=0.0, gain=1.0):
    """Circular-add a mono signal into a stereo loop buffer."""
    if sig.size == 0:
        return
    left = np.sqrt((1 - pan) / 2) * gain
    right = np.sqrt((1 + pan) / 2) * gain
    idx = (start + np.arange(sig.size)) % len(buf)
    np.add.at(buf[:, 0], idx, sig * left)
    np.add.at(buf[:, 1], idx, sig * right)


def env(n, attack=0.005, decay=4.0):
    t = np.arange(n) / SR
    return (1 - np.exp(-t / max(attack, 1e-4))) * np.exp(-decay * t)


def tone(freq, dur, kind="pluck", gain=1.0, glide=0.0):
    n = max(1, int(dur * SR))
    t = np.arange(n) / SR
    phase = 2 * np.pi * (freq * t + glide * freq * t * t / max(dur, .01))
    if kind == "bass":
        sig = (np.sin(phase) + .42 * np.sin(2 * phase + .2) +
               .16 * np.sin(3 * phase) + .05 * np.sin(5 * phase))
        sig = np.tanh(1.35 * sig)
        e = env(n, .004, 3.2)
    elif kind == "pad":
        sig = np.zeros(n)
        for detune, amp in [(-7, .32), (-3, .5), (0, .62), (4, .46), (8, .3)]:
            p = 2 * np.pi * freq * 2 ** (detune / 1200) * t
            sig += amp * (np.sin(p) + .18 * np.sin(2 * p) + .05 * np.sin(3 * p))
        e = np.minimum(1, t / .35) * np.minimum(1, (dur - t) / .45)
        e = np.clip(e, 0, 1) ** 1.5
    elif kind == "keys":
        sig = (np.sin(phase) + .55 * np.sin(2 * phase) +
               .28 * np.sin(3.01 * phase) + .12 * np.sin(4.16 * phase))
        e = env(n, .003, 5.5)
    else:  # picked guitar-like string: bright harmonics, fast pick decay
        sig = np.zeros(n)
        for harmonic in range(1, 11):
            amp = 1 / harmonic ** 1.35
            sig += amp * np.sin(harmonic * phase + .13 * harmonic)
        sig = np.tanh(1.7 * sig)
        e = env(n, .002, 6.5)
    return (sig * e * gain).astype(np.float64)


def noise(dur, hp=None, lp=None, decay=18):
    n = max(1, int(dur * SR))
    sig = rng.standard_normal(n) * env(n, .001, decay)
    if hp:
        sig = sosfiltfilt(butter(2, hp, "highpass", fs=SR, output="sos"), sig)
    if lp:
        sig = sosfiltfilt(butter(2, lp, "lowpass", fs=SR, output="sos"), sig)
    peak = np.max(np.abs(sig)) or 1
    return sig / peak


def kick(dur=.22, base=118, gain=1):
    n = int(dur * SR); t = np.arange(n) / SR
    freq = base * np.exp(-18 * t) + 43
    phase = 2 * np.pi * np.cumsum(freq) / SR
    return np.sin(phase) * env(n, .001, 13) * gain


def snare(gain=1):
    body = tone(188, .13, "keys", .45)
    snap = noise(.16, hp=1300, decay=24) * .8
    out = np.zeros(max(len(body), len(snap)))
    out[:len(body)] += body; out[:len(snap)] += snap
    return out * gain


def hat(open_hat=False, gain=1):
    return noise(.22 if open_hat else .055, hp=6800, decay=10 if open_hat else 42) * gain


def taiko(gain=1):
    n = int(.55 * SR); t = np.arange(n) / SR
    freq = 96 * np.exp(-5 * t) + 52
    phase = 2 * np.pi * np.cumsum(freq) / SR
    skin = noise(.08, lp=900, decay=28) * .35
    out = np.sin(phase) * env(n, .002, 5.2)
    out[:len(skin)] += skin
    return out * gain


# chord roots are MIDI; chords are semitone offsets from each bar root.
TRACKS = [
    dict(name="rooftop", bpm=96, root=45, progression=[0, -4, 3, -2, 0, -4, 5, 3],
         chords=[[0, 3, 7, 14], [0, 4, 7, 11], [0, 3, 7, 10], [0, 4, 7, 14]],
         melody=[12, 15, 19, 15, 17, 15, 12, 10, 12, 15, 22, 19, 17, 15, 12, 10],
         drum="funk", lead_pan=.22),
    dict(name="alley", bpm=112, root=50, progression=[0, 0, -2, 3, 0, 5, 3, -2],
         chords=[[0, 3, 7, 10], [0, 3, 7, 14], [0, 4, 7, 10], [0, 3, 7, 11]],
         melody=[12, 12, 15, 14, 12, 10, 8, 10, 12, 15, 19, 17, 15, 14, 12, 10],
         drum="drive", lead_pan=-.2),
    dict(name="warehouse", bpm=84, root=40, progression=[0, 0, 3, 5, 0, -2, 3, 7],
         chords=[[0, 3, 7, 14], [0, 3, 7, 10], [0, 4, 7, 11], [0, 3, 7, 14]],
         melody=[12, 0, 15, 12, 10, 0, 12, 8, 12, 0, 17, 15, 12, 10, 8, 7],
         drum="heavy", lead_pan=.18),
    dict(name="station", bpm=128, root=43, progression=[0, 3, 5, 3, 0, 3, 7, 5],
         chords=[[0, 3, 7, 10], [0, 4, 7, 14], [0, 3, 7, 11], [0, 4, 7, 10]],
         melody=[12, 15, 19, 22, 19, 15, 17, 19, 12, 15, 19, 24, 22, 19, 17, 15],
         drum="drive", lead_pan=.25),
    dict(name="dojo", bpm=76, root=45, progression=[0, 5, 3, 7, 0, 5, 10, 7],
         chords=[[0, 7, 14, 19], [0, 5, 12, 17], [0, 7, 12, 19], [0, 5, 10, 17]],
         melody=[12, 0, 19, 17, 15, 0, 12, 10, 12, 0, 22, 19, 17, 15, 12, 0],
         drum="taiko", lead_pan=-.15),
    dict(name="boss", bpm=140, root=38, progression=[0, 0, 1, 0, 6, 5, 3, 1],
         chords=[[0, 3, 7, 13], [0, 3, 7, 10], [0, 4, 7, 13], [0, 3, 7, 11]],
         melody=[12, 13, 12, 10, 12, 18, 17, 13, 12, 13, 19, 18, 17, 13, 12, 10],
         drum="boss", lead_pan=.2),
]

BASS_STEPS = {
    "funk":  [0, -1, 0, -1, 7, -1, 0, 3, 0, -1, 10, -1, 7, 5, 3, 2],
    "drive": [0, 0, -1, 0, 0, -1, 7, 0, 0, 0, -1, 0, 10, 7, 5, 3],
    "heavy": [0, -1, -1, 0, -1, -1, 7, -1, 0, -1, 0, -1, 5, -1, 3, -1],
    "taiko": [0, -1, -1, -1, 7, -1, -1, -1, 0, -1, 5, -1, 3, -1, -1, -1],
    "boss":  [0, 0, 0, 1, 0, 0, 6, 5, 0, 0, 0, 1, 12, 10, 6, 5],
}


def render(track):
    beat = 60 / track["bpm"]
    bar = beat * 4
    total = int(round(bar * 8 * SR))
    buf = np.zeros((total, 2), dtype=np.float64)
    step = bar / 16

    for bar_i in range(8):
        root = track["root"] + track["progression"][bar_i]
        chord = track["chords"][bar_i % len(track["chords"])]
        bar_start = int(bar_i * bar * SR)

        # Warm chord pad for the whole bar.
        for j, off in enumerate(chord):
            add(buf, tone(midi(root + 12 + off), bar * 1.02, "pad", .16),
                bar_start, pan=-.45 + j * .3)

        # Picked chord stabs / strums, deliberately syncopated.
        stab_steps = [2, 7, 10, 14] if track["drum"] != "taiko" else [0, 6, 11]
        for s in stab_steps:
            for j, off in enumerate(chord[:3]):
                add(buf, tone(midi(root + 24 + off), step * 2.4, "pluck", .11),
                    bar_start + int((s * step + j * .018) * SR), pan=-.35 + j * .3)

        # Electric-piano-ish chord answers on the off-beats.
        for s in ([4, 12] if bar_i % 2 == 0 else [6, 14]):
            for off in chord:
                add(buf, tone(midi(root + 24 + off), step * 3, "keys", .07),
                    bar_start + int(s * step * SR), pan=.28)

        # Bass line.
        for s, off in enumerate(BASS_STEPS[track["drum"]]):
            if off >= 0:
                add(buf, tone(midi(root + off), step * 1.7, "bass", .5),
                    bar_start + int(s * step * SR), pan=0)

        # Melody: two 16-step phrases across the 8 bars, with rests.
        phrase = track["melody"]
        for s in range(16):
            if (bar_i * 16 + s) % 2:
                continue
            note = phrase[(bar_i * 8 + s // 2) % len(phrase)]
            if note:
                dur = step * (2.7 if s % 4 == 0 else 1.8)
                add(buf, tone(midi(root + 24 + note), dur, "pluck", .24),
                    bar_start + int(s * step * SR), pan=track["lead_pan"])

        # Drums.
        for s in range(16):
            at = bar_start + int(s * step * SR)
            style = track["drum"]
            if style == "taiko":
                if s in (0, 6, 8, 14):
                    add(buf, taiko(.85 if s == 0 else .55), at, pan=-.12)
                if s in (4, 12):
                    add(buf, noise(.09, hp=2400, decay=26) * .28, at, pan=.3)
            else:
                kick_steps = {
                    "funk": [0, 7, 8, 10], "drive": [0, 4, 8, 12],
                    "heavy": [0, 6, 8], "boss": [0, 3, 6, 8, 11, 14],
                }[style]
                if s in kick_steps:
                    add(buf, kick(gain=.95), at)
                if s in (4, 12):
                    add(buf, snare(.72), at, pan=.08)
                if style == "boss" and s in (7, 15):
                    add(buf, snare(.38), at, pan=-.18)
                add(buf, hat(open_hat=(s == 14), gain=.16 if s % 2 else .09),
                    at, pan=.34 if s % 2 else -.3)

    # Circular stereo echo + small room reverb. Circularity keeps the loop seam clean.
    wet = np.zeros_like(buf)
    for delay, gain, swap in [(.23, .16, True), (.41, .09, False)]:
        shifted = np.roll(buf, int(delay * SR), axis=0)
        if swap:
            shifted = shifted[:, ::-1]
        wet += shifted * gain
    ir_len = int(.7 * SR)
    ir = rng.standard_normal(ir_len) * np.exp(-np.arange(ir_len) / (SR * .16))
    ir /= np.sqrt(np.sum(ir * ir))
    for ch in range(2):
        reverb = np.fft.irfft(np.fft.rfft(buf[:, ch]) * np.fft.rfft(ir, len(buf)), len(buf))
        wet[:, ch] += reverb * .16
    mix = buf + wet

    # Gentle mastering: remove DC, soft-limit, normalize with headroom.
    mix -= mix.mean(axis=0)
    mix = np.tanh(1.15 * mix)
    peak = np.max(np.abs(mix))
    mix *= .84 / peak
    return mix


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    for track in TRACKS:
        mix = render(track)
        wav = OUT / f"{track['name']}.wav"
        ogg = OUT / f"{track['name']}.ogg"
        wavfile.write(wav, SR, (mix * 32767).astype(np.int16))
        subprocess.run([
            "ffmpeg", "-y", "-v", "error", "-i", str(wav),
            "-c:a", "libvorbis", "-q:a", "5", str(ogg),
        ], check=True)
        wav.unlink()
        print(track["name"], f"{len(mix)/SR:.2f}s", f"{ogg.stat().st_size/1024:.0f} KiB")


if __name__ == "__main__":
    main()
