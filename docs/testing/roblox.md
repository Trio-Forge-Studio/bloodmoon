# Running specs in the real Roblox

**Decided:** Studio is the second step of the command, after the first version. **Open Cloud was decided against**; what follows about
it is kept as a note.

Research of 2026-12-24, for `bloodmoon test`. All was read and not tried, but for the section "Tried in Studio": no
account of ours, no key. "Reported" means a tool's author or a forum user says it. "We assume" is ours. The times
are other people's, not ours.

## Recommendation
**Roblox Studio on the same computer comes first.** This note also proposed Open Cloud for continuous integration, which was decided against.

- Physics decides it. A Luau Execution task has none: "physics simulation does not run. Server and local
  scripts within the place also do not automatically run" [[1]]. Studio's Run mode "starts simulating the
  game" [[2]].
- Studio needs no key and no upload, and a local file cannot overwrite a published place.
- The cloud allows 5 new tasks a minute for each account [[1]], and on 2026-12-16 one user reported being
  locked out for an hour after about 6 tasks [[3]]. That is too few for work at a desk.

## Road 1: Studio

1. Compile. Write a place file with the game, the specs and our runner (`packages/testing/luau`) in it.
2. Start `RobloxStudioBeta.exe --task RunScript --localPlaceFile PLACE --runScriptFile START.luau
   --outputFile OUT.log --quitAfterExecution`, all documented [[4]].
3. `START.luau` runs in edit mode, "at the same permission level as the Studio command bar" [[4]]. It calls
   `StudioTestService:ExecuteRunModeAsync(args)`, which starts Run mode and waits [[5]].
4. In Run mode a script of ours in the place runs the specs and calls `EndTest(result)`. The first call then
   returns `result` [[5]].
5. `START.luau` prints it. The command reads it, finds the TypeScript lines, and ends Studio.

jest-roblox-cli works this way today, with a plugin that it installs [[6]]. We assume that a `Script` in our
place file can replace the plugin, because `GetTestArgs` and `EndTest` have no security level [[5]].

### How results come back

| Way | What is known |
|---|---|
| Process output | Studio writes logs to `stdout`, says the documentation [[4]] (2026-12-18). studio-run found it empty for `RunScript` [[7]] (2026-11-22). Do not depend on it |
| `--outputFile` | Must end in `.log`. Keeps long lines whole, but is mostly written when the place closes (reported [[7]]) |
| Studio's own log file | Written within about a second, so it can stream. Lines are cut near 1,000 characters (reported [[7]]) |
| Local socket | jest-roblox-cli opens a WebSocket to `localhost` from the script [[6]]. We found no stated limit |
| Exit code | Always 0, also after an error (reported [[7]]) |

An error after a yield is in no output, so our runner must catch every error. `debug.traceback` works, and
gives the Luau line (reported [[7]]).

### What is there and what is not
- `RunScript` alone is edit mode: no physics. `WorldRoot:StepPhysics` moves parts by hand, with plugin security.
- Run mode has physics and the server, but no player. `ExecutePlayModeAsync` adds one player.
  `ExecuteMultiplayerTestAsync` takes 1 to 8 clients, and is documented for plugins only [[5]].
- `loadstring` and `ModuleScript.Source` work with the command bar's rights (reported [[7]]). In Run mode our
  script is an ordinary game script, so we assume it has neither. Specs that are `ModuleScript`s need neither.
- No time or memory limit is documented for a run. A script that never yields is stopped after about ten
  seconds (reported [[8]]). Studio renders also when hidden (reported [[7]]).

### Setup, time and cost
- Once: install Studio and log in. No plugin, no setting. Without a login a run hangs (reported [[7]]).
- 7 to 10 seconds from start to end on the empty baseplate (reported [[7]]). No page we read names a price.
- A continuous-integration machine needs Windows or macOS, a login and a desktop. A Windows service has no
  desktop, so jest-roblox-cli has a helper for the user's session [[9]]. Login cookies are tied to an IP address
  (reported in 2022 [[10]]), so GitHub's own machines are a poor fit.

### Afterwards, several at once, and a Studio that is open

- `--quitAfterExecution` sometimes leaves Studio at its start page (reported [[7]]). On macOS Studio ignored
  `SIGTERM` and needed `SIGKILL` (reported [[11]]). So: wait for the result, give Studio a few seconds, then
  end the process we started, with its children. Never end Studio by name: the user may have one open.
- `--background` is for macOS only [[4]]. On Windows, studio-run and jest-roblox-cli start Studio on a second
  desktop that is never shown [[12]]. Several can run at once (reported [[7]]), but their starts must wait for
  each other, or the saved login can be lost (reported [[9]]).
