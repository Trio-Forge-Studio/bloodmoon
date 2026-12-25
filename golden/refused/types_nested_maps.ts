// ---
type Id<T> = { [K in keyof T]: Id<T[K]> };⏎declare const a: Id<{ x: { y: { z: { a: { b: { c: number } } } } } }>;⏎const b: Id<{ x: { y: { z: { a: { b: { c: string } } } } } }> = a;
type Id<T> = { [K in keyof T]: Id<Id<T[K]>> };⏎declare const a: Id<{ x: { y: { z: { a: { b: { c: number } } } } } }>;⏎const b: Id<{ x: { y: { z: { a: { b: { c: string } } } } } }> = a;
type Deep<T> = { [K in keyof T]-?: Deep<T[K]> };⏎type A = { a?: { b: { c: 1 | { d: 2000 } } } };⏎type B = { a?: { b: { c: { d: { e: { f: { g: 2 } } } }; x: 1000 } } };⏎type Test = [Deep<A>, Deep<B>] extends [Deep<B>, Deep<A>] ? true : false;⏎const test: Test = true;
type Deep<T> = { readonly [K in keyof T]?: Deep<T[K]> };⏎interface S { a: { b: { c: { d: { e: number } } } } }⏎interface R { a: { b: { c: { d: { e: string } } } } }⏎declare const a: Deep<S>;⏎const b: Deep<R> = a;
type Nested<K extends string, V> = K extends `${infer A}.${infer B}` ? { [P in A]: Nested<B, V> } : Record<K, V>;⏎declare const a: Nested<"x.y.z.a.b.c", number>;⏎const b: Nested<"x.y.z.a.b.c", string> = a;
type List<T> = { [K in keyof T]: { next: List<T> } };⏎declare const a: List<{ x: number }>;⏎const b: List<{ x: string }> = a; print(b);
