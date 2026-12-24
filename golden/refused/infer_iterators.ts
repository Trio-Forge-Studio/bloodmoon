// Iterators of their own, generic functions passed on, and generic methods compared.
// ---
class A { *[Symbol.iterator]() { yield 1; } } for (const x of new A()) { const y: string = x; }
// ---
interface A { [Symbol.iterator](): { next(): { done: boolean; value: number } } } declare const a: A; for (const x of a) { const y: string = x; }
// ---
declare const a: { [Symbol.iterator](): Iterator<string, void, undefined> }; const [b] = a; const c: number = b;
// ---
function f<A, B, C>(g: (a: A) => B, h: (b: B) => C): (a: A) => C { return (a) => h(g(a)); } const k = f(<T>(x: T) => [x], <T>(x: T) => [x]); const z: string = k(1);
// ---
function p<A extends [unknown, ...unknown[]]>(...a: A): A { return a; } const q: [string, number] = p(1, "a");
// ---
interface P<T> { map<V>(f: (t: T) => V): P<V>; or(): T; } class M<T> { map<U>() { return new M<U>(); } or(): T { return undefined!; } } const p: P<string> = new M<number>();
// ---
declare function r<P extends string>(c: string): P | undefined; declare const cs: string[]; const a: number = cs.map((c) => r(c)!); const b: number = cs.map((c) => r(c));
