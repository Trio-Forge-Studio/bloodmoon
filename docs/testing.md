# `bloodmoon test`: the design

What the command is to be. `packages/testing/src/` has the first version, and the part for Studio.

## What it is for

You write a test beside your code, as people do with Jest, and run it without opening Roblox:

```ts
// src/shared/units.spec.ts
import { describe, expect, it } from "@rbxts/jest-globals";
import { toStuds } from "./units";

describe("units", () => {
	it("converts metres", () => {
		expect(toStuds(1)).toBe(4);
	});
});
```

When the answer is wrong, this is what you read (an example, in the layout that the trial has):

```
FAIL src/shared/units.spec.ts (1 test, 12 ms)

  ● units › converts metres

    expect(received).toBe(expected)

    Expected: 4
    Received: 5

       5 | describe("units", () => {
       6 | 	it("converts metres", () => {
    >  7 | 		expect(toStuds(1)).toBe(4);
       8 | 	});
       9 | });

      at src/shared/units.spec.ts:7
```

- `bloodmoon test` finds every `*.spec.ts` and `*.test.ts`. `bloodmoon test units` takes only those with `units`
  in their path, and `-t "converts"` only the tests with that name.
- A failure shows your TypeScript, never the Luau made from it.
- `bloodmoon test --json` prints one object on stdout, in the shape of `jest --json`, and all else on stderr. It leaves out what we do not
  know, such as the column of a test. When the project does not compile, stdout stays empty. It does not go with `--watch`.
- In GitHub Actions (`GITHUB_ACTIONS` is `true`) a line `::error file=…,line=…` for each of the first ten failures has GitHub show them in
  the pull request.
- `bloodmoon test --coverage` says which lines the tests reach and writes `coverage/lcov.info`. Luau counts them itself, in the bytecode, so
  the Luau of a run is the same with and without. A line counts when a statement begins on it, and as reached when either side of an
  `a ? b : c` ran. A file that no spec loads is compiled and not run, so all its lines are there with a zero. It does not go with
  `--watch`, where a round runs some of the specs, nor with `--roblox`, as Roblox tells no counts.
- `bloodmoon test --watch` stays open. After a save it runs only the specs that use what changed. It does not
  guess: each run says which files each spec has loaded.
- Nothing new to learn and nothing to install: the tests people already have for `@rbxts/jest-globals` and TestEZ are to run as
  they are. We try that on the specs of public projects.
- Your `out` folder is not touched, and a normal build does no more work than before.
- Specs run also when `globIgnorePaths` leaves them out of the game, as `**/*.spec.luau` does. A pattern that leaves out a spec, or a
  folder with one, does not count in a test run; the others do.

## How it works

1. **Compile.** The project is compiled as always, into a folder of its own in `node_modules/.cache`. Each piece
   of Luau is marked with the line of TypeScript it comes from. The next time only what changed is compiled.
2. **Run.** A *Luau machine* (a program that runs Luau, as Roblox has one inside) runs the specs. Your code asks
   for `game`, `Instance` or `task.wait`, and gets **stand-ins**: imitations of those parts of Roblox, written by us.
3. **Report.** What failed is led back to its line of TypeScript.

Each spec file gets a Roblox of its own, so no file can disturb another. Time is not real there: `task.wait(5)`
waits five seconds of the game, and none of yours.

## What runs them

**Roblox's own Luau, built into Bloodmoon.** Roblox publishes the program that runs Luau, in C++. With it inside, a test runs the
Luau that Bloodmoon makes, on your computer, without Roblox and without an account. The language itself surely behaves as
in Roblox; the rest of Roblox is our stand-ins. Compared before the choice:

| | **Roblox's own, built in** | **Lune, beside it** | **Our own, in Blood** |
|---|---|---|---|
| What it is | The official Luau, which Roblox publishes as C++, inside Bloodmoon | A separate program that others make, with the same Luau inside | A new one, written by us |
| Same results as Roblox | Yes, it is the same code | Yes, but some errors arrive changed | As good as our tests of it. Each slip is a test that passes here and fails in Roblox |
| You install | Nothing | One more program, 14 MB | Nothing |
| Time to the first line | 7 ms | 43 ms | Not known |
| A hundred tiny tests | 9 ms | 89 ms | Not known, we expect slower |
| Memory | 9 MB | 21 MB | Not known |
| Stops an endless loop, and names its test | Yes | No, only by ending everything | Yes |
| Can show which lines the tests reach | Yes | No | Yes |
| Work | Small: tried already, it runs. About 290 lines of C++ of ours | None, the trial uses it | Very large: we assume 15,000 to 20,000 lines. All of Bloodmoon is about 73,000 |
| All in Blood | No: 2.7 MB of C++ from Roblox comes along, and 0.9 MB in the program | No | Yes |

The times are of one run each on a busy computer, without our stand-ins for Roblox. With them, the trial in Lune takes 0.2 to 0.5 s of
work and 22 MB for a hundred small tests in ten files.

