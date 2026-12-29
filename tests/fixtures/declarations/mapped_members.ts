// Mapped types whose members are known, written member by member.
declare function same<T>(x: T): { [K in keyof T]: T[K] };
declare function part<T>(x: T): { [K in keyof T]?: T[K] };
declare function req<T>(x: T): { [K in keyof T]-?: T[K] };
declare function fun<T>(x: T): { [K in keyof T]: () => T[K] };
type Ali = "p" | "q";
interface Opts { u?: 1 | 2; v?: 1 | 2 | undefined; w?: undefined | 3; x?: Array<string>; y?: Ali; z?: (1 | 2)[]; n?: keyof Opts; o?: string & { a: 1 }; c?: typeof opts; d?: any; e?: unknown; f?: undefined; g?: Ali | undefined; h?: (Ali | undefined); i?: null | string; j?: new () => Opts; k?: (1 | 2); l?: { a?: 1 } }
declare const opts: Opts;
export const a = same(opts);
export const b = part(opts);
interface Bar { u: 1 | 2; v: 1 | 2 | undefined; w: undefined | 3; x: Array<string>; y: Ali; h: (Ali | undefined); l: { a?: 1; b: Array<string> } }
declare const bar: Bar;
export const c = part(bar);
export const d = same(bar);
export const e = fun(bar);
export const f = { ...fun(bar) };
export class K { a?: string; b = 1; c?: string | undefined; readonly d: Array<string> = []; constructor(public q?: string, readonly r = 1) {} }
declare const k: K;
export const g = same(k);
export const h = req(k);
export const i = { ...same(k) };
export const j = same({ a: 1 as Ali | 1, b: [] as Array<string>, c: opts as Opts | undefined });
const names = { 'a-b': 1, "c-d": 2, e: 3, 4: 5, "6": 7, /** Doc. */ f: 1 };
export const names1 = same(names);
declare function both<T>(x: T): { [K in keyof T as K | `get${K & string}`]: T[K] };
export const names2 = both(names);
export const names3 = { ...both(names), ...same(names) };
declare function getters<T>(x: T): { [K in keyof T as `get${K & string}`]: T[K] };
export const names4 = getters(names);
declare function lone<T>(x: T): { [K in keyof T as K & string]: T[K] };
export const names5 = lone(names);
interface Methods { m(): void; /** e */ o?(): void; d?: () => void; c?: { x: 1 } | undefined }
declare const methods: Methods;
export const m1 = same(methods);
export const m2 = req(methods);
export const m3 = { ...req(methods), ...part(methods) };
declare function keyed<K extends string, V>(k: K, v: V): { [P in K]: V };
declare function numbered<K extends number, V>(k: K, v: V): { [P in K]?: V };
declare function fixed<K extends string>(k: K): { readonly [P in K]: P };
export const k1 = keyed("x", 1);
export const k2 = keyed("x" as "x" | "it's" | "a b" | "3" | "", 1);
export const k3 = numbered(3 as 3 | 4 | -1, "");
export const k4 = fixed("a" as "a" | "b");
export const k5 = keyed("x" as string, 1);
export const k6 = <V>(v: V) => keyed("x" as "x" | "y", v);
export const k7 = { ...keyed("x", 1), ...fixed("b") };
export const k8 = keyed("default" as "default" | "class" | "\u00e9" | "a\nb" | 'q"', true);
declare function told<T>(x: T): T extends Set<infer U> ? U : T extends Lim<infer S> ? S : T extends [infer H, ...(infer R extends unknown[])] ? [H, R] : 0;
type Lim<S extends string> = { s: S };
export const t1 = <U>(u: U) => told(u);
declare function parts<T>(x: T): T extends [infer H, ...infer R] ? { h: H; r: R } : T extends (...a: infer A) => infer R ? [A, R] : never;
export const t2 = <U>(u: U & { a: 1 }) => parts(u);
export const t3 = <U extends object>(x: Partial<U>) => same(x);
export const t4 = <U>(x: U) => { const y = same(x); return { y, z: same(y) }; };
interface Spread { a: number; b?: string; m(): void; o?(): void; readonly r: number; readonly q?: 1 | 2; c?: string | undefined; readonly x: Array<string>; readonly n: () => void; d?: { z: 1 } | undefined }
declare const spread: Spread;
declare const maybe: Spread | undefined;
declare const partial: Partial<Spread>;
declare const others: { a?: 1; b?: 2; m?(): void; c?: 3; d: 4 };
declare const fixed2: Readonly<Spread>;
export const s1 = { ...spread };
export const s2 = { ...maybe };
export const s3 = { ...partial };
export const s4 = { ...spread, ...others };
export const s5 = { ...others, ...spread };
export const s6 = { ...fixed2 };
export const s7 = { ...maybe, k: 1 };
export namespace Empty {
	type T = 1;
}
export namespace Short { type T = 1 }
