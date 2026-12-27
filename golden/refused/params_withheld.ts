// Where a class does not see its own type parameters: in its static members and in the names of its members.
// As a value or a namespace such a name is not there at all, and a suggestion ends at it.
declare function foo<T>(): string; declare function base<T>(): new () => object; declare const k: string;
// ---
class X<T> { static a: T; static b(x: T): T { const q: T = null!; return q; } static c = <T>(x: T) => x; m() { return class { static y: T; }; } }
class X<T> { static a: { x: T }; static b: T[]; static c(x: T): T { return x; } } const n: null = X.a; const m: null = X.b; const o: null = X.c;
class X<T> { static a: T<string>; static b: X<T>; static c = new X<T>(); static { let z: T; } static get d(): T { return null!; } static accessor e: T; }
class X<T, U extends T> { static [s: string]: T; private static b: U; static c: keyof T; static d: T extends 1 ? T : 2; static e: { [K in keyof T]: T[K] }; }
declare class X<T> { static a: T; static b(x: T): T; static get c(): T; }
declare namespace N { class X<T> { static a: T; } } declare global { class Y<T> { static b: T; } }
interface X<T> { b: T } class X<T> { static a: T; }
interface X<T> { b: T } class X<T> extends base<T>() {}
class X<T> { static a = T; static b = new T(); static c: typeof T; static d: T.x; static e = class extends T {}; static f = class { [T] = 1; }; }
class Outer {} class X<Outer> { static a: Outer; static b = Outer; static c: Outer.x; }
class X<Foo> { static a = Foo; } const Fool = 1;
class X<Item> { static a: Itemm; [(null! as Itemm)] = 1; b!: Itemm; static c = Itemm; }
class X<Item> extends base<Itemm>() {}
class X<T> extends base<T.x>() {}
class A<T> { static m<U>(x: U) { return (y: U) => { class Q<V> { static r: V; s!: U; t!: V; } return Q; }; } }
class X<T> { [T] = 1; static [T] = 1; } interface I<T> { [T]: number; a: T.b }
class X<T> { [foo<T>()]() {} static [foo<T>()] = 1; bar = { [foo<T>()]: 1 }; [(null! as T.a) as string] = 1; }
class X<T> { ["a" as T] = 1; m() { return { [("a" as T & string)]: 1 }; } n() { return class { [foo<T>()]() {} }; } }
class X<T> { [foo<<T>(x: T) => T>()]() {} [foo<<U>(x: U) => T>()]() {} }
interface I<T extends string> { ["a" as T]: number } type L<T extends string> = { ["a" as T]: 1 };
class A<T> { static make<T>(x: T): A<T> { return new A<T>(x); } constructor(public v: T) {} static of = <T>(x: T) => new A(x); } print(A.make(1).v);
class A<T> { static x = class B<S> { w!: S; }; static y() { class C<T> { a!: T; } type T = 1; const x: T = 1; return [new C<T>(), x]; } v?: T; }
class X { static m<T>() { return class Y { static a: T; }; } n<T>() { class Y { static a?: T; static b(x: T) { return x; } } return Y; } }
function f<T>() { return class Y { static a?: T; static b = (x: T): T => x; }; } print(f<number>().a);
const T = 1; class X<T> { static a = T; static b: typeof T = T; v?: T; } print(X.a);
class X<T> { [foo<number>()]() {} m(x: T) { return { [foo<T>()]: x }; } }
