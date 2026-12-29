// The types of maps and sets, whole: what they have today, and what they get. Not in use yet: no project and no test reads this file.
// The marks are those of `lists.d.ts`, where the head explains them.
//
// Everywhere:
// - A map and a set have no order. JavaScript goes through them in the order in which the entries came; Luau does not keep that. The doc says so first.
// - `size` is a number, as in JavaScript, no longer a method. It has to count: Luau knows no number of entries. A comparison with 0, and `if (map.size)`,
//   become the test of `isEmpty()`.
// - An entry that is added during a loop over the map may or may not come up, and Luau may raise an error for it. Taking the present one out is fine.
// - A value that is `undefined` is no entry in Luau: `map.set(key, undefined)` takes the entry out (`undefined-is-absent` in `docs/differences.md`).
//   Wanted: an error of the compiler when the type of the value is `undefined` for sure, and a hint of the linter when it may be.
// - A key that is `undefined` or NaN raises an error in Luau, as today.

interface ReadonlyMap<K, V> extends Iterable<[K, V]> {
	readonly _nominal_Map: unique symbol;

	/**
	 * How many entries the map has. It counts them one by one; `size === 0` and `isEmpty()` do not.
	 */
	// luau: write mapSize reads
	readonly size: number;

	/**
	 * Whether the map has no entries.
	 */
	// luau: write isEmptyTable reads
	isEmpty(this: ReadonlyMap<K, V>): boolean;

	/**
	 * Whether there is an entry for `key`.
	 */
	// luau: write has reads
	has(this: ReadonlyMap<K, V>, key: K): boolean;

	/**
	 * The value for `key`, or `undefined`.
	 */
	// luau: write get reads
	get(this: ReadonlyMap<K, V>, key: K): V | undefined;

	/**
	 * Calls `run` for each entry, in no order. A `for` loop does the same, and can stop.
	 */
	// luau: write forEachOfMap reads+calls
	forEach(this: ReadonlyMap<K, V>, run: (value: V, key: K, map: ReadonlyMap<K, V>) => void): void;

	/**
	 * The keys, in no order. For loops, `...`, `Array.from` and `new Set(…)`: there it becomes a plain loop of Luau.
	 * @example
	 * const names = Array.from(byName.keys()).sort();
	 */
	// luau: write keys reads lazy
	keys(this: ReadonlyMap<K, V>): Iterable<K>;

	/**
	 * The values, in no order. For loops, `...` and `Array.from`.
	 */
	// luau: write values reads lazy
	values(this: ReadonlyMap<K, V>): Iterable<V>;

	/**
	 * Each key with its value, in no order. The map itself gives the same in a loop.
	 */
	// luau: write entriesOfMap reads lazy
	entries(this: ReadonlyMap<K, V>): Iterable<[K, V]>;
}

interface Map<K, V> extends ReadonlyMap<K, V> {
	/**
	 * Puts `value` in the place of `key`, and gives the map.
	 */
	// luau: write set changes same
	set(this: Map<K, V>, key: K, value: V): this;

	/**
	 * Takes the entry for `key` out. Gives whether there was one.
	 */
	// luau: write delete reads+changes
	delete(this: Map<K, V>, key: K): boolean;

	/**
	 * Takes all entries out.
	 */
	// luau: write clear changes
	clear(this: Map<K, V>): void;
}

interface WeakMap<K extends object, V> extends Map<K, V> {}

interface ReadonlySet<T> extends Iterable<T> {
	readonly _nominal_Set: unique symbol;

	/**
	 * How many values the set has. It counts them one by one; `size === 0` and `isEmpty()` do not.
	 */
	// luau: write mapSize reads
	readonly size: number;

	/**
	 * Whether the set has no values.
	 */
	// luau: write isEmptyTable reads
	isEmpty(this: ReadonlySet<T>): boolean;

	/**
	 * Whether `value` is in the set.
	 */
	// luau: write has reads
	has(this: ReadonlySet<T>, value: T): boolean;

	/**
	 * Calls `run` for each value, in no order. A `for` loop does the same, and can stop.
	 */
	// luau: write forEachOfSet reads+calls
	forEach(this: ReadonlySet<T>, run: (value: T, same: T, set: ReadonlySet<T>) => void): void;

	/**
	 * The values, in no order. The set itself gives the same in a loop.
	 */
	// luau: write keys reads lazy
	keys(this: ReadonlySet<T>): Iterable<T>;
	// luau: write keys reads lazy
	values(this: ReadonlySet<T>): Iterable<T>;

	/**
	 * Each value twice, as a map would give it.
	 */
	// luau: write entriesOfSet reads lazy
	entries(this: ReadonlySet<T>): Iterable<[T, T]>;

	/**
	 * A new set with the values of both.
	 */
	// luau: runtime union reads new
	union<U>(this: ReadonlySet<T>, other: ReadonlySet<U>): Set<T | U>;

	/**
	 * A new set with the values that are in both.
	 */
	// luau: runtime intersection reads new
	intersection<U>(this: ReadonlySet<T>, other: ReadonlySet<U>): Set<T & U>;

	/**
	 * A new set with the values that are not in `other`.
	 */
	// luau: runtime difference reads new
	difference(this: ReadonlySet<T>, other: ReadonlySet<unknown>): Set<T>;

	/**
	 * A new set with the values that are in only one of the two.
	 */
	// luau: runtime symmetricDifference reads new
	symmetricDifference<U>(this: ReadonlySet<T>, other: ReadonlySet<U>): Set<T | U>;

