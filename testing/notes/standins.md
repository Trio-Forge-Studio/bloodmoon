# Which parts of Roblox exist in `bloodmoon test`

Findings before building `testing/luau/roblox/`. Counted on 24 December 2026 over the 80 public projects.

## What was counted

Every `*.spec.ts(x)` and `*.test.ts(x)` outside `node_modules`: 330 files, 176 `.ts` and 154 `.tsx`. For each one,
TypeScript's checker named every Roblox global, service, class and member in the spec and in all project modules it
imports. The Luau of the packages it needs was searched by text for services, classes and globals.

- 156 files are from one project and **say themselves that they need Studio**: all their 932 tests are skipped when
  not in Roblox, because they measure the layout of a mounted interface. They are not in the counts below.
- That leaves **174 files**: 119 with TestEZ, Jest or lunit, 25 more of that same project, and 30 with vitest,
  which run on Node today with their own small mocks.

"Sure" counts a spec only when *everything* its modules and packages name is there, called or not. "Hoped" counts
what the spec itself names and what runs when a module loads. The truth is between the two. Each row adds to those above.

| Parts present | Sure | Hoped |
|---|---|---|
| The tree the code is in: `script`, `game`, `GetService`, `Find*`, `RunService:Is*()` | 34 | 71 |
| + `task`, signals, the clock, Promise | 44 | 101 |
| + data types | 58 | 126 |
| + `Instance.new`, attributes, tags, events and remotes | 60 | 140 |
| + `Enum` | 82 | 144 |
| + the usual services | 146 | 171 |
| + interface classes, without layout | 158 | 173 |
| Never here: layout, text sizes, physics, paths, network, badges | 174 | 174 |

So for **about 158 of 174 (91 %) every name they reach can be there without Roblox**, which is 48 % of all 330. It is
a count of names, not of tests that passed. No single part opens much alone.

### What this says about the order

1. **The tree comes before everything.** What roblox-ts writes for an `import` is `TS.import(script, script.Parent, "x")`,
   and `RuntimeLib` calls `game:GetService("RunService")` when it loads. Only a spec that imports nothing runs without
   it. Every package does `require(script.Parent.x)` too. The command has to give the tree of the Rojo project.
2. **Getting a service must work even when we have nothing of it.** The large step at "usual services" is mostly
   packages that say `local X = game:GetService("X")` at the top and never use it in the test (React does so with
   `HttpService` and `CollectionService`). So `GetService` gives an object for each real service, and only the *member* that is missing raises.
3. Then the clock, then the data types: small, and most of what follows uses them.

### Names most used (of the 174, or all 330 where the Studio project uses it too)
| Name | Specs | Projects | | Name | Specs | Projects |
|---|---|---|---|---|---|---|
| `task.wait` | 205 | 10 | | `Vector2`, `Vector3` | 190, 33 | 6, 5 |
| `Instance.Destroy`, `.Parent` | 200 | 10 | | `Color3` (`fromRGB`, `fromHex`) | 189 | 5 |
| `RunService` (`Heartbeat`, `Is*`) | 186 | 9 | | `UDim2`, `UDim` | 167 | 3 |
| `RBXScriptSignal`, `RBXScriptConnection` | 193 | 7 | | `CFrame` | 18 | 2 |
| `FindFirstChild`, `IsA`, `Name` | 189 | 6 | | `Random` | 10 | 2 |
| `Players` (`LocalPlayer`, `GetPlayers`) | 169 | 6 | | `ReplicatedStorage` | 18 | 4 |
| `task.spawn`, `.delay`, `.cancel`, `.defer` | 141-156 | 2-5 | | `HttpService` GUID, JSON | 121 | 5 |
| `Enum` | 193 | 8 | | `UserInputService` | 153 | 4 |

Most made with `Instance.new`: `Folder` (6 projects), `Part` (4), `Model` (3). `TweenService` is in 1 spec, `DataStoreService` in none.

## How others do it

- **Lune's `roblox` library** has the tree and the data types from Roblox's own database, but no signals, no
  `Changed`, no services. An unknown method is an error, which is right. It is one machine's library, so not for us.
- **Jest-Roblox** runs inside Roblox. It fakes only the clock (`task`, `os`, `tick`, `time`, `DateTime`), when asked, and has a
  setting for the length of a frame. Under fake timers `task.spawn` and `task.defer` stay real.

## Each part

**Real**: the same results. **Stand-in**: simplified, and how. **Absent**: raises, names it, says "mock it or run this spec in Roblox".

