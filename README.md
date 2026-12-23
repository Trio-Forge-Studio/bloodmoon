# Bloodmoon

A TypeScript to Luau compiler written in [Blood](https://github.com/anomalyco/blood). It
follows [roblox-ts](https://github.com/roblox-ts/roblox-ts) `@next`, pinned to
3.0.0-dev-d850993: the same Luau, byte for byte, and the same programs refused. The name is Blood plus the moon Lua is named after.

```sh
blood build -o bloodmoon.exe
./bloodmoon.exe [-p DIR] [--json]        # a project, as `rbxtsc` does
./bloodmoon.exe FILE.ts [-o FILE.luau] [--json]   # one file
```

One file's project is the nearest folder around it whose `node_modules` has
`@rbxts/compiler-types`. `--project DIR` names another: the fixtures here have no packages of
their own, so they need `--project oracle`.

## How it works

`syntax` scans and parses, `check` binds names and checks types, `lower` turns the checked
tree into a Luau tree, and `luau` names temporaries and prints it.

| Where | What |
|---|---|
| `syntax/` | Tokens, comments, the tree and the parser |
| `library/` | Finds a project's declaration files, the way TypeScript does |
| `check/` | Symbols, types, flow narrowing and inference |
| `lower/` | roblox-ts's transformer: expressions, chains, macros, statements |
| `luau/` | The Luau tree, temporary names and the printer |
| `project/` | A project: `tsconfig.json`, which file an import means, and what goes to the output |
| `rojo/` | Rojo project files, and where each file ends up in Roblox |
| `flamework/` | Flamework's transformer: rewrites a checked module before it is compiled. `docs/flamework.md` says what works |
| `rbxts/` | What roblox-ts says when it refuses a program |
| `report/` | Problems for a terminal, one per line, or as JSON |
| `golden/` | What stock roblox-ts makes of each fixture |
| `bench/` | How long each stage takes, and how that grows |
| `oracle/` | A project with stock roblox-ts, for writing `golden/` |
| `oracle-flamework/` | The same with Flamework 1.3.2, for writing `golden/flamework/`; see `docs/flamework.md` |

### The order of evaluation

roblox-ts keeps a value in a variable only when what runs before its use could change it. To
know that, lowering asks what a piece of Luau does: `l.effects(expr)` and
`l.effects_of(statements)` in `lower/effects.blood`, then `l.commute(x, y)`.

| To lower | Call |
|---|---|
| Several expressions that run in order | `l.in_order(a, mut out, ids)`, or `l.ordered` when they are lowered already |
| The arguments of a call | `l.args_in_order(a, mut out, ids)`, which also says what they do |
| A macro, or anything that uses its operands in its own order | `l.plan(operands)`, then `l.settle(...)` |
| A table filled one field after the other | `l.put(mut out, mut table, key, value)`, then `table.done()` |
| A place that is written after a value is worked out | `l.slot(...)`, then `l.steady_slot(...)` |
| An expression whose value is dropped | `l.dropped(expr)` |

What the effects depend on is marked on the Luau tree: which variable a name stands for, and
the facts at the top of `luau/tree.blood`. `l.expr` and `l.declared` mark what they make. A
variable of the program must come from one of them: `luau.name` is for names of the compiler.

### How types compare

Whether one type fits another follows TypeScript's `isTypeRelatedTo`: one function,
`Checker.relate` in `check/relate.blood`, for assignability, comparability, subtypes and
identity. What a class or interface does with each type parameter, unknown properties of
literals and types whose every property is optional are part of it.

| To | Call |
|---|---|
| Ask whether a value of one type can go where another is wanted | `c.assignable(a, from, to)` |
| Ask whether two types overlap, as `===` and `as` do | `c.comparable(a, x, y)` |
| Ask it in another relation | `c.related(a, .Sub, from, to)` |
| Report an expression that does not fit, at the part of it that is wrong | `c.expect_assignable(a, at, expr, given, wanted, code)` |
| Name a type in an error | `c.shown(a, ty)` |

## How far it is

`node golden/conformance.mjs` compiles roblox-ts's own test suite and counts the files that
come out as roblox-ts has them. It also compiles each `it(...)` of the tests on its own, a case,
and each program inside its tests of the compiler, a snippet. `golden/conformance.txt` keeps the
numbers and what stops each other file, case and snippet.
A TEXT argument shows the first difference of those whose path has it.

`node bench/run.mjs` times every stage next to stock roblox-ts, and `node bench/run.mjs grow`
finds what costs more than its share as a program grows.

`node golden/run.mjs` runs the fixtures: their Luau in Lune, their TypeScript as JavaScript.
Both must print the same.

`node golden/fuzz/run.mjs --seed N` compares the two on generated programs, and shrinks each
difference to a few lines. It needs a built `bloodmoon.exe`; the options are at its top.

`node golden/projects.mjs [NAME]` writes what roblox-ts makes of the whole projects in
`golden/projects`, which `projects_tests.blood` compares with. `node oracle/include.mjs` writes
`project/include.blood`, the runtime library that goes into every project.

## What works

Functions, overloads, `this`, closures, interfaces, type aliases, generics, unions and
narrowing, enums, optional chains, every operator roblox-ts takes, all loops, `switch`, object and
array literals with spreads, `text[index]`, destructuring, templates, tagged templates, the array, string, `Map`,
`Set` and value type (`Vector3.add`) macros, `for of` and spreads over arrays, strings, maps,
sets, iterable functions, generators and `$range`, `$getModuleTree`, `new` on
constructors, maps, sets, `Array` and value types, `throw`, `try`, JSX with function and class
components, and `export`ed declarations.

Classes, as declarations and expressions: constructors, parameter properties, fields, methods,
statics and static blocks, `extends`, `super`, `abstract`, generics, the `this` type,
decorators, `instanceof` and `in`, mixins, and classes inside generic functions. The checker enforces visibility, `abstract`, `override`, `implements`, overloads, what a class must
have to extend another, and fields without a value.

Projects compile with `-p DIR` and the options of `rbxtsc`: `tsconfig.json` with `extends`, `paths`,
`rootDirs` and `rbxts`, imports from the sources and from packages, also through links, Rojo project
files with their nested ones, games, models and packages, network boundaries, `include`, and the files
that are copied or removed. Nothing but `include` is written when the code is wrong.

Files import and export in every form: lists, names that are strings, `export default`, `export =`
and the properties of what it gives, `import x = require()`, `import()`, JSON files, and variables
that change. `declare global` in a module, or in one the program imports or refers to, adds to the names and
interfaces every file sees.

Types are worked out as TypeScript 5.9.3 does: conditional types with `infer`, and what their check
says of a branch, type parameters that narrow as the union they are bounded by, mapped types,
indexed access, `keyof`, template literal types, `unique symbol`, every form of tuple, `this`
types and guards, recursive aliases up to TypeScript's limit (TS2589), types that grow each time, and merged interfaces.
Every alias of `@rbxts/compiler-types/types/typeUtils.d.ts` gives TypeScript's answer. The types a
program writes are checked whether it uses them or not: the bounds of their arguments, the keys
they ask for, and the order of a tuple's elements.

Destructuring takes apart all of those in declarations, parameters, assignments and loop heads,
with `...rest` over lists and objects, except a value of type `any` with `[...]`, on which roblox-ts
crashes. Not yet: `...rest` over an object whose type is a type parameter.
After `const [ok, value] = f()`, a test of `ok` narrows `value` as in TypeScript.
What a loop knows about a variable holds after each of its turns, and a function keeps what is
known about a variable that nothing assigns after it.

Types follow control flow through TypeScript's own flow graph (`check/graph.blood`, `check/flow.blood`):
loops, `switch` (also over `true` and `typeof`), discriminants, equality, `typeof`, `instanceof`,
optional chains, conditions kept in a `const`, type predicates, also those a function is without
saying so, assertion functions and calls that never return. A `let x;` and a `[]` without a type take
the types of what is put in them. Uses before assignment and functions that end without a value are
reported.

`LuaTuple` works as roblox-ts has it: `$tuple`, returns, `const [a, b] = f()`, `f()[n]`, spreads and
loops over iterable functions that give one. A generic call or a
callback that would change how many values a function returns is refused, also
in `f<T>` without a call. Not yet: `$tuple(1, ...list)` with an array.

Namespaces work as roblox-ts has them: nested, dotted, declared, with exports that change, with
`import A = N.B` in and out of them, and `export { a as b }` in declared ones. Two may merge, or
one with a function, class, interface or enum, when at most one of them has values. As in roblox-ts, `import T = N.T` for a type reads `N.T` when the
program runs, which fails if `N` only holds types, and an exported alias of a `let` is lost.

`as const` and `satisfies` keep and check what TypeScript does. Symbols work as values and as
computed keys, in objects and classes; `Symbol()` itself has no `@rbxts` declaration. An object
literal is checked for unknown properties at any depth, through arrays, conditionals and unions.

Also `async` functions, `await`, also on what a type parameter stands for, `Promise` with
`Promise.all`, and generator functions with `yield` and `yield*`.

The library is the real one: every global, class, enum and service of `@rbxts/types` and
`@rbxts/compiler-types`, with `GetService`, `Instance` trees, `RBXScriptSignal`, `typeIs` and
`Enum.X.Y`. A macro is found by the global interface that declares it, as roblox-ts does.

## What does not yet

- In projects: declaration files (`declaration`, `composite`), project references, transformers but Flamework's,
  watch mode, `verbatimModuleSyntax` and the other options `project/options.blood` lists.
- `declare module`, and an exported `let` in a namespace written `module A`.
- `jsx` other than `react`, and `jsxImportSource`. `jsxFactory`, `jsxFragmentFactory`,
  `reactNamespace` and the `@jsx` and `@jsxFrag` comments work. As in roblox-ts, a fragment that
  none of them names is made from a variable `Fragment`.
- `import("x")` types, `const` type parameters, and a getter and setter of different types.
- Some refusals carry another message or place than roblox-ts's. Each such case of
  `golden/refused` ends with a comment that says so.

Every declaration file of `@rbxts/types` and `@rbxts/compiler-types` is read, into the tree
TypeScript makes of it (`node oracle/tree.mjs --compare`). A type the checker cannot work out is an error where the
program writes it, and for a library's, only where the program uses it (`check/type_forms.blood`).

roblox-ts fails on `for (const [end] of map)`, and turns a `...rest` parameter of a generator into
Luau that does not load; Bloodmoon refuses both. Two mistakes of roblox-ts with enums are kept,
since the output is
defined to be its own: `CE.A.method()` on a `const enum` reads a table that is not there, and so
does the bare name of a member in a computed initializer.

Anything unsupported is an error with its place in the source, never wrong Luau.

## Problems

In a terminal, problems show with the source line, underlined; anywhere else, one per line.
`--json` prints them as an array instead. As in roblox-ts, type errors come first, and what
only roblox-ts refuses shows once there are none. `@ts-ignore`, `@ts-expect-error` and
`@ts-nocheck` hide errors as in TypeScript, and are then refused themselves.

After a syntax error the parser goes on where TypeScript's would, and reports each one the file has.
A type error says why, in TypeScript's words: which property is missing, where two types part, and
what each overload of a call has against its arguments.
