# `@bloodmoon/sugar`: design

Status: proposed. Nothing here is implemented. Work starts once Bloodmoon compiles roblox-ts's
own test suite as roblox-ts does.

`@bloodmoon/sugar` is an optional package on top of `@rbxts`. It adds macros: calls that
Bloodmoon turns into plain Luau while it compiles. Everything stays valid TypeScript, so VS
Code, ESLint and Prettier work as they are.

```ts
import { $match } from "@bloodmoon/sugar";

const speed = $match(state, { idle: 0, walk: 16, run: 24 });
```

## What it must not change

- **`@rbxts` stays the base.** The package adds to its types and replaces none, so React, `t`,
  Flamework and every other `@rbxts` package keep working.
- **A program that does not use it compiles as before**, byte for byte the same as with
  roblox-ts. The fixtures and roblox-ts's suite keep checking that.
- **No new syntax.** `v1 + v2` on two `Vector3`s stays an error. Our checker could accept it, but
  every editor would underline it, and we would have to maintain a language server.

## Rules for a macro

1. **It is valid TypeScript, and its types carry its rules.** A missing case is a type error, so
   the editor shows it before Bloodmoon runs.
2. **It costs nothing at run time.** It leaves no import, no helper module and no table that
   the source did not ask for. The package holds only declarations.
