/// <reference no-default-lib="true"/>
/// <reference types="@rbxts/types"/>
// Written by make.py. The types of the language with the new and the old names, for the converter to read a project with. No project is built with it.

// The types of lists, whole: what they have today, and what they get. Not in use yet: no project and no test reads this file.
//
// The line `// luau: …` above a member says what its use becomes. It is no doc comment, so no editor shows it, and it is taken out when
// the types are packed. Its parts, in this order:
//   how       `call NAME`     Luau's own function: the list first, then the arguments
//             `runtime NAME`  a function of the runtime library, the same way
//             `write NAME`    the compiler writes it out itself, `NAME` is its name in the compiler's table. It may still call one of the runtime
//   what      `reads`, `changes` (the list itself), `calls` (a function that was given), `stops` (it can raise an error of its own); several with `+`
//   gives     `new` (a table that nobody else has), `same` (the list itself), `lazy` (what a loop goes over, which reads the list only then:
//             it sees what was added meanwhile), or nothing for a plain value
//   `opens`   an entry, or what the function gives, is replaced by its own entries if it is a list. Whether it is one:
//             1. the type says list, or says no list: by that alone
//             2. it allows both, and what is no list is never a table (`number | number[]`, an Instance or a list): `type(x) == "table"` at runtime
//             3. it allows both, and what is no list can be a table (`Pet | Pet[]`, an open `T | T[]`, `unknown`): an error at the build that says what to
//                write, as an empty table does not say which it is
// Members of a constructor (`Array.from`) have no object in front: only the arguments.
// `call`, `runtime` and `write` change by what the times say. The compiler's table is to be made from these lines by a script, with a check that says when
// the two differ.
// The same words mean the same Luau. So a call on `string[] | readonly number[]` is right as soon as each member has the same line.
// Whether something is a property, and may be written, says the declaration.
//
// Everywhere:
// - An index is what JavaScript makes of it: it counts from 0, a negative one from the end, what is not whole is cut off, NaN is 0.
//   A known number is worked out by the compiler; for any other one the runtime does it.
// - `this: ReadonlyArray<defined>`, as with the methods of today: a list whose entries may be `undefined` has no sure end in Luau.
// - What gives a new list gives one that is not frozen, also from a frozen one.
// - `const f = list.at` stays refused: `const f = (i: number) => list.at(i)`. A project that adds a method to `Array` itself is refused too:
//   Luau has nowhere to keep it. The error says to write a function.

interface ArrayLike<T> {
	readonly _nominal_Array: unique symbol;
	readonly [index: number]: T;

	/**
	 * How many entries the list has. It can only be read: `clear()` empties a list.
	 */
	readonly length: number;

	/** @deprecated Use `length`. */
	size(): number;
}

interface ReadonlyArray<T> extends ArrayLike<T>, Iterable<T> {
	/**
	 * Whether the list has no entries.
	 */
	isEmpty(this: ReadonlyArray<any>): boolean;

	/**
	 * The entries as one text, with `separator` between them, or `,` without one.
	 */
	join(this: ReadonlyArray<defined>, separator?: string): string;

	/**
	 * Copies the entries from index `from` up to and with `to` to the place `at`, in this list or in `target`, and gives the list it copied to. Luau's `table.move`.
	 */
	move(this: ReadonlyArray<defined>, from: number, to: number, at: number, target: Array<T>): Array<T>;
	move(this: Array<defined>, from: number, to: number, at: number, target?: Array<T>): Array<T>;

	/**
	 * Whether `value` is in the list, from the index `from` on.
	 */
	includes(this: ReadonlyArray<defined>, value: T, from?: number): boolean;

	/**
	 * The index of the first entry that is `value`, or -1. With `from` it looks from there on.
	 */
	indexOf(this: ReadonlyArray<defined>, value: T, from?: number): number;

	/**
	 * Whether `test` gives `true` for every entry. It stops at the first for which it does not.
	 */
	every(this: ReadonlyArray<defined>, test: (value: T, index: number, list: ReadonlyArray<T>) => boolean | undefined): boolean;

	/**
	 * Whether `test` gives `true` for an entry. It stops at the first for which it does.
	 */
	some(this: ReadonlyArray<defined>, test: (value: T, index: number, list: ReadonlyArray<T>) => boolean | undefined): boolean;

	/**
	 * Calls `run` for each entry in order. A `for` loop does the same, and can stop.
	 */
	forEach(this: ReadonlyArray<defined>, run: (value: T, index: number, list: ReadonlyArray<T>) => void): void;

	/**
	 * A new list with what `run` gives for each entry.
	 */
	map<U>(this: ReadonlyArray<defined>, run: (value: T, index: number, list: ReadonlyArray<T>) => U): Array<U>;

	/**
	 * What `map` gives, without the entries for which `run` gives `undefined`.
	 */
	mapFiltered<U>(this: ReadonlyArray<defined>, run: (value: T, index: number, list: ReadonlyArray<T>) => U): Array<NonNullable<U>>;

	/**
	 * A new list without the entries that are `undefined`. The only method for a list that may have some.
	 */
	filterUndefined(this: ReadonlyArray<T>): Array<NonNullable<T>>;

	/**
	 * A new list with the entries for which `test` gives `true`.
	 */
	filter<S extends T>(this: ReadonlyArray<defined>, test: (value: T, index: number, list: ReadonlyArray<T>) => value is S): Array<S>;
	filter(this: ReadonlyArray<defined>, test: (value: T, index: number, list: ReadonlyArray<T>) => boolean | undefined): Array<T>;

	/**
	 * Makes one value out of all entries: `run` gets what it gave last and the next entry. It begins with `start`, or with the first entry; then an
	 * empty list raises an error.
	 * @example
	 * const total = prices.reduce((sum, price) => sum + price, 0);
	 */
	reduce(this: ReadonlyArray<defined>, run: (last: T, value: T, index: number, list: ReadonlyArray<T>) => T): T;
	reduce<U>(this: ReadonlyArray<defined>, run: (last: U, value: T, index: number, list: ReadonlyArray<T>) => U, start: U): U;

	/**
	 * The first entry for which `test` gives `true`.
	 */
	find<S extends T>(this: ReadonlyArray<defined>, test: (value: T, index: number, list: ReadonlyArray<T>) => value is S): S | undefined;
	find(this: ReadonlyArray<defined>, test: (value: T, index: number, list: ReadonlyArray<T>) => boolean | undefined): T | undefined;

	/**
	 * The index of the first entry for which `test` gives `true`, or -1.
	 */
	findIndex(this: ReadonlyArray<defined>, test: (value: T, index: number, list: ReadonlyArray<T>) => boolean | undefined): number;

	/**
	 * The entry at `index`, where `-1` is the last one. `undefined` when there is none.
	 * @example
	 * const last = list.at(-1);
	 */
	at(this: ReadonlyArray<defined>, index: number): T | undefined;

	/**
	 * A new list with the entries from `start` up to, but not with, `end`. Without `end` it goes to the last one. A negative number counts from the end.
	 * @example
	 * [1, 2, 3, 4].slice(1, 3); // [2, 3]
	 * [1, 2, 3, 4].slice(-2);   // [3, 4]
	 */
	slice(this: ReadonlyArray<defined>, start?: number, end?: number): Array<T>;

	/**
	 * A new list with the entries of this one, then those of each argument that is a list, and each other argument as it is.
	 *
	 * The type of an argument has to say whether it is a list: at runtime an empty list and an empty object are the same.
	 */
	concat<U extends ReadonlyArray<defined>>(this: ReadonlyArray<defined>, ...items: U): Array<T | Spread<U[number]>>;

	/**
	 * A new list in which each entry that is a list is replaced by its entries. It opens one level; call it again for another one.
	 */
	flat(this: ReadonlyArray<defined>): Array<Spread<T>>;

