---
name: bloodmoon
description: Build, lint, format, test and pack Roblox games written in TypeScript with the bloodmoon command, and write TypeScript that compiles to Luau. Use in a project with bloodmoon or roblox-ts in its package.json, when a .ts or .tsx file imports @rbxts packages or uses Roblox types, when an error says "roblox-ts" or "bloodmoon", or when asked to move a game from roblox-ts to Bloodmoon.
---

# Bloodmoon

Bloodmoon compiles TypeScript to Luau for Roblox games. The same program lints,
formats, tests and packs the project. It also builds projects made
for roblox-ts, and Flamework 1. It is a prototype.

Source: https://github.com/Trio-Forge-Studio/bloodmoon. Docs:
https://bloodmoon-rbx.dev/llms.txt.

## Check what is installed

```sh
npx bloodmoon --version
```

Bloodmoon is a dev dependency of the project, so call it with `npx`, `pnpm exec`
or `bunx`, or through the scripts in `package.json`. Read those scripts first:
they may pass options such as `--type` or `--rojo`, and `build` may run more
than one program.

If only `rbxtsc` is there, the project uses roblox-ts. Keep to it, and do not
install Bloodmoon unless the person asks.

## Build

```sh
npx bloodmoon                       # build once: src/ to out/
npx bloodmoon --json                # the errors as a JSON array
npx bloodmoon src/shared/moon.ts    # print the Luau of one file, write nothing
```

- No output and exit code 0 mean that it worked. With an error, the exit code is
  1 and `out/` keeps the last version that built.
- Run it after every change to TypeScript, before you say that you are done.
- `npx bloodmoon -w` builds after each save and never ends. Do not start it to
  check your work. The person often has one running already.
- Printing the Luau of one file works for files that import only packages. For
  the others, build and read `out/`.

## Read errors

```text
src/shared/game.ts:6:7: error TS2322: Type 'string' is not assignable to type 'number'.
```

The place is `file:line:column`. The word after `error` says who refuses it:

| Error | Meaning | What to do |
| - | - | - |
| `TS2322` and other numbers | A type error, as in any TypeScript project | Fix the type |
| `roblox-ts` | Valid TypeScript without a Luau equivalent | Follow the suggestion in the message |
| `bloodmoon` | Bloodmoon does not support it yet | Write it another way, and tell the person |

- Fix the first error first. Errors of the kind `roblox-ts` only appear once
  there are no type errors, so new ones after a fix are normal.
- `any` is refused. Use `unknown` and narrow it with `typeIs`, or a cast to the
  type that you know.
- `@ts-ignore`, `@ts-expect-error` and `@ts-nocheck` are refused too. Fix the
  type instead of adding `--allowCommentDirectives`.
- Ignore the advice "try changing the 'lib' compiler option". `noLib` has to
  stay `true`: Roblox has no browser or Node.js APIs.

## Lint and fix

```sh
npx bloodmoon lint                  # the whole project
npx bloodmoon lint src/server       # one folder or file
npx bloodmoon lint --fix            # fix what can be fixed, report the rest
npx bloodmoon lint --json
```

- Exit code 0: no errors, maybe warnings. 1: at least one error. 2: a wrong
  option or configuration.
- Type errors belong to the build. Run both.
- `--fix` changes files all over the project. Name the files you worked on, or
  ask first, and build again after it.
- Allow one line with a reason:
  `// eslint-disable-next-line roblox-ts/lua-truthiness -- 0 means none here`.
- Rules have the names they have in ESLint. ESLint plugins and its configuration
  are not read.

## Format

```sh
npx bloodmoon fmt src/shared/moon.ts    # format these files
npx bloodmoon fmt --check               # write nothing, exit with 1 if a file is not formatted
```

It writes what Prettier writes and reads `.prettierrc`, `package.json` and
`.editorconfig`. Without a path it formats every `.ts` and `.tsx` file, so name
the files you changed. A project with a formatter of its own keeps that one.

## Test

