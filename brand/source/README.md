# The painted moon

- **Idea.** A poster print: seven flat tones from plum-wine through blood red to peach, each with its own hue; the grain at their edges does the shading, no gradients and no glow on the mark.
- **Outline.** Two circles make the crescent. Where the inner one is level, the outline leaves it, turns over in a round shoulder and falls: the drip is one sweep of circles that thins from the horn's width to the neck, then a bulb. Bulb, drop and craters come from one series of radii, each the last divided by φ (0.162, 0.100, 0.062, 0.038, 0.024 R); the gap under the bulb is one bulb.
- **Light.** One, from the lower left (the fat side). It sets the bands of the moon, the shadow and lit wall of every crater, the lit edge of drip and drop, and their small crescent highlights.
- **Grain.** Stipple plus dry-brush streaks that run along circles around the moon's centre, and straight down in the blood, where the edges also break up less (wetter). Two seas and five craters are placed shapes.
- **How.** `render.py` only: numpy, scipy and Pillow, no outside image or brush. `uv run --no-project --with numpy --with scipy --with pillow python render.py --out DIR` writes `logo.png`, `night.png` and `small.svg` (about 4 minutes).
- **small.svg.** The same outline, with neck and drop thickened so they survive at 16 px; three colors.
- **Limits.** The peach limb has little contrast on white paper. The grain has one fixed scale, so below 64 px it averages into a soft gradient: use `small.svg` there.
