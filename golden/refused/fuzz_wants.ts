declare function str(on: (v: string) => unknown): void;
declare function one<T>(init: T, on: (v: T) => unknown): T;
declare function each<S extends object>(spec: { [K in keyof S]: { init: S[K]; on: (v: S[K]) => unknown } }): S;
declare const s: string;
declare const n: number;
// ---
str((v = 1) => v);
// ---
str((v = undefined) => v);
// ---
str(function (v = 1) { return v; });
// ---
one(s, (v = 1) => v);
// ---
one(n, (v = undefined) => v);
// ---
each({ a: { init: s, on: (v = 1) => v } });
// ---
each({ a: { init: s, on(v = 1) { return v; } } });
// ---
const f: (v: string) => void = (v = 1) => {};
// ---
const f: (v: string) => void = (v: string, w = x => x) => {};
// ---
const f = (w = x => x) => w;
// ---
const o: { m(v: string): void } = { m(v = 1) {} };
// ---
((v = 1) => v)("a");
// ---
one(() => 1, v => v()) + "a" + 1 - 1;