	/**
	 * What `map` gives, opened by one level: for one entry the function may give none, one, or many.
	 * @example
	 * const pets = players.flatMap((player) => petsOf(player));
	 */
	flatMap<U extends defined>(this: ReadonlyArray<defined>, run: (value: T, index: number, list: ReadonlyArray<T>) => U): Array<Spread<U>>;

	/**
	 * The last entry for which `test` gives `true`.
	 */
	findLast<S extends T>(this: ReadonlyArray<defined>, test: (value: T, index: number, list: ReadonlyArray<T>) => value is S): S | undefined;
	findLast(this: ReadonlyArray<defined>, test: (value: T, index: number, list: ReadonlyArray<T>) => boolean | undefined): T | undefined;

	/**
	 * The index of the last entry for which `test` gives `true`, or -1.
	 */
	findLastIndex(this: ReadonlyArray<defined>, test: (value: T, index: number, list: ReadonlyArray<T>) => boolean | undefined): number;

	/**
	 * The index of the last entry that is `value`, or -1. With `from` it looks from there towards the start.
	 */
	lastIndexOf(this: ReadonlyArray<defined>, value: T): number;
	lastIndexOf(this: ReadonlyArray<defined>, value: T, from: number): number;

	/**
	 * Each entry with its index, which counts from 0, also those that are added while the loop runs. For loops, `...` and `Array.from`: there it becomes a plain loop of Luau.
	 * @example
	 * for (const [index, pet] of pets.entries()) print(index, pet.name);
	 */
	entries(this: ReadonlyArray<defined>): Iterable<[index: number, value: T]>;

	/**
	 * What `sort` gives, as a new list. This one stays as it is, and `compare` is the same.
	 */
	toSorted(this: ReadonlyArray<defined>, compare?: (a: T, b: T) => number | boolean): Array<T>;

	/**
	 * A new list with the entries from the last to the first.
	 */
	toReversed(this: ReadonlyArray<defined>): Array<T>;

	/**
	 * What `splice` leaves, as a new list. This one stays as it is.
	 */
	toSpliced(this: ReadonlyArray<defined>, start: number): Array<T>;
	toSpliced(this: ReadonlyArray<defined>, start: number, count: number, ...items: ReadonlyArray<T>): Array<T>;

	/**
	 * A new list in which the entry at `index` is `value`. An error if there is no such entry.
	 * @example
	 * state.pets = state.pets.with(2, renamed);
	 */
	with(this: ReadonlyArray<defined>, index: number, value: T): Array<T>;
}

interface Array<T> extends ReadonlyArray<T> {
	[index: number]: T;

	/**
	 * Adds `items` at the end. Gives how many entries there are then.
	 */
	push(this: Array<defined>, ...items: ReadonlyArray<T>): number;

	/**
	 * Takes the last entry out and gives it, or `undefined`.
	 */
	pop(this: Array<defined>): T | undefined;

	/**
	 * Takes the first entry out and gives it, or `undefined`. All others move by one place.
	 */
	shift(this: Array<defined>): T | undefined;

	/**
	 * Adds `items` at the start. Gives how many entries there are then.
	 */
	unshift(this: Array<defined>, ...items: ReadonlyArray<T>): number;

	/**
	 * Puts `value` at `index`. What was there, and all that follow, move by one place.
	 */
	insert(this: Array<defined>, index: number, value: T): void;

	/**
	 * Takes the entry at `index` out and gives it. All that follow move by one place.
	 */
	remove(this: Array<defined>, index: number): T | undefined;

	/**
	 * Takes the entry at `index` out and puts the last one in its place. Faster than `remove`, and the order changes.
	 */
	unorderedRemove(this: Array<defined>, index: number): T | undefined;

	/**
	 * Puts the list itself in order, and gives it. `toSorted` gives a new one. Entries that are equal stay as they were to each other.
	 *
	 * `compare` says which of two comes before: `a` does when it gives a number below 0. Or it gives a boolean, and `true` means that `a` comes
	 * before; that is ours, in JavaScript such a function sorts nothing. Without it, numbers go by size and texts by their bytes.
	 * @example
	 * pets.sort((a, b) => b.level - a.level); // the highest first
	 */
	sort(this: Array<defined>, compare?: (a: T, b: T) => number | boolean): Array<T>;

	/**
	 * Takes all entries out.
	 */
	clear(this: Array<T>): void;

	/**
	 * Takes `count` entries out, from `start` on, and puts `items` in their place. Gives what it took out. Without `count` it takes all that follow.
	 */
	splice(this: Array<defined>, start: number): Array<T>;
	splice(this: Array<defined>, start: number, count: number, ...items: ReadonlyArray<T>): Array<T>;

	/**
	 * Turns the list itself around, and gives it. `toReversed` gives a new one.
	 */
	reverse(this: Array<defined>): Array<T>;

	/**
	 * Puts `value` in the place of every entry from `start` up to, but not with, `end`, and gives the list. It adds none: `new Array(5, value)` makes a full one.
	 */
	fill(this: Array<defined>, value: T, start?: number, end?: number): Array<T>;
}

interface ArrayConstructor {
	/**
	 * An empty list. With `length`, one that has room for so many, and `value` in every place if there is one.
	 */
	new <T>(): Array<T>;
	new <T>(length: number): Array<T>;
	new <T>(length: number, value: T): Array<T>;

	/**
	 * A new list with everything that a loop over `source` gives: a list, a set, a map, a string, a generator, `map.keys()`.
	 * With `run`, what that makes of each.
	 * @example
	 * const names = Array.from(byName.keys());
	 */
	from<T extends defined>(source: Iterable<T> | ReadonlyArray<T>): Array<T>;
	from<T extends defined, U extends defined>(source: Iterable<T> | ReadonlyArray<T>, run: (value: T, index: number) => U): Array<U>;
}

declare const Array: ArrayConstructor;

/** What the function in front of a text in backticks gets. */
interface TemplateStringsArray extends Array<string> {}

/** What an entry becomes when a list is opened by one level. */
type Spread<T> = T extends ReadonlyArray<infer U> ? U : T;

// What the runs against JavaScript have to hold, beside the usual cases:
// - `concat`, `flat`, `flatMap`: the three cases of `opens`, an empty list among the entries in each.
// - `slice()` of a frozen list can be changed; `slice(2, 1)` is empty; `slice(-9)` is all.
// - `at(-1)` of an empty list; `at(list.length)`; `at(1.5)` is `at(1)`; `at(-0.5)` is `at(0)`.
// - `with(-1, x)`; `with(9, x)` on a short list raises an error, as does a negative one before the start.
// - `splice(1)`, `splice(-1, 1)`, `splice(1, 0, a, b)`, `splice(0, 99)`; a `count` below 0 is 0. `toSpliced` the same, the list as before.
// - `splice(1)` takes all that follow, `lastIndexOf(x)` looks at all: with `undefined` for the second argument JavaScript does something else, so that is a type error.
// - `const e = list.entries(); list.push(3); [...e]` has the new entry.
// - the function of `findLast`, `flatMap` that adds to the list or takes from it while it runs: how many entries are visited is fixed at the start.
//   JavaScript then visits holes as `undefined`; we have none: `findLast` passes over them. That goes into `docs/differences.md`.
// - `toSorted` as `sort` does it, stable, with both forms of `compare`. Which form it is, its type says; asked at runtime only when it can give both.
// - `fill` and `reverse` on a frozen list are type errors, as it is a `ReadonlyArray`. `reverse()` in the middle of a chain: the same list.
// - `Array.from("abc")` gives letters as `[..."abc"]` does. `Array.from({ length: 5 })` is refused by the type: `new Array(5, …)`.
// - `list.length` after `list.push`, in a loop's condition, in `while (list.length > 0)`; `length` may be read once where it cannot change.

type ReadVoxelsArray<T> = Array<Array<Array<T>>> & { Size: Vector3 };

