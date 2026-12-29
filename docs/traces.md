# From an error in the game to the line of TypeScript

An error in a running game names the Luau that Bloodmoon wrote. You wrote TypeScript. This is what you get instead:

```
ServerScriptService.server.shop:41: attempt to index nil with 'price'
Stack Begin
Script 'ServerScriptService.server.shop', Line 41 - function buy
Script 'ServerScriptService.server.main', Line 12
Stack End
```

```
src/server/shop.ts:23: attempt to index nil with 'price'
Stack Begin
src/server/shop.ts:23 - function buy
src/server/main.ts:9
Stack End
```

`bloodmoon test` does this for specs already. Here it is for a game in Studio and on live servers.

## In short

| | What you do | What comes | State |
|---|---|---|---|
| 1 | `npx bloodmoon trace`, and paste the error | The same text with the places in TypeScript | Done |
| 2 | `npx bloodmoon trace --save lines.json` when you publish, later `--map lines.json` | The same for the version that players have, however much you changed since | Done |
| 3 | `npx bloodmoon -w --traces` | The game itself prints the error with its places in TypeScript, in Studio and on live servers | Done |

Without these, nothing changes: the Luau is that of roblox-ts byte for byte, there are no more files, and a build does no more work.

## What Roblox gives

| Where | What it looks like | Has the whole trace |
|---|---|---|
| Studio's output, the developer console, a log file | `NAME:41: message`, then `Script 'NAME', Line 41 - function buy` for each call | Yes |
| An error in an `async` function that nobody caught: the runtime library's warning, "Unhandled Promise rejection" | `NAME:41: message`, then `NAME:41 function buy` for each call, from `debug.traceback()` | Yes |
| The Error Report of the Creator Dashboard, and its web interface | The message, and lines as in the first row | Yes, "when available" [2] |
| `ScriptContext.Error`, for a script in the game | The message, the trace as text, the script [1] | Yes |
| `LogService.MessageOut`, for a script in the game | Each message of the output, warnings too, without its script | In a warning of a Promise, yes |

- `NAME` is the full name of the script instance, never a file. So the Rojo project has to say which file that is. We read it as `pack` does.
- Roblox asks everybody not to rely on the form of `debug.traceback()` [3]. So we do not read the form of a trace: we look for the names of
  the scripts we know with a line behind them, and leave all else as it is. A form nobody foresaw stays unchanged; it is never wrong.
- What starts in `StarterPlayerScripts`, `StarterGui`, `StarterPack` or `StarterCharacterScripts` runs as a copy with the name of a player in it,
  `Players.Ann.PlayerScripts.TS.main`. Those names are led back too.
- `ScriptContext.Error` does not fire for a script that ran too long, nor for an error that `pcall` or a Promise caught. As every
  `async` function makes a Promise, its warnings are half of the matter: they come by `MessageOut`.

## The command

`bloodmoon trace [FILE...]` reads files, or what is piped to it, or what you paste. After a paste, an empty line gives the answer, and the
next error can follow.

It needs nothing from the build. It compiles the project once more into a folder of its own under `node_modules/.cache`, as `bloodmoon test`
does, with a comment before each statement that names its line. Without those comments the Luau is the usual one, and a test over every
fixture holds us to that. So line 41 of the usual Luau is known in the marked one, and the comment above it has the answer. The first time takes
as long as a build, later only what changed is compiled.

**When the source has changed since.** A wrong line is worse than none. When there is an output folder, the command compares the line of
Luau with the one there, and says so when they differ: build again and repeat the error, or use the lines that you saved. Of a saved
version it cannot know whether it is the one the players have; the name of the file is yours to choose, such as the version of the place.

**`--save FILE`** writes where each line of each script comes from: the names of scripts, paths of sources and numbers, no code. **`--map
FILE`** uses that, and needs no project.

When to run it: each time you publish, right before **File > Publish** in Studio, after the last build. Put the version in
the name, as in `npx bloodmoon trace --save lines/v12.json`; Studio's **Version History** shows the number afterwards, and the Error Report shows with
which version an error came first. Keep the files with your code. If you forgot it, take your code as it was that day out of Git, and run
`bloodmoon trace` there.

## In the game

