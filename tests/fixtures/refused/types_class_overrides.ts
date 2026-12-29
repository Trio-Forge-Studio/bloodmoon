// What a class makes of the members it inherits, from TypeScript's own tests of classes.
declare function mix<T, U>(a: T, b: U): T & U;
type Constructor<T> = new () => T;
declare function Constructor<T>(): Constructor<T>;
// ---
class C { p = 1; } class D extends C { x = 1; get p() { return this.x; } set p(value) { this.x = value; } }
interface I { p: number } interface B extends I {} class B {} class C extends B { get p() { return 1; } set p(value) {} }
interface I { q: number } interface J extends I {} class J { r = 5; } class K extends J { q!: 1 | 2; r!: 4 | 5; }
abstract class A { abstract p: string; } class B extends A { p!: string; } class C extends A { get p() { return "a"; } }
abstract class A { abstract p = "yes"; } class B extends A { get p() { return "no"; } }
class A { get p() { return "no"; } } class B extends A { constructor(public p: string) { super(); } }
class A { accessor a: number = 1; } class B extends A { a = 1; } class C extends A { get a() { return 2; } } class D extends A { a() { return 1; } }
type T = { a: number }; interface I extends T { x: string } class C extends Constructor<I>() { x!: string; } class D extends Constructor<I>() { a!: number; }
type T = { [P in "a" | "b"]: string }; class C extends Constructor<T>() { a!: string; } class D extends Constructor<T & { c: string }>() { a!: string; c!: string; }
abstract class A { abstract bar: number; } class B extends A {} interface G { bar: number } interface B extends G {} print(new B().bar);
abstract class A { abstract bar: number; } class B extends A {} interface G { bar: string } interface B extends G {}
abstract class A<T> { abstract a(): T; abstract b(): T; } class B<T> extends A<T> {} class C<T> extends A<T> { a(): T { return undefined!; } }
class A { constructor(...args: any[]) {} protected p = 1; protected static s = 1; } class B { constructor(...args: any[]) {} protected p = 1; protected static s = 1; } declare const x: A & B; x.p; class C extends mix(A, B) { f(c: C) { return c.p + this.p; } static g() { return C.s; } }
class A { constructor(...args: any[]) {} protected p = 1; } class B { constructor(...args: any[]) {} p = 1; } declare const x: A & B; x.p; class C extends mix(A, B) { f() { return this.p; } } new C().p;
class A { protected p = 1; } class B { p = 1; } declare const x: A | B; x.p;
class A { constructor(...args: any[]) {} protected p = 1; } class B { constructor(...args: any[]) {} protected p = 1; } class C extends mix(A, B) { f(c: C) { c.p; } } class D extends mix(A, B) { f(c: C) { c.p; } } new C().p;
class A { constructor(...args: any[]) {} private p = 1; } class B { constructor(...args: any[]) {} private p = 1; } class C extends mix(A, B) {}
declare class A { constructor(...args: any[]); a: number; protected b: number; } declare class M { constructor(...args: any[]); p: number; protected q: number; } class C extends mix(M, A) { f() { return this.a + this.b + this.p + this.q; } }
class A { a = 1; } class B extends A { b = 2; } const p = B.prototype; p.b; p.a; p.c;
class C extends N.E { a = 1; } namespace M { export class D extends C { b = 1; } } namespace N { export class E extends M.D { c = 1; } }
