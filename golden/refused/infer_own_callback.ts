// Variables that the callback of their own call uses, where what it returns is asked for.
export {};
declare function wait<T>(cb: () => T | undefined): T;
declare function each<T, R>(list: T[], cb: (v: T, i: number) => R): T[];
declare function on<T>(list: T[], cb: (v: T) => void): () => void;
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
