"""
Musique de fond originale du Reel (afro-house, 120 BPM, la mineur), entièrement synthétisée.
Libre de droits : aucun échantillon externe.

Structure calée sur la vidéo (premier temps des mesures à 0,3 s + n × 2 s) :
  0 – 2,3 s    intro : nappe + shaker qui monte + cymbale inversée
  2,3 – 10,3   groove A : kick, clap, shaker, congas, basse « log drum », accords en contretemps
  10,3 – 18,3  groove B : + mélodie de marimba (carrousel des projets)
  18,3 – 22,3  groove complet
  22,3 – 24,3  montée : plus de kick, roulement de clap qui accélère
  24,3 – 27    final sur le boom du logo, accord tenu et fondu
"""
import numpy as np

SR = 48000
BPM = 120
BEAT = 60 / BPM
STEP = BEAT / 4          # double croche
BAR = BEAT * 4
OFFSET = 0.3             # premier temps aligné sur le boom final (24,3 s)
rng = np.random.default_rng(21)

A2, F2, C3, G2 = 110.0, 87.31, 130.81, 98.0
CHORDS = [  # Am7 | Fmaj7 | Cmaj7 | G6
    (A2, [220.0, 261.63, 329.63, 392.0]),
    (F2, [174.61, 220.0, 261.63, 329.63]),
    (C3, [196.0, 261.63, 329.63, 493.88]),
    (G2, [196.0, 246.94, 293.66, 329.63]),
]
N = {"A4": 440.0, "C5": 523.25, "D5": 587.33, "E5": 659.25, "G5": 783.99, "A5": 880.0}
MELODY = [  # (double croche, note) sur 2 mesures
    [(0, "E5"), (3, "G5"), (6, "A5"), (8, "G5"), (10, "E5"), (12, "D5"), (14, "C5")],
    [(0, "D5"), (3, "E5"), (6, "C5"), (8, "A4"), (11, "C5"), (14, "D5")],
]


def tx(dur):
    return np.arange(int(dur * SR)) / SR


def hp_noise(n, order=2):
    x = rng.normal(0, 1, n + order)
    for _ in range(order):
        x = np.diff(x)
    return x / (np.abs(x).max() + 1e-9)


# ------------------------------------------------------------ instruments (mono)

def kick(v=1.0):
    t = tx(0.45)
    f = 48 + 90 * np.exp(-t * 35)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 7.5)
    s[:120] += hp_noise(120, 1) * 0.3 * np.linspace(1, 0, 120)
    return np.tanh(s * 1.8) / np.tanh(1.8) * v


def clap(v=1.0):
    t = tx(0.25)
    n = hp_noise(len(t), 1)
    env = np.zeros_like(t)
    for d in (0, 0.011, 0.022):  # trois micro-attaques = clap
        env += (t >= d) * np.exp(-np.maximum(t - d, 0) * (90 if d < 0.02 else 22))
    body = np.sin(2 * np.pi * 210 * t) * np.exp(-t * 40) * 0.4
    return (n * env * 0.6 + body) * v


def shaker(v=1.0):
    t = tx(0.07)
    return hp_noise(len(t), 2) * np.exp(-t * 70) * np.minimum(1, t * 600) * v


def conga(f=330, v=1.0):
    t = tx(0.3)
    ff = f * (1 + 0.15 * np.exp(-t * 60))
    s = np.sin(2 * np.pi * np.cumsum(ff) / SR) * np.exp(-t * 16)
    s[:80] += hp_noise(80, 1) * 0.25 * np.linspace(1, 0, 80)
    return s * v


def log_drum(f, v=1.0, dur=0.35):
    """Basse « log drum » : attaque qui glisse vers la note, saturée pour être audible sur téléphone."""
    t = tx(dur)
    ff = f * (1 + 0.6 * np.exp(-t * 45))
    ph = 2 * np.pi * np.cumsum(ff) / SR
    s = (np.sin(ph) + 0.35 * np.sin(2 * ph)) * np.exp(-t * 6) * np.minimum(1, t * 400)
    return np.tanh(s * 2.2) / np.tanh(2.2) * v


