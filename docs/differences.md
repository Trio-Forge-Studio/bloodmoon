# Where Bloodmoon does otherwise than JavaScript

The Luau does what the TypeScript does as JavaScript, but for what is on this page. [AGENTS.md](../AGENTS.md) has the rule.
Whatever is not here and comes out otherwise is a fault.

An entry says what each of the two does, why, and which test shows it. A test shows it when `node golden/run.mjs NAME` runs the
fixture and its `golden/run/NAME.json` lists the line under `"differs"`. An entry without a test needs one before anybody builds on it.
Each has a name, by which the scripts and the fixtures call it. A name stays when its text changes.

## On purpose

| Name | What | JavaScript | Bloodmoon | Why | Test |
|---|---|---|---|---|---|
| `number-keys` | `16` and `"16"` as keys | One key | Two keys | They are two in Luau, and to ask at each access costs time | `keys_cooked`, `miscompiled_keys` |
| `no-order` | `Map`, `Set` and the keys of an object | In the order they were put in | In no order | They are plain Luau tables, which is what makes them fast | None yet |
| `text-in-bytes` | The length and the places of text | Counted in UTF-16 units | Counted in bytes | Text is Luau's own string | None yet |
| `half-characters` | Half of a character, `"\uD83D"` | Is kept | Becomes U+FFFD | A Luau file is UTF-8, which can't hold it | `half_characters` |
| `floored-remainder` | `%` with a negative number | `-7 % 3` is `-1` | `2` | It is Luau's own operator | None yet |
| `unsigned-bits` | The bits of a number, with a negative result | `~0` is `-1` | `4294967295` | They are the functions of `bit32` | None yet |
| `no-nan-from-undefined` | Arithmetic with `undefined`, `list[9] + 1` | `NaN` | An error | Luau has no such sum | None yet: `order` and `fuzz_values` are left out for it |
| `several-values` | `LuaTuple` | An array | Several values | It is there for the functions of Luau that give several | None yet: `tuples_open`, `tuples_rest`, `tuple_checks` are left out for it |
| `promises-at-once` | What waits for a promise that has its value | Runs after the code that is running | Runs at once | The promises are those of roblox-lua-promise, which can also be cancelled | None yet: `async_order`, `async_cancel` are left out for it |
| `decorator-gets-class` | The decorator of a member | Is given the prototype | Is given the class | A class is one table | `classes_decorated_exports` |
| `short-descriptor` | The descriptor it is given | Has four fields | Has `value` | Luau's tables have no such settings | `fuzz_loops` |
| `field-declared-again` | A field declared again in a subclass, without a value | Is `undefined` | Keeps the value of the base class | A field without a value writes nothing | `declared_again` |
| `range-is-a-loop` | `$range` in a loop | - | Is a loop of numbers, never a call | It is a macro | `fuzz_loops` |

## Faults that we know

roblox-ts writes the same in these places, and Bloodmoon followed it. They are repaired one at a time, and a line goes when its fault does.
They are not allowed, only counted.

Without an error in the game:

| Name | What | Test |
|---|---|---|
| `lost-loop-writes` | A numeric loop doesn't see a write to its variable behind `!`, a cast or `...`, when its limit is a constant | `miscompiled_loops`, `loops_lost_writes` |
| `lost-this` | A function that is put into a field gets no `this`: inside a class it reads the `this` of that class, elsewhere it stops with an error | `miscompiled_this` |
| `lost-exports` | An export is missing or keeps an old value, such as an exported `let` under two names | `miscompiled_exports`, `exports_let`, `tuples_order`, `namespaces_exports_lost`, `import_alias_rivals` |
| `component-as-text` | `<_Host />` and `<é />` are taken for elements of Roblox | `jsx_elements`, `jsx_letters` |
| `target-twice` | `(f().n)++` and `(f().n) += 1`, with the target in parentheses, call `f` twice | None yet |

With an error in the game:

| Name | What | Test |
|---|---|---|
| `case-scope` | A `case` doesn't see the functions, classes and enums of another `case` | `miscompiled_switch` |
| `const-enum-value` | A method called on a member of a `const enum` | `miscompiled_enums` |
| `macro-behind-cast` | `typeIs`, `typeOf` and `identity` behind a cast | `miscompiled_macros` |
| `exported-too-early` | A name that is exported before it has a value | `miscompiled_namespaces` |
| `type-only-namespace` | `import T = N.T`, where `N` has only types | `miscompiled_type_alias` |
| `called-above` | A function called above its line | `miscompiled_early` |

Rare, and later: `tagged-escapes`, `\65` and `\8` in a tagged template (`templates_tagged_escapes`).
