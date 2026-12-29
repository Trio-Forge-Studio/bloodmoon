# What Bloodmoon supports

What Bloodmoon compiles as roblox-ts does, and what it does not compile yet.

## What works

Functions, overloads, `this`, closures, interfaces, type aliases, generics, unions and
narrowing, enums, optional chains, every operator roblox-ts takes, all loops (with `optimizedLoops` on or off), `switch`, object and
array literals with spreads (also of mapped types, enums, namespaces and classes), `text[index]`, destructuring, templates, tagged templates, the array, string, `Map`,
`Set` and value type (`Vector3.add`) macros, calls of a `Function`, `for of` and spreads over arrays, strings, maps,
sets, iterable functions, generators, what has an iterator of its own and `$range`, `$getModuleTree`, `new` on
constructors, maps, sets, `Array` and value types, `throw`, `try`, JSX with function and class
components, and `export`ed declarations.

Classes, as declarations and expressions: constructors, parameter properties, fields, methods,
statics and static blocks, `extends`, `super`, `abstract`, generics, the `this` type,
decorators, `instanceof` and `in`, mixins, and classes inside generic functions. The checker enforces visibility, `abstract`, `override`, `implements`, overloads, what a class must
have to extend another, and fields without a value. A field without a type takes what its
constructor or a static block leaves in it. Fields and methods whose names are only known at run time
act as an index signature. A declared class can be a function as well. A function can have properties
that assignments next to it declare, as `f.count = 0`, also under a constant key: `f[key] = 0`, where `key` is a name for a
text, a number, a member of an enum or a `unique symbol`. As with roblox-ts, that stops when it runs: Luau cannot index a function.

Projects compile with `-p DIR` and the options of `rbxtsc`: `tsconfig.json` with `extends`, also of what a package exports, `paths`,
`rootDirs` and `rbxts`, imports from the sources and from packages, also through links (which `preserveSymlinks` keeps) and by the
bare name of a folder of `typeRoots` (`"react"` for `"@rbxts/react"`), what a package has under `typesVersions`: the
types for TypeScript 7.1.2, and the path that the Luau imports as roblox-ts finds it on 6.0.3 (but not a `.d.mts` file there: roblox-ts then
imports `x.d.mts`, which no Luau module is called; nor sources for one of the two only), Rojo project
files with their nested ones, games, models and packages, network boundaries, `include`, and the files
that are copied or removed. Where the types of a package are its source, or lead to it, that is compiled too, and its Luau put
beside it. Nothing but `include` is written when the code is wrong. As in roblox-ts,
the types of Roblox are known by where they are: those that a link or a folder further up brings in
are types like any other, so `math.clamp` is a value there and not a builtin.

The runtime library goes to `include/` when the Rojo project has a place for that folder, all of it, as with roblox-ts. A
project with an entry for `out/.bloodmoon` instead gets it there, and only what the game uses: the names after `TS.` in every
Luau file and model that the project puts into the game, and `Promise.luau` only when one of them needs it. It is written after
each build, so it follows an edit. A file that gets the library and does anything else with it than call `TS.name`, and a
model that cannot be read, get the game all of it. What only a place file holds is not seen. The folder of the sources
called `.bloodmoon` is refused there. Our own library, `bloodmoon/...`, and Flamework's `flamework/` folder lie in it, and
in `include/` as before. Other packages that look for the runtime by the name `rbxts_include` are told by a warning. A project
of references alone, without a Rojo project of its own, keeps `include/`.

What is wrong in a `tsconfig.json`, or in one it extends, is told at its line and column. Three things that roblox-ts refuses are
taken: unknown names in `watchOptions` and `typeAcquisition`, `prepend` under `references`, and an option that is written twice
and only wrong the first time.

The projects under `references` are built first, each with its own options, and a project sees only
the declarations of those it refers to. They can be `composite`, have a `declarationDir`, and share a
Rojo project or have their own. When the code of one is wrong, those that need it are not built.

With `declaration`, each file also gets its `.d.ts`: written types as they stand, inferred ones as
TypeScript prints them, by the aliases that made them, with `import("./file").Name` for what the file does not import, only what others can see, and imports by the path of the file they mean. A
declaration that may come out differently is an error at its place. The `.d.ts` files among the
sources go to the output too, printed again as TypeScript prints them, with the same change of paths.
Files beside the project's folder, `rootDirs`, and modules that a file adds to by name get the names TypeScript gives them.
`stripInternal` leaves out what is marked `@internal`. With `removeComments` the Luau has only
the comments roblox-ts adds itself, and a `.d.ts` file only a `/*! */` at its top. With `declarationMap`
each `.d.ts` file of a source gets its source map, also with a `sourceRoot` or a `mapRoot`. What is
wrong with the declarations of a file is said beside its type errors, and before what roblox-ts refuses in it.