// Group 5: maps and sets, whole. Ours, 29 December 2026; the words are our own. The marks are those of `lists.d.ts`, where the head explains them.
//
// Everywhere:
// - A map and a set have no order. JavaScript goes through them in the order in which the entries came; Luau does not keep that. The doc says so first.
// - `size` has to count: Luau knows no number of entries. A comparison with 0, and `if (map.size)`, become the test of `isEmpty()`.
// - `size` is a number here. `size()` goes with group 6; the converter reads with a file of its own, where it is both.
// - An entry that is added during a loop over the map may or may not come up, and Luau may raise an error for it. Taking the present one out is fine.
//   As today, and in `docs/differences.md`.
// - A value that is `undefined` is no entry in Luau: `map.set(key, undefined)` takes the entry out. An error of the compiler when the type of the value is
//   `undefined` for sure; the lint warns when it may be.
// - A key that is NaN raises an error in Luau, as today.

interface ReadonlyMap<K, V> extends Iterable<[K, V]> {
	readonly _nominal_Map: unique symbol;

	/**
	 * How many entries the map has. It counts them one by one; `size === 0` and `isEmpty()` do not.
	 */
	readonly size: number & (() => number);

	/**
	 * Whether the map has no entries.
	 */
	isEmpty(this: ReadonlyMap<K, V>): boolean;

	/**
	 * Whether there is an entry for `key`.
	 */
	has(this: ReadonlyMap<K, V>, key: K): boolean;

	/**
	 * The value for `key`, or `undefined`.
	 */
	get(this: ReadonlyMap<K, V>, key: K): V | undefined;

	/**
	 * Calls `run` for each entry, in no order. A `for` loop does the same, and can stop.
	 */
	forEach(this: ReadonlyMap<K, V>, run: (value: V, key: K, map: ReadonlyMap<K, V>) => void): void;

	/**
	 * The keys, in no order. For loops, `...`, `Array.from` and `new Set(…)`: there it becomes a plain loop of Luau.
	 * @example
	 * const names = Array.from(byName.keys()).sort();
	 */
	keys(this: ReadonlyMap<K, V>): Iterable<K>;

	/**
	 * The values, in no order. For loops, `...` and `Array.from`.
	 */
	values(this: ReadonlyMap<K, V>): Iterable<V>;

	/**
	 * Each key with its value, in no order. The map itself gives the same in a loop.
	 */
	entries(this: ReadonlyMap<K, V>): Iterable<[K, V]>;
}

interface Map<K, V> extends ReadonlyMap<K, V> {
	/**
	 * Puts `value` in the place of `key`, and gives the map.
	 */
	set(this: Map<K, V>, key: K, value: V): this;

	/**
	 * Takes the entry for `key` out. Gives whether there was one.
	 */
	delete(this: Map<K, V>, key: K): boolean;

	/**
	 * Takes all entries out.
	 */
	clear(this: Map<K, V>): void;
}

interface WeakMap<K extends object, V> extends Map<K, V> {}

interface ReadonlySet<T> extends Iterable<T> {
	readonly _nominal_Set: unique symbol;

	/**
	 * How many values the set has. It counts them one by one; `size === 0` and `isEmpty()` do not.
	 */
	readonly size: number & (() => number);

	/**
	 * Whether the set has no values.
	 */
	isEmpty(this: ReadonlySet<T>): boolean;

	/**
	 * Whether `value` is in the set.
	 */
	has(this: ReadonlySet<T>, value: T): boolean;

	/**
	 * Calls `run` for each value, in no order. A `for` loop does the same, and can stop.
	 */
	forEach(this: ReadonlySet<T>, run: (value: T, same: T, set: ReadonlySet<T>) => void): void;

	/**
	 * The values, in no order. The set itself gives the same in a loop.
	 */
	keys(this: ReadonlySet<T>): Iterable<T>;
	values(this: ReadonlySet<T>): Iterable<T>;

	/**
	 * Each value twice, as a map would give it.
	 */
	entries(this: ReadonlySet<T>): Iterable<[T, T]>;

	/**
	 * A new set with the values of both.
	 */
	union<U>(this: ReadonlySet<T>, other: ReadonlySet<U>): Set<T | U>;

	/**
	 * A new set with the values that are in both.
	 */
	intersection<U>(this: ReadonlySet<T>, other: ReadonlySet<U>): Set<T & U>;

	/**
	 * A new set with the values that are not in `other`.
	 */
	difference(this: ReadonlySet<T>, other: ReadonlySet<unknown>): Set<T>;

	/**
	 * A new set with the values that are in only one of the two.
	 */
	symmetricDifference<U>(this: ReadonlySet<T>, other: ReadonlySet<U>): Set<T | U>;

	/**
	 * Whether every value of this set is in `other`.
	 */
	isSubsetOf(this: ReadonlySet<T>, other: ReadonlySet<unknown>): boolean;

	/**
	 * Whether every value of `other` is in this set.
	 */
	isSupersetOf(this: ReadonlySet<T>, other: ReadonlySet<unknown>): boolean;

	/**
	 * Whether no value is in both.
	 */
	isDisjointFrom(this: ReadonlySet<T>, other: ReadonlySet<unknown>): boolean;
}

interface Set<T> extends ReadonlySet<T> {
	/**
	 * Puts `value` into the set, and gives the set.
	 */
	add(this: Set<T>, value: T): this;

	/**
	 * Takes `value` out. Gives whether it was there.
	 */
	delete(this: Set<T>, value: T): boolean;

	/**
	 * Takes all values out.
	 */
	clear(this: Set<T>): void;
}

interface WeakSet<T extends object> extends Set<T> {}

interface ReadonlyMapConstructor {
	/**
	 * A new map, empty or with the entries of `entries`: a list of pairs, another map, or what a generator gives.
	 */
	new <K, V>(): ReadonlyMap<K, V>;
	new <K, V>(entries: Iterable<readonly [K, V]> | ReadonlyArray<readonly [K, V]>): ReadonlyMap<K, V>;
}
interface MapConstructor {
	/**
	 * A new map, empty or with the entries of `entries`: a list of pairs, another map, or what a generator gives.
	 * @example
	 * const copy = new Map(prices);
	 */
	new <K, V>(): Map<K, V>;
	new <K, V>(entries: Iterable<readonly [K, V]> | ReadonlyArray<readonly [K, V]>): Map<K, V>;

	/**
	 * Puts each entry of `list` under the key that `keyOf` gives for it.
	 * @example
	 * const teams = Map.groupBy(players, (player) => player.Team);
	 */
	groupBy<K extends defined, T extends defined>(list: Iterable<T> | ReadonlyArray<T>, keyOf: (value: T, index: number) => K): Map<K, Array<T>>;
}
interface WeakMapConstructor {
	/**
	 * A map that does not keep its keys alive: an entry goes when nobody else holds its key.
	 */
	new <K extends object, V>(): WeakMap<K, V>;
	new <K extends object, V>(entries: Iterable<readonly [K, V]> | ReadonlyArray<readonly [K, V]>): WeakMap<K, V>;
}
interface ReadonlySetConstructor {
	/**
	 * A new set, empty or with the values that a loop over `values` gives.
	 */
	new <T>(): ReadonlySet<T>;
	new <T>(values: Iterable<T> | ReadonlyArray<T>): ReadonlySet<T>;
}
interface SetConstructor {
	/**
	 * A new set, empty or with the values that a loop over `values` gives.
	 * @example
	 * const seen = new Set(byName.keys());
	 */
	new <T>(): Set<T>;
	new <T>(values: Iterable<T> | ReadonlyArray<T>): Set<T>;
}
interface WeakSetConstructor {
	/**
	 * A set that does not keep its values alive: one goes when nobody else holds it.
	 */
	new <T extends object>(): WeakSet<T>;
	new <T extends object>(values: Iterable<T> | ReadonlyArray<T>): WeakSet<T>;
}

