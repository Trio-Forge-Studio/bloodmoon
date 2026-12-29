/** A new stream, with other draws each time. */
export declare function stream(): Stream;
/** The stream of a seed and any names: the same ones give the same draws, each time. */
export declare function stream(seed: number | string, ...names: Array<number | string>): Stream;

/** A stream that goes on where {@link Stream.save} was called. */
export declare function restore(state: StreamState): Stream;

/** Bad luck protection: a chance for each try, from 0 to 1, and a sure win on try `sureOn` at the latest. */
export declare function pity(rule: { readonly chance: number; readonly sureOn: number }): Pity;

/** Where a stream stands: four numbers, which a DataStore can keep. */
export type StreamState = readonly [number, number, number, number];

/** Draws that can be repeated. See {@link stream}. */
export interface Stream {
	/** @hidden Only `stream` and `restore` make one. */
	readonly _nominal_Stream: unique symbol;

	/** A whole number from `min` to `max`, both included. */
	integer(min: number, max: number): number;

	/** From 0 up to 1, but never 1. */
	number(): number;
	/** From `min` to `max`. `max` itself comes at most by rounding. */
	number(min: number, max: number): number;

	/** Whether something happens that has this chance: `chance(0.25)` is true one time in four. */
	chance(probability: number): boolean;

	/** Around `mean`: two of three are at most `deviation` away from it, and 19 of 20 at most twice that. */
	normal(mean: number, deviation: number): number;

	/** One entry of `list`. */
	pick<T extends defined>(list: readonly [T, ...Array<T>]): T;
	/** One entry of `list`, or `undefined` when it is empty. */
	pick<T extends defined>(list: ReadonlyArray<T>): T | undefined;

	/** `count` different entries of `list`, or all of them when it has fewer. */
	sample<T extends defined>(list: ReadonlyArray<T>, count: number): Array<T>;

	/** Puts the entries of `list` in another order. It changes the list itself. */
	shuffle(list: Array<defined>): void;

	/**
	 * One of the names, each as often as its weight says. The names and weights are written in the call:
	 * `weighted({ common: 70, rare: 25, legendary: 5 })`. A weight can be any expression.
	 */
	weighted<K extends string>(weights: { readonly [name in K]: number }): K;
	/** One entry of `list`, each as often as its weight says, or `undefined` when all weights are 0. */
	weighted<T extends defined>(list: ReadonlyArray<T>, weightOf: (value: T) => number): T | undefined;

	/** Gives each entry of `list` once, in a new order, and then begins again. */
	bag<T extends defined>(list: ReadonlyArray<T>): Bag<T>;

	/** A place in the disk with this radius around (0, 0). */
	inDisk(radius: number): Vector2;

	/** A direction, of length 1. */
	onSphere(): Vector3;

	/** A direction at most `angle` radians away from `direction`, of length 1. */
	inCone(direction: Vector3, angle: number): Vector3;

	/** Hills that stay the same for the same stream. */
	noise(options?: NoiseOptions): Noise;

	/** Where the stream stands, for {@link restore}. */
	save(): StreamState;
}

export interface NoiseOptions {
	/** How far it is from one hill to the next, about. 1 without it. */
	readonly size?: number;
	/** How many layers there are, each half as large and half as high as the one before. 1 without it. */
	readonly octaves?: number;
}

/** See {@link Stream.noise}. */
export interface Noise {
	/** @hidden Only `noise` makes one. */
	readonly _nominal_Noise: unique symbol;

	/** From about -1 to 1, and close to what it is nearby. */
	at(x: number, y: number, z?: number): number;
}

/** See {@link Stream.bag}. */
export interface Bag<T> {
	/** @hidden Only `bag` makes one. */
	readonly _nominal_Bag: unique symbol;

	/** The next entry. */
	draw(): T;
}

/** See {@link pity}. */
export interface Pity {
	/** @hidden Only `pity` makes one. */
	readonly _nominal_Pity: unique symbol;

	/** How many tries win in the long run, from 0 to 1, with the sure wins counted in: 0.0158 for 1 in 100 with `sureOn: 100`. */
	readonly odds: number;

	/** Whether this try wins. `misses` is how many tries before it did not, since the last win. */
	roll(stream: Stream, misses: number): boolean;
}
