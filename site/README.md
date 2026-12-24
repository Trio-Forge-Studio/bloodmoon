# Bloodmoon's website

The landing page and the documentation, built with [Astro](https://astro.build) and
[Starlight](https://starlight.astro.build) on the [DocKit](https://github.com/themefisher/dockit-astro)
theme by Themefisher. `LICENSE` keeps DocKit's MIT notice. The site is fully static: no server
code, no analytics, no tracking, and the fonts are served from the site itself.

```sh
npm ci
npm run dev       # http://localhost:4321, reloads as you edit
npm run build     # the site, in dist/
npm run serve     # build, then serve dist/ as Cloudflare would, with wrangler dev
npx astro check   # type-check the site
```

It needs Node 22.23 or later.

## Where things are

| Where | What |
|---|---|
| `src/pages/index.astro` | The landing page |
| `src/pages/404.astro` | The page for an address that does not exist |
| `src/content/docs/docs/` | The documentation, one MDX file a page. The sidebar is in `astro.config.mjs` |
| `src/styles/tokens.css` | Every color and typeface. Change them there and nowhere else |
| `src/assets/brand/`, `public/` | Copies of the files of `brand/`: the mark, the lockups and the icons |
| `src/lib/golden.ts` | Reads the compiler's fixtures in `../golden` |
| `src/components/docs/` | DocKit's layout for Starlight, and the components the pages use |
| `wrangler.jsonc`, `public/_headers` | Cloudflare: static assets, the 404 page, cache headers |

## The moon

The landing page's moon is the painting of `brand/source/logo.png`, never retouched.
`npm run moon -- ../brand/source/logo.png` crops its transparent margin and writes AVIF and WebP
at 400 to 1040 pixels into `src/assets/brand/moon/`, with `moon.json`: the size of the crop and
the line between the bulb and the falling drop. The page shows the picture twice, cut at that
line, so that only the drop falls; with reduced motion, the painting shows whole and still. The
same script draws the dry grain of the night (`grain.png`).

## Examples come from the tests

The code on the site is never typed in by hand. `src/lib/golden.ts` reads the fixtures of
`golden/` while the site is built: the TypeScript of each fixture, and the Luau that stock
roblox-ts makes of it, which Bloodmoon's tests require byte for byte. In a page:

```mdx
import { Compiled, Refused, Fact } from "../../../components/docs";

<Compiled name="chains" source={{ from: "export function deep", to: /^}$/ }}
          luau={{ from: "local function deep", to: /^end$/ }} />
<Refused name="luau" text="const x = n == 1;" />
The version is <Fact of="version" />.
```

`from` and `to` pick the lines that contain a text or match a pattern. When a fixture changes,
the page changes with it. When the lines can no longer be found, the build fails and says where,
so the documentation cannot show output that is out of date.

## Speed

The landing page has a place for speed figures that stays hidden until the benchmark has
some. It shows when `benchmark/site.json` exists at the root of the repository:

```json
{
  "title": "How long a build takes",
  "project": "What was compiled, and how big it is",
  "machine": "The computer it ran on",
  "date": "2027-01-15",
  "rows": [{ "label": "Full build", "rbxtsc": 10.2, "bloodmoon": 0.9, "unit": "s" }],
  "source": "benchmark/README.md"
}
```

## Deploying

Not yet: the owner decides when, and on which domain. `wrangler.jsonc` describes a Worker with
static assets and no script. When the time comes, set `SITE_URL` to the address while building
(it makes the social preview's link absolute), add a `routes` entry for the domain, and run
`npx wrangler deploy`.