declare const ReadonlyMap: ReadonlyMapConstructor;
declare const Map: MapConstructor;
declare const WeakMap: WeakMapConstructor;
declare const ReadonlySet: ReadonlySetConstructor;
declare const Set: SetConstructor;
declare const WeakSet: WeakSetConstructor;

// What the runs against JavaScript have to hold, beside the usual cases. Compare as sorted lists, as there is no order:
// - `new Map(map)`, `new Map(map.entries())`, `new Map([...map])`: a copy, the first stays as it is. Two pairs with one key: the last wins.
// - `new Set("hello")` has four letters; `new Set(list)` with values twice; `new Set(set)`.
// - `[...map.keys()].length === map.size`; `Array.from(map.values(), (v) => v * 2)`; a `break` and a `return` in a loop over `keys()`.
// - `const k = map.keys(); map.set("new", 1); [...k]` has "new": it is lazy.
// - Taking the present entry out inside a loop over `map`, `keys()`, `entries()`.
// - `a.union(a)`, `a.difference(a)`, with the empty set on either side; the results are new also when nothing changed.
// - `isSubsetOf` of itself and of the empty set.
// - `Map.groupBy([], f)`; a key that is an object; the order inside each group is that of the list.
// - `if (map.size)`, `!map.size`, `map.size > 0`, `map.size >= 1`, `0 < map.size` are the quick test; `map.size > 1` counts.

// Groups 3 and 7: texts, whole. Ours, 29 December 2026; the words are our own. The marks are those of `lists.d.ts`, where the head explains them.
//
// Everywhere:
// - A text of Luau is a row of bytes. So `length` and every index count bytes: "é" is two of them. In JavaScript it is one. The doc says so first, and names `utf8`.
// - Methods are JavaScript's and count from 0. What Luau has of its own stays under its own name, `string.sub`, `string.find`, `string.format`, and counts from 1.
// - No method takes a pattern: `"a.b".includes(".")` means the point. Patterns are `string.match`, `string.gsub` and their like.
// - An index is what JavaScript makes of it, as with lists.
// - Until group 7 the methods of today (`sub`, `lower`, `upper`, `rep`, `find`, `match`, `gmatch`, `gsub`, `format`, `byte`, `reverse`) stand beside these. They go then:
//   a call of one is an error that says what to write.

interface String extends Iterable<string> {
	readonly _nominal_String: unique symbol;

	/**
	 * One byte of the text, as a text of its own; for the letters A to Z, figures and signs that is the character. `at(-1)` counts from the end.
	 */
	readonly [index: number]: string;

	/**
	 * How many bytes the text has. A letter with an accent has two, an emoji four or more: `utf8.len(text)` counts characters.
	 */
	readonly length: number;

	/**
	 * The byte at `index` as a text, where `-1` is the last one. `undefined` when there is none.
	 */
	at(this: string, index: number): string | undefined;

	/**
	 * The byte at `index` as a text, or an empty text when there is none.
	 */
	charAt(this: string, index: number): string;

	/**
	 * The part from `start` up to, but not with, `end`. Without `end` it goes to the last byte. A negative number counts from the end.
	 * @example
	 * "Bloodmoon".slice(0, 5); // "Blood"
	 * "Bloodmoon".slice(-4);   // "moon"
	 */
	slice(this: string, start?: number, end?: number): string;

	/**
	 * Whether `part` is in the text, from the index `from` on. It is no pattern: "." means a point.
	 */
	includes(this: string, part: string, from?: number): boolean;

	/**
	 * Whether the text begins with `part`, or has it at the index `at`.
	 */
	startsWith(this: string, part: string, at?: number): boolean;

	/**
	 * Whether the text ends with `part`. With `end` it looks only at what stands before that index.
	 */
	endsWith(this: string, part: string, end?: number): boolean;

	/**
	 * The index where `part` stands first, or -1. With `from` it looks from there on. It is no pattern.
	 */
	indexOf(this: string, part: string, from?: number): number;

	/**
	 * The index where `part` stands last, or -1. With `from` it looks from there towards the start.
	 */
	lastIndexOf(this: string, part: string, from?: number): number;

	/**
	 * The parts between each `separator`. With an empty one, each byte. With `most`, no more parts than that.
	 * @example
	 * "red,green".split(","); // ["red", "green"]
	 */
	split(this: string, separator?: string, most?: number): Array<string>;

	/**
	 * The text with `by` in the place of the first `part`. In `by`, `$&` stands for what was found and `$$` for one `$`.
	 */
	replace(this: string, part: string, by: string): string;
	replace(this: string, part: string, by: (found: string, index: number, text: string) => string): string;

	/**
	 * The text with `by` in the place of every `part`. In `by`, `$&` stands for what was found and `$$` for one `$`.
	 * @example
	 * "a-b-c".replaceAll("-", " "); // "a b c"
	 */
	replaceAll(this: string, part: string, by: string): string;
	replaceAll(this: string, part: string, by: (found: string, index: number, text: string) => string): string;

	/**
	 * The text without the spaces, tabs and line breaks at both ends.
	 */
	trim(this: string): string;

	/**
	 * The text without the spaces, tabs and line breaks before it.
	 */
	trimStart(this: string): string;

	/**
	 * The text without the spaces, tabs and line breaks after it.
	 */
	trimEnd(this: string): string;

	/**
	 * The text with `fill` in front, until it has `length` bytes. `fill` is a space when none is given.
	 * @example
	 * `${minutes}:${tostring(seconds).padStart(2, "0")}`; // "3:07"
	 */
	padStart(this: string, length: number, fill?: string): string;

	/**
	 * The text with `fill` after it, until it has `length` bytes. `fill` is a space when none is given.
	 */
	padEnd(this: string, length: number, fill?: string): string;

	/**
	 * The text `count` times, or an empty text for 0 and below.
	 */
	repeat(this: string, count: number): string;

	/**
	 * The text in small letters. Only A to Z change.
	 */
	toLowerCase(this: string): string;

	/**
	 * The text in capital letters. Only a to z change.
	 */
	toUpperCase(this: string): string;

	/** @deprecated Use `length`. */
	size(this: string): number;
}

// For `docs/differences.md`: bytes in place of JavaScript's units; `repeat` below 0 gives "" and raises no error; `toLowerCase`, `toUpperCase` only A to Z;
// `trim` only knows the blanks of ASCII, not the space that never breaks a line (U+00A0). A loop over a text goes by characters, as today, and so does `[...text]`; an index does not.
//
// Refused, with what to write: a `RegExp`; `split()` without a separator (today it splits at ",", in JavaScript it gives the whole text); `substring`, `substr`: `slice`; `charCodeAt`: `string.byte`;
// `concat`: `+`; `localeCompare`: `<`; `text.length = …`.
//
// What the runs against JavaScript have to hold, beside the usual cases, with texts of A to Z:
// - every sign of a pattern as it is: `"a.b%c".replaceAll("%", ".")`, `includes("[")`, `split(".")`, `trim` of a text with `%`.
// - `replace("a", "$&$&")`, `"$$"`, "$`", `"$'"`, `"$1"` (stays), a `$` at the end; the same for `replaceAll`; a function that gives `"$&"` puts it in as it is.
// - an empty `part`: `includes("")`, `indexOf("", 9)`, `lastIndexOf("")`, `replace("", "x")`, `replaceAll("", "-")`, `split("")`, and `"".split("")`, `"".split(",")`.
// - `split(",", 0)`, `split(",", 2)`; a separator at the start, at the end, twice in a row.
// - `indexOf("a", -5)`, `lastIndexOf("a", -5)`, `startsWith("b", 1)`, `endsWith("b", 2)`, all past the end.
// - `padStart(5, "ab")` cuts the fill; `padStart(1)` of a longer text; `padStart(5, "")`.
// - `text[9]` is `undefined`, `charAt(9)` is "", `at(-9)` is `undefined`; `text[-1]` is `undefined`.
// - `slice` with every pair of -3 to 3 on "abc" and on "".
// - A long text without what is looked for: `trimEnd` of 100,000 spaces and a letter must not take a second. A pattern `^(.-)%s*$` does.