```sh
npx bloodmoon test                  # every *.spec.ts and *.test.ts
npx bloodmoon test moon             # files with "moon" in their path
npx bloodmoon test -t "hangs"       # tests with "hangs" in their name
```

```ts
import { describe, expect, it, jest } from "@rbxts/jest-globals";

describe("a part", () => {
  it("is anchored", () => {
    const part = new Instance("Part");
    part.Anchored = true;
    expect(part.Anchored).toBe(true);
  });

  it("calls back", () => {
    const [mock, fn] = jest.fn();
    fn("moon");
    expect(mock).toHaveBeenCalledWith("moon");
  });
});
```

- Specs run in the terminal, in Roblox's Luau with an imitation of its API.
  Studio is not needed, and `out/` is not touched. Specs written for TestEZ run
  too.
- `jest.fn()` returns two values: the mock to check, and the function to pass
  on.
- Time is simulated: `task.wait(3)` returns at once, and the clocks move on by
  three seconds.
- There is no physics, no raycasts, no pathfinding, no data stores and no
  network. A spec that uses one fails and names it: mock it.
- A spec that needs physics or raycasts can run in Roblox Studio: its first line
  is `// @test-environment roblox`. `npx bloodmoon test` skips it. With
  `--roblox` it runs, only on Windows, and Studio opens for about a minute: ask
  before you start that.
- What a spec prints is not shown. Use `expect` to look at a value.
- A test that passes here can still fail in Roblox. Say so when it matters.
- A build puts the specs into `out/`, and so into the place, where nothing runs
  them. To leave them out, add `"globIgnorePaths": ["**/*.spec.luau"]` to
  `default.project.json`. `bloodmoon test` runs them all the same. Up to
  0.1.0-alpha.7, this line makes every spec fail instead.

## Pack and serve

```sh
npx bloodmoon pack -o game.rbxl             # a place; .rbxm makes a model
npx bloodmoon sourcemap -o sourcemap.json   # for Luau tools
```

Both read `default.project.json` and what is in `out/`, so build first. They
write what `rojo build` and `rojo sourcemap` write. To sync with Studio, use
`rojo serve`: `bloodmoon serve` is experimental, and has only been tried with
test projects.

## Functions for games

The package `bloodmoon` also has functions for games, such as random numbers
with a seed, and `is<T>(value)`, which checks a value from a player or a
DataStore against a type:

```ts
import { is } from "bloodmoon";
import { stream } from "bloodmoon/maths/random";

interface Purchase {
  item: string;
  count: number;
}

const random = stream();

export function buy(request: unknown) {
  if (!is<Purchase>(request)) return;
  print(request.item, request.count, random.integer(1, 6));
}
```

Import them by name: `import * as` and `export … from` do not work here. Read
`npx bloodmoon docs library` before you use one. They are new, and their names
can still change in a later version.

## Types of the map

```sh
npx bloodmoon tree           # writes src/tree.d.ts from the Rojo project
npx bloodmoon tree --check   # fails when that file is out of date
```

Then `Workspace.Map.Shop.Counter` has a type, and `WaitForChild("Shop")` and
`FindFirstChild("Shop")` give the right class, without `as`. Commit the file, do
not edit it, and run the command again when the map changes. `--place map.rbxl`
adds what only a place file has, `--under Workspace.Map` writes one part. Give
`--check` the same options, or put them into `bloodmoon.json`:
`"tree": { "place": "map.rbxl", "under": "Workspace.Map" }`. Scripts are not in the file: import them. The types
are those at the start of the game on the server: a script can move or destroy
an instance, and a player may get it later.

## Errors in the running game

An error in Roblox names a line of Luau. This gives the same error with the
lines of TypeScript, from a file or from what is piped to it:

```sh
npx bloodmoon trace error.txt
```

Build first: it warns when `out/` is older than the code. For a version that is
published, `npx bloodmoon trace --save lines/v12.json` keeps its lines, and
`--map lines/v12.json` uses them later.

