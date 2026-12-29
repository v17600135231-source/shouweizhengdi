"""Bake punchy, layered military/sci-fi mono sound effects for all 32 cues.
Requires Python 3, NumPy and FFmpeg with libmp3lame."""
from pathlib import Path
import subprocess
import sys
import numpy as np

out = Path(__file__).resolve().parents[1] / 'public' / 'sfx'
out.mkdir(parents=True, exist_ok=True)
RATE = 32000
TAU = 2.0 * np.pi
rng = np.random.default_rng(20261226)
buf = np.zeros(RATE * 3, dtype=np.float64)


def env_exp(t, dur, attack=0.002, decay=5.0, release=0.025):
    u = np.clip(t / max(dur, 1e-5), 0.0, 1.0)
    a = np.minimum(t / max(attack, 1e-5), 1.0) ** 0.7
    r = np.clip((dur - t) / max(release, 1e-5), 0.0, 1.0) ** 1.4
    return a * np.exp(-u * decay) * r


def band_noise(n, lo, hi, seed=None):
    g = np.random.default_rng(seed) if seed is not None else rng
    x = g.normal(size=n)
    f = np.fft.rfftfreq(n, 1.0 / RATE)
    lo_m = 1.0 - np.exp(-((f / max(lo, 1.0)) ** 2.4))
    hi_m = np.exp(-((f / max(hi, lo + 10.0)) ** 2.2))
    m = lo_m * hi_m
    y = np.fft.irfft(np.fft.rfft(x) * m, n=n)
    return y / (np.std(y) + 1e-8)


def add(at, sig, gain=1.0):
    start = int(round(at * RATE))
    if start < 0:
        sig = sig[-start:]
        start = 0
    end = min(len(buf), start + len(sig))
    if end > start:
        buf[start:end] += sig[: end - start] * gain


def sweep(at, dur, f0, f1=None, gain=1.0, decay=5.0, attack=0.002,
          harmonics=((1.0, 1.0),), drive=0.0, fm_hz=0.0, fm_amt=0.0, pulse_hz=0.0):
    n = max(1, int(round(dur * RATE)))
    t = np.arange(n) / RATE
    u = t / max(dur, 1e-5)
    freq = np.full(n, float(f0)) if f1 is None else f0 * (f1 / f0) ** (u ** 0.78)
    phase = np.cumsum(freq * TAU / RATE)
    if fm_hz > 0 and fm_amt > 0:
        phase = phase + fm_amt * np.sin(TAU * fm_hz * t) * np.exp(-u * 3.0)
    y = np.zeros(n)
    for mult, amp in harmonics:
        y += amp * np.sin(phase * mult)
    if drive > 0:
        y = np.tanh(y * (1.0 + drive)) / np.tanh(1.0 + drive)
    e = env_exp(t, dur, attack, decay, min(0.035, dur * 0.25))
    if pulse_hz > 0:
        e *= 0.68 + 0.32 * np.cos(TAU * pulse_hz * t)
    add(at, y * e, gain)


def noise_burst(at, dur, lo, hi, gain=1.0, decay=6.0, attack=0.001, pulse_hz=0.0, drive=0.0):
    n = max(1, int(round(dur * RATE)))
    t = np.arange(n) / RATE
    y = band_noise(n, lo, hi)
    if drive > 0:
        y = np.tanh(y * (1.0 + drive)) / np.tanh(1.0 + drive)
    e = env_exp(t, dur, attack, decay, min(0.04, dur * 0.25))
    if pulse_hz > 0:
        e *= 0.62 + 0.38 * np.cos(TAU * pulse_hz * t)
    add(at, y * e, gain)


def swept_noise(at, dur, f0, f1, bw, gain=1.0, decay=2.5, attack=0.01):
    """Bandpass noise whose center frequency glides from f0 to f1 via short-time blocks."""
    n = max(1, int(round(dur * RATE)))
    t = np.arange(n) / RATE
    u = t / max(dur, 1e-5)
    raw = rng.normal(size=n)
    # Mix 4 overlapping resonant bands interpolated along u for smooth whoosh
    y = np.zeros(n)
    steps = 5
    for k in range(steps):
        c = k / (steps - 1)
        fc = f0 * (f1 / f0) ** c
        w = np.exp(-0.5 * ((u - c) / 0.34) ** 2)
        y += w * band_noise(n, max(40.0, fc - bw * 0.5), fc + bw * 0.6)
    y /= np.std(y) + 1e-8
    e = env_exp(t, dur, attack, decay, min(0.05, dur * 0.25))
    add(at, y * e, gain)


