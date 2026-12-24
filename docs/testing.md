# `bloodmoon test`: the design

A proposal. The trial behind it is in `testing/`. Two questions at the end are for the owner of the project.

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
- `bloodmoon test --watch` stays open. After a save it runs only the specs that use what changed. It does not
  guess: each run says which files each spec has loaded.
- Nothing new to learn: tests written for `@rbxts/jest-globals` or TestEZ are to work as they are. We try that on the specs of
  public projects.
- Your `out` folder is not touched, and a normal build does no more work than before.

## How it works

1. **Compile.** The project is compiled as always, into a folder of its own in `node_modules/.cache`. Each piece
   of Luau is marked with the line of TypeScript it comes from. The next time only what changed is compiled.
2. **Run.** A *Luau machine* (a program that runs Luau, as Roblox has one inside) runs the specs. Your code asks
   for `game`, `Instance` or `task.wait`, and gets **stand-ins**: imitations of those parts of Roblox, written by us.
3. **Report.** What failed is led back to its line of TypeScript.

Each spec file gets a Roblox of its own, so no file can disturb another. Time is not real there: `task.wait(5)`
waits five seconds of the game, and none of yours.

## Where do the tests run?

This is the large question. There are two places, and both are needed in the end.

### On your computer, without Roblox

Fast, works everywhere, needs no account. This is what most tests want: of 174 spec files in public projects that
could run outside Studio, about 158 (91 %) use only parts of Roblox that can be imitated. (That
counts what they name; running them comes next.) The machine that the Luau can come from three places:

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

**Recommended: build in Roblox's own.** It is the only one that surely treats the language itself as Roblox does (our
stand-ins for the rest of Roblox are the same with all three), and it is the fastest. The command speaks to the machine through nine functions, so a machine in Blood can take its place later without a
change for anybody. That one would need the official one anyway, to be compared with. So choosing it now closes no door.

What we do not know yet: it was tried on Linux, not on Windows, where it may need a library of Microsoft's that most computers have.
And building Bloodmoon itself may get slower for those who work on it. If
it does, the machine becomes a small second program that comes along with Bloodmoon. You would not notice.

### In the real Roblox

Slow, but nothing is imitated. Some tests need it: physics, the size of an interface on the screen, ray casts.
A spec says so in its first line: `// @test-environment roblox`. `bloodmoon test` then counts it as skipped and
says so, and `bloodmoon test --roblox` runs it.

| | Roblox Studio on your computer | Open Cloud, Roblox's servers |
|---|---|---|
| Needs | Studio, logged in | An account's key, a place for tests, an upload |
| Time | 20 to 29 s, measured | About 13 s with the upload, others report |
| Physics | Yes | No, in the kind that is stable today |
| Limits | None known | 5 runs a minute, and people report far fewer |

**Recommended: Studio first, Open Cloud later**, for checks that run on GitHub. We tried Studio with a small script: the
result comes back, physics runs. In 5 of 18 tries Studio lost the result, which can be seen, so the command would try
again. Open Cloud we have only read about.

## Which parts of Roblox are there

| | |
|---|---|
| **The same results** | `Vector3`, `CFrame`, `Color3`, `UDim2` and the other values; `Enum`; the tree of instances with `FindFirstChild`, `Clone`, `Destroy`, attributes and tags; signals; bindables; JSON. The last digits of a `CFrame` can differ |
| **Imitated** | `task` and the clock, `RunService`, remotes, `Players`, keyboard and mouse, `TweenService`, the properties of instances |
| **Not there** | Physics, ray casts, path finding, text and interface sizes, data stores, the network |

What is not there stops the test with a sentence that says so, and what to do about it: replace it with a mock,
or run that spec in Roblox. It never gives a made-up answer. The class database from the Rojo work says which
classes, properties and values exist.

**The danger of any imitation** is a test that passes here and fails in Roblox. Three things hold it small: what we do
not have raises an error; the list of known differences is part of the documentation; and `--roblox=all` can run
every spec in the real one, to compare.

## The order of the work

1. **First version:** finding and compiling specs, Jest's and TestEZ's functions, mocks, fake timers, the stand-ins above, the report,
   `--watch`.
2. **Then:** snapshots, how much of the code the tests reach, results as JSON or for GitHub.
3. **Then:** Studio.
4. **Later:** Open Cloud.

## To decide

1. **Which machine runs the tests on your computer?** We recommend Roblox's own Luau, built in. Until it is ready the trial goes on
   with Lune, and nobody has to install it for a released Bloodmoon. The others: stay with Lune, or begin with a machine in Blood.
   With Roblox's own, do you want one in Blood later? It can wait until all else is done.
2. **Is "Studio first, Open Cloud later" right for tests that need the real Roblox?** Studio needs no key and has physics. Open Cloud
   needs an account's key and an upload, but works for checks on GitHub.