## Configuration

`tsconfig.json` takes the options a build asks for from the package, in one line:

```json
{ "extends": "bloodmoon/tsconfig.json" }
```

The code is then in `src/` and the Luau in `out/`. What the file says itself counts
over it, such as `"compilerOptions": { "outDir": "build" }`. A file that says all the
options itself is just as good; when one is missing, the build stops and names it.

`bloodmoon.json` beside it is optional, and has sections for the build, the linter
and the formatter:

```json
{
  "build": { "type": "game", "rojo": "default.project.json" },
  "lint": {
    "rules": { "prefer-const": "off", "@typescript-eslint/no-unused-vars": "warn" },
    "ignores": ["src/generated"]
  },
  "format": { "useTabs": true, "printWidth": 100 }
}
```

The paths in `build` start from the folder of `bloodmoon.json`, and the command line goes before it. A section
`rbxts` in `tsconfig.json`, as roblox-ts has it, is an error that says for each setting what to write.

A package says `"build": { "type": "package" }`: a scoped name in `package.json` does not make one, as it does for
roblox-ts.

`default.project.json` is Rojo's. It says where `out/`, `include/` and the
packages go in the game. "Could not find Rojo data" means that a folder is
missing in it. This one has a server, a client, React and Flamework. Leave out
what the game does not have:

```json
{
  "name": "moon-game",
  "tree": {
    "$className": "DataModel",
    "ServerScriptService": { "TS": { "$path": "out/server" } },
    "StarterPlayer": {
      "StarterPlayerScripts": { "TS": { "$path": "out/client" } }
    },
    "ReplicatedStorage": {
      "TS": { "$path": "out/shared" },
      "rbxts_include": {
        "$path": "include",
        "node_modules": {
          "$className": "Folder",
          "@rbxts": { "$path": "node_modules/@rbxts" },
          "@rbxts-js": { "$path": "node_modules/@rbxts-js" },
          "@flamework": { "$path": "node_modules/@flamework" }
        }
      }
    }
  }
}
```

## Files

| In `src/` | In Roblox |
| - | - |
| `main.server.ts` | A Script, runs on the server |
| `main.client.ts` | A LocalScript, runs on each player's computer |
| `moon.ts` | A ModuleScript, runs when something imports it |
| `shop/index.ts` | A ModuleScript `shop` with the rest of the folder in it |

- Code in `shared` cannot import server files. What only the server may know
  does not belong in `shared`: players can read it.
- Only packages with a scope in `typeRoots` can be imported: `@rbxts/…`, and
  others such as `@flamework/…` once they are in `typeRoots` and in
  `default.project.json`. Packages such as `lodash` do not work.

## Write TypeScript for Roblox

The types come from `@rbxts/types` and `@rbxts/compiler-types`, not from
JavaScript's library. These do not exist, or work in another way:

| JavaScript | Here |
| - | - |
| `list.length`, `text.length`, `map.size` | `list.size()`, `text.size()`, `map.size()` |
| `list.sort((a, b) => a - b)` | `list.sort((a, b) => a < b)`: return whether `a` comes first |
| `list.slice()`, `list.concat(other)` | `[...list]`, `[...list, ...other]` |
| `list.splice(i, 1)` | `list.remove(i)`, or `list.unorderedRemove(i)` when the order does not matter |
| `list.map(…).filter(…)` for values that may be missing | `list.mapFiltered(…)` |
| `Object.keys(o)`, `for (const k in o)` | `for (const [key, value] of pairs(o))`, or the package `@rbxts/object-utils` |
| `text.toUpperCase()`, `text.includes("a")` | `text.upper()`, `text.find("a", 1, true)[0] !== undefined` |
| `text.trim()`, `text.startsWith("a")` | `text.match("^%s*(.-)%s*$")[0]`, `text.sub(1, 1) === "a"`, or `@rbxts/string-utils` |
| `text[0]`, `text.slice(0, 3)` | `text.sub(1, 1)`, `text.sub(1, 3)` |
| `text.trim().split(/\s+/)` | `for (const [word] of text.gmatch("%S+")) words.push(tostring(word))` |
| `/a+/.test(text)` | `text.match("a+")[0] !== undefined`, with Luau's patterns |
| `Number(text)`, `String(x)` | `tonumber(text)`, which can be `undefined`, `tostring(x)` |
| `console.log`, `Math.max`, `Date.now()` | `print`, `math.max`, `os.time()` in seconds |
| `setTimeout(f, 1000)` | `task.delay(1, f)`, in seconds |
| `JSON.stringify(x)` | `game.GetService("HttpService").JSONEncode(x)` |
| `null`, `==`, `var`, `typeof x === "string"` | `undefined`, `===`, `const`, `typeIs(x, "string")` |
| `throw new Error("no")` | `throw "no"` or `error("no")` |
| `a.plus(b)` or `a + b` for a `Vector3` | `a.add(b)`, `sub`, `mul`, `div` |
| Getters and setters, `#private` | A method, `private` |

