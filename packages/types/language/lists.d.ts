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
	// luau: write length reads
	readonly length: number;

	/** @deprecated Use `length`. */
	// luau: write length reads
	size(): number;
}

interface ReadonlyArray<T> extends ArrayLike<T>, Iterable<T> {
	/**
	 * Whether the list has no entries.
	 */
	// luau: write isEmpty reads
	isEmpty(this: ReadonlyArray<any>): boolean;

	/**
	 * The entries as one text, with `separator` between them, or `,` without one.
	 */
	// luau: write join reads
	join(this: ReadonlyArray<defined>, separator?: string): string;

	/**
	 * Copies the entries from index `from` up to and with `to` to the place `at`, in this list or in `target`, and gives the list it copied to. Luau's `table.move`.
	 */
	// luau: write move reads+changes
	move(this: ReadonlyArray<defined>, from: number, to: number, at: number, target: Array<T>): Array<T>;
	// luau: write move reads+changes
	move(this: Array<defined>, from: number, to: number, at: number, target?: Array<T>): Array<T>;

	/**
	 * Whether `value` is in the list, from the index `from` on.
	 */
	// luau: write includes reads
	includes(this: ReadonlyArray<defined>, value: T, from?: number): boolean;

	/**
	 * The index of the first entry that is `value`, or -1. With `from` it looks from there on.
	 */
	// luau: write indexOf reads
	indexOf(this: ReadonlyArray<defined>, value: T, from?: number): number;

	/**
	 * Whether `test` gives `true` for every entry. It stops at the first for which it does not.
	 */
	// luau: write every reads+calls
	every(this: ReadonlyArray<defined>, test: (value: T, index: number, list: ReadonlyArray<T>) => boolean | undefined): boolean;

	/**
	 * Whether `test` gives `true` for an entry. It stops at the first for which it does.
	 */
	// luau: write some reads+calls
	some(this: ReadonlyArray<defined>, test: (value: T, index: number, list: ReadonlyArray<T>) => boolean | undefined): boolean;

	/**
	 * Calls `run` for each entry in order. A `for` loop does the same, and can stop.
	 */
	// luau: write forEach reads+calls
	forEach(this: ReadonlyArray<defined>, run: (value: T, index: number, list: ReadonlyArray<T>) => void): void;

	/**
	 * A new list with what `run` gives for each entry.
	 */
	// luau: write map reads+calls new
	map<U>(this: ReadonlyArray<defined>, run: (value: T, index: number, list: ReadonlyArray<T>) => U): Array<U>;

	/**
	 * What `map` gives, without the entries for which `run` gives `undefined`.
	 */
	// luau: write mapFiltered reads+calls new
	mapFiltered<U>(this: ReadonlyArray<defined>, run: (value: T, index: number, list: ReadonlyArray<T>) => U): Array<NonNullable<U>>;

	/**
	 * A new list without the entries that are `undefined`. The only method for a list that may have some.
	 */
	// luau: write filterUndefined reads new
	filterUndefined(this: ReadonlyArray<T>): Array<NonNullable<T>>;

	/**
	 * A new list with the entries for which `test` gives `true`.
	 */
	// luau: write filter reads+calls new
	filter<S extends T>(this: ReadonlyArray<defined>, test: (value: T, index: number, list: ReadonlyArray<T>) => value is S): Array<S>;
	// luau: write filter reads+calls new
	filter(this: ReadonlyArray<defined>, test: (value: T, index: number, list: ReadonlyArray<T>) => boolean | undefined): Array<T>;

	/**
	 * Makes one value out of all entries: `run` gets what it gave last and the next entry. It begins with `start`, or with the first entry; then an
	 * empty list raises an error.
	 * @example
	 * const total = prices.reduce((sum, price) => sum + price, 0);
	 */
	// luau: write reduce reads+calls+stops
	reduce(this: ReadonlyArray<defined>, run: (last: T, value: T, index: number, list: ReadonlyArray<T>) => T): T;
	// luau: write reduce reads+calls+stops
	reduce<U>(this: ReadonlyArray<defined>, run: (last: U, value: T, index: number, list: ReadonlyArray<T>) => U, start: U): U;

