// Definitions that lead back to themselves, each on its own.
export {};

// ---
type A = A;
type B = C; type C = B;
type D = D | string;
type E1 = { e: E1 } | string;
type F1 = Array<F1>;
type G = [G] | number;
type H<T> = T extends string ? H<T> : never;
interface I extends I {}
interface J1 extends K1 {} interface K1 extends J1 {}
class L extends L {}
const a = a;
const b = () => b();
const c = { d: c };
let d1 = d1 + 1;
function f() { return f(); }
function g(x: number) { if (x > 0) return g(x - 1); return x; }
function h1(n: number) { return h2(n); } function h2(n: number) { return h1(n); }
const k = [1, 2].map(x => k.size());
class M { x = this.y; y = this.x; }
class N { get p() { return this.q; } get q() { return this.p; } }
type O = typeof o1; const o1: O = 1;
type P = { p: typeof p1 }; const p1: P = { p: undefined! };
type Q<T extends Q<T>> = { t: T };
type R<T = R> = T;
type S1 = keyof S1;
type T1 = T1["x"];
type U = { [K in keyof U]: 1 }; // differs: the constraint of K is not reported
type A1 = { v: A1["v"] };
type A2<T> = T extends string ? A2<T> : A2<T>[];
type A3 = A4 | undefined; type A4 = [A3];
type A5 = typeof v5; declare const v5: A5[];
type A6 = ReturnType<typeof f6>; declare function f6(): A6; // missed: the return type is read before anything asks for it
type A7 = { [K in "a"]: A7 };
type A8 = Array<A8[number]>; // differs: the index is refused in place of the arguments
type A9 = Partial<A9>;
interface B1 { a: B1["b"]; b: B1["a"] }
interface B2 { a: B2["a"] }
interface B3 extends Array<B3> {}
interface B4 { k: typeof b4 } declare const b4: B4;
class C1 { a: C1["a"] = 1; }
class C2 { a: C2["b"]; b: C2["a"]; constructor() { this.a = 1; this.b = 1; } }
class C3 { get p(): C3["p"] { return 1; } }
class C4 { m() { return this.m(); } }
class C5 { m() { return this.n(); } n() { return this.m(); } }
class C6 extends C7 {} class C7 extends C6 {} // differs: only the circle is reported
class C8 { static a = C8.b; static b = C8.a; }
class C9 { a = () => this.b(); b = () => this.a(); }
function d1<T extends T>(x: T) {}
function d2<T extends U, U extends T>(x: T) {}
function d3<T extends keyof T>(x: T) {}
function d4<T extends T[]>(x: T) {}
function d5<T extends { a: T["a"] }>(x: T) {}
interface D6<T extends D6<T>> { t: T }
type D7<T extends D7<T>> = { t: T };
type D8<T, U = T, V = V> = [T, U, V];
function e1(x: typeof x) {}
function e2(x: typeof y, y: typeof x) {}
function e5() { return e5; }
function e6() { return { e6: e6() }; }
const f1 = () => f1;
const f2 = (x: number): number => f2(x);
const f3 = { m() { return f3.m(); } };
const f4 = { m: () => f4.n(), n: () => f4.m() };
const f5 = [f5];
const { f7 } = { f7: f7 };
const [f8, f9 = f8] = [f9, 1]; // differs: f8 is taken for a part of the circle
let g1 = () => g1();
let g2 = 1; g2 = g2 + g2;
let g3; g3 = g3;
var g4 = g5, g5 = g4;
const g6: typeof g6 = 1;
const g7: { a: typeof g7 } = undefined!;
const g8: Array<typeof g8> = [];
for (const h1 of [h1]) {}
for (const h2 of h2) {}
function h3() { const y = h3(); return y; }
function h4() { const y = h4(); return 1; }
async function h5() { return h5(); }
enum I1 { a = I1.b, b = I1.a }
function e3(x = y, y = x) {} // differs: TS2373 is not checked yet
function e4(x = x) {} // differs: TS2372 is not checked yet
function e7(x: typeof x = 1) {}
function e8<T extends V8, V8 extends T | string>(x: T) {}
function e9<T extends V9, V9 extends V9>(x: T) {}
class E10<T extends E10<T>> { x!: T; }
interface E11<T = E11> { x: T }
function e12<T extends Array<T[number]>>(x: T) {}
class E13 extends E14 {} class E14 {}
class E15 { get p(): number { return this.q; } get q() { return this.p; } set r(x: E15["r"]) {} }
class M { q?(x: string): void; q(x: unknown): void {} }
export function v1<In extends { [K in keyof In]: () => void }, Out extends { [K in keyof Out]: In }>(i: In, o: Out) { return i; }
export function v3<T extends Record<keyof T, string>>(x: T) { return x; }
export function v4<T extends keyof T>(x: T) { return x; }
export function v11<T extends T | undefined>(x: T) { return x; }
export function v13<T extends T[keyof T]>(x: T) { return x; }
export function v16<A extends B[keyof B], B extends { x: A }>(a: A, b: B) { return a; }
export class V17<T extends V17<T>> { next?: T; go(): T | undefined { return this.next?.next as T; } }
export type V18<T extends V18<T, U>, U extends keyof T> = T[U];
export interface V19<T extends { p: V19<T> }> { t: T["p"]; }
export type V20<T> = { [K in keyof T]: T[K] extends V20<infer U> ? U : V20<T[K]> };
