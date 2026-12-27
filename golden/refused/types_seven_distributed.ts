// What stands inside `A extends string ? X : Y` is one member of `A` since TypeScript 7.1, which nothing outside of it is
// known to fit (TS5113 under TS2344). 5.9.3 takes these. What is declared inside goes by that member too, and fits.
// `X extends A ? A extends string ? Want<A, X> : 1 : 2` is refused by TypeScript 7.1 and still taken here.
type Rev<T extends C, C> = [T, C];
type Want<X, Y extends X> = [X, Y];
class C<X, Y extends X> { a!: X; b!: Y; }
// ---
type Two<A, B extends A> = A extends string ? Want<A, B> : never; // missed: as TypeScript 7.1 judges it
type Dflt<A, B extends A = A> = A extends string ? Want<A, B> : never; // missed: as TypeScript 7.1 judges it
type Aft<A, B extends A> = A extends [Want<A, B>] ? 1 : 2; // missed: as TypeScript 7.1 judges it
type Chk<A, B extends A> = Want<A, B> extends 1 ? A : B;
type Out<A, B extends A> = Want<A, B> extends 1 ? A extends 1 ? Want<A, B> : 1 : 2; // missed: as TypeScript 7.1 judges it
type Dist<T, K extends keyof T> = T extends unknown ? Pick<T, K> : never;
type Om<T, K extends keyof T> = T extends unknown ? { [P in K]: T[P] } & T[K] : never;
type Uni<T, U extends T = T> = T extends unknown ? [U] extends [T] ? 1 : 2 : 3;
type Paren<A, B extends A> = (A) extends string ? Want<A, B> : never;
type Tup<A, B extends A> = [A] extends [string] ? Want<A, B> : never;
type Lit<A extends string, B extends A> = A extends "a" ? Want<A, B> : Want<B, A>; // differs: as TypeScript 7.1 judges it
type Same<A> = A extends string ? Want<A, A> : Want<A, never>;
type Arr<A, B extends A[]> = A extends string ? Want<A[], B> : never; // missed: as TypeScript 7.1 judges it
type Obj<A, B extends A> = A extends string ? Want<{ a: A }, { a: B }> : never; // missed: as TypeScript 7.1 judges it
type Fn<A, B extends A> = A extends string ? { m(x: Want<A, B>): void } : never; // missed: as TypeScript 7.1 judges it
type Rec<A extends string, B extends Record<A, 1>> = A extends string ? Want<Record<A, 1>, B> : never;
type Inf<T, B extends T> = T extends (infer U)[] ? U extends string ? Want<U, "a"> : Want<T, B> : 1; // differs: as TypeScript 7.1 judges it
type Key<T, K extends keyof T, J extends K> = K extends string ? Want<K, J> : Want<T[K], T[J]>; // missed: as TypeScript 7.1 judges it
function f<A, B extends A>() { type In = A extends string ? Want<A, B> : 1; let x: A extends string ? Want<A, B> : 1; } // missed: as TypeScript 7.1 judges it
type Cl<A, B extends A> = A extends string ? C<A, B> : never; // missed: as TypeScript 7.1 judges it
type Deep<A, B extends A, D extends B> = A extends string ? Want<A, D> : never; // missed: as TypeScript 7.1 judges it
type Mid<A, B extends A, D extends B> = B extends string ? Want<A, D> | Want<B, D> : never; // missed: as TypeScript 7.1 judges it
type Con<A> = A extends Rev<infer X, A> ? X : never;
type Con2<A> = A extends Rev<infer X, A> ? Want<A, X> : never;
type InfB<A> = A extends [infer X extends A] ? Want<A, X> : never;
type InfN<A> = A extends [infer X extends A, infer Y extends A] ? Want<A, X> | Want<A, Y> : never;
type Gen<A> = A extends string ? <B extends A>(x: Want<A, B>) => void : never;
type Gen2<A> = A extends string ? <B extends A, D extends B>(x: Want<A, D>) => Want<B, D> : never;
type Met<A> = A extends string ? { m<B extends A>(x: Want<A, B>): void } : never;
type Map1<A> = A extends string ? { [P in A]: Want<A, P> } : never;
type Map2<T, K extends keyof T> = K extends string ? { [P in K]: Want<K, P> | Want<T[K], T[P]> } : never;
type Arrb<A> = A extends string ? <B extends A[]>(x: Want<A[], B>) => void : never;
type Obb<A> = A extends string ? <B extends { a: A }>(x: Want<{ a: A }, B>, y: Want<A, B["a"]>) => void : never;
type OutG<A, Z extends A> = A extends string ? <B extends A>(x: Want<A, Z>, y: Want<A, B>) => void : never; // missed: as TypeScript 7.1 judges it
type OutB<A> = <B extends A>(x: A extends string ? Want<A, B> : 1) => void; // missed: as TypeScript 7.1 judges it
type Two2<A> = A extends string ? <B extends A>(x: B extends "a" ? Want<A, B> | Want<B, B> : 1) => void : never;
type Two3<A> = A extends string ? <B extends A, D extends B>(x: B extends "a" ? Want<A, D> : Want<B, D>) => void : never; // missed: as TypeScript 7.1 judges it
type InfT<A> = A extends (infer X)[] ? X extends A ? Want<A, X> : 1 : 2;
type InfT3<A, X> = A extends string ? X extends A ? Want<A, X> : 1 : 2;
type InfT4<A, X> = X extends A ? Want<A, X> : 2;
type SelfK<T> = T extends object ? { [K in keyof T]: Want<keyof T, K> } : never;
type SelfP<T> = T extends object ? { [K in keyof T]: Pick<T, K> } : never;
type Pic<T, K extends keyof T> = K extends keyof T ? Pick<T, K> : never;
type Ex<T, K extends keyof T> = T extends object ? Pick<T, Exclude<keyof T, K>> : never;
type Ov<T, K extends keyof T> = T extends object ? Omit<T, K> & Record<K, T[K]> : never;
type Self<A> = A extends string ? <B extends [A, B][]>(x: Want<[A, B][], B>) => void : never;
type Late<A> = A extends string ? <D extends B, B extends A>(x: Want<A, D>) => void : never;
