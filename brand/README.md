# Bloodmoon brand

The mark is a moon drawn as four lines of code. The two middle lines are indented, one level
and then two, and the indents are the shadow on the moon. It is one shape in one color, so the
same file works on light and dark backgrounds.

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
| `concepts/` | The two other candidates, Offset and Umbra, and sheets that compare all three |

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

## Typefaces

All three are under the SIL Open Font License 1.1 and available as woff2 from Fontsource.

| Use | Typeface |
|---|---|
| The name in the lockup, and display headings | [Jost](https://fontsource.org/fonts/jost), weight 500 |
| Text | [Inter](https://fontsource.org/fonts/inter), 400 and 600 |
| Code | [JetBrains Mono](https://fontsource.org/fonts/jetbrains-mono), 400 |

The name is always written in lowercase in the lockup, `bloodmoon`, and as Bloodmoon in text.

## Other candidates

`concepts/` keeps the two marks that were not chosen, with full color and one-color versions:

- **Offset.** A moon cut along its middle, the lower half moved to the right: the same shape
  in another form, as a program is when it is compiled. Its upper half is ink, so it needs
  `offset-dark.svg` on dark backgrounds.
- **Umbra.** A moon inside the Earth's shadow, whose edge is a circle more than twice its size, as in a
  real lunar eclipse. It is the most literal of the three, and its dark part is faint on dark
  backgrounds.

`concepts/compare-small.png` shows the three at 16, 32 and 128 pixels on light and dark, and
magnified at 16 and 32. `concepts/compare-large.png` shows them at 512.
