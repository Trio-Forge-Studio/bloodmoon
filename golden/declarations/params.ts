// Comments between parameters.
export function one(
	/** The first. */
	first: number,
	/** The second. */
	second: string,
	/** The third. */ third = 3,
	// Not for others.
	/**
	 * The last,
	 * on lines.
	 */
	...rest: number[]
) {}
export class Two {
	constructor(
		/** Kept. */
		public readonly kept: number,
		/** Given. */
		given: string,
	) {}
	method(
		/** Here. */ here: number): void {}
}
export interface Three {
	call(
		/** What. */
		what: unknown,
	): void;
	new (
		/** From. */
		from: number): Three;
}
export type Four = (
	/** Of. */
	of: number,
) => void;
export const five = (
	/** Inferred. */
	inferred = 1,
) => inferred;
