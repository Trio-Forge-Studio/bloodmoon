# Flamework in Bloodmoon

What `rbxts-transformer-flamework` 1.3.2 does to a program, read from its source and checked
against `golden/flamework`, and how Bloodmoon does the same. The transformer is MIT, © 2021
Flamework; Hashids, which it uses for short identifiers, is MIT too. `flamework/LICENSE`
keeps both notices.

## Where it goes

roblox-ts runs a transformer on checked files, prints each back to TypeScript, checks that
text again and compiles it. Bloodmoon keeps that shape, since the second check is what gives
the new code its types:

1. Parse and check the program. Type errors stop here, as the transformer stops on them.
2. `flamework/` reads the tree and the types, and answers with edits to the source text.
3. Parse, check and lower the edited text. Files without edits do not change. Those that reach
   none with edits are lowered with the checker of step 1 (`project/first.blood`).

`NAME.transformed.ts` in `golden/flamework` is step 2's answer from the real transformer, so
that step can be compared alone, token by token, before the compiler can take the result.

It turns on when `tsconfig.json` lists `rbxts-transformer-flamework` in `plugins`.

## How far it is

It fills in the macros that ask for `t` guards, identifiers, call sites, hashes, literals and
lists of those, checks what it wrote as if it had been there, and describes classes that have
Flamework's decorators or `@metadata reflect`, components and their attributes included.
It fills in the events and functions of `@flamework/networking`, and hides their names. It runs when a project is built whose
`tsconfig.json` lists it (`project/transform.blood`); any other transformer is refused. Every
`idGenerationMode` works, and `flamework.build`, `include/flamework/config.json` and `globs.json` are written.

`--writeTransformedFiles` puts `NAME.transformed.ts` in the output, as roblox-ts does. What is in
it means the same, but keeps the layout of the source where roblox-ts prints it anew.

Not yet: the labels of a tuple that names none of its elements, `guardGenerationDedupLimit`, and
constraints that name something generic or not at the top of their file. Of globs, those with braces, brackets or other letters than ASCII, that start with `**`, that leave
the project, or that go through links.

## What it does

**Macros.** A function or method whose JSDoc says `@metadata macro` gets its missing
arguments filled in, each cast with `as never`. A parameter asks for a value through marker
properties of its type, once the call's type arguments are known.

What counts is the symbol of what is called, by its own name (`f()`, `x.f()`, `new C()`): it is a macro
when any of its declarations says so, one of its overloads being enough. The tag can also come from a
class, from a decorator of it or an interface it implements, but not from a constructor or a call
signature. So `(f)()`, `f!()`, `x["f"]()` and `super()` are left as they are.

| Property of the parameter's type | Value |
|---|---|
| `_flamework_macro_generic: [T, "id" \| "guard" \| "text"]` | `T`'s identifier, its `t` guard, or its name as TypeScript prints it |
| `_flamework_macro_caller: "line" \| "character" \| "width" \| "text" \| "uuid"` | Where the call is, its source, or a random UUID |
| `_flamework_macro_many: T` | An object, array or literal shaped like `T`, macros inside it filled in |
| `_flamework_macro_hash: [text, context, obfuscate]` | A UUID kept for that text; the text itself if `obfuscate` and obfuscation is off |
| `_flamework_macro_tuple_labels: T` | The names of `T`'s elements |
| `_flamework_intrinsic: [name, ...inputs]` | See below |

In a union, the first member that asks wins. `undefined` counts as missing. A given argument
that is itself a macro call is *not* filled in, though macros inside it are, as in a callback.
Arguments after the last one the macro makes are not read at all.

The intrinsics are `path` and `pathglob` (Rojo paths, and globs kept for run time),
`symbol-id`, `declaration-uid`, `tuple-guards`, `obfuscate-obj` and `shuffle-array`. A
macro's own JSDoc can also ask for `intrinsic-inline` (the call becomes the argument),
`intrinsic-flamework-rewrite` (another function is called), `intrinsic-arg-shift` (the first
argument goes), `intrinsic-const` (the argument must be a literal) and
`intrinsic-middleware` (its keys are obfuscated). `{@link NAME KEY}` says which parameter or
function.

**Lists that move.** A macro that is given an array of a union (`(keyof T)[]`, or what a serializer lays out from a type) gets
the members in the order the checker has them. Who numbers them and saves by the numbers reads old data wrongly once
that order is another. So before a build writes a file with such a call, it compares the call with the one in the output there, also
when roblox-ts wrote that, and warns with the type, the old list and the new one (`project/moved.blood`). Members added after the
others say nothing. Networking goes by name, guards by value: neither counts. Without an earlier output, a first
build in a terminal says once that there is nothing to compare with.

