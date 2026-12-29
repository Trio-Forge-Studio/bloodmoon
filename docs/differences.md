# Where Bloodmoon does otherwise than JavaScript

The Luau does what the TypeScript does as JavaScript, but for what is on this page. [AGENTS.md](../AGENTS.md) has the rule.
Whatever is not here and comes out otherwise is a fault.

An entry says what each of the two does, why, and which test shows it. A test shows it when `node tests/scripts/run.mjs NAME` runs the
fixture and its `tests/fixtures/run/NAME.json` lists the line under `"differs"`. An entry without a test needs one before anybody builds on it.
Each has a name, by which the scripts and the fixtures call it. A name stays when its text changes.

## On purpose

| Name | What | JavaScript | Bloodmoon | Why | Test |
|---|---|---|---|---|---|
| `number-keys` | `16` and `"16"` as keys | One key | Two keys | They are two in Luau, and to ask at each access costs time | `keys_cooked`, `miscompiled_keys`, `effects_assign` |
| `no-holes` | The length of a list: with `undefined` at its end, `new Array(3)`, `list[5] = 3` on a shorter one, or a last argument `undefined` in `...rest`. And the places in a list with a `...` right after an `undefined`: `[none, ...list]` where `none` is `undefined`, or `[...list, 1]` where `list` ends in one | Counts the places that hold nothing: with `["b"]` as `list`, `[none, ...list]` has `"b"` at 1 | Ends at a value that nothing follows, so that what comes after moves to the place of the `undefined`, without an error: `"b"` is at 0. Write a value that says "nothing" in its place, `[none ?? "", ...list]` | A table of Luau has no place that holds nothing, and to keep the length beside it costs time at each write | `differs_no_holes`, `collections_new`, `flow_auto`, `destructure_order` |
| `no-order` | `Map`, `Set` and the keys of an object | In the order they were put in | In no order | They are plain Luau tables, which is what makes them fast | `differs_no_order`, `roblox_datatypes` |
| `sort-in-first` | `list.sort(before)` in a file of `ReplicatedFirst`, in a project whose Rojo file has no place for `include/`, and in a package in a game with an older runtime library or that plain Luau requires | Entries of which neither comes before the other keep their order | They come in any order, and a function that contradicts itself, `list.sort(() => true)`, can stop the program with "invalid order function for sorting" | The runtime library has the sort that keeps it. In `ReplicatedFirst` it may not be there yet, and a loading screen shouldn't wait for it. In the others it is not there | `sorting_tests.blood` |
| `text-in-bytes` | The length and the places of text | Counted in UTF-16 units | Counted in bytes | Text is Luau's own string | `differs_text_in_bytes` |
| `no-error-when-early` | A `let`, a `const` or a class that is read before its line | An error | `undefined`, and the program goes on | To ask at each read whether the line was reached costs time. TypeScript refuses the plain cases | `differs_no_error_when_early`, `upstream_switch`, `infer_own_callback` |
| `half-characters` | Half of a character, `"\uD83D"` | Is kept | Becomes U+FFFD | A Luau file is UTF-8, which can't hold it | `half_characters` |
| `floored-remainder` | `%` with a negative number, and where the quotient of two numbers with a fraction is rounded to a whole one | `-7 % 3` is `-1`, and `1 % 0.1` is `0.09999999999999995` | `2`, and `0` | It is Luau's own operator | `differs_floored_remainder` |
| `unsigned-bits` | The bits of a number, with a negative result | `~0` is `-1` | `4294967295` | They are the functions of `bit32` | `differs_unsigned_bits` |
| `bit-range` | Bits of a number beyond 32 bits, and shifts by less than 0 or more than 31 | Cuts both to what fits: `1 << 32` is `1` | `1 << 32` is `0`, `2 << -1` is `1` | They are the functions of `bit32` | `differs_bit_range` |
| `no-nan-from-undefined` | Arithmetic with `undefined`, `list[9] + 1`, and joining it to a text, `texts[9] + "b"` | `NaN`, and `"undefinedb"` | An error | Luau has no such sum | `differs_no_nan_from_undefined`, `order`, `effects_other` |
| `undefined-is-absent` | A field or a key of a `Map` whose value is `undefined` | Is there: `"a" in { a: undefined }`, `map.has(key)`, `map.size()`. In `{ hp: 7, ...patch }` it takes the place of `7` | Is not there, and `7` stays | A table of Luau can't hold `nil` | `differs_undefined_is_absent`, `classes_hoist`, `collections_maps`, `compared_types` |
| `no-undefined-key` | `undefined` as a key: `map.set(undefined, 1)`, `set.add`, `new Map`, `{ [undefined]: 1 }`, and to delete it from any of them | Is a key like others | An error. `get` and `has` give nothing | A table of Luau takes no `nil` as a key, and says so | `differs_no_undefined_key` |
| `several-values` | `LuaTuple` | An array | Several values | It is there for the functions of Luau that give several | `differs_several_values`, `tuples_open`, `tuples_order`, `roblox_tree_run` |
| `promises-at-once` | What waits for a promise that has its value | Runs after the code that is running | Runs at once | The promises are those of roblox-lua-promise, which can also be cancelled | `differs_promises_at_once` |
| `promises-cancelled` | The promises that `Promise.all` no longer needs because one failed, and those that lose in `Promise.race` or `Promise.any` | Go on | Are cancelled where nothing else waits for them yet, and a later `await` of one fails | The library does it on purpose, and its types say so. To keep one, call `then` on it before, `const kept = load.then(value => value)`, or wait with `Promise.allSettled` and then `await` each | `differs_promises_cancelled` |
| `decorator-gets-class` | The decorator of a member | Is given the prototype | Is given the class | A class is one table | `classes_decorated_exports` |
| `cast-to-method` | A function that only a cast makes a method, `{ buy: (n: number) => n } as unknown as Shop`, where `Shop` declares `buy(n: number): number` | Is given `n` | Is given the object first | The declared type decides between `:` and `.`, since the tables of Luau and Roblox need both. Without the cast it doesn't build. Declare it as a property: `buy: (n: number) => number` | `differs_cast_to_method`, `roblox_contracts` |
| `filled-array` | `new Array(3, 0)` | `[3, 0]` | `[0, 0, 0]` | The types say so: a length and a value, as `table.create` has it | `differs_no_holes` |
| `not-its-type` | A value that is something else than its type says: after a wrong cast, from `any`, or from a variable of all files that another file assigns after it was tested | Asks the value itself in `if (y)`, `!y`, `a \|\| b` and `a + b` | Goes by the type: `0` behind the type `string` counts as true, and `0 + 1` behind it is `"01"` | To ask what each value is would cost time at each such place. Test the value again after the call, or keep it in a `const` before | `differs_not_its_type`, and the case "a variable for all is assigned in another file than its own" of the project `globals` |
| `tables-as-text` | A list, an object or a function in a text, `` `${list}` `` | `1,2`, `[object Object]`, its code | `table: 0x…`, `function: 0x…` | It is Luau's own `tostring` | `differs_tables_as_text`, `collections_new` |
| `spread-of-text` | A text that the types only know as `unknown` or `{}`, spread into an object, `{ ...value }` | Gives a field for each letter | Gives nothing | TypeScript refuses it for what it knows as a text, and to look for one at each spread costs time | `spread_no_table` |
| `spread-of-maps` | A list, a map or a set spread into an object, `{ ...scores }` and `<Frame {...scores} />`, also where the type only says that it can be one: in a union or an intersection, by the bound of a type parameter, or by what an interface extends | Gives the places of a list as `0`, `1`, …, and nothing of a map or a set | An error at the build | Its entries are the fields of a table, so they would all become fields of the object. roblox-ts refuses it too, but takes `T extends Map<string, number>`, `{ kind: string } & Map<string, number>` and `interface Scores extends Map<string, number> {}` | `spread_macros`, of `tests/fixtures/refused/` |
| `in-on-maps` | `key in map` and `value in set`, and the name of a method, `"push" in list` | Entries are no properties, so `false`. Methods are, so `true` | Whether the map has the key or the set the value. `false` for a method | Luau keeps the entries of a map as the fields of its table, and writes a method where it is called. Code relies on the first. `map.has(key)` says the same in both | `differs_in_on_maps` |
| `nil-as-text` | `undefined` in a text, `` `x${n}y` `` | `xundefinedy` | `xnily` | It is Luau's own `tostring` | `differs_nil_as_text` |
| `numbers-as-text` | Some numbers in a text: `1 / 0`, `0 / 0`, `-0`, `1e-7` | `Infinity`, `NaN`, `0`, `1e-7` | `inf`, `nan`, `-0`, `1e-07` | It is Luau's own `tostring` | `differs_numbers_as_text` |
| `error-as-text` | What a `catch` gets when the language itself stops, as for a field of `undefined` | A `TypeError`, an object | A text | Luau gives a text | `differs_error_as_text` |
| `shared-functions` | A function that uses nothing from around it, made twice: `make() === make()`, two of them in a `Set` or as keys | Are two | Are one | Luau makes it once and gives it again, and to stop that costs memory and time | `differs_shared_functions` |
| `tagged-escapes` | An escape that means nothing in a tagged template, `` tag`\8` `` | Makes the whole text `undefined`, and the tag reads it from `raw` | Is in the text as it is written | There is no `raw`, so the text would be lost, and the list would have a hole | `templates_tagged_escapes` |
| `sort-by-value` | `sort()` without a function | By the text of each value: `[10, 9, 1]` gives `1, 10, 9` | By `<`: `1, 9, 10` | The types say so, and nobody wants numbers in the order of their text | `differs_sort_by_value` |
| `sort-asks` | How often `sort` calls its function, and with which two | As the engine likes | As the sort of the runtime library likes | Nobody promises it, in JavaScript neither. The order that comes out is the same | `differs_sort_asks` |
| `changed-while-visited` | What the function of a `forEach` over a `Set` or a `Map` takes out and puts in again | Is visited once more, since it stands at the end then | Need not be visited again | They are plain Luau tables, which have no order and so no end | `differs_changed_while_visited` |
| `template-made-anew` | The list of texts that the function of a tagged template is given | Is the same list each time that line runs | Is a new list each time | To keep one costs memory for as long as the game runs | `differs_template_made_anew` |
| `empty-pattern` | A pattern without names, `const {} = box.inner!`, where there is nothing | An error | Goes on | It reads nothing, so nothing stops it | `differs_empty_pattern` |
| `short-descriptor` | The descriptor it is given | Has four fields | Has `value` | Luau's tables have no such settings | `fuzz_loops` |
| `field-declared-again` | A field declared again in a subclass, without a value | Is `undefined` | Keeps the value of the base class | A field without a value writes nothing | `declared_again` |
| `fields-see-properties` | What a field sees of `constructor(private speed: number)`, where its value calls a method that reads `this.speed`, `top = this.compute()` | `undefined`: the fields are set first | The number: `this.speed` is set first. Where a class has both, what the parameters start with is worked out before the fields too. A field whose value doesn't say `this` is set first, as in JavaScript | Code may rely on it, and would find `undefined` without an error. TypeScript refuses the plain case, `top = this.speed` | `differs_fields_see_properties` |
| `range-is-a-loop` | `$range` in a loop | - | Is a loop of numbers, never a call | It is a macro | `fuzz_loops` |
| `type-is-userdata` | `typeIs(value, "userdata")` for a value of Roblox, such as an Instance | Has no `typeIs`. Its types say "Returns true if `typeof(value) == type`", which would be `false` | `true` | For the names that Luau itself has, the macro asks `type`, as roblox-ts does, and games may use it to ask whether something is a value of Roblox | |
| `too-many-variables` | A function, or a file, with more than 200 local variables at once, and a function that uses more than 200 variables of the functions around it | Runs | An error at the build, where the one too many is declared. What Luau may take for a constant or leave out is not counted | Luau does not load such a file | `places_tests.blood` |

