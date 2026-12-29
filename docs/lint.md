# The linter

`bloodmoon lint` looks for code that compiles but is probably wrong in Luau. It reads a project once,
with the checker the compiler has, so that rules which need types cost no second program.

```sh
bloodmoon lint                  # the project of the current folder
bloodmoon lint src/a.ts src/ui  # only these files and folders of it
bloodmoon lint -p game          # the project in the folder `game`
bloodmoon lint --fix            # repair what can be repaired, and tell of the rest
bloodmoon lint --json           # the problems as a JSON array, as `bloodmoon --json` has them
```

It ends with 0 when there is no error (warnings may be left), 1 when there is one, and 2 when it could
not look: a wrong option, settings that mean nothing, a project that cannot be read. Type errors are the
compiler's to tell. A file with a syntax error is not linted, and its error is shown instead.

The files are those of `tsconfig.json` and what they import inside the project, declarations too.

## Settings

They are in the section `lint` of `bloodmoon.json`, in the project's folder or one above it. The nearest
file counts. It may hold comments. Without it, the rules below are as their column says.

```json
{
	"lint": {
		"rules": {
			"roblox-ts/lua-truthiness": "warn",
			"roblox-ts/no-null": ["error"]
		},
		"ignores": ["src/generated", "**/*.gen.ts"],
		"recommended": true,
		"reportUnusedDisableDirectives": "warn"
	}
}
```

