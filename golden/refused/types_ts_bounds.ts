// What an `infer` parameter is bounded by where nothing is written, and what is left of an
// intersection with `null`, from TypeScript's own tests.
// ---
type T<A extends A[], B extends A> = { x: A }; export type One<Q> = Q extends T<infer X, infer X> ? T<X, X> : never; const wrong: number = "";
// ---
type T<A extends string, B extends A> = { x: A; y: B }; export type One<Q> = Q extends T<infer X, infer X> ? T<X, X> : never; export type Two<Q> = Q extends T<infer X, infer Y> ? T<Y, X> : never;
// ---
type T<A, B extends A> = { x: A; y: B }; type Text<S extends string> = { s: S }; export type One<Q> = Q extends T<infer X, infer X> ? Text<X> : never;
// ---
export function f<T>(obj: T) { if (typeof obj === "object") { for (const k in obj) { print(k); } } }
// ---
declare function solid(o: object): void; export function f<T>(obj: T) { if (typeof obj === "object") { solid(obj!); solid(obj); } }
// ---
declare const x: ({ a: 1 } & null) | string; export const y: string = x!; export function f<T>(o: (T & undefined) | number) { const n: number = o!; const m: number = o; return [n, m]; }
