// Bounds of types that wait for a type parameter, and what is read, tested and written through them.
// ---
function has<T extends {}, K extends Exclude<keyof T, Symbol>>(o: T, k: K) { return k in o; }
// ---
function a<T>(o: T, k: keyof T) { return k in o; }
// ---
function b<T>(o: T & {}) { return "a" in o; }
// ---
function c(o: unknown) { return o && "a" in o; } // missed: `unknown` that was tested is not told apart from a written `{}` yet
// ---
function d(o: {}) { return "a" in o; }
// ---
function e<T extends object>(o: T & {}) { return "a" in o; }
// ---
function f<T extends string>(o: T) { return "a" in o; }
// ---
function g<T extends string | object>(o: T) { return "a" in o; }
// ---
function h<K extends string | boolean>(k: K, l: string | boolean, m: 1 | true) { return k in {} || l in {} || m in {}; }
// ---
function i<T, K extends string | symbol>(o: T, k: K) { return o !== undefined && o !== null && k in o; }
// ---
function j<T extends {}>(o: T) { return "a" in o; }
// ---
function k<T>(o: NonNullable<T> | { a: 1 }) { return "a" in o; }
// ---
function l(o: string | { a: 1 }, k: { b: 1 }) { return k in o; }
// ---
function m(o: {} | undefined) { return o && "a" in o; }
// ---
function n(o: unknown) { if (o !== undefined) return "a" in o; } // differs: `unknown` that was tested is not told apart from a written `{}` yet
// ---
type Many<T> = T & { _many: T }; type R1<T> = [T] extends [string] ? ["a", 1] : [T] extends [Set<infer V>] ? ["set", R1<V>] : ["b", 2]; function a<T>(m: Many<R1<T>>) { const x: { q: 1 } = m[1]; } // wording: shown without its alias
// ---
type Many<T> = T & { _many: T }; type R2<T> = [T] extends [string] ? ["a", 1] : [T] extends [unknown[]] ? R3<T> : ["b", 2]; type R3<T extends unknown[]> = ["array", R2<T[number]>]; function b<T>(m: Many<R2<T>>) { const x: { q: 1 } = m[1]; } // wording: shown without its alias
// ---
type Many<T> = T & { _many: T }; type R4<T> = [T] extends [string] ? ["a", 1] : { [K in keyof T]: 1 }; function d<T>(m: Many<R4<T>>) { const x: { q: 1 } = m[1]; } // wording: shown without its alias
// ---
type Many<T> = T & { _many: T }; type R5<T> = [T] extends [string] ? ["a", 1] : T extends object ? ["raw", { [k in keyof T]-?: [k, R5<T[k]>]; }[keyof T][]] : ["blob"]; function e<T>(m: Many<R5<T>>) { const x: { q: 1 } = m[1]; } // wording: a type written in place, or an alias, is shown in short
// ---
type Many<T> = T & { _many: T }; type R6<T> = [T] extends [string] ? ["a", 1] : undefined extends T ? ["o", R6<NonNullable<T>>] : ["blob"]; function f<T>(m: Many<R6<T>>) { const x: { q: 1 } = m[1]; }
// ---
type Many<T> = T & { _many: T }; type R1<T> = [T] extends [string] ? ["a", 1] : [T] extends [Set<infer V>] ? ["set", R1<V>] : ["b", 2]; function g<T extends unknown[]>(m: Many<R1<T>>) { const x: { q: 1 } = m[1]; } // wording: shown without its alias
// ---
type Many<T> = T & { _many: T }; type R2<T> = [T] extends [string] ? ["a", 1] : [T] extends [unknown[]] ? R3<T> : ["b", 2]; type R3<T extends unknown[]> = ["array", R2<T[number]>]; function h<T extends unknown[]>(m: Many<R2<T>>) { const x: { q: 1 } = m[1]; } // wording: shown without its alias
// ---
type Many<T> = T & { _many: T }; type R5<T> = [T] extends [string] ? ["a", 1] : T extends object ? ["raw", { [k in keyof T]-?: [k, R5<T[k]>]; }[keyof T][]] : ["blob"]; function j<T extends unknown[]>(m: Many<R5<T>>) { const x: { q: 1 } = m[1]; }
// ---
type Many<T> = T & { _many: T }; type R6<T> = [T] extends [string] ? ["a", 1] : undefined extends T ? ["o", R6<NonNullable<T>>] : ["blob"]; function k<T extends unknown[]>(m: Many<R6<T>>) { const x: { q: 1 } = m[1]; }
// ---
type Or<T> = T extends Callback ? T : (value: T) => void; type L<T> = [T] extends [unknown[]] ? "yes" : "no"; type U<T> = undefined extends T ? "yes" : "no"; type K<T> = unknown extends T ? "yes" : "no"; type Nu<T> = `_f64` extends keyof T ? true : false; type N<T> = Nu<T> extends true ? "yes" : "no"; type B<T> = [T] extends [boolean] ? "yes" : "no"; function a<T>(x: L<Parameters<Or<T>>>, y: U<Parameters<Or<T>>>, z: K<Parameters<Or<T>>>, w: N<Parameters<Or<T>>>, v: B<Parameters<Or<T>>>) {⏎const a: undefined = x; const b: undefined = y; const c: undefined = z; const d: undefined = w; const e: undefined = v;⏎}
// ---
type Or<T> = T extends Callback ? T : (value: T) => void; type S<T> = [T] extends [string] ? "yes" : "no"; type V<T> = [T] extends [Vector3] ? "yes" : "no"; type Pk<T> = ["_packed", T] extends [keyof T, { _packed?: [infer V]; }] ? "yes" : "no"; function b<T>(x: S<Parameters<Or<T>>>, y: V<Parameters<Or<T>>>, z: Pk<Parameters<Or<T>>>) {⏎const a: undefined = x; const b: undefined = y; const c: undefined = z;⏎}
// ---
type L<T> = [T] extends [unknown[]] ? "yes" : "no"; type U<T> = undefined extends T ? "yes" : "no"; type K<T> = unknown extends T ? "yes" : "no"; type Nu<T> = `_f64` extends keyof T ? true : false; type N<T> = Nu<T> extends true ? "yes" : "no"; type B<T> = [T] extends [boolean] ? "yes" : "no"; function c<T extends Callback>(x: L<Parameters<T>>, y: U<Parameters<T>>, z: K<Parameters<T>>, w: N<Parameters<T>>, v: B<Parameters<T>>) {⏎const a: undefined = x; const b: undefined = y; const c: undefined = z; const d: undefined = w; const e: undefined = v;⏎}
// ---
type S<T> = [T] extends [string] ? "yes" : "no"; type V<T> = [T] extends [Vector3] ? "yes" : "no"; type Pk<T> = ["_packed", T] extends [keyof T, { _packed?: [infer V]; }] ? "yes" : "no"; function d<T extends Callback>(x: S<Parameters<T>>, y: V<Parameters<T>>, z: Pk<Parameters<T>>) {⏎const a: undefined = x; const b: undefined = y; const c: undefined = z;⏎}
// ---
type Or<T> = T extends Callback ? T : (value: T) => void; type Z<T> = T extends object ? ["raw", 1] : ["blob"]; type Z2<T> = T extends object ? ["raw", { [k in keyof T]-?: [k, T[k]] }[keyof T][]] : ["blob"]; type Z3<T> = T extends object ? T : ["blob"]; type HasNominal<T> = T extends T ? (T extends `_nominal_${string}` ? true : never) : never; type Y<T> = true extends HasNominal<keyof T> ? ["bob"] : T extends object ? ["raw", 1] : ["blob"]; type IsUnion<T, U = T> = true extends (T extends T ? (U extends T ? never : true) : never) ? true : false; type X<T> = IsUnion<T> extends true ? ["bub"] : ["x"]; function a<T>(x: Z<Parameters<Or<T>>>, y: Z2<Parameters<Or<T>>>, z: Z3<Parameters<Or<T>>>, w: Y<Parameters<Or<T>>>, v: X<Parameters<Or<T>>>) {⏎const a: undefined = x; const b: undefined = y; const c: undefined = z; const d: undefined = w; const e: undefined = v;⏎} // wording: a type written in place, or an alias, is shown in short
// ---
type Z<T> = T extends object ? ["raw", 1] : ["blob"]; type Z2<T> = T extends object ? ["raw", { [k in keyof T]-?: [k, T[k]] }[keyof T][]] : ["blob"]; type Z3<T> = T extends object ? T : ["blob"]; type HasNominal<T> = T extends T ? (T extends `_nominal_${string}` ? true : never) : never; type Y<T> = true extends HasNominal<keyof T> ? ["bob"] : T extends object ? ["raw", 1] : ["blob"]; type IsUnion<T, U = T> = true extends (T extends T ? (U extends T ? never : true) : never) ? true : false; type X<T> = IsUnion<T> extends true ? ["bub"] : ["x"]; function b<T extends Callback>(x: Z<Parameters<T>>, y: Z2<Parameters<T>>, z: Z3<Parameters<T>>, w: Y<Parameters<T>>, v: X<Parameters<T>>) {⏎const a: undefined = x; const b: undefined = y; const c: undefined = z; const d: undefined = w; const e: undefined = v;⏎}
// ---
type G<T> = [T] extends [EnumItem] ? ExtractKeys<Enums, T["EnumType"]> : never; function a<T>(x: G<T>) { const y: { q: 1 } = x; }
// ---
type G2<T extends EnumItem> = ExtractKeys<Enums, T["EnumType"]>; function b<T extends EnumItem>(x: G2<T>) { const y: { q: 1 } = x; } // wording: a type written in place, or an alias, is shown in short
// ---
interface D { a: 1; b: 2; c: string } type G3<T extends D> = ExtractKeys<D, T["a"]>; function c<T extends D>(x: G3<T>) { const y: undefined = x; } // wording: shown without its alias
// ---
interface D { a: 1; b: 2; c: string } type G4<T extends { a: unknown }> = ExtractKeys<D, T["a"]>; function d<T extends { a: unknown }>(x: G4<T>) { const y: undefined = x; } // wording: shown without its alias
// ---
interface D { a: 1; b: 2; c: string } function e<T extends string>(x: ExtractKeys<D, T>) { const y: undefined = x; } // wording: shown without its alias
// ---
interface D { a: 1; b: 2; c: string } function f<T>(x: { [K in keyof D]: D[K] extends T ? K : never }[keyof D]) { const y: undefined = x; } // wording: shown without its alias
// ---
interface D1 { a(): 1; b: 2 } type B1 = { P: { x: unknown } }; function a<T extends B1>(x: ExtractKeys<D1, T["P"]>) { const y: undefined = x; } // wording: shown without its alias
// ---
interface D2 { a: () => 1; b: 2 } type B1 = { P: { x: unknown } }; function b<T extends B1>(x: ExtractKeys<D2, T["P"]>) { const y: undefined = x; } // wording: shown without its alias
// ---
interface D3 { a: { x: 1 }; b: 2 } type B1 = { P: { x: unknown } }; function c<T extends B1>(x: ExtractKeys<D3, T["P"]>) { const y: undefined = x; } // wording: shown without its alias
// ---
interface D3 { a: { x: 1 }; b: 2 } function d<T extends { x: unknown }>(x: ExtractKeys<D3, T>) { const y: undefined = x; } // wording: shown without its alias
// ---
interface D3 { a: { x: 1 }; b: 2 } function e<T extends { P: unknown }>(x: ExtractKeys<D3, T["P"]>) { const y: undefined = x; } // wording: shown without its alias
// ---
interface D3 { a: { x: 1 }; b: 2 } function f<T extends EnumItem>(x: ExtractKeys<D3, T["EnumType"]>) { const y: undefined = x; } // wording: shown without its alias
// ---
function g<T>(x: ExtractKeys<Enums, T>) { const y: undefined = x; } // wording: a type written in place, or an alias, is shown in short
// ---
function h<T>(x: keyof Enums extends T ? 1 : 2) { const y: undefined = x; }
// ---
namespace Ns { export const a = 1; export const b = "x"; } type Names<T> = { [X in keyof T]: X }[keyof T]; const a: undefined = undefined as unknown as Names<typeof Ns>; // wording: shown without its alias
// ---
class K { static s = 1; static t = "x"; i = 1; } type Names<T> = { [X in keyof T]: X }[keyof T]; const b: undefined = undefined as unknown as Names<typeof K>; // wording: shown without its alias
// ---
enum En { A, B = "b" } type Names<T> = { [X in keyof T]: X }[keyof T]; const c: undefined = undefined as unknown as Names<typeof En>; // wording: shown without its alias
// ---
namespace Ns { export const a = 1; export const b = "x"; } type Opt<T> = { [X in keyof T]?: T[X] }; const d: Opt<typeof Ns> = {};
// ---
class K { static s = 1; static t = "x"; i = 1; } const e: Partial<typeof K> = { s: 1 };
// ---
class K { static s = 1; static t = "x"; i = 1; } const f: Readonly<typeof K> = K; f.s = 2; new f();
// ---
enum En { A, B = "b" } const g: Partial<typeof En> = {}; const h: undefined = g.A;
// ---
export function prop<T extends {}, K extends Exclude<keyof T, Symbol>, V extends T[K]>(object: T, property: K, v: V): asserts object is T & { [P in K]: V } {⏎if (object[property] === v) return;⏎throw "x";⏎}
// ---
export function has<T extends {}, K extends string>(object: T, property: K): asserts object is T & { [P in K]: defined };⏎export function has<T extends {}, K extends Exclude<keyof T, Symbol>>(object: T, property: K): asserts object is T & { [P in K]: NonNullable<T[K]> } {⏎if (property in object) return;⏎throw "y";⏎}
// ---
interface A { x: number; y: string; readonly z: boolean } interface B extends A { w: 1 } interface All { A: A; B: B } type Writable<T> = { [K in keyof T]: T[K] }; type Pairs<T> = { [K in keyof Writable<T>]: [K, Writable<T>[K]] }[keyof Writable<T>]; function a<T extends keyof All>(o: All[T], p: Pairs<All[T]>) { const [k, v] = p; o[k] = v; const u: undefined = o[k]; }
// ---
interface A { x: number; y: string; readonly z: boolean } type Writable<T> = { [K in keyof T]: T[K] }; type Pairs<T> = { [K in keyof Writable<T>]: [K, Writable<T>[K]] }[keyof Writable<T>]; function b<T extends A>(o: T, p: Pairs<T>) { const [k, v] = p; o[k] = v; const u: undefined = o[k]; }
// ---
interface A { x: number; y: string; readonly z: boolean } type Writable<T> = { [K in keyof T]: T[K] }; function c<T extends A>(o: T, k: keyof Writable<T>) { return o[k]; }
// ---
interface A { x: number; y: string; readonly z: boolean } interface B extends A { w: 1 } interface All { A: A; B: B } function d<T extends keyof All>(o: All[T], k: keyof All[T]) { return o[k]; }
// ---
function e<T extends Instance>(o: T, k: keyof WritableInstanceProperties<T>) { return o[k]; }
// ---
function f<T extends keyof CreatableInstances>(o: CreatableInstances[T], k: keyof WritableInstanceProperties<CreatableInstances[T]>) { return o[k]; }
// ---
function g<T extends keyof CreatableInstances>(o: CreatableInstances[T], k: keyof WritableInstanceProperties<CreatableInstances[T]>) { assert(k !== "Parent"); return o[k]; }
// ---
type Pairs<T> = { [K in keyof T]: [K, T[K]] }[keyof T]; function b<T extends {a: 1}>(o: T, p: Pairs<T>) { const x: undefined = p[0]; const y: undefined = p[1]; const [k, v] = p; const kk: undefined = k; const vv: undefined = v; const {0: q} = p; const qq: undefined = q; for (const i of p) { const z: undefined = i; } }
// ---
function c<T extends [1, "x"]>(p: T) { const [k, v] = p; const kk: undefined = k; const vv: undefined = v; }
// ---
function d<T extends [1, "x"] | [2]>(p: T) { const [k, v = 5] = p; const kk: undefined = k; const vv: undefined = v; } // wording: shown without its alias
// ---
function e<T extends 1[]>(p: T) { const [k, v] = p; const kk: undefined = k; const vv: undefined = v; }
// ---
function f<T extends string>(p: T) { const [k, v] = p; const kk: undefined = k; }
// ---
function b() { let x: number | undefined; const f = () => { x = 1; }; f(); return x as defined; }
// ---
function c(): defined { let x: number | undefined = undefined; return x as defined; }
// ---
function d(u: undefined) { return u as defined; }
// ---
function e(u: undefined) { return u as {}; }
// ---
function f(u: undefined) { return u as number; }
// ---
type B = LuaTuple<[false, ...undefined[]]>; type C = LuaTuple<[true, ...defined[]] | [false, ...undefined[]]>; type D = LuaTuple<[1, "x"?]>; function a(b: B, c: C, d: D) {⏎const x: { q: 1 } = b[1]; const y: { q: 1 } = b[0]; const z: { q: 1 } = c[1]; const w: { q: 1 } = d[1]; const v: { q: 1 } = d[2];⏎const [p, q, r] = b; const s: { q: 1 } = p; const t: { q: 1 } = q; const u: { q: 1 } = r;⏎const [i, j] = c; const k: { q: 1 } = i; const l: { q: 1 } = j;⏎const [m, n] = d; const o: { q: 1 } = m; const oo: { q: 1 } = n;⏎if (c[0] === false) { const x: { q: 1 } = c[1]; const y: { q: 1 } = c[0]; const z = c[1] as defined; }⏎}
// ---
type W<T> = { [K in keyof T]-?: T[K] extends Callback ? never : K }[keyof T]; type P1<T> = Pick<T, W<T>>; function a<T extends { a: 1 }>(o: T[W<T>], p: P1<T>[W<T>]) { o = p; }
// ---
type W<T> = { [K in keyof T]-?: T[K] extends Callback ? never : K }[keyof T]; type P1<T> = Pick<T, W<T>>; function b<T extends { a: 1 }>(o: T[W<P1<T>>], p: P1<P1<T>>[W<P1<T>>]) { o = p; }
// ---
type W<T> = { [K in keyof T]-?: T[K] extends Callback ? never : K }[keyof T]; type P1<T> = Pick<T, W<T>>; function c<T extends { a: 1 }>(o: T[W<P1<T>>], p: P1<T>[W<P1<T>>]) { o = p; }
// ---
type W<T> = { [K in keyof T]-?: T[K] extends Callback ? never : K }[keyof T]; function d<T extends Instance>(o: InstanceProperties<T>[W<InstanceProperties<T>>], p: Pick<InstanceProperties<T>, W<InstanceProperties<T>>>[W<InstanceProperties<T>>]) { o = p; }
// ---
type W<T> = { [K in keyof T]-?: T[K] extends Callback ? never : K }[keyof T]; function e<T extends Instance>(o: T[W<InstanceProperties<T>>], p: InstanceProperties<T>[W<InstanceProperties<T>>]) { o = p; }
// ---
type W<T> = { [K in keyof T]-?: T[K] extends Callback ? never : K }[keyof T]; function f<T extends Instance>(o: T, k: W<InstanceProperties<T>>, p: InstanceProperties<T>[W<InstanceProperties<T>>]) { o[k] = p; }
// ---
function b(d: [1, "x"?]) { const [m, n] = d; const oo: string = n; }
// ---
function b1(d: [1, "x"?]) { const n = d[1]; const oo: string = n; }
// ---
function b2(d: [1, "x"?]) { let [m, n] = d; const oo: string = n; }
// ---
function b3(d: [1, number?]) { const [m, n] = d; const oo: string = n; }
// ---
function b4(d: [1, ...string[]]) { const [m, n, o] = d; const oo: 7 = n; const p: 7 = o; }
// ---
function b5(d: [1, ...string[], 2]) { const [m, n, o] = d; const oo: 7 = n; const p: 7 = o; }
// ---
function b6(d: [1, "x"?] | [2]) { const [m, n] = d; const oo: 7 = n; if (m === 2) { const q: 7 = n; } }
