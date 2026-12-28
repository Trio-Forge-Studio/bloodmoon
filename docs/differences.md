# Where Bloodmoon does otherwise than JavaScript

The Luau does what the TypeScript does as JavaScript, but for what is on this page. [AGENTS.md](../AGENTS.md) has the rule.
Whatever is not here and comes out otherwise is a fault.

An entry says what each of the two does, why, and which test shows it. A test shows it when `node golden/run.mjs NAME` runs the
fixture and its `golden/run/NAME.json` lists the line under `"differs"`. An entry without a test needs one before anybody builds on it.
Each has a name, by which the scripts and the fixtures call it. A name stays when its text changes.

## On purpose

| Name | What | JavaScript | Bloodmoon | Why | Test |
|---|---|---|---|---|---|
| `number-keys` | `16` and `"16"` as keys | One key | Two keys | They are two in Luau, and to ask at each access costs time | `keys_cooked`, `miscompiled_keys`, `effects_assign` |
| `no-holes` | The length of a list: with `undefined` at its end, `new Array(3)`, `list[5] = 3` on a shorter one, or a last argument `undefined` in `...rest` | Counts the places that hold nothing | Ends at a value that nothing follows | A table of Luau has no place that holds nothing, and to keep the length beside it costs time at each write | `differs_no_holes`, `collections_new`, `flow_auto`, `destructure_order` |
| `no-order` | `Map`, `Set` and the keys of an object | In the order they were put in | In no order | They are plain Luau tables, which is what makes them fast | `differs_no_order`, `roblox_datatypes` |
| `text-in-bytes` | The length and the places of text | Counted in UTF-16 units | Counted in bytes | Text is Luau's own string | `differs_text_in_bytes` |
| `no-error-when-early` | A `let`, a `const` or a class that is read before its line | An error | `undefined`, and the program goes on | To ask at each read whether the line was reached costs time. TypeScript refuses the plain cases | `differs_no_error_when_early`, `upstream_switch`, `infer_own_callback` |
| `half-characters` | Half of a character, `"\uD83D"` | Is kept | Becomes U+FFFD | A Luau file is UTF-8, which can't hold it | `half_characters` |
| `floored-remainder` | `%` with a negative number | `-7 % 3` is `-1` | `2` | It is Luau's own operator | `differs_floored_remainder` |
| `unsigned-bits` | The bits of a number, with a negative result | `~0` is `-1` | `4294967295` | They are the functions of `bit32` | `differs_unsigned_bits` |
| `no-nan-from-undefined` | Arithmetic with `undefined`, `list[9] + 1`, and joining it to a text, `texts[9] + "b"` | `NaN`, and `"undefinedb"` | An error | Luau has no such sum | `differs_no_nan_from_undefined`, `order`, `effects_other` |
| `undefined-is-absent` | A field or a key of a `Map` whose value is `undefined` | Is there: `"a" in { a: undefined }`, `map.has(key)` | Is not there | A table of Luau can't hold `nil` | `classes_hoist`, `collections_maps`, `compared_types` |
| `several-values` | `LuaTuple` | An array | Several values | It is there for the functions of Luau that give several | `differs_several_values`, `tuples_open`, `tuples_order`, `roblox_tree_run` |
| `promises-at-once` | What waits for a promise that has its value | Runs after the code that is running | Runs at once | The promises are those of roblox-lua-promise, which can also be cancelled | `differs_promises_at_once` |
| `decorator-gets-class` | The decorator of a member | Is given the prototype | Is given the class | A class is one table | `classes_decorated_exports` |
| `cast-to-method` | A function that only a cast makes a method, `{ buy: (n: number) => n } as unknown as Shop`, where `Shop` declares `buy(n: number): number` | Is given `n` | Is given the object first | The declared type decides between `:` and `.`, since the tables of Luau and Roblox need both. Without the cast it doesn't build. Declare it as a property: `buy: (n: number) => number` | `differs_cast_to_method`, `roblox_contracts` |
| `filled-array` | `new Array(3, 0)` | `[3, 0]` | `[0, 0, 0]` | The types say so: a length and a value, as `table.create` has it | `differs_no_holes` |
| `tables-as-text` | A list, an object or a function in a text, `` `${list}` `` | `1,2`, `[object Object]`, its code | `table: 0x…`, `function: 0x…` | It is Luau's own `tostring` | `differs_tables_as_text`, `collections_new` |
| `in-on-maps` | `key in map` and `value in set`, and the name of a method, `"push" in list` | Entries are no properties, so `false`. Methods are, so `true` | Whether the map has the key or the set the value. `false` for a method | Luau keeps the entries of a map as the fields of its table, and writes a method where it is called. Code relies on the first. `map.has(key)` says the same in both | `differs_in_on_maps` |
| `short-descriptor` | The descriptor it is given | Has four fields | Has `value` | Luau's tables have no such settings | `fuzz_loops` |
| `field-declared-again` | A field declared again in a subclass, without a value | Is `undefined` | Keeps the value of the base class | A field without a value writes nothing | `declared_again` |
| `fields-see-properties` | What a field sees of `constructor(private speed: number)`, where its value calls a method that reads `this.speed`, `top = this.compute()` | `undefined`: the fields are set first | The number: `this.speed` is set first. Where a class has both, what the parameters start with is worked out before the fields too. A field whose value doesn't say `this` is set first, as in JavaScript | Code may rely on it, and would find `undefined` without an error. TypeScript refuses the plain case, `top = this.speed` | `differs_fields_see_properties` |
| `range-is-a-loop` | `$range` in a loop | - | Is a loop of numbers, never a call | It is a macro | `fuzz_loops` |

