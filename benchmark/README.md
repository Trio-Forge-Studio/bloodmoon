# The benchmark game

Lanternfall, a round-based arena game written in roblox-ts the way a studio would have it after two
years, and a runner that builds it with several compilers and compares them. It is not playable:
there are no models and no gameplay tuning. It exists to be compiled.

```sh
node benchmark/run.mjs                        # the small size, every compiler, every scenario
node benchmark/run.mjs --sizes small,medium,large --runs 5 --watch --lune
node benchmark/run.mjs --compilers bloodmoon --scenarios full   # its reference is added
node benchmark/run.mjs --sizes large --untimed roblox-ts-dev,roblox-ts-68648b0   # stock only for the comparison
node benchmark/run.mjs --slot QUEUE ...       # on a machine that builds other things too: lib/slot.mjs
node benchmark/run.mjs --scenarios leaf --watch --watch-edits leaf   # only the leaf, in builds and in watch mode
node benchmark/run.mjs --watch --watch-rounds 3   # start the watchers three times, with the leaf edits each time
node benchmark/generator/generate.mjs medium  # look at what the generator makes
```

The results go to `benchmark/results/NAME.json` and `NAME.md` (`--out NAME`).

**A series is made of turns.** One kind of build of one size is one turn, with every compiler and variant in it, in random order in each
round. When a turn ends, it is written to `benchmark/work/series/NAME`. The same command again takes only the turns that are missing, so a
stop costs one turn (`lib/series.mjs`). A start with another version of a compiler, another state of the game, other options or another machine
does not go on with what is there: it says what differs, and stops. That holds for the clock of the processor too, as a virtual server may be moved to another physical one. The results are written once every turn is there.

A turn begins with a build of every project from the original source, not timed.

Each kind of build counts 5 times for roblox-ts and 25 times for a native compiler (`--runs`, `--native-runs`). The native ones take a fraction
of a second, and of 5 such builds the middle one moves by a tenth or more: too much to say which of two is ahead. The rounds after the fifth
are theirs alone.

**Who is ahead** in a row of the website's tables is decided by the rounds, as every compiler builds once in each: for each round the ratio of the
two, and one is ahead only when the 95 % interval of the mean ratio does not hold 1 (`site/src/lib/ahead.ts`). Otherwise it is too close to tell,
whatever their middle builds say. It is the same rule for every row and compiler, for time and for memory.

With `--slot`, each turn and each round of watch mode waits for its place in the machine's own queue script, alone. What the `--untimed` compilers
build waits for one beside others. No round begins that would end later than 9 minutes into its turn, and a turn ends after two rounds in which
no build counted, because another program was at work. The longest is a full build of the medium game by every compiler, roblox-ts too, about 7 minutes.

## The figures on the website

