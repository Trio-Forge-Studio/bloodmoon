declare const xs: AsyncIterable<number>; declare const steps: AsyncIterableIterator<number>; declare const gen: AsyncGenerator<number, string, boolean>;
declare const ps: Promise<number>[]; declare const plain: number[]; declare const either: Iterable<string> | AsyncIterable<number>;
declare function sync(): Generator<Promise<number>, Promise<string>, unknown>;
declare const free: AsyncGenerator<number, string, unknown>;
interface Thenable { then(): void }
// ---
async function f() { for await (const x of xs) { const s: string = x; } }
async function f() { for await (const x of steps) { const s: string = x; } }
async function f() { for await (const x of gen) { const s: string = x; } }
async function f() { for await (const x of free) { const s: string = x; } }
async function f() { for await (const x of ps) { const s: string = x; } }
async function f() { for await (const x of plain) { const s: string = x; } }
async function f() { for await (const x of either) { const s: boolean = x; } }
async function f() { for await (const x of sync()) { const s: string = x; } }
async function f() { let s: string; for await (s of xs) {} }
async function f() { let n: number; for await (n of ps) {} }
async function f() { for await (const x of {}) {} }
async function f() { for await (const x of Promise.resolve([1])) {} }
async function f() { for await (const x of 1 as number | number[]) {} }
async function f() { for await (const { a } of [Promise.resolve({ a: 1 })]) { const s: string = a; } }
async function f() { for (const x of xs) {} }
async function f() { for await (const x of null! as { [Symbol.asyncIterator](): { next(): Promise<{ done: boolean, value: number }> } }) { const s: string = x; } }
async function f() { for await (const x of null! as { [Symbol.asyncIterator](): { next(): Promise<{ done: boolean }> } }) { const s: string = x; } }
async function f() { for await (const x of null! as { [Symbol.asyncIterator](): { next(): Thenable } }) { const s: string = x; } }
async function f() { for await (const x of null! as { [Symbol.asyncIterator](): {} }) { const s: string = x; } }
async function f() { for await (const x of null! as { [Symbol.asyncIterator]?(): AsyncIterator<number> }) { const s: string = x; } }
async function f<T extends AsyncIterable<number>>(t: T) { for await (const x of t) { const s: string = x; } }
async function f<T>(t: Iterable<Promise<T>>) { for await (const x of t) { const s: string = x; } }
async function f<T>(t: T[]) { for await (const x of t) { const s: string = x; } }
async function f() { for await (const x of xs) {} for await (const x of plain) {} }
async function* f() { yield* xs; yield* plain; yield* free; yield* sync(); yield* {}; }
async function* f() { const s: number = yield* free; const t: number = yield* sync(); }
async function* f(): AsyncGenerator<number, void, string> { yield* gen; }
async function* f() { yield Promise.resolve(1); yield 2; } const x: string = f();
async function* f() { yield* [Promise.resolve(1)]; } const x: string = f();
async function* f() { return Promise.resolve("a"); } const x: string = f();
async function* f() { yield* (async function* () { yield 1; })(); } const x: string = f();
async function* f(): AsyncIterableIterator<number> { yield Promise.resolve(1); yield "a"; yield* ["a"]; yield* [Promise.resolve("a")]; }
async function* f(): AsyncIterable<number> { yield Promise.resolve(1); yield "a"; yield* (async function* () { yield "a"; })(); }
async function* f(): AsyncIterator<number> { yield Promise.resolve(1); yield "a"; return 1; }
async function* f(): Iterable<number> { yield 1; }
async function* f(): IterableIterator<number> { yield 1; }
async function* f(): Generator<number> { yield 1; }
async function* f<T>(a: T): AsyncGenerator<T, T, T> { const next = yield a; return next; }
async function* f<T>(a: T) { yield a; return a; } const x: string = f;
async function* f(t: Thenable) { yield t; }
const f: () => AsyncIterableIterator<number> = async function* () { yield Promise.resolve(1); yield* [Promise.resolve(1)]; };
const f: () => AsyncIterableIterator<number> = async function* () { yield "a"; };
const f: () => AsyncIterable<number> = async function* () { yield* (async function* () { yield "a"; })(); };
const f: () => AsyncIterator<number> = async function* () { yield 1; };
const f: () => AsyncGenerator<(n: number) => void> = async function* () { yield n => { const s: string = n; }; };
async function f(): PromiseLike<void> {}
async function f(): Thenable {}
async function f(): PromiseLike<number> | string { return 1; }
