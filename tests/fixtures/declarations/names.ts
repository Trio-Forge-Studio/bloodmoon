export type Name = "a" | "b";
export type Pair = [number, string];
export type List = string[];
export type Maybe<T> = T | undefined;
export type Two<T> = [T, T];
export interface Has { name: Name; maybe?: Name; m2: Maybe<Name>; list: List; names: Name[]; arr: Array<Name | undefined>; pair: Pair; fn: (n: Name) => Pair }
declare const has: Has;
declare const n: Name;
export const a1 = n, a2 = has.name, a3 = has.m2, a4 = has.list, a5 = has.names, a6 = has.arr, a7 = has.pair, a8 = has.fn;
export const b1 = new Map<Name, List>(), b2 = new Map<string, Name | undefined>(), b3 = new Array<Name>(), b4 = new Set<Pair[]>();
declare function give(): Name; declare function maybe(): Maybe<number>; declare function two(): Two<Name>;
export const c1 = give(), c2 = maybe(), c3 = two();
export function f1() { return give(); }
export const f2 = () => n, f3 = (x: Name | undefined) => x, f4 = (x: Maybe<string>) => { return x; };
export const o = { n, x: has.name, y: give(), z: b1 };
export class K { p = give(); q = n; static r = has.pair; s() { return this.p; } t() { return this.q; } }
export const same = [has.pair];
declare const u: string | Name[] | undefined, v: number | Has | null, w: (() => void) | undefined;
export const u1 = u, v1 = v, w1 = w;
export default give();
