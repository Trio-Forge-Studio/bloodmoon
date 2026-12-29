// What comes straight from `bloodmoon`. Only what says `export` is there for a game.
export {};

// What the types below say to the compiler. No value has it, and to TypeScript two of them are the same: so a
// `u8` goes where a `number` is asked for, and a `number` where a `u8` is, without a cast.
declare const kind: unique symbol;
declare const limits: unique symbol;
interface Kind<_Name extends string> {}
interface Limits<_Low extends number, _High extends number> {}
interface Most<_Count extends number> {}

/** A whole number from 0 to 255. Everywhere else it is an ordinary number. */
export type u8 = number & { readonly [kind]?: Kind<"u8"> };

/** A whole number from 0 to 65,535. Everywhere else it is an ordinary number. */
export type u16 = number & { readonly [kind]?: Kind<"u16"> };

/** A whole number from 0 to 4,294,967,295. Everywhere else it is an ordinary number. */
export type u32 = number & { readonly [kind]?: Kind<"u32"> };

/** A whole number from -128 to 127. Everywhere else it is an ordinary number. */
export type i8 = number & { readonly [kind]?: Kind<"i8"> };

/** A whole number from -32,768 to 32,767. Everywhere else it is an ordinary number. */
export type i16 = number & { readonly [kind]?: Kind<"i16"> };

/** A whole number from -2,147,483,648 to 2,147,483,647. Everywhere else it is an ordinary number. */
export type i32 = number & { readonly [kind]?: Kind<"i32"> };

/** A number of about 7 digits, up to 3.4e38. */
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

// held: no release has this before a real save has been through a DataStore. `release/npm/pack.mjs` leaves it out.
/**
 * Packs `value` into a buffer that {@link fromBuffer} reads back: `toBuffer<Save>(save)`, with the type always written. It takes few bytes: one for a `u8`, two for a `u16`.
 * A value that does not fit its type, such as `70000` for a `u16`, is an error that names the field.
 *
 * What was packed as one type is not read as another one. A new field makes another type, and so does one more `"axe"` in
 * `item: "sword" | "bow"`: let a save have a `string` for what will grow, or keep the old type too, as {@link isBufferOf} shows.
 */
export declare function toBuffer<T>(value: T): buffer;

/**
 * Reads what {@link toBuffer} packed for the same type. Anything else is an error that says what is wrong: no data, a buffer
 * of another type, one that was cut, or a value that does not fit. So a save that cannot be read is never taken for a new one.
 * It cannot see that somebody changed a number into another one that fits as well.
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
 * It looks only at the type that stands in front of the bytes. {@link fromBuffer} checks the rest, and can still be an error.
 * It does not narrow `data`, as a buffer of another type is still a buffer.
 */
export declare function isBufferOf<T = never>(data: unknown): boolean;
// end held

/**
 * One value for each kind of object, by the property that tells them apart:
 * `match(shape, "kind", { circle: s => math.pi * s.r ** 2, box: s => s.w * s.h })`.
 */
export declare function match<V extends object, const T extends keyof V, C, R = never>(
	value: V,
	tag: T,
	cases: { [K in keyof C]: MatchCase<MatchObject<V, T, K>, C[K], R> },
	...complete: MatchComplete<V[T], C>
): C[keyof C] | R;
export declare function match<V extends object, const T extends keyof V>(value: V, tag: T, cases: MatchCases<V[T]>): unknown;
/**
 * One value for each case: `match(state, { idle: 0, walk: 16, run: 24 })`.
 *
 * Only the case that fits is worked out. One that is a function gets the value: `{ idle: state => ..., _: state => ... }`.
 * Every value needs a case, unless there is one for all others, `_`.
 */
export declare function match<V extends MatchTag, C, R = never>(
	value: V,
	cases: { [K in keyof C]: MatchCase<MatchValue<V, K>, C[K], R> },
	...complete: MatchComplete<V, C>
): C[keyof C] | R;
export declare function match<V extends MatchTag>(value: V, cases: MatchCases<V>): unknown;

/** What cases can be told apart by. */
type MatchTag = string | number | boolean | undefined;
/** What the case for `V` is called. */
type MatchName<V> = V extends boolean ? `${V}` : V extends string | number ? V : never;
type IsMatch<K, V> = K extends MatchName<V> | `${MatchName<V>}` ? true : false;
/** Whether `V` has values that no list of cases can name. */
type IsOpenMatch<V> = undefined extends V ? true : {} extends { [K in MatchName<V>]: 0 } ? true : false;
/** What the value is in the case `K`. */
type MatchValue<V, K> = K extends "_" ? V : V extends unknown ? (IsMatch<K, V> extends true ? V : never) : never;
type MatchObject<V, T extends keyof V, K> = K extends "_" ? V : V extends unknown ? (IsMatch<K, V[T]> extends true ? V : never) : never;
/** `R` is what the place of the call asks for. */
type MatchCase<V, C, R> = C | ((value: V) => C | NoInfer<R>) | NoInfer<R>;
/** Asks for arguments that nobody gives unless `C` has a case for each value and no other. The next signature then says what is wrong. */
type MatchComplete<V, C> = unknown extends C
	? []
	: [Exclude<keyof C, MatchName<V> | `${MatchName<V>}` | "_">] extends [never]
		? "_" extends keyof C
			? []
			: IsOpenMatch<V> extends true
				? [never, never]
				: [Exclude<`${MatchName<V>}`, `${keyof C & (string | number)}`>] extends [never]
					? []
					: [never, never]
		: [never, never];
type MatchCases<V> = IsOpenMatch<V> extends true ? { [K in MatchName<V>]?: unknown } & { _: unknown } : { [K in MatchName<V>]: unknown } & { _?: unknown };

// held: comes with the version after 0.1.0-alpha.12. `release/npm/pack.mjs` leaves it out.
/** `print`, with the file and line of the call before the rest: `[src/shop/cart.ts:12] loaded 3`. */
export declare function printHere(...params: Array<unknown>): void;

/** `warn`, with the file and line of the call before the rest. */
export declare function warnHere(...params: Array<unknown>): void;

/**
 * The value `name` had when the project was built: from the environment, or else from `.env` in the project's folder.
 * It stands in the Luau, so everybody who gets the file can read it: players can, in every file that is not on the server alone.
 * A key that they must not see belongs in Roblox's secrets, which the server reads with `HttpService:GetSecret`.
 *
 * `buildValue("PORT", 8080)` is a `number` and `buildValue("GAME_NAME", "Shop")` a `string`, and it is the default where no value is set.
 * Without a default it is `undefined` there: `buildValue("NOTE")`, or `buildValue<number>("GROUP_ID")`. Where a number is read, a value that
 * is none is an error of the build, and so is one that is neither `true` nor `false` where a `boolean` is read.
 *
 * Of an `if` that a value settles, only the branch that runs is in the Luau:
 * `if (buildValue("NODE_ENV", "production") === "development") { ... }`.
 */
export declare function buildValue<T extends string | number | boolean = string>(name: string): T | undefined;
export declare function buildValue(name: string, fallback: string): string;
export declare function buildValue(name: string, fallback: number): number;
export declare function buildValue(name: string, fallback: boolean): boolean;

/** The `version` of the project's `package.json`, as it was when the project was built. */
export declare const packageVersion: string;
// end held
