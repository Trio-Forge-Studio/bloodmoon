// Functions whose result comes from a call that is given a callback which calls them again.
export {};
declare function run(extra: { next?: (id: string) => unknown }): number;
declare function wrap<T>(cb: () => T): { value: T };
declare function each<T>(items: Array<T>, cb: (item: T) => unknown): T;
declare function later(cb: () => void): thread;
declare function keep<T extends Callback>(cb: T): T;
declare function sure(cb: () => number): string;
class Job { constructor(cb: () => unknown) {} n = 1; }
// ---
function b() { const next = () => b(); return run({ next }); } const n: never = b();
function b() { const next = (id: string) => b(); return run({ next }); } const n: never = b();
function b() { return run({ next: () => b() }); } const n: never = b();
function b() { function next() { return b(); } return run({ next }); } const n: never = b();
function b() { const next = () => b(); const got = run({ next }); return got; } const n: never = b();
function b() { const next = () => b(); return wrap(next); } const n: never = b();
function b() { return wrap(() => b()); } const n: never = b();
function b() { const next = (k: number) => b(); return each([1], next); } const n: never = b();
function b() { return each([1], k => b()); } const n: never = b();
const b = () => { const next = () => b(); return run({ next }); }; const n: never = b();
const b = () => run({ next: () => b() }); const n: never = b();
class C { m() { const next = () => this.m(); return run({ next }); } } const n: never = new C().m();
class C { m() { return later(() => this.m()); } } const n: never = new C().m();
class C { t = later(() => { this.t; }); } const n: never = new C().t;
function b() { const next = () => b(); return sure(next); } const n: never = b(); // differs: `next` gives a string where a number is asked for, which TypeScript does not tell
function b() { return sure(() => b()); } const n: never = b();
function b() { const next = () => b(); return new Job(next); } const n: never = b();
function b() { return new Job(() => b()); } const n: never = b();
function b() { const next = () => b(); return later(next); } const n: never = b();
function b() { return later(() => b()); } const n: never = b();
const t = later(() => t); const n: never = t;
const t = later(() => { task.cancel(t); }); const n: never = t;
const t = sure(() => t.size()); const n: never = t;
const t = wrap(() => t); const n: never = t;
const t = keep(() => t()); const n: never = t;
const o = { a: () => o.b, b: 1 }; const n: never = o;
const o = { t: later(() => o.t) }; const n: never = o;
const o = { a: () => o.b, b: 1 } satisfies { a: () => unknown; b: number }; const n: never = o;
function a() { const next = () => b(); return run({ next }); } function b() { const next = () => a(); return run({ next }); } const n: never = a(); const m: never = b();
function a() { return run({ next: () => b() }); } function b() { return run({ next: () => a() }); } const n: never = a(); const m: never = b();
function b(k: number) { if (k > 1) { const next = () => b(k - 1); return run({ next }); } return b(2); } const n: never = b(1);
function b(k: number) { for (let i = 0; i < k; i++) { const next = () => b(i); const r = run({ next }); if (r > 1) { return r; } } return undefined; } const n: never = b(1);
function b() { const next = () => b(); return run({ next }) + run({ next: () => next() }); } const n: never = b();
function b() { const rest = b() as number; return rest; } const n: never = b();
function b() { return later(() => { const rest = b() as unknown; }); } const n: never = b();
function b() { return b; } function c() { return c(); } const n: never = b(); const m: never = c();
