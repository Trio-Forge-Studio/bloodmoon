// Writes by key to what waits for a type parameter, interfaces whose members say this, circular aliases.
// ---
function a<T extends { [k: string]: number }
// ---
>(x: T, k: string) { x[k] = 1; x["a"] = 1; const y: undefined = x[k]; delete x[k]; }
// ---
function b<T extends number[]>(x: T, i: number) { x[i] = 1; x[0] = 1; const y: undefined = x[i]; }
// ---
function c<T extends Record<string, number>, K extends string>(x: T, k: K) { x[k] = 1; const y: undefined = x[k]; }
// ---
function c1<T extends { a: 1 }
// ---
>(x: T) { x.a = 1; x["a"] = 1; }
// ---
interface E1 extends Array<string> { extra: 1 } declare const e: E1; e.push("a");
// ---
interface E1 extends Array<string> { extra: 1 } declare const e: E1; e.push(1);
// ---
interface E1 extends Array<string> { extra: 1 } declare const e: E1; const e1: undefined = e[0];
// ---
interface E1 extends Array<string> { extra: 1 } declare const e: E1; const e2: undefined = e.extra;
// ---
interface E1 extends Array<string> { extra: 1 } declare const e: E1; for (const x of e) { const y: undefined = x; }
// ---
interface E1 extends Array<string> { extra: 1 } declare const e: E1; const e3: string[] = e;
// ---
interface E1 extends Array<string> { extra: 1 } const e4: E1 = ["a"];
// ---
> { b: 1 } interface F2 extends Pick<{ a: 1; b: 2 }, "a"> { a: 2 } type FU = { a: 1 } | { b: 1 };
// ---
class G1<T> { v!: T; m<U>(u: U): G1<U> { return new G1<U>(); } static make<T>(v: T) { const g = new G1<T>(); g.v = v; return g; } map<U>(f: (x: T) => U) { return G1.make(f(this.v)); } } const g: undefined = G1.make(1).map(x => `${x}`).m(true);
// ---
class G1<T> { v!: T; m<U>(u: U): G1<U> { return new G1<U>(); } static make<T>(v: T) { const g = new G1<T>(); g.v = v; return g; } map<U>(f: (x: T) => U) { return G1.make(f(this.v)); } } const g1: G1<string> = new G1<number>();
// ---
const h2 = { b: "x" }; const h1 = { a: 1, f: () => h2 };
// ---
const h2 = { b: "x" };
// ---
type H1 = typeof h1; const h1 = { a: 1, f: () => h2 }; const h2 = { b: "x" }; const h3: undefined = undefined! as ReturnType<H1["f"]>;
// ---
const h4 = [1, "a"] as const;
// ---
type H4 = (typeof h4)[number]; const h4 = [1, "a"] as const; const h5: H4 = "b";
// ---
type H6 = typeof h4["length"]; const h4 = [1, "a"] as const; const h6: H6 = 3;
// ---
let i1: { a: 1 }["a"] = 2;
// ---
let i2: [1, 2][2];
// ---
let i3: { a: 1 }["b"];
// ---
let i4: { [k: string]: 1 }["x"] = 2;
// ---
let i5: string["size"];
// ---
let i6: [1, 2]["0"] = 2;
// ---
let i7: (1 | 2)[][0] = 3;
// ---
let i8: { a: 1 }[string];
// ---
let i9: any["x"] = 1;
// ---
let j1: { a: 1; b: 2 }["a" | "b"] = 3;
// ---
let j2: never["a"];
// ---
let j3: unknown["a"];
// ---
>(x: T) { x.a = 1; x.a += 1; x["a"]++; [x["a"], x.a] = [1, 2]; const y: undefined = x.a; }
// ---
function b<T extends { [k: string]: number; z: number }
// ---
>(x: T, k: "z" | "y", l: "z") { x.z = 1; x["z"] = 1; x[k] = 1; x[l] = 1; }
// ---
function c<T extends { readonly [k: string]: number }
// ---
>(x: T, k: string) { x[k] = 1; } function d<T extends unknown[]>(x: T, i: number) { x[i] = 1; x["0"] = 1; }
// ---
function g<T extends object>(x: Partial<T> & { [k: string]: 1 }, k: string) { x[k] = 1; }
// ---
function h<K extends string>(x: Record<K, number>, k: K, s: string) { x[k] = 1; x[s] = 1; }
// ---
function i<T>(x: { [K in keyof T]: 1 }, k: keyof T) { x[k] = 1; }
// ---
type C1 = C1[];
// ---
type C2 = { a: C2 };
// ---
type C3 = C3;
// ---
type C4 = C4 | 1;
// ---
type C7 = [C7];
// ---
type C8 = Array<C8>;
// ---
type C9 = Record<string, C9>;
// ---
type C10 = { [K in "a"]: C10 };
// ---
type C11 = C11["a"];
// ---
type C12 = keyof C12;
// ---
type C13 = C13 extends 1 ? 1 : 2;
// ---
interface D1 { f(): this; g: this } interface D2 extends D1 { f(): D2 }
// ---
interface D1 { f(): this; g: this } interface D3 extends D1 { g: D1 }
// ---
interface D4 { m(x: this): void } interface D5 extends D4 { m(x: D5): void }
// ---
interface D1 { f(): this; g: this; h?: this[]; i(x: this): void } interface D2 extends D1 { f(): this; g: this; h: this[] }
// ---
interface D1 { f(): this; g: this; h?: this[]; i(x: this): void } interface D3 extends D1 { h: D3[] }
// ---
interface D1 { f(): this; g: this; h?: this[]; i(x: this): void } interface D4 extends D1 { i(x: D4): void; z: 1 }
// ---
interface D1 { f(): this; g: this; h?: this[]; i(x: this): void } interface D5 extends D1 { f(): never }
// ---
interface G1<T> { map(f: (x: T) => T): this; v: T } interface G2 extends G1<string> { map(f: (x: string) => string): G2 }
// ---
interface G1<T> { map(f: (x: T) => T): this; v: T } interface G3<T> extends G1<T> { w: T }
// ---
interface G4 extends Part { Clone(): G4 }
// ---
interface F1 extends Partial<{ a: 1 }> { b: 1 }
// ---
interface F2 extends Pick<{ a: 1; b: 2 }, "a"> { a: 2 }
// ---
type FU = { a: 1 } | { b: 1 }; interface F3 extends FU { }
// ---
interface F4<T> extends T { }
// ---
type FG<T> = { v: T }; interface F5 extends FG<string> { v: "x" }
// ---
type FG<T> = { v: T }; interface F6 extends FG<string>, FG<number> { }