// Group 4: `Object`, `toFixed`, `typeof`. Ours, 29 December 2026; the words are our own. The marks are those of `lists.d.ts`.

interface ObjectConstructor {
	/**
	 * The keys of an object, in no order that you can count on. A key that is a number stays a number.
	 * @example
	 * for (const name of Object.keys(prices)) print(name);
	 */
	keys<T extends object>(object: T): Array<T extends unknown ? { [K in keyof T]-?: K }[keyof T] : never>;

	/**
	 * The values of an object, in no order that you can count on.
	 */
	values<T extends object>(object: T): Array<T extends unknown ? { [K in keyof T]-?: Exclude<T[K], undefined> }[keyof T] : never>;

	/**
	 * Each key of an object with its value, in no order that you can count on.
	 * @example
	 * for (const [name, price] of Object.entries(prices)) print(name, price);
	 */
	entries<T extends object>(object: T): Array<T extends unknown ? { [K in keyof T]-?: [K, Exclude<T[K], undefined>] }[keyof T] : never>;

	/**
	 * An object out of pairs of a key and a value, from a list or a map. The last pair with a key wins.
	 * @example
	 * Object.fromEntries([["sword", 100], ["bow", 80]]); // { sword: 100, bow: 80 }
	 */
	fromEntries<K extends string | number, V>(
		entries: Iterable<readonly [K, V]>,
	): string extends K ? Record<K, V> : number extends K ? Record<K, V> : Partial<Record<K, V>>;

	/**
	 * Writes the fields of each source into `target`, and gives `target` back. `{ ...a, ...b }` makes a new object instead.
	 */
	assign<T extends object, A>(target: T, source: A): T & A;
	assign<T extends object, A, B>(target: T, first: A, second: B): T & A & B;
	assign<T extends object, A, B, C>(target: T, first: A, second: B, third: C): T & A & B & C;
}
declare const Object: ObjectConstructor;

interface Number {
	readonly _nominal_Number: unique symbol;

	/**
	 * The number as a text with `digits` figures after the point, 0 when none is given. A half is rounded away from zero.
	 * @example
	 * (2.5).toFixed(1); // "2.5"
	 */
	toFixed(this: number, digits?: number): string;

	/**
	 * Divides and rounds down, as Luau's `//` does.
	 * @example
	 * (7).idiv(2); // 3
	 * (-7).idiv(2); // -4
	 */
	idiv(this: number, other: number): number;
}

// `typeof x === "…"` needs no declaration: TypeScript knows it. What the compiler does with it:
// - `"string"`, `"number"`, `"boolean"`: `type(x) == "…"`, with `==` and `!=`, either side, and in a `switch`. `"undefined"`: `x == nil`.
// - `"function"`: the same, but an error when the value can be a class, which is a table in Luau; `unknown` and `any` can be one. It says to write `typeIs(x, "function")`.
// - `"object"`: an error that proposes `is`. `"symbol"`, `"bigint"`, and `typeof x` in any other place: an error that proposes `typeOf(x)`.
//
// For `docs/differences.md`: no order of keys; a key that is a number stays one, where JavaScript makes it a text; a field that is `undefined` is not there, so it is
// neither a key nor does `assign` write it over what `target` has (as with `...` today).
//
// Refused, with what to write: `Object.keys` and its like of a list, a map, a set (they have `keys()`, `entries()`), a text, an Instance or a type of Roblox, and of a type parameter
// that can be one of these.
// A loop over `Object.keys`, `values` or `entries` goes over the object itself and makes no list, when the loop does not add to the object.
//
// What the runs have to hold:
// - keys, values, entries of `{}`, of a class's object (its own fields, not its methods), of an object with a key `0` and `-1`; sorted before they are compared.
// - `fromEntries(Object.entries(o))` is `o` again; from a `Map`; twice the same key; a value `undefined`.
// - `assign` gives `target` itself; a later source wins; a source `undefined` is passed over; `assign(a, a)`.
// - `toFixed`: `(0.5).toFixed(0)` is "1", `(2.5).toFixed(0)` "3", `(-2.5).toFixed(0)` "-3", `(0.125).toFixed(2)` "0.13", `(1.005).toFixed(2)` "1.00": Luau's `%.2f` rounds an exact half to the even
//   figure. `(-0).toFixed(1)` "0.0", `(-0.001).toFixed(2)` "-0.00", `(1e21).toFixed(2)` "1e+21", `NaN`, `Infinity`.
//   0 to 99 digits, else an error (Luau's format takes no more; JavaScript goes to 100). An exact half is `x * 2 ^ digits % 1 == 0.5`: only then Luau's rounding is another.
//   Tried on 12,000 numbers against JavaScript: `measure/fixed.luau`.

// What a loop, `...` and a generator go over. As today, but for the three type parameters. Not in use yet: no project and no test reads this file.

type IteratorResult<Yields, Returns = void> = IteratorYieldResult<Yields> | IteratorReturnResult<Returns>;
interface IteratorYieldResult<Yields> {
	done: false;
	value: Yields;
}
interface IteratorReturnResult<Returns> {
	done: true;
	value: Returns;
}
interface Iterator<Yields, Returns = void, Next = undefined> {
	next: (...args: [] | [Next]) => IteratorResult<Yields, Returns>;
}
interface AsyncIterator<Yields, Returns = any, Next = undefined> {
	next: (...args: [] | [Next]) => Promise<IteratorResult<Yields, Returns>>;
}
// TypeScript 6 and 7 look for three type parameters on the four below. With one they refuse every loop over a set.
interface Iterable<T, Return = any, Next = any> {
	[Symbol.iterator](): Iterator<T, Return, Next>;
}
interface AsyncIterable<T, Return = any, Next = any> {
	[Symbol.asyncIterator](): AsyncIterator<T, Return, Next>;
}
interface IterableIterator<T, Return = any, Next = any> extends Iterator<T, Return, Next> {
	[Symbol.iterator](): IterableIterator<T, Return, Next>;
}
interface AsyncIterableIterator<T, Return = any, Next = any> extends AsyncIterator<T, Return, Next> {
	[Symbol.asyncIterator](): AsyncIterableIterator<T, Return, Next>;
}
interface Generator<Yields = unknown, Returns = void, Next = unknown> extends Iterator<Yields, Returns, Next> {
	next: (...args: [] | [Next]) => IteratorResult<Yields, Returns>;
	[Symbol.iterator](): Generator<Yields, Returns, Next>;
}
interface AsyncGenerator<Yields = unknown, Returns = any, Next = unknown> extends AsyncIterator<Yields, Returns, Next> {
	next: (...args: [] | [Next]) => Promise<IteratorResult<Yields, Returns>>;
	[Symbol.asyncIterator](): AsyncGenerator<Yields, Returns, Next>;
}
interface IterableFunction<T> extends Iterable<T> {
	(): T;
}

// Group 8: promises, whole. Ours, 29 December 2026; the words are our own. The marks are those of `lists.d.ts`, where the head explains them, and one more way:
//   `method NAME`   `p:NAME(…)`, on the promise as it is
//   `chain NAME`    the same, but what stands at the head of the chain is one of ours first: `TS.Promise.of(p):NAME(…)`. A promise of a package that was compiled
//                   for the old ones is made one of ours by it, so that `catch` gets what was thrown. No `of` where the head is ours for sure: `new Promise`, a
//                   member of `Promise`, a call of an `async` function of this project, or what another `chain` gave.
//
// Everywhere:
// - A promise that has its value answers at once, not after the running code: `promises-at-once` in `docs/differences.md`.
// - To cancel is not to fail. What waits for a cancelled promise is cancelled too: `then` and `catch` are not called, `finally` is. `await` and `expect` raise
//   `Promise.Cancelled`, as the code cannot go on without a value. Nothing warns of it.
// - A promise is cancelled when all that waited for it was. So one that something else still waits for goes on.
// - A failure that nobody takes is a warning in the output: what was thrown, the way there, and where the promise was made.

