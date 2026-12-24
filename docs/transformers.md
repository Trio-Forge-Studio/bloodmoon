# Transformers in Bloodmoon

Two transformers are built in: Flamework's, which [`flamework.md`](flamework.md) is about, and
`rbxts-transform-debug`. Each turns on when `tsconfig.json` lists it in `plugins`, installed or
not. Any other is an error.

## Several together

roblox-ts hands the tree of one transformer to the next. What each of these two changes depends only
on the source, so Bloodmoon runs both on it and puts their edits together (`project/transform.blood`).
The macros of one inside the other's come out as well, also in the arguments of a decorator, which
Flamework moves. Where both would write the same code, there is an error.

List `rbxts-transform-debug` before `rbxts-transformer-flamework`. The other way round, the original
crashes on `$print`, `$warn`, `$error`, `$assert`, `$dbg` and `$nameof` with something in them that
Flamework makes anew: one of its macros, or a function with statements. Bloodmoon then shows an
error at the macro. All else comes out the same in both orders.

Without Flamework, the source is not checked before a transformer runs, as in roblox-ts: only what
comes out must be right. When a file of that has errors, and the source of it has errors too,
those of the source are shown.

## rbxts-transform-debug

`debug/` is translated from its [main branch](https://github.com/roblox-aurora/rbxts-transform-debug)
at 9cc03b5 (MIT). npm's 2.2.0 differs in one thing: with TypeScript 5 it crashes on a `$dbg` whose
value is used.

| Macro | Becomes |
|---|---|
| `$print(…)`, `$warn(…)` | `print('[FILE:LINE]', …)`, `warn(…)` |
| `$error(message, level)` | `error('[FILE:LINE]' + message, level)` |
| `$assert(x, message)` | `assert(x, …)`, with the place, the source of `x` and the message |
| `$dbg(x);` | `print('[FILE:LINE] x =', x)` |
| `$dbg(x)` as a value | a call of a function that prints it and gives it back |
| `$dbg(x, handler)` | the same with the code of `handler`, or a call of it when it is a name |
| `$nameof(x)`, `$nameof<T>()` | the name as a string |
| `$file.filePath`, `$file.lineNumber` | a string, a number |
| `$package.NAME` | the value in `package.json`; an object without the lists in it |
| `$git()`, `$git("Branch")`, `$git().Commit` | an object with what is asked for |
| `$compileTime(kind)` | the time of the build |
| `$keysof` | `void 0`: it was never finished |

`enabled` and `environmentRequires` only turn `$dbg` off; the others stay. `verbose` changes nothing
here, and the environment variable `EMIT_OUTPUT` is not looked at. Where the original throws, which stops roblox-ts without a place,
there is an error at the macro.

The original has quirks, and they are kept. A handler written as `x => f(x)` is forgotten, and
`$dbg` prints as without one. A macro that is all of the argument of a `$dbg` that is turned off stays as it is,
which roblox-ts then refuses, as it does `$package.keywords`, any list, and `$package["name"]`.

### What it reads

- **The folder the compiler was started in.** `FILE` is the path from there, and `package.json` and
  the repository are looked for there, not in the project's folder.
- **`package.json`**, for `$package`.
- **Environment variables** named in `environmentRequires`.
- **`.git`**, for `$git`: `HEAD`, branches, tags and commits that are files of their own. In a clone or after
  `git gc` they are in packs, which the original does not read either: then the date is the time of the
  build, and only a tag of the very commit is found.
- **The time**, for `$compileTime` and that date.

A build notes the files it reads, so a new commit or another `package.json` counts as a change. One
that read a variable or the time is never taken for the next one.

### The reference

npm installs TypeScript 5.2 with `rbxts-transform-debug`, or 5.5 with the main branch. TypeScript 5.9
numbers its nodes differently, so with roblox-ts 3.0.0-dev-d850993 the original crashes on every
file. It works when both share one TypeScript, for instance with `"overrides": { "typescript": "5.9.3" }`
in `package.json`. That is what Bloodmoon is compared with: `node oracle-transformers/setup.mjs` once, then
`node golden/projects.mjs debug` writes what `golden/projects/debug` expects, with a fixed time and
environment.

In games on roblox-ts 3.0, where the transformer runs with an older TypeScript, the macros come to the
same. Two were compared, one with npm's version. Only the quotes of the places differ, `"` for `'`,
and that comes from roblox-ts itself.