- Studio has an MCP server, turned on once in the Assistant's settings. It has `open_place` for a local file,
  `start_stop_play`, and `execute_luau` for the edit, server or client side [[13]]. Any program can speak to it.
  One Studio holds one place, and closing it asks about unsaved changes [[13]]. So we should not use the
  user's window, but keep a Studio of our own open during `--watch`.
- **Headless Studio** (`--headless`, 2026-12-18) shows no window and is driven through the same server. It is by
  application only, runs playtests, has no `StudioTestService`, and saves the file when the place closes, so it
  needs a copy [[14]]. Follow it, do not build on it yet.

### A known fault
`ExecuteRunModeAsync` called at once from `RunScript` returned `nil` in 6 of 10 runs on an empty place. The
session starts anyway, without its arguments (reported 2026-10-08, no answer there [[15]]). So the list of specs
should be in the place file, and results should go to the log too. We assume that is enough; try it first.

### Tried in Studio

On 24 December 2026, on Windows, with `studio/try.ps1`. What it said is in `studio/results/`.

- **It works without a plugin.** A `Script` in the place gets its result out with `EndTest`: a table with a text, numbers and a
  list. Physics runs. So does Play mode, with one player.
- **The known fault is real** (its cause is below). Of 15 trials in Run mode, 4 came back `nil`; of 3 in Play mode, 1. A lost one is back after 5.3 to 6.6 s,
  a good one after 8 to 18 s. In one lost trial the script still ran to its end and its prints were in the output, after the
  `nil`. So a `nil` can be told from a result, and the runner prints its results too and reads them there, or tries again.
- **Time:** 20 to 29 s for one trial, Studio's start included, against the 7 to 10 s that others report. So one start for all specs, and
  with `--watch` a Studio of our own that stays open.
- The output begins with the source of the script, so a mark that ends the run must not stand in the source as it is printed.
- Studio takes up to 20 s to close by itself.

### The runner, tried

On 24 December 2026, on Windows, Studio 0.751, on a computer that others kept busy. `packages/testing/luau/studio.luau` with
`studio_start.luau`, started by a script: 8 spec files in Run mode and 2 in Play mode, in one start. **All figures here are of that
older code**, before `spec.luau` was shared with the ordinary tests and before the command started Studio itself. The method is the same.

- **Why results are lost.** Studio does a last piece of work once a place is open and all plugins have run, and it then takes
  a session that was asked for before that for ended. Its own log shows the order: "Handling request to start test", then
  "PlaceIdle", then "Handling test has ended". The session itself runs on, to its end. So `studio_start.luau` waits until 30
  frames in a row were quick, 3 s at least.

| Ten runs of the 10 files | With the wait | Without |
|---|---|---|
| All as expected | 10 | 7 |
| Results lost (`nil`) | 0 of 20 sessions | 6 of 20: 6 of the 15 that were the first of their start |
| Starts of Studio | 10 | 15 |
| From start to end | 41 to 54 s, 46 on average | 40 to 93 s |

- Every one of those lost sessions had said all its results in the output. So results are only read there. A new start is needed
  for the specs of the second session, which is not asked for after a `nil`, and when nothing comes at all.
- The three wrong runs without the wait are one test, which wants a part to have come to rest after 1.5 s. It failed in 1 of 6
  more such runs too, and never with the wait. We do not know why.
- **Where the time goes:** 17 to 25 s until the session is asked for, 3 to 12 of them the wait; 1 s until it begins; 2 to 6 s until its
  frames are quick; 3 s between Run and Play mode; 1 to 12 s to end Studio. A spec file costs about 30 ms beside its tests,
  with a small place. With 20,000 more parts it is 1.4 s, most of it to put the tree back.
- **The output file** is written 4096 bytes at a time, so blanks are printed after what has to come out. A line is cut at
  100,000 bytes, so long ones are said in pieces.
- **Modules** come from `loadstring`, which works when `ServerScriptService.LoadStringEnabled` is set in the place. With `"=NAME"` as
  its second argument errors and tracebacks name the module as they do for a real one. So each file has fresh modules, and
  `jest.mock`, fake timers and TestEZ's globals work as in the ordinary tests. A running script cannot read `Source`, so
  `studio_start.luau` copies it to an attribute (3 MB went well; a `StringValue` takes less than 300,000).
- **What a file leaves behind** ends with it: each runs in a script of its own, and when that is destroyed its threads and
  connections end. The tree of the place is put back before each file. What a spec changes in a service itself, like
  `Workspace.Gravity`, stays.
- **Errors in a connection** to a signal arrive in `ScriptContext.Error`, as a text. For a thrown table Roblox only says "Error
  occurred, no output from Luau.", so the last failure is kept, and taken when its place is the same.