What compiles and still surprises:

- **Indexes.** Arrays start at 0 and are translated. The functions of strings
  are Luau's: they start at 1, and the end of `sub` is included. `pairs(list)`
  gives indexes from 1, so use `for (const item of list)` or `list.forEach`.
- **Truthiness.** As in JavaScript, `0`, `""` and `NaN` are false. `coins || 5`
  replaces 0: use `coins ?? 5`, and write `coins !== undefined` in a condition.
- **Order.** `Map`, `Set` and `pairs` have no order, not even that of insertion.
  Sort the keys or keep an array beside them.
- **Remainder.** `-1 % 3` is 2.
- **Missing values in arrays.** `undefined` in an array makes its size
  unreliable. Filter it out, or use a `Map`.
- **Several values.** Some functions return a `LuaTuple`. Take it apart:
  `const [ok, result] = pcall(load)`, `const [found] = text.find("a")`.
- **Methods and callbacks.** A method cannot be passed as a value: write
  `task.spawn(() => pet.bark())` and not `task.spawn(pet.bark)`.

### Yielding and promises

- `task.wait`, `WaitForChild`, `InvokeServer` and data stores yield: they stop
  the thread until they are done. At the top of a module, they hold up everything
  that imports it.
- `await` needs an `async` function. A rejected promise that nobody handles only
  writes a warning, so end with `.catch(…)` or use `try`.
- Wrap what can fail in Roblox, such as data stores and requests, in `try`,
  `pcall` or a promise. What you catch is `unknown`: `tostring(problem)`.

```ts
const store = game.GetService("DataStoreService").GetDataStore("coins");

export async function loadCoins(player: Player) {
  const [saved] = store.GetAsync(tostring(player.UserId));
  return typeIs(saved, "number") ? saved : 0;
}
```

### Services and instances

```ts
const Players = game.GetService("Players");

function addScore(player: Player) {
  const folder = new Instance("Folder");
  folder.Name = "leaderstats";
  const coins = new Instance("IntValue");
  coins.Name = "Coins";
  coins.Parent = folder;
  folder.Parent = player;
}

Players.PlayerAdded.Connect(addScore);
// Those who joined before this line ran.
for (const player of Players.GetPlayers()) addScore(player);

export function healthOf(player: Player) {
  return player.Character?.FindFirstChildOfClass("Humanoid")?.Health ?? 0;
}
```

- `FindFirstChild` returns `Instance | undefined`. Narrow it:
  `if (child?.IsA("Sound")) child.Play();`. `instanceof` is only for classes of
  your own.
- Names that you put in the world by hand are unknown to TypeScript. Use
  `WaitForChild("Door") as Part`, or describe them in an `interface` that
  extends the class.
- Set `Parent` last, after the properties.
- `Players.LocalPlayer` exists only in client code.
- Never trust what a client sends through a remote. Declare it `unknown` on the
  server, and check it with `typeIs` or a package such as `@rbxts/t`.
