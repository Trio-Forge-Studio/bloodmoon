export declare enum E1 {
	// lead
	A, // one
	/** two */
	B = 2 /* b */, /* after b */
	C /** c */,
	D, // tail
	// end
}
type U = "a" | /** in alias */ "b";
export declare function g(y: "a" | /** d */ "b", z /** z */, /* w */ w /** ww */) ;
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
	new (): void;
	[k: string]: any;
}
export declare class K<T /** tp */, /* u */ U = /** d */ string> { // same
	a /** k */: string /** t */; /** after */
	private b /** pb */;
	constructor(/** ca */ c: string, /* cb */ d?: number);
	m(/* x */ x /* y */): /** r */ string | /** s */ number ;
}
export declare function un(a: string, // the a
	b: number, // the b
	): void ;
export declare const v: /** vt */ string /** va */, w: number /** wa */; /** end v */