- **A loop that never waits** is ended by Roblox after 10 s (a setting of Studio), with every thread that would run later in the
  same moment. The test fails, and the next ones run. Should Roblox not end it, the missing pulse shows it after 30 s: that file fails,
  and Studio is started again for the rest.
- The first frames of a session take up to 2 s each.

### The command, tried

On the same day and computer, through `bloodmoon test`: the 11 files of `packages/testing/example` gave what its `README.md` says, in 84 s, and 2 files of
another project took 58 s, one start each. No Studio was left open. That was before Studio was only started with `--roblox`, before the place
was made of the tree that the ordinary tests read, and before a start was judged as `session.blood` does it now.

**On 27 December 2026, as it is now:** the 11 files gave what the `README.md` says, in 49 s and one start. When the command was ended while its
Studio ran, that Studio went with it. No Studio and no folder was left. 7.0 GB of memory were free before, 4.4 GB at the least. Not tried in Studio:
that another one which is open stays open, a message for a missing login, a second start after a lost session, `--watch --roblox`, and a package.

### More about Studio

- In Run mode the place, which was never published, has `PlaceId` 0, `GameId` 0 and an empty `JobId`. In Play mode too.
- The plugins that somebody has installed load in our start of Studio too.
- The source of a module may have 199,999 characters. Setting 200,000 or more is an error.
- Studio stays open when only the program that started it is ended. So the command starts it in a group that Windows ends with the command.
- roblox-ts refuses an exported function that is called `next`, so a helper of a spec needs another name.

## What React asks of Roblox

Read on 25 December 2026. `@rbxts/react` 17.3.13 makes its tags from `ReflectionService:GetClasses()`.

- **By default it gives a part of the classes:** those "accessible" to the script that asks. The filter's `Security` is
  `SecurityCapabilities.fromCurrent()` when it is left out, `IsA` is `nil` and `ExcludeDisplay` is `false` [[24]].
- Classes that cannot be made are in it: such a one only has no `Permits.New` [[24]].
- The documentation tells of no order, and not which classes an ordinary script does not see. So the stand-in gives all it
  knows, in the order of the alphabet, with nothing but `Name`.
- `os.clock` counts "since an arbitrary baseline" [[25]], `elapsedTime` since Roblox was started [[26]]. Libraries take it for a large
  number: `debounce` of `@rbxts/set-timeout` begins with a last call at 0.

## Road 2: Open Cloud (decided against)

**Luau Execution** (stable) runs one script in a new server, which then ends [[1]]:

1. Upload the place: `POST /universes/v1/{universe}/places/{place}/versions?versionType=Saved`. `Saved` means
   "saved, but not published": a separate version is enough. 30 a minute [[16]].
2. Create a task on that version, with a script of up to 4 MB.
3. Ask for its state until `COMPLETE` or `FAILED` (200 a minute), then read result and logs (45 a minute).

**Game Server API** (beta, 2026-12-17) starts a Team Test server that takes many scripts, until it is stopped or
idle for three minutes. "Automated tests on every publish" is a named use [[17]]. It is called "a playtest
server", so we assume that physics runs. No page says so.

| Limit | Luau Execution [[1]] | Game Server API [[1]] [[17]] |
|---|---|---|
| Physics, the place's scripts | No | Not stated |
| Time | 5 minutes a task | Set per script |
| At once | 10 unfinished tasks a place | 5 Team Test servers a place |
| New ones | 5 a minute for each account | 12 a minute |
| Return value | 4 MB of JSON, or 256 MiB of binary | Strings, no size stated |
| Logs | The last 450 KB | 45 requests a minute |
| Stack of an error | Message with our script's line; stack in the logs (reported [[18]]) | "Not yet", message only |

- Nothing streams from Luau Execution: the log is empty until the task ends, and a task cannot be cancelled
  (reported [[18]]). Results are kept for 24 hours [[1]].
- The script has a game script's rights, not a plugin's, but may read `Script.Source` (staff, 2024 [[19]]).
  `loadstring` needs `LoadStringEnabled` in the place (reported [[18]]). We found no stated memory limit. It is a
  server, so there is no client and no player.
- **The hidden hourly limit.** About 30 new tasks an hour in September, called fixed by staff on 2026-10-06,
  back on 2026-10-26, about 6 an hour on 2026-12-16 [[3]]. It counts for the whole account and answers 429 with
  up to an hour of waiting. The official page (2026-12-18) says only 5 a minute. Plan for both: one task for a
  whole run, and no retry in a loop. Whether the Game Server API shares it is not known.
- Time: about 1 second for a trivial task (reported [[18]]), 13 for one upload and three tasks (reported [[3]]).
- Setup, once: a **separate** experience for tests, its universe and place ids, and an API key for only that
  experience with `universe.place.luau-execution-session:write` and `:read`, and `universe-places:write`. A key
  expires after 60 days without use [[20]]. A continuous-integration machine can be Linux, with the key as a
  secret, and no IP restriction if its address changes. No page we read names a price.
