# Working on Bloodmoon

Bloodmoon compiles TypeScript to Luau for Roblox, and has the tools around it. It is written in Blood. Read
`docs/architecture.md` for the layout, and `blood guide` or the `blood` skill, if you have it, before writing Blood.

## Principles

Decide by these. When two pull apart, the higher one wins.

1. **What a player has saved is never lost or made unreadable.** That goes before speed, comfort and a date.
2. **We build a complete toolchain of our own for making a Roblox game, from A to Z.** Compatibility with other tools holds nothing back.
3. **Agents are users, like people.** They get more types and clear errors, even where that means writing more.
4. **It is simple to use,** even when it is hard inside.
5. **There is one way to do a thing,** and one command where possible.
6. **Show it by a trial.** Do not assume it.
7. **The repository stays tidy.** Nothing is left lying around, nothing new goes to the root.
8. **The style is plain and our own.** Few words, no jargon, no decoration without a purpose.

When a choice is left open by these, read [docs/deciding.md](docs/deciding.md): how to settle it yourself, and what is not yours to settle.

## Goals

| Goal | How it is measured | On 29 December 2026 |
|---|---|---|
| No wrong Luau without an error | `node tests/scripts/run.mjs` and `node tests/fuzz/both.mjs` run programs against JavaScript | All 553 runs of 470 fixtures and all 120 random programs do as JavaScript does, but for the differences in `docs/differences.md` |
| | Faults planted on purpose are noticed | No number yet |
| No crash, and no build without an end | `node tests/scripts/typescript.mjs` and `node tests/scripts/public.mjs` | None in 9,223 tests of TypeScript and 125 public projects |
| | `node tests/scripts/broken.mjs EXE` breaks programs at random | No number kept |
| A newcomer gets from an empty folder to a published game with our tool alone | Somebody walks it before each version, and counts where another tool or a guess is needed | Two agents walked it with `main`, but for the steps in Studio: 20 places. 15 are repaired in the pages since. Open: Rojo for the sync to Studio, and 4 places in the program |
| An agent gets a task right the first time | Blind trials | No number yet |
| Builds as fast as today or faster, with no more memory | `node benchmark/run.mjs`, results in `benchmark/results/`. Nothing measures it before a change is on `main` yet | 0.1.0-alpha.9, a full build of the medium game: 0.34 s, 137 MiB |
| A whole game made and brought out with the toolchain | It is out | Not yet |

## What is right

Bloodmoon began as a copy of roblox-ts, and its bytes were the law. They no longer are.

- **The Luau does what the TypeScript does as JavaScript**, but for a written list of differences: `docs/differences.md`. What
  comes out otherwise and is not on that list is a fault, also where roblox-ts has it too.
- **TypeScript says which programs have errors.** Beyond those, Bloodmoon refuses only what it can't write rightly in Luau, or
  not yet. A type that is wrong is a fault wherever the Luau, or whether the program is taken, hangs on it. That a text, a code, a
  place or the order of errors differs is no reason for work of its own.
- **No crash, and no build that doesn't end**, whatever the program. The same program gives the same Luau, on one core and on
  many, from nothing and after an edit.

**What may change now, and what waits for a later version that may break code:**

| Now | Waits |
|---|---|
| A repair: a program does what it says, and did not | A change for which people have to edit their code, their packages or their settings |
| The same behavior, but faster or shorter, with times before and after | Other names, types or imports in what a program is written with |
| A program that is right and was refused | A program refused that was taken, unless TypeScript refuses it or its Luau was wrong |

- **A change of the Luau comes alone:** one cause for each pull request, a fixture that `tests/scripts/run.mjs` runs, the line in
  `docs/differences.md`, and a line for the changelog. If it is there for speed, also the times.
- **Not before the fixtures can say so.** They still hold every byte to stock roblox-ts, and so do the checks. A fixture will be able to
  have a Luau of our own, with its reason, once `tests/scripts/run.mjs` shows that it does what JavaScript does. Until that is on `main`,
  only a repair of what roblox-ts has right can go in.
