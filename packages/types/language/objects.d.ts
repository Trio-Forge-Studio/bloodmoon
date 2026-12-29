// The types of `Object` and of numbers, whole: what they have today, and what they get; and what `typeof` becomes, at the end. Not in use yet: no project
// and no test reads this file. The marks are those of `lists.d.ts`, where the head explains them.

interface ObjectConstructor {
	/**
	 * The keys of an object, in no order that you can count on. A key that is a number stays a number.
	 * @example
	 * for (const name of Object.keys(prices)) print(name);
	 */
	// luau: runtime objectKeys reads new
	keys<T extends object>(object: T): Array<T extends unknown ? { [K in keyof T]-?: K }[keyof T] : never>;

	/**
	 * The values of an object, in no order that you can count on.
	 */
	// luau: runtime objectValues reads new
	values<T extends object>(object: T): Array<T extends unknown ? { [K in keyof T]-?: Exclude<T[K], undefined> }[keyof T] : never>;

	/**
	 * Each key of an object with its value, in no order that you can count on.
	 * @example
	 * for (const [name, price] of Object.entries(prices)) print(name, price);
	 */
	// luau: runtime objectEntries reads new
	entries<T extends object>(object: T): Array<T extends unknown ? { [K in keyof T]-?: [K, Exclude<T[K], undefined>] }[keyof T] : never>;

	/**
	 * An object out of pairs of a key and a value, from a list or a map. The last pair with a key wins.
	 * @example
	 * Object.fromEntries([["sword", 100], ["bow", 80]]); // { sword: 100, bow: 80 }
	 */
	// luau: runtime fromEntries reads new
	fromEntries<K extends string | number, V>(
		entries: Iterable<readonly [K, V]>,
	): string extends K ? Record<K, V> : number extends K ? Record<K, V> : Partial<Record<K, V>>;

	/**
	 * Writes the fields of each source into `target`, and gives `target` back. `{ ...a, ...b }` makes a new object instead.
	 */
	// luau: runtime assign changes same
	assign<T extends object, A>(target: T, source: A): T & A;
	// luau: runtime assign changes same
	assign<T extends object, A, B>(target: T, first: A, second: B): T & A & B;
	// luau: runtime assign changes same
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
	// luau: runtime toFixed reads+stops
	toFixed(this: number, digits?: number): string;

	/**
	 * Divides and rounds down, as Luau's `//` does.
	 * @example
	 * (7).idiv(2); // 3
	 * (-7).idiv(2); // -4
	 */
	// luau: write idiv reads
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
//   This way gave what JavaScript gives for 12,000 numbers.
