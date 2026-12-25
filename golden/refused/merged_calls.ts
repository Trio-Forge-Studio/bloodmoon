// The calls of a method that a class and the interfaces of its name declare.
// ---
class A { f() {} } interface A { f(n: number): void } new A().f("a");
class A { f(): number { return 1; } } interface A { f(n: number): string } const a = new A(); const s: string = a.f(1); const n: number = a.f(); print(s, n);
class A { f(a: string): void; f(a: number): void; f(a: unknown) { print(a); } } interface A { f(a: boolean): void } const a = new A(); a.f("x"); a.f(1); a.f(true); a.f({});
class A { f() {} } interface A { f(n: number): void } class B extends A { f() { super.f(1); } } new B().f(); new B().f(1);
class A<T> { f(t: T) { return t; } } interface A<T> { f(t: T, n: number): T[] } const a = new A<string>(); print(a.f("a").size(), a.f("a", 1)[0]);
class A { static f() {} f() {} } interface A { f(n: number): void } A.f(); new A().f(1); A.f(1);
class A { f() {} } interface A { f?(n: number): void } new A().f(1);
class A { private f() {} } interface A { f(n: number): void } new A().f(1);
abstract class A { abstract f(): void; } interface A { f(n: number): void } class B extends A { f() {} } new B().f();
abstract class A { abstract f(): void; } interface A { f(n: number): void } declare const a: A; a.f(1); a.f();