- Disconnect connections and destroy instances that are no longer needed.

## Flamework

Flamework's transformer is built in: `rbxts-transformer-flamework` has to be in
`plugins` of `tsconfig.json`, but does not have to be installed.

```json
{
  "compilerOptions": {
    "experimentalDecorators": true,
    "plugins": [{ "transform": "rbxts-transformer-flamework" }],
    "typeRoots": ["node_modules/@rbxts", "node_modules/@flamework"]
  }
}
```

- Classes with `@Service()`, `@Controller()` and `@Component()` are found through
  `Flamework.addPaths("src/server/services")`. The path starts at the folder of
  `package.json`. A class outside these folders never starts.
- Keep `flamework.build` in Git, and do not edit it.
- Build the server and the client with the same version of Bloodmoon. Packed
  messages and saved data have another order with roblox-ts and with
  0.1.0-alpha.9 or older, without an error. Before an update of a game that saves
  packed data, read `npx bloodmoon docs flamework-order`.
- Flamework 2 and other transformers are not supported, except
  `rbxts-transform-debug` and `rbxts-transform-env`.

## React

- Needs `"jsx": "react"`, `"jsxFactory": "React.createElement"` and
  `"jsxFragmentFactory": "React.Fragment"`. `"react-jsx"` does not work.
- Import React in every `.tsx` file: `import React from "@rbxts/react"`.
- Elements are Roblox classes in lower case. Events go into `Event`, and changes
  of a property into `Change`:

```tsx
import React, { useState } from "@rbxts/react";

export function Counter() {
  const [clicks, setClicks] = useState(0);
  return (
    <textbutton
      Text={`Clicked ${clicks} times`}
      Size={UDim2.fromOffset(240, 60)}
      Event={{ Activated: () => setClicks(clicks + 1) }}
    />
  );
}
```

- `default.project.json` has to send `node_modules/@rbxts-js` too. Without it,
  the game waits forever.
- Render from a client script: `createRoot(playerGui).render(<App />)`, with
  `createRoot` from `@rbxts/react-roblox` and the `PlayerGui` of
  `Players.LocalPlayer`.

## Move a game from roblox-ts

Only when asked, and on a branch of its own.

1. `npm install --save-dev bloodmoon`, and keep roblox-ts installed.
2. Build with the options that `rbxtsc` had: `npx rbxtsc --type game` becomes
   `npx bloodmoon --type game`. The code does not change.
3. Compare with `roblox-ts@next`, not with 3.0.0: delete `out`, run `npx rbxtsc`,
   rename `out` to `out-rbxtsc`, run `npx bloodmoon`, then
   `diff -rq out-rbxtsc out`.
4. Write `bloodmoon` for `rbxtsc` in the scripts of `package.json` and in CI.

Some differences are expected: `npx bloodmoon docs from-roblox-ts` lists them.
Report any other in a `.luau` file to the person before you go on.

## More

```sh
npx bloodmoon docs                  # the list of pages
npx bloodmoon docs errors           # one page, as Markdown when piped
npx bloodmoon docs search "watch"   # search all pages
npx bloodmoon docs TS2322           # an error code, a lint rule or an option
npx bloodmoon docs skill            # this file, for the installed version
```

The pages are those of the installed version. Before 0.1.0-alpha.8 there is no
`docs`: read https://bloodmoon-rbx.dev/llms.txt instead.

## Rules

- Never edit `out/` or `include/`. The build overwrites them, and removes what
  does not come from `src/`. Change the TypeScript, or put Luau files into
  `src/` with a `.d.ts` file beside them.
- Never run `rbxtsc` and `bloodmoon` into the same `out/` side by side.
- Do not turn off a lint rule, loosen `tsconfig.json` or cast to `any` to get rid
  of an error.
- Unless asked, do not start `-w` or `serve`, install or update packages, format
  or `--fix` files that you did not change, or publish anything.
- Before you finish: build, lint and run the tests that reach your change, and
  report what they said.
