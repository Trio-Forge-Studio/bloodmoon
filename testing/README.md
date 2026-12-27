# `bloodmoon test`: how the parts meet

For those who work on it. The design, for those who use it, is `docs/testing.md`.

| Where | What |
|---|---|
| `testing/*.blood` | The command: finds the specs, compiles, starts the Luau machine, says what failed, watches |
| `testing/tree.blood` | The instances of the game, read from the Rojo project with `place/`: where the Luau of each script is |
| `testing/left_out.blood` | The specs that `globIgnorePaths` leaves out of the game get their place in that tree |
| `testing/told.blood` | What that tree says of properties, attributes and tags |
| `testing/watch.blood` | `--watch`: runs again only the specs that loaded what changed |
| `machine/` | The machine, a program of its own: `bloodmoon-luau`, which has all the Luau below in it. The command finds it beside `bloodmoon`, or where `BLOODMOON_LUAU` says |
| `testing/luau/host.luau` | The only Luau that knows this machine: reading files, loading Luau, stopping what never ends |
| `testing/luau/spec.luau` | Running one spec file, wherever that is |
| `testing/studio.blood` | Finds Roblox Studio, starts it for the specs that ask for it, and ends it again |
| `testing/session.blood` | What Studio says while they run, when nothing more is to come, and whether to start it again |
| `testing/studio_place.blood` | Makes the place that it opens |
| `testing/luau/core.luau` | `describe`, `it`, the hooks, and running them in order |
| `testing/luau/modules.luau` | `require`: each module once, and the first error of one that fails. `jest.mock` and its family |
| `testing/luau/timers.luau` | `jest.useFakeTimers` and its family |
| `testing/luau/coroutines.luau` | A `coroutine` that keeps what was thrown, with its trace |
| `testing/luau/expect.luau` | `expect` with Jest's matchers |
| `testing/luau/chain.luau` | `expect` as TestEZ has it: `expect(x).to.equal(y)`, `.never` |
| `testing/luau/mock.luau` | `jest.fn`, `jest.spyOn` and what they remember |
| `testing/luau/show.luau` | Writes a value for a message |
| `testing/luau/failure.luau` | Raises a failure |
| `testing/luau/roblox/` | The stand-ins for Roblox: `game`, `Instance`, `Vector3`, `task`, ... |
| `testing/luau/studio.luau` | The counterpart of `host.luau` in Roblox Studio: its head says what the place needs. `studio_start.luau` starts the sessions, `studio_run.server.luau` is the script in the place |
| `testing/luau/for_studio.luau` | Hands these to the command, out of `bloodmoon-luau`, for the place |
| `testing/example/` | A project whose specs run in Studio, to try the runner by hand: its `README.md` says how |
| `testing/luau/tests/` | Tests of the Luau above: `bloodmoon-luau testing/luau/tests/run.luau [FILE]`, where FILE holds a text that their names must have |

## Rules for the Luau

- Only what the Luau language and its standard library have, apart from `host.luau`, `studio.luau` and
  `for_studio.luau`: `spec.luau` and what it needs run in Roblox Studio too. No `host.` of the machine, no file, no clock.
- After a change, `node machine/build.mjs OUT` puts the Luau into the program again.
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
