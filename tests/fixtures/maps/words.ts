// The words before declarations, and the marks in types.
export declare type A1 = string;
declare type A2 = string;
declare interface I4 { a: A2 }
export declare interface I5 { b: I4 }
export namespace N1 { export declare const q: number; export declare function k(): void; export const enum E { A } }
export namespace N2 { const a = 1; export const b = a; export const enum E { A } export abstract class C {} }
class Old { also() { return ""; } }
@d export class Dec extends Old { @p public readonly x = 1; @p static readonly y = 2; @p readonly z?: string; public override also(): string { return ""; } public constructor(public v: I4, @q private readonly w?: string) { super(); } private pm(x: string) {} private get pa() { return 1; } private set pa(v: number) {} static st(this: void) { return 1; } accessor acc = 1; "str key" = 1; 5 = 2; declare readonly dd: string; set only(x: string) {} }
declare const d: any, p: any, q: any;
export default abstract class Z<T extends I4 = I4> extends Dec { abstract t?: T; }
export const enum CE { X = 1 << 3, Y = -1 }
export type M1 = { +readonly [K in string]-?: 1 };
export type M2 = { -readonly [K in string]+?: 1 };
export type M3 = { [K in string]: 1 };
export type M4 = new () => string;
export type M5 = abstract new <const T>(...a: T[]) => string;
export type M6 = [string?, ...number[]];
export type M7 = [];
export type M8 = {};
export type M9 = | "a" | "b";
export type M10 = typeof d.e;
export type M11 = Map<string, () => void>;
export type M12 = N2.C;
export interface Long
	extends I4,
		I5 {
	a: string, b: I4,
	c(): void }
/** About é and 🎈. */ export const é = "🎈" as const, /** after é */ after = 1; /** the end */
export interface Told { /** a */ a: string; /** after a */
	// not this
	/**
	 * Lines
	 *   of text
	 */
	b(/** x */ x: number /** after x */): void;
}
export enum Told2 {
	/** one */
	One,
	/** two */
	Two = "two"
	/** none */
}
export declare function apart
	<T>
	(
		x: T,
	)
	: T
/** Last. */