def brass_note(at, dur, hz, gain=0.6, vibrato=0.003):
    """Warm heroic 3-player brass ensemble with lip-scoop attack and cinema rolloff."""
    n = max(1, int(round(dur * RATE)))
    t = np.arange(n) / RATE
    scoop = 1.0 - 0.014 * np.exp(-t / 0.028)
    y = np.zeros(n)
    for idx, detune in enumerate((-0.0032, 0.0, 0.0034)):
        vib = 1.0 + vibrato * np.sin(TAU * (4.8 + idx * 0.35) * t + idx * 1.7) * np.minimum(t / 0.16, 1.0)
        phase = np.cumsum(hz * (1.0 + detune) * vib * scoop * TAU / RATE)
        voice = np.zeros(n)
        for h in range(1, 11):
            f = hz * h
            if f > 6400:
                break
            formant = 1.0 + 1.25 * np.exp(-0.5 * ((f - 520) / 220) ** 2) + 0.55 * np.exp(-0.5 * ((f - 1350) / 380) ** 2)
            amp = formant * np.exp(-f / 2100) / (h ** 0.88)
            bloom = np.minimum(1.0, (t / (0.022 + 0.010 * h)) ** 0.9)
            voice += amp * bloom * np.sin(phase * h + idx * 2.1 + h * 0.9)
        y += voice
    y /= np.sqrt(np.mean(y * y) + 1e-9)
    y = np.tanh(y * 1.15) / np.tanh(1.15)
    e = np.minimum(t / 0.038, 1.0) ** 0.9 * np.exp(-t / max(dur * 0.95, 0.14)) * np.clip((dur - t) / 0.07, 0.0, 1.0) ** 1.6
    add(at, y * e, gain)
    noise_burst(at, min(0.11, dur * 0.35), 550, 2200, gain * 0.06, decay=5.5, attack=0.016)


def bell_chime(at, dur, hz, gain=0.55):
    """Warm crystalline HUD / metallic chime without 8-bit square buzz."""
    harmonics = ((1.0, 1.0), (2.0, 0.34), (2.998, 0.14), (4.01, 0.06))
    sweep(at, dur, hz, hz * 0.998, gain=gain, decay=4.8, attack=0.003, harmonics=harmonics)
    sweep(at, dur * 0.35, hz * 5.4, hz * 5.2, gain=gain * 0.09, decay=11.0, attack=0.001)


def mech_latch(at, scale=1.0, gain=0.75):
    """Crisp armored metal latch / hydraulic lock click."""
    noise_burst(at, 0.032, 1800 * scale, 7200, gain=0.52 * gain, decay=11.0, attack=0.0006)
    sweep(at, 0.065, 340 * scale, 145 * scale, gain=0.62 * gain, decay=8.5, attack=0.0008,
          harmonics=((1.0, 1.0), (2.38, 0.38), (4.12, 0.16)), drive=0.6)
    sweep(at + 0.006, 0.055, 1650 * scale, 1380 * scale, gain=0.22 * gain, decay=10.0, attack=0.001)


def war_drum(at, pitch=62.0, gain=1.0, dur=0.55):
    """Deep cinematic taiko/war drum hit with leather snap."""
    sweep(at, dur, pitch * 1.48, pitch * 0.68, gain=gain, decay=5.8, attack=0.0015,
          harmonics=((1.0, 1.0), (1.58, 0.42), (2.14, 0.18)), drive=0.9)
    noise_burst(at, 0.045, 700, 4200, gain=gain * 0.55, decay=12.0, attack=0.0005)
    noise_burst(at + 0.004, dur * 0.6, 80, 520, gain=gain * 0.36, decay=7.0, attack=0.002)


def add_room(sig, wet=0.14, decay_s=0.18):
    """Short metallic/battlefield early-reflection room tail for cohesion."""
    if wet <= 0:
        return sig
    n_ir = int(RATE * min(0.45, decay_s * 2.5))
    t = np.arange(n_ir) / RATE
    ir = band_noise(n_ir, 220, 5200, seed=9137) * np.exp(-t / decay_s) * np.minimum(t / 0.008, 1.0)
    # Add 3 distinct early reflections
    for delay_ms, amp in ((11, 0.55), (23, 0.38), (37, 0.24)):
        idx = int(RATE * delay_ms / 1000)
        if idx < n_ir:
            ir[idx] += amp
    ir /= np.linalg.norm(ir) + 1e-8
    m = len(sig) + n_ir - 1
    n_fft = 1 << (m - 1).bit_length()
    rev = np.fft.irfft(np.fft.rfft(sig, n_fft) * np.fft.rfft(ir, n_fft), n_fft)[:m]
    out_sig = np.zeros(m)
    out_sig[: len(sig)] += sig
    out_sig += rev * wet
    return out_sig


def save(name, room_wet=0.12, room_decay=0.16, peak=0.86, drive=1.15):
    if '--defenses' in sys.argv and name not in {'laser', 'electric', 'plasma'}:
        buf.fill(0)
        return
    nz = np.flatnonzero(np.abs(buf) > 0.0002)
    if not len(nz):
        raise RuntimeError(f'Empty sound buffer for {name}')
    s = buf[: nz[-1] + int(RATE * 0.015)].copy()
    if room_wet > 0:
        s = add_room(s, room_wet, room_decay)
    # Trim silent tail after reverb
    nz2 = np.flatnonzero(np.abs(s) > 0.00035)
    if len(nz2):
        s = s[: min(len(s), nz2[-1] + int(RATE * 0.012))]
    # Gentle fade-out on last 6ms to guarantee zero click
    fade = min(len(s), int(RATE * 0.006))
    if fade > 1:
        s[-fade:] *= np.linspace(1.0, 0.0, fade)
    # Warm soft-clipping mastering limiter
    s = np.tanh(s * drive)
    s *= peak / (np.max(np.abs(s)) + 1e-8)
    subprocess.run(
        ['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(RATE), '-ac', '1', '-i', '-',
         '-map_metadata', '-1', '-codec:a', 'libmp3lame', '-b:a', '80k', str(out / f'{name}.mp3')],
        input=s.astype('<f4').tobytes(),
        check=True,
    )
    buf.fill(0)


