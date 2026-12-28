# Bloodmoon's website

The landing page and the documentation, built with [Astro](https://astro.build) and
[Starlight](https://starlight.astro.build) on the [DocKit](https://github.com/themefisher/dockit-astro)
theme by Themefisher. `LICENSE` keeps DocKit's MIT notice, and
`THIRD_PARTY_NOTICES.md` those of Starlight, the fonts and the icon. The site is made of
files, and the fonts are served from the site itself. Cloudflare's Web Analytics counts the visits, without cookies; the
footer says so. One small script stands in front of the pages, see "The Worker".

```sh
npm ci
npm run dev       # http://localhost:4321, reloads as you edit
npm run build     # the site, in dist/
npm run serve     # build, then serve dist/ as Cloudflare would, with wrangler dev
npm test          # ask the built site and its Worker, as Cloudflare runs them
npx astro check   # type-check the site
```

It needs Node 22.23 or later, and a full clone: the date of each page comes from git. In a shallow
clone the pages have no dates.

## Where things are

| Where | What |
|---|---|
| `src/pages/index.astro` | The landing page |
| `src/pages/404.astro` | The page for an address that does not exist |
| `src/content/docs/docs/` | The documentation, one MDX file a page. The sidebar is in `src/lib/sidebar.mjs` |
| `src/styles/tokens.css` | Every color and typeface. Change them there and nowhere else |
| `src/styles/page.css` | What the landing page and the documentation share: scrolling, focus rings, the icon of links that leave the site |
| `src/lib/site.ts` | The addresses the site links to, and `profiles`: the pages elsewhere that are ours |
| `src/assets/brand/`, `public/` | Copies of the files of `brand/`: the mark, the lockups and the icons |
| `src/lib/golden.ts` | Reads the compiler's fixtures in `../golden` |
| `src/components/docs/` | DocKit's layout for Starlight, and the components the pages use |
| `wrangler.jsonc`, `public/_headers` | Cloudflare: the domains, static assets, the 404 page, cache headers |
| `worker/index.mjs` | What runs in front of the pages |

## Links that leave the site

They are written as any other link. `src/middleware.ts` reads the HTML of every page and gives each of them a
new tab, the icon behind its last word, and "(opens in a new tab)" for screen readers. A link that is only a
picture gets the tab and the words, no icon.

## What search engines read

`src/components/Meta.astro` writes it for every page, from `src/lib/meta.ts`: the address, the social picture,
and one graph of schema.org whose parts name each other. The build also writes the sitemap, the web manifest and
`llms.txt`.

Each page of the documentation is also there as Markdown, for programs that read text: `/docs/lint/` is also
`/docs/lint.md`. `src/lib/markdown-pages.mjs` makes it from the built page, and `llms.txt` lists them.

`bloodmoon docs` shows a copy of this Markdown. After a change of a page, `node ../manual/copy.mjs` builds the site and
writes that copy, `manual/pages.blood`: commit it too. `node ../manual/copy.mjs --check` says whether it is old, without a build.

## The Worker

`worker/index.mjs` does what files cannot. `www.bloodmoon-rbx.dev` leads to the same address without `www`, and a page
asked for with `Accept: text/markdown` is given as Markdown, the landing page as `llms.txt`. Browsers and search engines
never ask for that, and get HTML. When the script fails, the file is given as it is.

`run_worker_first` in `wrangler.jsonc` keeps all that a page loads away from it. Each request that does run it counts:
Cloudflare's paid plan has 10 million a month, then $0.30 for each further million. Files are free. `npm test`
runs it as Cloudflare would, after `npm run build`.

- Each page of the documentation has a `description` and a `searchTitle` in its head: the title in a search,
  where nobody sees the sidebar.
- A new profile of ours is one line in `profiles`. Only places that exist and are ours.
- `src/lib/pictures.ts` draws a social picture for each page while the site is built, with the page's title.
- A page with five questions or more as `###` titles is also described as questions with answers.
- `src/lib/check-pages.mjs` looks at every page that was built. The build fails on a title or description that is
  missing, too long or used twice, a picture that is not there, or a link that leaves without a new tab.

## What a page may run

`public/_headers` has a Content-Security-Policy: a browser runs the site's own scripts and that of Web Analytics, and
nothing else. Scripts inside the pages are named by the hash of their text, and that of Web Analytics by its address.
`src/lib/check-policy.mjs` fails the build when a page has one that is not named, also after an update of Starlight, and says
what to add. `astro dev` does not send the header.

## Counting visits

The snippet of Cloudflare's Web Analytics stands in `src/components/SiteFooter.astro`, with the token of `src/lib/site.ts`. In
Cloudflare the site has to be set to "Enable with JS Snippet installation". With the automatic setting Cloudflare writes
into the pages itself, and they lose their `ETag`: a browser then loads every page again.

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

## The lint rules

`/docs/rules/` is made from the tables of `../docs/lint.md` (`src/lib/rules.mjs`) and the words and examples of
`src/lib/rule-examples.mjs`. The build fails when a rule has no example. `node site/check-rules.mjs PROGRAM`, at the root, lints every
example with a `bloodmoon`: each rule has to report its bad code and to accept its good code. GitHub does it for the packages.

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
what Bloodmoon then prints. `<RepoFile>` shows a file of the repository as it is. `<SpeedTable>`,
`<SpeedFull>` and `<SpeedNotes>` read `benchmark/results`, and `<Flow>` draws the way of a file from the editor to Studio.

`as` is required: it names the files as a game would have them. A reader sees game code, never
the tests. For Flamework, keep the file name the identifiers were made from (`services@Shop`
comes from `src/services.ts`). The `-- Compiled with roblox-ts …` line is always left out.

A few pieces are typed in, since no fixture has them: configuration files, commands, and short code in
`packages`, `flamework`, `react`, `transformers`, `build-and-watch`, `test`, `lint`, `format` and `places`. Run them
again when you change them. `<Printed>` shows such output as a terminal does.

### At each release

The pages describe the last release, not `main`. The foot of each page names it, from `package.blood`.
Read these again before a release goes out:

- `<OptionList>` reads the lists of `main`. When `main` follows an option that the last release refuses,
  `still` names it for that version. Take it out once the next version is there.
- `limits`, and "Not yet" in `flamework` and `configuration`: what is missing.
- `command-line`: a command that is new. The options of `test`, `lint`, `fmt`, `pack`, `sourcemap` and `serve` are typed in there.
- `test`, `lint`, `format`, `places`: what each cannot do. `docs/lint.md`, `docs/format.md`, `docs/rojo.md` and
  `testing/notes/` have it. `format` also has figures and a version of Prettier.
- `places`, `introduction`, `limits`, `problems`: whether `serve` is still a trial.
- `first-game`: follow it once in an empty folder, word for word.

### When a page moves

Add its old address to `public/_redirects`, with the slash at the end and without it. The build fails when the
new address is not a page. `npm run serve` follows them, `npm run dev` does not.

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
against roblox-ts, the smallest of the variants shown, rounded down. Below the bars stands
only a link to `benchmark/README.md`. Where rbxts-rs is ahead, what differs in its Luau, and how far its times ranged
stand there, by hand, and on the `speed` page, where `<SpeedNotes>` follows the figures. After a new series,
put "The figures on the website" in `benchmark/README.md` right, and "In short" and the other sentences of the `speed` page.
In each group of the charts the best stands first, and in the tables the shortest time is bold.

## Deploying

The site is a Worker with static assets, `bloodmoon`, at https://bloodmoon-rbx.dev:
`wrangler.jsonc` says so. Whoever has the account builds it and runs `npx wrangler deploy` in `site/`.

Between two releases `main` already describes the next one, so what is online comes from the branch `site-live`. It
starts at the commit of a release, and gets from `main`, by `git cherry-pick`, only what holds for that release.

A build for another address sets `SITE_URL`, which makes the absolute links, such as that of the
social preview.
