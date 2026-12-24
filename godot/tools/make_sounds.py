"""Builds the game's recorded sound cues from the shared sound library.

    python godot/tools/make_sounds.py          (from the repo root; needs numpy + ffmpeg)

Reads C:/Users/onemu/Documents/SoundLibrary (override with SOUNDLIB=...).
Every cue is matched in loudness (RMS) to the synthesized cue it replaces, so
the mix keeps the balance that was approved by ear.

Outputs:
  godot/assets/audio/real/forest/  Kenney (CC0) dot taps + FluidR3 (MIT) celesta
                                   line arpeggios. Committed.
  godot/assets/audio/licensed/     cut from the Sonniss GDC bundle. NOT committed
                                   (.gitignore): the licence allows them inside the
                                   game but not as files in a public repo. Without
                                   this folder the game falls back to the synth cues.
"""
import os, subprocess, sys, tempfile
import numpy as np

SR = 44100
LIB = os.environ.get("SOUNDLIB", "C:/Users/onemu/Documents/SoundLibrary")
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets", "audio")
SYNTH = os.path.join(ROOT, "synth")
SON = os.path.join(LIB, "Sonniss")
KEN = os.path.join(LIB, "Kenney", "impact")
sys.path.insert(0, LIB)
import soundlib  # noqa: E402


def load(path, start=0.0, dur=None):
    cmd = ["ffmpeg", "-v", "error", "-ss", str(start)]
    if dur:
        cmd += ["-t", str(dur)]
    # B-format (Ambix) files: channel 0 is the omni W channel.
    cmd += ["-i", path, "-af", "pan=mono|c0=c0" if "Ambix" in path else "aformat=channel_layouts=mono",
            "-ar", str(SR), "-f", "f32le", "-"]
    return np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.float32).copy()


def rms(a):
    return float(np.sqrt(np.mean(a.astype(np.float64) ** 2)) + 1e-12)


def active_rms(a):
    """RMS of the louder part only, so a short hit isn't judged by its silent tail."""
    env = np.sqrt(np.convolve(a.astype(np.float64) ** 2, np.ones(441) / 441, "same"))
    keep = env > env.max() * 0.1
    return rms(a[keep]) if keep.any() else rms(a)


def ref(set_name, cue):
    return active_rms(load(os.path.join(SYNTH, set_name, cue + ".ogg")))


def fade(a, fin=0.003, fout=0.05):
    a = a.copy()
    n = min(len(a), int(fin * SR))
    if n:
        a[:n] *= np.linspace(0, 1, n)
    n = min(len(a), int(fout * SR))
    if n:
        a[-n:] *= np.linspace(1, 0, n) ** 2
    return a


def trim_silence(a, db=-50):
    thr = np.abs(a).max() * 10 ** (db / 20)
    idx = np.nonzero(np.abs(a) > thr)[0]
    return a[max(0, idx[0] - 40): idx[-1] + 1] if len(idx) else a


def level(a, target_rms, ceiling=0.89):
    a = a * (target_rms / active_rms(a))
    peak = np.abs(a).max()
    return a * (ceiling / peak) if peak > ceiling else a


def save(a, *parts):
    out = os.path.join(ROOT, *parts) + ".ogg"
    os.makedirs(os.path.dirname(out), exist_ok=True)
    with tempfile.NamedTemporaryFile(suffix=".f32", delete=False) as f:
        f.write(np.clip(a, -1, 1).astype(np.float32).tobytes())
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", f.name,
                    "-c:a", "libvorbis", "-q:a", "4", out], check=True)
    os.unlink(f.name)
    print("  %-34s %.2f s" % (os.path.relpath(out, ROOT), len(a) / SR))


def pitch(a, ratio):
    """Resample: ratio > 1 is higher and shorter (like a smaller glass)."""
    x = np.arange(0, len(a) - 1, ratio)
    return np.interp(x, np.arange(len(a)), a).astype(np.float32)


def loop(a, xf=1.5):
    """Seamless loop: the tail crossfades (equal power) into the head."""
    n = int(xf * SR)
    t = np.linspace(0, 1, n)
    head, body, tail = a[:n], a[n:-n], a[-n:]
    return np.concatenate([body, tail * np.cos(t * np.pi / 2) + head * np.sin(t * np.pi / 2)])


def mix(*parts):
    """parts: (signal, start seconds, gain)."""
    end = max(int(s * SR) + len(x) for x, s, _ in parts)
    out = np.zeros(end, np.float32)
    for x, s, g in parts:
        i = int(s * SR)
        out[i:i + len(x)] += x * g
    return out


def son(pack, name):
    return os.path.join(SON, pack, name)


CSD = "Cinematic Sound Design - "
NOTES = [72, 74, 76, 79, 81, 84, 86, 88, 91]  # sfx.gd NOTES as MIDI (C5 ... G6)