**`bloodmoon.lists.json`** (`project/lists.blood`) is for a project that saves such data. `bloodmoon lists` begins it beside
`tsconfig.json`, with a line for each such macro: its name with its type arguments, its file, and the lists. Each build then compares with
it. New macros, macros that are gone and members added after the others are taken over in silence. A list that moved is told of, and stays
in the file as it was, until `bloodmoon lists --accept`. A macro is known by its name, its type arguments and its file. When
that file no longer has it, it is known without the file, so one can get another name; where several could be meant, the build says so and
waits for `--accept`. Where `CI` is set, nothing is written, and `bloodmoon lists` ends with 1 when a list moved.

**Guards.** `t` is imported from `@rbxts/t`, or used as the file already imports it, under
another name if `t` is taken.

| Type | Guard |
|---|---|
| `string`, `number`, `boolean`, `any`, functions | `t.string`, …, `t.callback` |
| `undefined`, `void`; `unknown` | `t.none`; `t.union(t.any, t.none)` |
| Literals, enums of the program | `t.literal(…)` |
| Unions | `boolean` first, then types, whole Roblox enums, and one `t.literal`; `t.optional` around it |
| `T[]`, tuples, `Map`, `Set`, `Promise` | `t.array`, `t.strictArray`, `t.map`, `t.set`, `Promise.is` |
| Roblox data types; instances | `t.Vector3`; `t.instanceIsA("Part")`, with `t.children` for what an intersection adds |
| Object types | `t.interface({…})`, without `unknown`, `never` and `unique symbol` properties; index signatures `t.map` |
| Intersections | `t.intersection`, or the primitive in one like `string & { _brand: never }` |
| Type parameters | Their constraint's |

`union`, `literal` and `intersection` of more than two become `unionList([…])` and so on.
Symbols are left out of a union. Classes, `object`, `null`, `never`, other symbols, template
literals and several index signatures are refused. `optimizations.guardGenerationDedupLimit`
moves repeated guards to variables.
`NonNullable<Enum.Axis>` lists the items of the enum, as in the original. Written `Enum.Axis & {}` without an alias we still check
for the whole enum, which also takes an item that a later Roblox adds.

A union's members come in the order TypeScript created their types, not the order written. An
enum's are made when something first uses it, which Bloodmoon does not track, so it refuses one
beside other literals. One of Roblox's enums is `t.enum` only by its own name: with `undefined`
beside it, as in an optional property, it is a list of its items.

**Identifiers.** The internal one is `PACKAGE:PATH@NAME`, with the path of the output file
and `NAME` qualified by what encloses it. What the program uses depends on
`idGenerationMode`:

| Mode | Identifier |
|---|---|
| `full` (default) | `PATH@NAME` without the path's first folder |
| `short`, `tiny` | `FILE@NAME{HASH}`, `NAME{HASH}` |
| `obfuscated` | `HASH` |

`hashPrefix`, by default the name of a package that starts with `@`, goes before with a `:`.
One that starts with `$` needs `"$rbxpackmode$": true`, as some packages have it. For
`@flamework/core` itself that option also changes what is imported, and it is refused there.
`HASH` is Hashids of how many identifiers came before, plus one, so it depends on the order
in which the whole program asks: every class first, then the rest file by file. Primitives
and literals are `$p:string`, `$pn:12` and `$ps:text`. A mapped type, an object type or literal, and a
function type have no name: theirs is `$p:error` in the file that writes them, so `Partial<T>` and `Record<K, V>` all share one.
That of an object made with a spread is refused for now. A package's identifiers come from its
own `flamework.build`.

**Classes.** One that has a Flamework decorator (its type has `_flamework_Decorator`), or
`@metadata reflect`, on itself or through an interface it implements, gets a static block of
`Reflect.defineMetadata` calls: `identifier`, `flamework:implements`, `flamework:parameters`
for dependency injection, and for members and constructors the types, names and guards that
the decorators' own `@metadata` requests. Its Flamework decorators are removed, and become
`Reflect.decorate` calls after it, last first. Other decorators stay, with the macros in them filled
in; those in what the class extends are not. `@metadata {@link T constraint}` is an
assignability check.

A comment beside a decorator that leaves goes with it. One on a line of its own under it stays,
unless `class` comes next. Those before the `}` of the class are lost.

