/** The stream of a seed and any names: the same ones give the same draws, each time. */
export declare function stream(seed: number | string, ...names: Array<number | string>): Stream;

/** Draws that can be repeated. See {@link stream}. */
export interface Stream {
	/** @hidden Only `stream` makes one. */
	readonly _nominal_Stream: unique symbol;

	/** A whole number from `min` to `max`, both included. */
	integer(min: number, max: number): number;

	/** Puts the entries of `list` in another order. It changes the list itself. */
	shuffle(list: Array<defined>): void;
}
