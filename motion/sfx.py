"""
Bande-son « effets + gestes » du Reel, entièrement synthétisée (aucun son externe, libre de droits).

    pip install numpy
    python motion/sfx.py

Sortie : motion/out/effets-sonores.wav et motion/out/xavier-gaye-reel-son.mp4
Chaque effet est calé sur un mouvement de motion/promo.html (temps d'animation convertis
en temps vidéo avec la même déformation WARP que la page).
"""
import subprocess
import wave
from pathlib import Path

import numpy as np

HERE = Path(__file__).parent
OUT = HERE / "out"
SR = 48000
DURATION = 27.0
rng = np.random.default_rng(7)

# Même déformation du temps que promo.html : [temps vidéo, temps d'animation]
WARP = [(0, 0), (6.4, 6.4), (10.4, 9.4), (20.0, 19.0), (22.2, 21.2), (23.6, 21.6), (27.0, 25.0)]


def v(anim):
    """Temps d'animation → temps vidéo."""
    for (v0, a0), (v1, a1) in zip(WARP, WARP[1:]):
        if a0 <= anim <= a1:
            return v0 + (v1 - v0) * (anim - a0) / (a1 - a0)
    return anim + 2.0


# ---------------------------------------------------------------- générateurs

def t_axis(dur):
    return np.arange(int(dur * SR)) / SR


def shaped_noise(dur, center, width, env, nfft=1024, hop=256):
    """Bruit filtré dont la bande (centre/largeur en Hz, fonctions de x∈[0,1]) évolue dans le temps."""
    n = int(dur * SR)
    frames = n // hop + 2
    win = np.hanning(nfft)
    freqs = np.fft.rfftfreq(nfft, 1 / SR)
    out = np.zeros(frames * hop + nfft)
    for i in range(frames):
        x = min(1.0, i * hop / max(n, 1))
        c, w = center(x), width(x)
        mag = np.exp(-0.5 * ((freqs - c) / w) ** 2)
        spec = mag * np.exp(1j * rng.uniform(0, 2 * np.pi, len(freqs)))
        frame = np.fft.irfft(spec, nfft) * win
        out[i * hop: i * hop + nfft] += frame * env(x)
    out = out[:n]
    return out / (np.abs(out).max() + 1e-9)


def pan(mono, p0=0.0, p1=0.0):
    """Panoramique stéréo (−1 gauche … +1 droite), éventuellement en mouvement."""
    p = np.linspace(p0, p1, len(mono))
    ang = (p + 1) * np.pi / 4
    return np.stack([mono * np.cos(ang), mono * np.sin(ang)], axis=1)


def whoosh(dur=0.5, f0=300, f1=3000, peak=0.6, p0=-0.6, p1=0.6, gain=0.8):
    env = lambda x: (x / peak) ** 2 if x < peak else ((1 - x) / (1 - peak)) ** 1.5
    center = lambda x: f0 * (f1 / f0) ** x
    s = shaped_noise(dur, center, lambda x: center(x) * 0.45, env)
    return pan(s * gain, p0, p1)


def swipe(dur=0.16, gain=0.45, direction=1):
    """Geste de doigt sur écran : souffle aigu très court."""
    env = lambda x: np.sin(np.pi * x) ** 1.5
    s = shaped_noise(dur, lambda x: 2500 + 3500 * x, lambda x: 1800, env)
    return pan(s * gain, -0.3 * direction, 0.3 * direction)


def hit(gain=1.0, f_hi=160, f_lo=42, decay=0.32, click=0.5):
    """Impact percussif : coup grave à hauteur descendante + attaque."""
    t = t_axis(decay * 3)
    f = f_lo + (f_hi - f_lo) * np.exp(-t * 28)
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / decay)
    att = shaped_noise(0.03, lambda x: 4000, lambda x: 3000, lambda x: (1 - x) ** 3)
    body[: len(att)] += att * click
    body = np.tanh(body * 1.6) / np.tanh(1.6)
    return pan(body * gain)


