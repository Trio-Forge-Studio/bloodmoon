# Bloodmoon brand

The mark is a blood moon: a thick crescent whose lower horn melts into a drip, with a drop
falling from it. It comes in two forms with the same outline. The painted moon has volume,
seas, gloss and a glow, for the README, the landing page, the social image and the app
icon. The flat mark has one red, for small sizes and one-color use.

## Files

| File | What it is |
|---|---|
| `moon.svg` | The painted moon. Square, transparent, with its glow inside the square |
| `lockup-stacked.svg`, `lockup-stacked-dark.svg` | The painted moon above the name, for light and dark backgrounds. The top of the README uses them |
| `lockup-painted.svg`, `lockup-painted-dark.svg` | The painted moon beside the name |
| `mark.svg` | The flat mark in red, on any background, from 32 pixels up |
| `mark-mono.svg` | The flat mark in `currentColor` |
| `mark-black.svg`, `mark-white.svg` | The flat mark in one fixed color, for print and for photos |
| `mark-16.svg`, `mark-16-mono.svg` | The mark drawn for 16 pixels: a thicker crescent and one drop |
| `lockup.svg`, `lockup-dark.svg` | The flat mark beside the name, for light and dark backgrounds, down to 20 pixels high |
| `lockup-mono.svg` | The same in `currentColor` |
| `favicon.svg`, `favicon.ico` | The favicon. The SVG is `mark-16.svg`; the ICO holds it at 16 pixels and `mark.svg` at 32 and 48 |
| `icon.svg`, `icon-512.png`, `apple-touch-icon.png` | The painted moon on the night sky, for avatars and app icons |
| `social-preview.svg`, `social-preview.png` | The repository's social preview, 1280 by 640 |

Below 32 pixels, use `mark-16.svg`: at that size the full mark's falling drop is lost in
the drip. Keep clear space of a quarter of the mark's width around it.

The painted moon is SVG gradients, blurs and noise, with no raster images, and `moon.svg`
is under 5 KB. Text in every SVG file is converted to outlines, so no file needs a font. The
PNG and ICO files were rendered from the SVG files with headless Chromium.

## Colors

| Role | Light | Dark |
|---|---|---|
| Red: the flat mark, buttons, highlights | `#D9402F` | `#D9402F` |
| Red for text and links | `#B0261F` | `#F07360` |
| Ink: body text | `#1B1517` | `#F3ECE6` |
| Paper: background | `#FAF6F2` | `#141012` |
| Muted text | `#6B6062` | `#A89C9A` |
| Lines and borders | `#E6DED8` | `#2E2629` |

`#D9402F` has a contrast of 4.1:1 on the light paper and 4.3:1 on the dark one, enough for a
graphic on both. Text in red uses the second row: 6.2:1 on the light paper and 6.6:1 on the
dark. Muted text is 5.6:1 and 7.1:1.

### The night palette

The colors of the painted moon and of the sky behind it.

| Token | Color | Use |
|---|---|---|
| `sky-top` | `#0B0709` | Top of the night sky |
| `sky-mid` | `#1A0A0E` | Middle of the sky, at 55% |
| `sky-bottom` | `#3B0D17` | Bottom of the sky, dark wine |
| `shadow-deep` | `#2A070B` | The darkest shadow |
| `shadow` | `#5A1119` | Shadow |
| `wine` | `#5E1420` | Deep accents on dark backgrounds |
| `blood` | `#8E1B22` | The inner edge of the crescent, and the sides of the drops |
| `ember` | `#EE5E43` | The glow, and the lit body of the moon |
| `salmon` | `#F7A08A` | The moon's lit edge |
| `highlight` | `#FFD9CC` | Gloss on the drops |

The glow is `#EE5E43` at 55% with a blur of about 5% of the moon's width, over `#B3242A` at
45% with a blur of about 12%. The stars of `icon.svg` and the social preview are small dots
of `#FFF4EE`, at 30% to 90% opacity, kept away from the moon.

## Typefaces

All three are under the SIL Open Font License 1.1 and available as woff2 from Fontsource.

| Use | Typeface |
|---|---|
| The name in the lockups, and display headings | [Jost](https://fontsource.org/fonts/jost), weight 500 |
| Text | [Inter](https://fontsource.org/fonts/inter), 400 and 600 |
| Code | [JetBrains Mono](https://fontsource.org/fonts/jetbrains-mono), 400 |

The name is always written in lowercase in the lockups, `bloodmoon`, and as Bloodmoon in text.
