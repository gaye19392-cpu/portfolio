"""
Génère la voix off du Reel (Kokoro TTS, voix française) calée sur l'animation,
puis l'assemble avec la vidéo.

    pip install kokoro-onnx soundfile
    # modèles : https://github.com/thewh1teagle/kokoro-onnx/releases (model-files-v1.0)
    python motion/voiceover.py --models <dossier contenant kokoro-v1.0.onnx et voices-v1.0.bin>

Sortie : motion/out/voix-off.wav et motion/out/xavier-gaye-reel-voix.mp4
Le texte est écrit pour être bien prononcé : « Gaye » → « Gaï », « designer » → « Dizailleneur ».
"""
import argparse
import json
import subprocess
from pathlib import Path

import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro

HERE = Path(__file__).parent
OUT = HERE / "out"
SR = 24000
DURATION = 27.0

# (début en s, fin maximale en s, texte prononcé) — calés sur motion/promo.html
SCRIPT = [
    (0.05, 2.45, "Design. Code. Impact."),
    (2.55, 6.25, "Xavier Gaï. Dizailleneur d'interfaces et développeur web, à Dakar."),
    (6.35, 7.55, "Je crée des marques,"),
    (7.60, 8.50, "des sites web,"),
    (8.64, 9.42, "des applis,"),
    (9.47, 10.6, "et des contenus."),
    (11.0, 13.5, "Six projets, conçus de A à Z,"),
    (13.7, 15.4, "dont trois déjà en ligne."),
    (15.6, 17.3, "Chaque détail compte."),
    (17.6, 20.2, "Huit outils maîtrisés. Cent pour cent sur mesure."),
    (20.35, 22.85, "Votre projet mérite un design qui marque."),
    (22.95, 24.7, "Écrivez-moi sur WhatsApp !"),
    (24.8, 26.9, "Xavier Gaï. Lien en bio."),
]


def trim(x, thr=0.01, pad=0.03):
    idx = np.where(np.abs(x) > thr)[0]
    if len(idx) == 0:
        return x
    a = max(0, idx[0] - int(pad * SR))
    b = min(len(x), idx[-1] + int(pad * SR))
    return x[a:b]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--models", required=True)
    ap.add_argument("--voice", default="ff_siwis")
    ap.add_argument("--speed", type=float, default=1.0)
    a = ap.parse_args()
    m = Path(a.models)
    k = Kokoro(str(m / "kokoro-v1.0.onnx"), str(m / "voices-v1.0.bin"))

    track = np.zeros(int(DURATION * SR), dtype=np.float32)
    report = []
    for start, end, text in SCRIPT:
        window = end - start
        speed = a.speed
        for _ in range(5):
            samples, sr = k.create(text, voice=a.voice, speed=speed, lang="fr-fr")
            assert sr == SR
            seg = trim(samples.astype(np.float32))
            dur = len(seg) / SR
            if dur <= window or speed >= 1.2:
                break
            speed = min(1.2, speed * dur / window * 1.03)
        i = int(start * SR)
        seg = seg[: len(track) - i]
        track[i : i + len(seg)] += seg
        report.append({"start": start, "end": round(start + dur, 2), "max": end, "speed": round(speed, 2), "text": text})

    OUT.mkdir(exist_ok=True)
    raw = OUT / "voix-off-brute.wav"
    sf.write(raw, track, SR)
    print(json.dumps(report, ensure_ascii=False, indent=1))

    # Traitement voix : passe-haut, léger compresseur, normalisation réseaux sociaux (-14 LUFS)
    wav = OUT / "voix-off.wav"
    subprocess.run([
        "ffmpeg", "-y", "-loglevel", "error", "-i", str(raw),
        "-af", "highpass=f=80,acompressor=threshold=-20dB:ratio=3:attack=5:release=80,"
               "loudnorm=I=-14:TP=-1.5:LRA=7,aresample=48000",
        "-ar", "48000", str(wav),
    ], check=True)
    raw.unlink()

    video = OUT / "xavier-gaye-reel.mp4"
    final = OUT / "xavier-gaye-reel-voix.mp4"
    subprocess.run([
        "ffmpeg", "-y", "-loglevel", "error", "-i", str(video), "-i", str(wav),
        "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k",
        "-shortest", "-movflags", "+faststart", str(final),
    ], check=True)
    print("OK →", final)


if __name__ == "__main__":
    main()
