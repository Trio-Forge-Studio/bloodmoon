# Which parts of Roblox exist in `bloodmoon test`

## What was counted

On 24 December 2026, over the 80 public projects.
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
| Never here when this was counted: layout, text sizes, physics, paths, network, badges | 174 | 174 |

So for **about 158 of 174 (91 %) every name they reach can be there without Roblox**. It is a count of names, not of tests that passed.

## Each part

**Real**: the same results. **Stand-in**: simplified, and how. **Absent**: raises, names it, says "mock it or run this spec in Roblox".

| Part | | How |
|---|---|---|
| `task.*` | stand-in | A clock of its own: `task.wait(5)` takes no real time. See below |
| `wait`, `delay`, `spawn` | stand-in | Resume at their own point of the frame, 29 ms at least; no throttling under load |
| `os.clock`, `time`, `tick`, `os.time`, `DateTime.now` | stand-in | Follow that clock. Each reading of `os.clock` moves it 1 µs, so a loop that waits for it ends. It begins at 10000, so that a last time of 0 is long ago |
| `RBXScriptSignal`, `RBXScriptConnection` | real | `ConnectParallel` absent |
| `RunService` | stand-in | The events fire each frame, `IsServer`, `IsClient` as the command says; `BindToRenderStep` on the client |
| `Vector2`, `UDim`, `UDim2`, `Color3`, `Rect`, `NumberRange`, sequences, `TweenInfo` | real | Components are float32, as Roblox has them |
| `Vector3`, `vector` | nearly real | Same numbers; see "Vector3" |
| `CFrame` | real | Roblox's digits in all that was compared: 22 results of `Lerp`, `lookAt`, products, angles and quaternions |
| `Vector2int16`, `Vector3int16`, `Region3`, `Region3int16`, `Ray`, `Faces`, `Axes`, `PhysicalProperties`, `BrickColor` | as documented | Never compared with Roblox. See "The other values" |
| `RaycastParams`, `OverlapParams` | stand-in | They hold what is put in, with Roblox's defaults. The queries are absent |
| `Random` | real | The numbers of Roblox, compared with five seeds. |
| `DateTime` | stand-in | UTC is right; local time is UTC |
| `Enum` | real | The enums of the excerpt of the database, old names of items too; another one raises |
| `Instance` tree, `Find*`, `Clone`, `Destroy`, attributes, tags, `CollectionService` | real | Children, names, order, signals |
| Properties | stand-in | Roblox's types and defaults. What the engine works out raises when read, but for places and sizes: see "Places and sizes". What the files of a project say is there from the beginning, attributes and tags too; a value of a type that is absent raises when it is read. `ResetPropertyToDefault` sets what a new instance of the class has, and raises for a class that code can't create. `CFrame`, `Position`, `Orientation`, pivots and `PrimaryPart` go together, `Rotation` too; nothing moves or touches by itself |
| `WaitForChild` | real | Without a time limit and with nothing left to run, the runner says at once which child never came |
| `BindableEvent`, `BindableFunction` | real | Tables are copied and lose their metatable, as in Roblox |
| `RemoteEvent`, `RemoteFunction` | stand-in | Arguments are copied. See "One side or both" |
| `game:GetService` | real | An object for each service; an unknown name raises as Roblox does |
| `HttpService` JSON, GUID, `UrlEncode` | real | GUIDs come from a fixed row. Requests absent |
| `ReflectionService:GetClasses` | stand-in | The names of the 575 classes known here by name, also where the class is absent. Another field, a filter and the other methods raise |
| `Players`, `Humanoid` | stand-in | No player until the test adds one, or sends something to the server; a client has `Player1`. A humanoid loses health and dies, see below, also in a world that is both server and client, though `IsRunning()` is false there. It never walks or heals |
| `UserInputService`, `ContextActionService` | stand-in | A desktop with mouse and keyboard, nothing pressed, a window of 1280 x 720. The test fires the events; an action bound is never called. No `TextBox` has the focus: `IsFocused` is false, `CursorPosition` and `SelectionStart` are -1 whatever is set, as documented for a box that nobody edits, and `CaptureFocus` is absent |
| `TweenService` | stand-in | By the clock, before `PreAnimation`. Easing has Roblox's digits. Raise: `Bezier`, `Spring`, booleans and enums |
| `DataStoreService` | stand-in | In memory, empty for each spec file. See "Data stores" |
| `MemoryStoreService` | stand-in | Hash maps and sorted maps. Queues and counters absent |
| `MessagingService` | absent | |
| `Debris` | stand-in | By the clock; 10 s when no time is given; above 1000 the oldest goes at once. `MaxItems` cannot be set, as documented |
| `Lighting` | stand-in | `ClockTime`, `TimeOfDay` and the minutes after midnight are one value. Guessed: 24 and more count from midnight for all three, and what a text that is no time says |
| `game:BindToClose` | stand-in | Takes a function and never calls it: no place closes here |
| Interface classes | stand-in | Properties only. `FontSize` sets `TextSize`; between two sizes it is the next one up, as in Studio. Places and sizes: see below |
| Physics, `Raycast`, `GetPartsInPart`, `PathfindingService`, `Humanoid:MoveTo` | absent | |
| `utf8.graphemes` | nearly real | All the rules of Unicode's Annex 29 (GB3 to GB999) with the data of Unicode 15.1.0; which version Roblox has is not known. Raise: a string that is not UTF-8, a place inside a character, a place that cuts a cluster in two, and a place outside the string, as `utf8.len` does. `utf8.nfcnormalize`, `utf8.nfdnormalize` absent |
| `print`, `warn` | real | Go to the host; `typeof` and `type` know the stand-ins |