def pop(f0=420, f1=980, gain=0.5, p=0.0):
    """Bulle / apparition d'élément."""
    t = t_axis(0.14)
    f = f0 + (f1 - f0) * (1 - np.exp(-t * 60))
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 32) * np.minimum(1, t * 900)
    return pan(s * gain, p, p)


def tick(f=2400, gain=0.28, p=0.0):
    """Clic d'interface très court."""
    t = t_axis(0.035)
    s = np.sin(2 * np.pi * f * t) * np.exp(-t * 180)
    s[:60] += rng.normal(0, 0.5, 60) * np.linspace(1, 0, 60)
    return pan(s * gain, p, p)


def riser(dur=0.6, gain=0.5):
    t = t_axis(dur)
    x = t / dur
    noise = shaped_noise(dur, lambda x: 400 * 12 ** x, lambda x: 300 * 8 ** x, lambda x: x ** 2.2)
    tone = np.sin(2 * np.pi * np.cumsum(180 * 4 ** x) / SR) * x ** 3 * 0.35
    return pan((noise + tone) * gain)


def ding(gain=0.35):
    """Notification « message reçu » : deux notes claires."""
    def note(f, dur=0.45):
        t = t_axis(dur)
        s = (np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * 2 * f * t) + 0.12 * np.sin(2 * np.pi * 3.01 * f * t))
        return s * np.exp(-t * 9) * np.minimum(1, t * 2000)
    a, b = note(1318.5), note(1975.5)
    out = np.zeros(len(a) + int(0.09 * SR))
    out[: len(a)] += a
    out[int(0.09 * SR): int(0.09 * SR) + len(b)] += b
    return pan(out * gain)


def marker(dur=0.38, gain=0.35):
    """Feutre qui surligne : frottement médium."""
    env = lambda x: min(1, x * 8) * (1 - x) ** 0.6 * (0.8 + 0.2 * np.sin(x * 60))
    s = shaped_noise(dur, lambda x: 1800 + 600 * x, lambda x: 900, env)
    return pan(s * gain, -0.4, 0.4)


def boom(gain=1.0):
    """Impact final : coup grave + queue + scintillement."""
    b = hit(gain=gain, f_hi=120, f_lo=34, decay=0.7, click=0.6)
    t = t_axis(1.6)
    sh = np.zeros_like(t)
    for f in (2637, 3136, 3951, 5274):
        sh += np.sin(2 * np.pi * f * t + rng.uniform(0, 6)) * np.exp(-t * 3.5)
    sh = sh / 4 * 0.12 * np.minimum(1, t * 40)
    s = np.zeros((max(len(sh), len(b)), 2))
    s[: len(sh)] += pan(sh)
    s[: len(b)] += b
    return s


# ---------------------------------------------------------------- partition

