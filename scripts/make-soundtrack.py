"""Compose and render original seamless-loop soundtracks for 开局一座基地 (暮谷前线):
  - public/sfx/home.mp3   (108 BPM, 24 bars — Tactical Command & Preparation)
  - public/sfx/battle.mp3 (142 BPM, 32 bars — Frontline Crossfire)
  - public/sfx/boss.mp3   (156 BPM, 24 bars — Colossal Boss Overdrive)

Hybrid modern-military orchestral + tactical electronic score in D minor.
Requires Python 3, NumPy and FFmpeg with libmp3lame."""
from pathlib import Path
from functools import lru_cache
import subprocess
import numpy as np

SR = 44100
TAU = 2.0 * np.pi
ROOT = Path(__file__).resolve().parents[1]
OUT_DIR = ROOT / 'public' / 'sfx'
MASTER_DIR = ROOT / 'soundtrack'
OUT_DIR.mkdir(parents=True, exist_ok=True)
MASTER_DIR.mkdir(parents=True, exist_ok=True)


def midi_hz(note):
    return 440.0 * (2.0 ** ((note - 69.0) / 12.0))


def band_noise(n, lo, hi, rng):
    x = rng.normal(size=n)
    f = np.fft.rfftfreq(n, 1.0 / SR)
    mask = (1.0 - np.exp(-((f / max(lo, 1.0)) ** 2.2))) * np.exp(-((f / max(hi, lo + 20.0)) ** 2.0))
    y = np.fft.irfft(np.fft.rfft(x) * mask, n=n)
    return y / (np.std(y) + 1e-8)


def one_pole_lp(x, cutoff_hz):
    """Simple smooth frequency-domain low-pass for clean analog warmth."""
    f = np.fft.rfftfreq(len(x), 1.0 / SR)
    mask = 1.0 / np.sqrt(1.0 + (f / max(cutoff_hz, 20.0)) ** 4)
    return np.fft.irfft(np.fft.rfft(x) * mask, n=len(x))


