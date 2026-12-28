// Signatures as they are written: rest parameters, `this`, `unique symbol`, and what a union of
// tuples or of objects lets be read.
// ---
type T2 = [boolean] | [string, number]; declare let t: T2; let [a, b, c] = t; [a, b, c] = t; type X = T2[2]; const q = t[2];
type T4 = [boolean] | [string, ...number[]]; declare const t: T4; const [a, b, c] = t; const x: never = a, y: never = b, z: never = c; type X = T4[2]; const q: never = t[2];
interface S { (...x: string): void; foo(...x: number): void; new (...x: string): void }
type F = (...x: string) => void; type G<T> = (...x: T) => void; type H<T extends unknown[]> = (...x: T) => void; type I<T extends string> = (...x: T) => void; type N = new (...x: string) => void;
declare function f(...x: string): void; function g(...x: number) {} const h = (...x: number) => 1;
class A { constructor(...x: string) {} m(...x: string) {} } abstract class B { abstract m(...x: string): void; n(...x: string): void; n() {} }
interface Cool<E> extends Array<E> { hello: number } declare function foo<T extends any[]>(cb: (...args: T) => void): void; foo<Cool<any>>(); foo<Cool<any>>(100); foo<Cool<any>>(foo);
interface Cool<E> extends Array<E> { hello: number } declare function f<T>(...args: Cool<T>): void; declare const ca: Cool<number>; f(); f(1); f(1, 2); f(...ca); // differs: as TypeScript 7.1 judges it
interface Cool<E> extends Array<E> { hello: number } declare function f<T extends any[]>(...args: T): T; declare const ca: Cool<number>; const a = f<Cool<number>>(10, 20); const b: never = f(...ca); // differs: as TypeScript 7.1 judges it
type RO = { foo: number } | { readonly [s: string]: string }; declare const ro: RO; ro.foo = "no"; ro["foo"] = "x"; print(ro.foo);
declare const sym: unique symbol; type Both = { s: number; "0": number; [sym]: boolean } | { [n: number]: number; [s: string]: string | number }; declare const both: Both; both["s"] = "ok"; both[0] = 1; both[1] = 0; both[0] = "no"; both[sym] = "no"; const r: never = both[sym];
let a; a<number>(); let b; b();
declare const {}: unique symbol; declare function f<T = unique symbol>(): void; type A = unique symbol; type B = (unique symbol)[]; type C = { readonly [K in "a"]: unique symbol };
interface I { m<T = unique symbol>(): void; p: unique symbol; readonly q: unique symbol; arg(arg: unique symbol): void; ret(): unique symbol; th(this: unique symbol): void; is(n: any): n is unique symbol }
type L = { p: unique symbol; readonly q: unique symbol }; class K { static m<T = unique symbol>(): void {} readonly z: unique symbol = undefined!; }
interface T2 { new (this: number, n: number): void } type T3 = new (this: number) => number; class T4 { constructor(this: number) {} }
class K { z = 1; } function late(a: number, this: K): number { return this.z; }
function f<T extends string>(v: T) { if (v === 42) {} } function g<T extends {}>(v: T) { if (v === 42) {} } function h<T extends {}>(v: T | null) { if (v === 42) {} } function i<T>(v: T) { if (v === 42) {} }
class C { x?: number; m() { let x: typeof this.x = 1; } n(this: undefined | { no: 1 }) { let x: typeof this.no = 1; } }
class Base { own(this: this) { return 1; } base(this: Base) { return 1; } } class Derived extends Base { f(this: this) { super.own(); super.base(); } g() { super.own(); super.base(); } }
const f = <T>(x: T): T => x; const g = f<string> ?? ((x: string) => x);
type A<T> = T extends unknown[] ? (...args: T) => never : 1; type B<T> = T extends unknown[] ? { m(...args: T): void; n: new (...a: T) => 1 } : 1; type C<T> = T extends string ? (...args: T) => never : 1; type D<T> = T extends [infer A, ...infer R] ? (...args: R) => A : 1; type E<T> = T extends { a: infer R } ? (...args: R) => 1 : 1; type F<T> = T extends unknown[] ? 1 : (...args: T) => 1; type G<T, U> = T extends unknown[] ? U extends 1 ? (...args: T) => 1 : 2 : 1; type H<T, K extends keyof T> = T[K] extends unknown[] ? (...args: T[K]) => 1 : 1; type I<T> = [T] extends [unknown[]] ? (...args: T) => 1 : 1; type J<T> = T extends (...a: infer P) => void ? (...a: [...P, 1]) => void : 1; type K<T> = { [P in keyof T]: T[P] extends unknown[] ? (...a: T[P]) => 1 : 1 }; type L<T> = (...a: T extends unknown[] ? T : never) => 1; type M<T> = (...a: T extends unknown[] ? T : [T] | string) => 1; type N<T> = T extends unknown[] ? (f: (...a: T) => 1) => 1 : 1;
interface Sub extends Function { prop: number } declare const sub: Sub; declare const func: Function; sub<number>(0); func<string>(""); func(1);
interface Make { new <T extends string, U extends number>(n: T, m: U): T; new <T extends number, U extends string>(n: T, m: U): T } declare const make: Make; declare const held: { make: Make }; new make(3, undefined); new held.make("", null); new make<boolean, 1>(true, 1); // differs: as TypeScript 7.1 judges it
function f<T extends { a: true }[]>(f: (...args: T) => void) { f({ a: true } satisfies unknown); f(({ a: true })); const o = { a: true as const }; f(o satisfies unknown); f(o, o satisfies unknown); }
const t: [boolean, boolean] = [true, 100 satisfies unknown]; ((): { a: true } => ({ a: 1 }) satisfies unknown)(); ((): { a: true } => ({}) satisfies unknown)(); function g(): number { return "foo" satisfies unknown; }