JSX is made in every way the option `jsx` names, by the variable of `jsxFactory`, `reactNamespace` or a `@jsx`
comment, and typed by a module where `react-jsx`, `jsxImportSource` or a comment asks for one. As in roblox-ts, a
fragment that nothing names is made from a variable `Fragment`, and only `"jsx": "react"` asks whether what makes the
elements is in scope.

Of the options that ask for more than `strict`, `noImplicitReturns`, `noFallthroughCasesInSwitch`,
`noImplicitOverride`, `noPropertyAccessFromIndexSignature`, `noUnusedLocals`, `noUnusedParameters`,
`noUncheckedIndexedAccess`, `noUncheckedSideEffectImports`, `exactOptionalPropertyTypes`, `emitDecoratorMetadata`, `isolatedModules`, `erasableSyntaxOnly` and `preserveConstEnums` are followed, and so are
`strictPropertyInitialization`, `useUnknownInCatchVariables`, `allowUnreachableCode`,
`allowUnusedLabels`, `noImplicitAny`, `strictFunctionTypes`, `strictBindCallApply`, `noImplicitThis`, `strictBuiltinIteratorReturn`,
`forceConsistentCasingInFileNames` and `useDefineForClassFields` when they are off, the last also where `target` is
before ES2022. An older `target` also has the names `Promise` and `Reflect` kept free where TypeScript needs them, and before ES2016 no `**`
of bigints; one before ES2015 is not followed further than that. With `rewriteRelativeImportExtensions`, or with `allowImportingTsExtensions` beside `noEmit` or
`emitDeclarationOnly`, a module can be named as its file, `./a.ts`. Not yet: `verbatimModuleSyntax`, with which roblox-ts
refuses every `import … from` and every `export` of a value. An option that is not followed is an error, never ignored.
`importHelpers` asks for the module `tslib` where TypeScript does, and changes nothing in the Luau. As with roblox-ts, `noEmit` still writes the Luau, but no `.d.ts` file of a source, `emitDeclarationOnly` changes
nothing. With `allowJs`, a project that has JavaScript is refused on Windows, as roblox-ts does there. So are `.mts` and
`.cts` files, with or without it. On Linux and macOS roblox-ts builds such projects, and Bloodmoon does not: see "Not planned" below.

In a game or a model, a file loads another file of the project by a plain `require` of the instance, `require(ReplicatedStorage.shared.shop)`
or `require(script.Parent.shop)`. A client script waits for `game.Loaded` once, before its first one; a server script and a
plugin never wait. A file in `ReplicatedFirst` waits at each step with `WaitForChild`, and so does every module outside the
server's containers in a game that has code there, and every module in `Workspace`. Packages, and referenced projects that
are packages, are loaded by `TS.import` of the runtime library, which also hands itself to them. A project that is a
package imports its own files with `TS.import` as ever. Hand-written Luau of the project that takes the library from
`_G[script]` gets none from a plain `require`.

Files import and export in every form: lists, names that are strings, `export default`, `export =`
and the properties of what it gives, `import x = require()`, `import()`, JSON files, and variables
that change. `import("x").T` and `typeof import("x")` work as types. `declare global` in a module, or in one the program imports or refers to, adds to the names and
interfaces every file sees. `declare module "x"` in a module adds to what the module `x` of the project or of a package exports.
In a declaration file that is no module it says all that `x` exports, whatever file the name leads to, as `@rbxts/services/plugin` does.
What several files declare together is in the order TypeScript has the files in, so a call takes the same overload.
Two copies of one version of a package, in the `node_modules` of two packages, are one, as for TypeScript.

