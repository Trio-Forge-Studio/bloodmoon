// Variables that the callback of their own call uses, where what it returns is asked for.
export {};
declare function wait<T>(cb: () => T | undefined): T;
declare function each<T, R>(list: T[], cb: (v: T, i: number) => R): T[];
declare function on<T>(list: T[], cb: (v: T) => void): () => void;
declare function onAny<T>(list: T[], cb: (v: T) => any): () => void;
declare function onTwo<T>(list: T[], cb?: (v: T) => void, done?: () => void): () => void;
declare function onObject<T>(list: T[], o: { cb: (v: T) => void; other?: T }): () => void;
declare function onEither<T>(list: T[], cb: ((v: T) => void) | { run(v: T): void }): () => void;
declare function onKnown<T extends (v: number) => void>(cb: T): () => void;
declare function onPromise<T extends unknown[]>(cb: (...a: T) => void | Promise<void>): () => void;
declare function map<T, R>(list: T[], cb: (v: T) => R): R[];
declare function wrap<F extends (...a: never[]) => unknown>(f: F): (...a: Parameters<F>) => void;
declare function two(cb: (n: number) => void): () => void; declare function two<T>(x: T, cb: (n: T) => void): () => void;
declare function other(cb: (n: number) => void): () => void; declare function other<T>(x: T, cb: (n: T) => void): number;
// ---
const w = wait(() => w);
const r = each([1, 2], (v: number) => r.size());
const r = each([1, 2], (v) => r.size());
const f = on([1], (v: number) => { const n: string = v; return f; }); const n: number = f;
const f = on([1], (v) => { const n: string = v; return f; }); const n: number = f;
const t = task.delay(1, () => task.cancel(t)); const n: number = t;
declare const g: Function | ((a: number) => number); g("a"); const n: string = g(1);
declare const g: Function | (() => object); g(1);
declare const g: Function | (new () => object); g(1); new g();
declare const a: { f: `a${number}` }; const b: { f: `a${string}` } = a; type A<T extends string | number> = { f: `a${T}` }; declare const s: A<string>; const n: A<number> = s;
const f = onAny([1], (v: number) => f()); const n: number = f;
const f = onTwo([1], (v: number) => f(), () => f()); const n: number = f; // differs: TypeScript asks the second callback while the first is read
const f = onObject([1], { cb: (v: number) => f() }); const g = onObject([1], { cb: (v) => g() }); const n: number = f; const m: number = g;
const f = onEither([1], (v: number) => f()); const g = onEither([1], { run: (v) => g() }); const n: number = f; const m: number = g;
const f = onKnown((v) => f()); const g = onKnown((v: number) => g()); const n: number = f; const m: number = g;
const f = onPromise((v: number) => f()); const n: number = f;
const f = two((n) => f()); const g = two(1, (n) => g()); const n: number = f; const m: string = g;
const g = other(1, (n) => g); const m: string = g; // differs: what the call gives depends on the overload
const f = map([1], (v: number) => { on([v], () => f.size()); return v; }); const n: number = f;
const f = map([1], (v) => on([v], () => f.size())); const n: number = f; // differs: what the call gives depends on a callback
const f = wrap((v: number) => f(1)); const n: number = f; // differs: what the call gives depends on the callback
class K { a = on([1], (v: number) => this.a()); b = on([1], (v) => this.b()); static c = on([1], () => K.c()); } const k = new K(); const n: number = k.a; const m: number = k.b; const o: number = K.c;
const o = { f: on([1], () => o.f()), g() { return o.f(); }, h: () => o.g() }; const n: number = o.f; // differs: a literal is not told by its calls
let f = on([1], () => f()); let t = task.delay(1, () => { t = task.delay(1, () => t); }); const n: number = f; const m: number = t;
function f() { const t = task.delay(1, () => f()); return t; } const n: number = f();
function f() { return task.delay(1, () => f()); } const g = () => on([1], (v: number) => g()); const n: number = f(); const m: number = g();
function f() { return map([1], (v: number) => f()); } const n: number = f();
const f = () => task.delay(1, f); const g = (n: number) => task.delay(1, () => g(n + 1)); const n: number = f(); const m: number = g(1);
function f(n: number) { if (n > 3) return 0; const r = math.max(1, f(n + 1), "a"); return r; } const m: string = f(1);
function f(l: number[], i = 0) { if (i >= l.size()) return 0; const rest = f(l, "a") as number; return l[i] + rest; } const m: string = f([]);
function f(n: number) { if (n > 3) return 0; const [r] = math.modf(f(n)); const q = r; return q; } const m: string = f(1);
function f(n: number) { if (n > 3) return 0; const r = f(n); return r; } const m: string = f(1);
class K { f(n: number) { if (n > 3) return 0; const r = math.max(1, this.f("a")); return r; } g = (n: number) => { if (n > 3) return 0; const r = this.g(n) as number; return r; }; } const m: string = new K().f(1); const o: string = new K().g(1);
const f = (n: number) => { if (n > 3) return 0; const r = math.max(1, f(n)); return r; }; const o = { f(n: number) { const r = math.max(1, o.f(n)); return r; } }; const m: string = f(1); const p: string = o.f(1);