- **Code that other people's games depend on goes on compiling as today:** Flamework's transformer, `@rbxts/react`, the packages of
  `@rbxts`. Repair what comes out wrong there. Matching them more closely is no work any more.
- What games save must stay readable. Where an order or a number ends up in saved data, say so in the pull request and the changelog.

**What the comparisons with roblox-ts are for from now on:**

| Check | What it says |
|---|---|
| `tests/scripts/run.mjs` | Whether the Luau is right. This one decides |
| `blood test` over `tests/fixtures/` | What a change changes. Each line that moves must be one you meant |
| `tests/scripts/conformance.mjs` | roblox-ts's own tests hold their own expected values: they stay a test of what the Luau does |
| `tests/scripts/typescript.mjs`, `tests/fixtures/refused/` | Which programs are allowed. "Refused by us alone", "taken by us alone" and "a crash" count; other words do not |
| `tests/scripts/public.mjs`, `benchmark/check.mjs` | A watch over real code: which files a change touches. Someone has to be able to say why |
| `tests/scripts/dealt.mjs`, the builds after an edit | The same program, the same Luau. As strict as ever |
| Where our Luau and stock's differ, and also print something else | One of the two is wrong. Look there first |

TypeScript 7.1.2 says which programs have type errors. Stock roblox-ts, on TypeScript 6.0.3 set to the order of types of 7.1.2,
still writes the expected Luau and `.d.ts` files, where `tests/fixtures/ours.txt` does not say otherwise. `tests/reference/typescript/judge.mjs` asks both.
5.9.3 only decides for the linter. "TypeScript 7.1" in `docs/architecture.md` says which script asks whom.

## Where things go

`docs/architecture.md` has every folder. What is new goes into one of these, and **nothing new goes to the root**:

| What | Where |
|---|---|
| A part of the program | `packages/NAME/src/`, with its unit tests beside it as `FILE_tests.blood` |
| A test of several packages together, or of a whole build | `apps/bloodmoon/tests/`: `builds/`, `types/` or `luau/` |
| A program with what has to come out of it | `tests/fixtures/` |
| What a pull request changes for the people who use Bloodmoon | `release/changes/NAME.md`, never `CHANGELOG.md` |
| A script that tests | `tests/scripts/`, or `tests/fuzz/` when it makes its programs up |
| Another tool to compare with | `tests/reference/NAME/`, with its own `package.json` and `setup.mjs` |
| What a script leaves behind | A temporary folder, or one that `.gitignore` names |

A new file of `packages/compiler/src/check/` goes into the folder of what it does, which `docs/architecture.md` lists, and the core in `check/` itself stays
small.

A package uses another only when its `package.blood` says so. The way is `syntax`, `library` and `rojo`, then `compiler`, then `format`, `lint`,
`testing`, `tree`, `start`, `docs` and `editor`, then the program: never back. A `check/relate/relate.blood` in a text is the file in `packages/compiler/src/`.

## Rules

- What JavaScript does decides, and for types TypeScript. Ask them, do not go by what seems right. roblox-ts's code in
  `tests/reference/roblox-ts/roblox-ts/src/TSTransformer` says how it solved a thing, and often why.
- Never edit an expected file by hand; regenerate it.
- Never emit Luau that may be wrong. What is not supported yet is a located error.
- Everything is Blood, except the scripts in `tests/`, that drive the judge, and the extension for VS Code, which
  `apps/vscode/CONTRIBUTING.md` tells of.
- Put a feature in files of its own (`packages/compiler/src/check/classes/classes.blood`, `packages/compiler/src/lower/classes.blood`), with one
  line in the shared `match` that calls it. Others are editing the shared files too.
- Do not reformat, rename or move code outside your area.
- Update the lists in `docs/support.md` when a feature lands.

## Setup and checks