Types are worked out as TypeScript 5.9.3 does: conditional types with `infer`, and what their check
says of a branch, type parameters that narrow as the union they are bounded by, mapped types,
also over enums, classes and namespaces, indexed access, `keyof`, template literal types, `Uppercase` and its like as
JavaScript changes the case of text, strings with half of a character (`"\uD83D"`), `unique symbol`, every form of tuple, `this`
types and guards, `in` and `out` marks, recursive aliases up to TypeScript's limit (TS2589), types that grow each time, and merged interfaces.
`string & {}`, `number & {}` and the like stay types of their own, so `"a" | (string & {})` keeps its `"a"`, also as the keys of a `Record`.
Every alias of `@rbxts/compiler-types/types/typeUtils.d.ts` gives TypeScript's answer. The types a
program writes are checked whether it uses them or not: the bounds of their arguments, the keys
they ask for, and the order of a tuple's elements. Interfaces must fit what they extend, their
declarations must agree, and properties must fit the index signatures beside them, also the static ones of a
class, with what it inherits and what a namespace of its name exports. A class does not see its type parameters in static members
and in the names of its members. Generic functions
and classes can be passed on (`compose(identity, list)` is generic itself), and `A extends [unknown, ...unknown[]]` gives a tuple.
With `skipLibCheck` a declaration file may name types that are not there. Values of such a type can be used for anything, as
in roblox-ts, which only refuses those of type `any` itself, and declarations keep the name.

Destructuring takes apart all of those in declarations, parameters, assignments and loop heads,
with `...rest` over lists and objects, except a value of type `any` with `[...]`, on which roblox-ts
crashes.
A literal that is taken apart at once may hold only what its pattern names, an empty pattern asks
as much of its value as another, and a default sees only the parameters before its own.
One that stands right of `??` or `||` goes by what stands left of it instead: `({ n } = load() ?? { n: 1, more: 2 })`.
A parameter that is a pattern without a type has the type its defaults say. In a callback it has the one its
context says, which its default must fit.
After `const [ok, value] = f()`, a test of `ok` narrows `value` as in TypeScript.
Parameters that come from one of several lists narrow one another the same way: `(kind, value) => …`.
What a pattern takes from a variable has the type its property is known to have there: `if (o.name) { const { name } = o; … }`.
What a loop knows about a variable holds after each of its turns, and a function keeps what is
known about a variable that nothing assigns after it.

Types follow control flow through TypeScript's own flow graph (`packages/compiler/src/check/flow/graph.blood`, `packages/compiler/src/check/flow/flow.blood`):
loops, `switch` (also over `true` and `typeof`), discriminants, equality, `typeof`, `instanceof`,
optional chains, conditions kept in a `const` (of an imported name they say nothing, as in TypeScript),
type predicates, also those a function is without saying so, assertion functions and calls that never return. A `let x;` and a `[]` without a type take
the types of what is put in them. Uses before assignment and functions that end without a value are
reported, also a getter whose type only its setter says. `==` keeps the types that JavaScript converts, `in` on a type
that says nothing of a member adds `Record<name, unknown>`, and what a test leaves of a union keeps the names of the unions it was made of.

As in TypeScript, `await` takes anything with a method `then` that calls back. What a type predicate, an assertion function or an
index signature may say is checked, and so is what can stand before `=`, `++` and `delete`.

`LuaTuple` works as roblox-ts has it: `$tuple`, returns, `const [a, b] = f()`, `f()[n]`, spreads and
loops over iterable functions that give one. A generic call or a
callback that would change how many values a function returns is refused, also
in `f<T>` without a call.

Namespaces work as roblox-ts has them: nested, dotted, declared, with exports that change, with
`import A = N.B` in and out of them, and `export { a as b }` in declared ones. Two may merge, or
one with a function, class, interface or enum, when at most one of them leaves a value at run time. As in roblox-ts, `import T = N.T` for a type reads `N.T` when the
program runs, which fails if `N` only holds types, and an exported alias of a `let` is lost.
`export as namespace X` in a package's declarations gives files that are no modules the name `X`.
The members of a namespace can be read, written and called by their key too (`N["count"] += 1`), as can those of a value of the type
`typeof globalThis`. `globalThis` itself is refused, as in roblox-ts, after what TypeScript says of `globalThis["x"]`.

Class fields follow the `target` and `useDefineForClassFields` of the project: before ES2022 a field
may read a parameter property, may not name what the constructor declares, and `super(…)` comes first.
What a constructor returns must be such an object (TS2409).
Without `experimentalDecorators` a decorator is refused, as Roblox's declarations have no types for the
newer ones, and so is `new.target`, on which roblox-ts fails.

`as const` and `satisfies` keep and check what TypeScript does. `bigint` works as a type, without its literals. Symbols work as values and as
computed keys, in objects and classes; `Symbol()` itself has no `@rbxts` declaration, and
`Symbol.iterator` and `Symbol.asyncIterator` are the strings `"@@iterator"` and `"@@asyncIterator"`. Any expression may name a member of a class or
an object, with `this`, `super` and `yield` where TypeScript takes them, and that name may be one of several symbols, or text or a
symbol; as in TypeScript, a class has a member to ask for only by a
variable, a property or a literal in the brackets, not by `[("a")]`. A class has the index signatures that an interface of its name writes, and
its members must fit them. A method that both declare takes the calls of both. An object
literal is checked for unknown properties at any depth, through arrays, conditionals and unions.