/**
 * What `await` can wait for.
 */
interface PromiseLike<T> {
	then<A = T, B = never>(
		onValue?: ((value: T) => A | PromiseLike<A>) | void,
		onFailure?: ((reason: any) => B | PromiseLike<B>) | void,
	): PromiseLike<A | B>;
}

/**
 * A value that comes later, or the reason why it does not.
 */
interface Promise<T> {
	/**
	 * Calls `onValue` with the value once it is there, or `onFailure` with what was thrown. Gives a promise of what they give back.
	 */
	then<A = T, B = never>(
		onValue?: ((value: T) => A | PromiseLike<A>) | void,
		onFailure?: ((reason: any) => B | PromiseLike<B>) | void,
	): Promise<A | B>;

	/**
	 * Calls `onFailure` with what was thrown when the promise fails, and goes on with what it gives back.
	 */
	catch<B = never>(onFailure?: ((reason: any) => B | PromiseLike<B>) | void): Promise<T | B>;

	/**
	 * Calls `run` when the promise ends, however it does: with a value, by a failure or because it was cancelled. The value and the failure pass through.
	 * A promise that `run` gives back is waited for.
	 */
	finally(run?: (() => unknown) | void): Promise<T>;

	/**
	 * The same promise, but it fails after `seconds` if it has not ended by then, and cancels this one when nothing else waits for it.
	 * The reason is `Promise.TimedOut`, or `reason` if you give one.
	 * @example
	 * const save = await loadSave(player).timeout(10);
	 */
	timeout(seconds: number, reason?: unknown): Promise<T>;

	/**
	 * Stops the promise and all that waits for it, and calls what `onCancel` was given. One that has ended stays as it is.
	 */
	cancel(): void;

	/**
	 * Waits for the value outside of an `async` function: it stops the running code until then, as `task.wait` does. Raises what was thrown.
	 */
	expect(): T;

	/**
	 * How far the promise is.
	 */
	getStatus(): Promise.Status;
	/** @deprecated */
	andThen<TResult1 = T, TResult2 = never>(
		this: Promise<T>,
		onResolved?: ((value: T) => TResult1 | Promise<TResult1>) | void,
		onRejected?: ((reason: any) => TResult2 | Promise<TResult2>) | void,
	): Promise<TResult1 | TResult2>;
	/** @deprecated */
	andThenCall<P extends Array<any>, R>(this: Promise<T>, callback: (...args: P) => R, ...args: P): Promise<R>;
	/** @deprecated */
	andThenReturn<U>(this: Promise<T>, value: U): Promise<U>;
	/** @deprecated */
	finallyCall<P extends Array<any>, R>(this: Promise<T>, callback: (...args: P) => R, ...args: P): Promise<R>;
	/** @deprecated */
	finallyReturn<U>(this: Promise<T>, value: U): Promise<U>;
	/** @deprecated */
	tap(this: Promise<T>, tapHandler: (value: T) => void): Promise<T>;
	/** @deprecated */
	now(this: Promise<T>, rejectionValue?: any): Promise<T>;
	/** @deprecated */
	await(this: Promise<T>): LuaTuple<[true, T] | [false, unknown]>;
	/** @deprecated */
	awaitStatus(this: Promise<T>): LuaTuple<[Promise.Status, unknown]>;
}

declare namespace Promise {
	type Status = "Started" | "Resolved" | "Rejected" | "Cancelled";
}

interface PromiseFulfilledResult<T> {
	status: "fulfilled";
	value: T;
}
interface PromiseRejectedResult {
	status: "rejected";
	/** What was thrown, or `Promise.Cancelled`. */
	reason: any;
}
/** How one promise of `Promise.allSettled` ended. */
type PromiseSettledResult<T> = PromiseFulfilledResult<T> | PromiseRejectedResult;

/** What `Promise.any` fails with when none of the promises has a value. */
interface AggregateError {
	readonly message: string;
	/** What each promise failed with, in the order of the list. */
	readonly errors: any[];
}

interface PromiseWithResolvers<T> {
	promise: Promise<T>;
	resolve: (value: T | PromiseLike<T>) => void;
	reject: (reason?: any) => void;
}

/**
 * What `await` gives for a `T`: the value of a promise, also of one inside another, and `T` itself when it is none.
 */
// In this form TypeScript takes `await` of a `Promise<T>` for a `T` also where `T` is open; with `T extends PromiseLike<infer Held>` it does not.
type Awaited<T> = T extends object & { then(onValue: infer Run, ...rest: any): any }
	? Run extends (value: infer Held, ...rest: any) => any
		? Awaited<Held>
		: never
	: T;

// Each member is a field of `TS.Promise`, called with a dot: `runtime Promise.all`.
interface PromiseConstructor {
	/**
	 * What a promise fails with when its `timeout` is over. Compare with `===`.
	 */
	readonly TimedOut: unique symbol;

	/**
	 * What `await` and `expect` raise for a promise that was cancelled. Compare with `===`.
	 * @example
	 * try {
	 * 	await walk;
	 * } catch (e) {
	 * 	if (e !== Promise.Cancelled) throw e;
	 * }
	 */
	readonly Cancelled: unique symbol;

	/**
	 * The names that `getStatus()` gives.
	 */
	readonly Status: { readonly [S in Promise.Status]: S };

	/**
	 * Runs `run` at once, and gives a promise that ends when it calls `resolve` or `reject`, or raises an error. `run` may wait.
	 * `onCancel` takes a function that puts away what was begun; it is called if the promise is cancelled.
	 * @example
	 * const touched = new Promise<BasePart>((resolve, _, onCancel) => {
	 * 	const connection = door.Touched.Once(resolve);
	 * 	onCancel(() => connection.Disconnect());
	 * });
	 */
	new <T>(
		run: (
			resolve: (value: T | PromiseLike<T>) => void,
			reject: (reason?: unknown) => void,
			onCancel: (undo?: () => void) => boolean,
		) => void,
	): Promise<T>;

	/**
	 * A promise that has `value`. Given a promise, it ends as that one does.
	 */
	resolve(this: void): Promise<void>;
	resolve<T>(this: void, value: T): Promise<Awaited<T>>;

	/**
	 * A promise that has failed with `reason`.
	 */
	reject(this: void, reason?: unknown): Promise<never>;

	/**
	 * Calls `run` at once. What it gives is the value, what it raises the failure.
	 */
	try<T>(this: void, run: () => T): Promise<Awaited<T>>;

	/**
	 * A promise with the functions that end it, for when they are called from elsewhere.
	 */
	withResolvers<T>(this: void): PromiseWithResolvers<T>;

	/**
	 * The values of all, in the order of the list. Fails as soon as one fails, and then cancels those that nothing else waits for.
	 * If one is cancelled, so is this.
	 */
	all<T extends ReadonlyArray<unknown>>(this: void, list: readonly [...T]): Promise<{ -readonly [P in keyof T]: Awaited<T[P]> }>;
	all<T>(this: void, list: Iterable<T>): Promise<Awaited<T>[]>;

	/**
	 * Ends as the first one does that ends, and cancels the others where nothing else waits for them. A cancelled one is out of the race.
	 */
	race<T extends ReadonlyArray<unknown>>(this: void, list: readonly [...T]): Promise<Awaited<T[number]>>;

	/**
	 * The first value. The others are cancelled where nothing else waits for them. Fails with an `AggregateError` only when all have failed or were cancelled.
	 */
	any<T extends ReadonlyArray<unknown>>(this: void, list: readonly [...T]): Promise<Awaited<T[number]>>;

	/**
	 * A promise that ends after `seconds`, with the time that went by.
	 */
	delay(this: void, seconds: number): Promise<number>;