`blood` must be on the `PATH`, and `BLOOD_CC` must name a C compiler (on Linux, Clang 16 or
newer). In Git Bash on Windows, if either is missing:
`export PATH="$LOCALAPPDATA/Programs/Blood/bin:$PATH"`, and read `BLOOD_CC` from the user
environment.

```sh
blood pkg fetch                            # once per machine: the packages of package.lock
node tests/reference/roblox-ts/setup.mjs   # once per checkout and when the pin moves: stock roblox-ts and its source
node tests/reference/typescript/setup.mjs  # the same: TypeScript 7.1.2 and 6.0.3, without which nothing can be refreshed
node tests/scripts/refresh.mjs             # rewrite the expected files, as the judge has them; with NAMEs, only theirs
node tests/scripts/conformance.mjs         # roblox-ts's own tests, 10 s after the build; fails when a file got worse
node tests/scripts/public.mjs NAME         # a public project, by both compilers; without NAME all of them, half an hour and more
node tests/scripts/typescript.mjs NAME     # TypeScript's own tests whose path has NAME, by both compilers; the queue runs all, with --check
node tests/scripts/run.mjs                 # run the fixtures: their Luau must print what JavaScript prints
node tests/scripts/modules.mjs             # the same for programs of several files, tests/fixtures/modules/; `--write` makes their Luau anew
node tests/scripts/dealt.mjs EXE           # several cores, with the files dealt to them at random, give what one gives
node tests/scripts/dealt.mjs EXE --only small --small 500   # small programs at random whose files need each other, a minute or two
node tests/fuzz/forms.mjs TABLE            # every form of a thing against all it may have, by both; `--only TEXT` shows a case
node tests/fuzz/both.mjs --seed N          # random programs: their Luau must do what they do as JavaScript, or for a reason in docs/differences.md
node tests/scripts/broken.mjs EXE          # programs broken at random: the compiler must always end by itself. With a --dev build it says where not
node benchmark/check.mjs                   # the benchmark game, with ./bloodmoon.exe: its Luau must be stock's, byte for byte, but for `tests/fixtures/ours/benchmark.txt`
node packages/docs/copy.mjs                # after a change of a page of apps/site/: the copy that `bloodmoon docs` shows; with --check, whether it is old
blood test                                 # unit tests and golden comparisons
blood check && blood lint                  # before every pull request
```

To see where the checker's types or errors differ from TypeScript's, over every fixture or in
one file: `blood build bloodmoon.main --dev -o bloodmoon.exe`, then `node tests/reference/roblox-ts/types.mjs --compare [FILE.ts]`.
Lowering reads those types, so a difference there is often wrong Luau elsewhere.
`node tests/reference/roblox-ts/tree.mjs --compare [FILE.ts]` does the same for the parser's tree. When you add a
node, name it in `packages/syntax/src/dump.blood` and there. `node tests/reference/roblox-ts/declarations.mjs --compare [FILE.ts]` does
it for the `.d.ts` files of `packages/compiler/src/dts/`. `node tests/reference/roblox-ts/order.mjs --compare [FILE.ts]` does it for the
order of a union's members, which TypeScript 7.1.2 sorts by what they are, not by when they were made. With `--save FILE` it keeps
the counts, and `--against FILE` says which fixtures got worse, better or stayed, and exits with 1 when one got worse. The queue
runs it with `--strict`: every union has to be in order, but for what `tests/reference/roblox-ts/known.txt` names with its reason.
The errors that `types.mjs` shows are those of 6.0.3: `node tests/reference/typescript/types.mjs --errors tests/reference/roblox-ts/tsconfig.json FILE.ts` has those of 7.1.2.

A union keeps its members by number, so `parts` gives them in the order they were made. Where the order shows, in a text, a
list, a choice of the first that fits, go through `c.sorted_parts(a, id)` or `c.as_seven(a, ids)`. `node tests/scripts/dealt.mjs` finds
the places that forget it.

- `tests/fixtures/NAME.ts` with `NAME.luau`: output fixtures. Add your own files, named after your
  area, rather than growing someone else's.