Also `async` functions, `await`, also on what a type parameter stands for, `Promise` with
`Promise.all`, and generator functions with `yield` and `yield*`. `yield*` goes through lists, sets, maps, strings, iterable functions,
generators and what has a `[Symbol.iterator]` of its own; behind the bare type `Iterable` it has to be one of the last two. A value that may be a list or something else is refused.
`for...of`, `[...x]`, `f(...x)` and `const [a, b] = x` go through a class, an object or an interface with a `[Symbol.iterator]` too. A loop or a
pattern that ends before the iterator does calls its `return`, if it has one. A type that says nothing but `[Symbol.iterator]`, as `Iterable` does, is
refused there: a list, a set, a map or a string may stand behind it, and Luau goes over each in another way. roblox-ts has no Luau for `for await` and `async`
generators, and Bloodmoon refuses them as it does. Their types are checked all the same, with TypeScript's own errors: what
cannot be waited for or gone through, what is wrong with an iterator of your own, and what `yield` and `return` give and take.

The library is the real one: every global, class, enum and service of `@rbxts/types` and
`@rbxts/compiler-types`, with `GetService`, `Instance` trees, `RBXScriptSignal`, `typeIs` and
`Enum.X.Y`. A macro is found by the global interface that declares it, as roblox-ts does. Where the value may be of several types, all of
them need the same Luau: `x.size()` is refused when `x` is a list or an object with a `size` of its own. So is `list[key]()` where `key` is one
of several methods, but not `text[key]()`, as Luau has the methods of texts.

Of our own library, `bloodmoon/maths/random`, in games and models but not yet in packages. A game holds only
the functions it uses. Its functions are imported by name: no `import *`, `import()` or `export … from`. See [library.md](library.md).
Straight from `bloodmoon`: `is<T>(value)`, and the types `u8`, `u16`, `u32`, `i8`, `i16`, `i32`, `f32`, `AnyNumber`, `Between` and `Max`.

- `match` of `bloodmoon`, written out as an `if`, for cases that are written in the call.
- `bloodmoon/maths`: `roundTo`, `moveTowards` and `damp`, whole. The last two can only be called, as the compiler takes another function for
  another type, and a value of type `any` is an error there.
- `bloodmoon/maths/spline/catmull-rom`, `…/bezier` and `…/rounded`, and the curves they give, whole.

On `main`, and held back from every release until a real save has been through a DataStore ([library.md](library.md) says how):

- `toBuffer<T>(value)`, `fromBuffer<T>(data)` and `isBufferOf<T>(data)` of `bloodmoon`.
- `bloodmoon/networking`: `toServer`, `toClient`, `onRefused` and all methods of what they give. A message is made in a `const` at the
  top of a file, or in a field of an object there; elsewhere it is an error. So is a type with something that cannot be sent, such as a function. Not
  supported, and only said on the server while the game runs: messages in a script of an `Actor`.
- `bloodmoon/serialization`: `serializer<T>()` and all that it gives, for the types that `toBuffer` takes. Its methods can only be called, and
  without a spread.

## Known differences

Bloodmoon is not a fork, but much of it is translated into Blood from the projects that
[THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md) names, and it is checked against what
roblox-ts and Flamework write. Where roblox-ts does something
surprising, Bloodmoon does the same, since its output is defined as roblox-ts's. The
exceptions are a few programs on which roblox-ts crashes or writes Luau that does not load;
Bloodmoon refuses those.

