// `NoInfer<T>` in a union is a kind of its own: it stands behind objects, functions and `keyof`, and before what is read of a type parameter.
export {};
// ---
function f<T>(a: NoInfer<T> | { a: 1 } | T) { const x: 1 = a; }
function f<T extends { x: 1 }>(a: NoInfer<T> | T["x"] | keyof T | string[] | (() => void)) { const x: 1 = a; } // wording: TypeScript shows what bounds `NoInfer<T>` where another member of the union makes it look at the bounds
function f<T, U>(a: NoInfer<U> | U | NoInfer<T> | T) { const x: 1 = a; }
type Case<V, C, R> = C | ((value: V) => C | NoInfer<R>) | NoInfer<R>; function f<V, C, R>(a: Case<V, C, R>, b: { it: Case<V, C, never> }) { const x: 1 = a; const y: 1 = b.it; }
function f<T extends string>(a: Uppercase<T> | NoInfer<T> | `a${T}` | T | 5) { const x: 1 = a; }
function f<T>(a: NoInfer<T[]> | T[] | NoInfer<{ a: T }> | { b: T }) { const x: 1 = a; }
type NoInfer2<T> = { b: T }; function f<T>(a: NoInfer2<T> | { a: 1 } | T) { const x: 1 = a; }
function f<T, U extends T>(a: NoInfer<T> | (T extends 1 ? 2 : 3) | (NoInfer<U> & { a: 1 })) { const x: 1 = a; } // wording: TypeScript shows what bounds `NoInfer<T>` where another member of the union makes it look at the bounds