def build():
    mix = np.zeros((int(DURATION * SR), 2))

    # Équilibre par famille de sons : les impacts graves dominent sinon les gestes
    LEVEL = {"hit": 0.5, "boom": 0.6, "swipe": 1.8, "pop": 1.6, "tick": 1.7, "whoosh": 1.0}

    def add(sound, at, gain=1.0, kind=None):
        gain *= LEVEL.get(kind, 1.0)
        i = int(at * SR)
        j = min(len(mix), i + len(sound))
        mix[i:j] += sound[: j - i] * gain

    # S1 — DESIGN / CODE / IMPACT
    add(hit(gain=0.9), v(0.05), kind="hit")
    add(hit(gain=0.9, f_hi=180), v(0.70), kind="hit")
    add(hit(gain=1.0, f_hi=140, decay=0.45), v(1.30), kind="hit")
    add(whoosh(0.6, 200, 2500, peak=0.7, p0=0, p1=0, gain=0.7), v(1.95) - 0.25, kind="whoosh")  # cercle qui s'ouvre

    # S2 — identité
    add(whoosh(0.5, 900, 5000, peak=0.5, p0=-0.5, p1=0.5, gain=0.4), v(2.3), kind="whoosh")  # lettres du nom
    add(whoosh(0.8, 120, 900, peak=0.55, p0=0, p1=0, gain=0.55), v(2.6), kind="whoosh")  # portrait qui monte
    add(pop(380, 900, 0.5, -0.2), v(3.6), kind="pop")
    add(pop(480, 1100, 0.5, 0.2), v(3.8), kind="pop")
    add(whoosh(0.55, 300, 3500, peak=0.55, p0=0.4, p1=-0.4, gain=0.75), v(5.7) - 0.1, kind="whoosh")  # glissé vers le haut

    # S3 — services
    add(whoosh(0.35, 1200, 5000, peak=0.5, gain=0.3), v(6.0), kind="whoosh")
    add(swipe(0.22, 0.5, 1), v(6.15), kind="swipe")  # bandeau qui s'étire
    add(tick(1800, 0.35), v(6.45), kind="tick")
    for s in (7.3, 8.0, 8.7):                                                        # mots qui défilent
        add(swipe(0.14, 0.35, -1), v(s), kind="swipe")
        add(tick(2200, 0.3), v(s + 0.28), kind="tick")
    for i in range(4):                                                               # pastilles
        add(pop(500 + i * 90, 1100 + i * 120, 0.28, -0.4 + i * 0.27), v(6.5 + i * 0.08), kind="pop")
    add(pop(300, 700, 0.5), v(6.62), kind="pop")  # badge rond
    add(whoosh(0.5, 300, 4000, peak=0.6, p0=0.7, p1=-0.7, gain=0.75), v(9.4) - 0.05, kind="whoosh")  # glissé vers la gauche

    # S4 — projets (swipe au doigt entre chaque carte)
    add(whoosh(0.35, 1200, 5000, peak=0.5, gain=0.3), v(9.7), kind="whoosh")
    add(tick(1900, 0.3), v(10.1), kind="tick")
    t0, step = 9.85, 1.02
    for k in range(5):
        st = t0 + k * step + 0.7
        add(swipe(0.2, 0.55, -1), v(st), kind="swipe")
        add(whoosh(0.3, 600, 2600, peak=0.4, p0=0.5, p1=-0.5, gain=0.3), v(st), kind="whoosh")
        add(tick(2000 + k * 80, 0.28), v(st + 0.3), kind="tick")
    for i in range(6):                                                              # barres qui tombent
        add(hit(gain=0.28, f_hi=220, f_lo=90, decay=0.08, click=0.8), v(16.0 + i * 0.045 + 0.25), kind="hit")
    add(whoosh(0.45, 200, 1800, peak=0.7, p0=-0.5, p1=0.5, gain=0.55), v(16.0), kind="whoosh")

    # S5 — chiffres qui comptent
    for r, (st, to) in enumerate([(16.55, 8), (16.75, 4), (16.95, 20)]):
        add(hit(gain=0.45, f_hi=200, f_lo=70, decay=0.12), v(st), kind="hit")
        for n in range(1, to + 1):
            x = 1 - (1 - n / to) ** (1 / 3)  # même courbe que l'animation (easeOutCubic inversée)
            add(tick(2600 + r * 300, 0.16, -0.3 + r * 0.3), v(st + 0.9 * x), kind="tick")
    add(whoosh(0.55, 300, 3000, peak=0.5, p0=-0.8, p1=0.8, gain=0.5), v(17.1), kind="whoosh")
    add(whoosh(0.55, 250, 2600, peak=0.5, p0=0.8, p1=-0.8, gain=0.45), v(17.22), kind="whoosh")

    # S6 — appel à l'action
    add(whoosh(0.7, 150, 2200, peak=0.75, p0=0, p1=0, gain=0.8), v(19.0) - 0.3, kind="whoosh")
    for i in range(4):
        add(whoosh(0.22, 1500, 5500, peak=0.4, gain=0.22), v(19.35 + i * 0.11), kind="whoosh")
    add(marker(0.4, 0.4), v(20.05))
    add(pop(260, 620, 0.55), v(20.45), kind="pop")  # carte qui monte
    add(ding(0.35), v(20.7))                                                        # WhatsApp
    add(tick(2100, 0.25), v(20.85), kind="tick")
    add(tick(2300, 0.25), v(21.0), kind="tick")

    # S7 — signature
    add(riser(0.75, 0.5), v(22.5) - 0.45)
    add(whoosh(0.6, 150, 1800, peak=0.6, p0=0, p1=0, gain=0.6), v(22.5), kind="whoosh")
    for i in range(7):
        add(tick(1500 + i * 120, 0.12), v(22.85 + i * 0.06 + 0.15), kind="tick")
    add(boom(1.0), v(23.3), kind="boom")
    add(swipe(0.3, 0.3, 1), v(23.4), kind="swipe")
    add(pop(600, 1200, 0.22), v(23.6), kind="pop")

    # Réverbération légère pour fondre les sons ensemble
    ir_t = t_axis(1.2)
    ir = rng.normal(0, 1, (len(ir_t), 2)) * np.exp(-ir_t * 5)[:, None]
    wet = np.stack([np.fft.irfft(np.fft.rfft(mix[:, c], len(mix) + len(ir)) *
                                 np.fft.rfft(ir[:, c], len(mix) + len(ir)))[: len(mix)] for c in range(2)], axis=1)
    wet /= np.abs(wet).max() + 1e-9
    mix = mix / (np.abs(mix).max() + 1e-9) + wet * 0.12

    # Fondu final
    fade = int(0.8 * SR)
    mix[-fade:] *= np.linspace(1, 0, fade)[:, None]
    return mix / (np.abs(mix).max() + 1e-9) * 0.9