`bloodmoon --traces`, also with `-w`, writes one more folder: `traces`, in the output folder that the Rojo project puts into
`ServerScriptService`, which is `out/server` in the usual project. So there is nothing to set up. When the project puts no folder of the output
there, that is an error that says so. What is there never reaches a player's computer. In the folder are:

- the lines, as modules, cut so that none is too large for Studio to take from Rojo;
- a script for the server. It listens to `ScriptContext.Error`, and to `MessageOut` for the warnings of Promises, and writes the error once
  more with its places in TypeScript, as a warning. The original stays above it. On live servers the warning should then also stand in
  the Error Report, which lists warnings;
- the same for the client. It does nothing where it lies. **In Studio** the script of the server puts it and the lines into
  `ReplicatedStorage` when the game starts, and it writes the errors of the client. **On a live server** it does not, so a player gets neither the
  script nor the paths of your sources. `--traces all` is for who wants the errors of players' computers led back as well: then they can read
  those paths, though no code.

The lines come from the same build as the Luau: it is compiled with the comments, they are taken out before the file is written, and what they
said goes to the folder. So `--traces` changes no other file of the output.

A build without `--traces` takes the folder away again. Otherwise the lines in it would belong to older Luau, and be wrong.

## What you throw

A text or a number that you throw has no place in front of it: `catch` gets what was thrown. Its line is in the trace.

| Thrown | Studio's output, without `--traces` | With `--traces`, and in `bloodmoon test` |
|---|---|---|
| Nothing catches it | The line of the `throw` | The same, in TypeScript |
| On through a `finally` | **The line of the `try`** | The line of the `throw` |
| Thrown again in a `catch` | The line of that `throw`; behind a `finally`, the `try` | The line of the second `throw` |
| In an `async` function, also through `await` | The line of the `throw`, in the warning | The same, in TypeScript |

So when the output names a `try` with a `finally`, run the game with `--traces`.

The runtime library keeps the traceback of the first throw until the end of the moment. It is given only for that very error. Where two
tracebacks would fit, such as the same text thrown on twice by one line, and when more than a hundred texts are thrown on in one moment,
you get the line of the `try` instead. A client also gets that line for what fails before the game has loaded.
In a package that runs on the runtime library of roblox-ts, nothing is kept.

## Why not

- **A plugin for Studio.** It would have to be installed, sees only Studio, and gets the same text as a script in the game.
- **Sending errors out of the game.** It needs web requests to be allowed, and somewhere to send them to.
- **TypeScript's own source maps.** They have places in columns, which Roblox does not give, and a tool would still have to know which script
  is which file.
- **Asking the Error Report for its errors.** It needs a key. Copying the text does not.

## Limits

- The line is that where the statement begins, or the expression of an arrow function without a block. In a long chain of calls over several
  lines, or in a large element of React, it is the first one.
- Two files can end up as scripts of the same name in the same place. A place in one of those stays as it is, and the command says why.
- A script that the game clones to another place has a name that no project file knows. It stays as it is.
- Errors in packages stay as they are: their Luau is what their authors wrote.

## Tried in Studio

On 27 December 2026, a small game with `--traces`, played once in a place that was never published:

- `ScriptContext.Error` gives the whole trace on the server and on the client, also after a `task.wait` and for an error in a module that is
  required. Every error came back with its lines in TypeScript, and once.
- The warning of a Promise comes whole by `MessageOut`, on both sides. Our own warnings were not read again.
- The script for the client runs once it is in `ReplicatedStorage`. Errors that the first scripts raised at the start of the game were
  caught as well, on both sides. That is no promise: nothing says which script Roblox starts first.
- Studio refuses the source of a module from 200,000 characters on. Ours have 150,000 at most.
- `bloodmoon trace` finds the places in all that Studio wrote.
- For a module that fails, there is a second error at the `import` of it, with `RuntimeLib, line 108 - function import` above the place. That line
  stays as it is, since the runtime library has no TypeScript of yours.

Not tried: the text of the developer console, a live server and `--traces all`, the lines sent by Rojo's plugin instead of being in the
place, and errors in a tool that a player holds.

[1]: https://create.roblox.com/docs/reference/engine/classes/ScriptContext
[2]: https://create.roblox.com/docs/cloud/guides/error-reporting
[3]: https://devforum.roblox.com/t/psa-please-dont-rely-on-the-format-of-debug-traceback-results/279676