## Places and sizes

`AbsolutePosition`, `AbsoluteSize`, `AbsoluteRotation`, `AbsoluteContentSize`, `AbsoluteCanvasSize`, `AbsoluteWindowSize`, `TextBounds`, `TextFits`,
`TextService:GetTextSize` and `GetTextBoundsAsync` are worked out by `packages/layout`, in a window of 1280 x 720 whose top 58 pixels are
Roblox's. The rules come from what Studio said on 29 December 2026 to some 470 small interfaces: all but five sizes are
the same, and those differ by one or two pixels in the width of a text.

- They are right in the line after a change. The signals come when the code that made the change gives way, or at once when somebody reads
  such a property before that. `Changed` tells of them too.
- An object that stands in no screen has the size of its offsets, and its text has none, as in Roblox.
- What is not known raises and names the object that is the cause: a font that is not in the program, `Builder Sans` above all, which is Roblox's
  own; a letter that the font does not have; rich text with tags; `UIPageLayout` and `UITableLayout`; a list whose objects take a share of a side that
  the list itself makes larger; a `SurfaceGui` with `PixelsPerStud`; a `BillboardGui` whose size has a scale. What does not depend on it still has its number.
- **Known limit:** where one of these widths of a text differs, whatever takes its size from it differs by as much: the last line that ends in "…", a line after a
  carriage return, a wrapped text in a box without width, and one Arimo text of three at size 8.
- The fonts: Arimo (also `Legacy` and `Arial`), Montserrat (also `Gotham`), Source Sans Pro, Roboto, Roboto Mono and Fredoka One, in the weights of
  `packages/layout/fonts/list.txt`, which are those that public projects use. The error names the font and the weight that is missing. Roboto follows
  the same rule as the others, but was not compared with Studio.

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
metatable instead**: then `Vector3` is exact and fast. Luau code cannot do that by itself. Our build can now: `host.vector(metatable)` in `apps/bloodmoon-luau/`.

## The other values

`grid.luau`, `volume.luau`, `physical.luau`, `brickcolor.luau` and `params.luau` follow Roblox's documentation; nobody asked Studio yet.

**As documented**: parts of 16 bits round down and go around, 32768 to -32768; two such vectors round down when divided, one and a number round to
zero. `ClosestPoint` and `Distance` are right only for a `Ray` of length 1. `PhysicalProperties` keeps within its limits without a word. A
`BrickColor` that does not exist is "Medium stone grey", and a color gives the one whose red, green and blue are together the least away.

**Guessed**: that a product with a fraction rounds to zero as well; that the weights of `PhysicalProperties` are 1 when left out; how these types look as
text; the words of most errors; that a new `Color` of a part fires `Changed` with "Color", then "BrickColor".

**Raises**: dividing by 0, and `AcousticAbsorption` when it was not given, as the documentation says neither.

## Tried with real libraries

In this world, unchanged: roblox-ts's `RuntimeLib` and `Promise` (`Promise.delay(3)` at once), and React 17: hooks inside `act`, and
instances it makes, names and nests. Two things came of it:

- React asks `game:DefineFastFlag` and looks at the text of the error. So what Roblox *refuses* to scripts must be refused in its words.
- With Lune, `coroutine.resume` did not give what was thrown but a text of its own. So our threads catch inside the thread, which
  Roblox's own Luau does not need, but which also keeps the trace.

## One side or both

A world is a server, a client, or both (`is_server`, `is_client`). A spec of one side has a world with `spec` as well: remotes go both
ways, it runs in Studio, a client's `ServerStorage` and `ServerScriptService` are empty, and errors that come from the side say why.

Both is what a place open in Studio without playing is, where the specs of the public projects run: `IsServer()` and `IsClient()` are both true, `IsRunning()` false, and a remote reaches its own
computer. It is the default for a spec that everybody can load. In a world of one side without `spec`, the other half of a remote raises in Roblox's words, `FireServer`
goes nowhere, and `InvokeServer` waits for ever, which the runner names. What a remote brings before anybody listens is kept for the first.

