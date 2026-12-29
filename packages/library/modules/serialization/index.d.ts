// held: no release has this before a real save has been through a DataStore. `release/npm/pack.mjs` leaves it out.
// What packs the values is in `bloodmoon`, so a program that has this file has that one too.
import type {} from "..";

/**
 * What two types have in common only when all their fields are the same, through all levels. For TypeScript a `{ a: u8 }` also goes where an
 * `{ a: u8; b?: u8 }` is asked for, and its serializer would leave out every `b` without a word.
 */
type Exact<T> = T extends string | number | boolean | undefined
	? T
	: T extends ReadonlyMap<infer Key, infer Value>
		? [Exact<Key>, Exact<Value>]
		: T extends ReadonlySet<infer Value>
			? [Exact<Value>]
			: { readonly [Key in keyof T]-?: Exact<T[Key]> };

/** Packs values of one type into buffers, and reads them. See {@link serializer}. */
export interface Serializer<T> {
	/** @hidden Only `serializer` makes one. */
	readonly _nominal_Serializer: (value: Exact<T>) => Exact<T>;

	/**
	 * The number of the type. When both ends of a connection have the same one, they understand each other's bytes. So it is
	 * enough to compare it once, when they meet. It is not the number that `toBuffer` puts in front of the bytes.
	 * Limits are not in it: with another `Max` on one side, that side can still refuse a value.
	 */
	readonly code: number;

	/** The same as `toBuffer<T>(value)` of `bloodmoon`: the bytes, with the type in front. */
	toBuffer(value: T): buffer;

	/** The same as `fromBuffer<T>(data)` of `bloodmoon`: an error for anything that `toBuffer` did not pack for this type. */
	fromBuffer(data: unknown): T;

	/** How many bytes `write` takes for the value. */
	size(value: T): number;

	/**
	 * Puts the value into `out`, from the byte `at` on, and returns where it ended. Nothing stands in front of it, so do not save
	 * these bytes: after a change of the type they are read as other values. For a save, use `toBuffer`.
	 * `at` is 0, or what `write` or `read` returned.
	 *
	 * A value that does not fit its type is an error that names the field. `out` needs room for `size(value)` bytes from `at` on,
	 * otherwise Luau stops with `buffer access out of bounds`. What was written before an error stays in `out`.
	 */
	write(out: buffer, at: number, value: T): number;

	/**
	 * Reads the value that `write` put at the byte `at`, and returns where it ended:
	 *
	 * ```ts
	 * const [after, value] = shoot.read(data, at);
	 * if (after === undefined) return warn(value); // why there is none
	 * ```
	 *
	 * The bytes may come from a player: whatever they are, this gives a `T` or `undefined` and the reason, and is never an error.
	 * `at` may not: it is 0, or what `write` or `read` returned. A list is as long as the bytes say, unless its type has a `Max`.
	 */
	read(data: buffer, at: number): LuaTuple<[after: number, value: T] | [after: undefined, why: string]>;
}

/**
 * What packs and reads a `T`, for a type with the same shape on both ends:
 *
 * ```ts
 * const shoot = serializer<Shoot>();
 * const data = shoot.toBuffer({ weapon: "bow", at: target });
 * ```
 *
 * The type in `<…>` says what is packed. A `Serializer` of a type with other fields is an error, also when they may be missing. One of a `u8` goes
 * where one of a `number` is asked for, and still packs a `u8`.
 *
 * Make it once, at the top of a file. The compiler writes the functions for the type, the same as for `toBuffer`.
 */
export declare function serializer<T = never>(): Serializer<T>;