[bloodmoon-rbx.dev](https://bloodmoon-rbx.dev) shows a full build of the medium game, and [its page about speed](https://bloodmoon-rbx.dev/docs/speed/)
four games with five kinds of build each. They are of 28 December 2026, 00:01 to 00:49 UTC, with roblox-ts 3.0.0-dev-d850993 (TypeScript 5.9.3),
rbxts-rs 0.1.8 and flamework-rs 0.1.6 (TypeScript 7.1.2), and Bloodmoon 0.1.0-alpha.9 from npm (TypeScript 5.9.3).

Bloodmoon is behind in 12 of the 20 lines and ahead in 7, and one is too close to tell. The table gives how much more time Bloodmoon takes than
rbxts-rs, or flamework-rs with Flamework: the mean of the ratios within each round, and its 95 % range.

| | medium, 594 files | large, 2,401 files | medium with Flamework, 583 files | large with Flamework, 2,388 files |
|---|---|---|---|---|
| Everything, from nothing | behind, +12 % (+7 to +18) | behind, +10 % (+5 to +15) | behind, +101 % (+91 to +111) | behind, +110 % (+104 to +116) |
| Again, nothing changed | **ahead**, −89 % (−90 to −89) | **ahead**, −90 % (−90 to −89) | **ahead**, −90 % (−92 to −87) | **ahead**, −92 % (−94 to −89) |
| After a change in a file few others use | too close to tell, +5 % (−1 to +12) | **ahead**, −5 % (−9 to −1) | behind, +107 % (+96 to +118) | behind, +98 % (+90 to +107) |
| After a change inside a file many others use | **ahead**, −67 % (−70 to −65) | **ahead**, −73 % (−74 to −72) | behind, +59 % (+52 to +66) | behind, +66 % (+61 to +72) |
| After a change to types many files use | behind, +27 % (+23 to +32) | behind, +14 % (+10 to +19) | behind, +110 % (+101 to +120) | behind, +121 % (+114 to +128) |

- **Memory of a full build:** 137 MiB against rbxts-rs's 108 for medium, and 268 against 230 for large, as Bloodmoon works on up to three cores by
  itself. With `--cores 1` it takes 100 and 202 MiB, and 0.52 and 1.73 s in place of 0.34 and 1.02 s. With Flamework it stays on one core for a full build, and
  takes 104 against flamework-rs's 114 MiB, and 204 against 242.
- **The Luau of rbxts-rs differs from that of roblox-ts** in 33 of the 596 files of the medium game, as it documents. Bloodmoon's is the same in
  all of them.
- **After an edit against from nothing:** after each kind of edit, what each native compiler left was the same as what it writes for the same source
  from nothing, in all four games (`--afresh`).
- **One build of the 25 with nothing changed** took Bloodmoon 0.21 s in the medium game with Flamework, and 0.70 s in the large one: the first. The
  build before it had written new identifiers into `flamework.build`, and 0.1.0-alpha.9 then looks at the project once more. The middle build,
  which the tables show, does not depend on it.

**How they were taken.** The medium game is one series, with and without Flamework in the same rounds. The large one is two, without and with
Flamework, as a turn of both would take longer than 10 minutes. The turns were, in this order: medium full, leaf, hub's type, no change, hub's body;
large full, without Flamework, then with it; large without Flamework, no change, leaf, hub's body, hub's type; the same four with Flamework.
The native compilers have 25 builds for each line, and roblox-ts 5 in the medium game and 3 in the large one. The others are compared with roblox-ts 68648b0, which is
not timed. A build that was made again is not in the round of the others, so 22 to 25 rounds count for each comparison.

**Turns that were thrown away**, each for all compilers at once. The fixed program is timed at the beginning and at the end of a turn (see "What is
measured"). Its times of the first two were not written down, as the runner did not keep them yet, and the third was stopped before its end.

| Began, UTC | Turn | Why | The fixed program, in seconds |
|---|---|---|---|
| 23:51 | medium, full | the speed changed by more than a tenth | not written down |
| 23:55 | medium, full | the speed changed by more than a tenth | not written down |
| 23:59 | medium, full | another program installed packages on the server | stopped |
| 00:05 | medium, no change | the speed changed by more than a tenth | 0.585, 0.673 |
| 00:06 | medium, no change | the same | 0.648, 0.575 |
| 00:08 | medium, hub's body | the same | 0.684, 0.601 |
| 00:10 | medium, hub's body | the same | 0.642, 0.570 |
| 00:30 | large, no change | the same | 0.737, 0.603 |
| 00:32 | large, leaf | the same | 0.714, 0.631 |
| 00:33 | large, hub's body | the same | 0.718, 0.608 |
| 00:40 | large with Flamework, leaf | the same | 0.691, 0.556 |

In each of the eight from 00:05 on, the compiler that was ahead is the one that is ahead in the table.

The website reads its tables from `results/` by itself. Its sentences and what stands here are written by hand, so a new series changes them too.

## The check before a merge

```sh
blood build --dev -o bloodmoon.exe            # or a release build, or any binary
node benchmark/check.mjs                      # takes ./bloodmoon.exe (or ./bloodmoon)
node benchmark/check.mjs --bloodmoon PATH     # another binary; also $BLOODMOON
node benchmark/check.mjs --variants plain --keep   # one variant, and keep its project folders
node benchmark/check.mjs --cores 2                 # another number of cores than 1 and 4
```

It compiles the small game, plain and with Flamework 1.3.2, and compares every file Bloodmoon
writes under `out/` and `include/` with what stock roblox-ts 3.0.0-dev-d850993 writes from the same
project, byte for byte. Each is built with `--cores 1` and with `--cores 4`, as how many Bloodmoon
takes by itself depends on the size of the program. It times nothing. It exits 0
when all is the same, and otherwise names each file that differs, with the first line that does.

It keeps what it needs in one folder per machine, shared by every checkout:
`%LOCALAPPDATA%\bloodmoon-benchmark` on Windows, `~/.cache/bloodmoon-benchmark` elsewhere, or
`$BLOODMOON_BENCH_CACHE`.

- The packages of `stacks/ts5-dev` are installed there once for each lockfile (48 MB).
- Stock's output is made there the first time for each state of `game/`, of `lib/assemble.mjs` and of
  the packages, which takes about a minute. The five latest are kept for each variant.
- Each run assembles its projects there, with the packages hard-linked, and deletes them after.

After the first run, a check takes a few seconds: four Bloodmoon builds. It needs Node and npm, and
runs the same in Git Bash on Windows and on Linux.

## The comparison before a release

```sh
node benchmark/since.mjs --run RUN                  # the program of that run of packages.yml against the latest on npm
node benchmark/since.mjs --program PATH --old PATH  # any two programs, built the same way
node benchmark/since.mjs --run RUN --usual-cores    # without --cores, as people run them
```

It says whether Bloodmoon got slower since the last release: small and medium, plain, and small with Flamework, 24 full builds of each
program in turns (A B C, C B A), with `--cores 1` and held to one core. It compares their CPU time. For a person to run, on Linux; the steps of a
release (`npm/README.md`) say when, and what to do then.

- **With `--usual-cores`** both start without `--cores` and may use every core, and the time that passes is compared, not the CPU time.
  This shows what a new default does to people's builds; one core shows whether the code got slower. The CPU time is said beside it and fails
  nothing. Each answer names which of the two it is. It also says when several cores cost the new program more than 2 times the CPU time or
  1.5 times the memory it takes with `--cores 1`, by one such build in every fourth turn. That fails nothing either.
  The figures for memory hold for one setting of the system: on our server, which gives every program large pages, alpha.6 takes 1.46 times on small
  and 1.34 times on medium, and alpha.3 with four cores 1.55 times on both.
- **What is compared** is the mean of the faster half of the builds. Other work only ever adds to a build, so the slower half says more of the machine.
- **The range beside each figure** says how sure it is: 97 of 100 draws from the same builds lie in it.
- **The old program takes part twice**, under two names, so each run shows what the machine makes up.
- **Exit 1, slower:** over 3 %, and the whole range is over 1 % and over what the two old rows differ by.
- **Exit 0, not slower:** at most 3 %, and the range ends at 4 % at most.
- **Exit 3, cannot tell:** neither, after up to four times as many builds. **Exit 2:** nothing was measured.
- Peak memory is said, and stands out when it grew by more than 5 %. It fails nothing.
- **Instructions** are said where `perf` may count them. They come the same to 0.01 % on the busiest machine, so a small change of the code shows at
  once. But fewer instructions are not less time, so they decide nothing. They grow with the length of the project's path: compare them within
  one call only.
- **How often it is right:** the program of alpha.3 against itself came out "not slower" in all 6 games that were measured to the end, after 24 to 72
  turns. Drawn again and again from kept builds, a program against itself was "not slower" in 90 to 100 of 100 games and "slower" in 2 at most; one
  that is 5 % slower was found in 87 to 100, one that is 3 % slower, just at the limit, in 41 to 68.
- It takes about 4 minutes when every game is told after 24 or 48 turns, and up to about 12.

**Level** is more than "not slower": a program that takes 2.5 % more time and 4 % more memory still passes above. `--level` asks for less than 1.5 %
more CPU time and less than 1 % more memory in four games, small and medium, plain and with Flamework v1:

```sh
node benchmark/since.mjs --level DIR --run RUN --against VERSION --games small-plain   # adds 96 turns of a game to DIR, and says what DIR tells
node benchmark/since.mjs --level DIR                                                   # measures nothing, says what DIR tells
```

- It takes 96 turns of each game, and 192 of small plain: two calls, best at different hours. That is about 25 minutes in all.
- The answer is that of every build in DIR. Each series is compared within itself, and counts by its turns. Builds of other programs or of another
  machine are refused.
- Exit 0: level in all four games. Exit 1: not level, and it names the game and by how much. Exit 3: not known yet, and it names what is still to be
  measured. The time that passes is said beside it and decides nothing.
- The answer holds for one machine in one state. How much more memory a program takes than another moves with the settings of the system, such as how
  it gives out large pages: when they were changed, begin again in another folder.
- Drawn from kept builds, with these turns a level program is called slower in 2 to 4 of 100 games, and one that is 3 % slower is called level in
  as many at most.

GitHub's machines can tell it too, and so without the settings of ours. `.github/workflows/level.yml` does the same there, in several jobs, and
fails when the program is not level or that is not known:

```sh
gh workflow run level.yml -f new="--run RUN" -f against=VERSION   # or new="--npm VERSION"; -f jobs=2 for a first look
```

- Each job gets another machine and is compared within itself: 48 turns of the four games, in 4 to 7 minutes. It says processor, protections of the
  kernel, large pages and page faults, as what a page fault costs differs between them.
- A program against itself came out within 0.4 % in every one of four jobs, and within 0.2 % in all together. But of a program that is slower, two
  machines with the same processor said 6.0 and 7.1 %. So four jobs are the rule. Two are enough for a first
  look, but not when that comes out between 0.5 and 2.5 %.
- Each job takes one of the 20 places that all our checks share.

The two programs are to be built the same way: that of npm has profile data, which a plain `blood build --release` has not. With
`--run` they are.

## What a change gives, in seconds

```sh
node benchmark/against.mjs medium-plain full new=PATH main=PATH        # GAME: small, medium or large, then -plain or -flamework
node benchmark/against.mjs medium-flamework leaf new=PATH main=PATH    # KIND: full, noop, leaf, hub, hubType
node benchmark/against.mjs medium-plain full a=PATH b=PATH b1=PATH,--cores,1   # any others: a table
```

It builds a candidate, `main` and rbxts-rs (flamework-rs with Flamework) in the same rounds, 25 times each, and answers in three lines: how much
faster `new` is than `main`, how far each is from the other compiler, and the control. The control is `main` built twice in each round, against itself,
and the fixed program at both ends. Each figure is the mean of the ratios within the rounds, with its 95 % range. A line whose range has both signs says "too close to tell".
With 25 rounds, a program against itself has a range of about 5 % to both sides. So judge a smaller change by its instructions, and give its seconds with their range.
All output is compared with roblox-ts's. `new` and `main` are to be built the same way. A plain `blood build --release` has no profile
data and is slower than what npm has, so beside rbxts-rs it looks slower than what people install.

## The game

| Where | What |
|---|---|
| `game/src/shared` | Types many files import (`types/`), configuration tables (`config/`), utilities (`util/`), and the rules of the game as pure code (`domain/`): inventory, combat, quests, economy, progression, rounds |
| `game/src/server` | Server code that does not depend on Flamework: player data on ProfileStore, enemy brains, combat, rounds, chat commands, analytics, leaderboards |
| `game/src/client` | Client state in Charm atoms (`store/`) and the interface in React (`ui/`): HUD, inventory, shop, quests, settings, leaderboard, codex |
| `game/framework` | The services and controllers, written for Flamework 1.3.2 |
| `game/flamework` | Flamework's networking, components and entry points |
| `game/flamework-v2` | The entry points of Flamework 2.0.0-beta.1 |
| `game/plain` | The variant without Flamework: typed remotes with hand-written guards, a small component system, the wiring and entry points |
| `generator/` | Grows the game to a size, from a seed |
| `stacks/` | The packages each compiler builds against, with lockfiles |
| `lib/`, `run.mjs` | The runner |
| `lune/` | Runs the startup of a build in Lune, with stand-ins for Roblox |

Packages, at exact versions: `@rbxts/services`, `react` and `react-roblox` 17.3.13-ts.1, `charm` and
`react-charm`, `ripple`, `janitor`, `goodsignal`, `t`, `profile-store`, `sift`, and Flamework's core,
networking and components.

### Variants

`lib/assemble.mjs` makes each one from the same source:

- **flamework-v1**: `src`, `framework` and `flamework`, with `rbxts-transformer-flamework` 1.3.2.
- **flamework-v2**: the same, for Flamework 2.0.0-beta.1, which flamework-rs follows. Its packages are
  `@flamework-experimental/*`, `@Service()` and `@Controller()` become `@Provider()`, and its two entry
  points use `Flamework.createModule()`. Nothing else changes. Bloodmoon follows Flamework 1.3.2, so it
  does not build this variant, and flamework-rs does not build v1.
- **plain**: `src`, `framework` and `plain`, without Flamework. The services and controllers are the
  same files with their decorator line dropped and their lifecycle interfaces imported from
  `shared/lifecycle.ts` instead of `@flamework/core`. They are constructed by hand in
  `plain/server/services/index.ts` and `plain/client/controllers/index.ts`. The networking and the
  components are written by hand for this variant.

### Sizes

`small` is the hand-written game alone: 195 files per variant. `medium` and `large` add biomes from
`generator/generate.mjs` until the game has about 600 and 2,400 files. Each biome is a feature as a
studio would add one: items, creatures with loot (some from the previous biome), quests that require
the previous biome's, offers, an arena, lore, a brain per creature that extends one of the core
behaviours, two codex pages and a card per creature, a service (one of three kinds), a controller and
a shrine component. The indexes that gather the biomes are imported by the core's configuration, so
every biome reaches the rest of the game. The same seed gives the same files.

## The compilers

| Id | What | Stack | Variants | Its Luau must match |
|---|---|---|---|---|
| `roblox-ts-dev` | roblox-ts 3.0.0-dev-d850993 on TypeScript 5.9.3 | `ts5-dev` | plain, flamework-v1 | (reference) |
| `roblox-ts-68648b0` | roblox-ts master at 68648b0, published as 3.0.0-dev-68648b0, on TypeScript 5.9.3 | `ts5-68648b0` | all three | (reference) |
| `bloodmoon` | this repository, `blood build --release` | `ts5-dev` | plain, flamework-v1 | `roblox-ts-dev` |
| `rbxts-rs` | rbxts-rs 0.1.8, `rbxtsc`, built from the tag with `cargo install --locked` (see below) | `ts7` | plain | `roblox-ts-68648b0` |
| `flamework-rs` | flamework-rs 0.1.6, `rbxtsc-fw`, built the same way | `ts7` | flamework-v2 | `roblox-ts-68648b0` |
| `roblox-ts-3.0.0` | the 3.0.0 release on TypeScript 5.5.3; only when named in `--compilers` | `ts5-300` | all three | (reference) |
| `bloodmoon-cores-1` | the same binary as `bloodmoon`, with `--cores 1`; the full build only | `ts5-dev` | plain, flamework-v1 | `roblox-ts-dev` |
| any | only with `BLOODMOON_ALSO`, which `against.mjs` sets: any number of Bloodmoon binaries, with options of their own | `ts5-dev` | plain, flamework-v1 | `roblox-ts-dev` |
| `bloodmoon-alt` | only with `BLOODMOON_ALT=PATH`: another Bloodmoon binary, such as one built by another version of Blood; `PATH.json` beside it says what it is, `BLOODMOON_ALT_LABEL` names it | `ts5-dev` | plain, flamework-v1 | `roblox-ts-dev` |

`BLOODMOON_SRC=DIR` builds `bloodmoon` from another checkout instead of this one.

**rbxts-rs and flamework-rs are built by us**, as they publish programs for Windows only. We build their tags as their README says for Linux, with
the settings of their own release build: optimization level 3, link-time optimization over the whole program, and the allocator mimalloc. Their
programs for Windows are built a little differently, with a link-time optimization that takes less time and, by their own figures, makes the
compiler 2 to 5 % slower. So ours are the faster kind.

rbxts-rs's README says it follows "stock roblox-ts (3.0.0, master 68648b0)". That commit is 128
commits past the 3.0.0 release and 43 before Bloodmoon's pin, and its Luau is not the release's: it
writes fewer temporaries, and `include/` holds `.luau` files. Against the npm 3.0.0 release, rbxts-rs
differs in 144 files of 195; against 68648b0, only in the ways it documents. 68648b0 is its reference.

To add a compiler, add an entry to `lib/compilers.mjs`: how to install it, its stack, its variants,
its reference, and its build and watch command lines.

### What differs between the stacks, and why

The source is the same. These are the only differences, and all of them are configuration:

- rbxts-rs is on TypeScript 7, which has no `moduleResolution: node10` and loads no type root by
  itself. Its `tsconfig.json` has `module: preserve`, `moduleResolution: bundler` and
  `types: ["types", "compiler-types"]`, and no `downlevelIteration`, as rbxts-rs's own template does.
  The others keep roblox-ts's template: `module: commonjs`, `moduleResolution: Node`.
- rbxts-rs needs `@rbxts/compiler-types` 3.0.0-types.1-ts7.0 from its own release. It differs from
  3.0.0-types.0 only in `types/Iterable.d.ts`: `Iterable`, `IterableIterator`, `AsyncIterable` and
  `AsyncIterableIterator` take three type parameters, as TypeScript 7 looks them up.
- Every stack has the same `@rbxts` runtime packages at the same versions, and the same checks:
  `strict`, and the rest of roblox-ts's template. Every project builds with `incremental: true`.
- Every project has the same `package.json` name and starts from the same `flamework.build`, with a
  fixed salt. Flamework derives its remote ids from both, and would otherwise make a random salt for
  each project, so that no two builds had the same ids.

## What is measured

For each size, variant and compiler, in its own copy of the project:

- **Full build**: `out/` and `include/` deleted, then a build.
- **No change**: a build right after another.
- **Leaf edited**: the file the fewest others depend on, among those of every variant, gets a
  constant of its own that changes its Luau but none of its types (`const benchmarkEdit = N`),
  then a build. That is what a change inside a function body costs.
- **Hub, body**: the same for the file most others import directly. As its types do not change,
  a compiler that makes anew only what a change reaches (Bloodmoon from #178) need not touch the
  files that import it.
- **Hub, type**: the same, and every exported type alias of the hub written on one line gets
  an optional member of its own (`& { readonly _benchmarkEdit?: N }`). Each file that uses one of
  those types sees it change, and only the hub's Luau changes: what a change to a type many files
  use costs.

Each compiler is started directly, from a bash script (`lib/measure.sh`). Each build runs in a systemd scope of its own, so its cgroup holds every process it starts. Its
CPU time is the cgroup's, and its peak memory is the peak of the summed resident memory of those
processes, sampled every 5 ms. The cgroup's own peak, which also counts page cache, is in the JSON.
The tables give the median and the range.
A cold build of each comes first and is not timed.

**A time counts only if the build is complete and right.** After every timed build, its whole
output (`out/` and `include/`) is compared, file by file, with the output of its reference for the
same source. Only the first line, which names the compiler's version, is left out. The table gives
the number of identical, different and missing files. A build that fails, or whose output differs
from its reference in any other way than below, is not given a time: the table says how far it got
instead.

A compiler may document differences from stock as deliberate. `lib/divergences.mjs` recognizes two,
and a file that differs only by them counts as right; the table counts them apart:

- `jsx-order` (rbxts-rs and flamework-rs): when a later attribute or child of a JSX element has
  statements of its own, the attribute table or the tag is stored in a local first, so that it is
  evaluated in order. rbxts-rs lists it under "Deliberate differences from stock".
- `ts7-order` (flamework-rs): TypeScript 7 orders the members of a union, and the properties a
  plugin is given, differently. Flamework's generated guards and id lists then name the same items
  in another order.

Each check undoes only its own difference in both texts and compares what is left, ignoring
whitespace. A difference of whitespace alone is not explained.

**The machine has to be quiet.** Other work slows a compiler that uses many cores more than one that uses
one, so a busy machine changes who is ahead, and not only how long all of them take. The load average does
not tell: it counts the threads of the compiler that is timed. So the runner reads the kernel's count of all
processor time (`/proc/stat`) around every build, and takes off what the build and the runner used
(`lib/quiet.mjs`). A build during which other programs used more than half a core does not count: the runner makes it
again, and the report says how many it was for each compiler. Only what others used decides that, never how long the
build took. As a compiler's own work is not counted, none can break the limit alone, however many cores it uses.

**Compare times within a turn only.** The speed of a shared machine changes: the same program
built the large game in 6.2 s one evening and in 2.6 s the next morning. So the compilers and variants are compared within one
turn, and the runner times one fixed program at the beginning and the end of each (`lib/steady.mjs`; `--steady PATH` names another than
the Bloodmoon that is timed). A turn does not count when that program's times differ by more than a tenth, or when builds of a quiet machine
are missing. It is taken once more, and if that is no better, the runner names it, exits with 1 and writes no results: the same command again
tries it anew. `--trial` keeps every turn, on any machine, and puts the results in `benchmark/work/not-kept`.

**No program has large pages.** Linux can give a program its memory in pages of 2 MB instead of 4 kB, which makes a compiler faster. Most systems
give them only to a program that asks. Some give them to all, as the server of our figures does, and then a program may still refuse them:
mimalloc does so for rbxts-rs. So a figure taken with them would favour Bloodmoon, and tell little of most computers. The runner starts
everything without them, itself included (`lib/no-large-pages.py`). For the small game on one core, Bloodmoon then has 16,400 page faults instead
of 4,700, and rbxts-rs 15,400 in both cases. `--large-pages` leaves the system's setting as it is.

The report also says which of the kernel's protections against weaknesses of the processor are off. Without them a page fault costs less, for every
compiler.

Watch mode (`--watch`) is timed apart, for the compilers that have one: from saving the file to its
Luau being written. The runner looks at the output with `stat` and reads it only when it changed.
rbxts-rs's watcher restarts its 100 ms debounce on every inotify event in the folders it watches,
reads included, so reading the output every few milliseconds held its rebuild back by 5 to 35
seconds. Anything that keeps reading files under `out/` (a tool polling it) would do the same.

It also records the CPU time of each edit and the resident memory of each watcher, both summed over its
processes: what it holds after 30 idle seconds following its first build, and its peak during each edit,
from saving the file until nothing more is written. The peak is the kernel's own (`VmHWM`, reset before each edit through
`/proc/PID/clear_refs`), so nothing is sampled while an edit is timed. With one process it
is exact; with more, their peaks are added though they may not have come together, so the table says "at
most", and the JSON has each apart.

`--lune` runs each build's startup in Lune 0.11.2 with stand-ins for Roblox (`lune/startup.luau`):
the server's Scripts, then a client's LocalScripts, each loading every module they import and running
Flamework's ignition or the plain wiring. It reports errors, not gameplay.

## Results

Each run writes `results/NAME.md` (the tables, a summary first) and `NAME.json` (every build).
`node benchmark/report.mjs benchmark/results/NAME.json` writes the Markdown again from the JSON. Only the
newest results of each kind are kept here; older ones are in the history of git.

| File | What |
|---|---|
| `medium.md` | medium game, plain and with Flamework v1 and v2, all five kinds of build, every compiler |
| `large-plain.md` | large game, plain, the same |
| `large-flamework.md` | large game with Flamework v1 and v2, the same |

All three are of the series above. They have no watch mode, no Lune check and no small game. Files from before 28 December 2026 are only in the history of git.
Those from before 25 December are of a busy machine, which slows a compiler that uses several cores more than one that does not. **Do not read from
their times who is ahead.**

Stock takes most of the time of a series. A compiler named in `--untimed` is not timed: it goes once
through the same edits as the others, in the same order, for them to be compared with build by build.
What it wrote is kept in the folder `check.mjs` uses too, under a hash of what made it: every file of
the project at each step, the lockfile of the packages, the versions of roblox-ts, TypeScript, the
transformers and Node, and the command line (`lib/references.mjs`). When one changes, all is made
again. `--prepare` makes what is
missing and stops, so that a series on a quiet machine holds only timed builds.
A build that is made again after the usual rounds is compared with the last kept output of the same edit after the
same edit before it. That needs three rounds, so the runner refuses `--untimed` with fewer `--runs`, but for a full
build alone and with `--trial`.