## Faults that we know

roblox-ts writes the same in these places, and Bloodmoon followed it. They are repaired one at a time, and a line goes when its fault does.
They are not allowed, only counted.

Without an error in the game:

| Name | What | Test |
|---|---|---|
| `lost-loop-writes` | A numeric loop doesn't see a write to its variable behind `!`, a cast or `...`, when its limit is a constant | `miscompiled_loops`, `loops_lost_writes` |
| `lost-this` | A function that is put into a field gets no `this`: inside a class it reads the `this` of that class, elsewhere it stops with an error | `miscompiled_this`, `functions_this` |
| `lost-exports` | An export is missing or keeps an old value, such as an exported `let` under two names | `miscompiled_exports`, `exports_let`, `tuples_order`, `namespaces_exports_lost`, `import_alias_rivals`, `upstream_exports`, `namespaces_exports` |
| `place-in-thrown-text` | A text or a number that is thrown gets its place in front, `"Script:12: no"`: in a `catch`, `e === "no"` is false | `try_odd`, `try_basics`, `try_flow`, `effects_other` |
| `component-as-text` | `<_Host />` and `<é />` are taken for elements of Roblox | `jsx_elements`, `jsx_letters` |
| `generator-not-closed` | A generator that is not gone through to its end stays where it was: what its `finally` holds never runs. So it is after a `break`, a `return` or an error in a loop, and after an array pattern | `generator_not_closed` |
| `case-scope` | A `case` doesn't see what another `case` declares. A function, a class or an enum stops with an error. A variable that a function reads before its line, or that has the name of what is switched over or of one outside, is taken for another one, without a word | `miscompiled_switch_variables`, `miscompiled_switch`, `upstream_switch` |
| `macro-as-value` | A method that Luau writes out, taken behind a cast and not called, `list.push as unknown`, is nothing. Without the cast it doesn't build | `fuzz_casts` |
| `array-like-from-0` | `like[0]` of an `ArrayLike` gives nothing, and `like[1]` what stands first | `miscompiled_array_like`, `collections_arrays` |
| `enum-member-name` | A member of an enum under its bare name, `B = f(A)`, is nothing where the value is worked out when the program runs | `miscompiled_enum_members`, `enums_more` |
| `target-twice` | `(f().n)++`, with the target in parentheses and its value used, calls `f` twice. So do `++(f().n)` and `--` | `miscompiled_target_twice`, `effects_assign` |

With an error in the game:

| Name | What | Test |
|---|---|---|
| `const-enum-value` | A method called on a member of a `const enum` | `miscompiled_enums`, `enums_more` |
| `exported-too-early` | A name that is exported before it has a value | `miscompiled_namespaces` |
| `yield-star` | `yield*` over anything but a generator: a list, a set, a map, a string, an `IterableFunction`, and a class or an object with a `[Symbol.iterator]` of its own. A list, a set or a string that is written after the `yield*` itself keeps the file from loading | `yield_star` |
| `type-only-namespace` | `import T = N.T`, where `N` has only types | `miscompiled_type_alias` |
| `function-properties` | A function with properties, `f.held = 1` | `miscompiled_function_properties`, `added_assertions`, `classes_and_functions`, `expando`, `late_expando`, `namespaces_function_props` |
| `spread-of-no-table` | `{ ...(a \|\| b) }` where the value is a number, a text or `true` | `miscompiled_spread`, `fuzz_wanted` |
| `spread-of-pairs` | `[...pairs(map)]`, a list of what `pairs` gives | `miscompiled_spread_iterator`, `collections_roblox` |
| `optional-join` | `list?.join()` where the list holds neither text nor numbers | `miscompiled_optional_join`, `fuzz_values` |
| `declared-below` | What is used above its `declare function` | `miscompiled_declared_below` |
| `called-above` | A function called above its line | `miscompiled_early`, `async_functions`, `exports_function`, `more`, `tuple_checks` |

Rare, and later: `tagged-escapes`, `\65` and `\8` in a tagged template (`templates_tagged_escapes`).
