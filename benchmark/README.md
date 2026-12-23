# The benchmark game

Lanternfall, a round-based arena game written in roblox-ts the way a studio would have it after two
years, and a runner that builds it with several compilers and compares them. It is not playable:
there are no models and no gameplay tuning. It exists to be compiled.

```sh
node benchmark/run.mjs                        # the small size, every compiler, every scenario
node benchmark/run.mjs --sizes small,medium,large --runs 5 --watch --lune
node benchmark/run.mjs --compilers bloodmoon --scenarios full   # its reference is added
node benchmark/generator/generate.mjs medium  # look at what the generator makes
```

The results go to `benchmark/results/NAME.json` and `NAME.md`.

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
| `roblox-ts-3.0.0` | roblox-ts 3.0.0 on TypeScript 5.5.3 | `ts5-300` | plain, flamework-v1, flamework-v2 | (reference) |
| `bloodmoon` | this repository, `blood build --release` | `ts5-dev` | plain, flamework-v1 | `roblox-ts-dev` |
| `rbxts-rs` | rbxts-rs 0.1.7, `rbxtsc`, built from the tag with `cargo install --locked` | `ts7` | plain | `roblox-ts-3.0.0` |
| `flamework-rs` | flamework-rs 0.1.5, `rbxtsc-fw`, built the same way | `ts7` | flamework-v2 | `roblox-ts-3.0.0` |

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

## What is measured

For each size, variant and compiler, in its own copy of the project:

- **Full build**: `out/` and `include/` deleted, then a build.
- **No change**: a build right after another.
- **Leaf edited**: the file the fewest others depend on, among those of every variant, gets a
  constant of its own that changes its Luau but none of its types (`const benchmarkEdit = N`),
  then a build. That is what a change inside a function body costs.
- **Hub edited**: the same for the file most others import directly.

Each build runs in a systemd scope of its own, so its cgroup holds every process it starts. Its
CPU time is the cgroup's, and its peak memory is the peak of the summed resident memory of those
processes, sampled every 5 ms. The cgroup's own peak, which also counts page cache, is in the JSON.
Runs of a scenario are interleaved across compilers, and the tables give the median and the range.
A cold build of each comes first and is not timed.

**A time counts only if the build is complete and right.** After every timed build, its whole
output (`out/` and `include/`) is compared, file by file, with the output of its reference for the
same source, and the table gives the number of identical, different and missing files. A build that
fails is not given a time: the table says how far it got instead.

Watch mode (`--watch`) is timed apart, for the compilers that have one: from saving the file to its
Luau being written.

`--lune` runs each build's startup in Lune 0.11.2 with stand-ins for Roblox (`lune/startup.luau`):
the server's Scripts, then a client's LocalScripts, each loading every module they import and running
Flamework's ignition or the plain wiring. It reports errors, not gameplay.

## Results

See `results/`.
