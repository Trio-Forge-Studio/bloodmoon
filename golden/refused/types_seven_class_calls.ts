// A class whose type arguments lead to a call that another class extends, and that call back to the class: TypeScript begins
// anew in the call, so nothing of the class is a circle there.
type Ctor<T = {}> = new (...args: any[]) => T; declare class Doc<P> { p: P; } declare class DocX<P> { constructor(x: number); p: P }
declare function any<B extends Ctor>(b: B): any; declare function same<B extends Ctor>(b: B): B; declare function loose<B>(b: B): new () => { b: B };
declare function need<B extends new () => { p: string }>(b: B): any; declare function arg<B extends new (x: string) => {}>(b: B): any;
// ---
declare class A extends Doc<typeof I> {} declare class I extends need(A) {}
declare class A extends DocX<typeof I> {} declare class I extends arg(A) {}
declare class A<T> extends DocX<typeof I> { t: T } declare class I extends arg(A) {}
declare class A<T> extends Doc<typeof I> { t: T; constructor(x: T) } declare class I extends any(A) {}
declare class A<T> extends Doc<typeof I> { t: T; constructor(x: T) } declare class I extends arg(A) {}
declare class A extends Doc<typeof I> { t: 1; constructor(x: number) } declare class I extends arg(A) {}
declare class I extends need(A) {} declare class A extends Doc<typeof I> {}
declare class I extends arg(A) {} declare class A<T> extends DocX<typeof I> { t: T }
declare class A<T> extends Doc<typeof I> { t: T } declare class I extends same(A) {} const i: 9 = I;
declare class A<T> extends Doc<{ i: I }> { t: T } declare class I extends any(A) {}
declare class A<T> extends Doc<typeof I> { t: T } declare class I extends any(A) {} const a: 9 = A; const i: 9 = I; const q: 9 = new A<3>(); const r: 9 = new A<3>().p;
declare class I extends any(A) {} declare class A<T> extends Doc<typeof I> { t: T } const i: 9 = I;
declare class A extends Doc<A> {} declare class B extends Doc<typeof B> {} const a: 9 = new A().p; const b: 9 = new B().p;