- `rules`: `off`, `warn` or `error` (or 0, 1, 2) for each rule, or a list of that and an object of
  options, as in ESLint. Rules have the names they have there. One that is not here changes nothing: the
  linter says so, unless the compiler refuses [what it is about](#rules-that-the-compiler-stands-in-for) anyway. An option
  that a rule does not have here is refused.
- `ignores`: files and folders to leave alone, from the folder of `bloodmoon.json`.
- `own`: [rules of the project's own](#rules-of-your-own).
- `recommended`: with `false`, only the rules that `rules` names run, and those of `own`. Else the others are as in the
  configuration the project generator writes: `eslint:recommended`, typescript-eslint's `recommended` and
  the plugin's `recommended`, one over the other (`packages/lint/src/presets.blood`). `@typescript-eslint/no-deprecated`, which
  [is on here](#typescript-eslintno-deprecated) too, and our own, [about Luau](#rules-of-bloodmoon) and [about Roblox](#rules-about-roblox), come after them.
- `reportUnusedDisableDirectives`: `off`, `warn` or `error` for [comments that silence nothing](#comments-that-silence-nothing),
  or `true` for `warn` and `false` for `off`. Without it they are warnings, as in ESLint.

Several problems at one place come in ESLint's order: about the node outside first, and about one node in
the order in which these presets, then `rules`, then a comment first name the rules.

## Comments

ESLint's comments work as they do there, with a reason after ` -- ` or without:

```ts
/* eslint-disable */                    // from here on, every rule, or those named after it
/* eslint-enable roblox-ts/no-null */   // on again
wait(); // eslint-disable-line roblox-ts/prefer-task-library
// eslint-disable-next-line
/* eslint roblox-ts/no-null: "off" */   // for the whole file
```

`bloodmoon-disable`, `bloodmoon-enable`, `bloodmoon-disable-line` and `bloodmoon-disable-next-line` mean the same.
They are for projects that run ESLint too: it complains of names it does not know in its own comments,
and does not look at these.

What comments say of rules that are not here is no mistake.

### Comments that silence nothing

A comment that switches off a rule which finds nothing there is reported, and so is one that switches on what
was not off. Place, text and fix are ESLint's: `--fix` takes the comment out, or only the names in it that are of
no use. In a comment that begins with `bloodmoon-`, the text says `bloodmoon-disable`.

ESLint may find what this linter does not look for. So nothing is said of

- a rule that is not here;
- a rule that the compiler stands in for, "refused" in the table below, or `roblox-ts/no-invalid-identifier`, unless the settings switch it on;
- a rule that needs types, in a file that has none, such as a declaration file;
- a comment that names no rule, while `rules` switches one on that is not here;
- a comment that names no rule, where a "refused" rule of the table below finds something;
- a comment that names no rule, in a file with code that the compiler lets pass without looking: what stands behind
  a `return`, a `break` or a `continue`, and what uses a `RegExp` that the project declares. ESLint has rules about
  such code that are not here (`packages/lint/src/needless.blood`).

Only the first and the third hold for `bloodmoon-disable` and its kin: ESLint does not look at these.

A comment over several lines that stands between code leaves a line break, not a space. Without one,
`return /* ... */ a` would return something else.

## Rules of your own

A project can forbid what only it forbids, with a piece of code that has holes:

```jsonc
{
	"lint": {
		"own": {
			"game/is-empty": {
				"find": "$X.size() === 0",
				"types": { "$X": "ReadonlyMap<unknown, unknown> | ReadonlySet<unknown>" },
				"message": "Write $X.isEmpty()."
			},
			"game/no-print": { "find": "print($$$)", "message": "Use the logger." }
		},
		"rules": { "game/no-print": "warn" }
	}
}
```

[Rules to copy](lint-examples.md) has more of them, for what Roblox projects often want.

- **The name** has two parts, as in `game/no-print`. The first is none that the rules here have, nor `eslint` or
  `bloodmoon`. A rule is an `error`, also with `"recommended": false`, until `rules` or a comment says otherwise. It has
  no options. Comments, `--json` and what is said of comments that silence nothing know it by its name.
- **`find`** is an expression, or with a `;` at its end a statement: `$EVENT.Connect($$$);` finds only a call whose result
  is dropped. White space, comments, quotes and parentheses around an expression do not count. Type arguments that the
  pattern does not have are no matter either: `use($X)` finds `use<number>(1)`. `a?.b` is not `a.b`.
- **Holes** are written in capitals. `$NAME` stands for one expression, or for the name behind a dot. The same one twice
  must be the same code. `$_` is one that nobody asks about, also when it is there twice. `$$$` stands for any number of
  arguments. Other names that begin with `$`, such as `$print`, are names.
- **`types`** says which type a hole needs, in TypeScript. It fits when its value could be assigned to that type, as it
  is known at that place: `string | undefined` does not fit `string`, but does inside `if (name)`. `any` never fits, nor
  does `never`. What `import("...")` names is looked for from the folder of the project. A rule with types does not
  look at files that have none, such as declaration files.
- **`message`** is what to say. `$NAME` in it is the code that stands there. Line breaks become spaces, and other control
  characters are left out.

### Conditions

What else a rule can ask for. All of them have to hold:

```jsonc
"game/no-connect-in-connect": {
	"find": "$SERVICE.$EVENT.Connect($$$);",
	"types": { "$SERVICE": "Services[keyof Services]" },
	"inside": "$_.Connect($$$)",
	"not files": "src/tests",
	"message": "This connects to $SERVICE.$EVENT again each time the event around it fires."
}
```

- **`inside`** and **`has`** are patterns too: for something around what was found, however far, and for something in it.
  `not inside` and `not has` want that there is none. A hole that `find` has as well must be the same code. One that
  only `inside` or `has` has can stand in `types`, `text`, `message` and `fix`. The nearest that fits counts.
- **`elsewhere`** is a pattern for something anywhere else in the same file, and `not elsewhere` wants that there is none.
  What was found does not count, nor what is in it. It can only have holes that `find`, `inside` or `has` have.
- Each of these six can be a list of patterns: any of them will do, and with `not` none may be there. Holes that only
  the list has must be in each of its patterns.
- **`text`** has a regular expression for the text of a hole, which fits when it is anywhere in it:
  `"text": { "$NAME": "^_" }`.
- **`files`** and **`not files`** say where to look: a pattern or a list of them, written as in `ignores`.

### Fixes

`fix` is what `--fix` puts there instead, with the holes in it:

```jsonc
"game/is-not-empty": {
	"find": "$X.size() > 0",
	"types": { "$X": "ReadonlyMap<unknown, unknown> | ReadonlySet<unknown>" },
	"fix": "!$X.isEmpty()",
	"message": "Write !$X.isEmpty()."
}
```

It is an expression when `find` is one, and else any number of statements; with `""` the statement goes. Code gets
parentheses where it needs them: with `$X / 2`, `half(a + b)` becomes `(a + b) / 2`. Later lines get the indentation of
the first. Whether the new code does the same is for the author of the rule to know. The linter sees to the rest:
there is no fix where a comment would be lost, where the code has something that the pattern does not say (`export`, a type,
another member), or where several statements would stand where only one can, as behind `if (a)`. A fix that leaves a
file that does not parse is not made, and `--fix` says of which rule it was. One that brings a new error is taken back,
[as with every rule](#what---fix-promises).

### Examples

A rule can carry examples, which `bloodmoon lint --test-rules` tries:

```jsonc
"valid": ["declare const list: string[]; print(list.size() > 0);"],
"invalid": [
	{
		"code": "declare const names: Set<string>; if (names.size() > 0) print(1);",
		"fixed": "declare const names: Set<string>; if (!names.isEmpty()) print(1);"
	}
]
```

In `valid` the rule finds nothing, in `invalid` something. An example there is a text, or an object with what the fix
makes of it. Each is a file of its own in the folder of the project, with the project's packages and types, and nothing
is written. `files` does not count for them, nor does the level of the rule. The command ends with 0 when all are as they
should be, with 1 when one is not, which it tells at its place in `bloodmoon.json`, and with 2 when it could not look.

### What a pattern can have

- Names, `this`, `super`, strings, numbers, `true`, `false`, `null`, templates, arrays and objects.
- Members, `a[b]`, calls, `new`, operators, assignments, `a ? b : c`, `as` and `!`.
- Functions, arrow functions, and classes with their decorators, what they extend and implement, their `constructor`, and
  their methods, fields, `get` and `set`, which can have decorators too.
- `const`, `let`, `if`, `while`, `for (… of …)`, `return`, `throw` and blocks.
- Names of types, such as `any` in `$X as any`.

Anything else is not supported yet, and the linter says so. `$$$` can also stand for statements, for the items of an array or the
members of an object, once in each list, and others can follow it. The members of an object can be in any order, and so
can those of a class, which may have more than the pattern says: `class $_ { }` fits each class, and
`class $_ extends BaseComponent { }` also one that extends `BaseComponent<Attributes, Part>`. Only the class that is named
there counts: one that extends a class of yours, which extends `BaseComponent`, is not found. In the same way,
`@Component($$$) class $_ { }` fits a class with that decorator, whatever others it has, but not one with `@Component`
alone, which is other code.

A mistake in a rule ends the run with 2 before any file is looked at, and is told at its place:

```
bloodmoon.json:6:55: error: game/is-empty: "types": Cannot find name 'RedonlySet'. Did you mean 'ReadonlySet'?
```

**Names are compared as text.** The linter does not ask whether two are the same variable, so a rule can stay quiet where
it should speak. With `"find": "$MAP.set($$$)"` and `"not elsewhere": "$MAP.delete($$$)"`, nothing is said of this file,
though nobody deletes from the first `map`:

```ts
function join(map: Map<Player, number>, player: Player) {
	map.set(player, 1);
}
function forget(map: Map<string, number>, name: string) {
	map.delete(name);
}
```

The other way round, a rule speaks where the entry is deleted under another name, or in another file.

Patterns cannot count, follow a value, or see whether a name is Roblox's or the file's own. A rule has one `find`: a list of
several is not supported. [The design](lint-custom-rules.md) says why it is all like this.

## Rules of eslint-plugin-roblox-ts

From [eslint-plugin-roblox-ts](https://github.com/roblox-ts/eslint-plugin-roblox-ts) 1.5.0. Same rule,
same place and same text, but for the "Other differences" below, and that a text which names `eslint.config` names `bloodmoon.json`. Same fix too,
but for [those listed below](#where-our-fix-is-not-the-plugins). `node tests/reference/eslint/refresh.mjs` writes what
the real one says of the files in `tests/fixtures/lint`, and the tests compare.

| Rule | Usually | Types | Fix |
|---|---|---|---|
| `roblox-ts/lua-truthiness` | error | yes | |
| `roblox-ts/misleading-lua-tuple-checks` | error | yes | yes |
| `roblox-ts/no-any` | error | | with `fixToUnknown` |
| `roblox-ts/no-array-pairs` | error | yes | |
| `roblox-ts/no-enum-merging` | off, refused | | |
| `roblox-ts/no-export-assignment-let` | off, refused | | |
| `roblox-ts/no-for-in` | error | | yes |
| `roblox-ts/no-function-expression-name` | error | | yes |
| `roblox-ts/no-get-set` | off, refused | | |
| `roblox-ts/no-implicit-self` | error | | yes |
| `roblox-ts/no-invalid-identifier` | off | | |
| `roblox-ts/no-namespace-merging` | off, refused | | |
| `roblox-ts/no-null` | error | | yes |
| `roblox-ts/no-object-math` | error | yes | yes |
| `roblox-ts/no-post-fix-new` | error | yes | yes |
| `roblox-ts/no-preceding-spread-element` | off, refused | | |
| `roblox-ts/no-private-identifier` | error | | yes |
| `roblox-ts/no-undeclared-scope` | off, refused | | |
| `roblox-ts/no-unsupported-syntax` | off, refused | | |
| `roblox-ts/no-user-defined-lua-tuple` | error | | yes |
| `roblox-ts/no-value-typeof` | off, refused | | |
| `roblox-ts/prefer-get-players` | error | yes | yes |
| `roblox-ts/prefer-task-library` | error | | yes |
| `roblox-ts/size-method` | error | yes | yes |

"Refused" means that the compiler refuses what the rule is about, with or without the linter, and that
the rule has no fix to add to that. The plugin has these on. Here they wait until the settings name them.
Of undeclared scopes the compiler lets imports pass that leave no Luau, such as `import type`. It also takes
`[a, ...b] = list`, which `no-unsupported-syntax` is against, and a namespace of types beside a value of its
name, which `no-namespace-merging` and `no-enum-merging` are against.

`no-invalid-identifier` is off as well, as Bloodmoon takes a variable of any name and gives it another one in the Luau. Switch it on when your
project also has to build with roblox-ts.

Options, as in the plugin but for `fixToUnknown`:

- `roblox-ts/no-any`: `{ "fixToUnknown": true }` to have the fix. The plugin has it without being asked, but
  `unknown` leaves code that does not compile wherever such a value is used.
- `roblox-ts/no-user-defined-lua-tuple`: `{ "shouldFix": false }` to have no fix, and
  `{ "allowTupleMacro": true }` to allow `$tuple`.
- `roblox-ts/prefer-get-players`: `{ "validateType": true }`, to go by the type and not by the name `Players`.

Other differences:

- `(X?.new)()` makes the plugin's `no-post-fix-new` fail. Here nothing is said of it.
- These rules only speak of what Roblox has. The plugin goes by the name alone, and also reports what the program itself calls so:
  - `prefer-task-library`: a `wait`, `delay` or `spawn` of your own, also one that is a parameter or is imported.
  - `no-array-pairs`: a `pairs` or `ipairs` of your own.
  - `prefer-get-players`: a `Players` that is an object, a class or a namespace of your own, or has a type that Roblox's `Players`
    does not fit, such as `Folder`. An `Instance` may be `Players`, so it is still reported.
  - `no-object-math`: a type of your own called `Vector3` or the like, and an enum member of that name. The plugin also takes the name of a
    function or method for a type, as in `function UDim() {}` and then `UDim + 1`.
  - `no-user-defined-lua-tuple`: a `LuaTuple` or a `$tuple` of your own, and where you declare them. One that is Roblox's under your name is
    still reported, such as `type LuaTuple<T extends Array<any>> = globalThis.LuaTuple<T>`: the compiler goes by the type.
  - `misleading-lua-tuple-checks`: a `LuaTuple` of your own that is one value in Luau, such as `type LuaTuple<T> = { first: T }`. There `if (x)`
    asks what it says. One that the compiler writes as several values is still reported.
- `no-user-defined-lua-tuple` says nothing where the place asks for a `LuaTuple`, since there is nothing else to write: of
  `store.UpdateAsync(key, (old) => $tuple(next))`, also with `LuaTuple<[Save]>` as the return type of that function, and of a `$tuple` that is given
  to a parameter of that type. The place is a call, a property or a variable whose type wants one back. `function pair() { return $tuple(1, 2); }` is
  reported, and so is a function that is given to `run<T>(get: () => T)`, which takes whatever it returns.

## Rules of Bloodmoon

These are about code that is slower in Luau than it has to be, and about code that goes wrong there. ESLint does not have them, so
to silence one in a project that runs ESLint too, write `bloodmoon-disable-next-line`.

| Rule | Usually | Types | Fix |
|---|---|---|---|
| `bloodmoon/no-miscompiled` | warn | yes | sometimes |
| `bloodmoon/no-needless-comparator` | warn | yes | yes |
| `bloodmoon/no-size-in-loop` | warn | yes | |
| `bloodmoon/no-wasted-filter` | warn | yes | sometimes |

### `bloodmoon/no-miscompiled`

In some places Bloodmoon writes Luau that does something else than the TypeScript says, without an error, as roblox-ts does. This rule
reports those places. We correct them one at a time, and a case leaves this list when Bloodmoon writes it rightly. Each was run beside
JavaScript, and it is only reported where it goes wrong each time that it runs.

| Code | In Luau | Instead |
|---|---|---|
| `Fast.Name.upper()`, where `Fast` is a `const enum` | an error: there is no table `Fast` | `(Fast.Name as string).upper()`, which `--fix` writes |
| `enum Kind { First = f(), Second = First + 1 }` | `First` is nil: a member is only in the table of its enum | `Second = Kind.First + 1`, which `--fix` writes |
| An exported `namespace A` with only types, before the class, `const` or enum `A` of the same namespace | `A` is exported before its value is made, and is nil | The namespace below the value |
| `export let [first] = [1]`, or from a call that gives a `LuaTuple` | `first` is nil, in the file itself too | `const [value] = [1]; export let first = value;` |
| `export { count, count as total }`, where `count` is a `let` | only the last name is exported | One name |
| `import { count } from "./state"; export { count }`, or `export default count`, where `count` is a `let` | `count` is not exported | `export { count } from "./state"` |
| `export import count = Inner.count`, where `count` is a `let` of the namespace `Inner` | `count` is not exported | `Inner.count` where it is needed |
| `export type * from "./b"` in `a.ts`, where `b.ts` has `export * from "./a"`. Also over more files | neither file exports the values it declares itself | The names: `export type { T } from "./b"`, or `export { own } from "./a"` |
| `names[16]`, where `names` is `{ "16": "a" }`, or `names["16"]` where it is `{ 16: "a" }`. Also in a class, and `{ "16": "a" }` where a `Record<number, string>` is asked for | nil: 16 and `"16"` are two keys | The key as it is written, which `--fix` puts into the read |
| `list[0]`, where `list` is an `ArrayLike`, and `list[i]` in a loop `for (let i = 0; ...)`. Nothing is said of `list[1]` or `list[i + 1]`, where you may count from 1 already | nil at 0: `list[1]` is the first element | A `ReadonlyArray` |
| `thing.run = function () { return this.value; }` | an error: such a function gets no `this` | `return thing.value`, or a method where the object is made |
| `import Id = Types.Id`, where `Types` holds only types or is a `const enum` | the whole file fails to load | `type Id = Types.Id`, which `--fix` writes where the type takes no other types |
| `const Id = 1; import Id = Types.Id`, where the second is only a type | `Id` is nil below the alias | Another name for the alias |

The rule is quiet where the code may be right.

### `bloodmoon/no-needless-comparator`

```ts
numbers.sort((a, b) => a < b); // reported
numbers.sort();                // the same order
```

Without a function, Luau compares two numbers or two strings by itself. With one, it calls that function for each comparison.
Sorting 100 numbers takes about an eighth of the time without it.

It is only said of arrays of numbers and arrays of strings, where the order cannot be another. `--fix` takes the function out,
unless there is a comment in it.

### `bloodmoon/no-size-in-loop`

```ts
for (const enemy of enemies) think(enemy, players.size()); // reported when players is a Map or a Set

const count = players.size();
for (const enemy of enemies) think(enemy, count);
```

Luau does not keep how many entries a table with keys has. So `size()` of a `Map` or a `Set` goes over all of them, and in a
loop it does so in each turn. In a loop over 40 enemies that moved each of them, too, asking once before the loop saved 15 % of the
time of the whole loop. The more entries there are, the more it saves. Arrays and strings know their size, and nothing is said of them. Nor of
`players.size() > 0`, `=== 0` and `!players.size()`: they only look whether anything is there, and count nothing.

The rule is quiet where the size may be another in the next turn: the loop changes the `Map`, assigns another to its name, hands it to a function, calls a
function of the same file that changes it, or waits. It is also quiet in the condition of a `while`, and where the loop ends right after.

It does not see what functions of other files do. When one of them changes the `Map`, the code is right as it is, and asking once before the loop
would be wrong. That is why there is no fix.

### `bloodmoon/no-wasted-filter`

```ts
const boss = enemies.filter(e => e.isBoss)[0];                // find(e => e.isBoss)
if (enemies.filter(e => e.isBoss).size() > 0) print("boss!"); // some(e => e.isBoss)
```

`filter()` calls its function for every element and makes a new array. When only the first is read, `find()` stops there: with
100 elements and the first match in the middle, that takes about a third of the time. `some()` stops there too.

With `{ "counts": true }`, the rule also reports `filter(...).size()` where the number itself is wanted. Counting in a loop, without the
array, takes less than half of the time. This is not on by itself: `filter(...).size()` is short and clear, and mostly runs too seldom to matter.

`--fix` writes `find()` for `[0]`, and only where nothing can change:

- The function only reads and compares. One that calls something would be called less often, since `find()` stops early.
- The place takes `undefined`, which the type of `find()` has and that of `[0]` usually has not: `?.`, `??`, a comparison with
  `undefined`, a variable whose type says so, or a project with `noUncheckedIndexedAccess`.

## Rules about Roblox

These are about code that compiles and, in Roblox, does something else than it says, or far more work. They need types, and to know Roblox.
ESLint does not have them, so to silence one in a project that runs ESLint too, write `bloodmoon-disable-next-line`. None has a fix: each
says what to write.

| Rule | Usually | Types | Fix |
|---|---|---|---|
| `bloodmoon/no-find-abstract-class` | warn | yes | |
| `bloodmoon/no-key-press-while-typing` | warn | yes | |
| `bloodmoon/no-method-cast` | warn | yes | |
| `bloodmoon/no-missed-players` | off | yes | |
| `bloodmoon/no-missing-wait` | warn | yes | |
| `bloodmoon/no-random-past-end` | warn | yes | |
| `bloodmoon/no-server-only` | warn | yes | |
| `bloodmoon/no-stale-character` | warn | yes | |
| `bloodmoon/no-tree-walk-each-frame` | warn | yes | |
| `bloodmoon/no-uncleared-player-map` | warn | yes | |
| `bloodmoon/no-unknown-child` | warn | yes | |

### `bloodmoon/no-find-abstract-class`

```ts
character.FindFirstChildOfClass("BasePart");  // reported: always undefined
character.FindFirstChildWhichIsA("BasePart"); // a Part, a MeshPart, ...
```

`FindFirstChildOfClass()` and `FindFirstAncestorOfClass()` compare `ClassName`. That of a part is `Part` or `MeshPart`, never `BasePart`,
which is only what these classes have in common. The types accept it all the same.

Which classes are so follows from the `@rbxts/types` of the project: `new Instance()` does not take them, they are no services, and
other classes extend them. `StarterPlayerScripts` and `StatsItem` are so too, but Roblox makes instances of them, so the rule leaves them out.

There is no fix, since the code behind such a call never ran, and would from then on.

### `bloodmoon/no-key-press-while-typing`

```ts
UserInputService.InputBegan.Connect(input => {                    // reported: an E in the chat opens the shop
	if (input.KeyCode === Enum.KeyCode.E) openShop();
});

UserInputService.InputBegan.Connect((input, gameProcessed) => {
	if (gameProcessed) return;
	if (input.KeyCode === Enum.KeyCode.E) openShop();
});
```

`UserInputService.InputBegan` also fires for what the player types in the chat or in another text box. The second parameter, `gameProcessed`, is
`true` then. The rule reports a handler that compares the key with a letter, a digit, Space or Shift, and does not use that parameter.

The handler can stand in the call, or be a function or a method of the same file. What it calls in the file counts too. It can also be given to a
function that takes the event and the handler, one behind the other, such as `useEventListener`.

Shift is a smaller mistake: it writes nothing by itself, but somebody who writes a capital letter begins to sprint. There, ask
`UserInputService.GetFocusedTextBox()`. With Shift Lock on, `gameProcessed` is `true` for Shift also when nobody types, and returning early would switch
sprinting off.

Nothing is said of:

- a handler that asks `GetFocusedTextBox()` or `IsFocused()`, itself or in a function it calls, and a file that uses `TextBoxFocused`,
  `TextBoxFocusReleased` or `Focused`;
- a handler that hands the input to a function of another file or package, which may ask;
- a handler that looks for Ctrl, Alt or Meta with `IsKeyDown()`, or calls `IsModifierKeyDown()`: a shortcut writes nothing;
- a key that is not known, such as one from the player's settings, and one for which nothing happens: `if (input.KeyCode === Enum.KeyCode.L) return;`;
- `InputEnded`. Returning early there would leave a key pressed that was released while the player typed;
- `ContextActionService` and packages with an input of their own. Roblox does not call an action while the player types.

A variable of the file that says whether somebody types is not understood, unless it is set by one of the events above.

### `bloodmoon/no-method-cast`

```ts
interface Shop {
	buy(count: number): number;
}
const shop = { buy: (count: number) => count } as unknown as Shop; // reported: count is the object
```

In Luau a method gets its object as a first argument, and a function in a property does not. The type decides which of the two a call writes: `shop:buy(1)`
or `shop.buy(1)`. After a cast, the type can say one thing and the function be the other. Then all arguments move by one, and neither TypeScript nor the
build tells you. Declare the member in the type of the cast as it is in the source:

- a function in a property, as a property: `buy: (count: number) => number`;
- a method, as a method: `buy(count: number): number`. A `function` that is written in the object, `{ buy: function (count) { ... } }`, is one, too,
  unless it declares `this: void`.
  The methods of Roblox's own objects are all of this kind: `Workspace as unknown as { BulkMoveTo?: (parts: Array<BasePart>) => void }` makes a call
  that Roblox refuses.

The rule looks at the members of an object that is cast, and at a function that is cast by its name. A function that is written directly under the cast is
fine, as in `((count: number) => count) as Shop["buy"]`: the compiler writes it by that type. The rule does not look deeper, into an object in that object,
an array, a map, a record or what a function returns. Of a value that was `any` or `unknown` before the cast, it says nothing.

It is also quiet where the function works all the same, because its code uses neither a parameter nor `this`. And it is quiet about a function that has the
object as a parameter of its own, as in `{ buy: (shop: Shop, count: number) => count } as unknown as Shop`. In Luau that works, though not in JavaScript.

### `bloodmoon/no-missed-players`

```ts
Players.PlayerAdded.Connect((player) => setUp(player)); // reported when this is all

for (const player of Players.GetPlayers()) setUp(player);
```

`PlayerAdded` only fires for players who join after it was connected. On the client, everybody who was in the server before is missed. On the server,
that happens when something waits before the line that connects, and often in a solo playtest. The message says to do the same for each player in
`Players.GetPlayers()`.

This rule is off until you turn it on, since no linter can see how long your server takes to start:

```json
{ "lint": { "rules": { "bloodmoon/no-missed-players": "warn" } } }
```

Nothing is said when the file asks for `GetPlayers()` anywhere, or when another file does and names a function that the
handler gives the player to. A handler that makes no use of the player is left alone, and so is `Once`.

An editor shows fewer of these than `bloodmoon lint`: when the handler gives the player to a function that other files can call too, it cannot know
whether one does.

### `bloodmoon/no-missing-wait`

```ts
// The types of the game: what is in the map when it starts.
declare const CHILDREN: unique symbol;
interface GameMap extends Folder {
	/** @streams */
	readonly Shop: Model;
	readonly [CHILDREN]: { Shop: Model };
}

// In StarterPlayerScripts
const shop = Workspace.Map.Shop;                 // reported
const shop = Workspace.Map.WaitForChild("Shop"); // waits until it is there
```

With [streaming](https://create.roblox.com/docs/workspace/streaming), Roblox sends the parts and models of a map to a player bit by bit. Reading one with a
dot before it is there is an error. The server has all of them from the start.

[`bloodmoon tree`](rojo.md#types-of-the-instances-in-the-game) writes these types, and marks with `@streams` what may come later. Without them the rule has
nothing to say. If you write them yourself: children stand under `[CHILDREN]`, a global `unique symbol`. A model that comes with all that is in it has
`@streams whole`, with no mark inside it, and a mark on an index such as `` [name: `Tile${number}`] `` counts for each name that fits.

It reports a child that is read from `Workspace` when all of this is known:

- only players run the file, going by your Rojo project, as for [`bloodmoon/no-server-only`](#bloodmoonno-server-only);
- the file runs when the player starts: it is a `.client.ts`, or one of these imports it, directly or not. A file that only `require` loads may run much
  later. With `addPaths()` of Flamework, each file counts;
- the code runs as soon as the file does: at the top of it, in a function that is called there, or in `onInit` or `onStart` of a Flamework class.

Nothing is said when the code may already have waited, in this file or in those that load together with it:

- the name of the child stands in a call, a comparison, a list or a constant, as in `WaitForChild("Shop")` or `if (map.FindFirstChild("Shop"))`. A
  template such as `` FindFirstChild(`Tile${n}`) `` counts for each name that fits;
- something waits before it, such as `task.wait(5)`, an event or an `await`. A module that is imported before the read may do this at its top;
- the files use `RequestStreamAroundAsync()`;
- the files use `Workspace.PersistentLoaded`, and the child is a model that comes with all that is in it (`@streams whole`).

Waiting for the game to load is not waiting for the map. After `game.Loaded`, parts near the player may still be missing, so it does not make the rule quiet, and neither does
`game.IsLoaded()` or a loop that only asks it. After `Workspace.PersistentLoaded`, only models set to `Persistent` are sure to be there. The types do not tell them from
`Atomic` ones, so an atomic model is left alone too, although it may still be missing. In all other cases, wait for the child itself: `Workspace.Map.WaitForChild("Shop")`.

It is also quiet in a `try` or a `pcall`, also when only the call of the function stands in one, in a handler of an event, which may run long after, and in code that both sides run.

The types tell what is there when the game starts. What a script adds or destroys later is not in them.

In an editor the rule is silent, because a file that it has not read may wait. `bloodmoon lint` reads them all.

There is no fix, since waiting stops the code behind it as well. A wait for something far away may never end, and with a time limit, as in
`WaitForChild("Shop", 5)`, you get `undefined` when the time is over.

### `bloodmoon/no-random-past-end`

```ts
const map = maps[math.random(0, maps.size())];     // reported: sometimes undefined
const map = maps[math.random(1, maps.size())];     // reported: never the first one, and sometimes undefined
const map = maps[math.random(0, maps.size() - 1)];
```

`math.random()` and `NextInteger()` of a `Random` can give both of their ends. In Luau a list begins at 1, so the second line is right there.
In TypeScript an array begins at 0. With ten maps, both lines give `undefined` about one time in ten, which a short test often misses.

It looks at the index of an array or a tuple, and at what `remove()` and `unorderedRemove()` are given. It counts what is added or
subtracted, so `maps[math.random(1, maps.size()) - 1]` is right. The size can be that of the same array, that of the `Map` or `Set`
behind `Object.keys(map)`, or a number where the code says how long the array is: `["a", "b"][math.random(0, 2)]`. A `const` of the same function is followed.

Nothing is said of:

- `maps[math.random(1, maps.size() - 1)]`, which leaves out the first element, maybe on purpose;
- an index in a `const` that the file compares with something, as in `if (index < maps.size())`;
- an array that may have grown between the `const` and its use: something is added to it, it is given to a function, a function of the
  program is called, or the code waits;
- `maps[math.random(0, maps.size())] = map`, which may add an element on purpose;
- a size that came from a parameter, a `let`, a field or another file, and an array that goes by two names.

There is no fix. `math.random(0, -1)` is an error, so with an empty array the right line fails where the wrong one gave `undefined`.
Check for an empty array first if there can be one.

### `bloodmoon/no-server-only`

```ts
// In StarterPlayerScripts
import { ServerStorage } from "@rbxts/services"; // reported

const maps = ServerStorage.WaitForChild("Maps"); // waits forever
```

What is in `ServerStorage` and `ServerScriptService` never gets to a player: Roblox does not
[replicate](https://create.roblox.com/docs/reference/engine/classes/ServerStorage) it. A script of the player can ask for the service, but finds nothing in it.
What both sides need belongs in `ReplicatedStorage`.

```ts
const store = DataStoreService.GetDataStore("Saves"); // reported: an error
```

A data store or a memory store is another matter: Roblox says that only the server can use them, and that a script of the player gets an error, on its pages about
[data stores](https://create.roblox.com/docs/cloud-services/data-stores) and [memory stores](https://create.roblox.com/docs/cloud-services/memory-stores).
Call it on the server, and send the player what it needs with a remote. The rule reports
`GetDataStore()`, `GetGlobalDataStore()`, `GetOrderedDataStore()` and `ListDataStoresAsync()` of `DataStoreService`, and `GetHashMap()`, `GetQueue()` and
`GetSortedMap()` of `MemoryStoreService`. A `pcall` around it changes nothing. To have the service without such a call is fine.

The rule looks at files that only players run, going by your Rojo project:

- those in `StarterPlayerScripts`, `StarterGui` and `ReplicatedFirst`;
- in `StarterPack` and `StarterCharacterScripts`, each `.client.ts`. The server runs scripts there, too, and they may load the modules beside them;
- any other module that these files import and no other file does. This is only known when you run `bloodmoon lint`: an editor does not see
  every file that imports the one you have open.

A `.server.ts` runs on the server wherever it is, so nothing is said of it or of what it imports. An import that only takes types does not count.

A spec, `*.spec.ts` or `*.test.ts`, is no part of the game: nothing is said of it, and what it imports does not count. When a test uses what its side does
not have, [`bloodmoon test`](https://bloodmoon-rbx.dev/docs/integrations/tests/#server-or-player) says so.

It reports each `game.GetService("ServerStorage")`, `game.ServerStorage` and import from `@rbxts/services` once, and not each use. Of a store it
reports each call. It is quiet where the
code asks for the side first: inside `if (RunService.IsServer())`, after `if (!RunService.IsServer()) return;` or after an `assert` of it.
It does not follow calls: a function that opens a store is reported, also when it is only called where the code asked for the server.

### `bloodmoon/no-stale-character`

```ts
const character = player.Character ?? player.CharacterAdded.Wait()[0]; // reported
RunService.PreRender.Connect(() => aim(character));

RunService.PreRender.Connect(() => {
	const character = player.Character;
	if (character) aim(character);
});
```

A player gets a new character at each respawn. A constant at the top of a file keeps the first one, so all works until the player dies
once. The same goes for what is in a character, such as its `Humanoid`.

It looks at constants at the top of a file that come from `player.Character` or `player.CharacterAdded.Wait()`, and at a `let` that nothing
assigns again. It reports one, at its name, when the program still uses it after the file has run: in a function, a loop without an
end, a field of a class, or an object or a property that keeps it. That can be in another file that imports it. A character that is used
once at the top of a file is fine, as in `setup(character); player.CharacterAdded.Connect(setup);`.

The file must be known to run once for each player, by the Rojo project: in `StarterPlayerScripts`, `ReplicatedStorage` or `ReplicatedFirst`.
Scripts in `StarterCharacterScripts`, `StarterGui` and `StarterPack` run again for each character, so there it is right.
Nothing is said in a package, or when the Rojo project does not have the file.

It does not see:

- a character that comes from a function, as in `const character = getCharacter(player)`;
- one in a field of a class that is filled in once, or in a constant of a function;
- one that is given to a function or a class at the top of a file, which may keep it;
- in an editor, one that only other files use later: it reads a file and what that imports, not who imports it. `bloodmoon lint` finds these.

In a game where nobody respawns the first character is the only one. Switch the rule off there.

### `bloodmoon/no-tree-walk-each-frame`

```ts
RunService.Heartbeat.Connect(() => {
	for (const part of car.GetDescendants()) paint(part); // reported
});

const parts = car.GetDescendants();
RunService.Heartbeat.Connect(() => {
	for (const part of parts) paint(part);
});
```

`GetDescendants()` goes through everything below an instance, and `FindFirstChild(name, true)` searches it. The bigger the tree, the longer that takes,
and here it runs in every frame. The message says to do it once, outside. When the tree changes, `DescendantAdded` and `DescendantRemoving` keep the
list right, and `CollectionService` finds instances by a tag. Roblox has more on this under
[High frequency events](https://create.roblox.com/docs/performance-optimization/improve).

What runs in every frame is a function connected to an event of `RunService` such as `Heartbeat` or `PreRender`, one given to `BindToRenderStep`, and
the methods `onTick`, `onRender` and `onPhysics` of a Flamework class that implements their interface. The functions and methods that these call count
as well. When the walk is in another file, the call that leads there is reported.

Nothing is said of a walk that does not run in most frames:

- one with a condition around it, such as `if`, `&&`, `??` or a `switch`;
- one behind an early `return` or `continue` that compares with a clock or a counter, looks into a `Set` or a `Map`, or checks something that the
  function itself changes, as in `if (target === last) return; last = target;`;
- one for each element of a list that the function filters, fills from nothing or clears, since that list is mostly empty;
- one in a handler that disconnects itself.

An early `return` for something that is missing or switched off does not count, since the walk then runs in all the other frames.

`GetChildren()` and `GetTagged()` are never reported.

### `bloodmoon/no-uncleared-player-map`

```ts
const lastShot = new Map<Player, number>(); // reported when this is all
export function shoot(player: Player) {
	lastShot.set(player, os.clock());
}

Players.PlayerRemoving.Connect((player) => lastShot.delete(player));
```

A `Map` or a `Set` keeps its entry for a player who left, and with it the `Player` itself. A server that runs for days keeps one for each
visitor, which a short test does not show. The message says to delete the entry in `Players.PlayerRemoving`.

It looks at maps and sets with `Player` as key that live as long as the server: a constant at the top of a file, a static field, and
a field of a Flamework service. It reports one that gets entries when nothing in the whole program deletes one, clears it, or puts another map in
its place. `map.set(player, undefined)` deletes, too.

The server must be known to run the file, by the Rojo project: it is in `ServerScriptService` or `ServerStorage`, or a file there imports it. On
the client the player leaves with the game.

Nothing is said of:

- a map in a field of another class, which may go with a round or a match;
- a map that is given to a function, returned, or put into an object or a list, since that code may delete from it;
- a `WeakMap`, whose entries go by themselves;
- a map with `player.UserId` or a character as key, and a map inside another one.

For a field that is not `private`, `delete()` on any member with the same name counts, also on one of another class.

An editor shows fewer of these than `bloodmoon lint`. It reads a file and what that imports, so it cannot know whether another file deletes from the
map. There, the rule only speaks of a constant that the file does not export and of a `private` field.

There is no fix, since only you know what else has to happen when a player leaves.

### `bloodmoon/no-unknown-child`

```ts
// The types of the game: what is in the map when it starts.
declare const CHILDREN: unique symbol;
interface GameMap extends Folder {
	readonly [CHILDREN]: { Shop: Model; "Big Door": Part };
}

map.WaitForChild("Shpo");      // reported: did you mean "Shop"?
map.FindFirstChild("BigDoor"); // reported: did you mean "Big Door"?
map.WaitForChild("Round");     // fine, code may make it
```

A wrong name is no error in TypeScript, since code can make a child of any name. `WaitForChild()` then waits forever, with no more than a
warning in the output, and `FindFirstChild()` gives `undefined`.

[`bloodmoon tree`](rojo.md#types-of-the-instances-in-the-game) writes these types. Without them the rule has nothing to say. If you write them yourself:
children stand under `[CHILDREN]`, a global `unique symbol`. The rule reports a name that is not there, when one that is there differs only by:

- capitals, spaces, `_` or `-`, in names of three letters or more. A `-` right before a digit is a sign, so `X-10` and `X10` are two names;
- one slip in one of its words: two letters swapped or one doubled, in words of four letters or more, or a letter that is missing, too many or wrong inside
  a longer word.

Names such as `Door1` and `Door2`, `SpawnA` and `SpawnB`, `Door` and `Doors`, or `LittleCat` and `LittleHat` are often both meant, so they never count as close.

Nothing is said of:

- a name that the program also has anywhere else, as in `part.Name = "Shpo"`, or that a template such as `` `Shp${kind}` `` can give, when at least three
  letters of it are fixed;
- a name that the program looks for and then copies or moves, as in `templates.WaitForChild("Shpo").Clone()`;
- the name of one of your TypeScript files, or of a folder that holds them in the game, since scripts have no line in the types. So is a child that you take
  as one, as in `require(map.WaitForChild("shop"))` or `… as ModuleScript`. The name of a script in Luau is not known;
- the name of a child somewhere else in the types, which code may move or copy;
- a name that is not written there as a plain string;
- `FindFirstChild(name, true)`, which also finds what is further down.

The types tell what is there when the game starts. What a script adds, renames or destroys later is not in them, nor is what only your place file has,
unless you give it to `bloodmoon tree` with `--place`.

In an editor the rule is silent, because a file that it has not read may make that name. `bloodmoon lint` reads them all.

There is no fix, since a name that is close may still be another one.

## General rules

Those of [ESLint](https://github.com/eslint/eslint) 10.17.0,
[typescript-eslint](https://github.com/typescript-eslint/typescript-eslint) 8.77.0,
[eslint-plugin-unused-imports](https://github.com/sweepline/eslint-plugin-unused-imports) 4.4.1,
[eslint-plugin-simple-import-sort](https://github.com/lydell/eslint-plugin-simple-import-sort) 14.0.0 and
[eslint-plugin-react-hooks](https://github.com/facebook/react/tree/main/packages/eslint-plugin-react-hooks) 7.1.1 that are here,
held to the real ones in the same way. What these only suggest in an editor is no fix, and is not shown.
Rules that need types say nothing of declaration files (`.d.ts`), as the compiler checks none there. ESLint does.

| Rule | Usually | Types | Fix | Options |
|---|---|---|---|---|
| `@typescript-eslint/adjacent-overload-signatures` | off | | | `ignoreAccessors` |
| `@typescript-eslint/array-type` | off | | yes | `default`, `readonly` |
| `@typescript-eslint/await-thenable` | off | yes | | `allowMixedPromiseArrays` |
| `@typescript-eslint/ban-ts-comment` | error | | | see below |
| `@typescript-eslint/consistent-type-assertions` | off | | with `as` | `arrayLiteralTypeAssertions`, `assertionStyle`, `objectLiteralTypeAssertions` |
| `@typescript-eslint/consistent-type-imports` | off | | yes | `disallowTypeAnnotations`, `fixStyle`, `prefer` |
| `@typescript-eslint/dot-notation` | off | yes | yes | see below |
| `@typescript-eslint/explicit-function-return-type` | off | | | see below |
| `@typescript-eslint/explicit-member-accessibility` | off | | with `no-public` | `accessibility`, `overrides` |
| `@typescript-eslint/no-array-constructor` | error | | yes | |
| `@typescript-eslint/no-array-delete` | off | yes | | |
| `@typescript-eslint/no-confusing-non-null-assertion` | off | | | |
| `@typescript-eslint/no-deprecated` | warn | yes | renamed items of enums | `allow`, [see below](#typescript-eslintno-deprecated) |
| `@typescript-eslint/no-duplicate-enum-values` | error | | | |
| `@typescript-eslint/no-duplicate-type-constituents` | off | yes | yes | `ignoreIntersections`, `ignoreUnions` |
| `@typescript-eslint/no-empty-function` | off | | | `allow` |
| `@typescript-eslint/no-empty-object-type` | error | | | `allowInterfaces`, `allowObjectTypes` |
| `@typescript-eslint/no-explicit-any` | error | | with `fixToUnknown` | `fixToUnknown`, `ignoreRestArgs` |
| `@typescript-eslint/no-extra-non-null-assertion` | error | | yes | |
| `@typescript-eslint/no-floating-promises` | off | yes | | `checkThenables`, `ignoreIIFE`, `ignoreVoid` |
| `@typescript-eslint/no-inferrable-types` | off | | yes | `ignoreParameters`, `ignoreProperties` |
| `@typescript-eslint/no-misused-new` | error | | | |
| `@typescript-eslint/no-misused-promises` | off | yes | | `checksConditionals`, `checksSpreads`, `checksVoidReturn` |
| `@typescript-eslint/no-namespace` | error | | | `allowDeclarations`, `allowDefinitionFiles` |
| `@typescript-eslint/no-non-null-asserted-optional-chain` | error | | | |
| `@typescript-eslint/no-non-null-assertion` | off | | | |
| `@typescript-eslint/no-redundant-type-constituents` | off | yes | | |
| `@typescript-eslint/no-require-imports` | error | | | `allowAsImport` |
| `@typescript-eslint/no-this-alias` | error | | | `allowDestructuring` |
| `@typescript-eslint/no-unnecessary-type-assertion` | off | yes | yes | |
| `@typescript-eslint/no-unnecessary-type-constraint` | error | | | |
| `@typescript-eslint/no-unsafe-argument` | off | yes | | |
| `@typescript-eslint/no-unsafe-assignment` | off | yes | | |
| `@typescript-eslint/no-unsafe-call` | off | yes | | |
| `@typescript-eslint/no-unsafe-declaration-merging` | error | | | |
| `@typescript-eslint/no-unsafe-enum-comparison` | off | yes | | |
| `@typescript-eslint/no-unsafe-function-type` | error | | | |
| `@typescript-eslint/no-unsafe-member-access` | off | yes | | `allowOptionalChaining` |
| `@typescript-eslint/no-unsafe-return` | off | yes | | |
| `@typescript-eslint/no-unsafe-unary-minus` | off | yes | | |
| `@typescript-eslint/no-unused-expressions` | error | | | `allowShortCircuit`, `allowTaggedTemplates`, `allowTernary`, `enforceForJSX` |
| `@typescript-eslint/no-unused-vars` | error | | | see below |
| `@typescript-eslint/no-var-requires` | off | | | |
| `@typescript-eslint/no-wrapper-object-types` | error | | yes | |
| `@typescript-eslint/non-nullable-type-assertion-style` | off | yes | yes | |
| `@typescript-eslint/prefer-as-const` | error | | yes | |
| `@typescript-eslint/prefer-namespace-keyword` | error | | yes | |
| `@typescript-eslint/prefer-nullish-coalescing` | off | yes | | `allowRuleToRunWithoutStrictNullChecksIKnowWhatIAmDoing`, `ignoreBooleanCoercion`, `ignoreConditionalTests`, `ignoreIfStatements`, `ignoreMixedLogicalExpressions`, `ignorePrimitives`, `ignoreTernaryTests` |
| `@typescript-eslint/prefer-optional-chain` | off | yes | yes | `allowPotentiallyUnsafeFixesThatModifyTheReturnTypeIKnowWhatImDoing`, `checkAny`, `checkBigInt`, `checkBoolean`, `checkNumber`, `checkString`, `checkUnknown`, `requireNullish` |
| `@typescript-eslint/require-await` | off | yes | | |
| `@typescript-eslint/restrict-plus-operands` | off | yes | | `allowAny`, `allowBoolean`, `allowNullish`, `allowNumberAndString`, `allowRegExp`, `skipCompoundAssignments` |
| `@typescript-eslint/restrict-template-expressions` | off | yes | | `allowAny`, `allowArray`, `allowBoolean`, `allowNever`, `allowNullish`, `allowNumber`, `allowRegExp` |
| `@typescript-eslint/return-await` | off | yes | yes | `"in-try-catch"`, `"always"`, `"never"` or `"error-handling-correctness-only"` |
| `@typescript-eslint/strict-boolean-expressions` | off | yes | | see below |
| `@typescript-eslint/switch-exhaustiveness-check` | off | yes | | `allowDefaultCaseForExhaustiveSwitch`, `considerDefaultExhaustiveForUnions`, `defaultCaseCommentPattern`, `requireDefaultForNonUnion` |
| `@typescript-eslint/triple-slash-reference` | error | | | `lib`, `path`, `types` |
| `array-callback-return` | off | | | `allowImplicit`, `allowVoid`, `checkForEach` |
| `curly` | off | | yes | `"all"`, `"multi"`, `"multi-line"` or `"multi-or-nest"`, and `"consistent"` |
| `dot-notation` | off | | yes | `allowKeywords`, `allowPattern` |
| `for-direction` | error | | | |
| `no-async-promise-executor` | error | | | |
| `no-case-declarations` | error | | | |
| `no-class-assign` | off | | | |
| `no-compare-neg-zero` | error | | | |
| `no-cond-assign` | error | | | `"always"` or `"except-parens"` |
| `no-constant-binary-expression` | error | | | `checkRelationalComparisons` |
| `no-constant-condition` | error | | | `checkLoops` |
| `no-dupe-else-if` | error | | | |
| `no-duplicate-case` | error | | | |
| `no-else-return` | off | | yes | `allowElseIf` |
| `no-empty` | error | | | `allowEmptyCatch` |
| `no-empty-pattern` | error | | | `allowObjectPatternsAsParameters` |
| `no-empty-static-block` | error | | | |
| `no-ex-assign` | error | | | |
| `no-extra-boolean-cast` | error | | yes | `enforceForInnerExpressions`, `enforceForLogicalOperands` |
| `no-fallthrough` | error | | | `allowEmptyCase` |
| `no-global-assign` | error | | | `exceptions` |
| `no-inner-declarations` | off | | | `"functions"` or `"both"`, and `blockScopedFunctions` |
| `no-irregular-whitespace` | error | | | `skipComments`, `skipJSXText`, `skipRegExps`, `skipStrings`, `skipTemplates` |
| `no-loss-of-precision` | error | | | |
| `no-prototype-builtins` | error | | | |
| `no-self-assign` | error | | | `props` |
| `no-sequences` | error | | | `allowInParentheses` |
| `no-shadow-restricted-names` | error | | | `reportGlobalThis` |
| `no-sparse-arrays` | warn | | | |
| `no-unassigned-vars` | error | | | |
| `no-undef-init` | off | | yes | |
| `no-unexpected-multiline` | error | | | |
| `no-unsafe-finally` | error | | | |
| `no-unsafe-optional-chaining` | error | | | `disallowArithmeticOperators` |
| `no-unused-private-class-members` | error | | | |
| `no-useless-assignment` | error | | | |
| `no-useless-catch` | error | | | |
| `no-useless-escape` | error | | | |
| `no-var` | error | | yes | |
| `no-void` | error | | | `allowAsStatement` |
| `prefer-const` | error | | yes | `destructuring`, `ignoreReadBeforeAssign` |
| `prefer-rest-params` | error | | | |
| `prefer-spread` | error | | | |
| `preserve-caught-error` | error | | | `errorClassNames`, `requireCatchParameter` |
| `react-hooks/rules-of-hooks` | off | | | see below |
| `require-yield` | error | | | |
| `simple-import-sort/exports` | off | | yes | |
| `simple-import-sort/imports` | off | | yes | `groups` |
| `unused-imports/no-unused-imports` | off | | yes | see below |
| `unused-imports/no-unused-vars` | off | | | see below |
| `use-isnan` | error | | | `enforceForIndexOf`, `enforceForSwitchCase` |

`@typescript-eslint/dot-notation` has the options of `dot-notation`, and `allowPrivateClassPropertyAccess`,
`allowProtectedClassPropertyAccess` and `allowIndexSignaturePropertyAccess`.

The option `allowWithName` of `no-empty-object-type` is a regular expression, and is not here. Nor are
`commentPattern` and `reportUnusedFallthroughComment` of `no-fallthrough`, and `ignoreDirectives` of
`no-unused-expressions`. ESLint says nothing of a `case` that falls through in a `switch` that is never
reached; here the rule does not look at that.

`no-useless-escape` does not look at regular expressions, which the compiler refuses, and its option
`allowRegexCharacters` is refused with them. For `no-irregular-whitespace` a line ends at a line feed, as for the
compiler. ESLint also ends one at the characters U+2028 and U+2029, so that behind these it counts other lines.

`checksVoidReturn` of `no-misused-promises` is `false`, or an object that switches off a part of it: `arguments`,
`attributes`, `inheritedMethods`, `properties`, `returns` or `variables`. The real `checksConditionals` takes an
object too, with `flagUnions`; here it is only true or false. Nor are the lists of types and functions that are
fine whatever they do: `allowForKnownSafeCalls` and `allowForKnownSafePromises` of `no-floating-promises`, `allow`
of `restrict-template-expressions` and `typesToIgnore` of `no-unnecessary-type-assertion`, nor
`checkLiteralConstAssertions` of the last.

`no-floating-promises` asks for `void save()` where nobody waits on purpose, and `no-void`, which is on, says no to
it. A project with both needs `"no-void": ["error", { "allowAsStatement": true }]`.

Where a program reads a property that a type does not have, or one by a key whose type is a name that means nothing, the
real `no-unsafe-…` rules speak of an "error typed value" or a "type that cannot be resolved". Here that is an `any` like
others. And where a conditional type is given such a name, `no-unnecessary-type-assertion` may see another type than the
real one. The compiler says what is wrong.

`T<any>` given for a `T<string>` is no problem for the `no-unsafe-…` rules here when `T` is a tuple whose items have names,
as in `type T<X> = [first: X]`.

`@typescript-eslint/ban-ts-comment` takes `ts-expect-error`, `ts-ignore`, `ts-nocheck` and `ts-check`, each with `true`,
`false` or `"allow-with-description"`, and `minimumDescriptionLength`. The object `{ "descriptionFormat": "..." }` is
refused. A character is what Unicode calls one: the real rule counts a flag, or a letter with its accent beside it, as
one of them, and here it is two. `@typescript-eslint/triple-slash-reference` takes `always` or `never` for its three
options, and `prefer-import` for `types`.

`allow` of `@typescript-eslint/no-require-imports` and `@typescript-eslint/no-var-requires` is refused, as it is a list
of regular expressions. In `errorClassNames` of `preserve-caught-error` only names are taken, not objects. What
`array-callback-return`, `no-prototype-builtins`, `no-unsafe-enum-comparison`, `prefer-nullish-coalescing`,
`prefer-optional-chain`, `preserve-caught-error`, `strict-boolean-expressions`, `switch-exhaustiveness-check` and
`use-isnan` suggest in an editor is not shown.

`ignorePrimitives` of `prefer-nullish-coalescing` is `true`, or an object with `bigint`, `boolean`, `number` and `string`.
`allowRuleToRunWithoutStrictNullChecksIKnowWhatIAmDoing`, which `strict-boolean-expressions` has too, changes nothing here:
`strictNullChecks` is always on.

`@typescript-eslint/strict-boolean-expressions` takes `allowAny`, `allowEnum`, `allowNullableBoolean`, `allowNullableEnum`,
`allowNullableNumber`, `allowNullableObject`, `allowNullableString`, `allowNumber` and `allowString`. As there,
`allowNullableObject`, `allowNumber` and `allowString` are true when nobody says, and the others false. The real one says of a
value of the type `{}` that "the condition is always true". That is wrong, as it may be `0` or `""`, and
`roblox-ts/lua-truthiness` says so. With both on for a file, here only the second speaks at such an expression, also where
a comment silences it:

```ts
declare const value: {};
if (value) print(1); // only roblox-ts/lua-truthiness
```

Every other report of the rule stays, and without `lua-truthiness` this one does too.

The compiler refuses to read a member of an `any` itself, linter or not. What `no-unsafe-member-access` adds is the
writing of one: `loose.a = 1`.
Of `super()` in a class that extends an `any`, `no-unsafe-call` says nothing here: the compiler refuses it.

`no-unsafe-enum-comparison` and `switch-exhaustiveness-check` look at enums that a program declares with `enum`. Those of
Roblox, such as `Enum.PartType`, are no enums to TypeScript, so neither rule tells you which of their items is missing or
compared with something else. Only `requireDefaultForNonUnion` asks for a `default` in a `switch` over one.

`@typescript-eslint/non-nullable-type-assertion-style` also finds `box() as Box` where `type Box<T = unknown>` and the function
`box` come from another file. The real rule finds that only in the file that declares `Box`: elsewhere TypeScript has two
objects for that one type.

Where a text names a union, such as `1 | "a"`, its members may stand in another order here. TypeScript puts them in the
order in which it first met them. The compiler reads a whole file, and ESLint asks for one type after another.

### `@typescript-eslint/no-deprecated`

It reports what is marked `@deprecated` where the code uses it, with what the mark says. The types of Roblox mark many
old names so. The presets do not have the rule, and here it is on as a warning:

```ts
params.FilterType = Enum.RaycastFilterType.Blacklist; // `Blacklist` is deprecated. renamed to Exclude
player.LoadCharacter(); // `LoadCharacter` is deprecated. LoadCharacterAsync
```

`--fix` writes the new name of an item of an enum that Roblox only renamed, as `Exclude` for `Blacklist` and `None` for `KeyCode.Unknown`:
both are the same item. Everything else is yours to change, as the new way often is not the old one with another name. The real rule
has no fix at all.

Without options, three names of `RaycastParams` and `OverlapParams` pass: `FilterType`, `FilterDescendantsInstances` and `AddToFilter`.
Many projects use them, and they work as before. These lines report them too:

```json
{ "lint": { "rules": { "@typescript-eslint/no-deprecated": ["warn", { "allow": [] }] } } }
```

`allow` is a list of what may be used, as in the real rule: a name, or an object that also says where the type comes from. A list of
your own takes the place of ours, so name the three in it if they shall still pass. To have the same in ESLint, give it the
same list.

```json
{ "allow": ["FilterType", "FilterDescendantsInstances", "AddToFilter", { "from": "package", "package": "@rbxts/types", "name": "BodyVelocity" }] }
```

Code that has to go on with an old name of its own, as a class that still calls its old method, is reported too, as there. Silence it with
a comment, or put the name in `allow`.

A comment for ESLint at one of the three, `// eslint-disable-line @typescript-eslint/no-deprecated`, is not called useless here, as ESLint
may need it.

A name in brackets, as in `params["FilterType"]`, is only allowed by its type, as there. Nothing is said here of the closing tag
of an element such as `</Ui.Old>`, whose opening tag is reported, and of a component with overloads, which ESLint reports when the
one that the element takes is marked.

## Hooks of React

`react-hooks/rules-of-hooks` finds a hook that not every rendering calls: in a condition, behind an early `return`, in a
loop or in a callback, and one that is called outside of a component. It goes by names, as the real one does: `useState` and
`React.useState` are hooks, and a function is a component when its name begins with a capital letter or when it is given to
`memo` or `forwardRef`. It works for `@rbxts/react`, and for `@rbxts/roact` with `@rbxts/roact-hooked` or
`@rbxts/roact-hooks`. Of hooks that a component gets as a parameter, as in `hooks.useState(0)`, it says nothing.

What it says is not the same as the real rule in these places. The first four are for Roblox:

- What is imported from `@rbxts/matter`, `@rbxts/matter-hooks` or `@rbxts/fabric` is no hook of React. `useEvent` of Matter
  is made to be called in a system, also in a loop.
- In a file `*.story.ts` or `*.story.tsx`, the function `story` of an object is a component. UI Labs makes an element of it.
- `Roact.memo` and `Roact.forwardRef` count too when `Roact` is the import of `@rbxts/react` or `@rbxts/roact`. The real one
  only knows the name `React`.
- `use` and `useEffectEvent` get no checks of their own, as `@rbxts/react` has neither, and `use(x)` is no hook. The option
  `additionalHooks`, which is for `useEffectEvent`, is refused.
- A hook that can never be reached is not called conditional. The real one may or may not say so, by how the function looks
  before it.
- In a function with many ways through it, the real one now and then calls a hook in a loop conditional, or says nothing of
  it, because it counts ways and forgets some. And the question whether you called a hook after an early return may stand
  at another hook than there.

Like the real one it says nothing of `while (useA())` and of a hook behind `if (a) throw b`.

## Rules that the compiler stands in for

An ESLint configuration may switch on rules that have nothing to find here, as the compiler refuses all they are about.
Their names are taken without a word (`packages/lint/src/needless.blood`): `no-debugger`, `eqeqeq`, `no-with`, `no-labels`,
`no-unused-labels`, `valid-typeof`, `@typescript-eslint/no-for-in-array`, `no-delete-var`, `no-octal`,
`no-nonoctal-decimal-escape`, those on regular expressions, and `no-implied-eval` with its twin
`@typescript-eslint/no-implied-eval`. The last two are about text that is run as code: `setTimeout("...")` and
`new Function("...")`, which Roblox does not have. The real `@typescript-eslint/no-implied-eval` also reports
`window.setTimeout("...")` on a variable of your own called `window` or `global`, by mistake. That is not said here.

`@typescript-eslint/unbound-method` is none of them, and there is no such rule here. The compiler does refuse most of what
it is about, a method that is named and not called, but not all: it takes `const { go: other } = object`.

`prettier/prettier` does nothing here, and the linter says so: formatting is what [`bloodmoon fmt`](format.md) does.

## Where the real rule is wrong for Roblox

These rules do here what the real ones do, which are made for JavaScript in a browser. Switch them off where
they are in the way.

- `no-dupe-else-if` says that a second `else if (math.random() < 0.3)` can never execute. It can: each call
  gives another number.
- `no-self-assign` says that `part.CFrame = part.CFrame` does nothing. Setting a property of an instance may do
  something, even to what it already is. With `{ "props": false }` the rule leaves properties alone.
- `no-floating-promises` does not know `andThen`, so that it reports `p.andThen(f, onError)`, which does look after
  the failure. `p.then(f, onError)` is the same and passes, as does `p.andThen(f).catch(onError)`.
- `restrict-template-expressions` takes `${part}` and `${position}` for text like `[object Object]`. In Luau it is
  the name of the instance, and the numbers of the `Vector3`. `${tostring(position)}` passes.

`@typescript-eslint/no-this-alias` has one more option there, `allowedNames`, which is refused here. The compiler
refuses the usual name for it, `self`.

`unused-imports/no-unused-imports` says of imports what `@typescript-eslint/no-unused-vars` does, and takes them out.
`unused-imports/no-unused-vars` says the rest. Who has these two switches the first off. All three take `vars`,
`varsIgnorePattern`, `args`, `argsIgnorePattern`, `caughtErrors`, `caughtErrorsIgnorePattern`,
`destructuredArrayIgnorePattern` and `ignoreRestSiblings`, or the word `all` or `local`. They have four more there, which
are refused here: `enableAutofixRemoval`, `ignoreClassWithStaticInitBlock`, `ignoreUsingDeclarations` and
`reportUsedIgnorePattern`. Nothing is said here of names that only a comment `/* global name */` declares.
In `[a as T] = x` the real one takes `T` for something that is written to, and calls it unused when nothing else names
it. Here that is a use.

`@typescript-eslint/array-type` takes `array`, `array-simple` or `generic` for both options.
`@typescript-eslint/consistent-type-assertions` takes `as`, `angle-bracket` or `never` as `assertionStyle`, and `allow`,
`allow-as-parameter` or `never` for the other two, which say nothing beside `never`: there the real one refuses them.
`@typescript-eslint/explicit-member-accessibility` takes `explicit`, `no-public` or `off` as `accessibility`, and an object
`overrides` with one of these for `accessors`, `constructors`, `methods`, `parameterProperties` and `properties`. Its
`ignoredMethodNames` is refused here. `@typescript-eslint/explicit-function-return-type` takes
`allowConciseArrowFunctionExpressionsStartingWithVoid`, `allowDirectConstAssertionInArrowFunctions`, `allowExpressions`,
`allowFunctionsWithoutTypeParameters`, `allowHigherOrderFunctions`, `allowIIFEs` and `allowTypedFunctionExpressions`. Its
`allowedNames` is refused here. `@typescript-eslint/consistent-type-imports` takes `separate-type-imports` or
`inline-type-imports` as `fixStyle`, and only `type-imports` as `prefer`: the other one, `no-type-imports`, is refused.

`simple-import-sort/imports` takes `groups` as there: a list of lists of regular expressions, where `\u0000` stands
before a module that is imported for its effects and behind one that is imported with `type`. It sorts as English does,
but puts names with letters that English does not have behind the others, by their bytes. Like the real one it moves
imports whose modules do something when they load, but for `import "a"`, which keep their order among themselves.
Modules load in the order of the imports and of `export ... from`, so look at that order after `--fix` of this rule or of
`simple-import-sort/exports` if some of yours do something when they load.

An option that is a regular expression means what it does in JavaScript, with the flag `u`. What our engine cannot do is
refused: `(?=...)`, `(?<=...)`, `(?!...)` around more than one character, `\1` and `\p{...}`.

## What `--fix` promises

`--fix` brings no new error of a build, anywhere in the project: no type error, nothing that roblox-ts refuses, and nothing
that Bloodmoon does not support yet. After its changes, and before it writes a file, it checks the whole project again, also
when only some files were asked for. Where an error is there that was not there before, it takes back what it did in that
file. When it did nothing there, it takes back the nearest file it changed among those that the file imports. When there is
none, it takes back everything. It says so, with the error and the rules that had something to fix in the file:

```
src/a.ts: the fixes in this file were taken back, since they would bring an error of types in src/b.ts: TS2322: Type 'string' is not assignable to type 'number'. They came from: curly, prefer-const. With the right one of these off, --fix makes the others.
```

The problems are still reported. Errors that were there before stay, and hold nothing back. When a fix gives one of them
another text, it counts as new, unless only the number in a name such as `[Symbol.123]` or `@@123` changed. What is refused
in a file that had a type error before the fixes counts as new too: nobody can tell whether it was there already.

What is refused is only looked for in a project without a type error, as in a build. When a type error is left after the
fixes, `--fix` checks the types alone, and the next errors show once that one is gone.

One fix can make room for another, so `--fix` goes over a file again after its fixes, ten times at most, as ESLint does. A
chain of more than ten `else if`, which `no-else-return` takes apart with `allowElseIf: false`, needs a second `--fix` for
the rest.

`--fix` does not look for:

- what Flamework or another transformer refuses, or makes of the code: it checks the code as you wrote it;
- what depends on where Rojo puts a file, such as an import from a place that the file cannot reach. No fix moves a file;
- code that behaves otherwise. Some fixes mean to change that, such as `wait()` to `task.wait()`.

## Where our fix is not the plugin's

The problem has the same rule, place and text here too. Only the fix is another, where the plugin's would
break the code or change what it means: ours writes it right, or there is none. Everywhere else it is the
same, also in its spaces.

- `misleading-lua-tuple-checks`: after a line that ends without a semicolon, `x = get()` becomes
  `;[x] = get()`, and `a as T && b` becomes `;(a as T)[0] && b`. `(x) = get()` becomes `[x] = get()`, not
  `([x]) = get()`. None for a type of the program's own called `LuaTuple` that is marked as one and is no array.
  `const x = get()` becomes `const [x] = get()` only where the program just asks whether there is an `x`, as in `if (x)`.
  Where it reads more, as in `x[1]`, `use(x)` and `return x`, or gives `x` something else later, there is none, and `if (x)`
  becomes `if (x[0])`. Then the plugin's fixes do both at once: `const [x] = get()` and `if (x[0])`. `x = get()` has one where
  `x` takes only the first value, as `let x: boolean` does.
- `no-any`: none without `fixToUnknown`, and none where `unknown` does not do for `any`: in the parameters of a
  function type, as in `(...args: any[]) => void`, for `any` in `T[any]`, `[K in any]`, `Record<any, T>` and
  `any extends T ? A : B`, and for a cast to `any` in a place that asks for a type.
- `no-for-in`: `for ((k) in (o))` becomes `for ((k) of (o))`, not `for ((k of o))`, and `for (k in a, b)` becomes
  `for (k of (a, b))`. Comments between the two stay.
- `no-function-expression-name`: none for a function that uses its own name, such as one that calls itself.
  `function*name() {}` becomes `function*() {}`, not `function() {}`.
- `no-implicit-self`: none for `a:(b)()`, `a:new B()` and `a:"b".c()`, where no name follows the colon. A comment
  beside the colon stays.
- `no-object-math`: `2 * (a + b)` becomes `(a + b).mul(2)`, not `a + b.mul(2))`. `(2) * a` becomes `a.mul(2)`,
  `a * (2 + n)` becomes `a.mul(2 + n)`, `-(a + b)` becomes `(a + b).mul(-1)`, `await p + a` becomes
  `(await p).add(a)`, `a + (f(), b)` becomes `a.add((f(), b))`, and `(a) /* + */ + (b)` becomes `(a).add(b)`.
  None where the other operand is of a type of the program's own that is called `Vector3` or the like.
- `no-post-fix-new`: `(X.new)()` becomes `new X()`, not `new X)()`. `f().X.new()` becomes `new (f().X)()`, not
  `new f().X()`. None for `X?.new()`, `X.new?.()`, `a?.X.new()` and `super.new()`, and none where `X` has some
  `new` after all, such as `{ new: any }`.
- `no-private-identifier`: none for a name that an interface called like the class has too, and none for `#new`
  and `#__index`, which the compiler keeps to itself.
- `no-user-defined-lua-tuple`: `(a) as LuaTuple<[T]>` becomes `(a)`, not `(a`, and stays where `a` is not known to
  fit without the cast. `$tuple((a, b))` becomes `[(a, b)]`, and comments in the parentheses stay. None where
  the type tells what other code returns: in `() => LuaTuple<[T]>`, `type A = LuaTuple<[T]>`,
  `IterableFunction<LuaTuple<[T]>>` and `f<LuaTuple<[T]>>()`, on an overload, in a class that implements an
  interface, and on a function that is an argument or in an object. `$tuple` has a fix only when the function
  around it has one. None for a `LuaTuple` or a `$tuple` of your own that is still reported, none for `LuaTuple<[boolean, any]>`, nor
  for `LuaTuple<[boolean, T]>` where `T` is a type parameter, which may be given an `any`: roblox-ts refuses
  `const [a, b] = get()` where `get` returns a list with an `any`, and takes a tuple with one. None for
  `LuaTuple<A | B>`, also behind a name for the type: with `[true, ...Array<defined>] | [false, ...Array<undefined>]`,
  `x[1] as defined` after `if (x[0] === false)` is right for the tuple and an error for the list.
- `prefer-get-players`: none for a `Players` that is not known to have `GetPlayers`.
- `prefer-task-library`: none where `declare global` gives `wait`, `delay` or `spawn` other parameters, or where the file has
  another `task`.
- `size-method`: `(a ?? b).length` becomes `(a ?? b).size()`, not `a ?? b.size()`, and `a?.length` becomes
  `a?.size()`, not `a.size()`. None where no call can stand, as in `a.length = 0` and `(map.size as F)()`.
- `@typescript-eslint/array-type`: `keyof(A | B)[]` becomes `keyof Array<A | B>`, not `keyofArray<A | B>`, and
  `[ReadonlyArray<A>?]` becomes `[(readonly A[])?]`. None where the file has another `Array` or `ReadonlyArray`.
- `@typescript-eslint/consistent-type-assertions`: `<A>a | b` becomes `(a as A) | b`, not `a as A | b`, where `A | b` is a type. So
  does `<A>a & b`, and `<A>a ? -b : c`, where TypeScript takes the `?` for a part of the type. `<A>{ b: 1 }` where a statement
  begins becomes `({ b: 1 } as A)`, not a block, and `return<A>a` becomes `return a as A`, not `returna as A`. None when a
  comment stands in `<A>` or around what follows it.
- `@typescript-eslint/consistent-type-imports`: `import a, { B }from "c"` becomes an `import a from "c"`, not
  `import afrom "c"`. None when a comment `//` stands between `a` and its comma.
- `@typescript-eslint/dot-notation` and `dot-notation`: none for `a["b"]` where `b` is private or protected and `a.b` may not
  be read there. TypeScript allows only the brackets.
- `@typescript-eslint/explicit-member-accessibility`: none where the member would go on with the field before it, as
  in `a = b`, then `public [c] = 1` on the next line.
- `@typescript-eslint/no-array-constructor`: none for `new Array(5, 0)`, which in Roblox is a list of five 0 and not
  `[5, 0]`. `new Array()` becomes `[]` only where the place says what the list holds, as in
  `const a: number[] = new Array()`.
- `@typescript-eslint/no-deprecated`: `Enum.RaycastFilterType.Blacklist` becomes `Enum.RaycastFilterType.Exclude`. The real rule has no fix.
- `@typescript-eslint/no-explicit-any`: none for `keyof any`, unless the program declares a type `PropertyKey`
  for all files. The real one writes that name, which the declarations of Roblox do not have.
- `@typescript-eslint/no-inferrable-types`: none for `a: string = String(b)`, nor with `Number`, `Boolean`, `NaN`
  and `Infinity`, unless they are the library's. Roblox has none of them, so they are the program's own, and
  without its type `a` may get another. None for `const a: number = 2` and the like either: without its type
  `a` is 2 and no `number`, and `a === 1` is an error. None for `let a: undefined = undefined`, which would be
  `any`. None for the parameter of a function that something takes, as in `use((n: number = 1) => n)`: without its type `n`
  has the one that `use` asks for, which may be `any`.
- `@typescript-eslint/non-nullable-type-assertion-style`: none for `make() as A` where the call takes its type from the `as A`,
  nor for `(b ? "x" : undefined) as "x"`, which would be any `string`, nor for a method that is not called, as
  `(a?.b as F)`: the compiler refuses `a?.b!`. None where a value has the type of a type parameter and `string` is what that
  one extends, nor for something that is assigned to. None where the next line begins with `(`, `[` or a backtick and would
  become a part of it, nor when a comment would be lost. None for `const next = at.find() as A; at = next` in a loop, nor for
  `const deeper = walk(n - 1) as A; return deeper` in a `walk` without a written return type: only the `as A` keeps
  TypeScript from going round in a circle there. It is left in some places where it could go.
- `@typescript-eslint/no-wrapper-object-types`: none for `String` and `Number`. A condition on a `string` also asks
  whether it is empty, one on a `number` whether it is 0, and one on a `String` or a `Number` neither, so that the
  code would do something else. None for a type of the program's own that it declares for all files.
- `@typescript-eslint/prefer-as-const`: `"a" as ("a")` becomes `"a" as const`, not `"a" as (const)`, and
  `"a" as"a"` becomes `"a" as const`, not `"a" asconst`.
- `@typescript-eslint/prefer-optional-chain`: the Luau is another text afterwards, often a longer one, and does the same. So
  there is none in the places below. They are rare: in 129 public projects the real rule has a fix for 433 of its 862 problems,
  and ours leaves out one of them, for the third reason.
  - where what stands in front may be false in another way than `undefined`: a `string`, a `number`, a `boolean`, an `any`;
  - where something would be done less often, as in `next() && next().a` and `a[i++] && a[i++].b`;
  - for `a !== undefined && a.b`, which gives `false` where `a?.b` gives `undefined`, and for `a && a.b !== undefined`,
    except in a condition or behind `!`, where only the truthiness counts;
  - for `a && a.b!`, `super.a && super.a()`, comments in between, and parentheses such as `(b && a) && a.b`.
- `no-undef-init`: none for `let a = undefined` where `a` is exported, or where a function or a class inside uses it. As `let a;`
  it would be an `any` there.
- `prefer-const`: none for `let { a: { b, c } } = o, d = 1` when something writes to `d` later. The rule counts
  what it reports, and there it comes to as many as it counts parts of the declaration.
- `simple-import-sort/imports` and `simple-import-sort/exports`: where the last one is not ended with `;` once they are
  sorted and more code stands on its line, that code goes on a line of its own.
- `unused-imports/no-unused-imports`: `import a, { b }from "c"` becomes `import a from "c"`, not `import afrom "c"`. None
  between a statement that ends without a semicolon and a line that would then belong to it, such as `(a as F)()`.
- `no-extra-boolean-cast`: after a line that ends without a semicolon, `!!(a = b) ? f() : g()` becomes
  `;(a = b) ? f() : g()`. None for `if (!!f)` where `f` is a function or a promise that is always there and what
  follows does not use it: the compiler refuses `if (f)`. None for `!!{ a }.a ? f() : g()` where a statement or
  the body of an arrow function begins, which would be a block.
- `curly`: none for braces around only a type, an interface or an enum. TypeScript wants the first two in a
  block, and an enum would be declared for the code around. None for `if (a) { ; }` either: `if (a) ;` is an
  error.
- `@typescript-eslint/no-unnecessary-type-assertion`: none for `let a: number | undefined = b!`, nor with `as` or
  where `a` is assigned: from there on `a` is a `number`, and without the `!` it is not. None in what a generic call
  is given, as in `state({ a: 1 as number | undefined })`, whose type may follow from it. None for
  `let a = (b ? "x" : "y") as "x" | "y"`, which would be any `string`. None for `({ x } = {} as T) => x`,
  where `T` says what `x` is, nor for `[a, b] = c as T`, which tells what `a` and `b` are from there on. None for
  `new Box() as Box<string>`, where nothing else says that it holds a `string`, nor for `new Box(0 as number)`, which would hold
  a `0`. None for `(a.b as number) = 1`, which also passes where `b` is `readonly`. None where
  the next line would belong to it, as in `const a = b as F` with `(c)` below. `a === (b ?? c) as unknown as T` becomes `a === (b ?? c)`, not
  `a === b ?? c`. `return<T>a` becomes `return a`, and `a!in b` becomes `a in b`.
  None for `a ?? (b as T)` where nothing says what the whole may be: `b` may be `undefined`, and the rule only looks at `a`. None
  for `a in (b as object)` and the like where `b` was an `unknown` before `if (b)`, since it may still be a text.
  None for `a as A | undefined` where `a` may also be a `B`, even if each `B` fits an `A`.
  None in the loop and the `walk` that `non-nullable-type-assertion-style` leaves alone, for the same reason.
- `@typescript-eslint/return-await`: none for `return await // why` with the value on the next line. Without the
  `await` the `return` would be alone, and give nothing. With `"always"`, none for a promise that holds a type parameter: `await`
  makes an `Awaited<T>` of the `T`, which is an error in a function that returns a `Promise<T>`.
- All of the plugin's: `return(a).length` becomes `return a.size()`, not `returna.size()`.

## Adding a rule

For one of our own, which no plugin has, the group is `packages/lint/src/speed.blood` or, about Roblox, `packages/lint/src/engine.blood`. The examples are in
`packages/lint/src/speed_tests.blood` and `packages/lint/src/engine_tests.blood`. A new place where the Luau does something else than the TypeScript says is a
case of `bloodmoon/no-miscompiled`: a function in a `lint/rules/miscompiled_*.blood` that `packages/lint/src/rules/no_miscompiled.blood` calls, with its
examples in `packages/lint/src/rules/no_miscompiled_tests.blood` and the proof in a `tests/fixtures/miscompiled_*.ts`, which `node tests/scripts/run.mjs miscompiled` runs
beside JavaScript. For the others, see the steps below.

Every rule in the tables above also needs its words and an example in `apps/site/src/lib/rule-examples.mjs`: without them the website does not
build. `node apps/site/check-rules.mjs PROGRAM` lints the examples, and `node packages/docs/copy.mjs` brings them into `bloodmoon docs`.

1. Write `tests/fixtures/lint/NAME.ts` with what the rule should and should not say, and run
   `node tests/reference/eslint/refresh.mjs NAME`. The first line names rules that are not `roblox-ts/NAME`, with their
   options: `// rules: prefer-const, roblox-ts/prefer-get-players [{ "validateType": true }]`.
   Where the rule's fix is wrong, put the case in a fixture that says `// fixes differ: WHY` below its first
   line, what ours writes in `packages/lint/src/repairs_tests.blood`, and a line in the section above.
   `// unused comments: warn` there has comments that silence nothing reported too.
2. Give it a file of its own in `packages/lint/src/rules/`, with a function that looks at one node, and its lines in the file
   of its group: `packages/lint/src/roblox_rules.blood`, `packages/lint/src/written_types.blood`, `packages/lint/src/names.blood`, `packages/lint/src/style.blood`,
   `packages/lint/src/conditions.blood`, `packages/lint/src/statements.blood`, `packages/lint/src/promises.blood`, `packages/lint/src/values.blood`, `packages/lint/src/written.blood`,
   `packages/lint/src/own_names.blood`.
   `packages/lint/src/rules.blood` lists the groups and says what is known of a rule. Its `kinds` are the kinds of nodes that the
   function looks at, `kinds: [.Call, .New]`, by the names of `packages/lint/src/kinds.blood`: the rule is asked at no others. Have the
   function look at the kind first, before it asks for anything else. `blood test packages/lint/src/kinds_tests.blood` then finds a
   kind that you forgot. It does not for a rule that leaves quietly without types or a tree of the game: such a rule needs its own test
   for each kind. A rule without `kinds` is asked at every node, which makes each run slower. Its usual level comes from the
   presets. `packages/lint/src/found.blood` has what it reports with, `packages/lint/src/types.blood` what it can ask of types,
   `packages/lint/src/asked.blood` what the place of an expression asks for, `packages/lint/src/what_waits.blood` what is a promise,
   `packages/lint/src/same_code.blood` whether two expressions are the same, and `Look.learn_names` who declares, reads and
   writes each name of the file: `packages/lint/src/names_of_a_file.blood` answers every question about names. `packages/lint/src/flow.blood` says which
   code can run after which. ESLint's tree
   has no parentheses: `bare` and `around` step over them.
3. `blood test packages/lint/src/golden_tests.blood`, then the table above.
4. `node tests/reference/eslint/public.mjs --rules NAME` compares the rule with the real one over the public projects of
   `tests/fixtures/public.json`: rule, place and text of every problem.
5. For a rule with a fix, `node tests/reference/eslint/fixes.mjs` builds the public projects, repairs them with `--fix` and builds them
   again. A new error is a mistake of ours, and so are fixes that `--fix` took back because they would have brought one, and
   a second `--fix` that still changes something. It tells two things apart: a project that builds before shows also what
   became of its Luau, and one that has errors before shows only whether the types say more than they did. What changed is
   in `tests/reference/roblox-ts/fixed`, rule by rule.