- `tests/fixtures/refused/NAME.ts` with `NAME.txt`: one case per line after `// ---`, with `⏎` for a
  line break inside it. Each is compiled on its own, and must give the code, place and text
  the judge gives: the errors of 7.1.2, and only when it has none, what roblox-ts refuses. One that does not says why at its end, and the test fails once that stops
  being true: `// missed: why` when only one of the two refuses it, `// differs: why` when
  the code or place differs, `// wording: why` when only the text does.
- After a refresh, read the diff of the expected files. A change you did not mean is a bug.

- Everything compiles with the real `@rbxts` declarations that `tests/reference/roblox-ts/setup.mjs` installs; there
  is no small library to add a global to. In a test, `installed()?` is their tree, and
  `syntax.Ast.new()` is enough when no global is needed: `compile(installed()?, "a.ts", text)`.
  `compile_apart` compiles many small files with one reading of the library. A test may take
  30 seconds at most, on GitHub's Windows 60. (`stand_in()`, `compile(path, text)` and `check.libraries()` are gone; drop
  changes to `check/lib*.blood` when you rebase.)
- By hand, a fixture needs `./bloodmoon.exe --project tests/reference/roblox-ts tests/fixtures/NAME.ts`.

- `tests/fixtures/pending.txt` lists the fixtures and cases that still come out as the roblox-ts before
  had them. Take a line out when it is right again; `blood test` fails until you do. Only
  `node tests/reference/roblox-ts/move.mjs`, which moves the pin, adds lines (`docs/architecture.md`), and a branch
  begun before the pin moved.
- `tests/fixtures/run/NAME.json` gives a fixture the names it declares and calls what it exports, so
  that `tests/scripts/run.mjs` can run it. The top of that script says how. GitHub runs it for every pull
  request, so a new fixture that needs names or calls only gets in with that file: try
  `node tests/scripts/run.mjs NAME`, which needs Lune. Where roblox-ts itself does something else
  than JavaScript, the file says `"differs"` and why; where a run cannot tell, `"skip"` and why.
  `node tests/scripts/calls.mjs NAME` makes the calls for you: read and correct them. `"roblox": {}` in a run gives it a small Roblox.
- Leave `tests/fixtures/conformance.txt` out of your commits: the conformance agent writes it after
  each batch of merges, and in every pull request it would conflict with the others.
  `tests/fixtures/conformance/` is what roblox-ts makes of its tests.
- A repair that makes Luau other than stock's: list the fixture that shows it in `tests/fixtures/ours.txt`, and the files of
  roblox-ts's tests that change with it in `tests/fixtures/ours/conformance.txt`, each with the name of that fixture. Then
  `node tests/scripts/refresh.mjs NAME` and `node tests/scripts/conformance.mjs --keep` write what we make of them. For a program that stock
  refuses or stops at, the line is `NAME.ts: alone: why`.

Many agents share this machine and its memory. Run one `blood` command at a time, stop what
you start, and use `blood test -k TEXT` while working.

## Pull requests

- Work in small steps. Open a pull request as soon as one useful piece passes, then go on.
- What people should read about goes into a file of its own, `release/changes/NAME.md`, with a heading of the changelog and your lines;
  `release/changes/README.md` has an example. Nobody writes into `CHANGELOG.md`: a script puts the files there before a release.
- `main` takes only pull requests, by GitHub's merge queue, and only when the three jobs of
  `.github/workflows/checks.yml` are green there:
  - "blood check, lint, test", on Linux, with `tests/scripts/run.mjs`; the only one that runs for a pull
    request before the queue, at each push.
  - "same as roblox-ts": `tests/scripts/conformance.mjs`, `benchmark/check.mjs`, `tests/fuzz/forms.mjs` on a share of its cases,
    `tests/fuzz/both.mjs`, `tests/scripts/compiles.mjs`, `tests/reference/roblox-ts/order.mjs --strict`, red when
    a union of a fixture is in another order than TypeScript's, `tests/reference/roblox-ts/declarations.mjs --compare` and `tests/reference/flamework/compare.mjs`,
    red when a fixture is refused or differs, `tests/scripts/refresh.mjs` on the fixtures, red when their Luau is not the judge's, and `tests/scripts/typescript.mjs --check`, red
    when one of TypeScript's own tests comes out worse than there.
  - "Windows": a quick build, and `blood test` without the tests of the linter, the Luau and the types, that hang on no system. By hand
    it runs them all. A test that can come out otherwise on Windows goes into `apps/bloodmoon/tests/builds/`, or beside its package.