Where the world is both, its client is the first player in `Players`. `FireServer` and `InvokeServer` bring `Player1` when nobody is there, as a server
that gets `nil` for a player is what no game sees. `LocalPlayer` stays `nil`, so that it does not depend on what an earlier test has sent. A remote in
`ServerStorage` or `ServerScriptService` is on no client: sending from the client raises, and what the server sends is dropped with a line in the output.

## Data stores

From Roblox's documentation only: nothing was ever compared with Roblox, as a place that was never published has no data stores.
`tests/roblox_store_tests.luau` has a test for each rule. What the servers of a game share is a *cloud* (`cloud.luau`), which several worlds can be given.

**As documented**

- Values are copied, both ways. A function, an instance or a value of Roblox's types is an error, also inside a table; so is a text that is not UTF-8. A
  list with names in it loses the names, as in `JSONEncode`.
- Names, scopes and keys have 50 characters at most, a value 4,194,304 as JSON; metadata 50 and 250, and 300 together.
- `GetAsync` answers from a cache for 4 seconds, each object from its own. `UseCache = false` asks.
- `UpdateAsync` reads, calls the function, and calls it again when the key was written in between. The function may not wait, and `nil` cancels.
- User ids and metadata are gone when a write does not give them again.
- The first write to a key in each hour keeps the version before it, for 30 days from that write. `RemoveAsync` keeps it too, and what says that a
  key was removed goes after 30 days as well. One that was written over within its hour is gone: asked for by a time when it held, the answer is `nil`.
- A store's name, a scope and a key stay apart whatever is in them. A value has 400 tables inside each other at most. Metadata is UTF-8.
- `ListKeysAsync` without the deleted keys looks at 512 keys for a page, so a page may be empty and not the last.
- A server may ask so many times a minute, more with each player. Above that a request waits for its turn, and is dropped when 30 wait. A batch is one of them.
- `GetRequestBudgetForRequestType` tells 0 for `OrderedList`.
- In memory: 128 characters a key, 32 KB a value, 45 days at most, sort keys in the documented order.

**Guessed, or our choice**

- A request takes 0.1 s, `UpdateAsync` twice that. Roblox gives no number.
- The budget comes back evenly, and a new server has the whole of a minute's. Roblox speaks of a larger one at the start.
- A buffer counts as its length in base64.
- What cannot be stored inside a table: Roblox says it is an error or becomes `nil`. Here it is always an error.
- A version that is not there gives `nil`. Two ordered entries with the same value come in the order of their keys.
- Further pages show what there was at the first request.
- Texts of errors: Roblox's codes, and its words where they are published.

**Not held to:** throughput for each key (25 MB read and 4 MB written a minute), the size of all that is stored, the budgets of the whole game, the quotas of
`MemoryStoreService`. `SetRateLimitForRequestType`, `RemoveVersionAsync` and `OnUpdate` raise.

## The class database

`database.luau` is an excerpt of `packages/rojo/src/place/classes.blood` in the same form: the texts `USUAL_DEFAULTS`, `CLASSES` and `ENUMS`. A function
in Blood that writes these three, unchanged, as `return { usual = "...", classes = { "..." }, enums = { "..." } }` replaces
it (about 505 KB for all); `classes.luau` reads a class when it is asked for. The database has no methods, events or callbacks:
`names.luau` has them from `@rbxts/types` and Roblox's published list of its API, with the old names of enum items.

## What a spec file costs

Each file gets a new world. What is read of the database is shared, the tree of the project is made one level at a time when somebody
looks, and a world that is done with is collected. CPU time and memory, a tree of 1800 instances, the least of 12 runs:

| | Before | Now |
|---|---|---|
| Loading the stand-ins, once a run: by Lune's `require`, by `luau.load` without native code | 206, 47 ms | 215, 37 ms |
| A further file: a world, its tree, its spec found, 20 modules looked up | 55 ms | 2.5 ms |
| The most memory in a run of 200 files | 469 MB | 7 MB |

With all of the database (505 KB) the last two do not change, and loading takes about 15 ms more. The spec has to be found by
`world.find_source`: going through the whole tree makes all of it, 9 ms a file.

## What Studio said

`studio/questions.luau`, `more.luau`, `player.rbxlx` and `more.rbxlx` asked, `studio/results/` has the answers, and
`tests/roblox_studio_tests.luau` asks the stand-ins the same and compares line by line. All is the same but what the test lists. Not expected:

- **What the engine throws has no place in front**, `x is not a valid member of Part "Part"`; what Luau throws has, `Script:3: invalid argument`.
- **A boolean property takes anything, as an `if` does: 0 and "false" are true.** A number from a wrong type is 0, a callback may be anything,
  `Connect(nil)` and `FindFirstChild({})` go on: all of these only print.
- Bindables and JSON make texts of keys: 1.5 becomes "1", an instance `<Instance> (Name)`; `true` is refused. JSON writes infinity as
  `{"m":null,"t":"numeric","v":"inf"}` and reads it back, and `null` for functions, instances and all types of Roblox.
- An `IntValue` rounds half away from zero, as `UDim2:Lerp`; properties of 32 bits (`ZIndex`) and `UDim2.fromOffset` cut off.
- A tween waits before each of its turns, and is `Delayed` then. `Elastic` is `sin(13π/2 · t) · 2^(10(t − 1))`.
- A humanoid dies in the physics after its health is 0, once, if its model is in Workspace and has a `HumanoidRootPart`. That was
  asked in Play mode. In an open place that does not play there are no physics, so there it most likely lives on (not asked); here it dies.
- One who leaves loses the character first; then `PlayerRemoving` fires, and `Character` is nil already.
- `roblox/visits.luau` lets a test add players, `roblox/character.luau` makes what they get. Each thread and each connection knows the
  player at whose computer it runs (`clock.player()`), beside the test that has started it: `asPlayer` sets it, what is started
  inside takes it over, and a callback of a remote runs where it was set. Once the player has left, none of it runs again.
- What the world's own side listens to of a client's is what comes to the first player, as before.
- As Studio 0.751 showed on 29 December 2026: `CharacterAdded` and `CharacterAppearanceLoaded` come while the character has no parent and its
  root stands at 0, 0, 0; only then it gets what is in `StarterGui`, and comes into Workspace. The sizes and places of its parts are those of that moment;
  an avatar changes them by up to a tenth once the character is in the world. It came back 5.5 seconds after a death, with a `RespawnTime` of 5; here
  it takes 5. `LoadCharacter` took 0.4 seconds there, and none here.

**Cannot be done:** `-0` in a Vector3, see "Vector3"; `Vector2.zero < 1` says "table < number", as Luau looks at the types first.

## Read against the documentation

On 28 December 2026 somebody who had written none of it held the stand-ins against Roblox's reference and guides, with a program for each
difference. 28 of 33 were right and are repaired, each with a test. What came of it beyond the data stores, all **as documented and never asked of Studio**:

- `PivotTo` of a part takes the parts in it along, and what it moves tells of `CFrame` alone, not of `Position` and `Orientation`.
- A `PrimaryPart` that is not in the model is `nil` from the next step of the physics on.
- A move inside a folder fires no `DescendantRemoving` and no `DescendantAdded` on that folder or above it.
- `FindFirstDescendant` is disabled. `BindToRenderStep` wants a number: an item of `RenderPriority` is an error.
- `PlayerRemoving` gives an `Enum.PlayerExitReason` as well: `CreatorKick` after `Kick`, `Unknown` otherwise (that second one is a guess).
- `LightingChanged` fires for all but the fog and `GlobalShadows`. There is no `Sky`, so it always gives `false`.
- A client gets `nil` for an instance in `ServerStorage` or `ServerScriptService`. An `UnreliableRemoteEvent` drops what has over 1000 bytes: only texts
  and buffers are counted, as Roblox does not say how it writes the rest.
- A function as a key becomes a text in a bindable. Which one is a guess; `true` is still refused, as Studio does.
- `Font` and `FontFace` are one value; a font that is no item of the enum is `Unknown`. The families are those of the documentation, but Gotham's, which it does
  not name. Setting `Font` to `Unknown` raises.
- `Rotation` is X, then Y, then Z, as `CFrame.Angles`: the documentation names no order.

**Left as it was:**

- `Destroying` of a child fires after its parent was detached. The text of `Destroy` gives this order, that of `Destroying` can be read the other way.
- A model that goes far away and back loses digits: Roblox keeps the offsets of its parts, we work them out each time.
- Two render steps with the same priority run in the order they came; Roblox picks one at random. A test must not depend on chance.
- `UpdateAsync` of a sorted map that is cancelled gives one `nil`; whether the sort key comes with it is not clear.

**To ask Studio when somebody is there:** the events of a common ancestor, the order of `Destroying`, a `Parent` set by a function that hears of a move.

## Still guessed
Seldom met, so not asked a third time. Without a word: that a bad text gives the number 0; 1e-7 in JSON; the order of `Lerp`'s steps where
no digit told; NaN as an offset; other methods given no argument.

Raises: a tween of a boolean or an enum (Roblox takes them, but when they change on the way is not known), a call of a callback that is no
function, a `CFrame` or `Color3` as a key in a bindable, a buffer in JSON.