# ======================== 1. TACTICAL UI CUES ========================
# tap: crisp polymer/tactical micro-switch click (no harsh ring)
noise_burst(0.0, 0.014, 2400, 9500, gain=0.65, decay=15.0, attack=0.0004)
sweep(0.0, 0.036, 1180, 420, gain=0.58, decay=12.0, attack=0.0005, harmonics=((1.0, 1.0), (2.1, 0.25)))
sweep(0.0, 0.025, 290, 150, gain=0.45, decay=11.0, attack=0.0005)
save('tap', room_wet=0.03, peak=0.76)

# select: tactile armored HUD lock + warm glass dyad
mech_latch(0.0, scale=1.25, gain=0.42)
bell_chime(0.008, 0.14, 659.25, gain=0.48)  # E5
bell_chime(0.048, 0.18, 987.77, gain=0.52)  # B5
save('select', room_wet=0.10, room_decay=0.12, peak=0.80)

# deny: damped hydraulic block double-thud (clear, non-piercing)
for t0, f in ((0.0, 215), (0.095, 168)):
    sweep(t0, 0.105, f, f * 0.72, gain=0.72, decay=7.5, attack=0.002,
          harmonics=((1.0, 1.0), (1.5, 0.35), (2.0, 0.16)), drive=0.8)
    noise_burst(t0, 0.035, 320, 1400, gain=0.28, decay=10.0, attack=0.001)
save('deny', room_wet=0.06, peak=0.82)

# coin: metallic gold clink + shimmering sparkle
noise_burst(0.0, 0.016, 4500, 12000, gain=0.42, decay=14.0, attack=0.0004)
bell_chime(0.0, 0.18, 1567.98, gain=0.48)    # G6
bell_chime(0.042, 0.24, 2093.00, gain=0.58)  # C7
sweep(0.042, 0.14, 4186.0, 4160.0, gain=0.14, decay=9.0, attack=0.002)
save('coin', room_wet=0.14, room_decay=0.15, peak=0.80)

# order: crisp military command confirmation
noise_burst(0.0, 0.022, 1600, 5200, gain=0.22, decay=9.0, attack=0.001)
bell_chime(0.01, 0.11, 783.99, gain=0.52)    # G5
bell_chime(0.072, 0.17, 1174.66, gain=0.58)  # D6
save('order', room_wet=0.10, room_decay=0.12, peak=0.80)

# radio: filtered tactical squelch + crisp roger chirp
noise_burst(0.0, 0.055, 1300, 3400, gain=0.34, decay=6.5, attack=0.003, pulse_hz=35)
sweep(0.032, 0.075, 1180, 1180, gain=0.44, decay=5.5, attack=0.003, harmonics=((1.0, 1.0), (2.0, 0.14)))
sweep(0.105, 0.11, 1480, 1480, gain=0.46, decay=6.5, attack=0.003, harmonics=((1.0, 1.0), (2.0, 0.12)))
noise_burst(0.18, 0.045, 1400, 3600, gain=0.24, decay=9.0, attack=0.002)
save('radio', room_wet=0.05, peak=0.78)

# radar: clean resonant sonar/radar ping + subtle bounce
sweep(0.0, 0.26, 1568, 1556, gain=0.56, decay=6.0, attack=0.004, harmonics=((1.0, 1.0), (2.0, 0.12)))
sweep(0.19, 0.24, 1568, 1554, gain=0.24, decay=6.5, attack=0.005, harmonics=((1.0, 1.0), (2.0, 0.08)))
noise_burst(0.0, 0.09, 1200, 3200, gain=0.12, decay=8.0, attack=0.005)
save('radar', room_wet=0.18, room_decay=0.22, peak=0.78)


# ======================== 2. WEAPON & IMPACT BUS ========================
# rifle: snappy supersonic crack + tight chest punch + bolt clack
noise_burst(0.0, 0.028, 1800, 11500, gain=1.05, decay=12.5, attack=0.0003, drive=0.9)
sweep(0.0, 0.088, 255, 68, gain=0.95, decay=9.2, attack=0.0005, harmonics=((1.0, 1.0), (2.0, 0.35)), drive=1.1)
noise_burst(0.003, 0.14, 240, 2600, gain=0.72, decay=7.5, attack=0.001, drive=0.5)
mech_latch(0.036, scale=1.45, gain=0.26)
save('rifle', room_wet=0.11, room_decay=0.11, peak=0.88, drive=1.3)

