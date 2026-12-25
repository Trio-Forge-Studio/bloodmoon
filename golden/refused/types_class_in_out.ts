declare const o: any; interface Cv<T> { x: T } interface Ct<T> { f: (t: T) => void }
// ---
class A<in T> { x!: T; }
class B<out T> { f!: (t: T) => void; }
class C<in out T> { x!: T; }
class A<out T> { x!: T; m(t: T) {} next?: A<T>; }
class A<in T> { m(t: T) {} f!: (t: T) => void; next?: A<T>; }
class A<out T, in U> { m!: (u: U) => T; } class B<in T, out U> { m!: (u: U) => T; }
interface I<in T> { x: T } interface J<out T> { (t: T): void } interface K<out T> { new (f: (t: T) => void): void }
type F<in T> = (t: T) => void; type G<out T> = (t: T) => void; type H<out T> = { x: T }; type J<in T> = { x: T };
type F<out T> = T[]; type G<in T> = T | 1; type H<in out T> = Cv<T>; type J<out T> = { [K in keyof T]: T[K] }; type M<in T> = { [K in "a"]: T };
type F<out T> = new (t: T) => void; type G<out T> = T extends 1 ? 2 : 3; type H<out T> = number;
interface A<in out T> { a: 1 } declare const a: A<1>; const b: A<2> = a;
interface A<out T> { a: (t: T) => void } declare const a: A<1>; const b: A<number> = a; const c: A<1> = b;
interface A<in T> { a: 1 } declare const a: A<1>; const b: A<number> = a; const c: A<1> = b;
interface A<in out T> { a: T } declare const a: A<1>; const b: A<number> = a;
class A<in out T> { a!: T; } declare const a: A<1>; const b: A<number> = a;
type A<in out T> = { a: T }; declare const a: A<1>; const b: A<number> = a;
type A<in out T> = () => T; declare const a: A<1>; const b: A<number> = a; // missed: what it says of its own is not checked
class A<out in T> { a!: T; }
class A<in in T> { a!: T; } class B<out out T> { a!: T; }
function f<in T>(t: T) {} class A { m<out T>(t: T) {} } type F = <in T>(t: T) => void; interface I { m<in T>(): void; <in T>(): void; new <out T>(): void }
class A<const T> {} interface I<const T> {} type X<const T> = T; class B<const in T> { f!: (t: T) => void }
class A<in const T> { f!: (t: T) => void } function f<const T>(t: T) {} function g<const const T>(t: T) {}
class A<public T> {} class B<static T> {} class C<readonly T> {}
class A<in> {} class B<out> { x!: out; } class C<out out> { x!: out; } class D<out = 1> {}
class A<out T extends string = "a"> { x!: T; } class B<in T extends string> { x!: T; }
class A<out T> { private x!: (t: T) => void; } class B<out T> { static x: number; #y!: (t: T) => void; }
interface A<out T> { x: T } interface A<out T> { y: (t: T) => void }
interface A<out T> { x: Ct<T>; } interface B<in T> { x: Cv<T>; } interface C<out T> { x: Ct<Ct<T>>; }
interface P<out T> { x: A<T>; } interface A<out T> { y: P<T>; z: (t: T) => void; } // missed: what it says of its own is not checked
type U<in T> = { [k: string]: T }; type V<in T> = { a?: T; readonly b: () => T };
class A<abstract T, declare U, override V> {} function f<public T>(x: T) {} class B<readonly> {}
