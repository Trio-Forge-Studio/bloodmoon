interface U { u: "a" | /** in alias */ "b" }
export const f1 = (/** p */ x: U /* px */, /* q */ y: "a" /** r */, // end of y
	/** z */
	z /** zn */ = 1,
	// w
	w?: string /** wt */
	): /** ret */ U /** ret2 */ => x;
export const f2 = function </** tp */ T /** tq */, /* k */ K>(/** p */ x: T) { return x };
export const o1 = {
	/** m */
	m(/** a */ a: /** at */ string, // one
		b /** bn */ = 3 /** bt */): void {},
	/** n */
	n: (/* a */ a: "x" | /** y */ "y") => a,
	/** as */
	s /** sk */: 1 as /** cast */ number /** cc */,
};
export function r1(x: "a" | /** y */ "y", c: { /** cm */ m: string }) { return x }
export function r2(c: { /** cm */ m /* i */ : /** t */ string; /** after */ n: [/** a */ string] }) { return c }
export function r3(c: [
	/** l */ string, // m
	number]) { return { c, d: c } }
export const c1 = r2({} as any);
declare const amb: { /** cm */ m: "a" | /** b */ "b" /** z */ };
export const c2 = amb;
export const c3 = amb.m;
export const c4 = [amb];
export let c5 = <T extends /** ext */ string = /** def */ "a" /** dd */>(x: T) => x;
export class Q {
	p1 = (/** a */ a: string, /* b */ b: number) => a;
	p2 = amb;
	p3 /** p3 */ = 3;
	get x(/** none */): /** gt */ string { return "" }
	set x(/** v */ v: /** vt */ string /** ve */) {}
	static s = null as unknown as "a" | /** b */ "b";
}
export type Multi = "aa"
	| "b" // b
	| "c" /* x
	   y */
	| /* x
	   z */ "d";
export type E1 = [
];
export type E2 =
	[];
export type E3 = Array<
	// c
	string
	// d
>;
export type E4 = (// c
	a: string // d
	// e
	, b: string
	// f
) => void;
export type E5 = (
	"a" // a
	| "b"
)[];
export type E6 = string extends // x
	// y
	number ? // z
	1 : 2;
