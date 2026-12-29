# Changelog

## Unreleased

<!-- Write nothing new here: it goes into a file of its own, release/changes/NAME.md. Only pull requests from before that folder still have a line here. -->

### New

- A build warns if a package needs another scope in the game and your Rojo project leaves it out, such as `@rbxts-js` for `@rbxts/react`. Until now, the build
  said nothing and the game waited in Roblox forever. The warning gives the line to add.
- `bloodmoon/no-server-only` also reports a data store or a memory store that a script of the player opens, as `DataStoreService.GetDataStore("Saves")`
  does. Roblox only lets the server use them.

### Changed

- **A map, a set or a list that hides in another type can't be spread into an object any more.** `{ ...scores }` was an error for a `Map`, but
  not for `T extends Map<string, number>`, `{ kind: string } & Map<string, number>` or an interface that extends a `Map`. Then every entry
  became a field of the object, where JavaScript gives none of them. The same goes for `<Frame {...props} />`. The type alone decides, also
  where the value never is a map. If it can also be a plain object, test which one it is before you spread it. If you know that it is one, say
  so with a cast: `{ ...(value as Options) }`.
- **`bloodmoon test` runs a test file on the side it belongs to**: as the server in `ServerScriptService` and `ServerStorage`, as a player in
  `StarterPlayer`, `StarterGui` and `ReplicatedFirst`. All ran as both at once. A passing test of the player's code can fail now, for example when that
  code uses a data store or reads `ServerStorage`. That is right: it passed here and failed in the game. A test of a player also has
  `Players.LocalPlayer` now. Remotes still work in both directions, and tests in `ReplicatedStorage` run as before. To choose the side yourself, write
  `// @test-side client`, `server` or `both` in the first line. [What each side has](https://bloodmoon-rbx.dev/docs/integrations/tests/#server-or-player).

### Fixed

#### Loops and `switch`

#### Functions and classes

- `super.method()` in a static field or a `static` block, as in `class B extends A { static start = super.read(); }`, gives the method the class as its
  `this`. It got nothing, and stopped with `attempt to index nil` where it uses `this`, as with roblox-ts.
- **A function in the default of a parameter finds the parameters after it, also those of a pattern or a `...rest`**, as in
  `function hit(read = () => damage, { damage } = { damage: 7 })`. There `read()` gave `undefined`, without an error and as with roblox-ts.
- A function that gives an interface built on `LuaTuple` returns all its values, also when that interface comes from a package or is
  only named as the type that the function gives. `[...f]` of a function that goes over such rows keeps all of each row.

#### `try`, promises and generators

- **The defaults and patterns of a generator's parameters run at the call.** With `function* loot(id = ++rolls)`, `loot()` counted only at the first
  `next()`, without an error and as with roblox-ts, so what had changed until then went into it.
- `f(yield x)` and `[yield x]` pass on one value. In a generator that a `for...of` goes through, they passed on two: the second was the
  result of the step before.

#### Lists, maps, sets and texts

- A value in a template that begins with a new list or set, as in `` `${new Set<number>() !== undefined}` ``, no longer makes a file that Luau does not
  load, as with roblox-ts.
- **`[...pairs(map)]` gives the pairs of the map.** It stopped the game with an error, as with roblox-ts, and so did a loop into a variable of before,
  `for (pair of pairs(map))`. It still does for `const each = pairs(map)` and then `[...each]`: write `pairs(map)` where you go over it.
  A function that a call of yours gives now gets the arguments of the `for` in a spread too, as it did in `for (const x of make())`.
- **`list.sort(before)` keeps the order of equal items, as in JavaScript, so a saved ranking or a prize by place can come out in another order once.**
  Sort players by name and then by points, and those with the same points stay in order of their names. They came out in any order, as with roblox-ts.
  A function that contradicts itself no longer stops the game, and the function may wait. It is also faster: 1,000 objects by a field take 0.28 ms
  instead of 0.53. That was measured in Lune, not in Roblox. `sort()` without a function is as it was. So is every `sort` in `ReplicatedFirst`, in a
  package in a game with an older runtime library, and in a project whose Rojo file has no place for `include/`.
- Whether `{ ...value }` was refused for a value that is an object or a `Map`, `Options | Map<string, number>`, could depend on how many cores the
  build used. It is always refused now.

#### The library `bloodmoon`

- **`is` gives the right answer for a union of objects of which one has the key `1` and another the key `"1"`.** For
  `is<{ "1": "a"; z: "y" } | { 1: "b"; z: "x" }>` it could say no to `{ 1: "b", z: "x" }`.
- `is` takes a limit that no number reaches, as in `Between<number, 0, 1e999>`. The game stopped at the first call.
- `is` checks everything that a type of two kinds of number asks for. `is<u8 & f32>(1.5)` said yes, and `is<f32 & u8>(1.5)` no.

#### Names

- `text[key]` with a key that can be a text, such as a `${number}`, called your own `tonumber` where a file has a variable of that name. It gave `undefined`
  or stopped with an error, as with roblox-ts.

#### Types and errors

- A class that extends itself through its constructor, `declare const M: new <S>() => S & { z: 1 }` with `class D extends M<D> {}`, no longer ends the
  compiler with a stack overflow. It is an error at the class, TS2310, as in TypeScript. In the `.d.ts` file of a package nobody sees that error,
  and the project builds now.
- An interface that extends its own type parameter and gets itself there, `interface C<S extends object> extends S {}` with `interface D extends C<D>`, no
  longer ends the compiler with a stack overflow. In your own files TypeScript refuses the first line; in the `.d.ts` file of a package nobody
  sees it, and the project builds now. All versions so far have this fault.
- **What `make<string>` gives has the fixed order of TypeScript 7.1 too, where `make` is one of several functions.** It goes by where the type
  of each function is declared. Ours could differ where these types share a signature, through a common base or an alias as in
  `Fn & { kind: "walk" }`, in error messages, in `.d.ts` files and in what Flamework writes. A guard accepts the same as before. If your game
  packs data of such a type, that list can move, and the build warns of it. The error TS2635 also names the member that TypeScript names.
- `yield*`, `for…of` and `[...x]` over an instance of a subclass give the subclass where the iterator of its base class gives `this`:
  with `*[Symbol.iterator](): Generator<this, void, undefined>` in `Team`, `yield* red` gives a `Red`, not a `Team`, so that `m.color` is no error.
- A variable that `declare global` declares in one file and another file assigns no longer keeps your program from building: `const known = level !== undefined`
  still tells what `level` is, as in TypeScript, which looks for what assigns it in the file that declares it. A build after an edit now says the same as a
  whole one there. The value can be another by then: see `not-its-type` in `docs/differences.md`.
- `const known = level !== undefined` no longer tells what `level` is where it is a `var`, or declared in a `.d.ts` file without an import or export:
  TypeScript refuses `known ? level + 1 : 0` there, and so does Bloodmoon.
- **"Excessive complexity comparing types" (TS2859) no longer comes too early.** Comparisons of another kind counted towards the limit too, which
  TypeScript counts apart. Where the error does come, it is told once at each place, not once for each pair of types.

#### Builds, `--watch` and the command line

- In a folder without a `tsconfig.json`, the error says where to start.
- A place file, such as `map.rbxl`, as the `$path` of a Rojo project was refused without a word on what to do. The error now says how to save the part that you need as a
  model.

#### `bloodmoon test`

#### The linter and the editor

- `roblox-ts/misleading-lua-tuple-checks` no longer reports a type of your own called `LuaTuple` that is one value in Luau, such as
  `type LuaTuple<T> = { first: T }`. eslint-plugin-roblox-ts does.
- `bloodmoon/no-server-only`, `bloodmoon/no-missing-wait`, `bloodmoon/no-uncleared-player-map` and `bloodmoon/no-stale-character` no longer count `*.spec.ts` and
  `*.test.ts` among the files of the game. A spec that imported a module of the player could hide what is wrong in it. Nothing is said of the spec
  itself either.

### Faster

- A full build does about 3 % less work in our five test games. What it writes is the same.
- A test against any class of Roblox, such as `x.IsA(name as keyof Instances)`, takes far less time to check. After it, each of the
  hundreds of classes was compared with most of the others.
- **A name that does not exist in `IsA` of an `EnumItem` is an error at once everywhere**, in a callback too: `items.filter((x) => x.IsA("Nope"))` over a
  list of `EnumItem`. The build did not end within ten minutes.
- **A `try` takes about half the time when nothing goes wrong in it:** 0.18 µs instead of 0.34, and 0.23 instead of 0.57 when it returns and has a
  `finally`. One that returns what a call gives takes about a quarter less where the type of that is `any`, `unknown` or a type parameter: 0.36 µs
  instead of 0.50. A `try` is a `pcall` now, with the code of `catch` and `finally` after it as it stands. What it does is the same, but for one
  thing that shows in logs: a text that is thrown in a `catch`, or that goes on after a `finally`, no longer has its place in front of it twice.

## 0.1.0-alpha.11

Bloodmoon has a library of its own, and `bloodmoon tree` gives your map types. Many places where the game did something else than your TypeScript
says are fixed.

### Before you update

**You change no settings.** If you come from 0.1.0-alpha.9 or older, read "Before you update" of 0.1.0-alpha.10 first.

**See what changes in your game.** Copy the `out/` folder of the game as you published it, and build over it:

```sh
cp -r out out-old
npx bloodmoon
diff -r out-old out
```

On Windows, use Git Bash.

**A few things are an error now, because their Luau was wrong before.** The build says where:

- A variable named like a global of Luau, such as `type`, in a loop that counts. Give it another name.
- `list.push as unknown`, a method that you take behind a cast and do not call. Write a function: `(n: number) => list.push(n)`.
- `x.size()` where `x` is a list or an object with a `size` of its own. Test first which of the two it is.
- More than 200 local variables at once. Such a file did not load in the game.

**If your game packs data with Flamework**, a few lists can change their order once more, also when you come from 0.1.0-alpha.10. It concerns types that
you take from a spread or a rest of a union of objects:

```ts
const packed = { ...data }; // data: Coins | Item
const saves = createBinarySerializer<typeof packed>();
```

Build over the old `out/`, as above: Bloodmoon warns of such a list, with both orders. If you see one, follow the steps on
[Order of Flamework lists](https://bloodmoon-rbx.dev/docs/flamework-order/) before you publish.

**If you wrote `list[i + 1]` for a list whose type is an `Omit` or a `Pick` of an array, take the `+ 1` out.** 0.1.0-alpha.10 did not get all of these
types right, such as `Omit<number[], "join">`; now they are. `diff` shows the index of such a list one higher than before. If your game saved a list that
such code wrote to, its values can stand one place too low: look at an old save.

### New

- **Bloodmoon has a library of its own**, in the package `bloodmoon` that you have already. Import what you need; the game gets only the functions that
  it uses. The library is new: its names and calls can still change in a later version. [How to use it](https://bloodmoon-rbx.dev/docs/library/).
- **`bloodmoon/maths/random`** has streams of random numbers that do not disturb each other and give the same draws for the same seed. A stream has
  numbers, chances, weighted picks, bags, bad luck protection, places and noise. The draws are not made for secrets: draw what matters on the server, and
  never send its seed.

  ```ts
  import { stream } from "bloodmoon/maths/random";

  const loot = stream(worldSeed, "loot");
  if (loot.chance(0.25)) dropCoins(loot.integer(5, 10));
  ```
- **`is<T>(value)` from `bloodmoon` checks a value against a type**, such as what a player sent. `u8`, `Between<u8, 1, 100>`, `Max<string, 20>` and others
  say more than `number` or `string`, and `is` checks that too. Fields that the type does not have are allowed. A `number` may not be `NaN` or infinite,
  unless the type says `AnyNumber`. What cannot be checked, such as a function or an object of a class, is an error at the build.

  ```ts
  import { is, type Between, type u8 } from "bloodmoon";

  if (is<{ volume: Between<u8, 0, 100> }>(value)) setVolume(value.volume);
  ```
- **`bloodmoon/maths`** has `roundTo`, `moveTowards`, and `damp`, a smoothing that looks the same at every frame rate.

  ```ts
  import { damp } from "bloodmoon/maths";

  // Each frame: in 0.2 seconds, half of the way that is left.
  height = damp(height, 20, 0.2, dt);
  ```
- **`bloodmoon/maths/spline`** makes curves that you move along at an even speed. Each kind has its own path: `catmullRom` from
  `bloodmoon/maths/spline/catmull-rom` goes through all points, `rounded` from `…/rounded` makes round corners, and `bezier` from `…/bezier` takes
  handles. Where a curve crosses itself, `nearest` can jump to the other branch; `nearestAround` only looks near a place that you know.

  ```ts
  import { catmullRom } from "bloodmoon/maths/spline/catmull-rom";

  const track = catmullRom(points, { closed: true });
  cart.CFrame = track.cframeAt(studs);
  ```
- **`match` from `bloodmoon` chooses a value by cases** and becomes a plain `if`. A missing case is a type error. The cases have to be
  written in the call, at most 400 of them. When the value can be `undefined`, any string or any number, it needs a case `_` for all others.

  ```ts
  import { match } from "bloodmoon";

  const speed = match(state, { idle: 0, walk: 16, run: 24 });
  ```
- **`bloodmoon tree` writes the types of the instances in your game** to `src/tree.d.ts`, from the files of your Rojo project.
  `Workspace.Map.Shop.Counter` then has a type, and so has `Workspace.Map.WaitForChild("Shop")`. Commit the file, and run the command again when
  the map changes. `--check` tells your continuous integration when it is out of date, and `--place map.rbxl` adds what only a place file has.
  It reads only what the types need of that file, so an old place file with values that Bloodmoon cannot read works too.
  `bloodmoon serve` and `bloodmoon -w --serve` do it for you once the file is there. They read the options from `"tree": { "place": "map.rbxl" }` in `bloodmoon.json`.
  Above 2,000 instances and groups the file only has the names that your code uses, and says so at its top.
  [How to use it](https://bloodmoon-rbx.dev/docs/commands/tree/).
- `bloodmoon lint` has four new rules, 146 in all:
  - `bloodmoon/no-server-only`, on as a warning: `ServerStorage` or `ServerScriptService` in a script of the player, which finds nothing in there.
  - `bloodmoon/no-method-cast`, on as a warning: a cast such as `{ buy: (n: number) => n } as unknown as Shop`, where `Shop` has `buy` as a method. In
    Luau `n` is then the object. Neither TypeScript nor the build tells you.
  - `bloodmoon/no-missing-wait`, on as a warning: `Workspace.Map.Shop` at the start of a script of the player, where the types from
    `bloodmoon tree` have `@streams` on `Shop`. It may not be there yet.
  - `bloodmoon/no-unknown-child`, on as a warning: `map.WaitForChild("Shpo")`, where the types from `bloodmoon tree` have a `Shop` there.
- `bloodmoon/no-miscompiled` also reports `list[0]` where `list` is an `ArrayLike`, and `list[i]` in a loop that begins at 0: in Luau the first element is
  `list[1]`. A `ReadonlyArray` is right. It is quiet about `list[1]` and `list[i + 1]`, where you may count from 1 already.
- **`bloodmoon test` runs the test classes of `@rbxts/lunit`**, of version 3 and 4. You need no runner: a file exports its class with `export =`.
  `@Retry` and `@Repeat` do not work yet. [How to write one](https://bloodmoon-rbx.dev/docs/integrations/tests/#lunit).

### Changed

- **A file with too many local variables is an error at the build.** Luau allows 200 at once in a function, and in a file outside its
  functions. With more, the file was built without a word and did not load in the game: `Out of local registers`. Now the error stands at the
  variable that is one too many. Move a part of the code into a function, a block `{ }` or another file. A file that loads builds as before.

### Fixed

#### Loops and `switch`

- **A counting loop sees every write to its variable**: behind a `!`, as in `for (let i = 0; i < 9; i++) { i! += 2; }`, behind a cast, and behind a
  `...` in a pattern. The loop went on from its own count as if nothing had been written, without an error and as with roblox-ts.
  `bloodmoon/no-miscompiled` no longer warns of it. In such a loop a variable named like a global of Luau, such as `type`, is refused now, as in
  every other loop. Give it another name.
- In `for (let i = 0; …)`, a second `i` inside the body, as in `if (…) { const i = "text"; continue; }`, no longer takes the place of the loop's own
  in the next turn. As with roblox-ts, the loop then stopped with an error or counted on from the wrong number.
  0.1.0-alpha.10 also has this with a `continue` in a `switch`, which was right in 0.1.0-alpha.9.
- **The cases of a `switch` see what the others declare.** A function, a class or an `enum` of one `case` stopped another with an error. A `let` or a
  `const` with the name of what is switched over, or one that a function reads above its line, was taken for another variable without an error,
  as with roblox-ts. `bloodmoon/no-miscompiled` no longer says anything of it.
- **The field of a class that is made in a `for` keeps the variable of its turn.** In `for (let i = 0; i !== 3; i++)`, an object of a class with
  `n = i` made after the loop got what `i` was in the end, without an error and as with roblox-ts.
- **A spread in `$range`**, such as `for (const i of $range(...ends))` with `ends: [number, number]`, works. It stopped the compiler, and `$range(1, ...[9, 2])`
  lost its step.

#### Functions and classes

- **The fields of a class are set before the parameters of its constructor get their defaults**, as in JavaScript, in a class that extends nothing.
  With `const ids = [1, 2]` and `class Pair { a = ids.pop(); constructor(readonly b = ids.pop()) {} }`, `new Pair()` now has `a` 2 and `b` 1.
  It was the other way round, and roblox-ts has it so. You only see it where a default and a field both do something, such as
  taking from one list or counting up. Fields whose values use `this` still find what `constructor(private speed: number)` sets.
- **A function that gives several values could lose all but the first**, when its type is an interface of a package that extends `LuaTuple`, such as
  `interface Row extends LuaTuple<[number, string]> {}`. `const row = read()` kept the first value in place of a table of both, without an error.
  The same could happen with such an interface in another file of your game, when the build used several cores.

#### `try`, promises and generators

- **The list of a `Promise.all` keeps its length** when a promise in the middle gives `undefined`. `size()` could end there; now it is always the number of
  promises. Nothing else of `Promise.all` changes for a game.
- **`Promise.allSettled` no longer warns "Unhandled Promise rejection"** in the Output of your game when one of its promises fails, as you get that failure
  in the list. It is also done when the program adds to its list while it waits. It never was.

#### Lists, maps, sets and strings

- **`list[i]` is right for every type that is made from that of an array and keeps at least one member that only an array has.** 0.1.0-alpha.10
  fixed `Omit<number[], "push">`, but not `Omit<number[], "join">` or another type that lacks a member of `ReadonlyArray`: there `list[0]` was still
  `undefined`, without an error. **If you wrote `list[i + 1]` for such a list, take the `+ 1` out.** `for (const x of list)` and `[...list]` over one
  were refused, and now compile. `Pick<number[], number>` stays as it is, as an object with numbers for keys fits it too.
- **`{ ...value }` copies nothing when `value` has the type `unknown`, `any`, `object` or `{}` and is no object**, as in `{ ...(settings || {}) }` with
  `settings: unknown`. A number or `true` there stopped the game with an error, as with roblox-ts. The same in JSX, `<frame {...value} />`.
- `list[key]` finds the place that a string such as `"0"` names where the type of `key` hangs on a type parameter, as `keyof T` does, or is any string. It
  gave `undefined` in 0.1.0-alpha.10 alone, without an error. It is right as well in a function that has a variable called `tonumber`.
- **A method of a list, a map, a set or a string works behind a cast**, such as `(ages.get as (key: string) => number)("ada")`. It stopped the game with
  an error, as with roblox-ts, because Luau's tables have no `get`. Such a method that is taken and not called, `list.push as unknown`, was `nil`
  without a word. Now it doesn't build, as it never did without the cast.
  The methods of strings, which Luau has, can still be taken so.
- **`x.size()` where `x` is a list or an object with a `size` of its own** was the size of a list for both, without an error and as with
  roblox-ts. Luau needs another code for each, so it doesn't build now: test first which of the two it is.
- **`name[key()]()`, where `name` is a string, calls `key`**, and then the method that it names. It ran the first method that `key` may name, and never `key`. A list or a map
  has no such methods in Luau, so there it only builds when `key` has a single answer.
- **`(undefined as unknown as Named).a` no longer keeps its whole file from loading.** It was written as `nil.a`, which Luau can't read. The same with a number,
  a string, an index and a call.
- `assert(...values)` stops where the first of them is `0`, `NaN` or `""`, as `assert(value)` does.

#### Names

- **Two enums in two files that name each other failed when the game ran, or were refused**, by the order of the files and the number of cores:
  `enum A { X = 1, Y = B.X }` in one, `enum B { X = A.X }` in the other. `A.Y` was read from a `B` that nothing imported, and with `const enum`
  the build could stop with TS2474. `A.Y` is `1` now, always. Your editor can still show TS2474 there; it doesn't when both are a plain `enum`.
- **An enum member whose value is read from another file's enum when the game runs**, `enum A { Size = B.Size }` where `B.Size` is
  `"text".size()`, failed, since the import of `B` was missing.
- **The compiler crashed when an enum read a `const` that leads back to itself through another file.**
- A variable, function or loop variable of yours named as one that the compiler makes, such as `_exp`, `_continue` or `_fallthrough`, no longer
  stands in for it. As with roblox-ts, a `switch` then compared the wrong value or went on with the wrong case, without an error.

#### Types and errors

- **`if (value)` could take `0`, `NaN` and `""` for true** where the type of `value` is a type parameter whose bound names no property, such as
  `T extends Omit<{ id: number }, "id">` or `T extends Partial<U>`. The same goes for `!value`, `value || other` and `value ? a : b`.
- **The error for a name that you cannot use says which name it is, why, and what to do**: "Cannot use the name `next`, which the compiled Luau
  needs for itself. Give it another name." It was "Cannot use identifier reserved for compiler internal usage.", as with roblox-ts. The errors for
  Luau's keywords, for names with characters that Luau does not take, and for the members `new` and `__index` of a class do the same.
- An object to the right of `??` or `||` may hold more than you take out of it, where you assign to variables that exist:
  `({ n } = load() ?? { n: 1, more: 2 })`. It was refused with TS2353, and a function in it could be refused with TS7006.
- **What `{ ...value }`, `<Frame {...value} />` and `const { id, ...rest } = value` make of a union has the fixed order of TypeScript 7.1 too.**
  Where the members of the union are objects, their order could still hang on which type was read first, in error messages, in `.d.ts` files and in
  what Flamework writes for such a type. A guard accepts the same as before. If your game packs data of a type that you take from such a spread or
  rest, as with `typeof`, read "Games with Flamework that pack data" under 0.1.0-alpha.10: that list can move once more.
- **A conditional type on a function that is a type guard without saying so is right inside a generic function.** With `const is = (x: unknown) =>
  isT(x, y)`, where `y` is a `T`, `typeof is extends (x: unknown) => x is string ? 1 : 2` was the same for every `T`. Without an error, the Luau
  could be wrong. 0.1.0-alpha.10 still has this fault.

#### Builds, `--watch` and the command line

- **`bloodmoon FILE.ts` says what to type when the file imports another file of your project.** It compiles one file alone, which can only import
  packages, and only said that the module cannot be found. It now adds that `bloodmoon` without a file builds the whole project. `-p DIR` works
  with a file too, as the help says. It printed the help, and only `--project DIR` worked.
- **A build after an edit could leave old Luau in a file that you did not edit** when a `delete` whose value is kept, `const gone = delete object.key;`, came,
  went or changed and `object.key` was exported below it. With 0.1.0-alpha.10 and before, delete `out/` once after such an edit.
- **A build after an edit could miss an error in a file that you did not edit, or leave old Luau there that runs wrong**, when several things in the
  edited file had one name, such as a variable `x` of the file and a parameter or a local variable `x` of a function. An edit that began or ceased
  to assign the variable in a function, or to declare one of that name there, could go unseen. With 0.1.0-alpha.10 and before, delete `out/` once
  after such an edit.
- **With `noUnusedLocals`, a build after an edit could be wrong about a private member that only another file reads**, by `object["name"]`. When
  that file no longer read it, nothing said that it is unused now. And with Flamework, in watch mode or with `"incremental": true`, an edit of the
  class stopped the build with TS6133, though the other file still read it. Delete `out/` once to get out of that with an older version.
- **A build could fill the memory and never end**, where a list holds a function with a property, `step.order = 1`, and is used above that line, as in
  `[step].map(s => s())`. An object with a getter could do the same beside a type error. The build ends now. A function with a property still stops the
  script in Roblox, which has no such functions. 0.1.0-alpha.1 to 0.1.0-alpha.10 have this fault.

#### `bloodmoon test`

- **`FireServer` and `InvokeServer` give your server code a player**, `Player1`, who joins with the first call. It was `undefined`, so a
  handler that reads `player.UserId` failed. `Players.LocalPlayer` stays `undefined`.
- **A remote in `ServerStorage` or `ServerScriptService` no longer reaches the client**, as in the game. `FireServer` and `InvokeServer` on it are an
  error, and `FireClient` and `FireAllClients` print that nobody gets this. Put the remote in `ReplicatedStorage`.
- When code that an earlier test started throws during another one, the message names the test that started it.
- `bloodmoon test src/server/save.spec.ts` finds the file by the path that the report shows. It said that there are no spec files, as only the
  path in the output counted.
- `bloodmoon test -t NAME` warns when no test has that name. It ended as if all was well. It also no longer lists every file without such a test.
- **Packages that use `require("./module")` or `require("@self/module")` load**, such as `@rbxts/ripple`. Every test that imported one failed with
  "Attempted to call require with invalid argument(s)".
- An `exclude` in your `tsconfig.json` counts without an `include` too. Files that you had left out were compiled for the tests, and could stop them.
- `game.FindFirstChild("CoreGui")` finds it, setting `FontSize` sets `TextSize`, and `TextBox.IsFocused()` is `false`.

#### The linter and the editor

- `bloodmoon lint` did not end in a project whose interfaces fork and meet again over many levels.
- **Five rules of `roblox-ts/` no longer take something of your own for Roblox's**, only because it has the same name: `prefer-task-library` a
  function `wait`, `delay` or `spawn`, `no-array-pairs` a `pairs`, `prefer-get-players` an object `Players`, `no-object-math` a type
  `Vector3`, and `no-user-defined-lua-tuple` a `$tuple` or a `LuaTuple`. eslint-plugin-roblox-ts reports them.
- `roblox-ts/no-user-defined-lua-tuple` no longer reports `$tuple` where Roblox asks for one, as in
  `store.UpdateAsync(key, (old) => $tuple(next))`: there is nothing else to write.

### Faster

- A long list whose type you wrote down, such as `const all: Enemy[] = [new Bat(), new Wolf(), …]`, takes less time to check when each entry
  is of a class of its own.
- **A name that does not exist in `IsA` of an `EnumItem` is an error at once**, as it is for an `Instance` since 0.1.0-alpha.9. It took
  over a minute. In a callback, `items.filter((x) => x.IsA("Nope"))` over a list of `EnumItem`, the build can still take more than ten minutes. If one
  does not end, look for a name there that no enum has.
- A type guard that leaves some members of a large union with a literal in each, such as forty kinds of `{ kind: "..." }`, takes less
  time. With 300 functions that use one such guard, a build after an edit in their file took 59 ms instead of 449.
- **`map.size() > 0` no longer counts the map in your game.** Where you only ask whether a `Map` or a `Set` holds anything, `=== 0`, `> 0`,
  `>= 1`, `if (map.size())`, `!map.size()` and so on, Bloodmoon now writes `next(map)`, as for `isEmpty()`. In Lune the question took 39 ns
  instead of 6,054 with 1,000 entries, 33 instead of 79 with 10, and 35 instead of 20 with none. `bloodmoon/no-size-in-loop` is quiet about it.

## 0.1.0-alpha.10

Many places where the game did something else than your TypeScript says are fixed. The lists that Flamework makes from types now have a
fixed order, that of TypeScript 7.1.

### Before you update

**You change no settings.** `tsconfig.json` stays as it is, and `typescript@5.9` stays installed for the editor. 0.1.0-alpha.9 is the last version
that writes the same Luau as roblox-ts.

**See what changes in your game.** Copy the `out/` folder of the game as you published it, and build over it before you edit anything:

```sh
cp -r out out-old
npx bloodmoon
diff -r out-old out
```

On Windows, use Git Bash. `diff` shows every line of Luau that is different now. Two things ask something of you.

#### Lists whose type is made from that of an array

**If you wrote `list[i + 1]` because `list[i]` gave the wrong element, take the `+ 1` out.** This is so for a list whose type is an `Omit`, a `Pick` or
a mapped type of your own with `as` over an array or a tuple, such as `Omit<number[], "push">`, and for an interface that extends one. In what
`diff` shows, the index of such a list is one higher than before: `list[i + 2]` where you wrote `list[i + 1]`. Keep the `+ 1` if the type leaves
out a method that `ReadonlyArray` has, such as `Omit<number[], "join">`: that is still wrong.

If your game saved a list that such code wrote to, its values can stand one place too low. Look at an old save.

#### Games with Flamework that pack data

**Some lists that Flamework makes change their order once, with this update.** It matters if your game packs data, for example with
`@rbxts/flamework-binary-serializer` or `@rbxts/serio`: one side with the old order takes one field for another, often without an error.
`@flamework/networking` is not affected.

1. **Read the warnings of that build.** Bloodmoon warns of each list that moved, with the old order and the new one. It does not find every case. After
   your next edit, the warning is gone.
2. **Publish the server and the players' code from the same build.**
3. **Send no packed data between servers during this one update**, with `MessagingService` or a `MemoryStore`, or restart all servers with it. Old
   and new servers run side by side for a while.
4. **If your game saves packed data, read old saves in the old order first.** Say a save was packed as name, level, coins:

   ```ts
   // A tuple keeps the order in which you write it.
   const oldSaves = createBinarySerializer<[name: string, level: DataType.u8, coins: DataType.u32]>();
   const saves = createBinarySerializer<Save>();

   function read(stored: { version?: number; data: buffer }): Save {
   	if (stored.version === 2) return saves.deserialize(stored.data);
   	const [name, level, coins] = oldSaves.deserialize(stored.data);
   	return { name, level, coins };
   }
   ```

   Save `version: 2` beside the new data.
5. **Do not go back to an older version** once your game has saved data in the new order.

A list that your own code uses can move too: `Modding.inspect<Name[]>()` gives One, Three, Two for `"One" | "Two" | "Three"`. If your game shows such a
list or takes the first of it, write the array by hand: `const NAMES: Name[] = ["One", "Two", "Three"]`.

The [page about it](https://bloodmoon-rbx.dev/docs/flamework-order/) has every step, and saves with objects or choices in them.

#### Everything else

The other fixes ask nothing of you, unless your game counts on the wrong result. They stand under "Fixed". Two rare things are an error now, and the
build tells you where: `return await` of something that cannot be awaited, and `{ ...list, 0: x }` with a list as above.

**A test that passed can fail now**, where the game would have failed too: `bloodmoon test` keeps closer to Roblox's documentation.

### New

- **The extension for Visual Studio Code can fix a file when you save it**, with the fixes of `bloodmoon lint --fix` and before the formatting.
  It is off until you add `"source.fixAll.bloodmoon": "explicit"` to `editor.codeActionsOnSave` in your settings. If the fixes would break
  your build, the file stays as it is. For other editors, `bloodmoon lsp` has it as the code action `source.fixAll.bloodmoon`.
- `bloodmoon lint` has three new rules, 142 in all:
  - `@typescript-eslint/no-deprecated`, on as a warning: `player.LoadCharacter()`, or a function that you marked `@deprecated` yourself.
    `--fix` writes the new name of an enum item that Roblox renamed, such as `Exclude` for `Enum.RaycastFilterType.Blacklist`. `FilterType`,
    `FilterDescendantsInstances` and `AddToFilter` pass
    [until you say otherwise](https://github.com/Trio-Forge-Studio/bloodmoon/blob/main/docs/lint.md#typescript-eslintno-deprecated).
  - `bloodmoon/no-tree-walk-each-frame`, on as a warning: `GetDescendants()` or `FindFirstChild(name, true)` in every frame, also in the
    functions that the handler calls.
  - `bloodmoon/no-missed-players`, off until you name it: a handler of `Players.PlayerAdded`, where nothing does the same for the players who
    are there already.
- **`bloodmoon test --json`** prints the results as one JSON object, in the shape of Jest's, for tools that read those. The usual report then
  goes to stderr.
- **In GitHub Actions, failed tests show beside your code.** `bloodmoon test` marks the line of each failure in the pull request, by itself:
  there is no option to set. GitHub shows the first ten.
- **Tests can use data stores.** `DataStoreService` and `MemoryStoreService` now work in `bloodmoon test`, in memory and empty for each
  file, so you can test code that saves without Studio. They keep to Roblox's documentation: what cannot be stored is an error, `GetAsync` has
  its cache, requests have their limits. We could not compare them with Roblox's own.
- **More of Roblox's types work in `bloodmoon test`**: `RaycastParams`, `OverlapParams`, `BrickColor`, `PhysicalProperties`, `Ray`, `Region3`,
  `Region3int16`, `Vector2int16`, `Vector3int16`, `Faces` and `Axes`. A test that made one failed. `Raycast` itself is still not there: mock it.
- A test can read `Enabled` of a script, `InputSink` of an interface element, `Style` of a `TrussPart`, `FluidFidelity` of a `MeshPart` and `Value` of an
  `IntConstrainedValue`: the default, or what your project sets. Each of them stopped the test.
- Also in `bloodmoon test`: `Debris:AddItem`, `Instance.new("Accessory")`, `Enum.AnimationPriority`, and `Lighting.ClockTime` together with `TimeOfDay`.
  `game:BindToClose` takes your function and never calls it, so a module that saves when the server closes can be loaded.
- **`bloodmoon test --coverage`** says which lines your tests reach, and writes `coverage/lcov.info` for editors and services such as Codecov.
  A file that no test loads counts as 0 %.

### Changed

- **The members of a union, and the lists that Flamework makes of them, have a fixed order**: fields and strings by name, numbers by size. Before, an edit
  in another file could change it.
- Error messages and `.d.ts` files list the members of a union in the order of TypeScript 7. They mean the same.
- `return await x` in an `async` function without a written return type is an error, TS1058, if `x` can be something whose `then` takes no
  callback, such as `{ then(): void } | undefined`. TypeScript 5.9 says so too, so your editor shows it already. `await x` alone was an error before.

### Fixed

- **A `continue` in a `switch` goes on with the loop.** It only left the `switch`, without an error and as with roblox-ts, so the code behind the
  `switch` ran all the same. Where nothing stands behind it, the Luau is the same as before.
- **In a `switch`, the cases after `default` are reached.** With `default: return 2; case "y": return 3;`, `"y"` gave 2, without an error, as with
  roblox-ts: whatever stood after a `default` was dropped. Falling through into or out of such a `default` is right now too.
- **A function that you return inside a `try` reaches the caller.** After `try { return () => n; } catch { return () => -1; }` the caller got
  `nil`, without an error, as with roblox-ts. A function in parentheses, behind a cast or in an object came through before too.
- **`list[i]` is the right element where the type of `list` is made from that of an array**: an `Omit`, a `Pick` or a mapped type of your own
  with `as` over an array or a tuple, such as `Omit<number[], "push">`, and an interface that extends one. It read and wrote one place too
  low, without an error: `list[0]` was `undefined`. All versions since 0.1.0-alpha.1 have this. **If you wrote `list[i + 1]` to get the
  right one, take the `+ 1` out**, with the exception under "Before you update". A list that such code wrote to and that your game saved can have its values one place too low.
  `for (const x of list)` and `[...list]` over such a list were refused, and now compile. `{ ...list, 0: x }` is an error now, and so is
  `{ ...list, ...{ 0: x } }`: they put the `x` in the wrong place.
- **`Promise.all` takes values that are no promises**, as its type says and as in JavaScript: `Promise.all([load(), 5])`. It stopped with
  "Non-promise value passed into Promise.all". An `undefined` in the middle of the list is a value too. And a list that grows while you wait
  for it no longer keeps the promise from being done.
- **`typeIs`, `typeOf`, `classIs`, `identity` and `assert` work behind a cast and with `?.`**, such as `(typeIs as (v: unknown, name: string) => boolean)(1, "number")`.
  It stopped the game with an error, as with roblox-ts, because Luau has no `typeIs`. `(assert as (v: unknown) => void)(0)` let `0` through. The rule
  `bloodmoon/no-miscompiled` no longer warns of such a call.
- **A `continue` in a `do` with a test that does something**, such as `do { … } while (n++ < 3)`, makes that test. As with roblox-ts, Roblox did not
  load such a script, or the step was left out.
- **A line that begins with a parenthesis**, such as `(part as Door).open = true`, no longer gives a script that Roblox does not load. It did, as
  with roblox-ts, after a line that ends with `!list.isEmpty()` or `2 * list.indexOf(x)`, and after a `do … while (…)`.
- **A comment after a `return` in a `case` with braces, or after a `continue` at the end of a loop**, no longer gives a script that Roblox does not
  load. roblox-ts ended without an answer there.
- **A conditional type on a function without a written return type is right inside a generic function.** With `const get = () => y`,
  where `y` is a `T`, `typeof get extends () => string ? string : number` was `number` for every `T`. Without an error, two such strings
  were then added with `+` in place of `..`, which fails in the game. The same goes for a method that gives `this.y` and for `typeof C` of
  a class in such a function, and `Extract<typeof get, () => string>` could not be called. In an older version, write the return type:
  `const get = (): T => y`. That does not help with `typeof C`.
  0.1.0-alpha.3 to 0.1.0-alpha.9 have this fault.
- **A method without a written return type, in a generic class** such as `Held<T>`, could get the wrong type where a type is made from the methods
  of `Held<string>` and `Held<number>` together. A correct call was refused, or `if (x)` did not see that `x` was `0`. It hung on which file came first.
- `switch (x)` over a variable that a parameter's pattern makes, as in `([x]) => …`, keeps the value it began with when a `case` changes the variable,
  such as `case x++:`. It compared the new one, as with roblox-ts. So does a `switch` over what `catch (e)` is given.
- A function in the head of a `for` finds a variable that the head declares after it, and itself: `for (let f = () => i, i = 0; i < 2; i++)`.
  It found nothing, as with roblox-ts.
- `list["tag"]`, a name in brackets, is right for a list that has named fields too, such as a `number[] & { tag?: number }`. It stopped with
  `attempt to perform arithmetic (add) on string and number`, as with roblox-ts. `list.tag` was right.
- **A build after an edit could leave an old call in a file that you did not edit**, `each.onInit()` where `each:onInit()` is right.
  0.1.0-alpha.6 to 0.1.0-alpha.9 have this fault.
- **A build after an edit could leave old Luau in a file that you did not edit**, so that a test such as `if (g())` went wrong there. It took a
  variable at the top of a file whose type `g` tests, and an edit that added or changed an assignment to it in another function, such as
  `y = 2` in `set(): void`. 0.1.0-alpha.5 to 0.1.0-alpha.9 have this fault. The same happened to files
  that import an element from a `.tsx` file, after an edit there that gives `React`, or what `jsxFactory` names, another meaning.
  Three rarer edits did it too: of an assertion beside a comma, `const z = (check(x), 1)`; of a function whose name stands behind a blank that
  is not of ASCII, such as U+00A0; and of the types named in a function that is the default of a parameter.
  A build from nothing was always right.
- With Flamework, a build could keep guards that no longer fit after an update of the packages: when npm gave Flamework an `@rbxts/t` of its
  own, or another file began to hold the types of `@rbxts/t`. Now it makes the files again. With an older version, delete `out/` once.
- With Flamework, the first build after one that wrote new identifiers did its work again though nothing had changed. The files it made were right.
- `x++` on the variable of a `for…of`, in a function inside the loop, is no longer refused with TS2454.
- `"ignoreDeprecations": "6.0"` in `tsconfig.json` is no longer refused with TS5103. An editor with TypeScript 6 or later asks you to write it.
- With `"declaration": true`, an `import Id = T.Id` for a namespace that contains only types and is not exported no longer leaves a name in
  the `.d.ts` file that it does not declare.
- With `declaration`, a package's `.d.ts` file could fail to load or say another type where an exported function has an inferred type with
  `infer ... extends`: `() => infer R extends string ? R : never` lacked its parentheses, and `infer R extends keyof T` could name a `T` that
  is not there. Build such a package again to get the right file.
- **The editor says when your `bloodmoon.json` has an error.** The linter finds nothing then, and only a short message said why, so a game could
  look clean. Now the error is in the Problems view, at that file, until you fix it.
- An error about a section in `bloodmoon.json` has its line and column, also on the command line, and says where an option belongs: `"rules"` goes in
  `"lint"`, `"singleQuote"` in `"format"`.
- **`bloodmoon test` keeps closer to Roblox's documentation.** We read our stand-ins against it, line by line. A test that passed can fail now
  where the game would have failed too:
  - A client gets `nil` for an instance in `ServerStorage` or `ServerScriptService`, and an `UnreliableRemoteEvent` drops more than 1000 bytes.
  - `RunService:BindToRenderStep` wants `Enum.RenderPriority.Camera.Value`: without `.Value` it is an error. So is `FindFirstDescendant`, which Roblox
    has disabled, and setting `Debris.MaxItems`.
  - Moving something inside a folder no longer fires `DescendantRemoving` and `DescendantAdded` on that folder.
  - `PivotTo` on a part moves the parts inside it, and only fires `Changed` for `CFrame`. A `PrimaryPart` outside of its model becomes `nil`.
  - `PlayerRemoving` also gives the `Enum.PlayerExitReason`, `Health` goes down with `MaxHealth`, setting `Rotation` turns the part, and `LightingChanged` fires.
  - `Font` and `FontFace` of a text follow each other, and `Font.fromEnum` works.
  - `CollectionService:GetTagged` could keep an instance that lost its tag, and an instance that you destroyed could get a parent again.
- **`bloodmoon pack` puts a part where its `Position` says.** Studio reads only the `CFrame` of a part from a file, so a part with a
  `Position` or an `Orientation` in the project stood at the origin, as it does with `rojo build`. Now it gets the `CFrame` that they
  mean, and so does an attachment. `serve` was right before.
- **The same for every other property that a script can set and no file has.** `"Enabled": false` on a script in the project still
  let it run in a place from `bloodmoon pack`: now it is `Disabled`. `ClockTime` is written as the `TimeOfDay`. Also `Rotation`, the axes of an attachment,
  `WorldPivot`, `AssemblyLinearVelocity`, `Health`, `InputSink`, the `ColorMap` of a decal, and old names such as `TextColor`. For one
  that no file keeps, such as the `CameraOffset` of a `Humanoid`, `pack` prints a warning.
- A `.meta.json` beside a model can change its `Position`, `BrickColor` and others that a model has under another name. The model's own value stayed.
- The same in `bloodmoon test`: a test can read the `CFrame` or the `Position` of a part whose `Position` the project sets. It was an error.
- The Studio plugin no longer shows `HttpError: ConnectionClosed` in the Output when you stop `bloodmoon serve`.
- A `ClockTime` that you remove from the project while `bloodmoon serve` runs goes back to 14 in Studio, its default. It
  stayed as it was.
- `bloodmoon serve` also listens on `::1`, the other address of `localhost`. Studio on Windows tries that one first, and lost about 200 ms at
  each new connection.

### Faster

- On Windows, a build after a change to one file takes 5 to 6 % less time in our two test games without Flamework: it asks for the folders
  of the project on several cores. It takes 0.4 MB more memory for that.
- Every build does a little less work, with Flamework and without. What it writes is the same.

## 0.1.0-alpha.9

An error in the running game leads to your line of TypeScript. An extension for Visual Studio Code shows problems, what a build refuses
and the Luau while you type. Tests that need the real Roblox run in Studio.

### New

- **`bloodmoon trace` finds the line of TypeScript for an error in Roblox.** Paste what Studio, the developer console or the Error Report
  says, and `ServerScriptService.server.shop:41` becomes `src/server/shop.ts:23`, in the whole trace. `--save` keeps the lines of a
  version that you publish, and `--map` uses them later.
- **`--traces` has the game show the lines itself.** The build adds a folder `traces` to the output that goes into
  `ServerScriptService`. The game then prints each error once more as a warning, with its lines in TypeScript, also for what an `async` function
  throws. It does so on the server, and in Studio also on the client. `--traces all` does it for every player too; that has not been tried
  on a live server. No other file changes, and a build without the option removes the folder.
- **`bloodmoon test --roblox` runs tests in Roblox Studio**, for what only the real Roblox has: physics, a character, the size of text.
  Begin such a file with `// @test-environment roblox`, or `roblox-player` if it needs a player. The rest is written as usual. This needs
  Windows, and Studio with your account logged in, and takes about a minute for all of them together. Without `--roblox` they are skipped.
- **An extension for Visual Studio Code.** While you type, it shows the problems of `bloodmoon lint` with their fixes, and what a build
  refuses: code that roblox-ts cannot compile, or that Bloodmoon does not support yet. In a project with Flamework or another transformer,
  some of that only shows in a build. It formats like `bloodmoon fmt`, and shows the Luau of a file beside it, which changes while
  you type and follows your cursor. It is not in the Marketplace yet:
  [install it from a file](https://bloodmoon-rbx.dev/docs/integrations/editors/#install-the-extension).
- **`bloodmoon lsp`** is the language server behind it, for other editors too. We have only tried Visual Studio Code.
- **`bloodmoon studio` installs a Studio plugin of our own**, so that `bloodmoon serve` and `bloodmoon -w --serve` sync without Rojo. This is
  experimental: we have tried it in Studio on Windows, with test projects only. If port 34872 is taken, `serve` uses the next free one
  up to 34876. Rojo's plugin works with it as before.
- `bloodmoon lint` has six new rules, all on as warnings, and 139 in all. Five are about Roblox:
  - `bloodmoon/no-random-past-end`: `maps[math.random(0, maps.size())]` is sometimes `undefined`.
  - `bloodmoon/no-find-abstract-class`: `FindFirstChildOfClass("BasePart")` never finds anything.
  - `bloodmoon/no-key-press-while-typing`: a handler of `UserInputService.InputBegan` that waits for a key such as E also runs when the
    player types it in the chat.
  - `bloodmoon/no-stale-character`: a constant at the top of a file keeps the first character of a player, which is gone after the first
    respawn.
  - `bloodmoon/no-uncleared-player-map`: a `Map` or a `Set` of players on the server keeps an entry for everybody who ever joined.
- **The sixth, `bloodmoon/no-miscompiled`, warns where the Luau does something else than your TypeScript says.** In some places roblox-ts
  writes such Luau without an error, and Bloodmoon writes the same: a function that is used above its declaration is `nil` there,
  `Fast.Name.upper()` fails where `Fast` is a `const enum`, `16` and `"16"` are two keys, and an exported `let` can be lost. Each warning
  says what to write instead, and `--fix` does it where that changes nothing else. The
  [list of rules](https://github.com/Trio-Forge-Studio/bloodmoon/blob/main/docs/lint.md) has all cases.
- **The documentation is new**, on the website and in `bloodmoon docs`: one page for each command, each part of the configuration and each
  part of the language, and `bloodmoon docs RULE` finds every lint rule.

### Fixed

- **With Flamework, a build no longer leaves files old after a change in a `.d.ts` or `.json` file.** This was so with `"incremental": true` and
  in watch mode, when one of these had changed: a `.d.ts` file of the project, a file with `declare module "…"`, a `.json` file that the code
  imports or, after an update, the type declarations of a package. Files that use it could keep their old Luau. After an update of a package,
  new errors could also go unreported. 0.1.0-alpha.4 to 0.1.0-alpha.8 have this fault. The first build with 0.1.0-alpha.9 puts such files
  right. With an older version, delete the output folder and build again. Without `incremental`, starting `--watch` again is enough. Building
  once more is not. In such a project, the build after an update of a package now makes everything anew, and takes about as long as a full one.
- **`keyof` of a list or a tuple, and a spread of one, are right also where the code that uses them is read before the types.** That
  is so when it stands above them in the file, and can be so when two files import each other, wherever the types stand there. With
  `type Pair = [number, 4]; type Key = keyof Pair;` below it, `const key: Key = "size"` was refused with TS2322, "not assignable to
  type 'never'", and a value of type `Key` could be given to anything without an error. The Luau could be wrong too: `if (key)` ran for
  the key `0`, which is not true in TypeScript. In `type Longer = [...Pair, 5]` the elements of `Pair` were `any`. 0.1.0-alpha.2, 4, 6, 7
  and 8 have this fault. We did not try 3 and 5.
- A callback that may also be a plain value gets the types of its parameters, as `s` in `either(state, s => s.size())` with
  `either<V, C>(value: V, made: C | ((value: V) => C))`. It was the error TS7006.
- A type with a name that joins `Uppercase`, `Lowercase`, `Capitalize`, `Uncapitalize` or `NoInfer` with others, as
  `type Loud<S extends string> = number | Uppercase<S>`, was `any`.
- With Flamework, an identifier of a package has the long name that Flamework gives it when there is a `flamework.build` in a folder around
  `node_modules`.
- On Windows and macOS, `bloodmoon serve` notices a change also when the system tells of the folder in other capitals than the Rojo project
  has. It no longer keeps old contents of files in memory, and goes on answering while it reads the project again.

### Declarations

These come out as with roblox-ts, where they did not:

- A member of an enum whose name is no word, `Kind["a-b"]`. A constant that is one was written as something that is no declaration.
- Types that a function gives back, names for a part of a type, as `NonNullable<ReturnType<typeof f>>`, types that a namespace passes on, and
  an alias that does not use its type parameter. `export const g = f<string>` was refused.
- With Flamework, the comments at the start and the end of a file.

### Code that is an error now

TypeScript and roblox-ts refuse it. Bloodmoon took it until now.

- A literal in the braces of a child, as in `<Mode>{"a"}</Mode>`, is a `string` for the component, also where it wants `"a" | "b"`.

### Errors

- Errors about the children of an element are at the child that TypeScript names, also after a comment and past the end of a tuple.
- The error for a linked package outside the project's `node_modules` names the link and where it leads.

### Faster

- **A wrong class name in `IsA` of an `Instance`, as in `x.IsA("Par")` while you type `"Part"`, is an error at once.** It took about 3 seconds, also
  for `parts.filter((x) => x.IsA("Par"))`, and takes about a tenth of a second now.
- **A build after a change that reaches most of a project** works on several cores already from two thirds of its code on, no longer from
  nine tenths. On Linux, a new export in the file that most others import takes 28 % less time in a game of 594 files, 645 to 469 ms,
  and 15 % less in one of 195 files, 329 to 281 ms. In watch mode it is 29 and 22 % less. **It takes more memory for that:** 108 to
  150 MB and 80 to 116 MB, as much as a full build. Smaller changes take the same time and memory as before, and `--cores 1` stays on
  one core.
- On Windows, full builds write their files with up to eight threads instead of four, as many as the processor allows: 2 to 4 % less time
  on a machine with eight or more. Memory stays the same.
- On Windows, a build after a change to one file takes 1 to 2 % less time: it no longer lists the folders of the output twice.

### Known faults

- **A build after an edit can leave an old call in a file that you did not edit**, as in 0.1.0-alpha.6, 7 and 8. It takes two interfaces
  that write the same member once as a method and once as a property that holds a function, both in one array or one `? :`. Write the
  member the same way in both, or delete `out/` and build again. `bloodmoon docs limits` has an example. A later version fixes it.
- An interface or a class that extends its own type parameter, and gets itself there, can end the compiler with a stack overflow:
  `interface C<S extends A> extends S {}` with `interface D extends C<D> {}`, also in the `.d.ts` of a package. No wrong Luau comes of it.
  0.1.0-alpha.7 and 0.1.0-alpha.8 have this too. A later version fixes it.
- With `declaration`, `export const b = pick(state, s => print(s))`, where `pick` is generic and `state` has a type of literals, is an error of
  Bloodmoon's own. Write the type: `export const b: State = …`. 0.1.0-alpha.8 has this too.
- With `declaration`, `import Id = T.Id` of a namespace `T` in the same file that holds only types and is not exported gives a `.d.ts` file that
  names `T` without having it. Export `T`.
- A wrong name in the `IsA` of an `EnumItem`, as in `item.IsA("KeyCod")`, takes over a minute until the error shows. A later version
  fixes it.

## 0.1.0-alpha.8

The documentation now comes with the program, for you and for coding agents. Specs that you leave out of the game still run, and
some code that came out as wrong Luau is right.

### New

- **`bloodmoon docs` opens the documentation in the terminal**, that of the installed version, without network. It has all pages, search
  as you type, and links that can be followed. The last line shows the keys. `docs lint` opens a page, `docs TS2322` what the pages say
  of an error code, a lint rule or an option, and `docs search WORDS` searches all pages.
- When the output is not a terminal, or with `--md`, `bloodmoon docs` prints Markdown.
- **A skill for coding agents:** `npx skills add Trio-Forge-Studio/bloodmoon` installs it, and `bloodmoon docs skill` prints it. It tells
  them the commands, how to write tests, and where TypeScript for Roblox is not JavaScript.
- `bloodmoon lint` has three hints, as warnings, about code that is slower in Luau than it has to be: `bloodmoon/no-size-in-loop` for
  `size()` of a `Map` or a `Set` that a loop asks for again and again, `bloodmoon/no-wasted-filter` for `filter(…)[0]` where `find()` is
  enough, and `bloodmoon/no-needless-comparator` for `sort((a, b) => a < b)`. `--fix` fixes the last, and the second where nothing can
  change.

### Fixed

- **`bloodmoon test` runs the specs that `globIgnorePaths` leaves out of the game**, as `"**/*.spec.luau"` does. Each of them failed with
  "the Rojo project has no place for this file".
- These came out as wrong Luau:
  - a function under a cast that makes it a method, or none, as `{ m: ((p: number) => print(p)) as T["m"] }`: it got its arguments
    shifted by one;
  - a tagged template with an escape that means nothing, as in `` tag`\1` ``, had another string in its place. Where Luau cannot
    read the string, as with `` tag`\u{67` ``, the template is an error now;
  - an import of a package whose `package.json` has `typesVersions` could lead to the wrong place;
  - `export default X`, where the nearest `X` is only a type with the name of a global such as `print`, handed on that global;
  - `for (({ a } = o); ;)`, and other loop heads whose value nobody uses, gave Luau that does not load;
  - a string of JSX with a space before it, `a= "x\n"`, kept its escapes as they are written;
  - a call of a method that the project itself adds to `Array`, `String`, `Map`, `Set` and the like failed when it ran. It is an error now;
  - a variable that `declare` gives a name Luau does not have, as `$a` or `end`, is an error where the name would be written.
- These come out as with roblox-ts, where they did not:
  - A class whose `toString` comes through a mapped type such as `Pick`, `Readonly` or `Omit`, or from two different members of an
    intersection, has no `__tostring` any more. `tostring(object)` then shows the class's name, or what its base class gives. A class
    that gets `toString` from the method of an object literal has one now.
  - A counting loop whose body writes its variable behind a `...` in a pattern, `[...[i]] = [2]`, is Luau's own `for`, so that write no
    longer changes how often the loop runs.
  - The arguments of `super(…)` and `super.method(…)` need fewer variables.
  - Where a namespace that only holds types stands before an exported class of its name, inside another namespace `M`, `M.A` is `nil` when
    the program runs, without an error: roblox-ts writes the export before there is a class, or leaves it out. Until now it was the class.
    Put the namespace behind the class. [The list of what roblox-ts gets wrong](https://github.com/Trio-Forge-Studio/bloodmoon/blob/main/docs/support.md) has it.
- Files that pass each other on with `export *` get the same Luau as from roblox-ts. An export that such a circle loses there is lost here
  too, without an error: [the list of what roblox-ts gets wrong](https://github.com/Trio-Forge-Studio/bloodmoon/blob/main/docs/support.md) says how to avoid it.
- A declaration file whose first `import` or `export` comes right behind a byte order mark, a form feed or a no-break space is a
  module, as with TypeScript. When no other one began a line, importing the file was the error TS2306, "is not a module".
- **Bloodmoon no longer crashes or hangs on several programs that are half typed**, as you save them in watch mode: `class A extends` above
  another class, a class without a name in a block, a file that ends in an index signature or a backtick, `export const a = a` in a
  package, a bare `const` in a `.d.ts`, `type T = string | readonly T`, an import typed above other code, interfaces that lead back
  to themselves through a type alias, and a type parameter bound by itself. A call of a union in which one function has a rest
  parameter that is not its last no longer crashes it either. `bloodmoon fmt` no longer hangs on a decorator with nothing behind it.
- **A property whose name begins with `@@`**, as `"@@xstate/typegen"`, is a property like any other. In a class it ended the compiler,
  also in correct programs.
- An interface that extends a type parameter it bounds itself, `interface B<S extends B<S>> extends S {}`, no longer ends the compiler. It
  is the error TS2430, as with TypeScript.
- An array of object literals nested in each other no longer takes minutes to check.
- A name that a module passes on although it is gone is reported once, where it is passed on, and no longer again at each use
  through `import * as all`.

### Code that was refused, and builds now

- A function gets a property under a constant key, `View[NAME] = "x"`, also when the constant is of another file, a member of an enum or
  a symbol, and declarations have it. As with TypeScript, an object, a list, a function or a generic call without its type
  arguments needs a cast there (TS7022), which `View.name = {}` does not. `f.name = void 0` gives the function no property.
  This is about the types: as with roblox-ts, the game stops where it runs, since Luau cannot index a function. Use an object there.
- In classes and namespaces:
  - A method that a class and an interface of its name both declare takes the calls of both, as with typed events:
    `class Events { on(name: string, go: Callback) {} }` beside `interface Events { on(name: "level", go: (level: number) => void): void }`.
  - A class has the index signatures of an interface with its name: `new C()[key]` goes through them.
  - A member whose name in brackets may be one of several symbols, or a string or a symbol, is taken in classes, interfaces and object
    types (TS2464). So are a name that calls a method of its own class, `static [C.key()]() {}`, `[("a")]() {}` beside a method `a`, and
    `yield` in the name of a method.
  - Members of a namespace can be written by their key: `N["count"] += 1`.
  - A declared class may stand behind a namespace and an interface of its name, or between namespaces of its name.
  - A class and an interface of its name may both declare an optional field, `f?: number`, also when the interface comes first.
  - A decorator that takes a `symbol` as the key can stand on a member named by one.
- In types:
  - A callback may ask for the call it is given to, as in `const next = () => run({ next: () => next() })`.
  - In `T extends string ? (item: T) => void : never`, the function takes any `item: T`.
  - A `t: T & { a: string }` goes where a `Record<string, string>` is wanted.
  - `Infinity`, `-Infinity` and `NaN` count as numbers when they name a member, so an object with such a member fits a number index. `-0`
    fits the type `0`.
  - A type mapped over the type of an enum has the enum's index too.
- `yield*` over an iterator whose `next` has overloads.
- `export default function` without a name may have overloads.
- `export default Map`, and other classes of roblox-ts that are handed on so.
- `x = a || b ?? c`, `` (0, o.f)`text` ``, `({ ...rest } = value)` for a value of the type `unknown`, and `(x satisfies T) = v`.
- With `declaration`:
  - A project with `rootDirs`, or with sources beside its folder, gets its `.d.ts` files. An inferred type that names such a file was an
    error.
  - A class inside `export namespace A.B` no longer ends the compiler without an error, nor does a type that holds itself without end:
    it is written eleven levels deep, then as `any`, as TypeScript does.

### Declarations

- A union keeps its name in more places, as `Node` in `c ? element : node`, and is no longer written out.
- With a transformer other than Flamework, or with Flamework's `noSemanticDiagnostics`, tuples of the source are written on several
  lines, as with roblox-ts.
- With Flamework, the comment before `export =` or an exported expression is left out where roblox-ts loses it, in the `.d.ts`
  file and in the Luau. Names of properties in brackets lose them where TypeScript writes the type anew, as in types put into
  `ReplicatedStorage`.

### Faster

- **Full builds take less time than with 0.1.0-alpha.7**, measured on our benchmark games. On Windows it is about 9 % less: 237 ms
  instead of 261 for a small game, 387 ms instead of 425 for a medium one, both without Flamework. After an edit of one file a build takes
  5 to 6 % less there. On Linux, a full build takes 7 to 9 % less, with Flamework and without. Memory stays the same on Windows, and is
  about 1 MB more on Linux, where the program itself is 1.5 MB larger.

### Code that is an error now

TypeScript and roblox-ts refuse all of these. Bloodmoon took them until now.

- With `interface S<P> { a: P; join: (elem: S<P>) => void }`, an `S<Derived>` no longer goes where an `S<Base>` is wanted: `join` would
  then be given an `S<Base>`.
- A value of the type `unknown` of which a test only tells that it is there, after `if (v)` or as `v || {}`, no longer goes where a
  `Record<string, string>` is wanted, as nothing tells what it holds.
- The cast `t as { b: 1 }` of a `t: T & { a: string }`, as nothing tells that `t` has a `b`.
- The default `f?.()` can be `undefined`: with `function g(z = f?.())`, `z + 1` is an error.
- Types that differ deep inside tuples of different lengths.
- A getter that can end without what its setter takes.
- In classes: a static member that does not fit a static index signature, with what the class inherits and what a namespace of its name
  exports (TS2411), a member that does not fit the index signatures of an interface of its name, a field of another type than an
  interface of its name declared before it, type parameters of the class in a static member or in the name of a member (TS2302, TS2304,
  TS2503), and `super(…)` in such a name (TS2466).
- Decorators that cannot be called, and those before exports that can have none. A mixin class whose constructor does not fit.
- A list pattern with a default, as in `new Map([[1, ([b] = [1]) => b]])`, where the parameter may be `undefined`.
- A method named `[p in P]` in an interface or a type.
- `export const { __esModule } = x` (TS1216), and exporting a global name from a declared namespace.
- `export = { … }` or `export = 1` imported as a module (TS2497), and `export * as N` of a file with `export =` (TS2498).
- With `declaration`, a type that takes more than a million characters to write (TS7056).
- `export default function ();`, which has no body and no name.

`type F<T> = [T] extends [string] ? (T extends "a" ? 1 : 2) : 3` gives 2 for `F<"a" | "b">`, and no longer `1 | 2`: a conditional type
inside another over the same type parameter takes a union whole.

### Errors

- `==` keeps the types that JavaScript converts, and `typeof x === "symbol"` narrows `unknown`.
- `for await`, and `yield*` in an `async` generator, are checked as TypeScript does it, before roblox-ts refuses them: what has no
  `[Symbol.asyncIterator]()` is the error TS2504, and not TS2488 also for what can be waited for. What is wrong with the `next`,
  `return` or `throw` of an iterator of your own is told, as TS2489, TS2490, TS2519, TS2547, TS2767 or TS2768.
- Errors keep the names of a union's parts after a test, as `Record<"c", unknown>` after `in`, and show the type in `x is { … }` whole.
- The error about a type that holds itself says what in it does not fit, and those about index signatures say which two do not fit.
- A template with a tag that cannot be called is told of as by TypeScript: a class as a tag (TS2349), a missing comma between two
  templates in an array (TS2796), and a tag that may be `undefined`.
- `T.length` of a tuple `T` suggests `T["length"]` (TS2713). Errors about `globalThis["x"]` are those of TypeScript.
- No longer told: a `__esModule` that a namespace with `declare` exports, that `b` refers to itself in `b = this["zz"]`, TS7023 for a
  function whose name an error shows by `typeof`, and an escape that means nothing in a type.

### Known faults

- **A build after an edit can leave an old call in a file that you did not edit**, as in 0.1.0-alpha.6 and 0.1.0-alpha.7. It takes two
  interfaces that write the same member once as a method and once as a property that holds a function, both in one array or one
  `? :`. Write the member the same way in both, or delete `out/` and build again. The page "What is different, what is missing",
  `bloodmoon docs limits`, has an example. A later version fixes it.
- `interface C<S extends A> extends S {}` with `interface D extends C<D> {}` ends the compiler with a stack overflow, where TypeScript gives
  the error TS2430. 0.1.0-alpha.7 has this too. A later version fixes it.

## 0.1.0-alpha.7

If you use 0.1.0-alpha.6, update: this version fixes one fault that made wrong Luau and two that
get in the way while you work, the first three below.

### Fixed

- **`export default async function` and `export default function*` without a name** are an async function and a generator. Both were
  written as plain functions.
- **`bloodmoon --watch` could stop without a message** when an export was renamed or deleted that another module still passes on, as
  `export { x } from "./y"` does, and a file uses it from there. A build could end the same way, with exit code 101. Now both tell you
  the error and where it is, and `--watch` goes on.
- **A file that could not be written, because another program held it for example, stayed old.** When there was an older file in its
  place, every build after that repeated "error: cannot read or write" without another try, also once the file was free, until
  something in the project changed. The next build tries again now. 0.1.0-alpha.5 and 0.1.0-alpha.6 have this fault; we did not try
  earlier versions.
- Some types made Bloodmoon run for minutes or for good. These now take a moment, or are the error TS2589 as in TypeScript:
  - interfaces that share what they extend over many levels, where each level doubled the time;
  - a template literal type that doubles its string each time, an indexed access whose bound leads back to itself, and keys of a
    mapped type that ask for the keys of the same one;
  - one long union under each of a thousand keys, which takes 2 seconds instead of two minutes.
- These were false type errors:
  - an object literal exported with `export default` or `export =`, given to something that has fewer members;
  - writing to what an object spread copied from a class, where the class says `readonly`;
  - a variable that begins as `[]` and is then given an array of one kind or another, `more ? [1] : ["a"]`;
  - an exported `let x: number;` without a value, "used before being assigned" where it is imported;
  - a class with a `super()` call and a `try … finally` in its constructor (TS17009), when `super()` is called on every way;
  - two classes with the same members put together, `mix(A, B)`: "Base constructors must all have the same return type.";
  - `delete this.x` where `x: T` and `T extends string | undefined`;
  - in a class whose base has the member too, a field under a symbol or an enum member, `[S]`, one that the constructor sets with
    `(this).a = 1` or to `undefined` (TS2612), and a field over a getter from one half of a mixin whose other half has a setter (TS2610);
  - two generic conditions that only differ in `a?: string` and `a?: string | undefined`;
  - an interface with `get "x"(): number` and `set x(v)`, and a static `prototype` in a declared class.
- With `declaration`, a type may name a whole module of another file, as `typeof import("./x")`, and what an object spread copied
  from a class or a namespace is written as fields. Both were refused.
- A method that does not use a type parameter of its class or interface is one type for every argument. A union of two such types,
  as `Pair<string, number>["first"]` and `Pair<string, boolean>["first"]`, has one member and no longer two that look alike: in
  declarations, in messages and in the guards that Flamework makes, `t.callback` instead of `t.union(t.callback, t.callback)`.
- On Linux, errors in several files come in the order that roblox-ts has there, where small and capital letters are not the same. TS1149,
  for two files whose names only differ in that, is at the import where roblox-ts has it.
- On Linux and macOS, a project with JavaScript and `allowJs` is refused with the reason, that Bloodmoon does not support it. The message
  said that two files are written to the same place. A project with `.mts` or `.cts` files is refused so too, where they were left out
  without a word: roblox-ts compiles them there, Bloodmoon does not yet.
- Several errors have the words and the place of TypeScript's: those that name members by a symbol, private names in an object
  literal, getters and setters, and `super` in a class that extends `null`.
- `roblox-ts/lua-truthiness` says where to turn it off: in `rules` of `lint` in `bloodmoon.json`. It left out `lint`, and with `rules` at the top
  of the file the linter did not run.

### Faster

- On Windows, a full build takes about 20 % less time than with 0.1.0-alpha.6 on a generated game of 594 files (571 to 453 ms), and
  about 10 % less on one of 195 files (304 to 274 ms). Peak memory is the same, 139 and 109 MB.
- On Linux, builds take as long as with 0.1.0-alpha.6 and need the same memory.
- On Windows, a build that writes 32 files or more writes them on up to four threads, and makes each folder once. Smaller rebuilds,
  `--cores 1` and other systems write one file after the other, as before. A build that fails while it writes tells of the same file
  as before, but some files after that one can be written already. The next build writes what is missing.
- A build no longer reads its output back once it is written.

### `tsconfig.json`

- An error in a `tsconfig.json` has its line and column, and when a file should not be in the program, it says what asks for it.
- A missing comma or bracket no longer stops the build with "not a JSON file". The file is read as far as possible, as TypeScript
  does it, and the project mostly builds. In a file that it extends, the mistake is an error with its place. A `.json` module that is
  broken has the type of what can be read of it.
- An error in a Rojo project has its line and column too, and one in `bloodmoon.json` its place and reason.
- `paths` can begin with `${configDir}`, and a string can have a tab in it.
- **Some options that were ignored are errors now**, as with roblox-ts: `lib` beside `noLib` (TS5053), options that TypeScript
  removed, as `suppressImplicitAnyIndexErrors` (TS5102) and the target `ES3` (TS5108), `resolvePackageJsonExports` and others that ask
  for another `moduleResolution` (TS5098), an `ignoreDeprecations` other than `"5.0"` (TS5103), and paths without `./` in `paths`
  where there is no `baseUrl` (TS5090). Remove the option, or write it as the message says.
- `importHelpers` asks for `tslib` where TypeScript does, `isolatedModules` refuses a `const enum` that is used before it is declared,
  and with `noEmit` names that JavaScript keeps for itself are no errors.

### Flamework

- A build warns when a macro is given the members of a type in another order than in the output it writes over, as
  `createBinarySerializer<Save>()` of a serializer that numbers its fields. Data that a game saved by the old numbers would be
  read wrongly without a word. It compares with whatever is in the output folder, so also with what roblox-ts wrote there.

### Linter

- `array-callback-return` finds a function given to `map`, `filter`, `sort` and the like that may end without a value. With
  `checkForEach` it also finds one given to `forEach` that returns a value.
- `@typescript-eslint/strict-boolean-expressions` finds conditions that are not booleans, with all its options. The real rule says of a
  value of the type `{}` that the condition is always true, though it may be `0` or `""`. Where `roblox-ts/lua-truthiness` is on
  too, only that one speaks there.
- Both are off until you name them, and have no fix, as in ESLint.
- The `no-unsafe-…` rules call what is left of a member, an element or a call that is not there "a type that cannot be resolved", as
  typescript-eslint does, and no longer `any`.

### Code that is an error now

TypeScript and roblox-ts refuse all of these. Bloodmoon took them until now.

- A test of an imported name that is kept in a `const` no longer narrows it: `const there = part !== undefined; if (there) …`. And
  a test of one import no longer narrows another of the same variable. `if (part) …` narrows as before.
- `import("./x")` of a module with `export =` has the members of what it exports beside a `default`, and can no longer be called or
  constructed itself. With `esModuleInterop` it was refused, and works now.
- A key of a type parameter, as `K extends keyof T`, may be a symbol: using it in a template (TS2731) or with `+`, `<` or `-` (TS2469)
  is an error. `K extends keyof T & string` and `tostring(key)` work.
- `delete` of a property that can be `null` or `void`, but not `undefined` (TS2790).
- On Windows, `.mts` and `.cts` files among the sources of a project, and `.mjs` and `.cjs` files with `allowJs`. They were left out
  without a word.
- A field of the type `any` or `unknown` that a class declares again without setting it (TS2612), a method in place of what is a method in
  one half of a mixin and a property in the other (TS2425), and a mixin of a class that leads back to it (TS2345).
- A class that extends several classes put together, `class C extends mix(A, B)`, when its instances lack members of one of them.
- Two types that each have a `private` or `protected` member of the same name are no longer taken for the same type.
- `typeof E.A` of a `const enum` (TS2475), and `globalThis["nope"]` (TS7053).
- `keyof P extends never ? A : B` waits while `P` is not known. Some errors are told only now because of it.

### Known fault

- **A build after an edit can leave an old call in a file that you did not edit**, `each.onInit()` where a build from nothing writes
  `each:onInit()`. 0.1.0-alpha.6 has this too. There is no error, and a method that uses `this` then fails when the game runs. It takes
  two interfaces that fit each other and write the same member once as a method and once as a property that holds a function, both in
  one array or one `? :`, and an edit elsewhere that adds or removes an import or uses one of the two for the first time. With
  `incremental` or `composite`, and in watch mode, roblox-ts leaves the old call too; without them it does not. Write the member the
  same way in both interfaces, or delete `out/` and build again. The page "What is different, what is missing" has an example. It
  goes with the fixed order of types that comes with TypeScript 7.1.

## 0.1.0-alpha.6

- Larger projects build faster: Bloodmoon now checks a program on one to three cores, by its size, on every system. Until now
  Linux used one, and Windows several only for larger projects. **It takes more memory for that.**
  - On Linux, a full build of our three benchmark games without Flamework, of 195, 594 and 2,401 files, takes 30 to 44 % less time
    than with alpha.5, and 17 to 33 % more memory. Against `--cores 1` it is 22 to 36 % less time for 33 to 45 % more memory. This
    was measured on a server with several free cores.
  - On Windows, the game of 195 files builds in 289 instead of 404 ms, and takes 108 instead of 83 MB for it. The other three games that
    we measured there, one of 594 files and both again with Flamework, take 4 to 8 % less time and 7 to 14 % less memory than with
    alpha.5.

  Smaller projects still take one core, below a hundred files or so. With Flamework most projects gain little or nothing, because
  Flamework's own step has to look at the whole program first, on one core, and that leaves little to share out. The Luau and
  the errors stay the same. If memory is short, `--cores 1` works on one core as before.
- On Linux, a full build on one core takes 8 to 12 % less processor time and 5 to 14 % less memory than with alpha.5, in our four
  benchmark games. Over the 126 public projects that we compare with roblox-ts it is about 9 % and 11 % less in all. None of them
  takes more memory, and none got slower that we could confirm. The times of the point above have this in them already.
  The memory now grows in larger steps there, which helps where Linux gives large pages to every program, as Debian does. If you
  set `malloc` yourself, with `MALLOC_TOP_PAD_` or `GLIBC_TUNABLES` for example, your settings are kept.
- On Windows, a full build on one core takes 5 to 8 % less time and 8 to 14 % less memory than with alpha.5, in the same four games.
- An interface or a class may ask for its own members inside a mapped type in what it extends, as
  `interface Own extends Base<{ [K in "x"]: ReturnType<Own> }>`. That member was `never`, and for a class there was a false
  error, "Type 'Own' recursively references itself as a base type." `Own[number]` in there is no false error TS2537 any more either.
  This repairs the known fault of 0.1.0-alpha.4 and 0.1.0-alpha.5.
- An interface that needs its own members to know what it extends, as `interface Own extends Base<Own["k"]> { k: 1 }`, is an error, as
  with roblox-ts: "Type 'Own' recursively references itself as a base type." It made Bloodmoon crash, or was not told.
- `void & {}`, also written `NonNullable<void>`, and `void & { mark: 1 }` are types of their own and no longer `never`, and
  `Required` takes `void` away with `undefined`, as in TypeScript. With Flamework, a guard for such a type was an error or refused
  `nil`, and one for `Required<{ a?: void }>` asked that `a` is `nil`.
- The guard for `NonNullable<Enum.Axis>` lists the items of the enum, as with roblox-ts. It took any item of it, also one that a later
  Roblox adds.
- The types of a package may be its source, or lead to it, as with a package linked from a folder beside the project. As with
  roblox-ts, that source is compiled too, and its Luau put beside it. It was refused.
- A parameter property, a getter or setter of a declared class and a member that an interface of the same name adds may be read with
  `super.x`. This was the error TS2855.
- A call to a function that asserts something, as `this.sure(x)` where `this` comes from what a function is given to, or `check.text(x)`
  where `text` was assigned to the function `check`, is taken and says what `x` is. It was the error TS2775.
- With a `target` before ES2016, `"use strict"` beside parameters that are more than names is taken, and `**` of two bigints
  is refused. Before ES2017 nothing of a file with `async` functions may be called `Promise`. All as with roblox-ts.
- The errors for some code that roblox-ts refuses as well are now the same as there: getters in an object literal whose type is
  written, a `var` beside a parameter of its name, `import defer`, `using` behind a decorator, and what follows `x.constructor === C`.
- Bloodmoon no longer crashes on a loop that nothing reaches, on `for (const a of a)`, and when it says why a tuple is much too
  long for one with a spread.
- `bloodmoon lint` has ten more rules, all off until you name them:
  - `no-unsafe-enum-comparison` finds an enum compared with a plain number or text.
  - `switch-exhaustiveness-check` finds a `switch` that leaves out a value of its type.
  - `prefer-nullish-coalescing` finds `a || b` and `a ? a : b` where `a ?? b` says what is meant. Like the real rule it leaves the
    change to you.
  - `prefer-optional-chain` finds `a && a.b` where `a?.b` says the same. It has a fix where the program does the same afterwards, which
    `docs/lint.md` tells more of.
  - `no-array-delete` finds `delete list[0]`, which leaves a hole in the array.
  - `no-redundant-type-constituents` finds a part of a type that says nothing beside the others, as `"a"` in `string | "a"`.
  - `dot-notation`, that of ESLint and that of typescript-eslint, wants `a.b` for `a["b"]`. Both have a fix.
  - `non-nullable-type-assertion-style` wants `a!` where `a as T` only takes `undefined` or `null` away. It has a fix.
  - `react-hooks/rules-of-hooks` finds hooks of React in a condition, in a loop, in a callback, behind an early `return` and outside of
    a component. It leaves `useEvent` and the like of Matter alone, and knows that the `story` of a UI Labs story is a component.
- `bloodmoon lint` takes `no-implied-eval` without a word, as the compiler refuses all it is about. Of `prettier/prettier` it
  says that formatting is what `bloodmoon fmt` does.
- `bloodmoon lint --fix` leaves an assertion in one more place where taking it away brought a type error (TS7022):
  `no-unnecessary-type-assertion` in `const next = at.own as Link; at = next` in a loop, and the same in a function that calls
  itself and has no written return type. Until now it took back all it had fixed in such a file.

## 0.1.0-alpha.5

- With Flamework, the guards for some records took too much. All versions before have this fault, so update if your code has such a type:
  - A record or an index signature whose keys are branded, as `Record<UserId, number>` or `[id: UserId]: number` with
    `type UserId = string & { readonly brand: 1 }`, or a branded number. Its guard asked only that there is a value. In an interface
    with other fields, those were checked and the signature was not.
  - `Record<"a" | "b" | (string & {}), number>`. Its guard did not ask for `a` and `b`.

  Look for them in the types you give to `createGuard`, and in the arguments and results of Flamework's events and functions.
  **There a server took any value but `nil` from a client for a record with branded keys**, so code behind it could meet data it
  does not expect. The guards are now the same as roblox-ts's. If you cannot update, write the key as plain text or a plain number,
  `Record<string, number>` or `Record<number, number>`: that gives the guard roblox-ts writes for the brand. For the second
  case, write `{ a: number; b: number } & Record<string, number>`.
- `string & {}` and `number & {}` are types of their own, as in TypeScript. An object that lacks `a` is no longer taken for
  `Record<"a" | (string & {}), number>`, and a Flamework macro that asks for the text of such a type gets its name.
  These two repair the known faults of 0.1.0-alpha.4.
- A guard for a type with two index signatures of which one has branded keys, as `Record<UserId | ItemId, number>` with two brands,
  is an error now, as with roblox-ts: Flamework cannot make one. Until now the guard did not check them.
- More of Flamework's guards are as with roblox-ts now:
  - The guard for a branded enum, as `Rank & { readonly brand: 1 }`, refused every value. It checks the enum.
  - The guard for a type that is made with `new`, as `new () => Shape`, took anything. It is roblox-ts's `t.interface({})`, and so is the
    one for `thread`, which asks for a table.
  - A type with a field whose key is a unique symbol, also `Symbol.iterator` of an interface that extends an array, is an error.
    Its guard asked for a field with a number for a name.
  - `createGuard<DataModel>()`, and the same for `ServiceProvider`, `GenericSettings` and `UserSettings`, no longer crashes.
- A `declare class` or `declare function` may stand after the namespace of its name.
- `this.item = make()` is taken for a generic `make` where `item?: Item` is written with a question mark. Such assignments could be
  refused, because we asked `make` for `Item | undefined`; roblox-ts asks for `Item`.
- Half of a character, as `"\uD83D"`, is read as in JavaScript: two halves that meet are one character. In a `const enum` such a
  text came out as Luau that does not load. `Uppercase` and `Lowercase` follow JavaScript also for letters such as `ß`.
- Small projects with many installed packages build faster, for example in 0.20 instead of 0.23 s for a small one (Linux, one
  core): what a package holds that the project does not lead to is only looked through for what it declares to all files. alpha.4
  read all of it as if it were imported.
- Projects with very large unions, or that often look up single properties of strings or numbers, take less processor time for a
  full build: 11 to 26 % less in the four public projects where we measured it.
- Some small projects need less memory to build on Linux: 62 instead of 77 MB for one with Flamework.
- Full builds of our benchmark games take about as long as with 0.1.0-alpha.4, and most still take longer than with
  0.1.0-alpha.3: 4 to 11 % on Linux, and up to 7 % on Windows, where the medium game without Flamework is level again. Most of
  them also need 5 to 7 % more memory than with 0.1.0-alpha.3. We have found where most of the lost time comes from.
- Over the 126 public projects we count, full builds take about 4 % less processor time in all than with 0.1.0-alpha.4, and about
  7 % less memory. No project turned out to be a tenth slower when we measured the slow ones again.

A known fault, new in 0.1.0-alpha.4:

- An interface that asks inside a mapped type for what it gets from the interface it extends is read wrongly: in
  `interface Own extends Base<{ [K in "x"]: ReturnType<Own> }>`, where `Base` can be called, that member becomes `never`, and with
  `Own[number]` there it is a false error TS2537. Without the mapped type, as in `Base<{ x: ReturnType<Own> }>`, it is right.

## 0.1.0-alpha.4

- With Flamework, a message that a package lays out from its type, as `@rbxts/serio` does, now has its fields in roblox-ts's
  order in the cases we know, among them types made of unions, `Omit` or `Pick`. Until now some fields of one kind could change
  places there, and a side built by roblox-ts misread them. Build both sides again, and still both with the same compiler: the
  order of a union's members can differ from roblox-ts's in other places. Data in such a layout that a game saved with an
  earlier Bloodmoon may need that one to be read.
- What several files declare together, as an interface of `@rbxts/types` that a `.d.ts` file of the project adds to, is in the
  order roblox-ts has it: that of `include` or `files`, with what a file imports or references before it, and the packages of
  `typeRoots` last. The order decides which overload a call takes. Until now the project's own always won, also where
  roblox-ts takes the package's, and then a method that gives a `LuaTuple` in one of them came out as other Luau.
  This repairs the known fault of 0.1.0-alpha.3.
- With Flamework, a build after an edit to a file that nothing else uses takes about half the time: on Windows, in watch mode,
  0.29 instead of 0.58 s for our medium game, and 0.19 instead of 0.32 s for the small one.
- Full builds of our benchmark games take about 5 to 7 % longer than with alpha.3: on Windows some 20 ms for the small one, and
  40 to 60 ms for the small and the medium one with Flamework. A build after an edit that changes a type many files use can lose
  as much: up to 6 % for our medium game with Flamework. Part of it is the price of listing the fields of Flamework's packed
  messages in the right order.
- Over the 126 public projects we count, a build from nothing takes 5 % less processor time together than with 0.1.0-alpha.3.
  The middle project takes 4 % more, and 17, mostly small ones, at least a tenth more. Twelve take at least a tenth less, among
  them four of the ten that take longest. The largest loss we have seen is 65 %, 0.13 to 0.22 s, in a small project.
- With Flamework, a build after an edit makes the files that roblox-ts makes, in its order, so both write the same after the same
  edit. It also makes the files that use a global type you changed without importing it. roblox-ts leaves their old guards in place.
- The guards that Flamework writes list what they accept in roblox-ts's order in more places. They accept the same as before.
- With `declaration`, a build that changed `.d.ts` files is followed by one more whole build, the next time you start one, also
  when you edited nothing. The same goes for `.json` files that a build copies to the output. Watch mode and projects that
  write only Luau are not touched. Until now a project whose imports can lead to its own output, as with
  `"paths": { "x/*": ["out/*", "src/*"] }`, was told the second time that all is right where roblox-ts gives an error.
- The type checks are closer to TypeScript's for conditional types, mapped types and types that lead back to themselves. Some
  correct programs that were refused compile now, such as a class whose base asks for the names of its own members. Some wrong
  ones are refused, as by roblox-ts: two uses of a generic alias whose arguments do not fit, or a type that cannot be a key.
- A type found through a mapped type such as `{ [K in keyof T]?: Box<T[K]> }` gets no `undefined` added to its members that
  may be left out, as with roblox-ts. Some correct uses were refused, and setting such a member to `undefined` was taken.
- `typeof Narrow` is taken where `typeof Wide` is wanted when what their constructors take fits either way, as for methods.
  Until now this was a type error.
- `declare var` may name a variable that is declared already, with the same type.
- Namespaces, enums and variables of one name of which only some declarations are exported are refused, as by roblox-ts. A
  namespace of types that is exported beside a function that is not compiles now.
- A `declare module "./x"` that adds to a module no longer brings that module into the program: where nothing else does, it is the
  error TS2664, as with roblox-ts.
- What an installed package declares for every file, with `declare global`, counts also where only a module that nobody imports
  leads to it.
- A `/// <reference>` in a declaration file, also in that of a package, may lead to nothing, as with roblox-ts. A program that
  uses a package with `/// <reference types="node" />` was refused where those types are not installed.
- It follows `strictFunctionTypes`, `strictBindCallApply`, `noImplicitThis`, `strictBuiltinIteratorReturn` and
  `forceConsistentCasingInFileNames` in `tsconfig.json` also when they are off. Of the options of `strict`, only
  `strictNullChecks` must stay on.
- It follows `rewriteRelativeImportExtensions` and `allowImportingTsExtensions` in `tsconfig.json`, with which a module can be
  named as its file: `import { x } from "./x.ts"`. With `declaration`, the names of modules that nobody wrote end as those of the
  file do, as with roblox-ts: `import("./y.js").Y` in a file that imports from `"./x.js"`.
- With `declaration`, the members of a union come in roblox-ts's order in more places.
- With `declaration`, the declaration files keep comments wherever roblox-ts keeps them, also between the words of a line. Classes
  with members such as `[name] = 1`, whose name is only known when the program runs, get declarations; until now they were
  refused. An object with such a property is written `[name]: number`, as by roblox-ts, and no longer `[x: string]: number`.
- With `declaration`, an inferred type may come from another file whose names the file does not import, such as `typeof x` or a
  member named by a `unique symbol`. This was refused, and is now written as roblox-ts writes it, or refused where it does. The
  same goes for strings in single quotes and for `import("…")` in such a type. In an inferred type of the file itself, strings
  and numbers were written as in the source, `'x'` or `0x10`; roblox-ts writes `"x"` and `16`, and now so does Bloodmoon.
- With `declaration`, fields without a type are written as roblox-ts does, from what they start with: in the type of
  `{ ...new Bag() }` a field `items = {} as Array<string>` is an `Array<string>` and no `string[]`, and a class has
  `count?: number | undefined` for `count? = 1`. A rest parameter whose type is a tuple becomes one parameter for each
  element where the type of a function is written nowhere, and a parameter of type `any` or `unknown` with a default,
  before one that has to be given, gets its `| undefined`.
- `bloodmoon lint --fix` also takes back what would bring something that roblox-ts refuses, or that Bloodmoon does not support
  yet, in any file of a project without type errors. What Flamework and other transformers refuse it does not see.
- `bloodmoon lint --fix` leaves the code alone in five more places where its fix brought a type error: `no-undef-init` on a variable
  without a type that a function inside uses, `return-await` with `always` where a promise holds a type parameter, and
  `no-unnecessary-type-assertion` in `a ?? (b as T)`, in `a in (b as object)` and where a union loses a member. Until now it
  took back all it had fixed in such a file.
- `bloodmoon lint --fix` no longer takes its fixes back over a type error that was there before and whose text shows a symbol
  by a number, as in `[Symbol.123]`. The fixes move that number, so the error looked like a new one.
- Rules of a project's own can ask what stands elsewhere in the same file, with `elsewhere` and `not elsewhere`, and take a list
  of patterns for each condition. Two more [rules to copy](docs/lint-examples.md) use it: `parent-last` and
  `players-already-there`.
- Patterns of a project's own lint rules can say what a class `extends` and `implements`. One more rule to copy uses it,
  `component-outlived`: a component of Flamework that listens to a service and may go on doing so when it is destroyed.
- They can also say which decorators a class, a method or a field has, as in `@Component($$$) class $_ { }`, and have a
  `constructor`, `get` and `set` in a class.
- A pattern such as `class $_ { $M() { } destroy() { } }` also fits a class that has `destroy` first. Until now `$M` took its
  place, and the rule said nothing. The same goes for the members of an object.
- `bloodmoon lint` has two more rules of typescript-eslint, both off until you name them: `consistent-type-assertions` wants
  every `<T>x` as `x as T`, or the other way round, and `no-duplicate-type-constituents` finds a type that is there twice, as in
  `string | number | string`. Both have a fix, the first one only towards `x as T`.
- `bloodmoon lint` has `no-confusing-non-null-assertion` of typescript-eslint, off until you name it: it finds `a! = b` and
  `a! === b`, which look like `a != b` and `a !== b`, and also `a! in b` and `a! instanceof b`.
- `bloodmoon lint`: the `no-unsafe-…` rules now say when a type is lost to an error, such as a name that nobody declares,
  instead of calling it an `any`. They look at tuples with items that may be left out as the real rules do, and
  `no-unnecessary-type-assertion` knows what the `...rest` in `({ a, ...rest } = x as T)` takes.

Known faults, which all versions before have too:

- With Flamework, a guard for a record whose keys are branded, such as `Record<UserId, number>` with
  `type UserId = string & { readonly brand: 1 }`, checks nothing but that there is a value. The same holds for the arguments of
  Flamework's networking events and functions: **a server takes any value but `nil` there from a client.** roblox-ts checks
  every key and value. Write `Record<string, number>` in its place, or `Record<number, number>` for a branded number. Where
  other fields stand beside such keys, as in `{ title: string; [id: UserId]: string }`, only those are checked: write
  `{ title: string } & Record<string, string>`. `Map<UserId, number>`, `Set<UserId>` and a `UserId` by itself are checked.
- It takes `string & {}` for `string`. With Flamework, a guard for `Record<"a" | "b" | (string & {}), number>` checks that every
  value is a number, and not that `a` and `b` are there, as roblox-ts's does: data without them gets through. A macro that asks
  for the text of such a type gets `"string"`. Without Flamework, an object that lacks `a` is taken for such a type without an
  error. Until it is repaired, write the keys that must be there apart: `{ a: number; b: number } & Record<string, number>`.

## 0.1.0-alpha.3

- Bloodmoon itself runs faster: builds of our benchmark games took 12 to 21 % less processor time on Linux. In watch mode,
  the build after a save looks at far fewer files and begins sooner: about 0.6 s instead of 0.8 s for a game of 2,401 files
  on Windows. Code that asks one object to fit two large unions at once is checked about three times as fast.
- On Linux and macOS, a build started with `npm run` or `npx` leans on the last one also where `bloodmoon` is installed twice,
  in the project and globally. Until now each of them was a full build there, without a word. Where Bloodmoon still cannot
  keep a build because it does not find its own file, it says so.
- After a Bloodmoon build, roblox-ts with `incremental` or `composite` builds everything once instead of leaving old Luau
  in place. So you can go back to roblox-ts in the same folder without deleting anything.
- With `declaration` and `incremental`, and an `exclude` that does not name the output folder, a second build ended with
  `error TS5055: Cannot write file … because it would overwrite input file`, although no source had changed: another new file in
  the project was enough. It ends well now, as with roblox-ts. After an edit both refuse such a project. 0.1.0-alpha.2 has this
  fault; name the folder of `outDir` in `exclude`, and it is gone there too, also after an edit.
- It follows `erasableSyntaxOnly` in `tsconfig.json`.
- Optional chains over unions that have a name, and fields named by a `unique symbol`, no longer give errors that roblox-ts does
  not have. Some wrong programs that 0.1.0-alpha.2 let through are refused, as by roblox-ts: an abstract field read in a
  constructor, or `new` on a union with an abstract class.
- With `skipLibCheck`, a declaration file may name types that are not installed. Values of such a type compile now, as with
  roblox-ts. 0.1.0-alpha.2 refused them as `any`.
- With `declarationMap`, imports are marked in the maps as roblox-ts marks them. With Flamework, "go to definition" now leads to
  the right line of your source; roblox-ts's own maps lead a few lines off there.
- With `declaration`, what is wrong with the declarations of a file is said beside its type errors, as by roblox-ts, and no longer only
  once everything else is right.
- A file that somebody put into a folder the last build made is removed by the next build, as by roblox-ts.
- `bloodmoon fmt` formats import attributes, `with { … }`, as Prettier does.
- `bloodmoon lint` takes rules of a project's own, in `lint.own` of `bloodmoon.json`: a piece of code with holes, the types that
  the holes need, and what to say. A rule can also ask for what stands around the code or in it, name the files it is for, and
  bring a fix. `bloodmoon lint --test-rules` tries each rule on the examples you give it.
- `bloodmoon lint` in a project whose packages are not installed says so, with the lines of a build: "Cannot find global type
  'Array'". Until now it crashed when an object had a property `size`, and else checked the code without the types of Roblox.
- `bloodmoon lint --fix` checks the whole project before it writes, and takes back what would bring a new type error. The fixes
  that broke code in public projects are repaired: those of `misleading-lua-tuple-checks`, `no-inferrable-types`,
  `no-unnecessary-type-assertion` and `no-user-defined-lua-tuple`. Build again after it all the same: it does not see yet what
  roblox-ts refuses in code without a type error.
- A trial: `bloodmoon -w --serve` is `bloodmoon -w` and `bloodmoon serve` in one program. What a build writes is sent to Studio at once,
  without waiting for the system to tell of the files. Nobody has used it with Studio yet.

Known faults, which 0.1.0-alpha.2 has too:

- Flamework's guards forget some keys, such as those of `Record<UserId, number>`: see the known faults of 0.1.0-alpha.4, above.
- A project that declares another version of a method which a package already declares (its own `WaitForChild` in
  `interface Instance`, for example) may get that version where roblox-ts takes the package's: an error may be missing, and
  in rare cases the Luau differs. Until 0.1.0-alpha.4, leave such a version out and cast at the call. Adding new names to a
  type of Roblox is not touched.

## 0.1.0-alpha.2

- The compiler takes more projects as they are. In `tsconfig.json` it follows `removeComments`, `noEmit`, `emitDeclarationOnly`,
  `allowJs`, `checkJs`, `preserveSymlinks` and `noUncheckedSideEffectImports`, and every value of `jsx`, each as roblox-ts does.
  `declarationMap` is followed too, but the maps can differ from roblox-ts's. With Flamework, lines in them can be off, in
  other places than roblox-ts's, which are off too.
  An import may name a package of `typeRoots` without its scope: `"react"` for `"@rbxts/react"`.
- Its type checks are closer to TypeScript's in many places. So more correct programs compile, and some wrong ones that
  0.1.0-alpha.1 let through are refused, as by roblox-ts.
- `--verbose` prints the steps of a build and how long each took.
- `bloodmoon fmt` formats a project's `.ts` and `.tsx` files to the same bytes as Prettier 3.10.3.
  It reads the Prettier settings and ignore files a project has, in JSON or YAML, or a section
  `format` in `bloodmoon.json`. `--check` only names the files that are not formatted.
- `bloodmoon lint` finds code that compiles but is probably wrong. It has the 24 rules of eslint-plugin-roblox-ts and many
  others of ESLint, typescript-eslint and two plugins for imports, under their names there, and it takes ESLint's comments.
  `--fix` repairs a part of what it finds: look at the changes before you keep them. The settings are
  a section `lint` in `bloodmoon.json`.
- `bloodmoon test` runs your specs, `*.spec.ts` and `*.test.ts`, without Studio, as they are: those written for
  `@rbxts/jest-globals` and those for TestEZ. It is one command with nothing else to install, and a failure points into
  your TypeScript. `bloodmoon test units` runs only the files with that in their path, `-t adds` only the tests with that
  in their name, and `-w` runs again what a change reaches.
- `bloodmoon pack` makes a place or a model of a Rojo project, and `bloodmoon sourcemap` its sourcemap, as `rojo build` and
  `rojo sourcemap` of Rojo 7.8.1 do, for any Rojo project, with or without TypeScript.
- A trial: `bloodmoon serve` keeps Studio up to date through Rojo's own plugin, as `rojo serve` does. It gives Rojo's answers,
  but nobody has used it with Studio yet. It writes nothing back from Studio.
- `--help` tells of all these commands, and of the options most projects need.

Known limits, beside those of 0.1.0-alpha.1:

- With Flamework, lists that are generated from a type (the fields of a serializer, the members of a union) can have
  another order than with roblox-ts. A serializer sends a member of a union as its number in the list, so one value can
  arrive as another, without an error. Compile client and server with the same compiler, and don't read packed data that the
  other compiler wrote. This holds for 0.1.0-alpha.1 too, whose note names only the fields.
- `bloodmoon fmt` does not take Prettier's plugins, nor config files that are code: those are an error, and no
  file is written.
- `bloodmoon lint` does not load plugins of ESLint.
- `bloodmoon lint --fix` has not been tried on every kind of project yet. Commit first, and build again after it.
- `bloodmoon test` uses Roblox's own Luau, but the rest of Roblox is imitated. A test that asks for a ray cast, a path, a
  text size, a data store or the network fails and says which. There is no physics: a part stays where it is put. It
  does not run specs in Studio, nor those of `@rbxts/lunit`, and it has no snapshots and no coverage.

## 0.1.0-alpha.1

The first version on npm, a prototype. It runs on Windows x64, Linux x64 and arm64, and macOS arm64.

- `bloodmoon` compiles a roblox-ts project as it is, to the same Luau as `roblox-ts@next` (3.0.0-dev-d850993),
  and refuses the same programs. It takes the options of `rbxtsc`, `-w` with them. What it does not support yet is
  an error with a place in the code.
- Flamework 1.3.2, `rbxts-transform-debug` and `rbxts-transform-env` are built in, and run when `tsconfig.json` lists them.

Known limits:

- Flamework may list the fields of a type in another order than with roblox-ts. What packs values in the order of that
  list, such as a library that packs network messages, then packs them differently. So build the server and the client with
  the same compiler. And do not read data that a game packed and saved when it was built with the other one: it may be
  read wrongly, without an error.