- GitHub runs 20 jobs at once for all of us, and the queue waits with the rest: push when a step is
  done, not after each commit. To see all three before the queue, for a change that may touch what they
  check: `gh workflow run checks.yml --ref BRANCH`, about six minutes. That run keeps its programs for
  a day, which saves you a build: `gh run download RUN -n bloodmoon-linux` or `-n bloodmoon-windows`.
- What the queue has checked is the commit that gets on `main`, so the push to `main` checks nothing
  again: it only keeps what the queue found, for the next ones to be held against. The Linux program of a commit on `main` is in the queue's run:
  `gh run list --workflow checks.yml --event merge_group --commit SHA`. The one for Windows is only made by a run by hand, and every
  night by `packages.yml`, as the queue has no use for it there: it builds a quick one to try.
- A change to how imports are found or files are read: run `node tests/reference/typescript/setup.mjs && node tests/reference/roblox-ts/files.mjs`, which says when the files of a
  project are in another order than TypeScript has them. No job does.
- After a new version of Blood is on `main`, run the checks there once by hand, `gh workflow run checks.yml
  --ref main`: only they keep it in GitHub's cache, and until then every Windows job downloads it.
- To merge your own pull request: `gh pr merge NUMBER --squash --auto`. When its own job is
  green, GitHub puts it in the queue, runs all three on top of `main` and of those before it, and merges it. You need no rebase but for
  a conflict. When the queue throws it out, repair it, or rebase it on `origin/main`, and put it in again.
  `--auto` refuses a pull request in a stack: `gh stack unstack NUMBER`, and give it `main` as its base.
- When conformance says LOST for something `main` still has right, fix it first. Public projects and
  timings are not in the checks: run them yourself when your change can touch them.
- **A change is reviewed by somebody who did not write it**, by another model where the change is risky. Only a fault that can be shown stops it:
  a program, what comes out, what should. Everything else is a remark, that the author may leave. Two rounds at most; what is still open then
  goes to the lead, who decides.
- Merge only your own. Never force-push `main`, and never merge with a failing check.
- On a conflict keep both sides' behavior. If you cannot, ask in the other pull request.
- Say in the description what is supported, what is still refused, and what you ran.

## Reporting problems

- A type error: `c.report(node, 2322, "…")`, with TypeScript's own text. It lands where
  TypeScript points for that node (`Ast.error_span`).
- What roblox-ts refuses: `l.refuse(node, rbxts.NO_VAR)`, never in `packages/compiler/src/check/`. Every text of
  its `diagnostics.ts` is in `packages/syntax/src/`. These only show in a program without type errors.
- What Bloodmoon cannot do yet: `c.report(node, 0, "Bloodmoon does not support … yet")`, or
  `l.report(node, "…")`.
- `node tests/reference/roblox-ts/diagnose.mjs FILE.ts...` prints what the judge says of files of your own.

## Blood notes

- `test` is a keyword. Write `$$` for a `$` before `{` in a string.
- `x is .A(b)` binds `b` only when the test is not negated; use `let .A(b) = x else { … }`.
- In `f(p, g(mut p))`, `f` can see what `g` changed. Copy to a local first.
- Closures cannot be stored in locals or fields.
- `s[a..b]` is a view; `.clone()` it to keep it.
- A chain of several `is` patterns with `|` and `&&` in one expression can hang `blood check` for
  minutes without a word. Take it apart with `let … else`.