- On purpose: the members of a union have the fixed order of TypeScript 7.1, where roblox-ts on TypeScript 5.9.3 has the order in
  which it met the types. It shows in messages, in `.d.ts` files, and in the lists and guards that Flamework writes. The members are
  the same, and so is what the type means. For packed data it matters:
  [`flamework.md`](flamework.md#the-order-of-lists) says how.
- On purpose: in a `.d.ts` file, the `infer T extends X` of a condition nobody wrote gets parentheses where the text
  would otherwise read as something else, as in `() => (infer T extends string) ? T : never`, and `X` names the type
  parameters that are there. TypeScript 6.0.3 writes some of these so that the file does not parse, or says another type.
- On purpose: in `<a b= "C:\new" />`, with a space after the `=`, the string has no escapes, as TypeScript 7.1 reads it and as it
  is without the space. roblox-ts on TypeScript 6.0.3 or 5.9.3 makes `\n` a new line there.
- On purpose: a transformer that Bloodmoon has built in runs when `tsconfig.json` lists it, installed or
  not. roblox-ts warns when it is not, and compiles without it.
  [`transformers.md`](transformers.md#without-the-package) says what is assumed then.
- On purpose: with `incremental` or `composite`, Bloodmoon does not write the `.rbxtsc.tsbuildinfo` file in
  which roblox-ts keeps what it knows of its last build. When there is one and Bloodmoon changes the
  output, it puts something in it that makes roblox-ts build everything once and write it again:
  otherwise roblox-ts could leave Luau of a text that is no longer there. You can go back and forth.
- On purpose: with `declarationMap` and a transformer such as Flamework, the `.d.ts.map` files lead to the
  lines of your source. Those of roblox-ts lead to lines of the text it has after the transformer, which
  is in no file. Without a transformer the maps are the same.
- On purpose: with `incremental` or `composite`, roblox-ts does not look for errors in files that did not change
  since its last build, nor in those that import nothing that changed. Bloodmoon tells you of an error in any file
  at once, as both do when they build from nothing:
  - when you turn on an option that finds more, such as `noUnusedLocals`, you see what it finds in all your files.
    roblox-ts ends well, and says it of each file once you edit that file;
  - when you change a declaration that files see without an import, you see the files that no longer fit it.
    roblox-ts ends well until you edit one of them.
- On purpose: when the output folder is part of the program (`declaration`, and an `exclude` that does not name the
  folder) and there is no `incremental`, a second build with nothing changed ends well. roblox-ts refuses it with TS5055.
  Once anything in the project is new, both refuse it. Name the folder in `exclude`.
- Not decided yet: with an `@rbxts/types` that is too old for `@next`, such as 1.0.925, roblox-ts stops at
  `MacroManager could not find method for vector.add`. Bloodmoon builds the project.
- On purpose: with Flamework, roblox-ts makes only the edited files and those that import them, in watch
  mode and with `incremental`. A file that uses an edited type without an import keeps a guard of the
  old one, until it is saved itself or everything is built. Bloodmoon makes such files again:

  ```ts
  // globals.ts: the edit changes `size` from number to string
  export {};
  declare global { interface LateShape { size: string } }

  // guard.ts: after it, roblox-ts still has t.interface({ size: t.number }) here
  export const isLate = Flamework.createGuard<LateShape>();
  ```

  The same goes for `.d.ts` files with global declarations, and for the guards in a module that another
  file adds to with `declare module`. When such an edit makes a file wrong that
  nobody saved, roblox-ts finds 0 errors and goes on, and Bloodmoon says the error. With
  `assumeChangesOnlyAffectDirectDependencies`, roblox-ts leaves also the files that import the edited
  one through another; Bloodmoon makes them again.
- On purpose: a build after an edit writes what a build from nothing writes, with `incremental` and `--watch` too.
  roblox-ts can leave a file there as it was, though a build from nothing gives it another text. Which of two
  types comes first can hang on nothing but the order of their files in the program, and an import that you add or
  take out can turn these round for files that import neither:

  ```ts
  // mine.ts
  export interface OnInit { onInit: () => void }

  // theirs.ts
  export interface OnInit { onInit(): void }

  // user.ts: the first of the two stays in the list, so this is each.onInit() with mine.ts first, and each:onInit() with theirs.ts
  import type { OnInit as Mine } from "./mine";
  import type { OnInit as Theirs } from "./theirs";
  export function run(mine: Mine, theirs: Theirs) { for (const each of [mine, theirs]) each.onInit(); }

  // a.ts: the first file of the program. With this import, theirs.ts comes before mine.ts
  import type { OnInit } from "./theirs";
  ```

  After the edit to `a.ts`, roblox-ts writes `user.ts` again without `incremental`, and leaves it as it was with it and under
  `--watch`. Bloodmoon knows which files settled such an order, and makes every file again when two of them change places. The
  imports that Flamework adds count as well.

## TypeScript 7.1

Up to 0.1.0-alpha.9 Bloodmoon follows TypeScript 5.9.3. A later version finds the errors of TypeScript 7.1.2, and writes the Luau that
roblox-ts writes on TypeScript 6.0.3, the last one it can run on. These are the places where it does not follow 7.1.2, on purpose:

- **Settings**: those that roblox-ts needs or its projects use keep their meaning, also where 7.1.2 dropped them, such as
  `baseUrl`, `downlevelIteration` and `"moduleResolution": "Node"`. What a project does not say is what it was in 5.9.3.
- **Iterable**: a library whose `Iterable` has one type parameter is taken, as `@rbxts/compiler-types` has it.
- **JavaScript's guards**: no error that only guards the JavaScript TypeScript would write and that 5.9.3 does not give: TS2441 for
  a file's own `Object`, and TS2354 without `esModuleInterop`. `esModuleInterop` keeps its meaning when it is off, by 6.0.3.
- **Receivers**: a function expression takes the `this` it is expected to have, in its type too. TypeScript 6 and 7 leave it out
  where the body has no `this`; then `make(function (by: string) {})`, where a `(this: Button, by: string) => void` is wanted, would
  have no `self` in Luau and still be called with `:`. `tests/fixtures/receivers_wanted.ts` holds it, and its namesake among the declarations.
- **Silent faults**: any other rule of 7 that would give wrong Luau without a word stays as in 5.9.3.
- **Flamework's guards**: a guard takes every value it took before. Where that can't be, the build says so.

TypeScript 7.1 also refuses some code that 5.9.3 takes. Bloodmoon does as it does, with its errors. What to write instead:

- A class as the whole body of an `if` or a loop (TS1156): put it in braces, `if (x) { class C {} }`.
- A property given to a function of a namespace, `N.f.count = 1` (TS2339): use a variable of its own. Luau can't keep a property
  on a function anyway.
- A character put together from its two halves in a template, and compared with the whole one as a type (TS2322): write
  the character whole, `"😀"` or `"\uD83D\uDE00"`.
- A parameter of a callback without a type, where the literal around it fits several types that exclude each other (TS7006):
  write its type, `(v: number) => …`.
- A class that takes its own keys as a type argument of its base, `class Person extends Keyed<Person>` (TS5114, TS5115), or a field
  that is worked out from its own class (TS7022): name the keys, `extends Model<"age" | "name">`, or write the field's type.
- A name declared twice in an interface, once as a method or a getter and once as a property (TS2300), and `??` behind something that is never
  `undefined`, `(m ??= 1) ?? 1` (TS2869): leave one out.

## What does not yet

- In projects: `import *` of an `export =` that can be called with `esModuleInterop`, Flamework in projects
  that refer to each other, transformers but Flamework's, `rbxts-transform-debug` and `rbxts-transform-env`,
  `verbatimModuleSyntax` and the other options `packages/compiler/src/project/options.blood` lists. Of those of `strict`,
  only `strictNullChecks` cannot be turned off.
- Properties of functions whose names a constant or a symbol holds (`f[key] = 1`).
- `{ ...list, 0: x }` and `{ ...list, ...{ 0: x } }`, a number as key beside a spread `Omit<number[], "push">` or the like (`packages/compiler/src/lower/list_keys.blood`).
- Importing from a module declared without a body (`declare module "x";`) and an exported `let` in a namespace written `module A`.
- Some refusals carry another message or place than roblox-ts's. Each such case of
  `tests/fixtures/refused` ends with a comment that says so.

Every declaration file of `@rbxts/types` and `@rbxts/compiler-types` is read, into the tree
TypeScript makes of it (`node tests/reference/roblox-ts/tree.mjs --compare`). A type the checker cannot work out is an error where the
program writes it, and for a library's, only where the program uses it (`packages/compiler/src/check/type_forms.blood`).

roblox-ts fails on `for (const [end] of map)`, and turns a `...rest` parameter of a generator into
Luau that does not load; Bloodmoon refuses both. A file or a
function with more than 200 local variables at once does not load either, nor does one that uses more than 200 variables of the functions
around it, so the variable that is one too many is an error
(`packages/compiler/src/luau/places.blood`). They are counted as Luau does at the levels Roblox uses: no constants, and none that is used no more. Some
files that Luau refuses to load still build without an error: a call with more than 254 arguments, or fewer where many variables are in use, a file
with more than 250 enums, which needs more than Luau's 255 registers, and a function with more than 200 variables like `const v = t && 1`, where
`t` is a table that may be a constant. roblox-ts ends without an
answer where a program uses a variable that `declare` gives a name Luau has not, such as `$a` or `end`: that is an
error at its place.

These mistakes of roblox-ts are kept, since the output is defined to be its own:

- `CE.A.method()` on a `const enum` reads a table that is not there, and so does the bare name of a member in a computed
  initializer.
- Where a namespace that only holds types stands before an exported class of its name, in a namespace `M`, `M.A` is `nil` when the
  program runs: the export is written before there is a class, or not at all when the two stand in different blocks of `M`. Put
  the namespace behind the class.
- When `a.ts` says `export type * from "./b"` and `b.ts` says `export * from "./a"`, neither file exports the values that are its
  own: who imports them gets `nil`, with no error, though TypeScript's types say that they are there. Name the types instead,
  `export type { T } from "./b"`, or name the values, `export { x } from "./a"`, or put what both need into a third file: any of
  these is enough. Two files that both say `export *` without `type` have the same Luau, but a game with them does not start at
  all: roblox-ts's runtime library stops at "Detected a circular dependency chain".

Not planned: four cases of roblox-ts's own tests (`compiler-transformer-invalidSource/3.tsx` to `6.tsx`)
hold code that compiles only under `@ts-nocheck`. roblox-ts and Bloodmoon both refuse that comment in a
project, so Bloodmoon refuses the four with an error at their place, and `tests/fixtures/conformance.txt` counts them apart.

Not planned either: JavaScript in a project with `allowJs`, and `.mts` and `.cts` files, on Linux and macOS. roblox-ts checks the
JavaScript there by TypeScript's rules for it, takes for example `export const two = 2`, refuses `any`, `var` and `==`, and crashes on
`exports.a = 1`. Then it copies the file itself over the Luau, and an import of it asks for a module `two.js`, which Rojo does not make. So
nobody gains by it, and Bloodmoon refuses the project with the name of the file. The cases of `tests/fixtures/projects/options` whose titles
have `missed` say what roblox-ts makes of it.

Anything unsupported is an error with its place in the source, never wrong Luau.

## The command

Bloodmoon reads a roblox-ts project as it is: `tsconfig.json`, the Rojo project file and
`node_modules`, with your `@rbxts` packages where npm put them. It matches `roblox-ts@next`
and the `@rbxts/compiler-types` that goes with it. Run it where you would run `rbxtsc`:

```sh
bloodmoon                      # build the project in this folder
bloodmoon -p path/to/project   # build another one
bloodmoon -w                   # go on, and build again after each change
bloodmoon -w --serve           # and serve it to Studio as well, for Rojo's plugin (docs/rojo.md)
bloodmoon --json               # print problems as JSON
bloodmoon --cores 1            # use one core: less memory, but longer for a large project
bloodmoon --traces             # also write what leads errors in the game back to TypeScript
bloodmoon --version            # its own version, and that of the roblox-ts it matches
```

A build warns when a package that the code imports, or one that it needs itself, asks for another scope in its Luau, and no `$path` of the Rojo
project covers that scope: `@rbxts/react` without `@rbxts-js`. In Roblox it would wait for that folder forever. Nothing is said of a project that is built as a package:
who uses it has the Rojo project.

It takes the options of `rbxtsc`, on the command line or under `rbxts` in `tsconfig.json`:
`--type`, `--rojo`, `-i`/`--includePath`, `--noInclude`, `--luau`, `--verbose`,
`--writeOnlyChanged`, `--writeTransformedFiles`, `--logTruthyChanges`, `--optimizedLoops` and
`--allowCommentDirectives`. As in roblox-ts, `--verbose` is taken on the command line only. A file that
would not change is never written again, with or without `--writeOnlyChanged`.

`--traces`, also with `-w`, adds the folder `traces` to the first output folder that the Rojo project puts into
`ServerScriptService`, and changes no other file. In the game it writes each error once more, with its places in TypeScript: on
the server, and in Studio on the client too. With `--traces all` the clients of a live game do so as well, and their players can then
read the paths of your sources. The next build without it removes the folder. `docs/traces.md` has the design. It is refused, with the
reason, for a package, for a project without such a folder, for one with a file called `traces` there, and for projects that refer to
each other. A place stays as it is when two files have the same name in the game, or when nothing is known of its line.

With `-w` (or `--watch`) it says what `rbxtsc -w` says and sees a save within 0.3 s. As there, a
change to `node_modules` or to the output does not start a build, but the next one takes it in.

The system tells it of changes. Where the system does not, as on some network drives or for Windows
folders seen from WSL, the first save can take ten seconds to be seen. `--usePolling` asks for the
files' times instead, which sees every save at once but keeps the processor busy: 4% of one core for
150 files on a Windows laptop, and 14% for 600, where being told takes less than 1%.

When nothing changed since the last build, Bloodmoon says what that one said and stops. After a
change it compiles only the files the change can reach, but for projects with `declaration`.
For this it keeps two small files in `node_modules/.cache/bloodmoon`, which you can delete at any time.

`--verbose` prints the steps of a build with roblox-ts's own lines, each with its time. They come together
at the end of the build, and list the files that were compiled, not those a change does not reach.
A build that had nothing to do says so instead. With `--json` there are none.

To see the Luau of one file, give its path. It uses the packages of the nearest folder whose
`node_modules` has `@rbxts/compiler-types`:

```sh
bloodmoon src/shared/module.ts               # print the Luau
bloodmoon src/shared/module.ts -o out.luau   # or write it to a file
```

## Places, models, sourcemaps and serving to Studio

`pack` and `sourcemap` do what `rojo build` and `rojo sourcemap` do, for any Rojo project, with or without TypeScript:

```sh
bloodmoon pack -o game.rbxl                 # a place or a model: .rbxl, .rbxm, .rbxlx or .rbxmx
bloodmoon pack path/to/project -o lib.rbxm  # of another folder or project file
bloodmoon pack --plugin my-plugin.rbxm      # into Studio's folder of plugins
bloodmoon sourcemap -o sourcemap.json       # also --include-non-scripts and --absolute
bloodmoon serve                             # keeps Studio up to date, for Rojo's plugin; also --port, --address, --allowed-hosts
bloodmoon studio                            # installs Bloodmoon's own plugin; --remove takes it away, -o FILE.rbxm writes it elsewhere
```

`serve` does what `rojo serve` does. It is new. It has been held to Rojo's answers, and tried in Studio 0.751 on Windows with Rojo's plugin 7.7.1 and
with our own. It writes nothing back: two-way sync has to be off in the plugin. With no port given it takes 34872, or the next free one up to 34876. `pack` and `sourcemap` go on after each change with `--watch`. All three read all that Rojo 7.8.1 reads: scripts and `init` files, `emitLegacyScripts`,
`.meta.json`, `.model.json`, `.rbxm` and `.rbxmx`, `.json`, `.toml`, `.yaml`, `.csv` and `.txt`, projects within projects,
`syncRules`, `globIgnorePaths`, `$attributes`, `$id` and the attributes that link instances.
[`rojo.md`](rojo.md#how-far-it-is) says where they differ from Rojo on purpose.

## The documentation

`docs` opens the documentation of the installed version in the terminal, without network. When the output is not a
terminal, or with `--md`, it is Markdown:

```sh
bloodmoon docs                    # all pages
bloodmoon docs PAGE               # one page; PAGE#SECTION for a section of it
bloodmoon docs TS2322             # what it says of an error code, a lint rule or an option
bloodmoon docs search WORDS       # the sections that contain all the words
```

It ends with 0 when it found something, 1 when it did not, and 2 for a usage it does not know.

## Problems

As in roblox-ts, a project's problems go to stdout; those of a single file go to stderr, since its
Luau goes to stdout. In a terminal, problems show with the source line, underlined; anywhere else, one per line.
`--json` prints them as an array instead. As in roblox-ts, type errors come first, and what
only roblox-ts refuses shows once there are none. `@ts-ignore`, `@ts-expect-error` and
`@ts-nocheck` hide errors as in TypeScript, and are then refused themselves.

roblox-ts's warnings show as well, and stop nothing: a call of the runtime library from
`ReplicatedFirst`, a transformer that is neither installed nor built in, and with `--logTruthyChanges` each test that
asks more of a value than Luau does. In `--json` each entry has a `category`, `error` or `warning`.

After a syntax error the parser goes on where TypeScript's would, and reports each one the file has.
Names may be written with escapes (`\u0061`), and what a merge left behind (`<<<<<<<`) is an error of its own.
What a reserved word leaves without a name clashes with whatever else has none, as in TypeScript. An escape that means nothing
is an error but in a tagged template, where it is in the text as it is written.
What is inside a regular expression or the body of a `with` is not looked at. `import(…)` with a second argument and `import … with`
are refused, as roblox-ts has no types for them.
`import defer` is refused too, as TypeScript has it only for the modules of ECMAScript. `import defer "x"`, which names nothing, is a
syntax error here: roblox-ts takes it as `import "x"`, and TypeScript 7.1 refuses it.
A `using` declaration is refused, as the types of roblox-ts have no `Disposable`; `for (using x of list)` is not.
A type error says why, in TypeScript's words: which property is missing, where two types part, and
what each overload of a call has against its arguments.
An unknown name or property says what TypeScript says of it: the name close to it that exists, the
library or package it belongs to, or that it is a type used as a value. A name declared twice is an
error at each of its declarations.