Built into `bloodmoon` itself, it would have made each development build after an edit take 143 seconds instead of 16. So it is a small
second program, `bloodmoon-luau`, that comes along with Bloodmoon and that the command starts; you do not notice. It was tried on Linux
and on Windows.

The command speaks to the machine through a few functions, so another one could take its place without a change for anybody.

## Which parts of Roblox are there

| | |
|---|---|
| **The same results** | `Vector3`, `CFrame`, `Color3`, `UDim2` and the other values; `Enum`; the tree of instances with `FindFirstChild`, `Clone`, `Destroy`, attributes and tags; signals; bindables; JSON. The last digits of a `CFrame` can differ |
| **Imitated** | `task` and the clock, `RunService`, remotes, `Players`, keyboard and mouse, `TweenService`, the properties of instances, data stores and memory stores |
| **Not there** | Physics, ray casts (a `RaycastParams` can be made and filled, so you can mock `Raycast` alone), path finding, text and interface sizes, the network |

The stand-ins go as far as the tests of real projects need, and no further: of 174 spec files in public projects that could run
outside Studio, about 158 (91 %) name only parts of Roblox that can be imitated.

Data stores are kept in memory, and are empty at the start of each spec file. They keep to what Roblox's documentation says: values are copied, what
cannot be stored is an error, `GetAsync` answers from a cache for 4 seconds, and requests take time and have a limit. We could not compare
them with Roblox's own, which need a published place.

Properties, attributes and tags are those of your project: of `$properties`, `.meta.json` and `.txt` files, and models. One of a type
that is not there, such as `Content`, stops only the test that reads it. So does one that `rojo serve` sets and `rojo build`
leaves out, such as the `CameraOffset` of a `Humanoid`. `Position` and `Orientation` work: a part stands where they say, as in a place that `bloodmoon pack` makes.

What is not there stops the test with a sentence that says so: replace it with a mock, or run that spec in Roblox. The class database from the Rojo work says which
classes, properties and values exist.

**The danger of any imitation** is a test that passes here and fails in Roblox. Two things hold it small: what we do not have
raises an error, and the list of known differences is part of the documentation. We asked Roblox Studio about 300 questions, and a test
of ours compares the answers of the stand-ins with Studio's, line by line.

## What only the real Roblox has

Some tests need physics, a player with a character, the size of an interface on the screen. Those run in Roblox Studio on your
computer. A spec says so in its first line, and is written with the same `describe`, `it` and `expect`:

```ts
// @test-environment roblox
```

- `bloodmoon test` counts such a file as skipped, never as passed, and says how to run it.
- `bloodmoon test --roblox` runs those too, all in one start of Studio. `roblox-player` in the place of `roblox` gives the spec a player.
  The ordinary specs run first. The part with a player is started only when a spec asks for it.
- With `--watch` too, Studio is started only when `--roblox` is given.
- When `--roblox` finds no Studio, or is not on Windows, and a spec asks for it, that is an error.
- Needed: Studio, logged in. No plugin, no key, nothing uploaded. It works on a copy of your place, and a Studio that you have open is
  left alone. `BLOODMOON_STUDIO` names the program when it is not where Studio's installer puts it.
- The scripts of your game do not start by themselves. A spec loads what it tests.
- What a file adds to the game is gone for the next file, and the modules are loaded anew. **Settings of a service stay:** when a spec
  changes `Workspace.Gravity`, put it back in `afterEach`.
- Roblox ends a test that never waits after about 10 seconds. Should it not, the command names that test as failed after 30 seconds
  and starts Studio again for the files that are left.
- A file that ends Studio is tried once more, after the others, and has failed when it does so again. Studio is started four times at most,
  one after the other. A file that has no result then has failed too, and the last line says why.

It is slow: on 27 December 2026 the 11 files of `packages/testing/example` took 49 s on a laptop, in one start with both parts, 20 s of it for two tests
that never end. About 2.6 GB of memory were taken meanwhile. In a trial of the same method on 24 December, one start took 41 to 54 s, measured ten times. Studio forgets a run that is asked for while it is still opening
the place: 6 of 20 were lost that way. We wait until it is ready, and then lost 0 of 20. If one is lost all the same, the command starts
Studio again by itself. Those counts are of the trial too.

Open Cloud, Roblox's own servers, is not used: it has no physics, allows a few runs a minute, and wants an account's key and an upload.

## The order of the work

1. **First version:** finding and compiling specs, Jest's and TestEZ's functions, mocks, fake timers, the stand-ins above, the
   report, `--watch`, with the machine built in.
2. **Then Studio:** `// @test-environment roblox` and `--roblox`.
3. **As people ask for it:** snapshots.

## Decided

By the owner of the project, on 24 December 2026:

1. Ordinary specs run on **Roblox's own Luau, built into Bloodmoon**.
2. Specs that need the real Roblox run in **Studio**, with a runner of ours. There is no third place.