	/**
	 * Whether every value of this set is in `other`.
	 */
	// luau: runtime isSubsetOf reads
	isSubsetOf(this: ReadonlySet<T>, other: ReadonlySet<unknown>): boolean;

	/**
	 * Whether every value of `other` is in this set.
	 */
	// luau: runtime isSupersetOf reads
	isSupersetOf(this: ReadonlySet<T>, other: ReadonlySet<unknown>): boolean;

	/**
	 * Whether no value is in both.
	 */
	// luau: runtime isDisjointFrom reads
	isDisjointFrom(this: ReadonlySet<T>, other: ReadonlySet<unknown>): boolean;
}

interface Set<T> extends ReadonlySet<T> {
	/**
	 * Puts `value` into the set, and gives the set.
	 */
	// luau: write add changes same
	add(this: Set<T>, value: T): this;

	/**
	 * Takes `value` out. Gives whether it was there.
	 */
	// luau: write delete reads+changes
	delete(this: Set<T>, value: T): boolean;

	/**
	 * Takes all values out.
	 */
	// luau: write clear changes
	clear(this: Set<T>): void;
}

interface WeakSet<T extends object> extends Set<T> {}

interface ReadonlyMapConstructor {
	/**
	 * A new map, empty or with the entries of `entries`: a list of pairs, another map, or what a generator gives.
	 */
	// luau: write newMap reads+stops new
	new <K, V>(): ReadonlyMap<K, V>;
	// luau: write newMap reads+stops new
	new <K, V>(entries: Iterable<readonly [K, V]> | ReadonlyArray<readonly [K, V]>): ReadonlyMap<K, V>;
}
interface MapConstructor {
	/**
	 * A new map, empty or with the entries of `entries`: a list of pairs, another map, or what a generator gives.
	 * @example
	 * const copy = new Map(prices);
	 */
	// luau: write newMap reads+stops new
	new <K, V>(): Map<K, V>;
	// luau: write newMap reads+stops new
	new <K, V>(entries: Iterable<readonly [K, V]> | ReadonlyArray<readonly [K, V]>): Map<K, V>;

	/**
	 * Puts each entry of `list` under the key that `keyOf` gives for it.
	 * @example
	 * const teams = Map.groupBy(players, (player) => player.Team);
	 */
	// luau: runtime groupBy reads+calls+stops new
	groupBy<K extends defined, T extends defined>(list: Iterable<T> | ReadonlyArray<T>, keyOf: (value: T, index: number) => K): Map<K, Array<T>>;
}
interface WeakMapConstructor {
	/**
	 * A map that does not keep its keys alive: an entry goes when nobody else holds its key.
	 */
	// luau: write newWeakMap reads new
	new <K extends object, V>(): WeakMap<K, V>;
	// luau: write newWeakMap reads new
	new <K extends object, V>(entries: Iterable<readonly [K, V]> | ReadonlyArray<readonly [K, V]>): WeakMap<K, V>;
}
interface ReadonlySetConstructor {
	/**
	 * A new set, empty or with the values that a loop over `values` gives.
	 */
	// luau: write newSet reads+stops new
	new <T>(): ReadonlySet<T>;
	// luau: write newSet reads+stops new
	new <T>(values: Iterable<T> | ReadonlyArray<T>): ReadonlySet<T>;
}
interface SetConstructor {
	/**
	 * A new set, empty or with the values that a loop over `values` gives.
	 * @example
	 * const seen = new Set(byName.keys());
	 */
	// luau: write newSet reads+stops new
	new <T>(): Set<T>;
	// luau: write newSet reads+stops new
	new <T>(values: Iterable<T> | ReadonlyArray<T>): Set<T>;
}
interface WeakSetConstructor {
	/**
	 * A set that does not keep its values alive: one goes when nobody else holds it.
	 */
	// luau: write newWeakSet reads new
	new <T extends object>(): WeakSet<T>;
	// luau: write newWeakSet reads new
	new <T extends object>(values: Iterable<T> | ReadonlyArray<T>): WeakSet<T>;
}

declare const ReadonlyMap: ReadonlyMapConstructor;
declare const Map: MapConstructor;
declare const WeakMap: WeakMapConstructor;
declare const ReadonlySet: ReadonlySetConstructor;
declare const Set: SetConstructor;
declare const WeakSet: WeakSetConstructor;

// For `docs/differences.md`: an entry that is added during a loop. What is there on order, `undefined` and NaN stays.
//
// What the runs against JavaScript have to hold, beside the usual cases. Compare as sorted lists, as there is no order:
// - `new Map(map)`, `new Map(map.entries())`, `new Map([...map])`: a copy, the first stays as it is. Two pairs with one key: the last wins.
// - `new Set("hello")` has four letters; `new Set(list)` with values twice; `new Set(set)`.
// - `[...map.keys()].length === map.size`; `Array.from(map.values(), (v) => v * 2)`; a `break` and a `return` in a loop over `keys()`.
// - `const k = map.keys(); …; [...k]` is refused: `keys()`, `values()` and `entries()` are what a loop or a `...` goes over, where they are called.
// - Taking the present entry out inside a loop over `map`, `keys()`, `entries()`.
// - `a.union(a)`, `a.difference(a)`, with the empty set on either side; the results are new also when nothing changed.
// - `isSubsetOf` of itself and of the empty set.
// - `Map.groupBy([], f)`; a key that is an object; the order inside each group is that of the list.
// - `if (map.size)`, `!map.size`, `map.size > 0`, `map.size >= 1`, `0 < map.size` are the quick test; `map.size > 1` counts.
