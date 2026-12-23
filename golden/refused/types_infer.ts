// What a call works out: type parameters, the types of functions given as arguments, and
// which overload is meant.
export {};

declare function id<T>(x: T): T;
declare function pair<T>(a: T, b: T): T;
declare function wrap<T>(x: T): { v: T };
declare function first<T>(xs: Array<T>): T;
declare function prim<T extends string | number>(x: T): T;
declare function list<T>(...xs: Array<T>): Array<T>;
declare function tuple<T extends Array<unknown>>(...xs: T): T;
declare function apply<A, B>(x: A, f: (x: A) => B): B;
declare function applyLate<A, B>(f: (x: A) => B, x: A): B;
declare function pipe<A, B, C>(f: (a: A) => B, g: (b: B) => C): (a: A) => C;
declare function make<T>(f: () => T): T;
declare function box<T>(x: T): { boxed: T };
declare function config<S, A>(o: { state: S; act: (s: S) => A; done: (a: A) => void }): [S, A];
declare function setup<P>(o: { produce: (n: number) => P; consume: (p: P) => void }): P;
declare function keyed<T, K extends keyof T>(o: T, k: K): T[K];
declare function fallback<T = string>(x?: T): T;
declare function bounded<T extends { id: number }>(x: T): T;
declare function noInfer<T extends string>(all: Array<T>, one: NoInfer<T>): T;
declare function constant<const T>(x: T): T;
declare function constantList<const T extends ReadonlyArray<unknown>>(x: T): T;
declare function unbox<T>(o: { [K in keyof T]: { boxed: T[K] } }): T;
declare function each<T>(xs: ReadonlyArray<T>, f: (x: T, i: number) => void): void;
declare function curry<A extends Array<unknown>, R>(f: (...args: A) => R): (...args: A) => R;
declare function promised<T>(x: T | { get: () => T }): T;
declare function compare<T>(a: T, f: (a: T, b: T) => boolean): T;
declare function merge<A, B>(a: A, b: B): A & B;
declare function on(name: "a", f: (x: number) => void): 1;
declare function on(name: "b", f: (x: string) => void): 2;
declare function many(x: string): string;
declare function many(x: number, y: number): number;
declare function many(x: number, y: number, z: number, w: number): boolean;
declare function one(x: number, y?: string): void;
declare function rest(x: number, ...ys: Array<string>): void;
declare function two<A, B>(a: A, b: B): void;
declare const some: { n?: number; s: string };
declare const nums: Array<number>;
declare const point: [number, string];
declare const either: string | number;
declare function through<T>(f: (x: number) => T, g: (x: T) => void): T;
type Without<T, U> = T extends U ? never : T;
declare function known<T extends { a: string; b: (x: string) => void }>(o: { [K in Without<keyof T, "b">]: T[K] } & { b: (y: number) => void }): void;
declare function indexed<T>(o: { [k: string]: (x: number) => void } & { cb: (s: string) => void } & T): void;
declare const loose: { a: number; b?: string };
declare const tight: { a: number };
declare const anything: any;
declare function feed<T>(v: T, f: (x: T) => void): T;
declare function outer<T>(a: T, b: { v: T }): T;
declare function renamed<T extends { a: number; skip: string }>(o: { [K in keyof T as Without<K, "skip">]: (v: T[K]) => void }): void;
// ---
{ const x: undefined = id(1); }
{ let x: undefined = id(1); }
{ const x: undefined = pair(1, 2); }
{ const x: undefined = pair(1, "a"); }
{ const x: undefined = pair({ a: 1 }, { a: 2, b: 3 }); }
{ const x: undefined = pair<number | string>(1, "a"); }
{ const x: undefined = wrap("a"); }
{ const x: undefined = first([1, 2]); }
{ const x: undefined = first([1, "a"]); }
{ const x: undefined = prim("a"); }
{ let x: undefined = prim(either); }
{ const x: undefined = prim(true); }
{ const x: undefined = list(1, 2, 3); }
{ const x: undefined = list(1, "a"); }
{ const x: undefined = tuple(1, "a", true); }
{ const x: undefined = tuple(1, ...nums, "z"); }
{ const x: undefined = tuple(...point, true); }
{ const x: undefined = apply(1, n => n + 1); }
{ const x: undefined = apply("a", s => ({ s, n: s.size() })); }
{ const x: undefined = applyLate(n => n, 1); }
{ const x: undefined = applyLate((n: number) => [n], 1); }
{ const x: undefined = applyLate((n: string) => [n], 1); }
{ const x: undefined = pipe((s: string) => s.size(), n => n > 1); }
{ const x: undefined = pipe(box, box); }
{ const x: undefined = pipe(list, box); }
{ const x: undefined = pipe((s: string) => s, box); }
{ const x: undefined = pipe(box, b => b.boxed); }
{ const x: undefined = make(() => 1); }
{ const x: undefined = make(() => (either === 1 ? "a" : 2)); }
{ const x: undefined = make(() => ({ kind: "a" })); }
{ const x: undefined = config({ state: 1, act: s => `${s}`, done: a => a.size() }); }
{ const x: undefined = config({ act: s => `${s}`, done: a => a.size(), state: 1 }); }
{ const x: undefined = setup({ produce: n => [n], consume: p => p.size() }); }
{ const x: undefined = setup({ consume: p => p.size(), produce: n => [n] }); }
{ const x: undefined = setup({ produce: () => 1, consume: p => p.nope }); } // differs: Bloodmoon points at the whole access
{ const x: undefined = keyed({ a: 1, b: "b" }, "b"); }
{ const x: undefined = keyed({ a: 1, b: "b" }, "c"); }
{ const x: undefined = fallback(); }
{ const x: undefined = fallback(1); }
{ const x: number = fallback(); }
{ const x: undefined = bounded({ id: 1, name: "n" }); }
{ const x: undefined = bounded({ name: "n" }); }
{ const x: undefined = noInfer(["a", "b"], "a"); }
{ const x: undefined = noInfer(["a", "b"], "c"); }
{ const x: undefined = constant({ a: 1, b: ["x", 2] }); }
{ const x: undefined = constant([1, "a"]); }
{ const x: undefined = constantList([1, { a: "a" }]); }
{ const x: undefined = unbox({ a: { boxed: 1 }, b: { boxed: "s" } }); }
{ each([1, 2], (x, i, extra) => {}); }
{ each(["a"], x => x.nope); } // differs: Bloodmoon points at the whole access
{ const x: undefined = curry((a: number, b?: string) => a); } // wording: how a type is shown
{ const x: undefined = curry(id); }
{ const x: undefined = curry((...all: [number, string]) => all); }
{ const x: undefined = promised({ get: () => 1 }); }
{ const x: undefined = promised(1); }
{ const x: undefined = compare({ a: 1 }, (p, q) => p.a > q.a); }
{ const x: undefined = merge({ a: 1 }, { b: "s" }); }
{ const x: undefined = merge(some, { extra: some.n }); }
{ on("a", x => x.size()); } // differs: Bloodmoon points at the whole access
{ on("b", x => x.nope); } // differs: Bloodmoon points at the whole access
{ on("c", x => x); }
{ const x: undefined = on("a", x => {}); }
{ many(); }
{ many(1); }
{ many(1, 2, 3); }
{ many(true); }
{ many(1, "a"); }
{ one(); }
{ one(1, "a", 2); }
{ one("a"); }
{ one(1, 2); }
{ one(...nums); }
{ one(...point); }
{ one(...point, 3); }
{ rest(); }
{ rest(1, "a", 2); }
{ rest(1, ...nums); }
{ rest(...nums); }
{ two<number>(1, 2); }
{ two<number, string>(1, 2); }
{ two<number, string, boolean>(1, "a"); }
{ one<number>(1); }
{ const x: undefined = [1, 2].map(n => `${n}`); }
{ const x: undefined = [1, 2].filter((n): n is 1 => n === 1); }
{ const x: undefined = [1, 2].reduce((sum, n) => sum + n, 0); }
{ const x: undefined = ["a"].reduce((all, s) => all.set(s, 1), new Map<string, number>()); }
{ const x: undefined = new Map([["a", 1], ["b", 2]]); }
{ const x: undefined = new Set(["a", "b"]); }
{ const x: undefined = new Map([["a", 1], ["b", "c"]]); }
{ const x: Array<1 | 2> = list(1, 2); }
{ const x: { v: "a" | "b" } = wrap("a"); }
{ const x: { v: "a" | "b" } = wrap("c"); }
{ const x: (n: number) => string = id(n => n); }
{ const f: (n: number) => void = n => n.nope; } // differs: Bloodmoon points at the whole access
{ const f: { (n: number): void; (s: string): void } = n => n; }
{ const f: ((n: number) => void) | ((n: number, m: string) => void) = n => n.nope; }
{ const f: ((n: number) => void) | ((n: string) => void) = n => n; }
{ const f: (n: number) => void = (n, m) => {}; }
{ const f: (n: number) => string = n => n; }
{ const f: (n: number) => { a: string } = n => ({ a: n }); }
{ const f: (n: number) => { a: string } = n => ({ a: "a", b: 1 }); }
{ const f: () => [number, string] = () => [1, 2]; }
{ const f: (...xs: [number, string]) => void = (...ys) => ys.nope; } // differs: Bloodmoon points at the whole access
{ const f: (...xs: Array<number>) => void = (x, ...ys) => ys.nope; } // differs: Bloodmoon points at the whole access
{ const f = (x: number, y) => x; }
{ const f = (...xs) => xs; }
{ const f: (this: { n: number }) => void = function () { this.nope; }; } // differs: Bloodmoon points at the whole access
{ const o: { f(this: { n: number }): void } = { f() { this.nope; } }; } // differs: Bloodmoon points at the whole access
{ const o = { n: 1, f() { return this.nope; } }; } // differs: Bloodmoon points at the whole access
{ const o: { n: number; f(): void } & ThisType<{ extra: string }> = { n: 1, f() { this.extra.nope; } }; } // differs: Bloodmoon points at the whole access
{ function deep<T>(x: T): T { return deep(x); } const x: undefined = deep(1); }
{ function swap<A, B>(a: A, b: B): [B, A] { return swap<B, A>(b, a); } function wrong<A, B>(a: A, b: B): [B, A] { return [a, b]; } }
{ function use<T>(x: T, f: (x: T) => void) { apply(x, f); apply(x, y => { const z: undefined = y; }); } }
{ const x: undefined = through((x): string => "a", v => { const s: number = v; }); }
{ known({ a: "x", b: y => { const s: string = y; } }); }
{ indexed({ cb: s => { const n: number = s; }, other: n => { const s: string = n; } }); } // wording: how a type is shown
{ const x: undefined = pair(loose, tight); }
{ const x: undefined = pair(tight, loose); }
{ const x: undefined = feed(anything, (x: number) => {}); }
{ const x: undefined = feed([], (x: Array<number>) => {}); }
{ const x: undefined = outer(1, wrap(2)); }
{ const x: undefined = outer<number | string>(1, wrap("a")); }
{ const x: undefined = outer(1, wrap("a")); }
{ renamed({ a: v => { const s: string = v; } }); }
{ function f({ a, b = 1 } = { a: 2 }) { return a + b; } f({ a: 1, b: 3 }); f({ a: 1, b: "x" }); }
{ function f([a, b = "x"] = [1]) { return b; } const x: undefined = f; } // wording: how a type is shown
{ function f([m, n] = [1]) { return m; } }
{ function f({ p: { q = 1 } = {}, r = "a" } = {}) { return q; } f({ p: { q: 2 } }); f({ r: 1 }); }
{ const { cb = (x: number) => {} } = { cb: x => { const s: string = x; } }; }
{ interface F { (x: unknown): 1; (x: number): 2; new (x: unknown): 3[]; new (x: number): 4[] } const f = undefined! as F; const a: undefined = f(1); const b: undefined = new f(1); }
{ interface F { m(x: unknown): 1; m(x: number): 2; } interface F { m(x: string): 3; m(x: "a"): 4; } const f = undefined! as F; const a: undefined = f.m(1); const b: undefined = f.m("b"); const c: undefined = f.m("a"); }
{ class C { m(x: unknown): 1; m(x: number): 2; m(x: unknown): unknown { return x; } } const a: undefined = new C().m(1); }
{ const v = undefined! as { f<S>(p: number): S | undefined }; const a: undefined = id(v.f(1)); }
{ const a: undefined = id([1].find(() => true)); const b: undefined = id([1].find((x): x is 1 => true)); }
{ const a: undefined = wrap([1, 2].map(n => id([`${n}`]))); }
{ class A { m(this: A) { return 1; } } const a = new A(); const x: undefined = (a["m" as never] as (this: A) => string)(); }
{ const an: any[] = []; an.push(() => value => value); }
{ const grown = []; grown.push(() => value => value); }
{ const g: any = () => value => value; }
{ const xs: Array<number | undefined> = []; const v: Array<string> = xs.filter(x => x !== undefined); }
{ const xs: Array<number | string> = []; const isNum = (x: string | number) => typeIs(x, "number"); const v: Array<string> = xs.filter(isNum); }
{ const m = new Map([["a", new Vector3()], [1, new Vector3()]]); }