def write_wav(path, data):
    pcm = (np.clip(data, -1, 1) * 32767).astype("<i2")
    with wave.open(str(path), "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())


def master(data, name, chain):
    raw = OUT / f"{name}-brut.wav"
    write_wav(raw, data)
    wav = OUT / f"{name}.wav"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(raw), "-af", chain, "-ar", str(SR), str(wav)], check=True)
    raw.unlink()
    return wav


def mux(wav, name):
    final = OUT / f"{name}.mp4"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(OUT / "xavier-gaye-reel.mp4"), "-i", str(wav),
                    "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k",
                    "-shortest", "-movflags", "+faststart", str(final)], check=True)
    print("OK →", final)


def duck(music, sfx, depth=0.65, release=0.3):
    """Baisse la musique quand un effet sonne (sidechain), pour garder les gestes lisibles."""
    hop = SR // 200
    mono = np.abs(sfx).mean(axis=1)
    n = len(mono) // hop
    env = mono[: n * hop].reshape(n, hop).max(axis=1)
    env = env / (np.percentile(env, 99) + 1e-9)
    rel = np.exp(-1 / (release * 200))
    sm = np.zeros(n)
    for i in range(n):
        sm[i] = max(env[i], sm[i - 1] * rel if i else 0)
    gain = 1 - depth * np.clip(sm, 0, 1)
    g = np.interp(np.arange(len(music)), np.arange(n) * hop, gain)
    return music * g[:, None]


def main():
    from music import build_music

    OUT.mkdir(exist_ok=True)
    chain = "acompressor=threshold=-22dB:ratio=4:attack=2:release=120:makeup=2,alimiter=limit=0.89,loudnorm=I=-14:TP=-1.5:LRA=9"
    sfx = build()
    mux(master(sfx, "effets-sonores", chain), "xavier-gaye-reel-son")

    music = build_music(DURATION)
    master(music, "musique", "loudnorm=I=-14:TP=-1.5:LRA=9")
    # Musique sous les effets (~ -9 dB), baissée à chaque effet
    mus = music / (np.sqrt((music ** 2).mean()) + 1e-9) * 0.065
    mix = sfx / (np.abs(sfx).max() + 1e-9) * 0.9 + duck(mus, sfx)
    mix /= np.abs(mix).max() + 1e-9
    mux(master(mix, "bande-son-complete", "acompressor=threshold=-20dB:ratio=3:attack=3:release=150:makeup=1.5,"
                                          "alimiter=limit=0.89,loudnorm=I=-14:TP=-1.5:LRA=9"),
        "xavier-gaye-reel-musique")


if __name__ == "__main__":
    main()
