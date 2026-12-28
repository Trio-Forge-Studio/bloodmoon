// What can be gone through, by the library's own types and by others: what `for await` waits for, how often an error is told, and
// patterns such as `[...r]` that have no type.
export {};
// ---
async function f<T>(m: AsyncIterable<T>) { for await (const x of m) { const s: string = x; } for await (const x of m) { const s: string = x; } }
async function f<T>(m: AsyncIterableIterator<T>) { for await (const x of m) { const s: string = x; } }
async function f<T>(m: Iterable<T>) { for await (const x of m) { const s: string = x; } }
async function f<T>(m: Iterable<Promise<T>>) { for await (const x of m) { const s: string = x; } }
interface W<T> { [Symbol.asyncIterator](): AsyncIterator<T>; } async function f(m: W<Promise<number>>) { for await (const x of m) { const s: string = x; } for await (const x of m) { const s: string = x; } }
interface W<T> { [Symbol.asyncIterator](): AsyncIterator<T>; } async function f<T>(m: W<T>) { for await (const x of m) { const s: string = x; } for await (const x of m) { const s: string = x; } }
interface W extends AsyncIterable<Promise<number>> {} async function f(m: W) { for await (const x of m) { const s: string = x; } for await (const x of m) { const s: string = x; } }
interface W<T> extends AsyncIterableIterator<T> {} async function f<T>(m: W<T>) { for await (const x of m) { const s: string = x; } }
async function f(m: AsyncIterable<Promise<number>> | Promise<string>[]) { for await (const x of m) { const s: boolean = x; } }
async function* g(m: AsyncIterable<Promise<number>>) { yield* m; } const s: string = g;
async function* g<T>(m: AsyncIterable<T>) { yield* m; } const s: string = g;
async function* g(m: AsyncIterable<number>): AsyncGenerator<string> { yield* m; }
async function* g(): AsyncIterable<Promise<number>> { yield "a"; }
async function* g<T>(x: T): AsyncIterable<T> { yield x; const y: string = yield x; }
async function* g(): AsyncIterableIterator<number> { const y: string = yield 1; return 5; }
function* g(): Iterable<number> { const y: string = yield 1; return 5; }
function* g(): IterableIterator<number> { const y: string = yield 1; return 5; }
declare const m: number[] | AsyncIterable<number>; async function f() { for await (const x of m) { const s: string = x; } }
async function f<M extends AsyncIterable<Promise<number>>>(m: M) { for await (const x of m) { const s: string = x; } }
async function f<T extends { then(): void }>(m: Iterable<T>) { for await (const x of m) { const s: string = x; } }
interface W<T> { [Symbol.asyncIterator](): AsyncIterator<T>; } async function f(m: W<{ then(): void }>) { for await (const x of m) { const s: string = x; } }
declare const m: { a: 1 } | { b: 2 }; for (const x of m) {} for (const x of m) {}
declare const m: { a: 1 } | { b: 2 }; async function f() { for await (const x of m) {} for await (const x of m) {} }
declare const m: { [Symbol.iterator](): { next(): number } }; for (const x of m) {} for (const x of m) {}
declare const m: { [Symbol.iterator](): { next(): number } } | number[]; for (const x of m) {} for (const x of m) {}
declare const m: { [Symbol.iterator](): { next(): number } }; declare const n: { [Symbol.iterator](): { next(): number }; a: 1 }; for (const x of m) {} for (const x of n) {}
interface I { next(): number } declare const m: { [Symbol.iterator](): I }; declare const n: { [Symbol.iterator](): I; a: 1 }; for (const x of m) {} for (const x of n) {} const [a] = m;
interface I { next(): number } declare const m: { [Symbol.asyncIterator](): I } | AsyncIterable<number>; async function f() { for await (const x of m) {} }
function f([...r]) { return r; } f(5); f([1]); const s: string = f;
function f({ a: [...r] }) { return r; } f({ a: 5 }); const s: string = f;
function f([...[...r]]) { return r; } f(5); const s: string = f;
function f([]) {} f(5); f([]); const s: string = f;
function f([,]) {} f(5); f([]); f({}); const s: string = f;
function f([, ...r]) {} f(5); f([]); const s: string = f;
function f({ a: [] }) {} f(5); f({ a: 1 }); f({ a: [] }); const s: string = f;
const f = ([...r]) => r; const s: string = f; f("abc");
const [...r] = undefined; const [] = undefined; let [...q];
let [...r]: any; var { a: [...b] } = {}; const s: string = r;
function f(...[...r]) { return r; } f(5); const s: string = f; // wording: a rest that is a pattern shows as `any[]` here
function f(...[]) {} f(5); const s: string = f; // wording: a rest that is a pattern shows as `any[]` here
function f([...r] = [1]) { return r; } const s: string = f; f(5);
function f([] = [1]) {} const s: string = f; f(5);
function f({ a: [...r] = [1] }) { return r; } const s: string = f;
function f({ a: [...r] } = { a: [1] }) { return r; } const s: string = f;
for (const [...r] of [1]) {} for (const [] of [{}]) {}
class C { constructor([...r]) { const s: string = r; } set x([...r]) {} m([]) {} } const s: string = C;
declare function g<T>(f: (x: T) => void): T; const s: string = g(([...r]) => {}); const t: string = g(([]) => {});
declare function g<T>(x: T): T; const [...r] = g(5); const [] = g(5); let s: string = r;
function f<T>(x: T, [...r]) { const s: string = r; } f(1, 2);
try {} catch ([...r]) { const s: string = r; }
function f([...{ length }]) { const s: string = length; } const s: string = f;
function f([...[a, b]]) { } const s: string = f;
function f([a]) { } const s: string = f; f(5);
function f([a = 1]) { } const s: string = f; f(5); f(new Set([1]));
declare const m: Generator<1, void, string> | Generator<2, void, number>; for (const x of m) {}
declare const m: Generator<1, void, string> | Generator<2, void, number>; function* g(): Generator<number, void, boolean> { yield* m; }
declare const m: Generator<1, void, string> | Generator<2, void, number>; function* g(): Generator<number, void, string> { yield* m; }
declare const m: Generator<1, void, string> | Generator<2, void, undefined>; for (const x of m) {}
declare const m: Generator<1, void, string> | Generator<2, void, undefined>; const [a] = m; const b = [...m];
function* g(): Generator<number, void, string> | Generator<string, void, number> { const x: boolean = yield 1; }
declare const m: AsyncGenerator<1, void, string> | AsyncGenerator<2, void, undefined>; async function f() { for await (const x of m) {} }
declare const m: AsyncGenerator<1, void, string> | AsyncGenerator<2, void, number>; async function f() { for await (const x of m) {} }
declare const m: { a: 1 } | { b: 2 }; const [a] = m; const [b] = m; const c = [...m]; const d = [...m];
declare const m: { a: 1 } | { b: 2 }; function* g() { yield* m; yield* m; }
interface I { next(): number } declare const m: { [Symbol.iterator](): I }; const [a] = m; const [b] = m; for (const x of m) {} const c = [...m];
interface I { next(): number } declare const m: { [Symbol.asyncIterator](): I }; async function* f() { for await (const x of m) {} for await (const x of m) {} yield* m; yield* m; }
interface I { next(): { value: { then(): void } } } declare const m: { [Symbol.asyncIterator](): I }; async function* f() { for await (const x of m) {} yield* m; }
interface I { next(): number } function f<T extends { [Symbol.iterator](): I }, U extends { [Symbol.iterator](): I }>(t: T, u: U) { for (const x of t) {} for (const x of u) {} for (const x of t) {} }
interface W<T> { [Symbol.asyncIterator](): AsyncGenerator<T>; } async function f<T>(m: W<T>) { for await (const x of m) { const s: string = x; } }
interface W<T> { [Symbol.asyncIterator](): AsyncIterableIterator<T>; } async function f(m: W<Promise<number>>) { for await (const x of m) { const s: string = x; } }
interface A<T> extends AsyncIterator<T> {} interface W<T> { [Symbol.asyncIterator](): A<T>; } async function f(m: W<Promise<number>>) { for await (const x of m) { const s: string = x; } for await (const x of m) { const s: string = x; } }
interface W<T> { [Symbol.asyncIterator](): { next(): Promise<IteratorResult<Promise<T>>> }; } async function f(m: W<number>) { for await (const x of m) { const s: string = x; } for await (const x of m) { const s: string = x; } }
async function* g(): AsyncIterator<Promise<number>> { yield "a"; }
async function* g(): AsyncGenerator<Promise<number>, Promise<string>> { yield "a"; return 1; }
async function* g<T>(m: AsyncIterableIterator<T>): AsyncGenerator<T> { yield* m; }
async function f(m: AsyncIterableIterator<Promise<Promise<{ a: 1 }>>>) { for await (const { a } of m) { const s: string = a; } }
function f([a, ,]) {} const s: string = f;
function f([,,]) {} const s: string = f;
function f([a, , ...r]: number[]) {} const s: string = f;
function f(...[...r]) { const s: string = r; } f(1, 2, 3); f(); f(...[1, 2]); const n: number = f.length; // wording: a rest that is a pattern shows as `any[]` here
function f(...[[...r]]) { const s: string = r; } f([1]); f(1); f(); const s: string = f; // wording: TypeScript numbers a pattern in a rest `arg_0`
declare function g(f: (...x: number[]) => void): void; g((...[...r]) => { const s: string = r; }); g(([...r]) => {});
type P = Parameters<typeof f>; function f([...r]) {} const p: P = 1;
type P = Parameters<typeof f>; function f(...[...r]) {} const p: P = 1; // wording: a rest that is a pattern shows as `any[]` here
const o = { m([...r]) { return r; } }; const s: string = o; o.m(1);
function f([...r], x = 1) {} f(); f({ a: 1 }); f("ab"); f(new Set<number>()); f(new Map<string, number>()); f(undefined);
let f = ([...r]) => 1; f = (x: number) => 1; f = (x: number[]) => 1; f = (x: Iterable<string>) => 1;