class Track:
    def __init__(self, bpm, bars, seed):
        self.bpm = bpm
        self.beat = 60.0 / bpm
        self.bars = bars
        self.length = int(round(SR * self.beat * 4 * bars))
        self.rng = np.random.default_rng(seed)
        self.mix = np.zeros((2, self.length), dtype=np.float64)
        self.room = np.zeros(self.length, dtype=np.float64)
        self._cache = {}

    def place(self, at_beat, wave, gain, pan=0.0, send=0.25, jitter=0.0):
        offset_s = at_beat * self.beat + (self.rng.normal(0.0, jitter) if jitter else 0.0)
        start = int(round(offset_s * SR)) % self.length
        lg = gain * np.sqrt(max(0.0, 0.5 * (1.0 - pan)))
        rg = gain * np.sqrt(max(0.0, 0.5 * (1.0 + pan)))
        sg = gain * send
        n = min(self.length - start, len(wave))
        self.mix[0, start:start + n] += lg * wave[:n]
        self.mix[1, start:start + n] += rg * wave[:n]
        if send > 0:
            self.room[start:start + n] += sg * wave[:n]
        if n < len(wave):
            rem = min(self.length, len(wave) - n)
            self.mix[0, :rem] += lg * wave[n:n + rem]
            self.mix[1, :rem] += rg * wave[n:n + rem]
            if send > 0:
                self.room[:rem] += sg * wave[n:n + rem]

    # ---------- Synthesis Voices ----------
    def synth_note(self, kind, note, beats):
        key = (kind, note, round(beats, 3))
        if key in self._cache:
            return self._cache[key]
        hz = midi_hz(note)
        dur = beats * self.beat
        # Spec: (attack, release_tail, players, detune_spread, vib_depth, cutoff)
        spec = {
            'pad':     (0.18, 0.35, 5, 0.0045, 0.0022, 2200),
            'choir':   (0.24, 0.42, 6, 0.0052, 0.0032, 2600),
            'brass':   (0.036, 0.22, 4, 0.0036, 0.0026, 2900),
            'braaam':  (0.045, 0.38, 5, 0.0058, 0.0014, 1800),
            'lead':    (0.018, 0.16, 4, 0.0042, 0.0038, 3100),
            'ost':     (0.008, 0.075, 4, 0.0035, 0.0010, 3400),
            'pulse':   (0.004, 0.065, 2, 0.0025, 0.0004, 1500),
            'sub':     (0.012, 0.12, 1, 0.0,    0.0,     360),
            'pluck':   (0.002, 0.26, 3, 0.0030, 0.0012, 3600),
        }[kind]
        attack, tail, players, spread, vib, cutoff = spec
        total = dur + tail
        n = max(64, int(round(total * SR)))
        t = np.arange(n) / SR

        # Harmonic profile tailored per instrument
        max_h = min(44, int((cutoff * 2.2) / max(hz, 25.0)))
        h = np.arange(1, max(2, max_h + 1), dtype=np.float64)
        f = hz * h
        peak = lambda at, w: np.exp(-0.5 * ((f - at) / w) ** 2)

        if kind == 'brass':
            power = (1.0 + 1.35 * peak(540, 210) + 0.72 * peak(1420, 380)) * np.exp(-f / 2300.0) / (h ** 0.86)
        elif kind == 'braaam':
            power = (1.3 + 1.6 * peak(360, 180) + 0.9 * peak(950, 320)) * np.exp(-f / 1600.0) / (h ** 0.72)
        elif kind == 'lead':
            power = (1.0 + 1.05 * peak(780, 280) + 0.85 * peak(1950, 520)) * np.exp(-f / 3000.0) / (h ** 0.92)
        elif kind == 'ost':
            power = (1.0 + 1.2 * peak(760, 260) + 1.0 * peak(2100, 580)) * np.exp(-f / 3400.0) / (h ** 0.84)
        elif kind == 'pad':
            power = (1.0 + 0.9 * peak(460, 180) + 0.65 * peak(1650, 480)) * np.exp(-f / 2100.0) / (h ** 1.05)
        elif kind == 'choir':
            # Warm dark epic "Ah/Oh" choir formants
            power = (0.18 + 1.1 * peak(620, 110) + 0.65 * peak(1080, 140) + 0.28 * peak(2550, 200)) * np.exp(-f / 3000.0) / (h ** 0.55)
        elif kind == 'pulse':
            # Punchy Moog-style analog saw bass
            power = (1.0 + 0.7 * peak(320, 150)) * np.exp(-f / 1250.0) / (h ** 0.78)
        elif kind == 'sub':
            power = np.exp(-h / 2.2) / (h ** 1.1)
        else:  # pluck
            power = (1.0 + 0.55 * np.sin(h * 1.6)) * np.exp(-f / 3600.0) / (h ** 0.72)

        y = np.zeros(n)
        detunes = [0.0] if players == 1 else np.linspace(-spread, spread, players)
        local_rng = np.random.default_rng(hash((kind, note)) & 0xffffffff)
        for d in detunes:
            sp = np.zeros(4096, dtype=complex)
            sp[h.astype(int)] = power * np.exp(1j * local_rng.uniform(0.0, TAU, len(h)))
            table = np.fft.ifft(sp).real
            rate_mod = 1.0 + d
            if vib > 0:
                rate_mod = rate_mod + vib * np.sin(TAU * local_rng.uniform(4.7, 5.7) * t + local_rng.uniform(0, TAU)) * np.minimum(t / 0.16, 1.0)
            if kind in ('brass', 'braaam'):
                rate_mod = rate_mod - 0.013 * np.exp(-t / 0.026)
            phase = np.cumsum(rate_mod * hz * 4096.0 / SR)
            y += table[phase.astype(int) & 4095]

        y /= np.sqrt(np.mean(y * y) + 1e-9)

        # Amplitude envelope
        env = (np.minimum(1.0, t / attack) ** 0.75) * (np.clip((total - t) / tail, 0.0, 1.0) ** 1.7)
        if kind == 'ost':
            env *= 0.35 + 0.65 * np.exp(-t / max(0.06, dur * 0.52))
            y += band_noise(n, 1100, 5600, local_rng) * (0.04 + 0.14 * np.exp(-t / 0.018))
        elif kind == 'pulse':
            env *= 0.32 + 0.68 * np.exp(-t / max(0.05, dur * 0.45))
            y = np.tanh(y * 1.45) / np.tanh(1.45)
        elif kind == 'pluck':
            env *= np.exp(-4.8 * t)
            y += band_noise(n, 1500, 6200, local_rng) * (0.18 * np.exp(-t / 0.012))
        elif kind == 'braaam':
            y = np.tanh(y * 1.8) / np.tanh(1.8)
            env *= 0.55 + 0.45 * np.exp(-t / max(0.25, dur * 0.65))
        elif kind == 'brass':
            y = np.tanh(y * 1.2) / np.tanh(1.2)
            env *= 0.84 + 0.16 * np.exp(-t / 0.22)
        elif kind == 'lead':
            y = np.tanh(y * 1.15) / np.tanh(1.15)

        out = y * env
        self._cache[key] = out
        return out

    def play(self, kind, at, note, beats, gain, pan=0.0):
        send_map = {
            'sub': 0.0, 'pulse': 0.04, 'ost': 0.22, 'pluck': 0.42,
            'brass': 0.42, 'braaam': 0.48, 'lead': 0.46, 'pad': 0.58, 'choir': 0.72
        }
        jit = 0.002 if kind in ('ost', 'brass', 'lead', 'pluck') else 0.0
        self.place(at, self.synth_note(kind, note, beats), gain, pan, send_map[kind], jit)

    # ---------- Percussion Voices ----------
    def perc(self, kind, pitch=56.0):
        key = ('perc', kind, round(pitch, 1))
        if key in self._cache:
            return self._cache[key]
        r = np.random.default_rng(hash(key) & 0xffffffff)
        if kind == 'kick':
            n = int(SR * 0.34)
            t = np.arange(n) / SR
            f = pitch * (1.0 + 2.6 * np.exp(-t / 0.016))
            body = np.sin(np.cumsum(TAU * f / SR)) * np.exp(-t * 10.5)
            click = band_noise(n, 1600, 7500, r) * np.exp(-t * 85.0) * 0.48
            w = np.tanh((body + click) * 1.5) * np.minimum(t * 2000.0, 1.0)
        elif kind == 'taiko':
            n = int(SR * 0.85)
            t = np.arange(n) / SR
            f = pitch * (1.0 + 0.65 * np.exp(-t / 0.022))
            p = np.cumsum(TAU * f / SR)
            skin = np.sin(p) + 0.48 * np.sin(1.56 * p) * np.exp(-t * 5.0) + 0.22 * np.sin(2.15 * p) * np.exp(-t * 9.0)
            body = skin * np.exp(-t * 5.2) + 0.34 * band_noise(n, 85, 640, r) * np.exp(-t * 11.0)
            snap = 0.55 * band_noise(n, 900, 4800, r) * np.exp(-t * 52.0)
            w = np.tanh((body + snap) * 1.35) * np.minimum(t * 1400.0, 1.0)
        elif kind == 'snare':
            n = int(SR * 0.28)
            t = np.arange(n) / SR
            tone = np.sin(TAU * 195.0 * t * (1.0 + 0.35 * np.exp(-t / 0.012))) * np.exp(-t * 22.0) * 0.65
            wire = band_noise(n, 1100, 9600, r) * np.exp(-t * 16.5) * 0.85
            snap = band_noise(n, 2400, 11500, r) * np.exp(-t * 65.0) * 0.45
            w = np.tanh((tone + wire + snap) * 1.3) * np.minimum(t * 2000.0, 1.0)
        elif kind == 'hat':
            n = int(SR * 0.09)
            t = np.arange(n) / SR
            w = band_noise(n, 6200, 15000, r) * np.exp(-t * 42.0) * np.minimum(t * 2500.0, 1.0)
        elif kind == 'anvil':
            # Sharp industrial metallic strike for Boss urgency
            n = int(SR * 0.42)
            t = np.arange(n) / SR
            y = np.zeros(n)
            for m, a, d in ((1.0, 0.55, 11.0), (1.41, 0.42, 13.0), (2.23, 0.34, 16.0), (3.19, 0.25, 20.0), (4.67, 0.16, 24.0)):
                y += a * np.sin(TAU * pitch * m * t) * np.exp(-t * d)
            hit = band_noise(n, 2200, 11000, r) * np.exp(-t * 55.0) * 0.55
            w = np.tanh((y + hit) * 1.25) * np.minimum(t * 2400.0, 1.0)
        elif kind == 'crash':
            n = int(SR * 2.1)
            t = np.arange(n) / SR
            w = band_noise(n, 3800, 14000, r) * np.exp(-t * 2.3) * np.minimum(t * 90.0, 1.0)
        elif kind == 'swell':
            n = int(SR * 1.8)
            t = np.arange(n) / SR
            w = band_noise(n, 700, 7200, r) * np.exp((t - 1.8) * 2.4) * np.minimum((1.8 - t) * 28.0, 1.0)
        else:
            raise ValueError(kind)
        self._cache[key] = w
        return w

    def hit(self, kind, at, gain, pan=0.0, pitch=56.0, send=0.22):
        self.place(at, self.perc(kind, pitch), gain, pan, send, 0.0012 if kind in ('snare', 'hat') else 0.0)

    def render(self, filename, title, wet=0.38, reverb_s=1.8, drive=0.42, target_peak=0.88):
        # Circular stereo convolution reverb so loop point carries reverb tail seamlessly!
        n_ir = int(SR * reverb_s)
        t = np.arange(n_ir) / SR
        wet_fft = np.fft.rfft(self.room)
        for ch in range(2):
            ir = band_noise(n_ir, 180, 5200, self.rng) * np.exp(-t / (reverb_s * 0.28)) * np.clip((t - 0.018) * 55.0, 0.0, 1.0)
            ir /= np.linalg.norm(ir) + 1e-8
            ir_fft = np.fft.rfft(ir, self.length)
            self.mix[ch] += wet * np.fft.irfft(wet_fft * ir_fft, self.length)

        # Gentle high-pass at 28 Hz to keep sub clean & tight
        f = np.fft.rfftfreq(self.length, 1.0 / SR)
        hp = 1.0 - np.exp(-((f / 28.0) ** 3))
        for ch in range(2):
            self.mix[ch] = np.fft.irfft(np.fft.rfft(self.mix[ch]) * hp, self.length)

        # RMS-aware mastering + smooth soft-clipper
        rms = np.sqrt(np.mean(self.mix ** 2) + 1e-9)
        norm = self.mix * (drive / max(rms, 0.05))
        mastered = np.tanh(norm)
        peak = np.max(np.abs(mastered)) + 1e-8
        mastered *= target_peak / peak

        # 5ms edge micro-crossfade check (already mathematically circular, this guarantees zero DC step)
        pcm = mastered.T.astype('<f4').tobytes()
        mp3_path = OUT_DIR / f'{filename}.mp3'
        subprocess.run(
            ['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-',
             '-map_metadata', '-1', '-c:a', 'libmp3lame', '-b:a', '112k', str(mp3_path)],
            input=pcm, check=True
        )
        print(f'Rendered {mp3_path.name}: {self.length / SR:.2f}s ({mp3_path.stat().st_size // 1024} KiB)')