3. **Its Luau is what a person would write.** If the output needs explaining, the macro is wrong.
4. **It has a plain twin:** the same program without the macro, in ordinary TypeScript, which
   must compile to the same Luau. That defines what the macro means, and tests it (see
   [Tests](#tests)). `$native` is the one exception, since TypeScript cannot say it.
5. **It refuses rather than guesses.** A form it does not support is a located error.
6. **It does not repeat what roblox-ts has**, such as `$range`, `$tuple` or `@rbxts/services`.

## What real code needs

The first draft guessed at five macros. We then counted patterns in a game of 1,005 TypeScript
files and 88,000 lines, first written for roblox-ts and Flamework, and in a framework of 155 files
and 21,000 lines. The counts come from text searches, so they are approximate.

| Idea | In the game | In the framework | Verdict |
|---|---|---|---|
| `$match` | 122 tests of a tag with `===`, 24 `switch` | 165 tests, 17 `switch` | Keep |
| `$native` | never compiled natively | never | Set aside |
| `$defer` | no `finally`, one `try` | 4 `finally` | Set aside |
| `$dbg` | no line starting with `print` or `warn` | not counted | Set aside |
| Array methods | 11 `reduce`, against 374 `map` or `filter` | not counted | Set aside |

Two other findings matter more than any macro:

- **Build time.** That game took 42 seconds to compile with roblox-ts and Flamework, on every edit.
  Nearly half came from Flamework, which makes roblox-ts check the whole program twice.
- **Luau traps.** The framework had to add its own compile errors for `LuaTuple` values used as if
  they were one value, and for `pairs` on arrays.

The code was also written by AI agents. They know TypeScript and not our macros, so a new
spelling saves them little, while a clear error stops a bug. Hence the order: errors first.

## Checks for the Luau traps

`bloodmoon build --strict` refuses two things that roblox-ts compiles and that rarely do what was meant:

| Refused | Why |
|---|---|
| A `LuaTuple` as a condition, compared, or kept in one variable | It holds several values, so as a condition it is always true. The error suggests `[0]` or destructuring |
| `pairs` or `ipairs` on an `Array` | The keys start at 1, while the array's indexes start at 0 |

Each error says what to write instead. Without the option nothing changes: roblox-ts leaves both to an
ESLint plugin. They need no package.

The framework also refuses `0`, `NaN` and `""` as conditions. That is a matter of style here, because
roblox-ts already treats them as false, as JavaScript does.

## The first version

The Luau below is what roblox-ts 3.0.0-dev-d850993 made of the plain twins, with temporaries
renamed as a macro would name them. `$native`, below, was written by hand and run in Lune. The
declarations were checked with TypeScript 5.9.3.

### `$match`: one value for each case

```ts
const speed = $match(state, { idle: 0, walk: 16, run: 24 });
```
```lua
local speed = if state == "idle" then 0 elseif state == "walk" then 16 elseif state == "run" then 24 else error(`$match: no case for {state}`)
```

With the name of a tag, each case is a function that receives the narrowed value:

```ts
const area = $match(shape, "kind", {
	circle: s => math.pi * s.r ** 2,
	box: s => s.w * s.h,
});
```
```lua
local area = if shape.kind == "circle" then math.pi * shape.r ^ 2 elseif shape.kind == "box" then shape.w * shape.h else error(`$match: no case for {shape.kind}`)
```

- Every case must be there, unless `_` gives a default. A `string` or `number` that is not a union
  of literals always needs `_`.
- The value is worked out once. Only the chosen case is, unlike in an ordinary object literal.
- One function for several cases is not supported yet. The game's `switch` statements do that often,
  so those stay a `switch`.
- The final `error` stays even when the types say it cannot happen: a value that came through a
  `RemoteEvent` can be anything. With `_` there is no `error`.
- The cases must be written in place, as an object literal without spreads or computed keys other
  than enum members. In the tagged form, each must be a function written in place, whose
  `return`, if it has a body, comes last. Anything else is refused.
- As a statement, the tagged form becomes an `if` statement.
- Keys are strings and numbers. For a Roblox enum, match its name:
  `$match(input.KeyCode.Name, { E: "use", F: "drop", _: undefined })`. A tag that is `true` or
  `false` is not supported: `if` already reads well.

## Set aside

Designed and checked, but not justified by the code we counted. They can come back if a program needs
them. The rest of this document still says how they would work.

### `$defer`: clean up on the way out

```ts
function load(name: string) {
	const file = open(name);
	$defer(() => file.close());
	if (name === "") return undefined;
	return file.read();
}
```

The twin puts the rest of the block in `try`, and the function in `finally`:

```lua
local function load(name)
	local file = open(name)
	local _exitType, _returns = TS.try(function()
		if name == "" then
			return TS.TRY_RETURN, table.pack(nil)
		end
		return TS.TRY_RETURN, table.pack(file:read())
	end, nil, function()
		file:close()
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
```

- It runs at the end of the **block** it stands in, as `finally` does: on `return`, `break`,
  `continue` and errors. In a loop that is once per turn.
- Several run in reverse order, the last one first.
- It is refused where it would run at once or never: alone under an `if` without braces, last
  in its block, and at the top of a module, whose exports cannot sit inside a `try`.
- It costs what `try` costs: a closure and a packed result per call. The documentation must say
  so, since it does not belong in code that runs every frame.

### `$native`: compile one function to machine code

```ts
const integrate = $native((position: Vector3, speed: Vector3, dt: number) => position.add(speed.mul(dt)));
```
```lua
local integrate = @native function(position: Vector3, speed: Vector3, dt: number)
	return position + speed * dt
end
```

- Roblox's documentation advises annotating parameters, `Vector3` above all, because native code
  is slower when it guesses a type wrong. Bloodmoon knows the types, so it writes the ones that
  help: `Vector3`, `number`, `boolean`, `string` and `buffer`. A parameter that can be `undefined`
  gets none.
- The argument must be a function written in place.
- Roblox compiles natively in server scripts. Elsewhere the function runs as usual.
- Methods are left for later. roblox-ts already turns `//!native` into `--!native` for whole files.

### `$dbg`: print a value where it stands

```ts
const damage = $dbg(base + 1) * 2;
```
```lua
local _value = base + 1
print("[src/combat.ts:12] base + 1 =", _value)
local damage = _value * 2
```

It gives its argument back, so it can be added and removed without moving code.
`bloodmoon build --no-dbg` refuses a program that still has one, for CI.

### Array methods

`sum`, `groupBy`, `partition`, `minBy` and `maxBy`, on `Array` and `ReadonlyArray`. Each becomes a
loop in place:

```ts
const teams = players.groupBy(p => p.team);
```
```lua
local _result = {}
for _, p in players do
	local _key = p.team
	local _group = _result[_key]
	if _group == nil then
		_group = {}
		_result[_key] = _group
	end
	table.insert(_group, p)
end
local teams = _result
```

- `sum` of nothing is `0`. `minBy` and `maxBy` of nothing are `undefined`, and the first wins a tie.
- `sum` exists only on arrays of numbers: `["a"].sum()` is a type error.
- `groupBy` gives a `Map` and `partition` a pair of arrays, in the original order.
- An arrow function that is one expression goes straight into the loop. Any other function is
  called, as in roblox-ts's `map`.
- They have no `$`, like the array methods roblox-ts already turns into loops. If `@rbxts` ever
  declares one of these names, its version wins and ours goes.

## Declarations

These cover the macros set aside too.

```ts
type Key = string | number;
type Open<V> = string extends V ? true : number extends V ? true : false;
type Cases<V extends Key, R> = Open<V> extends true
	? { readonly [K in V]?: R } & { readonly _: R }
	: { readonly [K in V]: R } | ({ readonly [K in V]?: R } & { readonly _: R });

export declare function $match<V extends Key, R>(value: V, cases: Cases<V, R>): R;
export declare function $match<
	T,
	D extends keyof T,
	A extends { readonly [K in T[D] & Key]: (value: Extract<T, Record<D, K>>) => unknown },
>(value: T, tag: D, cases: A): ReturnType<A[keyof A & (T[D] & Key)]>;

export declare function $defer(cleanup: () => void): void;
export declare function $native<F extends Callback>(fn: F): F;
export declare function $dbg<T>(value: T): T;

declare global {
	interface ReadonlyArray<T> {
		sum(this: ReadonlyArray<number>): number;
		groupBy<K extends defined>(this: ReadonlyArray<T>, key: (value: T, index: number) => K): Map<K, Array<T>>;
		partition(this: ReadonlyArray<T>, test: (value: T, index: number) => boolean): [Array<T>, Array<T>];
		minBy(this: ReadonlyArray<T>, score: (value: T) => number): T | undefined;
		maxBy(this: ReadonlyArray<T>, score: (value: T) => number): T | undefined;
	}
}
```

`_` in the tagged form is not in these types yet.

## In the compiler

- **Setup.** Install the package and add `node_modules/@bloodmoon` to `typeRoots`, as for any other
  scope. The array methods are then known everywhere, unless `types` limits what is loaded.
- **Recognizing a macro.** By its declaration, never by its name: the function must be declared
  by the package `@bloodmoon/sugar`. A program's own `$match` is an ordinary function.
- **Lowering.** A new `lower/sugar.blood`, called where roblox-ts's macros are. Types are known by
  then, errors point at the source, and nothing is checked twice. `l.plan` and `l.settle` already
  keep operands in order. `$defer` hands the rest of its block to `lower/try.blood`. `$native`
  needs one new thing: attributes and parameter types on `luau.Func`.
- **Imports.** An import that names only macros leaves nothing in the Luau, so the Rojo project
  does not need the package. Using a macro as a value (`const m = $match`) is refused.
- **Flamework** goes first, as today. It rewrites the TypeScript, and macros are lowered from
  the result.
- **Versions.** The macros live in the compiler, the declarations in the package. Bloodmoon refuses
  a macro it does not know and says which version has it.

## Libraries

Source that uses these macros compiles only with Bloodmoon. A published package holds Luau and
declarations, so roblox-ts projects can use it, provided that the array methods and macros
do not appear in its declarations. Bloodmoon should check that when it builds a package.

## Tests

- `golden/sugar/NAME.ts` uses the macros and `NAME.plain.ts` is its twin. roblox-ts compiles the
  twin, and Bloodmoon must make the same Luau from both, apart from the names of temporaries. So
  roblox-ts still decides what is right.
- `golden/run.mjs` runs both and compares what they print, `$native` included.
- `golden/sugar/refused/` holds the forms that must be errors, with who reports each: the types
  or Bloodmoon.
- A fixture that has the package installed and does not use it must not change.

## Left out

| Idea | Why |
|---|---|
| Operators on `Vector3` and `CFrame` | Not valid TypeScript. `.add` and `.mul` already become `+` and `*` |
| `using` declarations instead of `$defer` | Standard TypeScript, but it needs `Symbol.dispose` on the object, which Roblox's do not have, and `@rbxts` declares no `Disposable` |
| `$service("Players")` | `@rbxts/services` does it |
| `$try` for `pcall` | `const [ok, value] = pcall(…)` already works |

Candidates for later: chains of `filter`, `map` and `sum` as a single loop; typed records in a
`buffer`, for networking; values fixed when compiling, with the dead branches removed.

## Order of work

1. `--strict` and its two checks.
2. The package, recognizing macros and removing their imports, with `$match`.

## Settled

- **`$match` keeps its final `error`.** Without it, a bad value from the network would silently take the
  last case.
- **`$defer`, if it comes back, runs at the end of the block**, as in Swift and Zig, because its twin is then an
  ordinary `finally`.

## Still open

The npm scope `@bloodmoon` has not been checked or reserved.