## Faults that we know

roblox-ts writes the same in these places, and Bloodmoon followed it. They are repaired one at a time, and a line goes when its fault does.
They are not allowed, only counted.

Without an error in the game:

| Name | What | Test |
|---|---|---|
| `lost-this` | A function that is put into a field gets no `this`: inside a class it reads the `this` of that class, elsewhere it stops with an error | `miscompiled_this`, `functions_this` |
| `lost-exports` | An export is missing or keeps an old value, such as an exported `let` under two names | `miscompiled_exports`, `exports_let`, `tuples_order`, `namespaces_exports_lost`, `import_alias_rivals`, `upstream_exports`, `namespaces_exports` |
| `let-passed-on` | An exported `let` keeps an old value where another file hands it on: with `export { count } from "./state"`, `export * from "./state"`, or `export { count }` after it was imported, those who import it from there see the value that it had when that file loaded. Import it from the file that declares it, or export a function, `export const getCount = () => count` | |
| `place-in-thrown-text` | A text or a number that is thrown gets its place in front, `"Script:12: no"`: in a `catch`, `e === "no"` is false | `try_odd`, `try_basics`, `try_flow`, `effects_other` |
| `component-as-text` | `<_Host />` and `<é />` are taken for elements of Roblox | `jsx_elements`, `jsx_letters` |
| `generator-not-closed` | A generator that is not gone through to its end stays where it was: what its `finally` holds never runs. So it is after a `break`, a `return` or an error in a loop, and after an array pattern | `generator_not_closed` |
| `iterator-through-a-value` | `Symbol.iterator` that comes through a parameter, a field, an import or a loop, and is asked of a list, a set, a map, a string or a generator with `in` or `x[key]`: the answer is that there is none | |
| `method-behind-function` | A method given where the type has a function, `{ run: (n: number) => number }`, or a function where it has a method: it is called as the type says, so a method does not get its object, and a function gets it as its first argument. Bloodmoon refuses it where the program shows both. It lets it through for a value that may be one of several, `Adds \| Runs`, for what a type parameter of a class extends, for a property of JSX, behind an `as`, and for what a package declares or calls, where nobody sees who is right | `differs_method_behind_function` |
| `replaced-method` | A method of a list, a map, a set or a text that the program replaces, `list.push = f`, is still the library's where it is called | `macro_replaced` |
| `array-like-from-0` | `like[0]` of an `ArrayLike` gives nothing, and `like[1]` what stands first. So it is with a list behind `Pick<number[], number>`, which has nothing left that only a list has. `Pick<number[], number \| "isEmpty">` is right. And so it is with a list or a tuple that is handed to a type with numbers for its fields, `const plain: { 0: number; 1: string } = pair` or `{ [place: number]: number }` | `miscompiled_array_like`, `miscompiled_tuple_as_object`, `collections_arrays` |
| `enum-member-name` | A member of an enum under its bare name, `B = f(A)`, is nothing where the value is worked out when the program runs | `miscompiled_enum_members`, `enums_more` |
| `join-with-space` | `[2, 3].join()`, without a text, gives `"2, 3"` and not `"2,3"`. It stays until a version that may break code, since programs have built on it. Write `join(",")` | `arrays`, `mixed`, `collections_arrays` |
| `list-with-fields` | A list with a named field, `number[] & { tag?: number }`: `for … of` goes through that field too, and `forEach`, `map`, `filter` and their like stop with an error at it | `miscompiled_list_with_fields` |
| `list-grows` | `forEach`, `map`, `filter`, `some`, `every`, `find` and their like go on to what their function puts at the end of the list | `miscompiled_list_grows` |
| `statics-in-instances` | `"score" in new Team()` is true where `score` is a static member of `Team` | `miscompiled_static_in_instance` |
| `enum-spread` | A spread of an enum, `{ ...Color }`, has no names by number: `{ ...Color }[1]` is nothing | `miscompiled_enum_spread` |
| `text-too-late` | An object with a `toString` of its own in a text, `` `${score}:${score.n++}` ``, is made a text after what follows has run | `miscompiled_text_too_late` |
| `own-then` | `await` of an object with a `then` of its own gives the object, and does not wait for what its `then` gives. So does `Promise.all` | `miscompiled_own_then` |
| `any-of-none` | `Promise.any([])` gives `undefined`, and does not fail | `miscompiled_promise_library` |
| `race-hook-throws` | `Promise.race` and `Promise.all` never end where one fails and the `onCancel` of another one throws | `miscompiled_promise_hook` |