# machine: 3-round rapid LMG/autocannon burst (tight, rhythmic, distinct from rifle)
for i, (t0, pitch) in enumerate(((0.0, 1.0), (0.068, 0.96), (0.136, 1.04))):
    noise_burst(t0, 0.024, 2000, 11000, gain=0.92, decay=13.0, attack=0.0003, drive=0.85)
    sweep(t0, 0.068, 275 * pitch, 78 * pitch, gain=0.84, decay=10.5, attack=0.0004,
          harmonics=((1.0, 1.0), (2.0, 0.32)), drive=1.0)
    noise_burst(t0 + 0.003, 0.085, 320, 2800, gain=0.54, decay=8.8, attack=0.001)
    mech_latch(t0 + 0.024, scale=1.6 * pitch, gain=0.20)
save('machine', room_wet=0.10, room_decay=0.10, peak=0.86, drive=1.25)

# sniper: heavy anti-materiel whip-crack + deep boom + canyon tail
noise_burst(0.0, 0.036, 2200, 13000, gain=1.25, decay=11.0, attack=0.00025, drive=1.2)
sweep(0.0, 0.24, 220, 44, gain=1.15, decay=6.0, attack=0.0006, harmonics=((1.0, 1.0), (2.0, 0.42), (3.0, 0.16)), drive=1.3)
noise_burst(0.004, 0.38, 160, 3200, gain=0.82, decay=5.2, attack=0.001, drive=0.6)
noise_burst(0.09, 0.36, 240, 1400, gain=0.34, decay=4.2, attack=0.015)
mech_latch(0.14, scale=0.88, gain=0.28)
save('sniper', room_wet=0.22, room_decay=0.24, peak=0.90, drive=1.35)

# cannon: heavy tank/howitzer main gun BOOM
noise_burst(0.0, 0.042, 900, 6800, gain=0.98, decay=9.5, attack=0.0004, drive=1.1)
sweep(0.0, 0.34, 152, 34, gain=1.35, decay=4.6, attack=0.0008, harmonics=((1.0, 1.0), (1.98, 0.45), (3.02, 0.2)), drive=1.5)
noise_burst(0.004, 0.52, 55, 1100, gain=1.05, decay=4.4, attack=0.002, drive=0.8)
mech_latch(0.012, scale=0.62, gain=0.45)
save('cannon', room_wet=0.20, room_decay=0.24, peak=0.92, drive=1.45)

# rocket: igniter pop + surging jet/missile whoosh
sweep(0.0, 0.09, 260, 72, gain=0.78, decay=7.5, attack=0.001, drive=0.8)
noise_burst(0.0, 0.06, 1200, 6500, gain=0.62, decay=9.0, attack=0.001)
swept_noise(0.01, 0.52, 480, 2600, bw=950, gain=0.85, decay=2.4, attack=0.025)
noise_burst(0.02, 0.48, 95, 520, gain=0.68, decay=3.0, attack=0.02, pulse_hz=28)
save('rocket', room_wet=0.14, room_decay=0.18, peak=0.86, drive=1.2)

# blast: cinematic deep explosion with sub-drop + roaring fire + debris crackle
noise_burst(0.0, 0.05, 1200, 9500, gain=1.2, decay=9.0, attack=0.0003, drive=1.3)
sweep(0.0, 0.58, 128, 26, gain=1.45, decay=3.6, attack=0.001, harmonics=((1.0, 1.0), (1.8, 0.4), (2.7, 0.22)), drive=1.6)
noise_burst(0.005, 0.78, 45, 780, gain=1.18, decay=3.3, attack=0.003, drive=0.9)
noise_burst(0.03, 0.65, 650, 3800, gain=0.55, decay=4.5, attack=0.01)
for dt_c in (0.11, 0.19, 0.29, 0.41):
    noise_burst(dt_c, 0.065, 1600, 6200, gain=0.22, decay=9.0, attack=0.002)
save('blast', room_wet=0.22, room_decay=0.26, peak=0.94, drive=1.5)

# laser: high-energy sci-fi pulse beam
noise_burst(0.0, 0.022, 3200, 11500, gain=0.55, decay=11.0, attack=0.0004)
sweep(0.0, 0.19, 2450, 340, gain=0.82, decay=5.8, attack=0.001,
      harmonics=((1.0, 1.0), (2.0, 0.42), (3.0, 0.18)), fm_hz=110, fm_amt=2.4, drive=0.9)
sweep(0.005, 0.14, 340, 95, gain=0.62, decay=6.5, attack=0.001, drive=0.7)
save('laser', room_wet=0.12, room_decay=0.12, peak=0.84, drive=1.2)

# electric: violent railgun / Tesla arc crackle + electromagnetic coil thump
sweep(0.0, 0.18, 520, 76, gain=0.92, decay=6.0, attack=0.0008,
      harmonics=((1.0, 1.0), (2.5, 0.45), (4.2, 0.2)), drive=1.2)
