// Classes whose constructor gives back the class itself, or what extends it, and those that only hold it.
export {};
// ---
declare const M: new <S>() => S & { z: 1 }; class D extends M<D> { }
declare const M: new <S>() => S & { z: 1 }; class D extends M<D> { y = 1 } new D();
declare const M: new <S>() => { z: 1 } & S; class D extends M<D> { y = 1 } new D().z;
declare const M: new () => D & { z: 1 }; class D extends M { y = 1 } new D().z;
declare const M: new () => D; class D extends M { y = 1 } new D().z;
declare const M: new () => E & { z: 1 }; class D extends M { y = 1 } class E extends D { } new D().z;
declare const M: new () => E; class D extends M { y = 1 } class E extends D { } new D().z;
declare const M: new () => I; interface I extends D { } class D extends M { y = 1 } new D().z;
declare const M: new () => I & { z: 1 }; interface I extends D { } class D extends M { y = 1 } new D().z;
declare function mix<T extends new (...a: any[]) => object>(b: T): T & (new () => D); class A { a = 1 } class D extends mix(A) { y = 1 } new D().z; // differs: that the constructors of an intersection make different types is said first
declare function mix<T>(): new () => T & { z: 1 }; class D extends mix<D>() { y = 1 } new D().z;
declare function mix<T>(): new () => Partial<T>; class D extends mix<D>() { y = 1 } new D().z;
declare function mix<T>(): new () => Pick<T, keyof T>; class D extends mix<D>() { y = 1 } new D().z; // differs: that `Pick` asks for the keys of the class it is a base of is not said, but `z` is missed
declare const M: new <S>() => S & { z: 1 }; class D<T> extends M<D<T>> { y!: T } new D<string>().z;
declare const M: new <S>() => S & { z: 1 }; class D<T> extends M<D<D<T>>> { y!: T } new D<string>().z;
declare const M: new <S>() => S; class D<T> extends M<D<D<T>>> { y!: T } new D<string>().z;
declare const M: { new <S>(): S & { z: 1 }; prototype: D }; class D extends M<D> { static s = 1; } D.s; D.prototype;
declare const M: new <S>() => S & { z: 1 }; class E extends M<D> { e = 1 } class D extends M<E> { d = 1 } new D().z; new E().z;
declare const M: new <S>() => S & { z: 1 }; abstract class D extends M<D> { abstract y: number } class F extends D { } new F().z;
declare const M: new <S>() => S & { z: 1 }; const D = class E extends M<E> { y = 1 }; new D().z;
class D { } interface D extends E { } class E extends D { } new D(); new E();
class D { y = 1 } interface D extends Both { } type Both = D & { z: 1 }; new D().z;
interface I extends D { } declare const M: new () => I; class D extends M { y = 1 } declare const i: I; i.y; i.z;
interface I extends D { i: 1 } declare const M: new () => I & { z: 1 }; class D extends M { y = 1 } declare const i: I; i.i; i.y; i.z; i.q;
interface I<T> extends D<T> { i: T } declare const M: new <T>() => I<T>; class D<T> extends M<T> { y!: T } declare const i: I<string>; i.i; i.y; i.q;
declare const M: new <T>() => I<T>; class D<T> extends M<T> { y!: T } interface I<T> extends D<T> { i: T } declare const i: I<string>; i.i; i.y; i.q;
interface J extends I { } interface I extends D { } declare const M: new () => J; class D extends M { y = 1 } declare const j: J; j.y; j.q;
declare const M: new () => J; class D extends M { y = 1 } interface J extends I { } interface I extends D { } declare const j: J; j.y; j.q;
declare const M: new () => F; class D extends M { d = 1 } class E extends D { e = 1 } class F extends E { f = 1 } new D().q; new E().q; new F().q;
class F extends E { f = 1 } class E extends D { e = 1 } declare const M: new () => F; class D extends M { d = 1 } new D().q; new E().q; new F().q;
declare const M: new <S>() => S & { z: 1 }; class A extends M<B> { a = 1 } class B extends M<C> { b = 1 } class C extends M<A> { c = 1 } new A().q; new B().q; new C().q;
declare const M: new <S>() => S & { z: 1 }; class A { a = 1 } class B extends M<A> { b = 1 } class C extends M<B & C> { c = 1 } new B().a; new B().z; new C().a; new C().q;
declare const M: new <S>() => S; interface D { i: 1 } class D extends M<D> { y = 1 } new D().i; new D().y; new D().q;
declare const M: new () => E; interface E extends D { } class E { e = 1 } class D extends M { d = 1 } new D().q; new E().d; new E().q;
declare const M: new () => { me(): D; list: D[] }; class D extends M { y = 1 } const n: string = new D().me().list[0].y;
declare const M: new <S>() => { inner: S & { z: 1 } }; class D extends M<D> { y = 1 } const n: string = new D().inner.inner.y; new D().inner.z; new D().z;
interface Holds<T> { of: T } interface I extends Holds<D> { } declare const M: new () => I & { z: 1 }; class D extends M { y = 1 } const n: string = new D().of.of.y; new D().q;
class A { a = 1; b = 2 } declare const M: new <S>() => Pick<S, "a" & keyof S> & { z: 1 }; class D extends M<A> { y = 1 } new D().a; new D().b;
