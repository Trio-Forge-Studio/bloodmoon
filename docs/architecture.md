# How Bloodmoon works

Notes for those who work on the compiler. [AGENTS.md](../AGENTS.md) has the rules and says what is right,
[support.md](support.md) says what works, and [differences.md](differences.md) where the Luau does otherwise than JavaScript.

## Building and running

A TypeScript to Luau compiler written in [Blood](https://github.com/anomalyco/blood). It began as a copy of
[roblox-ts](https://github.com/roblox-ts/roblox-ts) `@next`, pinned to 3.0.0-dev-d850993, and still writes the same Luau, byte for
byte, and refuses the same programs. That is no goal any more: where roblox-ts is wrong or slow, Bloodmoon will do otherwise, one
change at a time. The name is Blood plus the moon Lua is named after.

```sh
blood pkg fetch                          # once per machine
blood build bloodmoon.main -o bloodmoon.exe
./bloodmoon.exe [-p DIR] [--json]        # a project, as `rbxtsc` does
./bloodmoon.exe FILE.ts [-o FILE.luau] [--json]   # one file
```

One file's project is the nearest folder around it whose `node_modules` has
`@rbxts/compiler-types`. `--project DIR` names another: the fixtures here have no packages of
their own, so they need `--project tests/reference/roblox-ts`.

## How it works

`syntax` scans and parses, `check` binds names and checks types, `lower` turns the checked
tree into a Luau tree, and `luau` names temporaries and prints it.

The repository is one workspace of Blood (`workspace.blood`):

```text
apps/        what people get: the program, its second program for tests, the site, the extension for VS Code
packages/    what the program is made of, a package of Blood each. Its `package.blood` says what it may use
tests/       the fixtures, the scripts that run them, and the tools that Bloodmoon is held to
benchmark/   the benchmark game and its results
docs/        how all of it works
release/     what builds and publishes a version
skills/      what an agent reads about Bloodmoon in a game
```

Where a text or a comment names a file as `check/relate/relate.blood` or `lower/kit.blood`, it is the one in `packages/compiler/src/`. The first folder is
also what its functions are called by: `check.`, `lower.`.

| Program | What |
|---|---|
| `apps/bloodmoon/` | The program: `src/main.blood` has its commands, and `tests/` what tests all packages together |
| `apps/bloodmoon-luau/` | A program of its own: Roblox's Luau, which runs the specs of `bloodmoon test`. It is no member of the workspace, and its `README.md` says why |
| `apps/site/` | The website |
| `apps/vscode/` | The extension for VS Code |

| Package | What |
|---|---|
| `packages/syntax/` | Tokens, comments, the tree and the parser. `messages.blood` is what roblox-ts says when it refuses a program |
| `packages/compiler/` | From the tree to the files of a build, see below |
| `packages/library/` | Our own library, `bloodmoon/...`: its Luau and its declarations. `docs/library.md` is its design |
| `packages/framework/` | Typed programs, `Effect`, and what a game is made of with them: modules of our own library, and their tests in `tests/`. No release has them yet |
| `packages/rojo/` | What Rojo does. `src/paths`: project files, and where each file ends up in Roblox. `src/place`: places and models, sourcemaps, serving to Studio. `studio`: our plugin. `docs/rojo.md` has the plan and what works |
| `packages/format/` | `bloodmoon fmt`: writes TypeScript as Prettier does, from the tree of `syntax`; see `docs/format.md` |
| `packages/lint/` | `bloodmoon lint`; see `docs/lint.md`. `src/rules/` has the code of each rule, and `src/` what they share, the groups, the settings and the command |
| `packages/testing/` | `bloodmoon test` and `bloodmoon trace`. `docs/testing.md` and `docs/traces.md` are their designs, `packages/testing/README.md` says how the parts meet |
| `packages/tree/` | `bloodmoon tree`: the types of the instances in a game, from its Rojo project. `docs/rojo.md` says what is in the file. `keep.blood` keeps the file up to date beside `serve` |
| `packages/start/` | `bloodmoon init`: the files of a new game. Those of the tutorial, `tests/fixtures/projects/moon/project/`, are the same, which a test holds |
| `packages/editor/` | `bloodmoon lsp`, the language server; see `docs/editor.md` |
| `packages/docs/` | `bloodmoon docs`: the pages of `apps/site/`, which `copy.mjs` writes to `src/pages.blood`, what finds things in them, and the reader for a terminal |

| In `packages/compiler/src/` | What |
|---|---|
| `library/` | Finds a project's declaration files, the way TypeScript does |
| `check/` | Symbols, types, flow narrowing and inference, in folders: see [The folders of `check`](#the-folders-of-check) |
| `lower/` | roblox-ts's transformer: expressions, chains, macros, statements |
| `luau/` | The Luau tree, temporary names and the printer |
| `dts/` | Writes the declarations of a file (`.d.ts`), as TypeScript does |
| `project/` | A project: `tsconfig.json`, which file an import means, and what goes to the output |
| `flamework/` | Flamework's transformer: rewrites a checked module before it is compiled. `docs/flamework.md` says what works |
| `debug/`, `env/` | The same for `rbxts-transform-debug` and `rbxts-transform-env`; see `docs/transformers.md` |
| `traces/` | What `--traces` puts into a game, to lead its errors back to lines of TypeScript |
| `settings/`, `report/` | `bloodmoon.json`, and problems for a terminal, one per line, or as JSON |

| In `tests/` | What |
|---|---|
| `fixtures/` | Programs, each beside what has to come out |
| `scripts/` | What writes the expected files, runs the Luau, and tries other programs |
| `fuzz/` | Programs made at random or by a table |
| `reference/roblox-ts/` | A project with stock roblox-ts, which `reference/typescript/` runs to write the fixtures |
| `reference/typescript/` | TypeScript 7.1.2, and stock roblox-ts on TypeScript 6.0.3 with the order of 7.1.2. `judge.mjs` asks both, and every expected file but those of the linter comes from it; see "TypeScript 7.1" below. `DEFAULTS.md` has what a project does not say |
| `reference/flamework/`, `transformers/`, `react/` | The same with Flamework 1.3.2, with the other transformers, and with the real `@rbxts/react` |
| `reference/eslint/`, `prettier/`, `rojo/` | What the linter, the formatter and the part of Rojo are held to |

### The folders of `check`

A new file goes into the folder of what it does. What stays in `check/` itself is only what every part uses, so it stays small. A folder changes no
name: all of it is the namespace `check`. `lower/` has no folders, as each of its files is named after what it writes.

| Folder | What |
|---|---|
| `check/` itself | The types themselves, the entry of the checker, and what every part uses |
| `check/names/` | What a name is declared as and what it stands for: the binder, scopes, missing and unused names |
| `check/modules/` | Imports, exports, `declare module` and namespaces |
| `check/classes/` | Classes, interfaces, what they extend, decorators |
| `check/functions/` | Signatures, parameters, returns, `async` and generators |
| `check/calls/` | Which signature a call means, and what its type parameters stand for |
| `check/flow/` | What is known at a point of the program: the graph, narrowing, guards, code that is never reached |
| `check/relate/` | Whether one type fits another |
| `check/unions/` | Unions, intersections, and the common type of several |
| `check/generics/` | Types that wait for a type parameter: conditional and mapped types, `keyof`, templates, tuples |
| `check/members/` | What a type has: properties, index signatures, names worked out at run time |
| `check/values/` | Expressions and statements: literals, operators, enums, patterns, loops, JSX |
| `check/errors/` | The words of an error: how types are written, why they do not fit, what is not said twice |

### Our own library

`bloodmoon/maths/random` is a file of the package `bloodmoon`, `maths/random.d.ts`, so TypeScript, editors and `packages/compiler/src/project/find.blood`
find it like any other. Only its declarations are there. The Luau, `packages/library/modules/maths/random.luau`, is in the program: after a change,
`node packages/library/write.mjs` puts it into `packages/library/src/source_maths_random.blood`, and `node packages/library/run.mjs` runs its tests under Lune. A folder has a module of its
own: `bloodmoon/maths` is `packages/library/modules/maths/index.d.ts` with `packages/library/modules/maths/init.luau`, and `bloodmoon` itself `packages/library/modules/index.d.ts` with `init.luau` beside it. Declarations without Luau of their own belong to the folder above:
`maths/spline/catmull-rom.d.ts` to `maths/spline/init.luau`.

`tests/fixtures/kit/NAME.ts` has the calls as people write them, and `NAME.luau` what becomes of them. `blood test` compares,
`node packages/library/golden.mjs EXE` writes them anew, and `node packages/library/run.mjs` runs them. With `--game EXE` they run with
the files that a game gets, which GitHub does for every entry of the queue.

- `packages/compiler/src/lower/kit.blood` sees each use, by where a function or a method was declared. `deck.shuffle(cards)` becomes `random.shuffle(deck, cards)`,
  and `Done.takes` says that the file takes `maths/random.shuffle`. What it cannot tell is an error.
- `packages/compiler/src/lower/kit_macros.blood` has a line for each function whose calls the compiler writes out itself, which then loads nothing for it.
- `packages/compiler/src/lower/elements.blood` writes out the JSX of a file whose elements come from `packages/library/modules/ui/jsx-runtime.d.ts`: an `Instance.new`
  with a line for each property. `element_starts.blood` has what each class starts with, `element_strings.blood` reads
  strings as in `Size="100% 40"`, and `element_words.blood` writes what `padding`, `corner`, `stroke`, `column`, `row` and `grid` stand for.
  `alive.blood` says which expressions surely read nothing that can change, and `element_follow.blood` writes the others so that they run again. A fixture with elements is a `NAME.tsx`, and
  `node packages/library/run.mjs` runs it with the Roblox of `bloodmoon test`.
- `packages/compiler/src/project/kit.blood` keeps this for each file in `Held.takes`, beside the `Past`, since a build may leave most files alone. At the end it writes
  `include/bloodmoon/maths/random.luau` with what all files take, or removes it. The first lines of that file say which
  project takes what, as several can share an `include` folder and be built apart.
- `packages/library/src/cut.blood` cuts a module into its functions, and finds which of them call which. That works because a module only declares
  functions, each from `local function` to an `end` at the start of a line. Above them may stand the line `local state = {}`, once, for what a
  module keeps while the game runs; a game gets it with a function that has the word `state`. A function is handed on only right before `,`
  or `)`, as in `task.spawn(deliver, value)`, since that is how the cut sees it; `return deliver` and `{ deliver }` it would miss. A parameter
  or a local of the same name is not taken for the function. Tests hold the modules to all of this.
- A module uses another one with a line such as `local core = require(script.Parent.state)` above all else, and calls `core.set(…)`. `kit.blood` then
  writes the other module too, with what is called of it (`needs` in `cut.blood`).
- A module whose functions share more than the cut allows is given whole: it fills a table and ends with `return core`. `modules/state/` is one, the inner
  part under what follows values that change and ends what was begun; no program can import it, as it has no declarations.
- Modules may lie in the folder `modules/` of any package, not only in that of `packages/library/`. All of them make one library, and `packages/library/folders.mjs`
  finds them for the scripts.

- `lower/kit_networking.blood` writes the messages of `bloodmoon/networking`. It gives each the name of its file and constant, and notes it in
  `Done.takes` beside the functions, as `networking/init.shared/net.shoot=1a2b3c4d`, with a code of its types. So the notes of the whole game are
  there at the end of every build, and `packages/library/src/messages.blood` makes the function `messages()` of the library's file from them: the sorted names, whose
  places are the numbers on the wire, and one code of all.

A project that imports nothing of it pays for one question to the file system: whether `include/bloodmoon` is there.

### Several cores

`packages/compiler/src/project/groups.blood` splits the files of a larger program into groups, and each group is
checked and lowered on a core of its own, with its own checker over the shared tree. That holds
only because the Luau of a file does not depend on what was checked before it. The wording of an
error still can. The members of a union come in a fixed order now, but where types lead back to themselves, the
checker says it where it first came upon that. So when anything is wrong,
the first group's checker goes on alone through every file, in the order one core has. Projects
with `declaration` are not split yet.

The groups follow from the files alone, never from how busy the machine is. `Options.groups` has the
rule, the same on every system: one to three, by the size of the program in nodes of the tree, but
no more than the cores the process may use (`Tasks.width`, which knows of affinity and quotas).
`--cores N` makes N groups of any program. A change that reaches less than two thirds of a
program is checked by one checker, which only reads those files (`Options.takes_all`).
`node tests/scripts/cores.mjs EXE PROJECT...` holds that a project comes out the same with 1 to 4, also
with random mistakes in it. `node tests/scripts/cores-refused.mjs EXE` holds that the refused cases are
told the same way. Run both when you make the lowering or the checker remember something new from
one file to the next.

`node tests/scripts/dealt.mjs EXE` looks for the same in more ways: it deals the files of the fixtures, of
roblox-ts's tests and of the refused cases to two, three or four groups at random, and puts their trees
in the program in an order of chance too, with `--deal SEED`, an
option that nothing else uses and `--help` does not name. What it prints of a difference has the
number that brings it back. GitHub deals in the same few ways for every pull request; before a release, run it
with `--seed new`.

A checker can only remember what it was asked, so what shows is which files it had, and in which order. For a few files
all of that can be tried: `--deal 0/2,1` says which files each core gets, by their places in the order of one core, and
`tests/fuzz/every_deal.mjs` makes a list of such deals in which every row of files is once that of a checker. A group lowers
after it has checked all its files, so those behind a file count as well. `turned:` before a deal or a seed keeps the parts of
unions the other way around. The script does this with:

- the folders of `tests/fixtures/dealt/` that have four files at most; a larger one is dealt from some seeds. A program found to
  differ goes there, made small, with a line `// known: why` until it is repaired. The script fails when such a program comes out
  right, so the line cannot be forgotten;
- `--small N`, programs of two to four files made at random (`tests/fuzz/rings.mjs`), whose files need each other while each member
  has its answer. Of each kind of difference it makes one program small and prints it. Not on GitHub as long as some
  kinds are known, since they come up there too. Run some thousands when the checker or the lowering remembers something new.

### The order of evaluation

roblox-ts keeps a value in a variable only when what runs before its use could change it. To
know that, lowering asks what a piece of Luau does: `l.effects(expr)` and
`l.effects_of(statements)` in `packages/compiler/src/lower/effects.blood`, then `l.commute(x, y)`.

| To lower | Call |
|---|---|
| Several expressions that run in order | `l.in_order(a, mut out, ids)`, or `l.ordered` when they are lowered already |
| The arguments of a call | `l.args_in_order(a, mut out, ids)`, which also says what they do |
| A macro, or anything that uses its operands in its own order | `l.plan(operands)`, then `l.settle(...)` |
| A table filled one field after the other | `l.put(mut out, mut table, key, value)`, then `table.done()` |
| A place that is written after a value is worked out | `l.slot(...)`, then `l.steady_slot(...)` |
| An expression whose value is dropped | `l.dropped(expr)` |

What the effects depend on is marked on the Luau tree: which variable a name stands for, and
the facts at the top of `packages/compiler/src/luau/tree.blood`. `l.expr` and `l.declared` mark what they make. A
variable of the program must come from one of them: `luau.name` is for names of the compiler.

### How types compare

Whether one type fits another follows TypeScript's `isTypeRelatedTo`: one function,
`Checker.relate` in `packages/compiler/src/check/relate/relate.blood`, for assignability, comparability, subtypes and
identity. What a class or interface does with each type parameter, unknown properties of
literals and types whose every property is optional are part of it.

| To | Call |
|---|---|
| Ask whether a value of one type can go where another is wanted | `c.assignable(a, from, to)` |
| Ask whether two types overlap, as `===` and `as` do | `c.comparable(a, x, y)` |
| Ask it in another relation | `c.related(a, .Sub, from, to)` |
| Report an expression that does not fit, at the part of it that is wrong | `c.expect_assignable(a, at, expr, given, wanted, code)` |
| Name a type in an error | `c.shown(a, ty)` |

### How calls are worked out

A call follows TypeScript's `resolveCall` and its inference contexts. `packages/compiler/src/check/calls/calls.blood` tries the
signatures, first for arguments that are subtypes of what they take, then for any that fit.
`packages/compiler/src/check/calls/union_sigs.blood` makes the signatures that suit every member of a union.
`packages/compiler/src/check/calls/infer.blood` keeps what is known of the type parameters of the calls being read, and fixes
one when a function argument takes its own parameters from it. `packages/compiler/src/check/calls/matching.blood` finds the
candidates by comparing two types, and `packages/compiler/src/check/values/literals.blood` says what an array or object literal
asks of its parts. While an argument is read, the type asked of it may still name type parameters:
read it through `c.want_for(a, wanted, as_sig)` or `c.members_wanted(a, wanted, as_sig)`. A call is
worked out once and kept in `c.i.calls`, unless a loop around it is still being worked out
(`c.unsure()`); `forget_inside` drops it when the function around it gets other parameters.

### Packages that nobody imports

TypeScript has every package of `typeRoots` in the program, with all it leads to. A module that no file of the
project leads to shows there only if it speaks to all files, with `declare global` or the like. The other such modules
are read for that and for what they lead to, and are in `ast.files` with neither tree nor names (`packages/compiler/src/project/quiet.blood`).
One gets its tree after all once a file with a tree asks for it or adds to it. With `declaration` all have
their trees, since an inferred type may be named by any of them.

### The enums of Roblox

`enums.d.ts` of `@rbxts/types` declares 668 enums with 3,800 items, all in one form, as a generator writes it. A build that only leads to
Luau does not parse them: `library/enum_text.blood` reads that form alone and keeps a row for each enum and each item
(`packages/syntax/src/rows.blood`). The first enum is parsed, and the rows share its nodes; `check/names/enum_rows.blood` gives them the names and
types that their declarations would have. `--verbose` says how many enums came that way.

- **Any other byte in the file, and its text is read as every other.** So it is when a file of the program or a package adds something to `Enum`:
  the text comes last among the files then, and the rows are back when nothing adds to it any more.
- With `declaration` or a transformer, and for the linter and the editor, the text is read. They look at the declarations themselves.
- **Never climb from the declaration of an item to its enum:** for a row that is the first enum of the file. `Checker.enum_of_item` says it.
- When a new version of `@rbxts/types` changes the form, "the enums of the installed types come back from their rows as they were" fails. Then
  the reader has to learn the new form, or every build loses the time that the rows save.

### Building again

`project.build_again` in `packages/compiler/src/project/stands.blood` does nothing when nothing changed since the last
build. The layer `project.Traced` notes every question a build asks about files (what one holds,
the names in a folder, what stands at a path or that nothing does) with its answer, and what the
build writes. They are kept in `node_modules/.cache/bloodmoon` with what was said; the next build
with the same words asks them again, and stops at the first other answer. A file that has not
changed for longer than its clock can tell is not read again.

When something did change, only the files it can reach are made anew. `project.past_of` in
`packages/compiler/src/project/reach.blood` tells for each file its text, what its imports mean, and its shape: what it
shows to its importers (`packages/compiler/src/project/shape.blood`), without the bodies of functions that say what they
return and without what nothing exported names. A file is made anew when its text or its imports
differ, or when a file it imports, in however many steps, shows something else. Options, routes and
global declarations reach every file. The others keep their Luau, if it is still what the last build
made. `check.check_some` checks only some files, and learns of the rest what these need. When
anything is wrong, a full build says what. When a change reaches more code than one core of a full
build has to do, the full build is made, as it is as fast. Projects with `declaration` are built in full as
yet. Transformers always go over the whole project: what Flamework writes for a file can depend on
any other, and rbxts-transform-debug writes the time. Only their output is compiled in part, and it
is that text which is compared.

Flamework alone is the exception (`packages/compiler/src/project/onward.blood`). What it writes can hang on the order files are made in, as its
numbered identifiers do, and in roblox-ts an edit makes the changed files and all that import them, in an order of their own.
So a full build is not what to compare with, but roblox-ts after the same edits. `Held.onward`
compares the source, makes the same files in the same order (`turns_from` in `packages/compiler/src/project/turns.blood`),
and leaves the others. Where roblox-ts makes everything, so does Bloodmoon:
in a new process or after another list of files without `incremental`, and after an error. When something
changed that every file sees, which roblox-ts misses, the others are made after its files, and written
where more than the order of a union changed (`packages/compiler/src/project/alike.blood`). `support.md` has that as a difference.

That is what Flamework goes over. Its second half, checking what it wrote and making the Luau, is for the
files that `Past.reached` gives for the text it left: `Held.spare` leaves alone those whose text is what it was
the last time and whose imports show nothing else. So an edit inside a file that many import costs Flamework's pass over
them, and no more. For this `Held.pasts` has a second entry for the project, of the files after Flamework.

For the same reason, a file that Flamework left alone, and that reaches no file it changed, has
the Luau it had before the transform. When the last build's Luau is not all there to be kept, the
checker that read the source for Flamework lowers those files before the program is read again,
and only the others are checked anew (`packages/compiler/src/project/first.blood`). Anything to say, or another set of
files that every file sees, and the whole program is checked again instead.

Two types that nothing else tells apart come in the order of their files, which any import can change. The
checker notes the files it told apart so, two and two (`Checker.file_pairs`), and `Past.pairs` keeps them, those of
all checkers and of the builds before (`packages/compiler/src/project/pairs.blood`). When one pair stands the other way round, every file is made.
What sorts by where something is declared has to go through `Orders.compare_places` or `Checker.props_in_order`, or note its pairs itself.

With Flamework the imports it adds have a part in that order too, and bring in files that nothing else leads to. A
new process has only the source of the files it leaves alone, so `Past.led` keeps where they led, and `Onward.set_order`
in `packages/compiler/src/project/led.blood` works out the order with it.
The files that every file sees something of stand in that order as well, and it says which overload comes first. No type is sorted there,
so no pair is noted: `Past.seen` has them all, and another order of them is a change that every file sees.

What a new pass takes from outside the files it is given has to join `past_of`.

`packages/compiler/src/project/steps.blood` is `--verbose`. The build notes its steps in `Held.steps`, each with how many
warnings came before it, and they go among the warnings when it is over. A `Stopwatch` adds up what each
file took on several cores. Neither reads the clock unless it is asked for, and then only with
`std.sys.Clock.now`: `wall` would keep the build from standing.

So whatever a build depends on has to be asked through `std.sys.Fs`. Something else, such as a
variable of the environment, has to join the words in `place_of`. A build has to leave nothing to
do for the next one, and to say the same.

`node tests/scripts/rebuild.mjs ./bloodmoon.exe` holds that such a build leaves what a full one does, after
random edits to the projects of `tests/fixtures/projects`. Run it when you change `packages/compiler/src/project/`.
Some of the edits write files of their own, whose types come from a body that another file hangs on: `tests/scripts/shown.mjs` has them.
`node tests/scripts/edits.mjs ./bloodmoon.exe` edits a made-up project with Flamework at random and compares
with what stock roblox-ts leaves after the same edits. Both take `--watch`, `--seed` and `--steps`.

`node tests/scripts/back.mjs ./bloodmoon.exe` holds that one can go from roblox-ts to Bloodmoon and back in the
same folder: `packages/compiler/src/project/info.blood` has roblox-ts forget the build it noted in its `.rbxtsc.tsbuildinfo`
once Bloodmoon has changed the output. It also asks both about a project that has its own output in its
program. There roblox-ts says that it cannot write the output (TS5055), but only when it has a file to
compile, and `packages/compiler/src/project/built.blood` knows when it has none.

### Watching

`project.keep_building` in `packages/compiler/src/project/watch.blood` is `-w`. Each round is a build like any other, but
that `project.Held` keeps the declarations of packages for as long as each file they were read from,
and each place looked in, gives the same answer. What to look at between rounds is what `Traced`
noted, without packages and output, which roblox-ts does not watch either.

`wait_told` in `packages/compiler/src/project/hear.blood` has the system tell of changes, through Blood's package `watch`.
What it says only picks the questions to ask again. Every ten seconds everything is asked: the
system says nothing of some places, and once that shows, `wait_told` goes on asking. `wait` only
asks, four times a second, for `--usePolling` and where the system cannot be asked to tell.

`package.blood` has `ffi` for this, as `watch` needs `std.os.Libc` to wait, and for two C functions. With `exit`, a
build that ends the process leaves (`compile_project` in `main.blood`), before Blood would free the checker and
the trees that `Held` still has. With `mallopt`, called first in `main`, `heap.blood` has the heap grow in steps of
8 MB on Linux. Nothing else may lean on it.

`node tests/scripts/rebuild.mjs ./bloodmoon.exe --watch` does the random edits with a compiler that goes on
watching, and with `--polling` one that was given `--usePolling`.

## What decides

`node tests/scripts/run.mjs` runs the fixtures: their Luau in Lune, their TypeScript as JavaScript, made by TypeScript's own emitter. Both
must print the same, but for the lines that `tests/fixtures/run/NAME.json` names, which [differences.md](differences.md) explains. It is the
judge of the Luau. What no such run reaches, only the comparisons below guard, and they know nothing of right and wrong: they show
that something changed. So a change of the Luau first needs a run that shows what it does.

`node tests/scripts/modules.mjs` does so for the programs of several files in `tests/fixtures/modules/`: `NAME/src/` has the files, of which
`main.ts` starts, and `NAME/made/` the Luau that `blood test` holds Bloodmoon to.

What a run can't show has judges of its own: TypeScript for types and errors, values that must pass or fail for the guards of
Flamework, and Roblox itself, through `bloodmoon test --roblox`, for events, instances and the order in which things run.

## Compared with roblox-ts

`node tests/scripts/conformance.mjs` compiles roblox-ts's own test suite and counts the files that
come out as roblox-ts has them. It also compiles each `it(...)` of the tests on its own, a case,
and each program inside its tests of the compiler, a snippet. `tests/fixtures/conformance.txt` keeps the
numbers and what stops each other file, case and snippet.
A TEXT argument shows the first difference of those whose path has it.

`node tests/scripts/public.mjs` does the same for public projects: it fetches those of `tests/fixtures/public.json` at
their exact commits into `tests/reference/roblox-ts/.public/`, about 1.2 GB, and runs both compilers on each. `tests/fixtures/public.txt`
says which come out the same, and what stops the others, by how many projects. `node tests/scripts/public.mjs NAME`
shows everything that differs in one.
`tests/fixtures/ours/public.txt` lists the files whose Luau is our own on purpose, each with the fixture of `tests/fixtures/ours.txt` that shows the
reason and a hash of the Luau, since none of their code is in this repository. They count as "changed on purpose". Add a line without
a hash, and `node tests/scripts/public.mjs --keep NAME` writes it. Any other difference fails, and so does a line that is not needed any more.

`node tests/scripts/typescript.mjs` does it for TypeScript's own tests, those of one file: it fetches them into
`tests/reference/roblox-ts/typescript/`, asks the judge once what it makes of each, and counts what differs in
`tests/fixtures/typescript.txt`. With a NAME it shows what differs in the tests whose path has it. The merge
queue runs it with `--check`, which takes a digest of each answer of the judge from
`tests/fixtures/typescript-theirs.txt`, and stops a pull request that makes a test come out worse than on `main`.
Worse is, from good to bad: the same, refused in other words, refused elsewhere, refused by us alone, taken
by us alone, different Luau, a crash. Where a change that is right costs a test, a line in
`tests/fixtures/typescript-known.txt` says why; different Luau and a crash can't be excused.
All that differs GitHub tells by hand, for the programs of two runs of the checks:
`gh workflow run typescript.yml -f run=RUN -f against=OTHER`, where `changed.txt` has the tests that differ between them.

`node benchmark/stages/run.mjs` times every stage next to stock roblox-ts, and `node benchmark/stages/run.mjs grow`
finds what costs more than its share as a program grows.

`node tests/fuzz/run.mjs --seed N` compares the two on generated programs, and shrinks each
difference to a few lines. It needs a built `bloodmoon.exe`; the options are at its top.
`tests/fuzz/matrix.mjs TABLE` does it for tables of cases, and `tests/fuzz/flamework.mjs` for
programs with macros of their own, with Flamework's transformer.
`tests/fuzz/forms.mjs` takes every form of a thing, a function as a statement, a method, a default export
without a name, against everything it may have, `async`, a pattern, a rest parameter. That finds a short way
through the compiler that leaves out what the long one does. A new one belongs in the tables of `tests/fuzz/forms`.
The checks compile a share of the cases, and `gh workflow run forms.yml -f run=RUN` all of them.
`tests/fuzz/meet.mjs` puts many such forms into one program,
inside each other: alone, with `--files` in projects whose files pass on what they import, and with `--again` in a folder
that is built again after small edits, which must give what a build from nothing gives. `flamework.mjs --met` does it
with services, components and guards. Each find names its seed.

`node tests/scripts/locals.mjs` asks Luau's own compiler where its limit of 200 local variables lies in the Luau of many shapes of
program, and whether `packages/compiler/src/luau/places.blood` puts it at the same variable. The checks run it, with the Luau of
`apps/bloodmoon-luau/luau`: the limit is counted by the rules of one version.

`node tests/fuzz/both.mjs --seed N` asks something else of generated programs: whether the Luau does what they do as
JavaScript. It makes each difference small and names its cause as `docs/differences.md` does, and fails for one that has no name there.
`tests/fuzz/own_names.mjs` gives programs the names that Bloodmoon makes up itself, `_exp` or `_result`, which may change nothing.
`node tests/scripts/compiles.mjs` gives all expected files to Luau's own compiler, since a game never starts a script that it can't read.

`node tests/scripts/projects.mjs [NAME]` writes what roblox-ts makes of the whole projects in
`tests/fixtures/projects`, which `projects_tests.blood` compares with. `node tests/reference/roblox-ts/include.mjs` writes
`packages/compiler/src/project/include.blood` from `packages/compiler/runtime/`, the runtime library that goes into every project. It began as roblox-ts's: what is
ours shows `git diff --no-index tests/reference/roblox-ts/node_modules/roblox-ts/include runtime`. Every name in it stays, as packages use them.
`node tests/reference/roblox-ts/declarations.mjs --write` writes what TypeScript declares for the files of
`tests/fixtures/declarations`, and `--compare [FILE.ts]` shows where `bloodmoon --declarations` differs from it.
Of a `.d.ts` file both print what a project with `declaration` puts in its output.
`node tests/reference/roblox-ts/maps.mjs --write` does the same for the source maps of `tests/fixtures/maps`. With a file it shows
which place each part of the declarations is from, by TypeScript or by a `.d.ts.map` of ours.

## TypeScript 7.1

roblox-ts can't run on TypeScript 7, so two are asked, and `tests/reference/typescript/judge.mjs` asks them:

| Question | Asked of |
|---|---|
| Is it refused by its types, with what code, place and text? | TypeScript 7.1.2, with one checker |
| In what order do the members of a union and the properties of an object stand? | 7.1.2, by its API |
| What Luau and what `.d.ts` files does roblox-ts write, and what does it refuse itself? | stock roblox-ts and Flamework on TypeScript 6.0.3 with `stableTypeOrdering`, byte for byte |

A program that 7.1.2 has errors for gets these and nothing else. Only one without errors goes to stock. There the errors of
7.1.2 stand in the place of those of 6.0.3 (`SEVEN` in `tests/reference/typescript/stock.cjs`): so stock also writes the Luau of what only
6.0.3 refuses, and in a project it says what roblox-ts refuses in the files before the first error, as in a real build. A refused case with a
`@ts-` comment always gets stock's answer.

The two say what an expected file holds, and "What is right" in [AGENTS.md](../AGENTS.md) what Bloodmoon has to do. Where its Luau
is its own on purpose, `tests/fixtures/ours.txt` names the fixture and says why, and `tests/fixtures/stock/` keeps stock's; other differences on
purpose have a rule in `docs/support.md`. Where our copy of 6.0.3 is changed to have the order of 7.1.2,
`tests/reference/typescript/six.cjs` says how, and `.github/workflows/typescript-7.yml` holds it to 7.1.2 itself once a day.

**How an expected file is made:**

| Files | Command |
|---|---|
| `tests/fixtures/NAME.luau`, `tests/fixtures/refused/NAME.txt` | `node tests/scripts/refresh.mjs NAME` |
| `tests/fixtures/declarations/*.d.ts` | `node tests/reference/roblox-ts/declarations.mjs --write`, which writes all |
| `tests/fixtures/maps/` | `node tests/reference/roblox-ts/maps.mjs --write`, which writes all |
| `tests/fixtures/flamework/` | `node tests/reference/flamework/refresh.mjs NAME` |
| `tests/fixtures/projects/NAME/` | `node tests/scripts/projects.mjs NAME`, on Windows |
| `tests/fixtures/conformance/` | `node tests/scripts/conformance.mjs --refresh` |
| `tests/fixtures/typescript-theirs.txt` | `node tests/scripts/typescript.mjs --save` |
| `tests/fixtures/lint/` | `node tests/reference/eslint/refresh.mjs NAME` |

`node tests/scripts/refresh.mjs` without a NAME makes the first two and the whole projects anew. The projects take more than three hours:
`node tests/scripts/parts.mjs 1 3` makes one of three parts, and GitHub does all three once a day (`typescript-7.yml`).

**Which script asks whom:**

- `tests/scripts/refresh.mjs`, `tests/scripts/conformance.mjs`, `tests/scripts/typescript.mjs` and `tests/scripts/public.mjs` ask the judge, so both.
- A script that only needs what stock writes begins with `import "../tests/reference/typescript/on-six.mjs"`: `benchmark/check.mjs`, `tests/scripts/projects.mjs`,
  `tests/scripts/edits.mjs`, `tests/scripts/back.mjs`, those of `tests/fuzz/`, `tests/reference/roblox-ts/declarations.mjs`, `tests/reference/roblox-ts/maps.mjs`, `tests/reference/roblox-ts/types.mjs`, and
  the scripts of `tests/reference/flamework/` and `tests/reference/react/`. The errors they show are those of 6.0.3.
- `tests/reference/roblox-ts/order.mjs --compare` asks 7.1.2 for the order. `--five` asks 5.9.3, for when each type was first made.
- `node tests/reference/typescript/types.mjs --errors tests/reference/roblox-ts/tsconfig.json FILE.ts` prints the errors of 7.1.2 alone.

**What TypeScript 5.9.3 still does.** It judges the linter (`tests/reference/eslint/refresh.mjs`), until typescript-eslint takes a newer one: on
6.0.3 its rules crash. It says what the settings of a project mean (`tests/reference/typescript/settings.mjs`), as roblox-ts asks for settings that 7
has no more. And with `ON_SIX=five` in the environment the scripts of the second kind ask stock on 5.9.3, to see what the move changed.

## Moving the pin

roblox-ts publishes `@next` after a merge there. `node tests/reference/roblox-ts/move.mjs next`, or with a version, takes
the pin to it: the names of the version, the lock files, the oracles, `tests/reference/roblox-ts/roblox-ts`
and every expected file. It adds the fixtures that differ to
`tests/fixtures/pending.txt`, which only this command may do, and ends with what changed. Then, by hand:

1. Read `tests/reference/roblox-ts/moved.diff`, the change of its source. Its texts go to `packages/syntax/src/messages.blood`, its
   lowering to `packages/compiler/src/lower/`, what it does with projects to `packages/compiler/src/project/` and `packages/rojo/src/paths/`, its `include` to `packages/compiler/runtime/`. A branch `next/NUMBER`
   may hold the change of a pull request already: `git branch -r --list 'origin/next/*'`.
2. Take lines out of `tests/fixtures/pending.txt` until it is empty, or say in the pull request what stays.
   Other expected files have no such list: `blood test` fails until they are right.
3. Run what the move does not: `node tests/scripts/conformance.mjs --refresh` (its tests change as well),
   `node tests/scripts/run.mjs`, `node benchmark/check.mjs`, `node tests/scripts/public.mjs` and
   `node tests/scripts/typescript.mjs --save`, an hour, without which the merge queue stops.

`benchmark/results` keeps the version it was measured with.

TypeScript moves apart from roblox-ts: its versions are in `tests/reference/typescript/package.json`. `move.mjs` does not change them. The checker has to
follow it: read its release notes, hold `tests/reference/typescript/six.cjs` to the new order with `node tests/reference/typescript/order.mjs`, and run
`node tests/reference/roblox-ts/types.mjs --compare`, `tests/reference/roblox-ts/tree.mjs`, `tests/reference/roblox-ts/order.mjs` and `tests/reference/roblox-ts/files.mjs` over every fixture first.
