/** header */

/** doc a */
export const a = { x: 1, "y-z": 2, 'q r': 3, /** doc m */ m(a?: string) {}, n: (a?: string, b = 2) => a, /** doc p */
	p: "s" };
export type Name = "a" | "b";
export type Fn = (a: number) => void;
export type Tup = [number, string];
export type Arr = number[];
export type Obj = { a: number };
export function top(a: string, b?: string) { return b; }
export const tt = top;
declare const fn1: Fn; export const f2 = fn1, f3 = [fn1];
export const o3 = { top, a };
interface I { a?: string; readonly b: number; c(): void; d?(x?: number): string; get e(): number; f: () => void }
declare const i1: I;
declare const lit: { a?: string; readonly b: number; f?: () => void, g?(): void; "x-y": number; 'z-w': number };
export const o5 = lit;
export class P { constructor(public x?: string, readonly y = 1, private z?: number, w = 3, v?: string) {} static s = () => 1; get g() { return 1; } set g(v: number) {} get h(): string { return ""; } private get j() { return 1; } private set k(v: number) {} private static readonly u = 1; private o?: string; private constructor2() {} }
export function nt(a = 1, b: string) {}
export function de({ a, b: [c] }: { a: number, b: number[] }, [d = 2]: number[] = []) {}
export const arrow = (a: number) => { return a; };
export const neg = -1, pos = +1, paren = ("x");
export let l1 = undefined as string | undefined, l2 = true, l3 = `a${1}`;
export type Lit = 'a' | "é" | -1 | true;
export enum E { A, B = "é", "c-d" = 1.5, D = "x".size() }
export enum Em { }
export const e1 = E.A, e2 = [E.A, E.B];
export let e3 = E.A;
export default { a: 1 };
export const u1 = (a?: string | number) => a, u2 = (a: boolean, b: string, c: I) => a ? b : c;
export async function asy(a: string) { return a; }
export function* gen() { yield 1; }
export const rec = () => rec2(); function rec2(): number { return 1; }
export abstract class Q { abstract get a(): number; abstract set a(v: number); protected abstract readonly x: string; declare y: number; static { } ["comp"]() {} "quoted-name" = 1; 12 = 3; }
export interface Em2 {}
export class Em3 {}
export namespace Em4 {}
export const map = new Map<string, number>(), st = new Set([1]);
// export type M = { -readonly [K in keyof I]-?: I[K] } & { +readonly [K in keyof I as `x${K}`]+?: I[K] };
export const v3 = new Vector3();
export function th(this: I, a: number) { return this; }
export const cls = P;
export const fnx = function(a: number, ...r: string[]) { return r; };
export type T1 = [
	a: number,
	b: string,
];
export declare const dd: number;
export declare function ddf(): void;
export const nul = false as boolean;
export type Long = {
	a: number; /** trailing */
	/** lead */ b: string;
	// plain
	c: number;
};
/** end */