def pluck(freqs, v=1.0, dur=0.32, bright=1.0):
    """Accord pincé : synthèse additive, les harmoniques aiguës s'éteignent plus vite."""
    t = tx(dur)
    s = np.zeros_like(t)
    for f in freqs:
        for k in range(1, 9):
            if f * k > 9000:
                break
            s += np.sin(2 * np.pi * f * k * t + rng.uniform(0, 6)) / k * np.exp(-t * (9 + 5 * k / bright))
    return s / len(freqs) * np.minimum(1, t * 300) * v


def marimba(f, v=1.0):
    t = tx(0.6)
    s = np.sin(2 * np.pi * f * t) * np.exp(-t * 7) + 0.25 * np.sin(2 * np.pi * 3.93 * f * t) * np.exp(-t * 30) \
        + 0.08 * np.sin(2 * np.pi * 9.2 * f * t) * np.exp(-t * 70)
    return s * np.minimum(1, t * 800) * v


def pad(freqs, dur, v=1.0, attack=0.5, release=0.8):
    t = tx(dur)
    s = np.zeros_like(t)
    for f in freqs:
        for det in (-0.004, 0.0, 0.004):
            ff = f * (1 + det)
            s += np.sin(2 * np.pi * ff * t + rng.uniform(0, 6)) + 0.3 * np.sin(4 * np.pi * ff * t) + 0.1 * np.sin(6 * np.pi * ff * t)
    env = np.minimum(1, t / attack) * np.minimum(1, (dur - t) / release).clip(0)
    return s / (len(freqs) * 3) * env * v


def reverse_cymbal(dur=1.4, v=1.0):
    t = tx(dur)
    return hp_noise(len(t), 2) * (t / dur) ** 3 * v


def crash(v=1.0):
    t = tx(2.2)
    return hp_noise(len(t), 2) * np.exp(-t * 2.2) * np.minimum(1, t * 500) * v


# ------------------------------------------------------------ arrangement

