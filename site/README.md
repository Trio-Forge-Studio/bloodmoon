# Bloodmoon's website

The landing page and the documentation, built with [Astro](https://astro.build) and
[Starlight](https://starlight.astro.build) on the [DocKit](https://github.com/themefisher/dockit-astro)
theme by Themefisher. `LICENSE` keeps DocKit's MIT notice, and
`THIRD_PARTY_NOTICES.md` those of Starlight and the fonts. The site is fully static: no server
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

The night is near black, `#0B0909`, with no violet, so that the blood red of the painting,
`#C92B2B`, is the one colour. A faint red light sits behind the moon. `npm run social` draws
`public/social-preview.png` on that night: the brand's social preview, with the moon, the name in
outlines from `brand/lockup-dark.svg`, and its line lifted off the plum. `brand/` is not changed.

## Examples come from the tests

The code on the site is never typed in by hand. `src/lib/golden.ts` reads the fixtures of
`golden/` while the site is built: the TypeScript of each fixture, and the Luau that roblox-ts
makes of it, which Bloodmoon's tests require byte for byte. In a page:

```mdx
import { Compiled, Refused } from "../../../components/docs";

<Compiled name="chains" as={["src/shared/tree.ts", "out/shared/tree.luau"]}
          source={{ from: "export function deep", to: /^}$/ }}
          luau={{ from: "local function deep", to: /^end$/ }} />
<Refused name="luau" text="const x = n == 1;" as="src/shared/rules.ts" />
```

`from` and `to` pick the lines that contain a text or match a pattern. When a fixture changes,
the page changes with it. When the lines can no longer be found, the build fails and says where,
so the documentation cannot show output that is out of date.

`<Mistake>` does it for the first game, `golden/projects/moon`: it puts a mistake into a file and shows
what Bloodmoon then prints. `<RepoFile>` shows a file of the repository as it is. `<SpeedTable>` reads
`benchmark/results`, and `<Flow>` draws the way of a file from the editor to Studio.

`as` is required: it names the files as a game would have them. A reader sees game code, never
the tests. For Flamework, keep the file name the identifiers were made from (`services@Shop`
comes from `src/services.ts`). The `-- Compiled with roblox-ts …` line is always left out.

A few pieces are typed in, since no fixture has them: configuration files, commands, and short code in
`packages`, `flamework`, `react`, `transformers`, `build-and-watch`, `test`, `lint`, `format` and `places`. Run them
again when you change them. `<Printed>` shows such output as a terminal does.

### At each release

The pages describe the last release, not `main`. The foot of each page names it, from `package.blood`.
Read these again before a release goes out:

- `limits`, and "Not yet" in `flamework` and `configuration`: what is missing.
- `command-line`: a command that is new. The options of `test`, `lint`, `fmt`, `pack`, `sourcemap` and `serve` are typed in there.
- `test`, `lint`, `format`, `places`: what each cannot do. `docs/lint.md`, `docs/format.md`, `docs/rojo.md` and
  `testing/notes/` have it. `format` also has figures and a version of Prettier.
- `places`, `introduction`, `limits`, `problems`: whether `serve` is still a trial.
- `first-game`: follow it once in an empty folder, word for word.

### When a page moves

Add its old address to `redirects` in `astro.config.mjs`. The build writes a small page there that sends
the reader on, so it needs nothing from Cloudflare.

### What a page may not show

The pages speak of roblox-ts@next, never of the exact version, and never of the test folders.
`src/lib/no-plumbing.mjs` fails the build when the HTML of a page holds `golden/` or `oracle/`
or `3.0.0-dev` (both allowed only in `contributing`).

## Speed

Right after the hero, the landing page shows a full build of the benchmark's medium game,
without and with Flamework: time and peak memory of roblox-ts, rbxts-rs and Bloodmoon, and the time
of a build again with nothing changed (the `noop` scenario), when every variant shown has it.
`Speed.astro` reads every `benchmark/results/*.json` while building, and takes each variant from the
newest run that has all three. A variant shows only when every build finished and Bloodmoon wrote the
same Luau as roblox-ts for every file; with none, the section is not there. The headline ratios are
against roblox-ts, the smallest of the variants shown, rounded down. The text below the bars says where
rbxts-rs is ahead, what differs in its Luau, and how far its times ranged; it follows the figures too.

## Deploying

The site is a Worker with static assets and no script, `bloodmoon`, at https://bloodmoon-rbx.dev:
`wrangler.jsonc` says so. Whoever has the account builds it and runs `npx wrangler deploy` in `site/`.
A build for another address sets `SITE_URL`, which makes the absolute links, such as that of the
social preview.
