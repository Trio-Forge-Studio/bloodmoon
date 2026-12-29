# `bloodmoon test`: how the parts meet

For those who work on it. The design, for those who use it, is `docs/testing.md`.

| Where | What |
|---|---|
| `packages/testing/src/*.blood` | The command: finds the specs, compiles, starts the Luau machine, says what failed, watches |
| `packages/testing/src/tree.blood` | The instances of the game, read from the Rojo project with `packages/rojo/src/place/`: where the Luau of each script is |
| `packages/testing/src/left_out.blood` | The specs that `globIgnorePaths` leaves out of the game get their place in that tree |
| `packages/testing/src/told.blood` | What that tree says of properties, attributes and tags |
| `packages/testing/src/watch.blood` | `--watch`: runs again only the specs that loaded what changed |
| `apps/bloodmoon-luau/` | The machine, a program of its own: `bloodmoon-luau`, which has all the Luau below in it. The command finds it beside `bloodmoon`, or where `BLOODMOON_LUAU` says |
| `packages/testing/luau/host.luau` | The only Luau that knows this machine: reading files, loading Luau, stopping what never ends |
| `packages/testing/luau/spec.luau` | Running one spec file, wherever that is |
| `packages/testing/src/studio.blood` | Finds Roblox Studio, starts it for the specs that ask for it, and ends it again |
| `packages/testing/src/session.blood` | What Studio says while they run, when nothing more is to come, and whether to start it again |
| `packages/testing/src/studio_place.blood` | Makes the place that it opens |
| `packages/testing/luau/core.luau` | `describe`, `it`, the hooks, and running them in order |
| `packages/testing/luau/modules.luau` | `require`: each module once, and the first error of one that fails. `jest.mock` and its family |
| `packages/testing/luau/timers.luau` | `jest.useFakeTimers` and its family |
| `packages/testing/luau/coroutines.luau` | A `coroutine` that keeps what was thrown, with its trace |
| `packages/testing/luau/expect.luau` | `expect` with Jest's matchers |
| `packages/testing/luau/chain.luau` | `expect` as TestEZ has it: `expect(x).to.equal(y)`, `.never` |
| `packages/testing/luau/mock.luau` | `jest.fn`, `jest.spyOn` and what they remember |
| `packages/testing/luau/show.luau` | Writes a value for a message |
| `packages/testing/luau/failure.luau` | Raises a failure |
| `packages/testing/luau/roblox/` | The stand-ins for Roblox: `game`, `Instance`, `Vector3`, `task`, ... |
| `packages/testing/luau/studio.luau` | The counterpart of `host.luau` in Roblox Studio: its head says what the place needs. `studio_start.luau` starts the sessions, `studio_run.server.luau` is the script in the place |
| `packages/testing/luau/for_studio.luau` | Hands these to the command, out of `bloodmoon-luau`, for the place |
| `packages/testing/example/` | A project whose specs run in Studio, to try the runner by hand: its `README.md` says how |
| `packages/testing/luau/tests/` | Tests of the Luau above: `bloodmoon-luau packages/testing/luau/tests/run.luau [FILE]`, where FILE holds a text that their names must have |

## Rules for the Luau

- Only what the Luau language and its standard library have, apart from `host.luau`, `studio.luau` and
  `for_studio.luau`: `spec.luau` and what it needs run in Roblox Studio too. No `host.` of the machine, no file, no clock.
- After a change, `node apps/bloodmoon-luau/build.mjs OUT` puts the Luau into the program again.
- A module is reached with `require("./name")`, and changes nothing when it is loaded. What it needs from
  outside comes as an argument: `make(host)` gives the module's functions.
- `host` has `typeof(value): string`, which knows the stand-ins, and `task`, as Roblox's.
- What Roblox has and we do not is an error that names it, never `nil` and never a guess.

## A failure

A matcher that fails raises a table with `error(failure, 0)`:

```lua
{
	kind = "failure",
	message = "expect(received).toBe(expected)\n\nExpected: 4\nReceived: 5", -- as Jest words it, without colors
	expected = "4", -- written out, when the matcher has them
	received = "5",
	trace = debug.traceback(), -- where the matcher was called; the command finds the line of TypeScript
}
```

Any other error of a test is a failure too, with its own text and place. `core.luau` hands the command one
result per test: its path (`{ "units", "converts numbers" }`), `passed`, `failed`, `skipped` or `todo`, how
long it took, and the failures.

## How roblox-ts calls these

A call becomes `x.f()` or `x:f()` in Luau after how the package declares `f`. `@rbxts/jest-globals` gives
`expect(x).toBe(4)`; TestEZ mixes both, `to.equal(4)` but `to:throw()`. Everything here takes both forms.
`undefined` and `null` are `nil`, so a table has no trailing
`undefined`, and `toHaveBeenCalledWith(undefined)` needs `select("#", ...)`.