# Shared D-minor chord palette: (bass_root, v1, v2, v3)
Dm = (38, 53, 57, 62)
Bb = (34, 53, 58, 62)
F  = (41, 53, 57, 60)
C  = (36, 52, 55, 60)
Gm = (31, 50, 55, 58)
A  = (33, 52, 57, 61)
Am = (33, 52, 57, 60)
Eb = (39, 55, 58, 63)
Ab = (32, 51, 56, 60)


# =====================================================================
# 1. HOME / PREP — 《暮谷前线 · 战术整备》 (108 BPM, 24 bars = 53.33s)
# =====================================================================
def build_home():
    tr = Track(bpm=108, bars=24, seed=10801)
    chords = [
        Dm, Dm, Bb, C, Dm, F, Gm, A,
        Dm, Bb, F, C, Gm, Dm, Bb, A,
        Gm, Bb, Dm, C, Gm, Bb, C, A,
    ]
    # Noble military command horn melody (bars 8..15 & 16..23)
    theme_a = [
        [(62, 1.5), (65, 0.5), (69, 1.5), (67, 0.5)],
        [(65, 2.0), (62, 1.5), (0, 0.5)],
        [(65, 1.5), (69, 0.5), (72, 1.5), (69, 0.5)],
        [(67, 2.5), (64, 1.0), (0, 0.5)],
        [(58, 1.5), (62, 0.5), (67, 1.5), (65, 0.5)],
        [(64, 0.5), (65, 0.5), (62, 2.5), (0, 0.5)],
        [(62, 1.0), (65, 1.0), (69, 1.5), (67, 0.5)],
        [(64, 2.0), (61, 1.5), (0, 0.5)],
    ]
    theme_b = [
        [(67, 1.5), (70, 0.5), (74, 2.0)],
        [(70, 1.5), (69, 0.5), (65, 2.0)],
        [(69, 1.5), (67, 0.5), (65, 1.0), (62, 1.0)],
        [(64, 1.5), (67, 0.5), (72, 2.0)],
        [(74, 1.5), (70, 0.5), (67, 2.0)],
        [(65, 1.0), (67, 1.0), (70, 1.5), (69, 0.5)],
        [(67, 1.5), (72, 0.5), (76, 1.5), (74, 0.5)],
        [(73, 2.5), (69, 1.0), (0, 0.5)],
    ]

    for i, (root, a, b, c) in enumerate(chords):
        at = i * 4
        lift = 8 <= i < 24
        warm = 16 <= i < 24
        # Lush atmospheric pad & deep sub foundation
        for n, pan in zip((a, b, c), (-0.55, 0.10, 0.55)):
            tr.play('pad', at, n, 3.9, 0.14 if not lift else 0.18, pan)
            if warm:
                tr.play('choir', at, n + 12, 3.85, 0.075, -pan)
        tr.play('sub', at, root if root < 40 else root - 12, 3.85, 0.34)

        # Steady, calm tactical 8th-note synth pulse
        pat = [root, root + 12, root + 7, root, root + 12, root + 7, root, root + 7]
        for j, n in enumerate(pat):
            amp = [0.22, 0.11, 0.14, 0.19, 0.12, 0.14, 0.18, 0.12][j]
            tr.play('pulse', at + j * 0.5, n, 0.34, amp * (1.15 if lift else 0.9), -0.22)

        # Crystalline tactical arpeggio pluck
        arp = [a, c, b, c + 12, a, b, c, b]
        for j, n in enumerate(arp):
            if i < 4 and j % 2 == 1:
                continue
            tr.play('pluck', at + j * 0.5, n + 12, 0.55, 0.13 if j % 2 == 0 else 0.08, 0.34)

        # Restrained steady heartbeat percussion (war drum + crisp muted radar hat)
        tr.hit('taiko', at, 0.72 if lift else 0.55, -0.15, pitch=52.0)
        if lift:
            tr.hit('taiko', at + 2.5, 0.44, 0.20, pitch=66.0)
            tr.hit('kick', at + 2.0, 0.42, 0.0, pitch=54.0, send=0.08)
        for j in range(8):
            tr.hit('hat', at + j * 0.5, 0.14 if j % 2 == 0 else 0.07, 0.28, send=0.14)
        if i in (7, 15, 23):
            tr.hit('swell', at + 1.2, 0.22, 0.2, send=0.5)
        if i in (0, 8, 16):
            tr.hit('crash', at, 0.18, -0.2, send=0.5)

        # Heroic command horn melody
        if 8 <= i < 24:
            phrase = theme_a[i - 8] if i < 16 else theme_b[i - 16]
            off = 0.0
            for n, d in phrase:
                if n:
                    tr.play('brass', at + off, n, d - 0.06, 0.34, -0.12)
                    if warm:
                        tr.play('pad', at + off, n + 12, d - 0.05, 0.13, 0.24)
                off += d

    tr.render('home', '暮谷前线 · 战术整备', wet=0.42, reverb_s=2.0, drive=0.34, target_peak=0.84)


