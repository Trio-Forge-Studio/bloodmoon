# What can pass here and fail on Roblox, and the other way round

For the documentation. `bloodmoon test` does what Jest on Roblox (`@rbxts/jest-globals`) and TestEZ do. These are the
places where it does not, that we know of. What the stand-ins for Roblox itself have is in `standins.md`.

## Passes here, can fail on Roblox

- `expect(promise).rejects.toThrow("text")` takes any value a promise is rejected with. Jest on Roblox only looks at
  errors of its own `Error` class: with a plain text it fails.
- `mockResolvedValue`, `mockRejectedValue` and their `Once` forms are declared, but Jest on Roblox does not have them. Here
  they give a promise of the program's own library.
- A method can be spied on again after `mockRestore`.
- An argument that is `undefined` is `nil` in `mock.calls`. Jest on Roblox puts a value of its own there.
- `expect.extend` of TestEZ works from TypeScript. On Roblox the call that roblox-ts writes adds nothing.
- `expect(x).to.be.a(name)` takes what `type` gives and what `typeof` gives. Roblox's TestEZ asks `type` alone, `@rbxts/testez`
  `typeof` alone: a Vector2 is "userdata" to the one and "Vector2" to the other. `never` fails only when both would.
- The hooks of a TestEZ block in which every test is skipped do not run, so they cannot fail.
- A module that fails to load gives its own error to all who require it. Roblox says "Requested module experienced an
  error while loading" to them, which matters to a test that looks at that text.
- With fake timers, a thread given to `task.delay` runs, `runAllTimers` runs in order what timers add before others, and stops
  after 100000 timers. On Roblox the first fails, the second can skip or repeat a timer, and the third never ends.
- `Humanoid.Died` fires in the usual world of a spec, where `RunService:IsRunning()` is false. A place that is open in
  Studio but not playing has no physics, so there it most likely never fires: run such a spec in Run or Play mode.
- `FireServer` and `InvokeServer` come from a player, as in a game: the first in `Players`, or `Player1`, who then joins.
  `Players.LocalPlayer` stays `nil`. In Studio, a place that is not playing has no player to give.

- A spec runs as the server, as a player or as both, by its place in the game or by `// @test-side` (`packages/rojo/src/paths/sides.blood`).
  Both is a state that no running game has: shared code finds data stores and `RenderStepped` in one spec.
- Remotes go both ways for a spec of one side too, as its test plays the other: `FireServer` does not raise on the server.
- A player finds `ServerStorage` and `ServerScriptService` empty, as in a game, but for the one that the spec itself stands in.
  Then it sees all that is in there, or it could not be loaded.
- A spec of one side sees `IsStudio()` and `IsRunning()` true, as in Play mode. As both, `IsRunning()` is false.

- `addPlayer` gives the character at once, after `PlayerAdded`. In a game it takes a while, so code that connects
  `CharacterAdded` too late is not found out. The character has the names of the parts of R15, but no joints, no looks and no `ForceField`.
- `game.FindFirstChild("CoreGui")` finds it. In Studio a script of the game gets `nil`; only what runs with more rights finds it, as the runners of
  some packages do.
- A change of `Text` fires `Changed` for `Text` alone. Roblox fires it for `ContentText` too.
- All players of a test share one tree with the server. Nothing has to be sent to them first, no part streams in or out, and a
  player's code finds what is in `ServerStorage`. In a spec that itself runs as a player, that is empty.
- A module is loaded once for all players, by whom asks first.

## Fails here, can pass on Roblox

- An error in a thread that nobody waits for (`task.spawn`, a connection to a signal) fails the test that runs at that
  moment. Roblox only writes it to the output. When an earlier test has started that code, the message names it.
- `FireServer` and `InvokeServer` on a remote in `ServerStorage` or `ServerScriptService` raise, as no client can have that remote.
  What a place that is open in Studio and not playing does with it was never asked. `FireClient` and `FireAllClients` reach nobody there, and a line says so.
- A TestEZ test that gives a promise, as an `async` function does, is waited for, and fails when the promise is rejected.
  TestEZ does not look at it, and the test passes before it has ended.
- An error in a hook of `@rbxts/lunit` fails the test. lunit only warns.
- A test that nothing can wake any more fails at once, with what it waits for, instead of after its timeout.
- A TestEZ test may take 300 seconds of the test's time. TestEZ has no limit.
- A spec that declares no tests at all is an error, when it is not a TestEZ spec.

## Other for `@rbxts/lunit`

- The tests of a class run in the order of `@Order`, then in that of the file. lunit leaves open which of two comes first.
- `@Tag("Lune")` runs, as this is not Roblox. In Studio it is skipped, as lunit does it. `@Tag("Roblox")` and `@Tag("Studio")` run in both.
- `@Only` counts within its file.
- A test may take 300 seconds of its time. lunit has no limit.
- `@Retry` and `@Repeat` raise, and so does a class behind `export default`.

## Paths in `require`

`require("./x")`, `"../x"`, `"@self/x"` and `"@game/x"` begin where Roblox's documentation says. A path that is put together
from parts only works in a file that has one such path written out. What is wrong with a path is said in our own words.

## The same on both, and surprising

- A spy on a method gets the object as its first argument: `expect(spy).toHaveBeenCalledWith(object, 1)`.
- In Jest on Roblox a test gets the context first and `done` second: `it("name", (context, done) => ...)`. A test of `each`
  gets its values, then the context, and never `done`.
- `jest.mock` needs the function that gives the mock, and only changes what is required after it: an `import` at the top of
  the spec has already run. `jest.requireMock`, `jest.runAllTicks`, `jest.setTimeout` and `jest.retryTimes` do not exist.
- `jest.globalEnv` has `print`, `warn` and `math.random`, and nothing else can be mocked with it.
- With fake timers `task.spawn`, `task.defer`, the old `wait` and `spawn`, and the events of `RunService` stay real, and
  `task.cancel` only cancels what fake timers have set.
- `%#` in the title of an `each` counts from 1.
- One error inside a `describe` of Jest, and no test of the file runs. In TestEZ those declared before it do.

## Time

The time of a test is not real: `task.wait(5)` takes none. `os.clock()` moves only a little while code runs, so a test
of how fast something is says nothing here. A loop that never waits and never ends is stopped after ten real seconds, as
on Roblox. Its test fails with the line, and the others go on.

## In Roblox Studio

- Time is real, and so is physics: on a busy computer it can lag behind. Wait for what should happen, not for a number of seconds.
- `RunService:IsClient()` is false: a spec runs on the server, also in Play mode, and also one that is a player's here. The
  command says so for each.
- A test that nothing can wake any more fails at its timeout, as nobody can know it before.
- Modules run through `loadstring`, so `--!native` has no effect.
- The place is what `bloodmoon pack` makes of the project: a property that only `serve` sets, such as the `CameraOffset` of a `Humanoid`, is not set. One that
  a file has in another form, such as the `Position` of a part, is.
- What a spec changes in a service itself, like `Workspace.Gravity`, is still so in the next file.