**Components.** `@Component` gets `attributes` guards for what the class adds to its parent's
attributes, after what its configuration already has, and an `instanceGuard` when it narrows the
instance and gives none. A write to `x.attributes.name`, compound ones and `++` included, becomes
a call of `x[SYMBOL_ATTRIBUTE_SETTER]`. As in the original, macros in the new value are not filled
in then, `(x.attributes.name) = …` stays, and so does everything under a `delete`.

**Networking.** `createServer` and `createClient` are macros over `Modding.Many`: names,
argument guards and return guards of every event, by mapped and conditional types. Reading
an event from a type with `_flamework_key_obfuscation` becomes `events["HIDDEN" as "name"]`, and
so do the keys of the `middleware` that `intrinsic-middleware` points at. Both are written that
way with obfuscation off too, with the name itself. A name only known at run time is refused.

The lists of names come in the order TypeScript made their types. For that, `check/mapped.blood`
works out the type a mapped type lists the keys of where TypeScript does, and `Checker.delay`
keeps a union of unknown keys in one piece.

**Paths.** `Flamework.addPaths` gets where Rojo puts the file or folder, read from the folder the
compiler was started in, which need not be that of the project. `addPathsGlob` gets the
glob as a name, and `flamework.build` and `include/flamework/globs.json` get what it found once
the whole program is read, with what the globs of packages found. The game requires those in
order, so `flamework/globs.blood` finds them in the order of the `glob` package (9.3.5): one
folder at a time, each backwards, but for names it asked for before it read the folder.

**Files.** `flamework.json` (`logLevel`, `profiling`, `disableDependencyWarnings`) is
validated and written for run time to `include/flamework/config.json`, next to `globs.json`.
`flamework.build` keeps the salt, the identifiers, the hashes and, for packages, the classes,
for dependents and the next build. As in the original, a build goes on from it only next to the
`.rbxtsc.tsbuildinfo` that roblox-ts leaves for `incremental`; then one of another version is
refused.

## What it asks of Bloodmoon

| Part | Needs |
|---|---|
| Guards | Properties in declaration order, resolved; which symbol a type came from; type creation order |
| Macros | The resolved signature of a call with its type arguments applied; JSDoc of declarations |
| `Modding` types | Intersections with their properties, tuples as objects, conditional and mapped types |
| Identifiers | A declaration's file, package and enclosing names |
| Classes | Decorators and their types, constructors, `implements`, static blocks |
| Networking | `infer`, `keyof` over mapped types, distribution over unions |
| Paths, imports | Module resolution and Rojo |

## What hangs on the order of types

Mostly the order of types only shows in texts and in the order of tests. In these places it decides
about data, so another order than stock's makes a program that does something else:

| What | What the order decides |
|---|---|
| A macro that asks for a list of a union, `Many<T[]>` | The place of each member. A serializer that sends the place of a literal in its list gives another value on the other side when that side was compiled in another order |
| A type that turns the keys of an object into a list | The order of the fields in the bytes a serializer writes; `golden/flamework/packed_order.ts` holds it |
| A parameter that takes several macros, `Generic<T, "id"> \| Generic<T, "text">` | Which one it gets: the first |
| Identifiers of the modes `short`, `tiny` and `obfuscated` | Their number, where a macro lists the identifiers of a union. Otherwise that is the order of files and declarations |

Client and server of one build agree in any case. After a change of the order that types are made in, run
`node oracle/order.mjs --compare` and read the diff of `golden/flamework/` with this table at hand.

## Known limits of the comparison

`blood test` has the declarations of `@rbxts` but no package of Flamework, and `golden/projects/flamework` small packages of its own.
`node oracle-flamework/compare.mjs` builds every fixture as a project with the real packages.
`node oracle-flamework/games.mjs` does so with the whole games of `golden/flamework/games`, where
identifiers, the order of types and globs depend on many files.

Guards list the members of a union in the order TypeScript made their types, over the whole project:
`project/turns.blood` finds the order roblox-ts compiles files in, and `flamework/pass.blood` checks
and transforms them one by one in it. After the first file Flamework looks at the classes of all
files, which makes the types in their decorators. The game `order` shows both. Some types are still
made at another moment than in TypeScript, so a member can stand elsewhere in a list than it does
there; `node oracle/order.mjs --compare` counts them. The guard takes the same values.

UUIDs, shuffled orders and the default salt are random in the original. Fixtures fix the
salt and avoid the rest.