def build_music(duration=27.0):
    L = int(duration * SR)
    bus = {k: np.zeros(L) for k in ("drums", "bass", "keys", "lead", "pad", "fx")}
    pans = {"drums": 0.0, "bass": 0.0, "keys": -0.25, "lead": 0.3, "pad": 0.0, "fx": 0.0}

    def put(name, sig, at, jitter=0.0):
        at += rng.normal(0, jitter) if jitter else 0
        i = max(0, int(at * SR))
        j = min(L, i + len(sig))
        if j > i:
            bus[name][i:j] += sig[: j - i]

    def bar_start(b):
        return OFFSET + b * BAR

    # Intro : nappe + shaker en crescendo + cymbale inversée vers le premier temps
    put("pad", pad(CHORDS[0][1], OFFSET + BAR * 1.2, v=1.8, attack=1.0), 0.0)
    for k in range(int((OFFSET + BAR) / STEP)):
        at = bar_start(-1) + k * STEP
        if at >= 0:
            put("drums", shaker(0.15 + 0.35 * (at / (OFFSET + BAR))), at, 0.003)
    put("fx", reverse_cymbal(1.4, 0.45), bar_start(1) - 1.4)

    # Groove : mesures 1 à 10 (2,3 s → 22,3 s)
    for b in range(1, 11):
        t0 = bar_start(b)
        root, chord = CHORDS[(b - 1) % 4]
        lead_on = b >= 5
        for s in range(16):
            at = t0 + s * STEP
            if s % 4 == 0:
                put("drums", kick(0.95), at)
            if s in (4, 12):
                put("drums", clap(0.55), at, 0.002)
            acc = 0.5 if s % 4 == 2 else (0.32 if s % 2 else 0.22)
            put("drums", shaker(acc * rng.uniform(0.85, 1.1)), at, 0.004)
            if s in (3, 7, 10, 14):
                put("drums", conga(330 if s in (3, 10) else 247, 0.32), at, 0.004)
            if s in (0, 3, 6, 10, 12):
                f = root * (2 if s == 6 else 1)
                put("bass", log_drum(f, 0.8 if s == 0 else 0.62), at)
            if s in (2, 6, 10, 14):
                put("keys", pluck(chord, 0.42, bright=0.9 if b < 5 else 1.3), at)
        put("pad", pad(chord, BAR + 0.6, v=0.35, attack=0.3, release=0.6), t0)
        if lead_on:
            for s, note in MELODY[(b - 5) % 2]:
                put("lead", marimba(N[note], 0.4), t0 + s * STEP, 0.003)
        if b == 5:
            put("fx", crash(0.25), t0)

    # Montée (22,3 → 24,3) : plus de kick, roulement de clap qui accélère
    t0 = bar_start(11)
    put("pad", pad(CHORDS[0][1], BAR + 0.4, v=1.6, attack=0.6), t0)
    rt = tx(BAR)
    put("fx", hp_noise(len(rt), 1) * (rt / BAR) ** 2.5 * 0.55, t0)  # souffle qui monte
    put("bass", np.sin(2 * np.pi * np.cumsum(55 * 2 ** (2 * rt / BAR)) / SR) * (rt / BAR) ** 2 * 0.5, t0)
    at, rate, k = t0, BEAT, 0
    while at < t0 + BAR - 0.02:
        put("drums", clap(0.5 + 0.5 * (at - t0) / BAR), at)
        put("drums", shaker(0.45), at)
        k += 1
        rate = BEAT if (at - t0) < BAR * 0.4 else (BEAT / 2 if (at - t0) < BAR * 0.7 else BEAT / 4)
        at += rate
    put("fx", reverse_cymbal(1.2, 0.4), t0 + BAR - 1.2)

    # Final (24,3 →) : coup sur le boom du logo, accord tenu, fondu
    t0 = bar_start(12)
    put("drums", kick(1.0), t0)
    put("drums", clap(0.6), t0)
    put("fx", crash(0.4), t0)
    put("bass", log_drum(A2, 0.9, dur=1.2), t0)
    final_chord = [220.0, 261.63, 329.63, 493.88]  # Am(add9)
    put("keys", pluck(final_chord, 0.6, dur=1.6, bright=1.4), t0)
    put("pad", pad(final_chord, duration - t0 + 0.2, v=0.7, attack=0.05, release=2.0), t0)
    for s, note in [(0, "E5"), (3, "A5"), (6, "G5"), (8, "E5")]:
        put("lead", marimba(N[note], 0.35), t0 + s * STEP)

    # Niveaux, réverbération (accords, mélodie, nappe), stéréo
    levels = {"drums": 1.0, "bass": 0.85, "keys": 0.55, "lead": 0.6, "pad": 0.4, "fx": 0.5}
    ir_t = tx(1.6)
    ir = rng.normal(0, 1, len(ir_t)) * np.exp(-ir_t * 3.5)
    ir /= np.sqrt((ir ** 2).sum())
    out = np.zeros((L, 2))
    for name, sig in bus.items():
        sig = sig * levels[name]
        if name in ("keys", "lead", "pad"):
            n = len(sig) + len(ir)
            wet = np.fft.irfft(np.fft.rfft(sig, n) * np.fft.rfft(ir, n), n)[:L]
            sig = sig + wet * 0.35
        p = pans[name]
        ang = (p + 1) * np.pi / 4
        out[:, 0] += sig * np.cos(ang)
        out[:, 1] += sig * np.sin(ang)
    # Largeur : nappe légèrement décalée entre gauche et droite
    out[:, 1] = np.roll(out[:, 1], int(0.004 * SR)) * 0.5 + out[:, 1] * 0.5
    fade = int(1.5 * SR)
    out[-fade:] *= np.linspace(1, 0, fade)[:, None] ** 1.5
    out[: int(0.02 * SR)] *= np.linspace(0, 1, int(0.02 * SR))[:, None]
    return np.tanh(out / (np.abs(out).max() + 1e-9) * 1.3) / np.tanh(1.3)