	/**
	 * Calls `run` for one entry after the other, each time once the last call has its value, and gives what they gave. Stops at a failure.
	 */
	each<T, U>(this: void, list: ReadonlyArray<T>, run: (value: Awaited<T>, index: number) => U): Promise<Awaited<U>[]>;

	/**
	 * Calls `run` until it has a value, at most `times` more after the first try, with `delay` seconds in between. Then it fails with the last reason.
	 * @example
	 * const save = await Promise.retry(() => store.GetAsync(key), { times: 5, delay: 2 });
	 */
	retry<P extends Array<any>, T>(this: void, callback: (...args: P) => Promise<T>, times: number, ...args: P): Promise<T>;
	retry<T>(this: void, run: () => T, options: { times: number; delay?: number }): Promise<Awaited<T>>;

	/**
	 * Waits until `event` fires, and `wanted` says yes to what it brings if you give one. The value is the first one the event brings.
	 */
	fromEvent<Run extends (...args: any[]) => void>(
		this: void,
		event: { Connect(callback: Run): unknown },
		wanted?: (...args: Parameters<Run>) => boolean,
	): Promise<Parameters<Run> extends [] ? void : Parameters<Run>[0]>;
	fromEvent<T>(this: void, event: { Connect(callback: (value: T) => void): unknown }, wanted?: (value: T) => boolean): Promise<T>;

	/**
	 * Whether `value` is a promise, ours or one of a package.
	 */
	is(this: void, value: unknown): value is Promise<unknown>;

	/**
	 * Calls `run` for each failure that nobody takes, with the way there, beside the warning. Gives a function that ends this.
	 */
	onUnhandledRejection(this: void, run: (reason: unknown, trace: string) => void): () => void;
	/** @deprecated */
	readonly Error: Promise.ErrorConstructor;
	/** @deprecated */
	defer: <T>(
		executor: (
			resolve: (value: T | [T] | [Promise<T>]) => void,
			reject: (reason?: unknown) => void,
			onCancel: (abortHandler?: () => void) => boolean,
		) => void,
	) => Promise<T>;
	/** @deprecated */
	fold: <T, U>(
		list: Array<T | Promise<T>>,
		reducer: (accumulator: U, value: T, index: number) => U | Promise<U>,
		initialValue: U,
	) => Promise<U>;
	/** @deprecated */
	promisify: <T extends Array<any>, U>(callback: (...args: T) => U) => (...args: T) => Promise<U>;
	/** @deprecated */
	retryWithDelay: <P extends Array<any>, T>(
		callback: (...args: P) => Promise<T>,
		times: number,
		seconds: number,
		...args: P
	) => Promise<T>;
	/** @deprecated */
	some: <T>(promises: Array<Promise<T>>, count: number) => Promise<Array<T>>;
	/** @deprecated */
	allSettled: <T>(promises: Array<Promise<T>>) => Promise<Array<Promise.Status>>;
}

declare const Promise: PromiseConstructor;
declare namespace Promise {
	namespace Error {
		type Kind = "ExecutionError" | "AlreadyCancelled" | "NotResolvedInTime" | "TimedOut";
	}

	interface ErrorOptions {
		trace: string;
		context: string;
		kind: Promise.Error.Kind;
	}

	interface Error {
		readonly error: string;
		readonly trace?: string;
		readonly context?: string;
		readonly kind?: Promise.Error.Kind;
		readonly parent?: Promise.Error;
		readonly createdTick: number;
		readonly createdTrace: string;

		extend(options?: Partial<Promise.ErrorOptions>): Promise.Error;

		getErrorChain(): Array<Promise.Error>;
	}

	interface ErrorConstructor {
		readonly Kind: { readonly [K in Promise.Error.Kind]: K };

		is: (value: unknown) => value is Promise.Error;

		isKind: (value: unknown, kind: Promise.Error.Kind) => value is Promise.Error;

		new (options?: Partial<Promise.ErrorOptions>, parent?: Promise.Error): Promise.Error;
	}
}


/**
 * **DO NOT USE!**
 *
 * This type only exists because TypeScript requires it!
 *
 * **Use `boolean` instead!**
 */
interface Boolean {
	/**
	 * **DO NOT USE!**
	 *
	 * This field exists to force TypeScript to recognize this as a nominal type
	 * @hidden
	 * @deprecated
	 */
	readonly _nominal_Boolean: unique symbol;
}

/**
 * **DO NOT USE!**
 *
 * This type only exists because TypeScript requires it!
 * @hidden
 * @deprecated
 */
interface IArguments {}

/**
 * **DO NOT USE!**
 *
 * This type only exists because TypeScript requires it!
 *
 * **Use `number` instead!**
 */


/**
 * **DO NOT USE!**
 *
 * This type only exists because TypeScript requires it!
 *
 * **Use `object` instead!**
 * @hidden
 * @deprecated
 */
interface Object {}

/**
 * **DO NOT USE!**
 *
 * This type only exists because TypeScript requires it!
 * @hidden
 * @deprecated
 */
interface RegExp {}

/**
 * **DO NOT USE!**
 *
 * This type only exists because TypeScript requires it!
 *
 * **Use `Callback` instead!**
 *
 * For example,`(a: string, b: number) => boolean` represents a function that takes a `string` and a `number` and
 * returns a `boolean`.
 *
 * More generally, `(a: A, b: B, c: C) => R`, where `A`, `B`, and `C` are different function argument types and `R` is
 * the return type.
 *
 * You can use `void` as a return type for functions that do not return anything: `() => void`
 * @hidden
 * @deprecated
 */
interface Function {
	/**
	 * **DO NOT USE!**
	 *
	 * This type only exists because TypeScript requires it!
	 * @hidden
	 * @deprecated
	 */
	prototype: never;
}

/**
 * **DO NOT USE!**
 *
 * **Use `Callback` instead!**
 *
 * This type only exists because TypeScript requires it!
 * @hidden
 * @deprecated
 */
interface CallableFunction extends Function {}

/**
 * **DO NOT USE!**
 *
 * **Use `Callback` instead!**
 *
 * This type only exists because TypeScript requires it!
 * @hidden
 * @deprecated
 */
interface NewableFunction extends Function {}

/** unknown - undefined = defined */
type defined = {};

/** Marker for contextual 'this' type */
interface ThisType<T> {}

/** A function type which is assignable to any other function type (and any function is assignable to). */
type Callback = (...args: Array<any>) => any;

type LuaTuple<T extends Array<any>> = T & {
	/**
	 * **DO NOT USE!**
	 *
	 * This field exists to force TypeScript to recognize this as a nominal type
	 * @hidden
	 * @deprecated
	 */
	readonly _nominal_LuaTuple: unique symbol;
};

interface TypedPropertyDescriptor<T> {
	value: (self: InferThis<T>, ...parameters: Parameters<T>) => ReturnType<T>;
}

/**
 * Marker for non-inference type position
 */
type NoInfer<T> = intrinsic;


/** Placeholder that sometimes helps force TS to display what you want it to. */
type _<T> = T;

/** Make all properties in T optional */
type Partial<T> = { [P in keyof T]?: T[P] };

/** Make all properties in T required */
type Required<T> = { [P in keyof T]-?: T[P] };

/** Make all properties in T readonly */
type Readonly<T> = { readonly [P in keyof T]: T[P] };

/** Make all properties in T non-readonly. */
type Writable<T> = { -readonly [P in keyof T]: T[P] };

/** From T pick a set of properties K */
type Pick<T, K extends keyof T> = { [P in K]: T[P] };

/** Returns a subset of type T which excludes properties K */
type Omit<T, K extends keyof T> = Pick<T, Exclude<keyof T, K>>;

/** Construct a type with a set of properties K of type T */
type Record<K extends keyof any, T> = { [P in K]: T };

/** Exclude from T those types that are assignable to U */
type Exclude<T, U> = T extends U ? never : T;

/** Extract from T those types that are assignable to U */
type Extract<T, U> = T extends U ? T : never;

