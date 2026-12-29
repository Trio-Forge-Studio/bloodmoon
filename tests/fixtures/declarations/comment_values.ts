export enum E1 {
	// lead
	A, // one
	/** two */
	B = 2 /* b */, /* after b */
	C /** c */,
	D, // tail
	// end
}
interface U { u: "a" | /** in member */ "b" }
export const f = (x: /** c */ U, y: "a" | /** d */ "b" /** e */) => x;
export function g(y: "a" | /** d */ "b", z = 3 /** z */, /* w */ w /** ww */ = 4) { return y }
export const h = g;
export const k = (y: U, ...[a, /** q */ b]: [/** r */ string, number]) => [y, { m: y as unknown as "a" | /** as */ "b" }] as const;
export type T1 = [/** a */ string];
export type T2 = [/* a */ string, /* b */ number /** c */];
export type T3 = [
	string,
	number /** c */
	/** end */
];
export type T4 = { // same line
	a: string };
export interface I1 { // same line
	a /** k */: string /** t */; /** after */ b: number
	/** ret */
	f(): /** r */ string /** s */;
	g(): string /** gs */
	new (/** n */): void;
	[/** i */ k: string]: any;
}
export class K<T /** tp */, /* u */ U = /** d */ string> { // same
	a /** k */: string /** t */ = ""; /** after */
	private b /** pb */ = 1;
	constructor(/** ca */ private c: string, /* cb */ d?: number) {}
	m(/* x */ x = 1 /* y */): /** r */ string | /** s */ number { return x }
}
export function un(a: string, // the a
	b: number, // the b
	): void {}
export const v: /** vt */ string /** va */ = "", w: number /** wa */ = 1; /** end v */
export let s = g("a") /** sv */;
export const lit = 5 /** lv */;
