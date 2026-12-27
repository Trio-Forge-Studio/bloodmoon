// What stands inside `A extends string ? X : Y` is one member of `A` since TypeScript 7.1, which nothing outside of it is
// known to fit (TS5113 under TS2344). 5.9.3 takes these.
type Want<X, Y extends X> = [X, Y];
class C<X, Y extends X> { a!: X; b!: Y; }
// ---
type Two<A, B extends A> = A extends string ? Want<A, B> : never;
// ---
type Dflt<A, B extends A = A> = A extends string ? Want<A, B> : never;
// ---
type Aft<A, B extends A> = A extends [Want<A, B>] ? 1 : 2;
// ---
type Chk<A, B extends A> = Want<A, B> extends 1 ? A : B;
// ---
type Out<A, B extends A> = Want<A, B> extends 1 ? A extends 1 ? Want<A, B> : 1 : 2;
// ---
type Dist<T, K extends keyof T> = T extends unknown ? Pick<T, K> : never;
// ---
type Om<T, K extends keyof T> = T extends unknown ? { [P in K]: T[P] } & T[K] : never;
// ---
type Uni<T, U extends T = T> = T extends unknown ? [U] extends [T] ? 1 : 2 : 3;
// ---
type Paren<A, B extends A> = (A) extends string ? Want<A, B> : never;
// ---
type Tup<A, B extends A> = [A] extends [string] ? Want<A, B> : never;
// ---
type Lit<A extends string, B extends A> = A extends "a" ? Want<A, B> : Want<B, A>;
// ---
type Same<A> = A extends string ? Want<A, A> : Want<A, never>;
// ---
type Arr<A, B extends A[]> = A extends string ? Want<A[], B> : never;
// ---
type Obj<A, B extends A> = A extends string ? Want<{ a: A }, { a: B }> : never;
// ---
type Fn<A, B extends A> = A extends string ? { m(x: Want<A, B>): void } : never;
// ---
type Rec<A extends string, B extends Record<A, 1>> = A extends string ? Want<Record<A, 1>, B> : never;
// ---
type Inf<T, B extends T> = T extends (infer U)[] ? U extends string ? Want<U, "a"> : Want<T, B> : 1;
// ---
type Key<T, K extends keyof T, J extends K> = K extends string ? Want<K, J> : Want<T[K], T[J]>;
// ---
function f<A, B extends A>() { type In = A extends string ? Want<A, B> : 1; let x: A extends string ? Want<A, B> : 1; }
// ---
type Cl<A, B extends A> = A extends string ? C<A, B> : never;
// ---
type Deep<A, B extends A, D extends B> = A extends string ? Want<A, D> : never;
// ---
type Mid<A, B extends A, D extends B> = B extends string ? Want<A, D> | Want<B, D> : never;