for t0, hi in ((0.0, 12500), (0.038, 10800), (0.088, 9500)):
    noise_burst(t0, 0.075, 2600, hi, gain=0.88, decay=8.8, attack=0.0004, pulse_hz=95, drive=1.0)
    sweep(t0, 0.09, 1380, 210, gain=0.45, decay=7.5, attack=0.0005, fm_hz=180, fm_amt=3.8, drive=0.9)
save('electric', room_wet=0.13, room_decay=0.14, peak=0.88, drive=1.3)

# plasma: superheated magnetic plasma bolt + thermal sizzle
sweep(0.0, 0.34, 460, 62, gain=1.05, decay=4.2, attack=0.002,
      harmonics=((1.0, 1.0), (1.5, 0.52), (2.0, 0.38), (3.1, 0.2)), fm_hz=64, fm_amt=3.2, drive=1.4)
sweep(0.01, 0.38, 148, 42, gain=0.98, decay=3.6, attack=0.004, drive=1.1)
swept_noise(0.0, 0.32, 2400, 680, bw=1100, gain=0.68, decay=4.5, attack=0.003)
save('plasma', room_wet=0.16, room_decay=0.18, peak=0.90, drive=1.35)

# flame: pressurized napalm ignition whoosh + roaring billowing jet
sweep(0.0, 0.09, 175, 58, gain=0.72, decay=6.5, attack=0.003, drive=0.9)
swept_noise(0.0, 0.44, 1500, 380, bw=950, gain=1.02, decay=2.4, attack=0.014)
noise_burst(0.01, 0.42, 120, 620, gain=0.82, decay=2.7, attack=0.02, pulse_hz=19, drive=0.8)
noise_burst(0.03, 0.36, 1800, 6200, gain=0.38, decay=4.2, attack=0.015, pulse_hz=42)
save('flame', room_wet=0.14, room_decay=0.16, peak=0.88, drive=1.25)

# gatling: blistering 5-round rotary autocannon "BRRRT!" + barrel spin
sweep(0.0, 0.24, 340, 290, gain=0.22, decay=2.2, attack=0.01, harmonics=((1.0, 1.0), (2.0, 0.4)), pulse_hz=26)
for i in range(5):
    t0 = i * 0.041
    pitch = 1.0 + (i % 3 - 1) * 0.04
    noise_burst(t0, 0.018, 2200, 11800, gain=0.95, decay=14.0, attack=0.00025, drive=1.0)
    sweep(t0, 0.046, 310 * pitch, 82 * pitch, gain=0.88, decay=11.5, attack=0.0003,
          harmonics=((1.0, 1.0), (2.0, 0.36)), drive=1.15)
    noise_burst(t0 + 0.002, 0.055, 380, 3200, gain=0.48, decay=9.5, attack=0.0008)
save('gatling', room_wet=0.10, room_decay=0.10, peak=0.88, drive=1.35)

# mortar: iconic hollow metallic "THOOMP!" tube launch + propellant puff
sweep(0.0, 0.22, 245, 76, gain=1.15, decay=5.8, attack=0.001,
      harmonics=((1.0, 1.0), (1.62, 0.42), (2.48, 0.18)), drive=1.0)
sweep(0.004, 0.16, 420, 290, gain=0.44, decay=7.5, attack=0.002, harmonics=((1.0, 1.0), (2.0, 0.22)))
noise_burst(0.0, 0.16, 180, 1450, gain=0.72, decay=6.2, attack=0.002)
noise_burst(0.0, 0.032, 1200, 5400, gain=0.45, decay=11.0, attack=0.0006)
save('mortar', room_wet=0.18, room_decay=0.20, peak=0.88, drive=1.25)

# flak: punchy twin 40mm anti-air autocannon double-bark "BAP-BAP!"
for i, t0 in enumerate((0.0, 0.082)):
    p = 1.0 if i == 0 else 1.06
    noise_burst(t0, 0.032, 1500, 9500, gain=1.05, decay=11.5, attack=0.0003, drive=1.1)
    sweep(t0, 0.135, 195 * p, 52 * p, gain=1.12, decay=7.4, attack=0.0005,
          harmonics=((1.0, 1.0), (2.0, 0.42), (3.0, 0.16)), drive=1.35)
    noise_burst(t0 + 0.003, 0.17, 140, 1900, gain=0.75, decay=6.8, attack=0.001)
    mech_latch(t0 + 0.028, scale=0.95 * p, gain=0.35)
save('flak', room_wet=0.14, room_decay=0.16, peak=0.90, drive=1.35)

# bomb: falling aerial bomb drop whistle + air rush
mech_latch(0.0, scale=0.85, gain=0.45)
sweep(0.015, 0.34, 1320, 320, gain=0.58, decay=2.2, attack=0.02,
      harmonics=((1.0, 1.0), (2.0, 0.18)), drive=0.4)
swept_noise(0.01, 0.35, 2200, 480, bw=750, gain=0.55, decay=2.4, attack=0.015)
save('bomb', room_wet=0.16, room_decay=0.18, peak=0.84, drive=1.15)