def committed():
    print("real/forest (committed):")
    place = ref("forest", "place1")
    for i in range(5):
        g = trim_silence(load(os.path.join(KEN, "impactGlass_light_%03d.ogg" % i)))
        save(fade(level(g, place)), "real", "forest", "place1-%d" % (i + 1))
        # Player 2: the same glass, a minor third higher (the synth set used E5 / G5).
        save(fade(level(pitch(g, 2 ** (3 / 12)), place)), "real", "forest", "place2-%d" % (i + 1))
    tmp = os.path.join(tempfile.gettempdir(), "dd_line.wav")
    for n in range(1, 10):
        arp = [NOTES[min(i + n // 3, len(NOTES) - 1)] for i in range(min(n, 6))]
        soundlib.notes([(0.02 + i * 0.055, 0.5, m, 100) for i, m in enumerate(arp)], 8, tmp, gain=0.8)  # 8 = celesta
        a = trim_silence(load(tmp), -60)[: int((0.055 * len(arp) + 0.9) * SR)]
        save(fade(level(a, ref("forest", "line%d" % n)), 0.002, 0.3), "real", "forest", "line%d" % n)


def licensed():
    if not os.path.isdir(SON):
        print("Sonniss bundle not found at", SON, "- skipping licensed cues")
        return
    print("licensed (git-ignored):")
    f = lambda a, *p: save(a, "licensed", *p)
    tick = ref("forest", "tick")
    f(fade(level(trim_silence(load(son(CSD + "Hybrid Game & UI Elements", "Foley Coin Flip Single Fast.wav"))), ref("forest", "claim"))), "forest", "claim")
    f(fade(level(trim_silence(load(son(CSD + "Interface & Infographics", "Interface Pop High Short.wav"))), ref("forest", "pending"))), "forest", "pending")
    f(fade(level(trim_silence(load(son(CSD + "Interface & Infographics", "Interface Percussion Snap.wav"))), tick)), "forest", "tick")
    f(fade(level(trim_silence(load(son(CSD + "Ultra Transitions & Impacts", "Woosh Sweep Slide Infographics Basic.wav"))), ref("forest", "whoosh")), 0.01, 0.08), "forest", "whoosh")
    f(fade(level(trim_silence(load(son(CSD + "UI Interaction Elements", "Deny Muted.wav"))), tick * 1.4)), "forest", "deny")
    line8 = ref("forest", "line8")
    entry = trim_silence(load(son(CSD + "Hybrid Game & UI Elements", "Game Entry Happy Short.wav")))
    confetti = trim_silence(load(son(CSD + "Hybrid Game & UI Elements", "Cofetti Whoosh Pluck Spill.wav")))
    f(fade(level(mix((entry, 0, 1.0), (confetti, 0.12, 0.7)), line8), 0.003, 0.4), "forest", "win")
    f(fade(level(trim_silence(load(son(CSD + "User Interface", "Interface Plucks Happy.wav"))), line8 * 0.8), 0.003, 0.2), "forest", "draw")
    f(fade(level(trim_silence(load(son(CSD + "Cartoon & Animation Vol 2", "Cartoon Transition Bass Down.wav"))), line8 * 0.7), 0.003, 0.5), "forest", "loss")
    f(fade(level(load(son("344 Audio - Antique Clocks", "CLOCKTick_You're Running Late _344 Audio_Antique Clocks.wav"), 0, 3.0), tick * 1.6), 0.003, 0.4), "forest", "clock_low")
    f(fade(level(trim_silence(load(son("CB_Sounddesign - Applicable Sounds - Organic UI and Building Games SFX", "GAMEMisc_Magic Creation 23_CB Sounddesign_APPlicable Sounds.wav"))), line8), 0.003, 0.6), "forest", "unlock")

    xwin = ref("xmas", "x_win")
    bells = load(son("344 Audio - Christmas Vol. 1", "MAGMisc_Magic Christmas Bells 2_344 Audio_Christmas.wav"), 0.6, 5.4)
    f(fade(level(bells, xwin), 0.05, 1.5), "xmas", "x_win")
    paper = load(son("344 Audio - Christmas Vol. 1", "MAGMisc_Wrapping Paper, Opening Present 1_344 Audio_Christmas.wav"), 0.3, 1.5)
    f(fade(level(mix((paper, 0, 1.0), (bells[: int(2.5 * SR)], 0.9, 0.6)), xwin), 0.01, 0.8), "xmas", "unlock")
    fire = load(son("Ivo Vicic - Campfire - Bonfire FX", "24 Campfire, Dropping Fresh Pine Branches in Fire, Crackling, Sizzling Strong, Close 02.wav"), 17.0, 22.0)
    f(level(loop(fire), rms(load(os.path.join(SYNTH, "xmas", "fireside.ogg"))), 0.95), "xmas", "fireside")
    for i, name in enumerate(["SBmb_Music Box A 013.wav", "SBmb_Music Box B 028.wav", "SBmb_Music Box C 059.wav"]):
        f(fade(level(trim_silence(load(son("Sonic Bat - Music Boxes", name))), xwin * 0.6), 0.005, 0.4), "xmas", "musicbox-%d" % (i + 1))


if __name__ == "__main__":
    committed()
    licensed()
