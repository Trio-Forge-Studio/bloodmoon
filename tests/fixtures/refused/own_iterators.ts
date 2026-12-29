class It { next() { return { value: "", done: false }; } [Symbol.iterator]() { return this; } } class Foo {} class FooIt { next() { return { value: new Foo(), done: false }; } [Symbol.iterator]() { return this; } }
// ---
for (const s of new It()) print(s); // missed: roblox-ts goes over no iterator of one's own
const x = [...new It()]; print(x); // missed: roblox-ts goes over no iterator of one's own
const [a, b] = new It(); print(a, b);
class G { *[Symbol.iterator]() { yield 1; } } for (const s of new G()) print(s + 1); // missed: roblox-ts goes over no iterator of one's own
const o = { *[Symbol.iterator]() { yield 1; } }; for (const s of o) print(s + 1); // missed: roblox-ts goes over no iterator of one's own
const o = { [Symbol.iterator]() { return { next() { return { value: 1, done: false }; } }; } }; for (const s of o) print(s + 1); // missed: roblox-ts goes over no iterator of one's own
class N { next() { return { value: 1, done: false }; } } for (const s of new N()) print(s);
class N { [Symbol.iterator]() { return this; } } for (const s of new N()) print(s);
class N { next() { return 1; } [Symbol.iterator]() { return this; } } for (const s of new N()) print(s);
class N { next() { return { done: false }; } [Symbol.iterator]() { return this; } } for (const s of new N()) print(s);
class N { next() { return { value: 1 }; } [Symbol.iterator]() { return this; } } for (const s of new N()) print(s); // missed: roblox-ts goes over no iterator of one's own
class N { next(): IteratorResult<number> { return { value: 1, done: false }; } [Symbol.iterator](): Iterator<number> { return this; } } for (const s of new N()) print(s); // missed: roblox-ts goes over no iterator of one's own
class N { next(): any { return 1; } [Symbol.iterator]() { return this; } } for (const s of new N()) print(s); // wording: it says that `any` is not supported
const y: Iterable<string> = new It();
const y: Iterable<number> = new It();
const y: IterableIterator<string> = new It();
declare function f<T>(x: Iterable<T>): T; const y: string = f(new It());
declare function f<T>(x: Iterable<T>): T; const y: number = f(new It());
let [x] = new It(); x = 1;
function* g() { yield* new It(); } for (const x of g()) print(x);
const m = new Map([["a", new It()]]); print(m);
const s = new Set(new It()); print(s); // differs: as TypeScript 7.1 judges it
declare const y: It | string[]; for (const s of y) print(s);
declare const y: { [Symbol.iterator]?(): Iterator<number> }; for (const s of y) print(s);
declare const y: { [Symbol.iterator]: number }; for (const s of y) print(s);
declare const y: { [Symbol.iterator](n: number): Iterator<number> }; for (const s of y) print(s);
declare const y: { [Symbol.iterator](): { next(): { value: string } } }; for (const s of y) print(s); // missed: roblox-ts goes over no iterator of one's own
declare const y: { [Symbol.iterator](): { next(): { done: true; value: string } } }; for (const s of y) print(s); // missed: roblox-ts goes over no iterator of one's own
declare const y: { [Symbol.iterator](): { next(): { done: true; value: string } | { done: false; value: number } } }; for (const s of y) print(s + 1); // missed: roblox-ts goes over no iterator of one's own
declare const y: { [Symbol.iterator](): { next(x: number): { value: string } } }; for (const s of y) print(s);
declare const y: { [Symbol.iterator](): {} }; for (const s of y) print(s);
function f(...a: string[]) {} f(...new It()); // missed: roblox-ts goes over no iterator of one's own
class X extends It {} for (const s of new X()) print(s); // missed: roblox-ts goes over no iterator of one's own
declare const y: It & { a: 1 }; for (const s of y) print(s); // missed: roblox-ts goes over no iterator of one's own
interface J extends Iterable<string> {} declare const y: J; for (const s of y) print(s);
class P implements Iterable<number> { *[Symbol.iterator](): Generator<number> { yield 1; } } for (const s of new P()) print(s + 1); // missed: roblox-ts goes over no iterator of one's own
class P implements Iterable<number> { [Symbol.iterator](): Iterator<number> { throw 1; } } for (const s of new P()) print(s + 1); // missed: roblox-ts goes over no iterator of one's own
class P implements Iterable<string> { *[Symbol.iterator]() { yield 1; } }
for (const s of { a: 1 }) print(s);
for (const s of 1) print(s);
interface Dict<V> extends Map<string, V> { label: string } declare const y: Dict<number>; for (const [k] of y) print(k);
interface Dict<V> extends Map<string, V> { label: string } declare const y: Dict<number> & { a: 1 }; print([...y]);
interface Bag<T> extends Iterable<T> { label: string } declare const y: Bag<number>; const [a] = y; print(a);
declare const y: Pick<Set<number>, typeof Symbol.iterator>; for (const s of y) print(s);
type Seq<T> = { [Symbol.iterator](): Iterator<T> }; declare const y: Seq<number>; for (const s of y) print(s); // wording: it says what to write instead
type Seq<T> = { [Symbol.iterator](): Iterator<T>; size(): number }; declare const y: Seq<[string, number]>; for (const s of y) print(s); // wording: it says what to write instead
type Seq<T> = { [Symbol.iterator](): Iterator<T>; count: number }; declare const y: Seq<number>; for (const s of y) print(s); // missed: roblox-ts goes over no iterator of one's own
declare const y: IterableIterator<number>; for (const s of y) print(s); // missed: roblox-ts goes over no iterator of one's own
class M { [Symbol.iterator]() { return { next() { return { value: 1, done: false }; } }; } } class G { *[Symbol.iterator](): Generator<number> { print(yield 1); } } declare const y: M | G; for (const s of y) print(s); // wording: the `next` of one takes its iterator, and that of the other does not
declare const y: Iterable<number>; y[Symbol.iterator](); // missed: roblox-ts takes it, and the Luau would call what is not there
declare const y: number[] | Set<number>; y[Symbol.iterator](); // missed: roblox-ts takes it, and the Luau would call what is not there
declare const y: number[]; const f = y[Symbol.iterator]; print(f);
class N { next() { return { value: 1, done: 0 as unknown }; } [Symbol.iterator]() { return this; } } for (const s of new N()) print(s); // differs: Bloodmoon says what is wrong with `done`
class N { next() { return { value: 1, done: 0 as 0 | 1 }; } [Symbol.iterator]() { return this; } } const [a] = new N(); print(a);
class N { next() { return { value: 1, done: false }; } return() {} [Symbol.iterator]() { return this; } } for (const s of new N()) print(s);
class N { next() { return { value: 1, done: false }; } return() {} [Symbol.iterator]() { return this; } } for (const s of new N()) break;
class N { next() { return { value: 1, done: false }; } return() {} [Symbol.iterator]() { return this; } } const [a] = new N(); print(a);
class N { next() { return { value: 1, done: false }; } return() {} [Symbol.iterator]() { return this; } } print([...new N()]);
class N { next() { return { value: 1, done: false }; } return(): { value?: undefined } { return {}; } [Symbol.iterator]() { return this; } } for (const s of new N()) break; // missed: roblox-ts goes over no iterator of one's own
class N { next() { return { value: 1, done: false }; } return(): any { return {}; } [Symbol.iterator]() { return this; } } for (const s of new N()) break; // wording: it says that `any` is not supported
class N { next() { throw "none"; } [Symbol.iterator]() { return this; } } for (const s of new N()) print(s);
class N<D extends boolean> { constructor(readonly d: D) {} next() { return { value: 1, done: this.d }; } [Symbol.iterator]() { return this; } } for (const s of new N(true)) print(s); // missed: roblox-ts goes over no iterator of one's own
class N { next() { return { value: 1, done: false }; } return(): IteratorResult<number> | undefined { return; } [Symbol.iterator]() { return this; } } for (const s of new N()) break; // differs: Bloodmoon says what is wrong with `return`
declare const list: number[]; print(Symbol.iterator in list); // missed: roblox-ts takes it, and the answer at run time is not the one of JavaScript
declare const list: number[]; print(list[Symbol.iterator] !== undefined); // missed: roblox-ts takes it, and the answer at run time is not the one of JavaScript
declare const x: Iterable<number> | { n: number }; print(Symbol.iterator in x); // missed: roblox-ts takes it, and the answer at run time is not the one of JavaScript
declare const s: Set<string>; print(Symbol.iterator in s); // missed: roblox-ts takes it, and the answer at run time is not the one of JavaScript
declare const m: Map<string, number>; print(m[Symbol.iterator] !== undefined); // missed: roblox-ts takes it, and the answer at run time is not the one of JavaScript
declare const g: Generator<number>; print(Symbol.iterator in g); // missed: roblox-ts takes it, and the answer at run time is not the one of JavaScript
declare const o: object; print(Symbol.iterator in o); // missed: roblox-ts takes it, and the answer at run time is not the one of JavaScript
function has<T extends object>(x: T) { return Symbol.iterator in x; } print(has([1])); // missed: roblox-ts takes it, and the answer at run time is not the one of JavaScript
declare const list: number[]; const key = Symbol.iterator; print(key in list); // missed: roblox-ts takes it, and the answer at run time is not the one of JavaScript
declare const list: number[]; const { [Symbol.iterator]: each } = list; print(each); // missed: roblox-ts takes it, and the answer at run time is not the one of JavaScript
declare const list: number[]; const first = Symbol.iterator; const key = first; print(key in list); // missed: roblox-ts takes it, and the answer at run time is not the one of JavaScript