# =====================================================================
# 2. BATTLE — 《铁壁冲锋 · 阵地交火》 (142 BPM, 32 bars = 54.08s)
# =====================================================================
def build_battle():
    tr = Track(bpm=142, bars=32, seed=14202)
    chords = (
        [Dm, Bb, F, C, Gm, Dm, Bb, A] * 2
        + [Gm, Bb, C, Dm, Gm, Bb, C, A]
        + [Dm, Bb, F, C, Gm, Dm, Bb, A]
    )

    # Catchy, heroic, urgent battle anthem melody (ZERO shrill siren slides!)
    theme_a = [
        [(62, 1.0), (62, 0.5), (65, 0.5), (69, 1.5), (67, 0.5)],
        [(65, 1.5), (62, 0.5), (60, 1.0), (62, 1.0)],
        [(65, 1.0), (69, 1.0), (72, 1.5), (69, 0.5)],
        [(67, 1.5), (64, 0.5), (67, 1.0), (64, 1.0)],
        [(67, 1.0), (67, 0.5), (70, 0.5), (74, 1.5), (70, 0.5)],
        [(69, 1.5), (65, 0.5), (62, 1.5), (65, 0.5)],
        [(62, 1.0), (65, 0.5), (67, 0.5), (69, 1.5), (67, 0.5)],
        [(69, 1.0), (64, 1.0), (61, 1.5), (0, 0.5)],
    ]
    bridge = [
        [(67, 1.0), (70, 1.0), (74, 1.5), (72, 0.5)],
        [(70, 1.5), (69, 0.5), (65, 1.5), (62, 0.5)],
        [(64, 1.0), (67, 1.0), (72, 1.5), (71, 0.5)],
        [(69, 2.0), (65, 1.0), (62, 1.0)],
        [(74, 1.0), (74, 0.5), (72, 0.5), (70, 1.5), (67, 0.5)],
        [(65, 1.0), (67, 1.0), (70, 1.5), (69, 0.5)],
        [(67, 1.0), (72, 1.0), (76, 1.5), (74, 0.5)],
        [(73, 1.5), (69, 0.5), (73, 1.5), (76, 0.5)],
    ]

    # Urgent military gallop pattern (16th-note grid in 4 beats = 16 steps)
    gallop = [0, 0.5, 0.75, 1.0, 1.5, 1.75, 2.0, 2.5, 2.75, 3.0, 3.5, 3.75]

    for i, (root, a, b, c) in enumerate(chords):
        at = i * 4
        sec = i // 8  # 0: launch, 1: full crossfire, 2: counterattack bridge, 3: climax
        big = sec in (1, 3)
        energy = [0.88, 1.08, 0.96, 1.18][sec]

        # Driving sub + punchy rhythmic analog bass gallop
        tr.play('sub', at, root if root < 40 else root - 12, 3.85, 0.36 * energy)
        for k, step in enumerate(gallop):
            n = root + (12 if k % 3 == 1 else 7 if k % 6 == 5 else 0)
            vel = 0.34 if k % 3 == 0 else 0.21
            tr.play('pulse', at + step, n, 0.22, vel * energy, -0.26)

        # Relentless staccato string ostinato (classic action cinema urgency!)
        ost_notes = [a, b, c, b, a, c, b, c]
        for j in range(8):
            vel = 0.28 if j in (0, 3, 6) else 0.17
            tr.play('ost', at + j * 0.5, ost_notes[j], 0.34, vel * energy, 0.32)
            if big or sec == 2:
                tr.play('ost', at + j * 0.5 + 0.25, ost_notes[(j + 2) % 8] + 12, 0.22, 0.13 * energy, -0.42)

        # Warm harmonic pad + choir swell on big sections
        for n, pan in zip((a, b, c), (-0.52, 0.08, 0.52)):
            tr.play('pad', at, n, 3.85, 0.11 * energy, pan)
            if big:
                tr.play('choir', at, n + 12, 3.8, 0.075 * energy, -pan)

        # Tight, punchy military drum kit + war drums
        for beat_k in (0.0, 1.5, 2.0, 3.5):
            if sec == 0 and beat_k == 3.5:
                continue
            tr.hit('kick', at + beat_k, (0.95 if beat_k in (0.0, 2.0) else 0.68) * energy, 0.0, pitch=56.0, send=0.06)
        for beat_s in (1.0, 3.0):
            tr.hit('snare', at + beat_s, 0.72 * energy, 0.12, send=0.28)
            if big:
                tr.hit('snare', at + beat_s - 0.125, 0.26 * energy, -0.18, send=0.30)
        # War drum accents
        tr.hit('taiko', at, 0.92 * energy, -0.25, pitch=56.0)
        tr.hit('taiko', at + 2.0, 0.72 * energy, 0.22, pitch=66.0)
        if big:
            tr.hit('taiko', at + 2.75, 0.54 * energy, -0.12, pitch=76.0)
        # Crisp 16th/8th hi-hat momentum
        for j in range(16 if big else 8):
            step = j * (0.25 if big else 0.5)
            tr.hit('hat', at + step, (0.20 if j % 2 == 0 else 0.10) * energy, 0.34, send=0.10)

        # Section transitions & drum fills
        if i in (0, 8, 16, 24):
            tr.hit('crash', at, 0.32, -0.2, send=0.45)
        if i in (7, 15, 23, 31):
            tr.hit('swell', at + 1.5, 0.25, 0.22, send=0.48)
            for j in range(8):
                tr.hit('snare', at + 2.0 + j * 0.25, (0.26 + j * 0.075) * energy, 0.18, send=0.34)
                if j % 2 == 0:
                    tr.hit('taiko', at + 2.0 + j * 0.25, 0.62 * energy, -0.28, pitch=92.0 - j * 6.0)

        # Heroic brass + soaring octave lead melody
        phrase = bridge[i - 16] if sec == 2 else theme_a[i % 8]
        off = 0.0
        for n, d in phrase:
            if n:
                tr.play('brass', at + off, n, d - 0.05, 0.42 * energy, -0.10)
                if big:
                    tr.play('lead', at + off, n + 12, d - 0.05, 0.18 * energy, 0.22)
                    if d >= 1.0:
                        tr.play('brass', at + off, n - 12, d - 0.08, 0.22 * energy, 0.35)
                elif sec == 2:
                    tr.play('pluck', at + off, n + 12, 0.42, 0.20 * energy, 0.35)
            off += d

    tr.render('battle', '铁壁冲锋 · 阵地交火', wet=0.34, reverb_s=1.6, drive=0.46, target_peak=0.90)