With an error in the game:

| Name | What | Test |
|---|---|---|
| `const-enum-value` | A method called on a member of a `const enum` | `miscompiled_enums`, `enums_more` |
| `exported-too-early` | A name that is exported before it has a value | `miscompiled_namespaces` |
| `yield-star` | `yield*` over anything but a generator: a list, a set, a map, a string, an `IterableFunction`, and a class or an object with a `[Symbol.iterator]` of its own. A list, a set or a string that is written after the `yield*` itself keeps the file from loading | `yield_star` |
| `type-only-namespace` | `import T = N.T`, where `N` has only types | `miscompiled_type_alias` |
| `function-properties` | A function with properties, `f.held = 1` | `miscompiled_function_properties`, `added_assertions`, `classes_and_functions`, `expando`, `late_expando`, `namespaces_function_props` |
| `spread-of-no-table` | `{ ...value }` of a function, of a value whose type is empty but has a name, `type Blank = {}`, and `{ ...(x && { a: 1 }) }` where `x` is of type `{}` and is `0`. A function in the middle, `{ a: 1, ...f }`, is called, without an error | `spread_no_table_left` |
| `spread-of-pairs` | What `pairs` gives, when it is not written straight into the `for` or the `[...]`: `const each = pairs(map)`, then `[...each]` or `for (… of each)`, and the same with `(pairs(map))` in parentheses and `on ? pairs(a) : pairs(b)` | `spread_pairs_left` |
| `optional-join` | `list?.join()` where the list holds neither text nor numbers | `miscompiled_optional_join`, `fuzz_values` |
| `declared-below` | What is used above its `declare function` | `miscompiled_declared_below` |
| `nan-key` | `NaN` as a key: `map.set(0 / 0, 7)`, `set.add` | `miscompiled_nan_key` |
| `made-list-size` | `size()` of an interface that is made from a list's type and declares it anew, `interface List extends Omit<number[], "push"> { size(): number }` | `miscompiled_size_of_made_list` |
| `list-as-smaller-type` | A method of a list, a text, a map or a set, called behind a type that asks for only that method: `<T extends { size(): number }>(value: T) => value.size()`, or `const p: { push(value: number): number } = list`. Luau's tables have no such methods, and nothing there says that it is a list. Until it is repaired, ask for the list itself, `readonly number[]` | `miscompiled_list_as_smaller_type` |
