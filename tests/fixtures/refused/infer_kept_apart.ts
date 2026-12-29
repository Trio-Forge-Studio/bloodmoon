// Types that are worked out from their parts: what TypeScript takes for a type argument, what an
// intersection holds, and what a class lets others see.
// ---
type P<T> = T | [T, P<[T, T]>]; declare function first<T>(x: P<T>, other: T): T; declare const held: P<string>; const a: 1 = first(held, "z");
type Q<T> = T | [T, Q<T[] | { more: Q<T> }>]; declare function first<T>(x: Q<T>, other: T): T; declare const held: Q<string>; const a: 1 = first(held, "z");
type P<T> = T | [T, P<[T, T]>]; declare const held: P<string>; const a: P<string | number> = held; const b: P<number> = held;
declare function f<T, U>(x: T & (U | { a: 1 })): [T, U]; declare const v: { a: 1; b: 2 }; const a: 1 = f(v);
declare const t: [number, boolean, ...string[]]; (function (a, b, c) { const x: 1 = a, y: 1 = b, z: 1 = c; })(...t);
declare const t: [number, boolean?]; (function (a, b, ...c) { const x: 1 = a, y: 2 = b, z: 1 = c; })(...t);
declare const t: number[]; (function (a, b) { const x: 1 = a, y: 2 = b; })(...t);
(function (a, b = 2, c?: string) { const x: 5 = a, y: 5 = b; })(1);
interface X { a?: { p: string }; b?: { q: string } } type One = { a: object; b: undefined } | { a: undefined; b: object }; declare const q: X & One; if (q.a !== undefined) { const x: 1 = q.a.p; } else { const y: 1 = q.b.q; }
type A = { a?: string } & { a: undefined }; declare const v: A; const x: 1 = v.a;
type A = { k: "x"; a?: never } & { k: "x"; a: string }; declare const v: A; const x: 1 = v.a;
type A = { a?: string } & { a: string | undefined; b: 1 }; declare const v: A; const x: 1 = v.a;
type Low<T> = T & {}; type Set<C> = { [K in keyof C]?: ((c: C) => C[K]) | C[K] }; interface Act<C> { run: (c: C) => void } declare function assign<C>(s: Set<Low<C>>): Act<C>; declare function make<C>(c: { context: C; entry?: Act<C> }): C; const x: 1 = make<{ count: number }>({ context: { count: 0 }, entry: assign({ count: (c: { count: number }) => c.count + 1 }) }); const y: 1 = assign({ count: () => 1 });
type Two = number[] & { length: 2 }; const a: Two = [0, 0]; const b: Two = [0];
interface None extends Array<never> { length: 0 } const a: None = []; const b: None = [1];
declare let f: (x: string, ...rest: [string] | [number, boolean]) => void; declare const a: readonly [string] | [number, boolean], b: readonly [string] | readonly [number, boolean], c: readonly [boolean] | [string]; f("a", ...a); f("a", ...b); f("a", ...c);
class C { protected p = 1; private q = 1; } function f(this: C) { this.p = 2; this.q = 2; } function g<T extends C>(this: T) { this.p = 2; } function h(this: C, o: C) { o.p = 1; } print(f, g, h);
interface I { a: { x: this }; b(): this; c: () => this; } class C { a!: { f(x: this): void }; b = { g(x: this) {} }; c() { function f(x: this) {} return (x: this) => x; } } print(C);
class A { constructor(a: this) { const b: this = this; print(b); } } class B { constructor(public a: () => this) {} } interface D<T extends this> { a: T } print(A, B);
type A<T> = { set(value: T): void }; type B<T> = { set(value: T): void }; declare let a: A<(x: unknown) => void>; declare let b: B<(x: string) => void>; a = b; b = a; type C = { set(value: (x: unknown) => void): void }; type D = { set(value: (x: string) => void): void }; declare let c: C; declare let d: D; c = d; d = c;
type A<T> = { set(value: T): void; get(): T }; type B<T> = { set(value: T): void; get(): T }; declare let a: A<(x: unknown) => void>; declare let b: B<(x: string) => void>; a = b; b = a;
class C { constructor(x: number) { return undefined; } } class D<T> { constructor(x: T) { return { a: 1 }; } } class E { e = 1; constructor() { return { e: "a" }; } } class F { f = 1; constructor() { return { f: 2 }; } }
declare const s: unique symbol; class C { static readonly a: unique symbol; static b: unique symbol; readonly c: unique symbol; } print(C);
enum N { A, B } function f(u: unknown) { if (u === N) { const o: object = u; const x: 1 = u; } }
class A { m = 1; } class B { protected m = 1; } class C { private m = 1; } class D extends C { d = 1; } declare const v: A | B, w: C | D, x: { m: number } | C; v.m; w.m; x.m;
declare const x: any; declare function isFunction(x: unknown): x is Function; declare function isDefined(x: unknown): x is {}; if (isFunction(x)) { x.prop; x(1); } if (isDefined(x)) { x.prop; }
function f<T>(t: T, k: keyof NonNullable<T>, l: keyof T) { const a: 1 = k; const b: keyof T = k; const c: keyof NonNullable<T> = l; } declare function g<T>(t: T, k: keyof (T & {})): void; g({ a: 1 }, "a"); g({ a: 1 }, "b"); g(undefined, "b"); declare function h<T>(k: keyof NonNullable<T>): T; const x: 1 = h("a");
type Low<T> = T & {}; type Set<C> = { [K in keyof C]: C[K] | (() => C[K]) }; declare function assign<C>(s: Set<Low<C>>): C; const x: 1 = assign({ count: () => 1 }); type Both<C> = { [K in keyof C]: (C & { z: 1 })[K] }; declare function both<C>(s: Both<C>): C; const y: 1 = both({ a: 2 });
declare function f<T>(cb: <S extends Array<S>>(x: S) => T): T; const a: 1 = f(x => x); declare function g<T>(cb: <U extends string, S extends { u: U }>(x: S) => T): T; const b: 1 = g(x => x); declare function h<T>(cb: <S extends number>(x: S) => T): T; const c: 1 = h(x => x);
function a<T>(x: T | (T & undefined)) { return { ...x }; }⏎function b<T extends undefined>(x: object | T) { return { ...x }; }⏎function c<S, T extends undefined>(x: S | T) { return { ...x }; }⏎function d<T>(x: T & undefined) { return { ...x }; }⏎function e<T extends undefined>(x: T) { return { ...x }; }
