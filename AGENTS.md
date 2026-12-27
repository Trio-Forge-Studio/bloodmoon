# Working on Bloodmoon

The goal is a complete replacement for roblox-ts written in Blood, then Flamework's
transformer. Two decide what is correct, and `oracle-7/judge.mjs` asks both:

- **TypeScript 7.1.2** says which programs have type errors, with what code, place and text.
- **Stock roblox-ts** writes the Luau and the `.d.ts` files, and says what it refuses itself. That is `roblox-ts@next`,
  pinned to 3.0.0-dev-d850993. It cannot run on TypeScript 7, so it runs on 6.0.3, set to the order of types that 7.1.2 has.

Correct means the same Luau byte for byte, and the same programs refused. The few places where Bloodmoon does otherwise
on purpose have a rule in `docs/support.md`, under "TypeScript 7.1". Until 0.1.0-alpha.9 TypeScript 5.9.3 decided. Now it only
does for the linter. "TypeScript 7.1" in `docs/architecture.md` says which script asks whom.

Read `docs/architecture.md` for the layout, and `blood guide` or the `blood` skill, if you have it, before writing Blood.

## Rules

- The judge decides, not what seems right. Read roblox-ts's code in `oracle/roblox-ts/src/TSTransformer` and TypeScript's
  behavior through the judge. Never edit an expected file by hand; regenerate it.
- Never emit Luau that may be wrong. What is not supported yet is a located error.
- Everything is Blood, except the scripts in `oracle/`, `oracle-7/` and the like, and in `golden/`, that drive the judge,
  and the extension for VS Code in `vscode/`, which `vscode/CONTRIBUTING.md` tells of.
- Put a feature in files of its own (`check/classes.blood`, `lower/classes.blood`), with one
  line in the shared `match` that calls it. Others are editing the shared files too.
- Do not reformat, rename or move code outside your area.
- Update the lists in `docs/support.md` when a feature lands.

## Setup and checks

`blood` must be on the `PATH`, and `BLOOD_CC` must name a C compiler (on Linux, Clang 16 or
newer). In Git Bash on Windows, if either is missing:
`export PATH="$LOCALAPPDATA/Programs/Blood/bin:$PATH"`, and read `BLOOD_CC` from the user
environment.

```sh
blood pkg fetch               # once per machine: the packages of package.lock
node oracle/setup.mjs         # once per checkout and when the pin moves: stock roblox-ts and its source
node oracle-7/setup.mjs       # the same: TypeScript 7.1.2 and 6.0.3, without which nothing can be refreshed
node golden/refresh.mjs       # rewrite the expected files, as the judge has them; with NAMEs, only theirs
node golden/conformance.mjs   # roblox-ts's own tests, 10 s after the build; fails when a file got worse
node golden/public.mjs NAME   # a public project, by both compilers; without NAME all of them, half an hour and more
node golden/typescript.mjs NAME   # TypeScript's own tests whose path has NAME, by both compilers; the queue runs all, with --check
node golden/run.mjs           # run the fixtures: their Luau must print what JavaScript prints
node golden/dealt.mjs EXE     # several cores, with the files dealt to them at random, give what one gives
node golden/circles.mjs EXE   # files that lead back to each other: a build after an edit says what one from nothing says
node golden/fuzz/forms.mjs TABLE   # every form of a thing against all it may have, by both; `--only TEXT` shows a case
node golden/broken.mjs EXE    # programs broken at random: the compiler must always end by itself. With a --dev build it says where not
node benchmark/check.mjs      # the benchmark game, with ./bloodmoon.exe: its Luau must be stock's, byte for byte
node manual/copy.mjs          # after a change of a page of site/: the copy that `bloodmoon docs` shows; with --check, whether it is old
blood test                    # unit tests and golden comparisons
blood check && blood lint     # before every pull request
```

To see where the checker's types or errors differ from TypeScript's, over every fixture or in
one file: `blood build --dev -o bloodmoon.exe`, then `node oracle/types.mjs --compare [FILE.ts]`.
Lowering reads those types, so a difference there is often wrong Luau elsewhere.
`node oracle/tree.mjs --compare [FILE.ts]` does the same for the parser's tree. When you add a
node, name it in `syntax/dump.blood` and there. `node oracle/declarations.mjs --compare [FILE.ts]` does
it for the `.d.ts` files of `dts/`. `node oracle/order.mjs --compare [FILE.ts]` does it for the
order of a union's members, which TypeScript 7.1.2 sorts by what they are, not by when they were made. With `--save FILE` it keeps
the counts, and `--against FILE` says which fixtures got worse, better or stayed, and exits with 1 when one got worse. The queue
runs it with `--strict`: every union has to be in order, but for what `oracle/known.txt` names with its reason.
The errors that `types.mjs` shows are those of 6.0.3: `node oracle-7/types.mjs --errors oracle/tsconfig.json FILE.ts` has those of 7.1.2.

A union keeps its members by number, so `parts` gives them in the order they were made. Where the order shows, in a text, a
list, a choice of the first that fits, go through `c.sorted_parts(a, id)` or `c.as_seven(a, ids)`. `node golden/dealt.mjs` finds
the places that forget it.

- `golden/NAME.ts` with `NAME.luau`: output fixtures. Add your own files, named after your
  area, rather than growing someone else's.
- `golden/refused/NAME.ts` with `NAME.txt`: one case per line after `// ---`, with `⏎` for a
  line break inside it. Each is compiled on its own, and must give the code, place and text
  the judge gives: the errors of 7.1.2, and only when it has none, what roblox-ts refuses. One that does not says why at its end, and the test fails once that stops
  being true: `// missed: why` when only one of the two refuses it, `// differs: why` when
  the code or place differs, `// wording: why` when only the text does.
