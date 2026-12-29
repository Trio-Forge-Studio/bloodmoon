# Transformers in Bloodmoon

Three transformers are built in: Flamework's, which [`flamework.md`](flamework.md) is about,
`rbxts-transform-debug` and `rbxts-transform-env`. Each turns on when `tsconfig.json` lists it in
`plugins`, installed or not. Any other is an error.

## Without the package

This differs from roblox-ts on purpose. When a listed transformer is not installed, roblox-ts warns
and compiles without it: the macros stay as empty calls, and the game breaks when it runs. A project
that moves to Bloodmoon need not keep a package it no longer runs, so Bloodmoon does the work and says
nothing. It reads nothing from the package of a transformer but declarations, and never its version.
What is assumed is the same whether one is installed or not, and whichever it is:

| Listed | Bloodmoon does as | Its package |
|---|---|---|
| `rbxts-transformer-flamework` | 1.3.2, which it also writes into `flamework.build` | can go; `@flamework/core` stays |
| `rbxts-transform-debug` | its main branch at 9cc03b5 | stays: it declares the macros the source imports |
| `rbxts-transform-env` | 3.0.0 | stays, for the same reason |

## Several together

roblox-ts hands the tree of one transformer to the next. What each of these changes depends only
on the source, so Bloodmoon runs all on it and puts their edits together, in the order of the list
(`packages/compiler/src/project/transform.blood`).
The macros of one inside the other's come out as well, also in the arguments of a decorator, which
Flamework moves. Where both would write the same code, there is an error.

`bloodmoon test` leads a failure back through these edits, to the line of the source
(`packages/compiler/src/project/lines.blood`). Code that a transformer wrote or moved has the line of the place it was put
at.

List `rbxts-transform-debug` before `rbxts-transformer-flamework`. The other way round, the original
crashes on `$print`, `$warn`, `$error`, `$assert`, `$dbg` and `$nameof` with something in them that
Flamework makes anew: one of its macros, or a function with statements. Bloodmoon then shows an
error at the macro. All else comes out the same in both orders.

List `rbxts-transform-env` last, or at least after `rbxts-transform-debug`. The other way round, the
original crashes on a macro of `rbxts-transform-debug` with one of `rbxts-transform-env` in it, and
here there is an error. Code in a branch that `rbxts-transform-env` takes away is never seen by
what comes after it.

What still is an error here, though roblox-ts takes it: a macro of `rbxts-transform-env` that is
named first (see below) in a decorator, when Flamework comes before it; one in a handler that `$dbg`
forgets; and one of `rbxts-transform-debug` in its arguments.

Without Flamework, the source is not checked before a transformer runs, as in roblox-ts: only what
comes out must be right. When a file of that has errors, and the source of it has errors too,
those of the source are shown.

## rbxts-transform-debug

`packages/compiler/src/debug/` is translated from its [main branch](https://github.com/roblox-aurora/rbxts-transform-debug)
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

## rbxts-transform-env

`packages/compiler/src/env/` is translated from version 3.0.0 (MIT), which is also its main branch.

| Macro | Becomes |
|---|---|
| `$NODE_ENV` | `"production" as string` |
| `$NODE_ENV === "x"`, or with any other operator | `true` or `false`, unless `shortCircuitNodeEnv` is `false` |
| `$env.string(name, default)` | the value as a string, or `default` when that is a string or template |
| `$env.number(name, default)` | the first number in the value if it has a digit, or `default` when that is a number |
| `$env.boolean(name, default)` | `true` unless the value is `false`; without a value, `default` or `false` |

Where there is neither a value nor a default, `$env.string` and `$env.number` become `undefined`. As all of a condition, and next to
any operator, `=` included, they are named first: `let NAME_1: string | undefined = …` goes before the whole
statement of the file, whatever function they are in.

In a file of a program that imports the package, any `if` on `true` or `false` gives way to its
branch, whether a macro made the condition or not. The comments before the `if` are lost with it.

- `defaultEnvironment` is what `$NODE_ENV` is when no variable says so, `"production"` if not given.
- `expectedVariables` stops the build with the names of those that are not there. In
  `errorOnProduction`, production is what the session or `defaultEnvironment` says; `.env` does not
  count.
- `verbose` and `// @rbxts-transform-env debug:print_file` change nothing here.

The name has to be a string literal. Where the original throws, which stops roblox-ts without a
place, there is an error at the macro.

### Where the values come from

From the environment of the process, then from `.env` in the folder the compiler was started in, not
the project's. It is read as dotenv 8 does: no `export`, and a `#` after a value is a part of it. A variable of the
process counts before the same one in the file.

**The values can be secret.** They go into the Luau, as in roblox-ts, and with `--writeTransformedFiles` into
that. Nowhere else: a build that asked for a variable is not kept for the next one, so no trace of
the values or of `.env` stays under `node_modules`, and errors show stars where roblox-ts shows the
value (`packages/compiler/src/project/secrets.blood`). A change here has to keep it so.

## The reference

npm installs TypeScript 5.2 with `rbxts-transform-debug`, 5.5 with its main branch and with
`rbxts-transform-env`. TypeScript 5.9
numbers its nodes differently, so with roblox-ts 3.0.0-dev-d850993 the originals crash on every
file. They work when all share one TypeScript, for instance with `"overrides": { "typescript": "5.9.3" }`
in `package.json`. That is what Bloodmoon is compared with: `node tests/reference/transformers/setup.mjs` once, then
`node tests/scripts/projects.mjs debug` writes what `tests/fixtures/projects/debug` expects, with a fixed time and
environment. `env`, `debug_flamework` and `env_flamework` are the others.

In games on roblox-ts 3.0, where `rbxts-transform-debug` runs with an older TypeScript, the macros come to the
same. Two were compared, one with npm's version. Only the quotes of the places differ, `"` for `'`,
and that comes from roblox-ts itself.
