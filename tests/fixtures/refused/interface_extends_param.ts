// Interfaces that extend a type parameter of their own, which is bound by them.
export {};
// ---
interface B<S extends B<S>> extends S {} declare const b: B<any>; b.q; // differs: a base that `any` stands for gives every member, which is not so here
interface B<S extends B<S>> extends S { x: 1 } function f<S extends B<S>>(b: B<S>, s: S) { b.x; s.x; b.y; } // unanswered: TypeScript 7.1.2 ends here without a word
interface B<S extends C<S>> extends S { x: 1 } interface C<S extends C<S>> extends B<S> { y: 2 } declare const c: C<never>; c.x; c.y; c.z; // unanswered: TypeScript 7.1.2 ends here without a word
interface B<S extends { a: 1 }> extends S { x: 1 } declare const b: B<{ a: 1; c: 2 }>; b.x; b.a; b.c; // differs: as TypeScript 7.1 judges it
interface B<S extends { a: B<S> }> extends S { x: 1 } declare const b: B<never>; b.x; b.a; // differs: as TypeScript 7.1 judges it
interface B<T, S extends T> extends S { x: 1 } declare const b: B<{ a: 1 }, { a: 1; c: 2 }>; b.x; b.a; b.c;
interface B<S extends B<S> & { a: 1 }> extends S { x: 1 } function f<S extends B<S> & { a: 1 }>(b: B<S>) { b.x; b.a; } // unanswered: TypeScript 7.1.2 ends here without a word
interface A<S extends B<S>> extends S {} interface B<S extends A<S>> extends S {} declare const a: A<never>; a.q; // unanswered: TypeScript 7.1.2 ends here without a word
interface A<S extends B<S>> extends S { x: 1 } interface B<S extends A<S>> extends S { y: 2 } function f<S extends A<S> & B<S>>(a: A<S>, b: B<S>) { a.x; b.y; a.y; b.x; } // unanswered: TypeScript 7.1.2 ends here without a word
interface A<S extends B<S>> extends S { x: 1 } interface B<S extends A<S>> { y: S } declare const a: A<never>; a.x; a.y; // unanswered: TypeScript 7.1.2 ends here without a word
interface B<S extends B<S> = any> extends S { x: 1 } declare const b: B; b.x; // unanswered: TypeScript 7.1.2 ends here without a word
interface B<S extends B<S> = never> extends S { x: 1 } declare const b: B; b.x; b.y; // unanswered: TypeScript 7.1.2 ends here without a word
interface B<S extends B = any> extends S { x: 1 } declare const b: B; b.x; // differs: as TypeScript 7.1 judges it
interface B<S = B<unknown>> extends S { x: 1 } declare const b: B; b.x;
interface A { x: number } interface C<S extends A> extends S {} declare const c: C<{ x: 1; y: 2 }>; c.x; c.y; c.z; // differs: as TypeScript 7.1 judges it
interface A { x: number } interface C<S extends A> extends S {} declare const c: C<A>; const n: number = c.x; const s: string = c.x; // differs: as TypeScript 7.1 judges it
interface A { x: number } interface C<S extends A> extends S {} function f<S extends A>(c: C<S>) { c.x; c.z; } // differs: as TypeScript 7.1 judges it
interface A { x: number } interface C<S extends A = A> extends S { y: 1 } declare const c: C; c.x; c.y; c.z; // differs: as TypeScript 7.1 judges it
interface A { x: number } interface C<S extends A> extends S { x: 1 } declare const c: C<A>; const one: 1 = c.x; // differs: as TypeScript 7.1 judges it
interface A<T> { x: T } interface C<S extends A<S>> extends A<S> {} interface D extends C<D> { y: 1 } declare const d: D; d.x.x.y; d.z;
interface A<T> { x: T } interface C<S extends C<S>> extends A<S> {} interface D extends C<D> { y: 1 } declare const d: D; d.x.x.y;
interface C<S extends C<S>> { self: S } interface D extends C<D> { y: 1 } declare const d: D; d.self.self.y;
type P<S extends B<S>> = S; interface B<S extends B<S>> extends P<S> { x: 1 } // unanswered: TypeScript 7.1.2 ends here without a word
interface B<S extends B<S>> extends Partial<S> { x?: 1 }
interface B<S extends B<S>> extends Array<S> {} declare const b: B<never>; b.size();
class K<S extends K<S>> { a!: S } interface B<S extends B<S>> extends K<S> { }