- Two sources disagree on uploads. The guide now shows `PATCH /assets/v1/assets/{place}` with
  `universe-places:write` [[21]] (2026-12-18). studio-run got a 403 there without the Assets permission, which
  covers the whole account [[18]] (2026-11-23). The address in step 1 is still documented: use that.

## What can go wrong
| Danger | What we do |
|---|---|
| A published place is overwritten. `universe-places:write` is enough to publish at the address of step 1 | Always send `versionType=Saved`, and ask for a separate experience: a saved version is also what Studio opens next (reported [[12]]) |
| Specs change live data. A task's data store calls are real: "Exercise caution" [[1]] (in 2024 they were off [[19]]) | The same. In Studio they are off by default [[22]]; we assume a local file has none |
| The key leaks | Read it only from the environment: no flag, no file, no message |
| A Team Create server gives the key's scopes to scripts [[1]] | Use Team Test only |
| The game's scripts start in Run mode, beside the specs | Write them as disabled, with an option to start them |

## What it would look like
Jest lets a file choose with a comment at its top, `@jest-environment` [[23]]. jest-roblox-cli chooses with
`--backend` or its configuration [[9]]; we found no choice for one file. We propose Jest's way:
`// @test-environment roblox`.

- `bloodmoon test` runs the other specs, and says "3 files need Roblox: bloodmoon test --roblox". They count as
  skipped, never as passed.
- `--roblox` also runs those files in Studio, all in one start. `// @test-environment roblox-player` asks for Play mode.
- Configuration: `studio` (a path, else found), `timeout`, `scripts`.

First try one spec by hand on Windows: does a `Script` in the place get its result out, and how often does the
known fault strike? The cloud waits for answers on physics in Team Test servers and on the hourly limit.

## What we need from the Rojo pole
1. A place file from a Rojo project plus things of ours: the runner, the specs, a list of them, and one `Script`
   in `ServerScriptService`; the game's own scripts disabled unless asked; the user's project file left alone.
   `.rbxl` if possible: the upload refuses an `.rbxlx` with a newline after `</roblox>` (reported [[18]]).
2. A table from each module's full name in Roblox to its Luau file. An error names `ReplicatedStorage.Greeter:8`,
   but `foo.spec` has a dot in its name, and two instances can share a name.
3. To find Studio (Windows: the `roblox-studio` entry in the registry, which follows updates [[12]]), start it
   hidden, read its log, and end only what was started. One shared module, if their tool does this too.

[1]: https://create.roblox.com/docs/cloud/reference/features/luau-execution.md
[2]: https://create.roblox.com/docs/studio/testing-modes.md
[3]: https://devforum.roblox.com/t/4890044
[4]: https://create.roblox.com/docs/studio/cli.md
[5]: https://create.roblox.com/docs/reference/engine/classes/StudioTestService.md
[6]: https://github.com/christopher-buss/jest-roblox-cli/blob/main/src/backends/studio/cli/bootstrap.ts
[7]: https://github.com/Gravemind1142/studio-run/blob/HEAD/docs/internals/studio-behavior.md
[8]: https://github.com/christopher-buss/jest-roblox-cli/blob/main/skills/jest-roblox-cli/references/debugging.md
[9]: https://github.com/christopher-buss/jest-roblox-cli/blob/main/README.md
[10]: https://gist.github.com/Corecii/9439ee3ba9b322d53a438e6fb103fb38
[11]: https://github.com/christopher-buss/jest-roblox-cli/issues/14
[12]: https://github.com/Gravemind1142/studio-run/blob/HEAD/docs/internals/design.md
[13]: https://create.roblox.com/docs/studio/mcp.md
[14]: https://devforum.roblox.com/t/5038555
[15]: https://devforum.roblox.com/t/4921336
[16]: https://create.roblox.com/docs/cloud/reference/features/places.md
[17]: https://devforum.roblox.com/t/5035788
[18]: https://github.com/Gravemind1142/studio-run/blob/HEAD/docs/internals/cloud-behavior.md
[19]: https://devforum.roblox.com/t/3172185
[20]: https://create.roblox.com/docs/cloud/auth/api-keys.md
[21]: https://create.roblox.com/docs/cloud/guides/usage-place-publishing.md
[22]: https://create.roblox.com/docs/cloud-services/data-stores.md
[23]: https://jestjs.io/docs/configuration#testenvironment-string
[24]: https://create.roblox.com/docs/reference/engine/classes/ReflectionService.md
[25]: https://create.roblox.com/docs/reference/engine/libraries/os.md
[26]: https://create.roblox.com/docs/reference/engine/globals/RobloxGlobals.md
