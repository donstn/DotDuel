# Game sound sources

All cues are rebuilt by `python godot/tools/make_sounds.py` from the shared sound
library (`C:/Users/onemu/Documents/SoundLibrary`); each is loudness-matched to the
synthesized cue it replaces. Anything missing falls back to `synth/`.

## real/ (committed)
- `forest/place1-*`, `place2-*`: Kenney Impact Sounds, `impactGlass_light_000..004`, CC0
  (kenney.nl). Player 2 = the same taps a minor third higher.
- `forest/line1..9`: celesta arpeggios (same notes as the old synth) rendered with the
  FluidR3 GM SoundFont by Frank Wen, MIT licence.

## licensed/ (NOT committed, see .gitignore)
Cut from the Sonniss "GDC Game Audio Bundle": the licence allows use in commercial
games without credit, but not redistributing the files themselves (so: inside the
exported game yes, in this public repo no). Never use them to train AI.
- forest/claim: Cinematic Sound Design - Hybrid Game & UI Elements, "Foley Coin Flip Single Fast"
- forest/pending: CSD Interface & Infographics, "Interface Pop High Short"
- forest/tick: CSD Interface & Infographics, "Interface Percussion Snap"
- forest/whoosh: CSD Ultra Transitions & Impacts, "Woosh Sweep Slide Infographics Basic"
- forest/deny (wrong tap): CSD UI Interaction Elements, "Deny Muted"
- forest/win: CSD Hybrid Game & UI Elements, "Game Entry Happy Short" + "Cofetti Whoosh Pluck Spill"
- forest/draw: CSD User Interface, "Interface Plucks Happy"
- forest/loss: CSD Cartoon & Animation Vol 2, "Cartoon Transition Bass Down"
- forest/clock_low: 344 Audio Antique Clocks, "You're Running Late" (first 3 s)
- forest/unlock: CB_Sounddesign Applicable Sounds, "Magic Creation 23"
- xmas/x_win: 344 Audio Christmas Vol. 1, "Magic Christmas Bells 2" (0.6-6.0 s)
- xmas/unlock: 344 Audio Christmas Vol. 1, "Wrapping Paper, Opening Present 1" + the bells
- xmas/fireside: Ivo Vicic Campfire - Bonfire FX, "24 Campfire, Dropping Fresh Pine
  Branches..." (17-39 s, looped with a 1.5 s crossfade)
- xmas/musicbox-1..3: Sonic Bat Music Boxes A 013, B 028, C 059 (menus only, every 40-90 s)

Desert Sunset keeps its own synth set (taps, lines, results) and borrows
forest deny, clock_low and unlock.
