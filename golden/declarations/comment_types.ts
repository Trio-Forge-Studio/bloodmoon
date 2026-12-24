export type A =
	/** first */
	| "a"
	/** second */
	| "b" /** after b */
	// third
	| "c"; // end
export type B = /* c */ "a" | "b";
export type C = // the kinds
	| "a"
	| "b";
export type D = // the kinds
	"a" | /* x */ "b" /* y */ | /** z */ "c";
export type E = [/* a */ string, /** b */ number, // c
	// d
	boolean, /** e */];
export type F<T> = T extends string // is string
	? /* yes */ "a" // after yes
	: // no
	/** doc */
	"b";
export type G = Array</* x */ string /* y */>;
export type H = (/* x */ a: string /* y */, /** z */ b /* n */ : /** t */ number) => /* r */ void;
export type I = {
	/** member */
	a: /** t */ string;
	// line
	b: // u
		number;
	c /* k */ ?: /* v */ string; // tail
	/** last */
};
export type J = (/* p */ string /* q */)[];
export type K = keyof /* k */ I;
export type L = I[/* i */ "a" /* j */];
export type M = {
	// inside
	readonly [P in keyof I]: // val
		// next
		I[P];
};
export type N = I & /* x */ {
	/** m */
	z: string;
} & /** last */ { y: number };
export type O = /** lead */ string;
export type P =
	/** lead 2 */
	string;
export type Q = [
	/** first */
	string,
	/** second */
	number,
	// plain
	boolean, // tail
	// end
];
export type R = {
	/** only a comment */
};
export type S = {}; /** after */
export type T = [
	// nothing
];
export interface U extends /* q */ Array<string> /* z */ {
	f(/** a */ a: string, // one
		// two
		b: number): void;
	// tail
}
export type V =
	| {
			/** v */
			v: string;
	  }
	/** w */
	| {
			w: string;
	  };
export type W = (
	// first
	a: string,
	/** second */
	b: number,
) => void;
export type X = `a${/** x */ string}b${/** z */ /** y */ number}`;
export type Y = `${/* x */ string}${ /** z */number}`;
export type Z = `${/** x */
	string}${
	/** z */ number}`;