	/**
	 * The first entry for which `test` gives `true`.
	 */
	// luau: write find reads+calls
	find<S extends T>(this: ReadonlyArray<defined>, test: (value: T, index: number, list: ReadonlyArray<T>) => value is S): S | undefined;
	// luau: write find reads+calls
	find(this: ReadonlyArray<defined>, test: (value: T, index: number, list: ReadonlyArray<T>) => boolean | undefined): T | undefined;

	/**
	 * The index of the first entry for which `test` gives `true`, or -1.
	 */
	// luau: write findIndex reads+calls
	findIndex(this: ReadonlyArray<defined>, test: (value: T, index: number, list: ReadonlyArray<T>) => boolean | undefined): number;

	/**
	 * The entry at `index`, where `-1` is the last one. `undefined` when there is none.
	 * @example
	 * const last = list.at(-1);
	 */
	// luau: write at reads
	at(this: ReadonlyArray<defined>, index: number): T | undefined;

	/**
	 * A new list with the entries from `start` up to, but not with, `end`. Without `end` it goes to the last one. A negative number counts from the end.
	 * @example
	 * [1, 2, 3, 4].slice(1, 3); // [2, 3]
	 * [1, 2, 3, 4].slice(-2);   // [3, 4]
	 */
	// luau: runtime slice reads new
	slice(this: ReadonlyArray<defined>, start?: number, end?: number): Array<T>;

	/**
	 * A new list with the entries of this one, then those of each argument that is a list, and each other argument as it is.
	 *
	 * The type of an argument has to say whether it is a list: at runtime an empty list and an empty object are the same.
	 */
	// luau: write concat reads new opens
	concat<U extends ReadonlyArray<defined>>(this: ReadonlyArray<defined>, ...items: U): Array<T | Spread<U[number]>>;

	/**
	 * A new list in which each entry that is a list is replaced by its entries. It opens one level; call it again for another one.
	 */
	// luau: write flat reads new opens
	flat(this: ReadonlyArray<defined>): Array<Spread<T>>;

	/**
	 * What `map` gives, opened by one level: for one entry the function may give none, one, or many.
	 * @example
	 * const pets = players.flatMap((player) => petsOf(player));
	 */
	// luau: write flatMap reads+calls new opens
	flatMap<U extends defined>(this: ReadonlyArray<defined>, run: (value: T, index: number, list: ReadonlyArray<T>) => U): Array<Spread<U>>;

	/**
	 * The last entry for which `test` gives `true`.
	 */
	// luau: write findLast reads+calls
	findLast<S extends T>(this: ReadonlyArray<defined>, test: (value: T, index: number, list: ReadonlyArray<T>) => value is S): S | undefined;
	// luau: write findLast reads+calls
	findLast(this: ReadonlyArray<defined>, test: (value: T, index: number, list: ReadonlyArray<T>) => boolean | undefined): T | undefined;

	/**
	 * The index of the last entry for which `test` gives `true`, or -1.
	 */
	// luau: write findLastIndex reads+calls
	findLastIndex(this: ReadonlyArray<defined>, test: (value: T, index: number, list: ReadonlyArray<T>) => boolean | undefined): number;

	/**
	 * The index of the last entry that is `value`, or -1. With `from` it looks from there towards the start.
	 */
	// luau: runtime lastIndexOf reads
	lastIndexOf(this: ReadonlyArray<defined>, value: T): number;
	// luau: runtime lastIndexOf reads
	lastIndexOf(this: ReadonlyArray<defined>, value: T, from: number): number;

	/**
	 * Each entry with its index, which counts from 0, also those that are added while the loop runs. For loops, `...` and `Array.from`: there it becomes a plain loop of Luau.
	 * @example
	 * for (const [index, pet] of pets.entries()) print(index, pet.name);
	 */
	// luau: write entries reads lazy
	entries(this: ReadonlyArray<defined>): Iterable<[index: number, value: T]>;

	/**
	 * What `sort` gives, as a new list. This one stays as it is, and `compare` is the same.
	 */
	// luau: write toSorted reads+calls+stops new
	toSorted(this: ReadonlyArray<defined>, compare?: (a: T, b: T) => number | boolean): Array<T>;

	/**
	 * A new list with the entries from the last to the first.
	 */
	// luau: runtime toReversed reads new
	toReversed(this: ReadonlyArray<defined>): Array<T>;

	/**
	 * What `splice` leaves, as a new list. This one stays as it is.
	 */
	// luau: runtime toSpliced reads new
	toSpliced(this: ReadonlyArray<defined>, start: number): Array<T>;
	// luau: runtime toSpliced reads new
	toSpliced(this: ReadonlyArray<defined>, start: number, count: number, ...items: ReadonlyArray<T>): Array<T>;

