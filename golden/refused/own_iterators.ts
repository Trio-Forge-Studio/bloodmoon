class It { next() { return { value: "", done: false }; } [Symbol.iterator]() { return this; } } class Foo {} class FooIt { next() { return { value: new Foo(), done: false }; } [Symbol.iterator]() { return this; } }
// ---
for (const s of new It()) print(s);
const x = [...new It()]; print(x);
const [a, b] = new It(); print(a, b);
class G { *[Symbol.iterator]() { yield 1; } } for (const s of new G()) print(s + 1);
const o = { *[Symbol.iterator]() { yield 1; } }; for (const s of o) print(s + 1);
const o = { [Symbol.iterator]() { return { next() { return { value: 1, done: false }; } }; } }; for (const s of o) print(s + 1);
class N { next() { return { value: 1, done: false }; } } for (const s of new N()) print(s);
class N { [Symbol.iterator]() { return this; } } for (const s of new N()) print(s);
class N { next() { return 1; } [Symbol.iterator]() { return this; } } for (const s of new N()) print(s);
class N { next() { return { done: false }; } [Symbol.iterator]() { return this; } } for (const s of new N()) print(s);
class N { next() { return { value: 1 }; } [Symbol.iterator]() { return this; } } for (const s of new N()) print(s);
class N { next(): IteratorResult<number> { return { value: 1, done: false }; } [Symbol.iterator](): Iterator<number> { return this; } } for (const s of new N()) print(s);
class N { next(): any { return 1; } [Symbol.iterator]() { return this; } } for (const s of new N()) print(s);
const y: Iterable<string> = new It();
const y: Iterable<number> = new It();
const y: IterableIterator<string> = new It(); // wording: what leads back to itself is told of once
declare function f<T>(x: Iterable<T>): T; const y: string = f(new It());
declare function f<T>(x: Iterable<T>): T; const y: number = f(new It());
let [x] = new It(); x = 1;
function* g() { yield* new It(); } for (const x of g()) print(x);
const m = new Map([["a", new It()]]); print(m);
const s = new Set(new It()); print(s);
declare const y: It | string[]; for (const s of y) print(s);
declare const y: { [Symbol.iterator]?(): Iterator<number> }; for (const s of y) print(s);
declare const y: { [Symbol.iterator]: number }; for (const s of y) print(s);
declare const y: { [Symbol.iterator](n: number): Iterator<number> }; for (const s of y) print(s);
declare const y: { [Symbol.iterator](): { next(): { value: string } } }; for (const s of y) print(s);
declare const y: { [Symbol.iterator](): { next(): { done: true; value: string } } }; for (const s of y) print(s);
declare const y: { [Symbol.iterator](): { next(): { done: true; value: string } | { done: false; value: number } } }; for (const s of y) print(s + 1);
declare const y: { [Symbol.iterator](): { next(x: number): { value: string } } }; for (const s of y) print(s);
declare const y: { [Symbol.iterator](): {} }; for (const s of y) print(s);
function f(...a: string[]) {} f(...new It());
class X extends It {} for (const s of new X()) print(s);
declare const y: It & { a: 1 }; for (const s of y) print(s);
interface J extends Iterable<string> {} declare const y: J; for (const s of y) print(s);
class P implements Iterable<number> { *[Symbol.iterator](): Generator<number> { yield 1; } } for (const s of new P()) print(s + 1);
class P implements Iterable<number> { [Symbol.iterator](): Iterator<number> { throw 1; } } for (const s of new P()) print(s + 1);
class P implements Iterable<string> { *[Symbol.iterator]() { yield 1; } }
for (const s of { a: 1 }) print(s);
for (const s of 1) print(s);