- After a refresh, read the diff of the expected files. A change you did not mean is a bug.

- Everything compiles with the real `@rbxts` declarations that `oracle/setup.mjs` installs; there
  is no small library to add a global to. In a test, `installed()?` is their tree, and
  `syntax.Ast.new()` is enough when no global is needed: `compile(installed()?, "a.ts", text)`.
  `compile_apart` compiles many small files with one reading of the library. A test may take
  30 seconds at most. (`stand_in()`, `compile(path, text)` and `check.libraries()` are gone; drop
  changes to `check/lib*.blood` when you rebase.)
- By hand, a fixture needs `./bloodmoon.exe --project oracle golden/NAME.ts`.

- `golden/pending.txt` lists the fixtures and cases that still come out as the roblox-ts before
  had them. Take a line out when it is right again; `blood test` fails until you do. Only
  `node oracle/move.mjs`, which moves the pin, adds lines (`docs/architecture.md`), and a branch
  begun before the pin moved.
- `golden/run/NAME.json` gives a fixture the names it declares and calls what it exports, so
  that `golden/run.mjs` can run it. The top of that script says how. GitHub runs it for every pull
  request, so a new fixture that needs names or calls only gets in with that file: try
  `node golden/run.mjs NAME`, which needs Lune. Where roblox-ts itself does something else
  than JavaScript, the file says `"differs"` and why; where a run cannot tell, `"skip"` and why.
- Leave `golden/conformance.txt` out of your commits: the conformance agent writes it after
  each batch of merges, and in every pull request it would conflict with the others.
  `golden/conformance/` is what roblox-ts makes of its tests.

Many agents share this machine and its memory. Run one `blood` command at a time, stop what
you start, and use `blood test -k TEXT` while working.

## Pull requests

- Work in small steps. Open a pull request as soon as one useful piece passes, then go on.
- `main` takes only pull requests, by GitHub's merge queue, and only when the three jobs of
  `.github/workflows/checks.yml` are green there:
  - "blood check, lint, test", on Linux, with `golden/run.mjs`; the only one that runs for a pull
    request before the queue, at each push.
  - "same as roblox-ts": `golden/conformance.mjs`, `benchmark/check.mjs`, `golden/circles.mjs`, `golden/fuzz/forms.mjs` on a share of its cases,
    `oracle/order.mjs --strict`, red when
    a union of a fixture is in another order than TypeScript's, `oracle/declarations.mjs --compare` and `oracle-flamework/compare.mjs`,
    red when a fixture is refused or differs, `golden/refresh.mjs` on the fixtures, red when their Luau is not the judge's, and `golden/typescript.mjs --check`, red
    when one of TypeScript's own tests comes out worse than there.
  - "Windows": a build and `blood test`.
- GitHub runs 20 jobs at once for all of us, and the queue waits with the rest: push when a step is
  done, not after each commit. To see all three before the queue, for a change that may touch what they
  check: `gh workflow run checks.yml --ref BRANCH`, about six minutes. That run keeps its programs for
  a day, which saves you a build: `gh run download RUN -n bloodmoon-linux` or `-n bloodmoon-windows`.
- What the queue has checked is the commit that gets on `main`, so the push to `main` only runs "same as
  roblox-ts" again. The Windows program of a commit on `main` is in the queue's run:
  `gh run list --workflow checks.yml --event merge_group --commit SHA`.
- A change to how imports are found or files are read: run `node oracle-7/setup.mjs && node oracle/files.mjs`, which says when the files of a
  project are in another order than TypeScript has them. No job does.
- After a new version of Blood is on `main`, run the checks there once by hand, `gh workflow run checks.yml
  --ref main`: only they keep it in GitHub's cache, and until then every Windows job downloads it.
- To merge your own pull request: `gh pr merge NUMBER --squash --auto`. When its own job is
  green, GitHub puts it in the queue, runs all three on top of `main` and of those before it, and merges it. You need no rebase but for
  a conflict. When the queue throws it out, repair it, or rebase it on `origin/main`, and put it in again.
  `--auto` refuses a pull request in a stack: `gh stack unstack NUMBER`, and give it `main` as its base.
- When conformance says LOST for something `main` still has right, fix it first. Public projects and
  timings are not in the checks: run them yourself when your change can touch them.
- Merge only your own. Never force-push `main`, and never merge with a failing check.
- On a conflict keep both sides' behavior. If you cannot, ask in the other pull request.
- Say in the description what is supported, what is still refused, and what you ran.

## Reporting problems

- A type error: `c.report(node, 2322, "…")`, with TypeScript's own text. It lands where
  TypeScript points for that node (`Ast.error_span`).
- What roblox-ts refuses: `l.refuse(node, rbxts.NO_VAR)`, never in `check/`. Every text of
  its `diagnostics.ts` is in `rbxts/`. These only show in a program without type errors.
- What Bloodmoon cannot do yet: `c.report(node, 0, "Bloodmoon does not support … yet")`, or
  `l.report(node, "…")`.
- `node oracle/diagnose.mjs FILE.ts...` prints what the judge says of files of your own.

## Blood notes

- `test` is a keyword. Write `$$` for a `$` before `{` in a string.
- `x is .A(b)` binds `b` only when the test is not negated; use `let .A(b) = x else { … }`.
- In `f(p, g(mut p))`, `f` can see what `g` changed. Copy to a local first.
- Closures cannot be stored in locals or fields.
- `s[a..b]` is a view; `.clone()` it to keep it.
- A chain of several `is` patterns with `|` and `&&` in one expression can hang `blood check` for
  minutes without a word. Take it apart with `let … else`.