/** Returns a union of all the keys of T whose values extend from U */
type ExtractKeys<T, U> = { [K in keyof T]-?: T[K] extends U ? K : never }[keyof T];

/** Returns a new object type of all the keys of T whose values extend from U */
type ExtractMembers<T, U> = Pick<T, ExtractKeys<T, U>>;

/** Returns a union of all the keys of T whose values do not extend from U */
type ExcludeKeys<T, U> = { [K in keyof T]-?: T[K] extends U ? never : K }[keyof T];

/** Returns a new object type of all the keys of T whose values do not extend from U */
type ExcludeMembers<T, U> = Pick<T, ExcludeKeys<T, U>>;

/** Exclude null and undefined from T */
type NonNullable<T> = T & {};

/** Obtain the parameters of a function type in a `tuple | never`. */
type Parameters<T> = T extends (...args: infer P) => any ? P : never;

/** Obtain the parameters of a constructor function type in a `tuple | never` */
type ConstructorParameters<T extends new (...args: any) => any> = T extends new (...args: infer P) => any ? P : never;

/** Obtain the return type of a function type */
type ReturnType<T> = T extends (...args: Array<any>) => infer R ? R : never;

/** Returns the type of `this` for a given function type */
type InferThis<T> = T extends (this: infer U, ...parameters: Array<any>) => any ? U : never;

/** Obtain the return type of a constructor function type */
type InstanceType<T> = T extends new (...args: Array<any>) => infer R ? R : never;

/** Combines a series of intersections into one object, e.g. { x: number } & { y: number } becomes { x: number, y: number } */
type Reconstruct<T> = _<{ [K in keyof T]: T[K] }>;

/** Converts a series of object unions to a series of intersections, e.g. A | B becomes A & B */
type UnionToIntersection<T> = (T extends object ? (k: T) => void : never) extends (k: infer U) => void ? U : never;

/** Extracts the type of the 'this' parameter of a function type, or 'unknown' if the function type has no 'this' parameter. */
type ThisParameterType<T> = T extends (this: infer U, ...args: Array<any>) => any ? U : unknown;

/** Removes the 'this' parameter from a function type. */
type OmitThisParameter<T> =
	unknown extends ThisParameterType<T> ? T : T extends (...args: infer A) => infer R ? (...args: A) => R : T;

/** Given an object `T`, returns a unioned type of all non-readonly property names. */
type WritablePropertyNames<T> = {
	[K in keyof T]-?: T[K] extends Callback
		? never
		: (<F>() => F extends { [Q in K]: T[K] } ? 1 : 2) extends <F>() => F extends {
					-readonly [Q in K]: T[K];
			  }
					? 1
					: 2
			? K
			: never;
}[keyof T];

/** Given an object `T`, returns an object with readonly fields filtered out. */
type WritableProperties<T> = Pick<T, WritablePropertyNames<T>>;

/** Given an Instance `T`, returns a unioned type of all property names. */
type InstancePropertyNames<T extends Instance> = Exclude<
	ExcludeKeys<T, RBXScriptSignal | Callback | symbol>,
	"Changed"
>;

/** Given an Instance `T`, returns a unioned type of all method names. */
type InstanceMethodNames<T extends Instance> = ExtractKeys<T, Callback>;

/** Given an Instance `T`, returns a unioned type of all event names. */
type InstanceEventNames<T extends Instance> = ExtractKeys<T, RBXScriptSignal>;

/** Given an Instance `T`, returns an object with only properties. */
type InstanceProperties<T extends Instance> = Pick<T, InstancePropertyNames<T>>;

/** Given an Instance `T`, returns an object with only methods. */
type InstanceMethods<T extends Instance> = Pick<T, InstanceMethodNames<T>>;

/** Given an Instance `T`, returns an object with only events. */
type InstanceEvents<T extends Instance> = Pick<T, InstanceEventNames<T>>;

/** Given an Instance `T`, returns an object with readonly fields, methods, and events filtered out. */
type WritableInstanceProperties<T extends Instance> = WritableProperties<InstanceProperties<T>>;

/** Returns a union of all the keys of T which do not start with `_nominal_` */
type ExcludeNominalKeys<T> = {
	[K in keyof T]-?: K extends `_nominal_${infer _U}` ? never : K;
}[keyof T];

/** Returns a new object type of all the keys of T which do not start with `_nominal_` */
type ExcludeNominalMembers<T> = Pick<T, ExcludeNominalKeys<T>>;

/** Unwraps a Promise<T> */


/** Throws an error if the provided value is false or nil. */
declare function assert<T>(condition: T, message?: string): asserts condition;

/**
 * Returns the type of the given object as a string. This function works similarly to Lua’s native type function, with
 * the exceptions that Roblox-defined data types like Vector3 and CFrame return their respective data types as strings.
 */
declare function typeOf(value: any): keyof CheckableTypes;

/**
 * Returns true if `typeof(value) == type`, otherwise false.
 * This function allows for type narrowing. i.e.
 * ```
 * // v is unknown
 * if (typeIs(v, "Vector3")) {
 * 	// v is a Vector3
 * 	print(v.X, v.Y, v.Z);
 * }
 * ```
 */
declare function typeIs<T extends keyof CheckableTypes>(value: any, type: T): value is CheckableTypes[T];

/**
 * Returns true if `instance.ClassName == className`, otherwise false.
 */
declare function classIs<T extends keyof Instances>(instance: Instance, className: T): instance is Instances[T];

/**
 * Returns the passed argument. This function is a macro that compiles to just `arg`.
 *
 * This is useful for ensuring that a value matches the given type in areas where it is not directly possible to do so.
 * @example
 * type P = { x: number, y: number };
 * const obj = {
 *   pos: identity<P>({ x: 5, y: 10 });
 * }
 */
declare function identity<T>(arg: T): T;

/**
 * **Only valid as the expression of a for-of loop!**
 *
 * Used to compile directly to normal Lua numeric for loops. For example,
 * ```ts
 * for (const i of $range(1, 10)) {
 * 	print(i);
 * }
 * ```
 * will compile into
 * ```lua
 * for i = 1, 10 do
 * 	print(i)
 * end
 * ```
 *
 * The `step` argument controls the amount incremented per loop. It defaults to `1`.
 */
declare function $range(start: number, finish: number, step?: number): Iterable<number>;

/**
 * **Only valid as the expression of a return statement!**
 *
 * Compiles directly to a multiple return in Lua. For example,
 * ```ts
 * return $tuple(123, "abc", true);
 * ```
 * will compile into
 * ```lua
 * return 123, "abc", true
 * ```
 */
declare function $tuple<T extends Array<any>>(...values: T): LuaTuple<T>;

/**
 * Provides the instance tree representation to `path` at runtime.
 *
 * ```ts
 * $getModuleTree("@rbxts/services");
 * ```
 * will, assuming the default rojo game project, compile into
 * ```lua
 * { game:GetService("ReplicatedStorage"), { "rbxts_include", "node_modules", "@rbxts", "services" } }
 * ```
 */
declare function $getModuleTree(module: string): [root: Instance, parts: Array<string>];


interface Symbol {
	/**
	 * **DO NOT USE!**
	 *
	 * This field exists to force TypeScript to recognize this as a nominal type
	 * @hidden
	 * @deprecated
	 */
	readonly _nominal_Symbol: unique symbol;
}

interface SymbolConstructor {
	readonly iterator: symbol;
	readonly asyncIterator: symbol;
}
declare const Symbol: SymbolConstructor;


// prettier crashes with `intrinsic` keyword

/** Convert string literal type to uppercase */
type Uppercase<S extends string> = intrinsic;

/** Convert string literal type to lowercase */
type Lowercase<S extends string> = intrinsic;

/** Convert first character of string literal type to uppercase */
type Capitalize<S extends string> = intrinsic;

/** Convert first character of string literal type to lowercase */
type Uncapitalize<S extends string> = intrinsic;