| Part | | How |
|---|---|---|
| `task.*` | stand-in | A clock of its own: `task.wait(5)` takes no real time. See below |
| `wait`, `delay`, `spawn` | stand-in | Resume at their own point of the frame, 29 ms at least; no throttling under load |
| `os.clock`, `time`, `tick`, `os.time`, `DateTime.now` | stand-in | Follow that clock. Each reading of `os.clock` moves it 1 µs, so a loop that waits for it ends |
| `RBXScriptSignal`, `RBXScriptConnection` | real | `ConnectParallel` absent |
| `RunService` | stand-in | The events fire each frame, `IsServer`, `IsClient` as the command says; `BindToRenderStep` on the client |
| `Vector2`, `UDim`, `UDim2`, `Color3`, `Rect`, `NumberRange`, sequences, `TweenInfo` | real | Components are float32, as Roblox has them |
| `Vector3`, `vector` | nearly real | Same numbers; see "Vector3" |
| `CFrame` | nearly real | Last digit of rotations, `Inverse` and `Lerp` may differ: Roblox's exact steps are not public |
| `BrickColor` | absent, later | 2 specs use it |
| `Random` | stand-in | The same numbers as Luau's `math.random` with that seed, which is PCG32 as Roblox's is. Whether Roblox seeds `Random` the same way is written nowhere |
| `DateTime` | stand-in | UTC is right; local time is UTC |
| `Enum` | real | The enums of the excerpt of the database, old names of items too; another one raises |
| `Instance` tree, `Find*`, `Clone`, `Destroy`, attributes, tags | real | Children, names, order, signals |
| Properties | stand-in | Roblox's types and defaults. What the engine works out raises when read (`AbsoluteSize`). `CFrame`, `Position`, `Orientation`, pivots and `PrimaryPart` go together; nothing moves or touches by itself |
| `WaitForChild` | real | Without a time limit and with nothing left to run, the runner says at once which child never came |
| `BindableEvent`, `BindableFunction` | real | Tables are copied and lose their metatable, as in Roblox |
| `RemoteEvent`, `RemoteFunction` | stand-in | Arguments are copied. See "One side or both" |
| `game:GetService` | real | An object for each service; an unknown name raises as Roblox does |
| `HttpService` JSON, GUID, `UrlEncode` | real | GUIDs come from a fixed row. Requests absent. JSON of Roblox types, holes and infinity raises |
| `CollectionService` | real | |
| `Players`, `Humanoid` | stand-in | No player until the test adds one; a client has `Player1`. A humanoid loses health and dies, in `Workspace` only |
| `UserInputService`, `ContextActionService` | stand-in | A desktop with mouse and keyboard, nothing pressed, a window of 1280 x 720. The test fires the events; an action bound is never called |
| `TweenService` | stand-in | By the clock, before `PreAnimation`. `Exponential`, `Elastic` and `Back` are the usual formulas, not checked. Raise: `Bezier`, `Spring`, booleans and enums, a delay with repeats |
| `DataStoreService`, `MemoryStoreService`, `MessagingService` | absent | A store in memory later, if asked: nobody's spec uses one |
| Interface classes | stand-in | Properties only. `AbsoluteSize`, `TextBounds`, `GetTextBoundsAsync` absent: a wrong 0 would be a guess |
| Physics, `Raycast`, `GetPartsInPart`, `PathfindingService`, `Humanoid:MoveTo` | absent | |
| `print`, `warn` | real | Go to the host; `typeof` and `type` know the stand-ins |

## The clock

A frame is 1/60 s and time moves only between frames. Roblox's documentation gives the points of a frame where
threads resume, in this order: input, `PreRender` (`RenderStepped`), `wait`/`spawn`/`delay`, `PreAnimation`, `PreSimulation`
(`Stepped`), `PostSimulation`, **`task.wait`/`task.delay`**, `Heartbeat`. We do the same. After each point the
deferred threads run, first come first served, until none is left.

- Threads due in the same frame resume in order of the time they asked for, then of asking. (Not documented.)
- Several functions on one signal: the last connected runs first. Not promised by Roblox, but what people see.
- `SignalBehavior.Default` means `Immediate` today, though Studio's templates say `Deferred`. The stand-in starts
  with `Immediate`, as a place without the setting, and can be told `Deferred`. Limit of depth when deferred: 10.
- An error in a spawned thread does not reach the one that spawned it. It is given to the runner, which must
  fail the test: never lost.
- When a test waits and nothing can wake it any more (no timer, nothing deferred, no thread in `Heartbeat:Wait()`), the
  runner knows at once: "stuck". A *connection* to a frame signal may be counting frames, as `set-timeout` and React's
  scheduler do, so with one left the world runs on to the time limit, and is "stuck" there if that was all.

## Vector3

In Roblox it is Luau's own `vector` value, so two equal ones are the same key of a table. A table is not, so the stand-in
keeps one object per value. One difference stays: `0` and `-0` are one key in Roblox; here the sign of a zero is dropped, so
`tostring(-Vector3.xAxis)` has no `-0`. **If the machine is one day our own build of Luau, give its `vector` type a
metatable instead**: then `Vector3` is exact and fast. Luau code cannot do that, and Lune does not offer it.

## Tried with real libraries

In this world, unchanged: roblox-ts's `RuntimeLib` and `Promise` (`Promise.delay(3)` at once), and React 17: hooks inside `act`, and
instances it makes, names and nests. Two things came of it:

- React asks `game:DefineFastFlag` and looks at the text of the error. So what Roblox *refuses* to scripts must be refused in its words.
- **Lune's `coroutine.resume` and `pcall` of a `coroutine.wrap` do not give what was thrown**: a text gets "runtime error: " and a trace, a
  table becomes a text. Our threads catch inside the thread. For a program that calls `coroutine.resume` itself, `host.luau` has to
  put a `coroutine` in the environment that does the same.

## One side or both

A world is a server, a client, or both (`is_server`, `is_client`). Both is what a place open in Studio without playing is, where
the specs of the public projects run: `IsServer()` and `IsClient()` are both true, `IsRunning()` false, and a remote reaches its own
computer. **It should be the default for specs.** On one side alone the other half of a remote raises in Roblox's words, `FireServer`
goes nowhere, and `InvokeServer` waits for ever, which the runner names. What a remote brings before anybody listens is kept for the first.

## The class database

`database.luau` is an excerpt of `place/classes.blood` in the same form: the texts `USUAL_DEFAULTS`, `CLASSES` and `ENUMS`. A function
in Blood that writes these three, unchanged, as `return { usual = "...", classes = { "..." }, enums = { "..." } }` replaces
it (about 505 KB for all); `classes.luau` reads a class when it is asked for. The database has no methods, events or callbacks:
`names.luau` has them from `@rbxts/types`, with the old names of enum items.

## To check in Studio

`testing/notes/studio/questions.luau` prints what is not written anywhere: the numbers of `Random`, texts of `tostring` and errors, the order
of connections, easing curves, rounding, attributes, what bindables do to tables, names of new instances.