# orbital: sky-splitting orbital beam strike / quantum thunder
sweep(0.0, 0.11, 1850, 920, gain=0.52, decay=6.5, attack=0.003, harmonics=((1.0, 1.0), (2.0, 0.35)))
sweep(0.04, 0.62, 168, 28, gain=1.42, decay=3.0, attack=0.006,
      harmonics=((1.0, 1.0), (1.5, 0.48), (2.0, 0.38), (3.0, 0.22)), fm_hz=58, fm_amt=2.8, drive=1.6)
swept_noise(0.03, 0.58, 3600, 360, bw=1400, gain=0.92, decay=3.2, attack=0.008)
noise_burst(0.04, 0.55, 55, 640, gain=0.96, decay=3.4, attack=0.005, drive=1.0)
save('orbital', room_wet=0.26, room_decay=0.30, peak=0.94, drive=1.45)

# beast: visceral feral claw slash + guttural beast impact roar
noise_burst(0.0, 0.045, 1600, 8800, gain=0.85, decay=9.5, attack=0.0005, drive=1.0)
sweep(0.0, 0.30, 195, 64, gain=1.10, decay=4.6, attack=0.006,
      harmonics=((1.0, 1.0), (1.52, 0.58), (2.04, 0.42), (3.12, 0.24)), fm_hz=44, fm_amt=3.6, drive=1.55)
swept_noise(0.01, 0.28, 1200, 320, bw=680, gain=0.78, decay=4.4, attack=0.008)
save('beast', room_wet=0.16, room_decay=0.18, peak=0.88, drive=1.35)


# ======================== 3. BASE, CONSTRUCTION & VEHICLES ========================
# build: heavy steel drop + hydraulic twin-lock + foundation thump
noise_burst(0.0, 0.16, 900, 4200, gain=0.32, decay=3.5, attack=0.015, pulse_hz=28)
sweep(0.0, 0.22, 85, 195, gain=0.38, decay=2.8, attack=0.025, harmonics=((1.0, 1.0), (2.0, 0.4)), drive=0.6)
mech_latch(0.055, scale=0.85, gain=0.72)
mech_latch(0.165, scale=1.08, gain=0.78)
sweep(0.24, 0.28, 142, 42, gain=1.15, decay=5.8, attack=0.001, harmonics=((1.0, 1.0), (2.0, 0.3)), drive=1.1)
noise_burst(0.24, 0.18, 180, 1600, gain=0.48, decay=6.5, attack=0.002)
save('build', room_wet=0.16, room_decay=0.18, peak=0.88, drive=1.25)

# deploy: armored portal hatch + squad boot/gear latch
mech_latch(0.0, scale=1.15, gain=0.76)
swept_noise(0.02, 0.20, 900, 2600, bw=800, gain=0.35, decay=4.5, attack=0.01)
mech_latch(0.13, scale=1.35, gain=0.72)
sweep(0.16, 0.18, 195, 78, gain=0.75, decay=6.5, attack=0.002, drive=0.7)
save('deploy', room_wet=0.12, room_decay=0.14, peak=0.84, drive=1.15)

# move: heavy servo relocate + clamp settle
sweep(0.0, 0.24, 115, 240, gain=0.45, decay=2.5, attack=0.02, harmonics=((1.0, 1.0), (2.0, 0.35)), pulse_hz=22)
mech_latch(0.04, scale=0.95, gain=0.65)
mech_latch(0.19, scale=0.80, gain=0.75)
sweep(0.21, 0.22, 130, 48, gain=0.90, decay=6.0, attack=0.002, drive=0.9)
save('move', room_wet=0.14, room_decay=0.16, peak=0.84, drive=1.15)

# repair: welding arc crackle + wrench zip + warm restorative chime
for t0, s in ((0.0, 1.35), (0.09, 1.55), (0.18, 1.75)):
    mech_latch(t0, scale=s, gain=0.52)
    noise_burst(t0 + 0.01, 0.065, 2400, 8800, gain=0.38, decay=7.5, attack=0.001, pulse_hz=72)
bell_chime(0.21, 0.24, 880.0, gain=0.42)
bell_chime(0.27, 0.28, 1318.5, gain=0.46)
save('repair', room_wet=0.14, room_decay=0.16, peak=0.84, drive=1.15)

# engine: heavy diesel/armored turbine start + throaty rev
mech_latch(0.0, scale=0.72, gain=0.58)
sweep(0.02, 0.72, 48, 118, gain=0.85, decay=1.9, attack=0.09,
      harmonics=((1.0, 1.0), (2.0, 0.65), (3.0, 0.42), (4.0, 0.24), (5.0, 0.14)), pulse_hz=22, drive=1.35)
noise_burst(0.04, 0.68, 90, 680, gain=0.48, decay=2.1, attack=0.11, pulse_hz=22)
save('engine', room_wet=0.12, room_decay=0.15, peak=0.86, drive=1.3)

