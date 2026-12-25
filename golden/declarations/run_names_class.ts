// Members of classes whose names are only known when the program runs, and names of parameters.
const some = "" as string;
const count = 1 as number;
declare const N1: { k: string };
const other = "" as string;
declare const sy: symbol;
function g(p: string) { return { [p]: 1 }; }
export const g1 = g;
class Q { m(p: string) { return { [p]: 1 }; } set w(p: string) { } constructor(p: string, readonly z = { [p]: 1 }) { } n = ({ [some]: 1 }); }
export const q1 = new Q("");
export namespace N { export function h(p: string) { return { [p]: 1 }; } function k(p: string) { return { [p]: 1 }; } export const kk = k; const inner = "" as string; export const j = { [inner]: 1, [some]: 1 }; }
export const shadow = (some: string) => ({ [some]: 1 });
export function shadow2(some: string) { const other = "" as string; return { [some]: 1, [other]: 2 }; }
export function shadow3(p: string) { return { x: () => { const other = "" as string; return { [other]: 2 }; } }; }
export function d1(p: string, q = { [p]: 1 }) { }
export function d2(p: string, q = { [p]: 1 }) { return q; }
export const o = { ...{ [sy]: 1 }, b: 2 };
export const o2 = { ...{ [sy]: 1 } };
export abstract class R { abstract a(p: string): void; static s(p: string) { return { [p]: 1 }; } private r(p: string) { return { [p]: 1 }; } ["x"](p: string) { return { [p]: 1 }; } }
export const res = shadow2("");
export function over(p: string): object;
export function over(p: string) { return { [p]: 1 }; }
export function gen<K extends string>(p: K, v: K[]) { return { [p]: v }; }
export const g5 = gen("a", ["a"]);
export class V { [some] = 1; [other]?: string; static x = 1; k = 1; [sy]() { return 1; } }
export class W { [some]: number; constructor() { this[some] = 1; } }
export class W2<T> { [some]!: T; }
export class W3 { [k: string]: number; [some] = 1; }
export class W4 { private [some] = 1; get [other]() { return 1; } protected x = 1; }
export class W5 { [some]() { return 1; } [some + ""]() { return 1; } }
export class W6 { declare readonly [some]: 1; a = 1; static readonly [other] = "x"; }
export declare class W7 { [some]: number; m(): void; }
export abstract class W8 { abstract [some]: number; abstract [other](): void; }
export const W9 = class { [some] = 1; b = 2; };
export class X1 extends W { [other] = 1; }
export class X2 { static [some] = 1; }
export class X3 { /** doc */ [some] = 1; /** b */ b = 2; /** end */ }
export class C { [some] = 1; b = 2; static [some] = "x"; [N1.k]() { return 1; } readonly [count] = 5; }
export class E1 { [some]?: number; private [N1.k] = 1; }
export class X4 { [k: string]: unknown; [count] = 1; static [k: number]: 1; static [some] = 2; }
export class X5 { ["lit"] = 1; [some] = 2; }
export class X6 { [some](): void; [some](x?: number) { } }
export const m1 = new C();
export const m2 = new Q("").m;
export const m3 = (some: string) => (x: number) => ({ [some]: x, [other]: x });
export const m4 = { ...m1, z: 1 };
export class X7 {
    /** before */
    [some] /** after */ = 1;
    static readonly [ /** in */ count /** behind */ ] = 2;
}
export function local() { { const some = "" as string; if (some) { return { [some]: 1 }; } } var other = "" as string; return { [other]: 2 }; }