	/**
	 * A new list in which the entry at `index` is `value`. An error if there is no such entry.
	 * @example
	 * state.pets = state.pets.with(2, renamed);
	 */
	// luau: runtime with reads+stops new
	with(this: ReadonlyArray<defined>, index: number, value: T): Array<T>;
}

interface Array<T> extends ReadonlyArray<T> {
	[index: number]: T;

	/**
	 * Adds `items` at the end. Gives how many entries there are then.
	 */
	// luau: write push reads+changes
	push(this: Array<defined>, ...items: ReadonlyArray<T>): number;

	/**
	 * Takes the last entry out and gives it, or `undefined`.
	 */
	// luau: write pop reads+changes
	pop(this: Array<defined>): T | undefined;

	/**
	 * Takes the first entry out and gives it, or `undefined`. All others move by one place.
	 */
	// luau: write shift reads+changes
	shift(this: Array<defined>): T | undefined;

	/**
	 * Adds `items` at the start. Gives how many entries there are then.
	 */
	// luau: write unshift reads+changes
	unshift(this: Array<defined>, ...items: ReadonlyArray<T>): number;

	/**
	 * Puts `value` at `index`. What was there, and all that follow, move by one place.
	 */
	// luau: write insert reads+changes+stops
	insert(this: Array<defined>, index: number, value: T): void;

	/**
	 * Takes the entry at `index` out and gives it. All that follow move by one place.
	 */
	// luau: write remove reads+changes
	remove(this: Array<defined>, index: number): T | undefined;

	/**
	 * Takes the entry at `index` out and puts the last one in its place. Faster than `remove`, and the order changes.
	 */
	// luau: write unorderedRemove reads+changes
	unorderedRemove(this: Array<defined>, index: number): T | undefined;

	/**
	 * Puts the list itself in order, and gives it. `toSorted` gives a new one. Entries that are equal stay as they were to each other.
	 *
	 * `compare` says which of two comes before: `a` does when it gives a number below 0. Or it gives a boolean, and `true` means that `a` comes
	 * before; that is ours, in JavaScript such a function sorts nothing. Without it, numbers go by size and texts by their bytes.
	 * @example
	 * pets.sort((a, b) => b.level - a.level); // the highest first
	 */
	// luau: write sort reads+changes+calls+stops same
	sort(this: Array<defined>, compare?: (a: T, b: T) => number | boolean): Array<T>;

	/**
	 * Takes all entries out.
	 */
	// luau: write clear changes
	clear(this: Array<T>): void;

	/**
	 * Takes `count` entries out, from `start` on, and puts `items` in their place. Gives what it took out. Without `count` it takes all that follow.
	 */
	// luau: runtime splice reads+changes new
	splice(this: Array<defined>, start: number): Array<T>;
	// luau: runtime splice reads+changes new
	splice(this: Array<defined>, start: number, count: number, ...items: ReadonlyArray<T>): Array<T>;

	/**
	 * Turns the list itself around, and gives it. `toReversed` gives a new one.
	 */
	// luau: runtime reverse reads+changes same
	reverse(this: Array<defined>): Array<T>;

	/**
	 * Puts `value` in the place of every entry from `start` up to, but not with, `end`, and gives the list. It adds none: `new Array(5, value)` makes a full one.
	 */
	// luau: runtime fill reads+changes same
	fill(this: Array<defined>, value: T, start?: number, end?: number): Array<T>;
}

interface ArrayConstructor {
	/**
	 * An empty list. With `length`, one that has room for so many, and `value` in every place if there is one.
	 */
	// luau: write newArray reads new
	new <T>(): Array<T>;
	// luau: write newArray reads new
	new <T>(length: number): Array<T>;
	// luau: write newArray reads new
	new <T>(length: number, value: T): Array<T>;

	/**
	 * A new list with everything that a loop over `source` gives: a list, a set, a map, a string, a generator, `map.keys()`.
	 * With `run`, what that makes of each.
	 * @example
	 * const names = Array.from(byName.keys());
	 */
	// luau: write from reads new
	from<T extends defined>(source: Iterable<T> | ReadonlyArray<T>): Array<T>;
	// luau: write from reads+calls new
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