# takeoff: jet turbine spool-up + roaring afterburner wash
mech_latch(0.0, scale=0.95, gain=0.45)
sweep(0.02, 0.92, 240, 1320, gain=0.52, decay=1.6, attack=0.18,
      harmonics=((1.0, 1.0), (2.0, 0.45), (3.0, 0.22)), drive=0.5)
swept_noise(0.05, 0.95, 320, 3400, bw=1400, gain=0.86, decay=1.5, attack=0.20)
noise_burst(0.10, 0.85, 80, 460, gain=0.62, decay=1.8, attack=0.22)
save('takeoff', room_wet=0.18, room_decay=0.22, peak=0.86, drive=1.2)

# power: reactor charge-up swell + clean harmonic lock
mech_latch(0.0, scale=0.85, gain=0.45)
sweep(0.02, 0.54, 88, 294, gain=0.72, decay=1.9, attack=0.12,
      harmonics=((1.0, 1.0), (2.0, 0.48), (3.0, 0.24), (4.0, 0.12)), drive=0.7)
bell_chime(0.32, 0.34, 587.33, gain=0.48)
bell_chime(0.38, 0.38, 880.00, gain=0.44)
save('power', room_wet=0.16, room_decay=0.20, peak=0.84, drive=1.15)

# collapse: structural metal shear + heavy rubble impact + debris
sweep(0.0, 0.48, 118, 28, gain=1.25, decay=3.2, attack=0.004, harmonics=((1.0, 1.0), (1.7, 0.45), (2.6, 0.25)), drive=1.5)
noise_burst(0.0, 0.95, 50, 920, gain=1.08, decay=2.8, attack=0.006, drive=0.9)
swept_noise(0.02, 0.72, 1800, 320, bw=900, gain=0.65, decay=3.0, attack=0.01)
for i in range(9):
    t0 = 0.08 + i * 0.082
    mech_latch(t0, scale=0.55 + (i % 4) * 0.24, gain=0.48 * (1.0 - i * 0.08))
save('collapse', room_wet=0.22, room_decay=0.28, peak=0.92, drive=1.4)

# upgrade: crisp hydraulic latch + uplifting heroic brass/bell arpeggio
mech_latch(0.0, scale=1.05, gain=0.62)
for j, hz in enumerate((392.0, 587.33, 783.99, 1174.66)):  # G4 D5 G5 D6
    bell_chime(0.03 + j * 0.072, 0.34, hz, gain=0.46)
brass_note(0.10, 0.44, 293.66, gain=0.42)  # D4 warmth underneath
save('upgrade', room_wet=0.18, room_decay=0.22, peak=0.86, drive=1.15)

# tech: futuristic blueprint resonance shimmer
swept_noise(0.0, 0.28, 1200, 4800, bw=1400, gain=0.22, decay=4.5, attack=0.02)
for j, hz in enumerate((587.33, 880.00, 1174.66, 1760.00)):  # D5 A5 D6 A6
    bell_chime(j * 0.055, 0.36, hz, gain=0.46)
save('tech', room_wet=0.22, room_decay=0.26, peak=0.84, drive=1.1)

# transform: epic core fortress multi-stage mechanical transformation
for t0, f in ((0.0, 0.68), (0.08, 1.12), (0.31, 0.74), (0.46, 0.94),
              (0.68, 0.66), (0.90, 0.98), (1.10, 0.76), (1.22, 1.10), (1.33, 0.56)):
    mech_latch(t0, scale=f, gain=0.72)
    sweep(t0, 0.14, 165 * f, 44, gain=0.58, decay=5.5, attack=0.002, drive=0.9)
for t0, d, a, b in ((0.03, 0.38, 560, 118), (0.30, 0.52, 98, 520), (0.72, 0.44, 680, 125), (0.96, 0.34, 165, 760)):
    sweep(t0, d, a, b, gain=0.34, decay=1.4, attack=0.04, harmonics=((1.0, 1.0), (2.0, 0.42)), pulse_hz=36, drive=0.7)
    swept_noise(t0, d, a * 1.4, b * 1.4, bw=700, gain=0.32, decay=1.8, attack=0.03)
sweep(1.28, 0.38, 138, 34, gain=1.35, decay=4.4, attack=0.002, harmonics=((1.0, 1.0), (2.0, 0.4)), drive=1.5)
noise_burst(1.28, 0.28, 160, 1400, gain=0.68, decay=5.2, attack=0.002)
brass_note(1.29, 0.42, 293.66, gain=0.46)
save('transform', room_wet=0.20, room_decay=0.24, peak=0.90, drive=1.3)


# ======================== 4. BATTLE STINGERS (HEROIC WAR-HORN & DRUM) ========================
# wave: stirring war drum + heroic war-horn call (D3 -> A3 -> D4)
war_drum(0.0, pitch=58.0, gain=1.05, dur=0.45)
war_drum(0.14, pitch=74.0, gain=0.78, dur=0.38)
war_drum(0.28, pitch=54.0, gain=1.18, dur=0.55)
brass_note(0.02, 0.22, 293.66, gain=0.58)   # D4
brass_note(0.15, 0.22, 440.00, gain=0.62)   # A4
brass_note(0.28, 0.52, 587.33, gain=0.76)   # D5
brass_note(0.28, 0.52, 293.66, gain=0.48)   # D4 octave power
save('wave', room_wet=0.24, room_decay=0.28, peak=0.90, drive=1.2)

