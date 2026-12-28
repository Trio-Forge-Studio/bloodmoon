declare const nums: number[]; declare const later: Promise<number>[]; declare const waits: AsyncIterable<number>; declare const steps: AsyncGenerator<number, boolean, string>; declare const free: AsyncGenerator<number, boolean, unknown>; class It { next() { return { value: "", done: false }; } [Symbol.iterator]() { return this; } } class Ait { async next() { return { value: "", done: false }; } [Symbol.asyncIterator]() { return this; } }
// ---
async function f() { for await (const x of {}) {} }
async function f() { let y: number; for await (y of { a: 1 }) {} }
async function f() { for await (const x of 1) {} }
async function f() { for await (const x of Promise.resolve([1])) {} }
async function f(n: never) { for await (const x of n) {} }
async function f() { for await (const x of waits) {} }
async function f() { for await (const x of waits) { const s: string = x; } }
async function f() { for await (const x of nums) { const s: string = x; } }
async function f() { for await (const x of later) { const s: string = x; } }
async function f() { for await (const x of "ab") { const s: number = x; } }
async function f() { for await (const x of free) { const s: string = x; } }
async function f() { for await (const x of steps) {} }
async function f() { let y: string; for await (y of waits) {} }
async function f() { let y: string; for await (y of later) {} }
async function f(m: AsyncIterable<number> | number[]) { for await (const x of m) { const s: string = x; } }
async function f(m: AsyncIterable<number> | { a: 1 }) { for await (const x of m) {} for await (const x of m) {} for (const x of m) {} }
async function f<T extends AsyncIterable<number>>(m: T) { for await (const x of m) { const s: string = x; } }
async function f<T>(m: T) { for await (const x of m) {} }
async function f<T>(m: AsyncIterable<T>) { for await (const x of m) { const s: string = x; } }
async function f<T>(m: T[]) { for await (const x of m) { const s: string = x; } }
async function f(m: AsyncIterable<Promise<number>>) { for await (const x of m) { const s: string = x; } for await (const x of m) { const s: string = x; } }
async function f(m: AsyncIterable<number> & { a: 1 }) { for await (const x of m) { const s: string = x; } }
function f() { for (const x of waits) {} }
function f() { const x = [...waits]; const [y] = waits; print(...waits); }
async function f() { const o = { [Symbol.asyncIterator]() { return {}; } }; for await (const x of o) {} }
async function f() { const o = { [Symbol.asyncIterator]() { return { next() {} }; } }; for await (const x of o) {} for await (const x of o) {} }
async function f() { const o = { [Symbol.asyncIterator]() { return { next() { return Promise.resolve(1); } }; } }; for await (const x of o) {} }
async function f() { const o = { [Symbol.asyncIterator]() { return { next: 1 }; } }; for await (const x of o) {} }
async function f() { const o = { [Symbol.asyncIterator]() { return { next() { return Promise.resolve({ value: 1 }); }, return: 1, throw: 2 }; } }; for await (const x of o) { const s: string = x; } }
async function f() { const o = { [Symbol.asyncIterator]() { return { next() { return { value: 1 }; }, return() { return 1; } }; } }; for await (const x of o) { const s: string = x; } }
async function f() { const o = { [Symbol.asyncIterator]() { return { next(n: number) { return { value: n }; } }; } }; for await (const x of o) {} }
async function f() { const o = { [Symbol.asyncIterator](n: number) { return free; } }; for await (const x of o) {} }
async function f() { const o = { [Symbol.asyncIterator]() { return {}; }, *[Symbol.iterator]() { yield 1; } }; for await (const x of o) { const s: string = x; } }
async function f() { const o = { [Symbol.asyncIterator]: 1 }; for await (const x of o) {} }
async function f(o: { [Symbol.asyncIterator]?(): AsyncIterator<number> }) { for await (const x of o) {} }
async function f(o: { [Symbol.asyncIterator]: any }) { for await (const x of o) { const s: string = x; } }
async function f() { const o = { [Symbol.asyncIterator]: () => { function* g() { yield 1; } return g(); } }; for await (const x of o) { const s: string = x; } }
async function f(o: { [Symbol.iterator](): { next(): { value: Promise<number>; done: boolean } } }) { for await (const x of o) { const s: string = x; } }
async function* f() { yield* {}; }
async function* f() { yield* 1; }
async function* f() { yield* Promise.resolve([1]); }
async function* f(n: never) { yield* n; }
async function* f() { const r: string = yield* waits; }
async function* f() { const r: string = yield* free; }
async function* f() { const r: string = yield* nums; }
async function* f() { yield* later; } const n: null = f();
async function* f() { yield* waits; } const n: null = f();
async function* f() { yield* steps; } const n: null = f();
async function* f() { yield later[0]; } const n: null = f();
async function* f() { yield 1; return later[0]; } const n: null = f();
async function* f(): AsyncGenerator<number> { yield* steps; }
async function* f(): AsyncGenerator<number, void, boolean> { yield* steps; }
async function* f(): AsyncGenerator<number, void, string> { yield* steps; }
async function* f(): AsyncGenerator<string> { yield* waits; }
async function* f(): AsyncGenerator<string> { yield* nums; }
async function* f(): AsyncGenerator<string> { yield* later; }
async function* f(): AsyncGenerator<string> { yield later[0]; }
async function* f(): AsyncGenerator<number> { yield later[0]; const n: null = yield 1; }
async function* f(): AsyncGenerator<number, string> { return 1; }
async function* f(): AsyncGenerator<number, string> { return Promise.resolve("a"); }
async function* f(): AsyncGenerator<Promise<number>, Promise<string>> { yield 1; return "a"; }
async function* f(): AsyncIterable<string> { yield 1; }
async function* f(): AsyncIterableIterator<string> { yield 1; }
async function* f(): AsyncIterator<string> { yield 1; }
async function* f(): Iterable<string> { yield 1; }
async function* f(): AsyncGenerator<"a" | "b"> { yield "a"; yield* ["b"]; yield* ["c"]; }
async function* f<T>(x: T): AsyncGenerator<T> { yield x; }
async function* f<T>(x: T) { yield x; return x; } const n: null = f(1);
const g: () => AsyncIterable<string> = async function* () { yield 1; };
const g: () => AsyncIterable<number> = async function* () { yield 1; yield* nums; yield* later; yield* waits; };
const g: () => AsyncIterable<number> = async function* () { yield* ["a"]; };
async function* f(o: { [Symbol.asyncIterator](): { next(): { then(): void } } }) { yield* o; }
async function* f(o: { [Symbol.asyncIterator](): {} }) { yield* o; }
async function* f(o: { [Symbol.asyncIterator](): { next(): Promise<number>; return: 1 } }) { yield* o; }
async function* f(m: AsyncIterable<number> | { a: 1 }) { yield* m; }
async function* f(m: AsyncIterable<number> | string[]) { yield* m; } const n: null = f(null!);
async function* f(t: { then(): void }) { yield t; }
async function* f(t: { then(): void }[]) { yield* t; } // differs: roblox-ts itself fails on it
async function f(t: AsyncIterable<{ then(): void }>) { for await (const x of t) {} } // unanswered: TypeScript 7.1.2 stops here (nil pointer)
async function f(t: AsyncGenerator<{ then(): void }>) { for await (const x of t) {} } // differs: roblox-ts itself fails on it
function* f(): AsyncGenerator<number> { yield 1; }
function* f() { yield* waits; }
function* f() { yield* free; }
for (const x of { [Symbol.iterator]() { return { next() { return { value: 1, done: false }; }, return: 0 }; } }) {}
const o = { [Symbol.iterator]() { return { next() { return { value: 1, done: false }; }, return: 0, throw: 1 }; } }; for (const x of o) {} for (const x of o) {}
const o = { [Symbol.iterator]() { return { next() { return { value: 1, done: false }; }, return() {} }; } }; for (const x of o) {}
const o = { [Symbol.iterator]() { return { next() { return { value: 1, done: false }; }, return() { return { value: "a", done: true as const }; } }; } }; function* g() { const n: null = yield* o; } const n: null = g();
const o = { [Symbol.iterator]() { return { return() { return { value: 1, done: false }; } }; } }; for (const x of o) { const s: string = x; }
const o = { [Symbol.iterator]() { return { next() { return { value: 1, done: false }; }, return: 0 }; } }; const [x] = o;
const o = { [Symbol.iterator]() { return { next() { return { value: 1, done: false }; }, return: 0 }; } }; const x = [...o];
const o = { [Symbol.iterator]() { return { next() { return { value: 1, done: false }; }, return: 0 }; } }; function* g() { yield* o; }
const o = { [Symbol.iterator]() { return { next(x: string | number) { return { value: 1, done: false }; } }; } }; const [x] = o; for (const y of o) {} print(...o);
const o = { [Symbol.iterator]() { return { next(x: { a: number }) { return { value: 1, done: false }; } }; } }; function* g(): Generator<number, void, { a: string }> { yield* o; }
async function f() { for await (const x of new Ait()) {} }
async function f() { for await (const x of new Ait()) { const n: number = x; } }
async function f() { for await (const x of new It()) { const n: number = x; } }
async function* g() { yield* new Ait(); } const n: null = g();
async function* g() { yield* new It(); } const n: null = g();
class N extends Ait { x = 1; } async function f() { for await (const x of new N()) { const n: number = x; } }
class N { next() { return this; } [Symbol.asyncIterator]() { return this; } } async function f() { for await (const x of new N()) {} }
class N { async *[Symbol.asyncIterator]() { yield 1; } } async function f() { for await (const x of new N()) { const n: string = x; } }
class N implements AsyncIterable<string> { async *[Symbol.asyncIterator]() { yield 1; } }
interface J extends AsyncIterable<string> { a: 1 } async function f(j: J) { for await (const x of j) { const n: number = x; } }
interface J extends AsyncGenerator<string> { a: 1 } async function f(j: J) { for await (const x of j) { const n: number = x; } }
interface J extends AsyncIterableIterator<string> {} async function* f(j: J) { const r: null = yield* j; }
async function f<T extends number[] | AsyncIterable<string>>(j: T) { for await (const x of j) { const n: null = x; } }
async function f<T extends AsyncIterable<string> | AsyncGenerator<number>>(j: T) { for await (const x of j) { const n: null = x; } }
async function f<T extends { a: 1 }>(j: T) { for await (const x of j) {} }
async function* f<T extends { a: 1 }>(j: T) { yield* j; }
async function f(m: Map<string, number>) { for await (const [a, b] of m) { const n: null = a; const o: null = b; } }
async function f(m: Set<Promise<string>>) { for await (const a of m) { const n: null = a; } }
async function f() { for await (const { a } of [Promise.resolve({ a: 1 })]) { const n: null = a; } }
async function f() { let a: string; for await ([a] of [Promise.resolve([1])]) {} }
async function f() { let a: string; for await ({ a } of [Promise.resolve({ a: 1 })]) {} }
async function f() { let a; for await (a of later) { const n: null = a; } }
async function f() { let a: string | number; for await (a of later) { const n: null = a; } }
async function f(m: number[] | undefined) { for await (const x of m) {} }
async function f(m: unknown) { for await (const x of m) {} }
async function f(m: any) { for await (const x of m) {} }
async function f(m: null) { for await (const x of m) {} }
async function* f(m: number[] | undefined) { yield* m; }
async function* f(m: unknown) { yield* m; }
async function* f(m: any) { const n: null = yield* m; }
async function* f() { yield; } const n: null = f();
async function* f(): AsyncGenerator<number> { yield; }
async function* f(): AsyncGenerator<{ a: number }> { yield { a: "x" }; }
async function* f(): AsyncGenerator<{ a: number }> { yield* [{ a: "x" }]; }
function* f(): Generator<{ a: number }> { yield* [{ a: "x" }]; }
async function* f(): AsyncGenerator<{ a: number }> { yield { a: 1, b: 2 }; }
async function* f(): AsyncGenerator<{ a: number }> { yield* [{ a: 1, b: 2 }]; }
async function* f(): AsyncGenerator<{ a: number }> { yield Promise.resolve({ a: "x" }); }
async function* f(): AsyncGenerator<(x: number) => void> { yield x => { const n: null = x; }; }
async function* f(): AsyncGenerator<(x: number) => void> { yield* [x => { const n: null = x; }]; }
async function* f(): AsyncGenerator<number> | AsyncGenerator<string> { yield 1; yield true; }
async function* f(): AsyncGenerator<number> | string { yield "a"; }
async function* f(): any { yield 1; yield* {}; }
async function* f(): unknown { yield 1; }
async function* f(): object { yield 1; const n: null = yield 2; }
async function* f(): void { yield 1; }
async function* f(): Promise<number> { yield 1; }
async function* f(): number { return "a"; }
async function* f(): AsyncGenerator<number, void> { return 1; }
async function* f(): AsyncGenerator<number, number> { yield 1; }
async function* f(): AsyncIterable<number> { return "a"; }
async function* f(): AsyncGenerator<number, string, null> { const n: number = yield 1; return n; }
async function* f(): AsyncGenerator<number, void, { a: string }> { yield* null! as AsyncGenerator<number, void, { a: number }>; }
const f = async function* <T>(x: T[]) { yield* x; }; const n: null = f([1]);
const f = async function* <T>(x: AsyncIterable<T>) { yield* x; }; const n: null = f(waits);
async function* f<T>(x: T[]): AsyncGenerator<T> { yield* x; }
async function* f<T extends number>(x: T): AsyncGenerator<T> { yield x; }
async function* f<T extends string>(x: T[]): AsyncIterable<T> { yield* x; }
async function* f() { const x = yield* [1]; const n: null = x; }
async function* f() { const x = yield 1; }
async function* f() { const x: number = yield 1; const n: null = x; } const n: null = f();
class C { async *m(): AsyncGenerator<string> { yield 1; } static async *s() { yield* {}; } }
const o = { async *m() { yield* 1; }, n: async function* () { yield* {}; } };
declare function take<T>(f: () => AsyncIterable<T>): T; const n: null = take(async function* () { yield 1; });
declare function take<T>(f: () => AsyncGenerator<T, string, number>): T; const n: null = take(async function* () { const x = yield "a"; const m: null = x; return "a"; });
declare function take(f: () => AsyncIterable<number>): void; take(async function* () { yield "a"; });
declare function take(f: () => AsyncIterable<number> | Promise<number>): void; take(async function* () { yield 1; }); take(async function* () { yield "a"; });
declare function take(f: () => AsyncIterable<"a">): void; take(async function* () { yield "a"; yield* ["a"]; });
async function f() { for await (const x of f()) {} }
async function* f() { yield* f(); }
async function* f(): AsyncGenerator<number> { yield* f(); }
async function f() { for (const x of await waits) {} for await (const x of await waits) { const n: null = x; } }
async function f() { const o = { [Symbol.asyncIterator]() { return { async next() { return { value: 1, done: true as const }; } }; } }; for await (const x of o) { const n: null = x; } }
async function f() { const o = { [Symbol.asyncIterator]() { return { async next() { return { value: 1 }; }, async return(x: Promise<string>) { return { value: x, done: true as const }; } }; } }; async function* g() { const n: null = yield* o; } }
async function f(o: { [Symbol.asyncIterator](): any }) { for await (const x of o) { const n: null = x; } }
async function f(o: { [Symbol.asyncIterator](): { next: any } }) { for await (const x of o) { const n: null = x; } }
async function f(o: { [Symbol.asyncIterator](): { next(): any } }) { for await (const x of o) { const n: null = x; } }
async function f(o: { [Symbol.asyncIterator](): { next?(): Promise<{ value: number }> } }) { for await (const x of o) {} }
async function f(o: { [Symbol.asyncIterator](): { next(): Promise<{ value: number }>; return?(): Promise<{ value: string; done: true }> } }) { for await (const x of o) { const n: null = x; } }
async function f(o: { [Symbol.asyncIterator](): { next(): Promise<{ done: boolean }> } }) { for await (const x of o) {} }
async function f(o: { [Symbol.asyncIterator](): { next(): Promise<{ done: false; value: number } | { done: true }> } }) { for await (const x of o) { const n: null = x; } }
async function f(o: { [Symbol.asyncIterator](): { next(): Promise<IteratorYieldResult<number>> } }) { for await (const x of o) { const n: null = x; } }
async function f(o: { [Symbol.asyncIterator](): { next(x: number): any; next(x: string): any } }) { for await (const x of o) {} }
async function f(o: { [Symbol.asyncIterator](): { then(): void } }) { for await (const x of o) {} }
async function f(o: { [Symbol.asyncIterator](): AsyncIterator<number> | { a: 1 } }) { for await (const x of o) {} }
async function f(o: ({ [Symbol.asyncIterator](): { next(): Promise<{ value: number }>; return: 1 } }) | number[]) { for await (const x of o) {} for await (const x of o) {} }
function f(o: ({ [Symbol.iterator](): { next(): { value: number }; return: 1 } }) | number[]) { for (const x of o) {} const [a] = o; }
const it = { [Symbol.iterator]() { return { next(x: string) { return { value: 1, done: false }; }, return(y: number) { return { value: 2, done: true as const }; } }; } }; function* g(): Generator<number, void, boolean> { const n: null = yield* it; }
const it = { [Symbol.iterator]() { return { next(): { done: boolean } { return { done: true }; } }; } }; const [a] = it; const b = [...it]; print(...it); for (const x of it) {}
const it = { [Symbol.iterator]() { return { next(): { done: boolean } { return { done: true }; } }; } }; print(...it); for (const x of it) {}
const it = { [Symbol.iterator]() { return { next() { return { value: 1, done: false }; }, return: 0 }; } }; let a: number; [a] = it;
const it = { [Symbol.iterator]() { return { next() { return { value: 1, done: false }; }, return: 0 }; } }; print(...it);
const it = { [Symbol.iterator]() { return { next() { return { value: 1, done: false }; }, return: 0 }; } }; function f([a]: typeof it) {} const [...r] = it;
const it = { [Symbol.iterator]() { return { next(): number { return 1; } }; } }; function* g(): Generator<string> { yield* it; }
interface G { [Symbol.iterator](): { next(a: string): { value: number }; next(b: number): { value: number } } } declare const g: G; for (const x of g) {}
for await (const x of waits) {}
for await (const x of {}) {}
function f() { for await (const x of {}) {} }
class C { static { for await (const x of {}) {} } }
async function f() { for await (const x of waits) print(x); for await (const x of nums) { print(x); } }
async function f(a: AsyncIterable<number> | Iterable<number>) { for await (const x of a) print(x); }
async function f() { for await (var x of waits) {} }
async function* f() { yield* waits; yield 1; for await (const x of f()) print(x); }
const a: () => AsyncIterableIterator<number> = async function* () { yield "a"; };
const a: AsyncIterableIterator<number> = (async function* () { yield "a"; })();
function* g() { yield "a"; } const a: IterableIterator<number> = g();
declare function f2<T, R, S>(f: () => Generator<T, R, S> | AsyncGenerator<T, R, S>): void; f2<0, 0, 1>(function* () { const x: 1 = yield 0; return 0; }); f2<0, 0, 1>(async function* () { const x: 1 = yield 0; return 0; });
declare function f2<T, R, S>(f: () => Generator<T, R, S> | AsyncGenerator<T, R, S>): void; f2<0, 0, 1>(function* () { const x: 2 = yield 1; return 0; }); f2<0, 0, 1>(async function* () { const x: 2 = yield 0; return 1; });
async function* f(): Generator<number> | AsyncGenerator<string> { yield 1; }
function* f(): Generator<number> | AsyncGenerator<string> { yield "a"; const n: null = yield 1; }
async function* f(): IterableIterator<number> { yield 1; }
async function* f(): IterableIterator<number> { yield "a"; return 1; }
async function* f(): Iterator<number> { yield "a"; }
function* f(): AsyncIterator<number> { yield "a"; }
function* f(): Iterator<number> { yield "a"; return 1; }
interface J extends Iterator<number> { a?: 1 } function* f(): J { const n: null = yield "a"; return 1; }
interface J extends Generator<number> {} function* f(): J { const n: null = yield "a"; return 1; }
function* f(): Iterator<number> | Iterator<string> { yield true; }
function* f(): Iterator<number> | Iterable<string> { yield true; }
function* f(): { next(): { value: number; done: boolean } } { yield "a"; }
async function* f(): { next(): Promise<{ value: number; done: boolean }> } { yield "a"; }
function* f(): {} { yield "a"; }
async function* f<T>(x: T): AsyncGenerator<Awaited<T>, Awaited<T>> { yield x; return x; }
async function* f<T>(x: T): AsyncGenerator<number, T> { return x; }
async function* f<T>(x: T): AsyncGenerator<number, T> { return 1; }
async function* f<T>(x: Promise<T>): AsyncGenerator<number, Awaited<T>> { return x; }
declare function on(f: (() => Iterable<"a">) | (() => AsyncIterable<"b">)): void; on(function* () { yield "a"; }); on(async function* () { yield "b"; }); on(async function* () { yield "a"; });