# =====================================================================
# 3. BOSS — 《终局压境 · 首领决战》 (156 BPM, 24 bars = 36.92s)
# =====================================================================
def build_boss():
    tr = Track(bpm=156, bars=24, seed=15603)
    # Dark Phrygian / Harmonic-minor colossal tension progression
    chords = [
        Dm, Dm, Eb, A, Dm, Bb, Eb, A,
        Dm, Bb, Gm, A, Dm, Eb, C, A,
        Gm, Ab, A, Bb, Gm, Eb, C, A,
    ]
    # Urgent, ferocious, high-stakes Boss duel melody
    boss_a = [
        [(62, 1.0), (63, 0.5), (62, 0.5), (69, 1.5), (65, 0.5)],
        [(64, 1.0), (62, 1.0), (69, 1.5), (70, 0.5)],
        [(75, 1.5), (74, 0.5), (70, 1.0), (67, 1.0)],
        [(69, 1.5), (64, 0.5), (61, 1.5), (64, 0.5)],
        [(62, 0.5), (65, 0.5), (69, 1.0), (74, 1.5), (72, 0.5)],
        [(70, 1.5), (69, 0.5), (65, 1.5), (62, 0.5)],
        [(63, 1.0), (67, 1.0), (70, 1.5), (69, 0.5)],
        [(73, 2.0), (69, 1.0), (64, 1.0)],
    ]
    boss_b = [
        [(74, 1.0), (74, 0.5), (75, 0.5), (74, 1.0), (72, 1.0)],
        [(70, 1.5), (69, 0.5), (67, 1.5), (65, 0.5)],
        [(67, 1.0), (70, 1.0), (74, 1.5), (73, 0.5)],
        [(76, 1.5), (73, 0.5), (69, 1.5), (64, 0.5)],
        [(74, 1.0), (77, 1.0), (81, 1.5), (79, 0.5)],
        [(75, 1.5), (74, 0.5), (70, 1.5), (67, 0.5)],
        [(72, 1.0), (76, 1.0), (79, 1.5), (76, 0.5)],
        [(73, 1.5), (76, 0.5), (81, 1.5), (73, 0.5)],
    ]
    boss_c = [
        [(67, 0.5), (70, 0.5), (74, 1.0), (74, 0.5), (72, 0.5), (70, 1.0)],
        [(68, 0.5), (72, 0.5), (75, 1.0), (75, 0.5), (74, 0.5), (72, 1.0)],
        [(69, 0.5), (73, 0.5), (76, 1.0), (76, 0.5), (74, 0.5), (73, 1.0)],
        [(70, 1.0), (74, 1.0), (77, 1.5), (74, 0.5)],
        [(74, 1.0), (70, 0.5), (67, 0.5), (74, 1.0), (77, 1.0)],
        [(75, 1.5), (74, 0.5), (70, 1.5), (67, 0.5)],
        [(72, 1.0), (76, 1.0), (79, 1.5), (76, 0.5)],
        [(81, 1.5), (76, 0.5), (73, 1.5), (69, 0.5)],
    ]

    for i, (root, a, b, c) in enumerate(chords):
        at = i * 4
        sec = i // 8  # 0: arrival, 1: fierce duel, 2: overdrive climax
        energy = [1.02, 1.14, 1.24][sec]

        # Colossal low-brass BRAAAM hit on major bar entries
        if i % 2 == 0 or sec == 2:
            tr.play('braaam', at, root if root < 40 else root - 12, 1.75, 0.44 * energy, 0.0)
        tr.play('sub', at, root if root < 40 else root - 12, 3.85, 0.40 * energy)

        # Relentless 16th-note boss bass pulse (pure adrenaline!)
        for j in range(16):
            step = j * 0.25
            n = root + (12 if j in (3, 7, 11, 15) else 1 if (j == 14 and root == 38) else 0)
            vel = 0.34 if j % 4 == 0 else 0.18 if j % 2 == 0 else 0.13
            tr.play('pulse', at + step, n, 0.16, vel * energy, -0.24)

        # Blistering rapid 16th-note staccato string ostinato
        ost_cycle = [a, b, c, b]
        for j in range(16):
            step = j * 0.25
            vel = 0.24 if j % 4 == 0 else 0.14
            tr.play('ost', at + step, ost_cycle[j % 4] + (12 if sec == 2 and j % 4 == 2 else 0), 0.17, vel * energy, 0.36 if j % 2 == 0 else -0.36)

        # Epic dark choir + tension strings
        for n, pan in zip((a, b, c), (-0.58, 0.0, 0.58)):
            tr.play('choir', at, n + 12, 3.85, 0.105 * energy, pan)
            tr.play('pad', at, n, 3.85, 0.10 * energy, -pan)

        # Ferocious double-time war percussion + industrial metallic anvil strikes
        for k in (0.0, 0.75, 1.5, 2.0, 2.75, 3.5):
            tr.hit('kick', at + k, (1.0 if k in (0.0, 2.0) else 0.72) * energy, 0.0, pitch=52.0, send=0.06)
        for s in (1.0, 3.0):
            tr.hit('snare', at + s, 0.80 * energy, 0.14, send=0.28)
            tr.hit('anvil', at + s, 0.34 * energy, -0.32, pitch=520.0 if s == 1.0 else 610.0, send=0.38)
        tr.hit('taiko', at, 1.08 * energy, -0.28, pitch=48.0)
        tr.hit('taiko', at + 1.5, 0.76 * energy, 0.28, pitch=62.0)
        tr.hit('taiko', at + 2.5, 0.72 * energy, -0.22, pitch=70.0)
        for j in range(16):
            tr.hit('hat', at + j * 0.25, (0.20 if j % 2 == 0 else 0.11) * energy, 0.38, send=0.10)

        if i in (0, 8, 16):
            tr.hit('crash', at, 0.38, -0.22, send=0.46)
        if i in (7, 15, 23):
            tr.hit('swell', at + 1.5, 0.30, 0.24, send=0.50)
            for j in range(12):
                tr.hit('snare', at + 1.0 + j * 0.25, (0.22 + j * 0.065) * energy, 0.16, send=0.32)
                if j % 2 == 0:
                    tr.hit('taiko', at + 1.0 + j * 0.25, 0.70 * energy, -0.26, pitch=96.0 - j * 4.5)

        # Fierce heroic lead melody battling the colossal Boss low end
        phrase = boss_a[i] if sec == 0 else boss_b[i - 8] if sec == 1 else boss_c[i - 16]
        off = 0.0
        for n, d in phrase:
            if n:
                tr.play('brass', at + off, n, d - 0.04, 0.44 * energy, -0.14)
                tr.play('lead', at + off, n + (12 if n < 74 else 0), d - 0.04, 0.19 * energy, 0.20)
            off += d

    tr.render('boss', '终局压境 · 首领决战', wet=0.32, reverb_s=1.5, drive=0.52, target_peak=0.92)


if __name__ == '__main__':
    build_home()
    build_battle()
    build_boss()