# alert: tense tactical battlefield klaxon (urgent dual pulse, warm brassy core)
for t0 in (0.0, 0.24):
    sweep(t0, 0.19, 622.25, 587.33, gain=0.58, decay=2.6, attack=0.012,
          harmonics=((1.0, 1.0), (2.0, 0.45), (3.0, 0.22)), drive=0.9)
    sweep(t0, 0.19, 466.16, 440.00, gain=0.46, decay=2.6, attack=0.012,
          harmonics=((1.0, 1.0), (2.0, 0.38)), drive=0.8)
    war_drum(t0, pitch=66.0, gain=0.55, dur=0.22)
save('alert', room_wet=0.18, room_decay=0.20, peak=0.86, drive=1.2)

# warning: BOSS STAGE RED ALERT! Massive sub-impact + low brass BRAAAM + 3 urgent military battleship klaxons
war_drum(0.0, pitch=44.0, gain=1.40, dur=0.95)
sweep(0.0, 0.85, 118, 30, gain=1.25, decay=2.8, attack=0.004, harmonics=((1.0, 1.0), (2.0, 0.55)), drive=1.6)
brass_note(0.02, 1.55, 73.42, gain=0.95, vibrato=0.001)   # D2 colossal boss BRAAAM
brass_note(0.02, 1.55, 146.83, gain=0.82, vibrato=0.002)  # D3
brass_note(0.04, 1.50, 155.56, gain=0.48, vibrato=0.002)  # Eb3 dark tension
# Three unmistakable war-room red-alert klaxon sweeps synced with pounding war drums
for k, t0 in enumerate((0.08, 0.58, 1.08)):
    # Rising-then-falling armored battleship siren klaxon
    sweep(t0, 0.22, 440.0, 740.0, gain=0.58, decay=1.3, attack=0.025,
          harmonics=((1.0, 1.0), (2.0, 0.52), (3.0, 0.24)), drive=1.15)
    sweep(t0 + 0.20, 0.24, 740.0, 493.88, gain=0.52, decay=2.4, attack=0.015,
          harmonics=((1.0, 1.0), (2.0, 0.45), (3.0, 0.18)), drive=1.05)
    sweep(t0, 0.42, 311.13, 329.63, gain=0.30, decay=2.0, attack=0.02,
          harmonics=((1.0, 1.0), (2.0, 0.35)), drive=0.8)  # dissonant klaxon harmony
    noise_burst(t0, 0.08, 1400, 4200, gain=0.16, decay=6.0, attack=0.005)
    if k > 0:
        war_drum(t0, pitch=54.0 + k * 4.0, gain=0.92, dur=0.40)
save('warning', room_wet=0.28, room_decay=0.36, peak=0.94, drive=1.35)

# victory: triumphant heroic war-horn + taiko fanfare (A4 -> D5 -> F#5 -> A5 + D major chord)
war_drum(0.0, pitch=64.0, gain=0.85, dur=0.35)
war_drum(0.11, pitch=76.0, gain=0.72, dur=0.30)
war_drum(0.22, pitch=84.0, gain=0.80, dur=0.30)
war_drum(0.34, pitch=56.0, gain=1.25, dur=0.75)
brass_note(0.00, 0.16, 440.00, gain=0.55)  # A4
brass_note(0.12, 0.16, 587.33, gain=0.62)  # D5
brass_note(0.23, 0.16, 739.99, gain=0.66)  # F#5
# Big triumphant final chord (D4 + F#4 + A4 + D5 + A5)
brass_note(0.35, 0.85, 293.66, gain=0.62)
brass_note(0.35, 0.85, 369.99, gain=0.52)
brass_note(0.35, 0.85, 440.00, gain=0.58)
brass_note(0.35, 0.85, 587.33, gain=0.72)
bell_chime(0.35, 0.72, 1174.66, gain=0.38)
save('victory', room_wet=0.28, room_decay=0.34, peak=0.92, drive=1.2)

# defeat: solemn muted war-drum + descending D-minor horn motif (D4 -> C4 -> Bb3 -> A3)
war_drum(0.0, pitch=52.0, gain=1.10, dur=0.65)
war_drum(0.46, pitch=46.0, gain=0.95, dur=0.75)
brass_note(0.00, 0.24, 293.66, gain=0.60)  # D4
brass_note(0.21, 0.24, 261.63, gain=0.58)  # C4
brass_note(0.42, 0.28, 233.08, gain=0.62)  # Bb3
brass_note(0.64, 0.65, 220.00, gain=0.66)  # A3
brass_note(0.64, 0.65, 110.00, gain=0.58)  # A2 solemn low pedal
save('defeat', room_wet=0.30, room_decay=0.38, peak=0.88, drive=1.15)

print('Baked all 39 upgraded SFX to', out)
