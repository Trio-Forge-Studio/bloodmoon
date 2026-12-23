# Bloodmoon brand

The mark is changing to a blood moon with a crescent and a drop of blood: a painted moon on
a night sky, in deep reds, with a glow. Three proposals are in `concepts/`, and none is
chosen yet. Until then the files below still hold the earlier mark, a moon drawn as four lines
of code. Once a proposal is chosen, it will replace them under the same names, and its
painted version will become `moon.svg`.

## Files

| File | What it is |
|---|---|
| `mark.svg` | The mark in red. Use it on any background |
| `mark-mono.svg` | The mark in `currentColor`, for one-color use inline |
| `mark-black.svg`, `mark-white.svg` | The mark in one fixed color, for print and for photos |
| `lockup.svg` | The mark with the name, for light backgrounds |
| `lockup-dark.svg` | The same for dark backgrounds |
| `lockup-mono.svg` | The mark with the name in `currentColor` |
| `favicon.svg`, `favicon.ico` | The favicon. The SVG is the mark moved down by one unit, so that at 16 pixels each line starts and ends on a pixel. The ICO holds 16, 32 and 48 pixel images |
| `icon.svg`, `icon-512.png`, `apple-touch-icon.png` | The mark on a dark square, for avatars and app icons |
| `mark-512.png` | The mark alone, transparent, 512 pixels |
| `social-preview.svg`, `social-preview.png` | The repository's social preview, 1280 by 640 |
| `concepts/` | The three proposals for the new mark, and a sheet that compares them |

The drawing sits on a 32 unit grid: a circle of radius 15, cut into four lines 6 units high
with 2 units between them. The middle lines start at 8 and 14 units from the left. Keep
clear space of a quarter of the mark's width around it. The smallest size is 16 pixels; use
`favicon.svg` there.

Text in the SVG files is converted to outlines, so they need no fonts. The PNG and ICO files
were rendered from the SVG files with headless Chromium.

## Colors

| Role | Light | Dark |
|---|---|---|
| Red: the mark, buttons, highlights | `#D9402F` | `#D9402F` |
| Red for text and links | `#B0261F` | `#F07360` |
| Ink: body text | `#1B1517` | `#F3ECE6` |
| Paper: background | `#FAF6F2` | `#141012` |
| Muted text | `#6B6062` | `#A89C9A` |
| Lines and borders | `#E6DED8` | `#2E2629` |

`#D9402F` has a contrast of 4.1:1 on the light paper and 4.3:1 on the dark one, enough for a
graphic on both. Text in red uses the second row: 6.2:1 on the light paper and 6.6:1 on the
dark. Muted text is 5.6:1 and 7.1:1.

### The night palette

These are the colors of the new proposals: the sky, the moon's shadow and light, and its glow.

| Token | Color | Use |
|---|---|---|
| `sky-top` | `#0B0709` | Top of the night sky |
| `sky-mid` | `#1A0A0E` | Middle of the sky, at 55% |
| `sky-bottom` | `#3B0D17` | Bottom of the sky, dark wine |
| `shadow-deep` | `#2A070B` | The darkest part of the moon's shadow |
| `shadow` | `#5A1119` | The moon's shadow |
| `wine` | `#5E1420` | Deep accents on dark backgrounds |
| `blood` | `#8E1B22` | The shadow in the flat marks |
| `red` | `#D9402F` | The light in the flat marks, as above |
| `ember` | `#EE5E43` | The glow, and the lit part of the moon |
| `salmon` | `#F7A08A` | The lit edge of the moon |
| `highlight` | `#FFD9CC` | Gloss on the drops |

## Typefaces

All three are under the SIL Open Font License 1.1 and available as woff2 from Fontsource.

| Use | Typeface |
|---|---|
| The name in the lockup, and display headings | [Jost](https://fontsource.org/fonts/jost), weight 500 |
| Text | [Inter](https://fontsource.org/fonts/inter), 400 and 600 |
| Code | [JetBrains Mono](https://fontsource.org/fonts/jetbrains-mono), 400 |

The name is always written in lowercase in the lockup, `bloodmoon`, and as Bloodmoon in text.

## Concepts

Each folder in `concepts/` has the same mark four times: `rich.svg`, painted, for the README,
the landing page, the social image and the app icon; `simple.svg`, flat, for 16 and 32 pixels;
`mono.svg`, in `currentColor`; and `tile.svg`, the painted mark on the night sky with a few
stars. `preview.png` shows them at every size, and `concepts/compare.png` shows the three side
by side.

- **melting-crescent.** A thick crescent whose lower horn melts into a drip, with a drop
  falling from it.
- **eclipse-drip.** The whole moon in shadow. Its lit edge forms the crescent, and the drip
  leaves from it.
- **moon-drop.** The moon is a drop of blood, falling at a slant, and its lit edge is the
  crescent.

The painted versions are SVG gradients, blurs and noise, with no raster images. Each is under
7 KB, and its glow fits inside its square.
