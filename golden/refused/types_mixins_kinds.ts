// What a class overrides when its base is put together of several, and a mixin whose class leads back to it.
declare function mix<T, U>(a: T, b: U): T & U; type Ctor<T = {}> = new (...args: any[]) => T; interface HasN { n: string }
declare class Get { constructor(...args: any[]); get n(): string } declare class Set { constructor(...args: any[]); set n(v: string) }
declare class Both { constructor(...args: any[]); get n(): string; set n(v: string) } declare class Field { constructor(...args: any[]); n: string }
declare class Way { constructor(...args: any[]); n(): string } declare class Call { constructor(...args: any[]); n: () => string }
declare class Doc<P> { p: P; } declare function any<B extends Ctor>(b: B): any; declare function same<B extends Ctor>(b: B): B; declare function loose<B>(b: B): new () => { b: B };
// ---
class D extends mix(Get, Set) { get n() { return ""; } }
class D extends mix(Set, Get) { n = ""; }
class D extends mix(Get, Set) { n!: string; }
class D extends mix(Get, Set) { n() { return ""; } }
class D extends mix(Get, Get) { n = ""; }
class D extends mix(Both, Get) { get n() { return ""; } }
class D extends mix(Get, Field) { n = ""; }
class D extends mix(Field, Get) { get n() { return ""; } }
class D extends mix(Field, Field) { n!: string }
declare const T: Ctor<HasN>; class D extends mix(Get, T) { n = "" }
class M extends mix(Get, Set) {} class D extends M { get n() { return ""; } }
class M extends mix(Get, Set) {} class D extends M { n = ""; }
declare class Same { constructor(...args: any[]); n(): string } class D extends mix(Way, Same) { get n() { return () => ""; } }
declare class Same { constructor(...args: any[]); n(): string } class D extends mix(Way, Same) { n!: () => string; }
declare class Same { constructor(...args: any[]); n(): string } class D extends mix(Way, Same) { n() { return "a"; } }
class D extends mix(Way, Call) { n() { return ""; } }
function m<T extends Ctor>(B: T) { return class extends B { get n() { return ""; } }; } class B { set n(v: string) {} } class D extends m(B) { get n() { return ""; } } // wording: we name the class of a function otherwise
declare class A extends Doc<typeof I> {} declare class I extends any(A) {}
declare class I extends any(A) {} declare class A extends Doc<typeof I> {}
declare class A extends Doc<typeof I> {} declare class I extends same(A) {}
declare class A extends Doc<typeof I> {} declare class I extends loose(A) {}
declare class A extends Doc<I> {} declare class I extends same(A) {}
declare class A<T> extends Doc<typeof I> { t: T } declare class I extends any(A) {} // differs: we also ask what a generic class extends while that is worked out
declare class A extends Doc<InstanceType<typeof I>> {} declare class I extends same(A) {}
declare class A extends Doc<InstanceType<typeof A>> {} declare const x: A; const y: 1 = x.p;
declare class A extends Doc<ConstructorParameters<typeof A>> {}
declare class A extends Doc<typeof I> { constructor(x: number); } declare class I extends same(A) {} new I(1); new I("a"); // differs: TypeScript asks what a class with a constructor of its own extends when it compares it
declare class A extends Doc<typeof I> {} const c: Ctor = A; declare class I extends any(A) {}
declare class A extends any(A) {} // differs: TypeScript also says TS2310, for the comparison with `{}`
