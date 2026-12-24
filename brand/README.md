# Bloodmoon brand

The mark is a blood moon: a thick crescent whose lower horn melts into a drip, with a drop
falling from it. It comes in two forms with one outline. The painted moon is a gouache-style
poster print, for the README, the landing page, the social image and the app icon, at 64
pixels and up. The flat mark is one red, or three, for smaller sizes and one-color use.

The originals are in [`source/`](source/README.md): `logo.png`, `night.png` and `small.svg`,
with `render.py`, which draws all three. Every file here is made from them. Do not redraw or
retouch the painting.

## Files

| File | What it is |
|---|---|
| `moon-1024.png`, `moon-1024.webp`, `moon-512.png`, `moon-512.webp` | The painted moon, transparent, cropped to its outline. The number is the height in pixels |
| `lockup-stacked.png`, `lockup-stacked-dark.png` | The painted moon above the name, for light and dark backgrounds, at twice the size they are shown. The top of the README uses them at 280 pixels wide |
| `lockup-painted.png`, `lockup-painted-dark.png` | The painted moon beside the name, at twice the size of a 78-pixel-high lockup |
| `mark.svg` | The flat mark in three colors, on any background, from 32 pixels up. It is `source/small.svg` |
| `mark-mono.svg` | The flat mark's outline in `currentColor` |
| `mark-black.svg`, `mark-white.svg` | The outline in one fixed color, for print and for photos |
| `mark-16.svg`, `mark-16-mono.svg` | The mark drawn for 16 pixels, below 32 |
| `lockup.svg`, `lockup-dark.svg` | The flat mark beside the name, for light and dark backgrounds, from 40 pixels high |
| `lockup-mono.svg` | The outline and the name in `currentColor` |
| `favicon.svg`, `favicon.ico` | The favicon. The SVG is `mark-16.svg`; the ICO holds it at 16 pixels and `mark.svg` at 32 and 48 |
| `icon.svg`, `icon-512.png`, `apple-touch-icon.png` | `source/night.png`: the painted moon on its night, for avatars and app icons. `icon.svg` holds it as a 512-pixel WebP |
| `social-preview.png` | The repository's social preview, 1280 by 640: `night.png` at 640, extended with the night's plum |

`mark-16.svg` is the same crescent at 16 pixels. Its drip is two pixels wide and lands on
whole pixels, and it ends in one drop of two pixels after a clear gap. `small.svg`'s neck
and falling drop are under a pixel wide at that size, and disappear. Keep clear space of a
quarter of the mark's width around any of them.

On white, the peach limb of the painting has little contrast: the palest peach is 1.2:1 on
`#FFFFFF`. The colors behind it are darker, so the outline still reads at 280 pixels and up,
and the lockups have no line or shadow around the painting. On a light background, do not
show the painting smaller than 64 pixels: use the flat mark.

The PNG and WebP files were made from the originals with sharp (libvips), resized with
Lanczos. Text in every file is converted to outlines, so no file needs a font.

## Colors

The interface colors:

| Role | Light | Dark |
|---|---|---|
| Red: buttons, highlights | `#D9402F` | `#D9402F` |
| Red for text and links | `#B0261F` | `#F07360` |
| Ink: body text | `#1B1517` | `#F3ECE6` |
| Paper: background | `#FAF6F2` | `#141012` |
| Muted text | `#6B6062` | `#A89C9A` |
| Lines and borders | `#E6DED8` | `#2E2629` |

`#D9402F` has a contrast of 4.1:1 on the light paper and 4.3:1 on the dark one, enough for a
graphic on both. Text in red uses the second row: 6.2:1 on the light paper and 6.6:1 on the
dark. Muted text is 5.6:1 and 7.1:1. The flat mark's red, `#D8392D`, is the painting's own and
is 4.3:1 and 4.1:1 on the two papers.

### The painting's palette

`PALETTE`, `NIGHT` and `NIGHT_HI` in `source/render.py`. The moon is painted in tones 1 to 7,
from wine to peach, each with its own hue; the grain at their edges does the shading.

| Token | Color | Note |
|---|---|---|
| `plum-black` | `#2E0B22` | The deepest accents only. `render.py` does not paint the moon with it |
| `wine` | `#5A102C` | |
| `crimson` | `#93172E` | |
| `blood` | `#C92B2B` | |
| `vermilion` | `#E85533` | |
| `coral` | `#F58B4F` | |
| `peach` | `#FBBF86` | Also the specks of `night.png` |
| `pale-peach` | `#FEE3BE` | Highlights only |
| `night` | `#150A1C` | The night behind the moon in `night.png` |
| `night-hi` | `#2A102B` | The unlit disc and the haze outside the lit limb, in stipple |

The flat mark uses three: `#D8392D` for the body, `#8E182C` for the shade along the inner
edge, and `#F9A56B` for the light along the limb. On the night, the name is `#F3ECE6`
(16:1) and muted text `#A89C9A` (7.2:1).

## Typefaces

All three are under the SIL Open Font License 1.1 and available as woff2 from Fontsource.

| Use | Typeface |
|---|---|
| The name in the lockups, and display headings | [Jost](https://fontsource.org/fonts/jost), weight 500 |
| Text | [Inter](https://fontsource.org/fonts/inter), 400 and 600 |
| Code | [JetBrains Mono](https://fontsource.org/fonts/jetbrains-mono), 400 |

The name is always written in lowercase in the lockups, `bloodmoon`, and as Bloodmoon in text.
