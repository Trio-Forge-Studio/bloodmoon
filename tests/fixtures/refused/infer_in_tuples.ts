// What `infer` and a call find in a tuple that stands in an object in another tuple. Everything is used before it
// is declared, as where a package declares it: then the types inside are made after those around them.
export {};
// ---
const a: "a" = undefined! as M<V<1>>; type V<X, Y = X, Z = X> = Vector3 & { readonly _v?: [X, Y, Z] }; type M<T> = ["_v", T] extends [keyof T, { readonly _v?: [infer X, infer Y, infer Z] }] ? [X, Y, Z] : 0;
const a: "a" = undefined! as M<V<1, 2>>; type V<X, Y> = { x: 1 } & { _v?: [X, Y] }; type M<T> = ["_v", T] extends [keyof T, { _v?: [infer X, infer Y] }] ? [X, Y] : 0;
const a: "a" = undefined! as M<V<1>>; type V<X> = { x: 1 } & { _v?: [X] }; type M<T> = [T] extends [{ _v?: [infer X] }] ? [X] : 0;
const a: "a" = undefined! as M<V<1, 2>>; type V<X, Y> = { v: [X, Y] }; type M<T> = [T] extends [{ v: [infer X, infer Y] }] ? [X, Y] : 0;
const a: "a" = undefined! as M<V<1, 2>>; type V<X, Y> = { v: [X, Y] }; type M<T> = [T, 1] extends [{ v: [infer X, infer Y] }, 1] ? [X, Y] : 0;
const a: "a" = undefined! as M<V<1, 2>>; type V<X, Y> = { v: [X, Y] }; type M<T> = T extends { v: [infer X, infer Y] } ? [X, Y] : 0;
const a: "a" = undefined! as M<V<1, 2>>; interface V<X, Y> { v: [X, Y] } type M<T> = [T] extends [{ v: [infer X, infer Y] }] ? [X, Y] : 0;
const a: "a" = undefined! as M<V<1, 2>>; interface V<X, Y> { v: [X, Y] } type M<T> = [T, 1] extends [{ v: [infer X, infer Y] }, 1] ? [X, Y] : 0;
const a: "a" = undefined! as M<V<1, 2>>; interface V<X, Y> { v: [X, { w: [Y, X, 3] }] } type M<T> = [T] extends [{ v: [infer X, { w: [infer Y, infer Z, infer W] }] }] ? [X, Y, Z, W] : 0;
const a: "a" = undefined! as M<V<1, 2>>; interface V<X, Y> { v: [X, { v: [Y, { v: [X, Y] }] }] } type M<T> = [T, 0] extends [{ v: [infer X, { v: [infer Y, { v: [infer Z, infer W] }] }] }, 0] ? [X, Y, Z, W] : 0;
const a: "a" = undefined! as M<V<1, 2>>; interface V<X, Y> { v: readonly [X, Y] } type M<T> = readonly [T, 1] extends readonly [{ v: readonly [infer X, infer Y] }, 1] ? [X, Y] : 0;
const a: "a" = undefined! as M<V<1, 2>>; interface V<X, Y> { v: [x: X, y?: Y] } type M<T> = [T, 1?] extends [{ v: [infer X, (infer Y)?] }, 1?] ? [X, Y] : 0;
const a: "a" = undefined! as M<V<1, 2>>; interface V<X, Y> { v: [X, ...Y[]] } type M<T> = [T, ...1[]] extends [{ v: [infer X, ...(infer Y)[]] }, ...1[]] ? [X, Y] : 0;
const a: "a" = undefined! as M<D>["p"]; interface D { p: V<1> } interface V<X> { v: [X, X, X] } type M<T> = [T] extends [{ v: [infer X, infer Y, infer Z] }] ? [X, Y, Z] : { [K in keyof T]: M<T[K]> };
const a: "a" = undefined! as M<D>; interface D { p: V<i16>; l: L<{ q: V<i16> }, 9> } type i16 = number & { readonly _i16?: never }; type V<X> = Vector3 & { readonly _v?: [X, X, X] }; type L<T, N> = T[] & { readonly _l?: [T, N] }; type M<T> = unknown extends T ? "lost" : [T] extends [{ readonly _i16?: never }] ? "i16" : ["_v", T] extends [keyof T, { readonly _v?: [infer X, infer Y, infer Z] }] ? [M<X>, M<Y>, M<Z>] : ["_l", T] extends [keyof T, { readonly _l?: [infer V, infer N] }] ? ["list", M<V>, N] : { [K in keyof T]: M<T[K]> };
const a: "a" = f(v); declare const v: [V<1, 2>]; declare function f<X, Y>(x: [{ v: [X, Y] }]): [X, Y]; interface V<X, Y> { v: [X, Y] }
const a: "a" = f(v); declare const v: [V<1, 2>, 0]; declare function f<X, Y>(x: [{ v: [X, Y] }, 0]): [X, Y]; interface V<X, Y> { v: [X, Y] }
const a: "a" = f(v); declare const v: V; declare function f<X, Y>(x: { v: [{ w: [X, Y] }, 1] }): [X, Y]; interface W { w: [2, 3] } interface V { v: [W, 1] }
const a: "a" = f(v); declare const v: P<P<1>>; declare function f<X>(x: P<P<X>>): X; type P<T> = [{ p: [T, T] }, 0];
const a: "a" = f(v); declare const v: P<P<P<1>>>; declare function f<X>(x: P<P<P<X>>>): X; type P<T> = { p: [T, T] };
