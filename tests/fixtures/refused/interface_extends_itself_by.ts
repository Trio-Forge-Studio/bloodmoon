// Interfaces that extend a type parameter, and what is put in its place leads back to them.
export {};
// ---
interface A { x: number } interface C<S extends A> extends S { x: 1 } interface D extends C<D> { y: 1 } declare const d: D; d.x; d.y; d.z; // unanswered: TypeScript 7.1.2 ends here without a word
interface C<S extends A> extends S { x: 1 } interface D extends C<D> { y: 1 } declare const d: D; d.x; d.y; d.z; // unanswered: TypeScript 7.1.2 ends here without a word
interface A { x: number } interface C<S extends A> extends S { x: 1 } interface D extends C<D> { y: 1 } declare const c: C<D>; c.x; c.z; // unanswered: TypeScript 7.1.2 ends here without a word
interface A { x: number } interface C<S extends A> extends S { x: 1 } interface D extends C<D> { y: 1 } declare const c: C<D>; c.y; // unanswered: TypeScript 7.1.2 ends here without a word
interface C<S extends object> extends S { x: 1 } interface D extends C<D> { y: 1 } declare const d: D; const n: never = d; d.x; d.y; d.z; // unanswered: TypeScript 7.1.2 ends here without a word
interface C<S extends object> extends S { x: 1 } interface D extends C<E> { y: 1 } interface E extends C<D> { z: 1 } declare const d: D; d.x; d.y; d.q; // differs: TypeScript also says that one in the circle lacks a member of another, and still reads that member of it
interface C<S extends object> extends S { x: 1 } interface D extends C<E> { y: 1 } interface E extends C<D> { z: 1 } declare const d: D; d.z; // differs: TypeScript also says that one in the circle lacks a member of another, and still reads that member of it
interface C<S extends object> extends S { x: 1 } interface F { w: 1 } interface E extends C<F> { z: 1 } interface D extends C<E> { y: 1 } declare const d: D; d.x; d.y; d.z; d.w; d.q; // differs: TypeScript 7.1.2 has TS2884 for an interface that extends its parameter
interface C<S extends object> extends S { x: 1 } interface E<T extends object> extends C<T> { z: 1 } interface D extends E<D> { y: 1 } declare const d: D; d.x; d.y; d.z; d.q; // differs: TypeScript also says that one in the circle lacks a member of another, and still reads that member of it
interface C<S extends object = D> extends S { x: 1 } interface D extends C { y: 1 } declare const d: D; d.x; d.y; d.q; // unanswered: TypeScript 7.1.2 ends here without a word
interface C<S extends object, T extends object> extends S { x: 1; t: T } interface F { w: 1 } interface D extends C<F, D> { y: 1 } declare const d: D; d.t.t.t.y; d.w; d.q; // differs: TypeScript 7.1.2 has TS2884 for an interface that extends its parameter
interface C<S extends object> extends S { x: 1 } interface D extends C<D> { y: 1 } class K implements D { x = 1 as const; y = 1 as const; } // unanswered: TypeScript 7.1.2 ends here without a word
interface C<S extends object> extends S { x: 1 } interface D extends C<D> { y: 1 } class K implements D { } // unanswered: TypeScript 7.1.2 ends here without a word
interface C<S extends object> extends S { x: 1 } class D { y = 1 } interface D extends C<D> { } new D().x; new D().y; new D().z; // unanswered: TypeScript 7.1.2 ends here without a word
interface C<S extends object> extends S { x: 1 } interface D<T> extends C<D<T>> { y: T } declare const d: D<string>; const n: number = d.y; d.x; d.q; // unanswered: TypeScript 7.1.2 ends here without a word
type Both<S> = S & { z: 1 }; interface B<S extends B<S>> extends Both<S> { x: 1 } declare const b: B<never>; b.x; b.q; // differs: TypeScript also tells of the circle by the intersection
type Both<S> = S & { z: 1 }; interface C<S extends object> extends Both<S> { x: 1 } interface D extends C<D> { y: 1 } declare const d: D; d.x; d.y; d.z; d.q; // differs: TypeScript also says that one in the circle lacks a member of another, and still reads that member of it
interface C<S extends object> extends S { x: 1 } interface D extends C<{ a: 1 } & D> { y: 1 } declare const d: D; d.x; d.y; d.a; d.q; // differs: TypeScript also says that one in the circle lacks a member of another, and still reads that member of it
interface C<S extends object> extends S { (): 1; [k: string]: unknown } interface D extends C<D> { y: 1 } declare const d: D; const s: string = d(); const t: string = d.y; for (const [k, v] of pairs(d)) { const n: never = v; } // unanswered: TypeScript 7.1.2 ends here without a word
interface C<S extends object> extends S { x: 1 } interface D extends C<D> { y: 1 } declare const d: D; const e: { x: 1; y: 1 } = d; const f: { x: 2 } = d; const g: C<D> = d; const h: D = g; // unanswered: TypeScript 7.1.2 ends here without a word
interface C<S extends object> extends S { x: 1 } interface D extends C<D> { y: 1 } type K = keyof D; const k: K = "q"; const p: Partial<D> = { x: 1, y: 2 }; // unanswered: TypeScript 7.1.2 ends here without a word
interface C<S extends object> extends S { x: S } interface D extends C<D> { y: 1 } declare const d: D; d.x.x.x.y; d.x.x.x.q; // unanswered: TypeScript 7.1.2 ends here without a word
interface C<S extends object> extends S { x: 1 } function f<T extends C<T>>(t: T) { t.x; t.q; } interface D extends C<D> { y: 1 } declare const d: D; f(d); f({ x: 1 }); // unanswered: TypeScript 7.1.2 ends here without a word
declare const M: new <S>() => S; class D extends M<D> { y = 1 } new D().y; new D().q;
interface C<S extends object> extends S { x: 1 } interface D extends C<D | { a: 1 }> { y: 1 } declare const d: D; d.x; d.y; d.z; // unanswered: TypeScript 7.1.2 ends here without a word
interface C<S extends object> extends S { x: 1 } interface D extends C<{ a: 1 } | { a: 2; b: 1 }> { y: 1 } declare const d: D; d.a; d.b; // differs: TypeScript 7.1.2 has TS2884 for an interface that extends its parameter
interface C<S extends object> extends S { x: 1 } interface D extends C<{ a: 1 } | C<D>> { y: 1 } interface E extends D { } declare const d: E; d.x; d.y; d.z; // unanswered: TypeScript 7.1.2 ends here without a word
interface C<S extends object> extends S {} interface D extends C<D> { y: 1 } declare const d: D; d.y; d.z; // unanswered: TypeScript 7.1.2 ends here without a word
interface C<S extends object> extends S {} interface D extends C<E> { y: 1 } interface E extends C<D> { w: 1 } declare const d: D; d.y; d.z; // differs: TypeScript also says that one in the circle lacks a member of another, and still reads that member of it
type M<S> = S & { m: 1 }; interface C<S extends object> extends M<S> {} interface D extends C<D> { y: 1 } declare const d: D; d.y; d.m; d.z; // differs: TypeScript also says that one in the circle lacks a member of another, and still reads that member of it
