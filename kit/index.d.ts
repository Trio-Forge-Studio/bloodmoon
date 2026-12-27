// What the types below say to the compiler. No value has it, and to TypeScript two of them are the same: so a
// `u8` goes where a `number` is asked for, and a `number` where a `u8` is, without a cast.
declare const kind: unique symbol;
declare const limits: unique symbol;
interface Kind<_Name extends string> {}
interface Limits<_Low extends number, _High extends number> {}
interface Most<_Count extends number> {}

/** A whole number from 0 to 255. Packed, it takes 1 byte. Everywhere else it is an ordinary number. */
export type u8 = number & { readonly [kind]?: Kind<"u8"> };

/** A whole number from 0 to 65,535. Packed, it takes 2 bytes. Everywhere else it is an ordinary number. */
export type u16 = number & { readonly [kind]?: Kind<"u16"> };

/** A whole number from 0 to 4,294,967,295. Packed, it takes 4 bytes. Everywhere else it is an ordinary number. */
export type u32 = number & { readonly [kind]?: Kind<"u32"> };

/** A whole number from -128 to 127. Packed, it takes 1 byte. Everywhere else it is an ordinary number. */
export type i8 = number & { readonly [kind]?: Kind<"i8"> };

/** A whole number from -32,768 to 32,767. Packed, it takes 2 bytes. Everywhere else it is an ordinary number. */
export type i16 = number & { readonly [kind]?: Kind<"i16"> };

/** A whole number from -2,147,483,648 to 2,147,483,647. Packed, it takes 4 bytes. Everywhere else it is an ordinary number. */
export type i32 = number & { readonly [kind]?: Kind<"i32"> };

/** A number of about 7 digits, up to 3.4e38. Packed, it takes 4 bytes instead of 8, and is rounded to what fits. */
export type f32 = number & { readonly [kind]?: Kind<"f32"> };

/** A number that may also be `NaN` or infinite, which checks refuse for a `number`. */
export type AnyNumber = number & { readonly [kind]?: Kind<"any"> };

/** A number from `Low` to `High`, both included: `Between<u8, 0, 100>`. Only checks look at the limits. */
export type Between<Of extends number, Low extends number, High extends number> = Of & { readonly [limits]?: Limits<Low, High> };

/**
 * A string of at most `Count` bytes, which `.size()` counts too, or a list, a map or a set of at most `Count` entries: `Max<Array<string>, 20>`.
 * Only checks look at the limit.
 */
export type Max<Of extends string | ReadonlyArray<unknown> | ReadonlyMap<unknown, unknown> | ReadonlySet<unknown>, Count extends number> = Of & {
	readonly [limits]?: Most<Count>;
};

/**
 * Whether `value` is a `T`. The compiler writes the check for the type: `if (is<Save>(data)) print(data.coins);`
 *
 * Fields that `T` does not have are allowed. A `number` must be finite, unless it is an {@link AnyNumber}.
 */
export declare function is<T = never>(value: unknown): value is T;

/**
 * Packs `value` into a buffer that {@link fromBuffer} reads back. It takes few bytes: one for a `u8`, two for a `u16`.
 * A value that does not fit its type, such as `70000` for a `u16`, is an error that names the field.
 *
 * What was packed as one type is not read as another one. A new field makes another type, and so does one more `"axe"` in
 * `item: "sword" | "bow"`: let a save have a `string` for what will grow, or keep the old type too, as {@link isBufferOf} shows.
 */
export declare function toBuffer<T>(value: T): buffer;

/**
 * Reads what {@link toBuffer} packed for the same type. Anything else is an error that says what is wrong: no data, a buffer
 * of another type, or one that was cut or changed. So a save that cannot be read is never taken for a new one.
 */
export declare function fromBuffer<T = never>(data: unknown): T;

/**
 * Whether `data` was packed as a `T`, to read a save from before its type changed:
 *
 * ```ts
 * function load(data: unknown): Save {
 * 	if (data === undefined) return { coins: 0, gems: 0 }; // a new player
 * 	if (isBufferOf<SaveV1>(data)) return { ...fromBuffer<SaveV1>(data), gems: 0 }; // from before gems
 * 	return fromBuffer<Save>(data); // an error for anything else
 * }
 * ```
 *
 * It looks only at the type that stands in front of the bytes. {@link fromBuffer} checks the rest.
 * It does not narrow `data`, as a buffer of another type is still a buffer.
 */
export declare function isBufferOf<T = never>(data: unknown): boolean;

export {};
