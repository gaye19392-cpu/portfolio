"""
Génère la voix off du Reel calée sur l'animation, puis l'assemble avec la vidéo.

Deux moteurs de synthèse vocale :
  --engine coqui   voix française native CSS10 (VITS, entraînée sur des livres audio français) — par défaut
      pip install coqui-tts soundfile
      modèle : https://github.com/coqui-ai/TTS/releases/download/v0.8.0_models/tts_models--fr--css10--vits.zip
      python motion/voiceover.py --engine coqui --models <dossier dézippé>
  --engine kokoro  voix ff_siwis (Kokoro)
      pip install kokoro-onnx soundfile
      modèles : https://github.com/thewh1teagle/kokoro-onnx/releases (model-files-v1.0)
      python motion/voiceover.py --engine kokoro --models <dossier kokoro-v1.0.onnx + voices-v1.0.bin>

Sortie : motion/out/<nom>.wav et motion/out/<nom>.mp4 (par défaut xavier-gaye-reel-voix)

Le texte prononcé est écrit « à l'oreille » et uniquement avec des mots français, sinon le
moteur bascule en phonétique anglaise et déforme les mots :
  « Design » → « Dizaillne », « designer » → « Dizailleneur », « web » → « ouèbe »,
  « WhatsApp » → « Wattsape », « Gaye » → « Gaï ».
"""
import argparse
import json
import subprocess
from pathlib import Path

import numpy as np
import soundfile as sf

HERE = Path(__file__).parent
OUT = HERE / "out"
DURATION = 27.0
MAX_SPEED = 1.12  # au-delà, la voix sonne précipitée

# (début en s, fin maximale en s, texte prononcé) — calés sur motion/promo.html
SCRIPT = [
    (0.05, 2.45, "Dizaillne. Code. Impact."),
    (2.55, 6.25, "Xavier Gaï. Dizailleneur et développeur ouèbe, à Dakar."),
    (6.35, 7.55, "Je crée des marques,"),
    (7.60, 8.62, "des sites internet,"),
    (8.66, 9.44, "des applis,"),
    (9.48, 10.6, "et des contenus."),
    (11.0, 13.5, "Six projets, conçus de A à Z,"),
    (13.7, 15.4, "dont trois déjà en ligne."),
    (15.6, 17.3, "Chaque détail compte."),
    (17.5, 20.25, "Huit outils. Cent pour cent sur mesure."),
    (20.35, 22.85, "Votre projet mérite un dizaillne qui marque."),
    (22.95, 24.7, "Écrivez-moi sur Wattsape !"),
    (24.8, 26.9, "Xavier Gaï. Lien en bio."),
]


class KokoroEngine:
    def __init__(self, models, voice):
        import phonemizer
        from kokoro_onnx import Kokoro

        m = Path(models)
        self.k = Kokoro(str(m / "kokoro-v1.0.onnx"), str(m / "voices-v1.0.bin"))
        self.voice = voice or "ff_siwis"
        self.phonemizer = phonemizer

    def say(self, text, speed):
        # Phonétisation française en retirant les marqueurs de langue « (en) … (fr) »,
        # que Kokoro lirait sinon comme des lettres.
        ph = self.phonemizer.phonemize(text, "fr-fr", preserve_punctuation=True, with_stress=True,
                                       language_switch="remove-flags")
        ph = "".join(c for c in ph if c in self.k.tokenizer.vocab).strip()
        samples, sr = self.k.create(ph, voice=self.voice, speed=speed, is_phonemes=True)
        return np.asarray(samples, dtype=np.float32), sr


class CoquiEngine:
    def __init__(self, models, voice):
        from TTS.api import TTS

        m = Path(models)
        model = next(m.rglob("model_file.pth*"))
        config = next(m.rglob("config.json"))
        # Le config publié pointe vers le disque de son auteur : on le redirige vers les fichiers locaux.
        txt = config.read_text()
        cfg = json.loads(txt)
        speakers = config.parent / "speaker_ids.json"

        def fix(d):
            for key, val in d.items():
                if isinstance(val, dict):
                    fix(val)
                elif key == "speakers_file" and val and not Path(val).exists():
                    d[key] = str(speakers)

        fix(cfg)
        local = config.parent / "config.local.json"
        local.write_text(json.dumps(cfg, indent=2))
        self.tts = TTS(model_path=str(model), config_path=str(local), progress_bar=False)
        self.model = self.tts.synthesizer.tts_model
        self.base = float(getattr(self.model, "length_scale", 1.0))
        self.speaker = None
        if speakers.exists() and self.tts.is_multi_speaker:
            self.speaker = voice or next(iter(json.loads(speakers.read_text())))

    def say(self, text, speed):
        self.model.length_scale = self.base / speed
        kw = {"speaker": self.speaker} if self.speaker else {}
        wav = self.tts.tts(text, split_sentences=False, **kw)
        return np.asarray(wav, dtype=np.float32), self.tts.synthesizer.output_sample_rate


def trim(x, sr, thr=0.02, pad=0.03):
    idx = np.where(np.abs(x) > thr * (np.abs(x).max() + 1e-9))[0]
    if len(idx) == 0:
        return x
    a = max(0, idx[0] - int(pad * sr))
    b = min(len(x), idx[-1] + int(pad * sr))
    return x[a:b]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--engine", choices=["coqui", "kokoro"], default="coqui")
    ap.add_argument("--models", required=True)
    ap.add_argument("--voice", default=None)
    ap.add_argument("--speed", type=float, default=1.0)
    ap.add_argument("--name", default="xavier-gaye-reel-voix")
    a = ap.parse_args()
    eng = (CoquiEngine if a.engine == "coqui" else KokoroEngine)(a.models, a.voice)

    track, sr0, report = None, None, []
    for start, end, text in SCRIPT:
        window, speed = end - start, a.speed
        for _ in range(5):
            samples, sr = eng.say(text, speed)
            seg = trim(samples, sr)
            dur = len(seg) / sr
            if dur <= window or speed >= MAX_SPEED:
                break
            speed = min(MAX_SPEED, speed * dur / window * 1.03)
        if track is None:
            sr0 = sr
            track = np.zeros(int(DURATION * sr), dtype=np.float32)
        seg = seg / (np.abs(seg).max() + 1e-9) * 0.8
        i = int(start * sr0)
        seg = seg[: len(track) - i]
        track[i: i + len(seg)] += seg
        report.append({"start": start, "end": round(start + dur, 2), "max": end, "speed": round(speed, 2), "text": text})

    OUT.mkdir(exist_ok=True)
    raw = OUT / "voix-off-brute.wav"
    sf.write(raw, track, sr0)
    print("RAPPORT " + json.dumps(report, ensure_ascii=False))

    # Traitement voix : passe-haut, léger compresseur, normalisation réseaux sociaux (-14 LUFS)
    wav = OUT / f"{a.name}.wav"
    subprocess.run([
        "ffmpeg", "-y", "-loglevel", "error", "-i", str(raw),
        "-af", "highpass=f=80,acompressor=threshold=-20dB:ratio=3:attack=5:release=80,"
               "loudnorm=I=-14:TP=-1.5:LRA=7,aresample=48000",
        "-ar", "48000", str(wav),
    ], check=True)
    raw.unlink()

    video = OUT / "xavier-gaye-reel.mp4"
    final = OUT / f"{a.name}.mp4"
    subprocess.run([
        "ffmpeg", "-y", "-loglevel", "error", "-i", str(video), "-i", str(wav),
        "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k",
        "-shortest", "-movflags", "+faststart", str(final),
    ], check=True)
    print("OK →", final)


if __name__ == "__main__":
    main()
