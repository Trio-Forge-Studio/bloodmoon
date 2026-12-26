// The static side of a class against that of several classes put together, which also have a `prototype`.
// ---
declare function mix<T, U>(a: T, b: U): T & U; class A { static shared = 1; x = ""; } class B { static shared = 2; y = 0; } class C extends mix(A, B) { z = true; }
declare function mix<T, U>(a: T, b: U): T & U; class A { static shared = 1; x = ""; } class B { static shared = "a"; y = 0; } class C extends mix(A, B) { z = true; }
declare function mix<T, U>(a: T, b: U): T & U; class A { static one = 1; x = ""; } class B { static two = "a"; y = 0; } class C extends mix(A, B) { z = true; }
declare function mix<T, U>(a: T, b: U): T & U; class A { x = ""; } class B { y = 0; } class C extends mix(A, B) { z = true; }
declare function mix<T, U>(a: T, b: U): T & U; class A { static f(): void {} x = ""; } class B { static f(): void {} y = 0; } class C extends mix(A, B) { z = true; }
declare function mix<T, U>(a: T, b: U): T & U; class A { static get s(): number { return 1; } x = ""; } class B { static get s(): number { return 1; } y = 0; } class C extends mix(A, B) { z = true; }
declare function mix<T extends new (...args: any[]) => any, U extends new (...args: any[]) => any>(a: T, b: U): T & U; class A { static shared = 1; x = ""; } class B { static shared = 2; y = 0; } class C extends mix(A, B) { z = true; }
declare const Base: { new (): { a: 1 }; s: number } & { new (): { b: 1 }; s: string }; class C extends Base { static s = 1; } // wording: a type written in place is shown without its constructor
declare const Base: { new (): { a: 1 }; s: number } & { new (): { b: 1 }; s: string }; class C extends Base { }
declare const Base: { new (): { a: 1 }; s: number } & { new (): { b: 1 }; s: 1 }; class C extends Base { }
type Ctor<T> = abstract new (...args: any[]) => T; function make<B extends Ctor<any>, F>(f: (base: B) => F): (base?: B) => F { return (base?: B) => f(base!); } const M = make(<B extends Ctor<any>>(base: B) => { abstract class Mixin extends base { foo(foo: Applied): Applied | boolean { return true; } } return Mixin; }); class Applied extends M() {}
type Ctor<T> = abstract new (...args: any[]) => T; const M = <B extends Ctor<any>>(base: B) => { abstract class Mixin extends base { foo(foo: Applied): Applied | boolean { return true; } } return Mixin; }; declare const Root: Ctor<any>; class Applied extends M(Root) {}
type Ctor<T> = abstract new (...args: any[]) => T; declare function make<B extends Ctor<any>, F>(f: (base: B) => F): (base?: B) => F; const M1 = make(<B extends Ctor<any>>(base: B) => { abstract class Mixin extends base { foo(foo: Applied, extra: boolean): Applied | boolean { return extra } } return Mixin; }); const M2 = make(<B extends Ctor<any>>(base: B) => { abstract class Mixin2 extends base { bar(foo: Applied, extra: boolean): Applied | boolean { return extra } } return Mixin2; }); class Applied extends M2(M1()) {} // wording: what a mixin gives is shown with its constructor
type Ctor<T> = abstract new (...args: any[]) => T; declare function make<B extends Ctor<any>, F>(f: (base: B) => F): (base?: B) => F; const M1 = make(<B extends Ctor<any>>(base: B) => { abstract class Mixin extends base { foo(): number { return 1 } } return Mixin; }); const M2 = make(<B extends Ctor<any>>(base: B) => { abstract class Mixin2 extends base { bar(): number { return 1 } } return Mixin2; }); class Applied extends M2(M1()) {} // wording: what a mixin gives is shown with its constructor
type Ctor<T> = new (...args: any[]) => T; const M1 = <B extends Ctor<{}>>(base: B) => { class Mixin extends base { foo(): number { return 1 } } return Mixin; }; const M2 = <B extends Ctor<{}>>(base: B) => { class Mixin2 extends base { bar(): number { return 1 } } return Mixin2; }; class Root {} class Applied extends M2(M1(Root)) {}
declare const Base: { new (): { a: 1 }; prototype: { b: 1 } }; class C extends Base {} // wording: a type written in place is shown without its constructor
declare const Base: { new (): { a: 1 }; prototype: { a: number } }; class C extends Base { static x = 1 }
declare function mix<T, U>(a: T, b: U): T & U; class A { static s = 1; x = ""; } class B { y = 0; } class C extends mix(A, B) { static s = "a"; } // wording: the lines under the message
declare function mix<T, U>(a: T, b: U): T & U; class A { x = ""; } class B { x = ""; } class C extends mix(A, B) { }
declare function mix<T, U>(a: T, b: U): T & U; class A { private x = ""; } class B { private x = ""; } class C extends mix(A, B) { }
declare function mix<T, U>(a: T, b: U): T & U; class A<T> { x!: T; } class B { y = 0; } class C<T> extends mix(A, B)<T> { z!: T; }
declare function mix<T, U>(a: T, b: U): T & U; class A { protected x = ""; } class B { protected x = ""; } class C extends mix(A, B) { }
declare function mix<T, U>(a: T, b: U): T & U; class A { #x = ""; y = 1; } class B { #x = ""; y = 1; } class C extends mix(A, B) { }
class A { private x = 1; } class B { private x = 1; } declare let a: A; declare let b: B; const f = <T>(g: (v: T) => T) => g; type Same<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false; const s: Same<A, B> = true; const t: Same<A, A> = true;
class A { x = 1; } class B { x = 1; } type Same<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false; const s: Same<A, B> = true; const t: Same<A, A> = false;
