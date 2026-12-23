declare const pn: Promise<number>;
declare const ps: Promise<string>;
declare const list: Promise<number>[];
declare const n: number;
declare const maybe: Promise<number> | undefined;
interface Box<T> { load(): Promise<T>; value: T | Promise<T>; }
declare const box: Box<string>;
// ---
{ const x: Awaited<Promise<number>> = 1; }
{ const x: Awaited<Promise<number>> = "a"; } // differs: the message or its place
{ const x: Awaited<number> = 1; }
{ const x: Awaited<Promise<number> | string> = 1 as number | string; }
{ const x: Awaited<Promise<number> | string> = true; } // differs: the message or its place
{ const x: Awaited<Promise<Promise<number>>> = 1; } // differs: the message or its place
{ const x: Awaited<Promise<Promise<number>>> = pn; }
{ const a: Promise<[number, string]> = Promise.all([pn, ps]); }
{ const a: Promise<[string, string]> = Promise.all([pn, ps]); } // differs: the message or its place
{ const a: Promise<number[]> = Promise.all(list); } // wording: the message
{ const a: Promise<string[]> = Promise.all(list); } // wording: the message
{ const a: Promise<[number, string]> = Promise.all([n, ps]); }
{ async function f() { const [a, b] = await Promise.all([pn, ps]); const x: number = a; const y: string = b; } }
{ async function f() { const [a, b] = await Promise.all([pn, ps]); const x: string = a; } } // differs: the message or its place
{ async function f() { const all = await Promise.all(list); const x: number = all[0]; } } // differs: the message or its place
{ async function f() { const all = await Promise.all(list.map(async v => `${await v}`)); const x: string = all[0]; } } // differs: the message or its place
{ async function f() { const all = await Promise.all(list.map(async v => `${await v}`)); const x: number = all[0]; } } // differs: the message or its place
{ Promise.all([pn, ps]).then(([a, b]) => { const x: number = a; const y: string = b; }); }
{ Promise.all([pn, ps]).then(([a, b]) => { const x: string = a; }); } // differs: the message or its place
{ Promise.all(n); } // wording: the message
{ async function f<T>(x: T) { const y: T = await x; } } // differs: the message or its place
{ async function f<T>(x: T) { const y: Awaited<T> = await x; } }
{ async function f<T>(x: T) { return await x; } const r: Promise<number> = f(1); }
{ async function f<T>(x: T) { return x; } const r: Promise<number> = f(1); }
{ async function f<T>(x: T): Promise<T> { return x; } }
{ async function f<T>(x: T): Promise<T> { return await x; } } // differs: the message or its place
{ async function f<T>(x: Promise<T>): Promise<T> { return await x; } } // differs: the message or its place
{ async function f<T>(x: Promise<T>): Promise<T> { const y = await x; return y; } } // differs: the message or its place
{ async function f<T>(x: Promise<T>) { const y: T = await x; } } // differs: the message or its place
{ async function f<T>(x: Promise<T>) { return await x; } const r: Promise<number> = f(pn); }
{ async function f<T>(x: Promise<T>) { return await x; } const r: Promise<string> = f(pn); } // differs: the message or its place
{ async function f<T extends string>(x: T) { const y: T = await x; } }
{ async function f<T extends { a: number }>(x: T) { const y: T = await x; } }
{ async function f<T extends Promise<number>>(x: T) { const y: number = await x; } }
{ async function f<T extends Promise<number>>(x: T) { const y: string = await x; } } // differs: the message or its place
{ async function f<T extends number | Promise<number>>(x: T) { const y: number = await x; } }
{ async function f<T extends unknown>(x: T) { const y: T = await x; } } // differs: the message or its place
{ async function f<T extends defined>(x: T) { const y: T = await x; } } // differs: the message or its place
{ async function f<T>(x: T | Promise<T>) { const y: T = await x; } } // differs: the message or its place
{ async function f<T>(x: T | Promise<T>): Promise<T> { return await x; } } // differs: the message or its place
{ async function f<T>(x: T | Promise<T>): Promise<T> { return x; } }
{ async function f<T>(cb: () => Promise<T>, times: number): Promise<T> { for (let i = 0; i < times; i++) { const r = await cb(); if (r !== undefined) return r; } return cb(); } } // differs: the message or its place
{ async function f<T extends unknown[]>(...xs: T) { return Promise.all(xs); } }
{ async function f<K extends "a" | "b">(o: { a: Promise<number>; b: Promise<string> }, k: K) { const v = await o[k]; const w: number | string = v; } }
{ async function f<T extends unknown[]>(...xs: T) { return Promise.all(xs); } const r: Promise<[number, string]> = f(pn, ps); } // differs: the message or its place
{ async function f<T extends unknown[]>(...xs: T) { return Promise.all(xs); } const r: Promise<[string, string]> = f(pn, ps); } // differs: the message or its place
{ function f<T extends unknown[]>(...xs: T): T { return xs; } const r: [number, string] = f(1, "a"); }
{ function f<T extends unknown[]>(...xs: T): T { return xs; } const r: [string, string] = f(1, "a"); } // differs: the message or its place
{ function f<T>(...xs: T) { } }
{ function f<T extends string>(...xs: T) { } }
{ function f<T extends readonly unknown[]>(...xs: T) { } }
{ function f<T extends number[]>(...xs: T) { const n: number = xs[0]; } }
{ function f<T extends number[]>(...xs: T) { const n: string = xs[0]; } } // differs: the message or its place
{ async function f<T>(b: Box<T>) { const x = await b.load(); const y = await b.value; const z: Awaited<T> = x; const w: Awaited<T> = y; } }
{ async function f<T>(b: Box<T>) { const x: T = await b.load(); } } // differs: the message or its place
{ async function f<T>(b: Box<T>): Promise<T> { return b.load(); } }
{ async function f<T>(b: Box<T>): Promise<T> { return b.value; } }
{ async function f<T>(b: Box<T>): Promise<T> { return await b.value; } } // differs: the message or its place
{ async function f<T>(b: Box<T>): Promise<T> { const v = await b.value; return v; } } // differs: the message or its place
{ async function f<T>(b: Box<T>) { return b.load(); } const s: Promise<string> = f(box); }
{ async function f<T>(b: Box<T>) { return b.value; } const s: Promise<string> = f(box); }
{ async function f<T>(b: Box<T>) { return b.value; } const s: Promise<number> = f(box); } // differs: the message or its place
{ async function f<T>(b: Box<T>) { const v = await b.value; return v; } const s: Promise<string> = f(box); }
{ async function f<T>(b: Box<T>) { const v = await b.value; return [v]; } const s: Promise<string[]> = f(box); }
{ async function f<T>(b: Box<T>) { const v = await b.value; return [v]; } const s: Promise<number[]> = f(box); } // differs: the message or its place
{ async function f<T>(x: T[]) { for (const i of x) { const y: T = await i; } } } // differs: the message or its place
{ async function f<T>(x: T) { const y = await x; if (typeIs(y, "string")) { const s: string = y; } } }
{ async function f<T>(x: T | undefined) { const y = await x; if (y !== undefined) { const z: Awaited<T> = y; } } }
{ async function f<T extends object>(x: T) { const y: T = await x; } } // differs: the message or its place
{ async function f<T extends {}>(x: T) { const y: T = await x; } } // differs: the message or its place
{ async function f<T extends U, U>(x: T) { const y: U = await x; } } // differs: the message or its place
{ async function f<T extends U, U extends string>(x: T) { const y: U = await x; } }
{ async function f<T extends () => Promise<number>>(x: T) { const y: number = await x(); } }
{ async function f<F extends (...a: never[]) => unknown>(x: F) { const y: Awaited<ReturnType<F>> = 1 as never; } }
{ async function f<T extends { then: number }>(x: T) { const y: T = await x; } }
{ async function f<T>(x: T & Promise<number>) { const y: number = await x; } }
{ async function f<T>(x: Promise<T>[]) { const y = await Promise.all(x); const z: unknown[] = y; } }
{ async function f<T>(x: Promise<T>) { const y = await Promise.all([x, pn]); const z: number = y[1]; const w: Awaited<T> = y[0]; } } // differs: the message or its place
{ async function f() { const y = await Promise.all([1, "a", true]); const z: [number, string, boolean] = y; } }
{ async function f() { const y = await Promise.all([pn, maybe]); const z: number | undefined = y[1]; } }
{ async function f() { const y = await Promise.all([pn, maybe]); const z: number = y[1]; } } // differs: the message or its place
{ async function f() { const y = await Promise.all([]); const z: [] = y; } }
{ async function f() { const xs = [pn, pn] as readonly Promise<number>[]; const y = await Promise.all(xs); const z: number = y[0]; } }
{ async function f() { const y = await Promise.all<[Promise<number>, string]>([pn, "a"]); const z: string = y[1]; } }
{ async function f() { const y = await Promise.all<Promise<number>[]>([pn, pn]); const z: number = y[1]; } }
{ async function f(xs: Promise<number>[]) { const y = await Promise.all<Promise<number>[]>(xs); const z: number = y[1]; } }
{ async function f(xs: Promise<number>[]) { const y = await Promise.all([...xs]); const z: number = y[1]; } } // differs: the message or its place
{ async function f(xs: number[]) { const y = await Promise.all(xs.map(async (x) => x)); return y.size(); } }
{ async function f() { return Promise.all([pn, ps]); } const r: Promise<[number, string]> = f(); }
{ async function f(): Promise<[number, string]> { return Promise.all([pn, ps]); } }
{ async function f(): Promise<[string, string]> { return Promise.all([pn, ps]); } } // differs: the message or its place
{ const f = async <T,>(x: T) => await x; const r: Promise<number> = f(1); }
{ const f = async <T,>(x: T) => x; const r: Promise<number> = f(pn); } // differs: the message or its place
{ class C<T> { constructor(private v: T) {} async get() { return this.v; } async got() { return await this.v; } } const r: Promise<number> = new C(1).get(); const s: Promise<number> = new C(1).got(); }
{ class C<T> { constructor(private v: T) {} async get(): Promise<T> { return this.v; } } const r: Promise<string> = new C(1).get(); } // differs: the message or its place
{ type A = Awaited<ReturnType<() => Promise<string>>>; const a: A = "a"; }
{ type A = Awaited<ReturnType<() => Promise<string>>>; const a: A = 1; } // differs: the message or its place
{ type P<T> = Promise<Awaited<T>>; const a: P<Promise<number>> = pn; }
{ type P<T> = Promise<Awaited<T>>; const a: P<Promise<number>> = ps; } // differs: the message or its place
{ async function f<T>(x: T) { if (await x) { } const y = (await x) ?? 1; } }
{ async function f<T>(x: Promise<T>) { return `${await x}`; } }
{ async function f<T>(x: Promise<T>) { const { a } = await x; } } // wording: the message
{ async function f<T extends { a: number }>(x: Promise<T>) { const { a } = await x; const n: number = a; } }
{ async function f<T extends { a: Promise<number> }>(x: T) { const n: number = await x.a; } }
{ async function f<T extends { a: unknown }>(x: T) { const n: number = await x.a; } } // differs: the message or its place
{ async function f<T, K extends keyof T>(x: T, k: K) { const n: T[K] = await x[k]; } } // differs: the message or its place
{ async function f<T, K extends keyof T>(x: T, k: K) { const n: Awaited<T[K]> = await x[k]; } }
{ interface E {} async function f<T extends E>(x: T) { const y: T = await x; } } // differs: the message or its place
{ interface E { a?: number } async function f<T extends E>(x: T) { const y: T = await x; } }
{ interface E { [k: string]: number } async function f<T extends E>(x: T) { const y: T = await x; } }
{ async function f<T extends string | object>(x: T) { const y: T = await x; } } // differs: the message or its place
{ async function f<T extends string | undefined>(x: T) { const y: T = await x; } }
