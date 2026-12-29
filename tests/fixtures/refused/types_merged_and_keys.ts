// Merged declarations, unique symbols, template types, keys, `this` and types that lead to themselves.
// ---
declare namespace NS { interface A { x: number } interface A { y: string } type T = A["x"]; namespace In { type U = A } } declare namespace NS { interface A { z: boolean } const v: A; }⏎export const a1: 0 = NS.v; export const a2: keyof NS.A = "w"; export const a3: 0 = {} as NS.In.U["z"];
// ---
interface O { m(a: string): 1; m(a: number): 2 } interface O { m(a: boolean): 3; p: 1 } interface O { m(a: "lit"): 4 } declare const o: O; export const b1: 0 = o.m("x"); export const b2: 0 = o.m("lit"); export const b3: 0 = o.m(true); o.m({}); export const b4: 0 = {} as ReturnType<O["m"]>; export const b5: 0 = {} as Parameters<O["m"]>;
// ---
interface G<T> { a: T } interface G<T> { b: T[] } interface G<U> { c: U } export const c1: 0 = {} as G<1>["b"];
// ---
interface P1 { a: 1 } interface P1 { a: 2 } interface P1 { readonly a: 1 } interface P1 { a?: 1 }
// ---
class C { a = 1; } interface C { b: string; m(): this } export const d1: 0 = new C().b; export const d2: 0 = new C().m(); class D extends C { c = 2; } export const d3: 0 = new D().m().c;
// ---
declare const s1: unique symbol; declare const s2: unique symbol; interface S { [s1]: number; [s2]?: string } declare const s: S; export const e1: 0 = s[s1]; export const e2: 0 = s[s2]; export const e3: typeof s1 = s2; export const e4: 0 = {} as keyof S; let e5 = s1; const e6 = s1; e5 = s2; export const e7: typeof s1 = e6; type E8 = { [K in keyof S]: K }; export const e8: 0 = {} as E8;
// ---
type T1 = `${"a" | "b"}-${1 | 2}`; export const f1: T1 = "a-3"; type T2 = `${number}px`; export const f2: T2 = "12px"; export const f3: T2 = "px"; export const f4: T2 = "1e3px"; export const f5: T2 = "0x1px"; export const f6: `${boolean}` = "tru"; export const f7: `a${string}z` = "az"; export const f8: `a${string}z` = "a"; export const f9: `${number}` = " 1"; type T3 = Uppercase<`a${string}`>; export const g1: T3 = "Ab"; export const g2: T3 = "ab"; export const g3: Capitalize<string> = "ab"; export const g4: Uppercase<string> = "AB"; declare const str: string; export const g5: Uppercase<string> = str; export const g6: `${Lowercase<string>}X` = "abX";
// ---
declare const str: string; declare let t1: `${number}-${string}`; declare let t2: `${string}-${string}`; t1 = t2; t2 = t1; declare let t3: `${1 | 2}-x`; t1 = t3; t3 = t1; const t4 = `${str}-x`; export const h1: 0 = t4; const t5 = `${str}-x` as const; export const h2: 0 = t5; const n1: number = 1; const t6: `${number}!` = `${n1}!`; const t7: `${number}!` = `${str}!`;
// ---
declare const o: { m(): 1 }; type K1 = keyof { [k: string]: 1 }; type K2 = keyof { [k: number]: 1; a: 2 }; type K3 = keyof (1[] | { a: 1 }); type K4 = keyof [1, 2]; type K5 = keyof unknown; type K6 = keyof any; type K7 = keyof never; type K8 = keyof "a"; type K9 = keyof ({ a: 1; b: 2 } | { b: 3; c: 4 }); type K0 = keyof typeof o; type KA = keyof null; type KB = keyof { [k: `x${string}`]: 1; y: 2 };⏎export const i1: 0 = {} as K1; export const i2: 0 = {} as K2; export const i5: 0 = {} as K5; export const i6: 0 = {} as K6; export const i7: 0 = {} as K7; export const i9: 0 = {} as K9; export const j0: 0 = {} as K0; export const j1: 0 = {} as KA; export const j2: 0 = {} as KB; export const j3: K4 = "2"; export const j4: K4 = "1"; export const j5: K3 = "a"; export const j6: KB = "xq"; export const j7: KB = "q";
// ---
class Th { a = 1; me() { return this; } eq(o: this) { return o === this; } get cb(): (x: this) => void { return () => {}; } arr: this[] = []; static make<T extends typeof Th>(this: T): InstanceType<T> { return new this() as InstanceType<T>; } } class Th2 extends Th { b = 2; t() { this.eq(new Th()); const x: this = new Th2(); const y: Th2 = this; const z: this["b"] = 2; const w: 0 = this.arr; } } new Th2().eq(new Th()); export const k1: 0 = new Th2().me().b; export const k2: 0 = new Th2().cb; export const k4: 0 = new Th2().arr; // differs: as TypeScript 7.1 judges it
// ---
type Deep<T> = { v: T; n: Deep<T[]> }; declare const dp: Deep<1>; export const l1: 0 = dp.n.n.v; type Inf<T> = T extends 0 ? never : Inf<[T]>; type L2 = Inf<1>; type Cnt<T extends unknown[] = []> = T["length"] extends 1200 ? T : Cnt<[...T, 0]>; type L3 = Cnt; type Json = string | Json[] | { [k: string]: Json }; export const l4: Json = { a: ["b", { c: "x" }] }; type Rc = { r?: Rc } & { q: 1 }; export const l5: Rc = { q: 1, r: { q: 2 } }; type Bad = Bad[] | Bad; type Bad2 = { a: Bad2["a"] }; type Bad3 = Bad3["x"]; // differs: as TypeScript 7.1 judges it
