// What TypeScript 5.9 says of the order things run in, and what it narrows that 5.5 did not.
declare const flag: boolean;
declare const anything: unknown;
declare const maybe: string | undefined;
declare function use(value: unknown): void;
declare function isBox(value: unknown): value is { n: number } | undefined;
declare function isThing(value: unknown): value is {} | null;
declare const deco: (...args: unknown[]) => (target: object, key: string, index: number) => void;
declare const mark: (...args: unknown[]) => (target: object, key: string, d: object) => void;

// ---
{ (() => use(late))(); const late = 1; }
{ (function () { use(late); })(); const late = 1; }
{ (async () => use(late))(); const late = 1; }
{ (() => () => use(late))(); const late = 1; }
{ (() => use(Late))(); class Late {} }
{ (() => new Late())(); class Late {} }
{ const f = () => new Late(); class Late {} use(f); }
{ new Late(); class Late {} }
{ if (flag) { new Late(); } class Late {} }
{ class A { x = new Late(); } class Late {} use(A); }
{ class A { static x = new Late(); } class Late {} use(A); }
{ class A { static { new Late(); } } class Late {} use(A); }
{ class A { [A.name] = 1; static name: "k" = "k"; } }
{ let t: typeof Late; class Late {} use(0 as unknown as typeof t); }
{ class A { m(@deco(late) x: number) { use(x); } } const late = 1; use(A); }
{ class A { @mark(late) m() {} } const late = 1; use(A); }
{ class A { @mark(() => late) m() {} } const late = 1; use(A); }
(() => use(E1.A))(); enum E1 { A }
const e2 = () => E2.A; enum E2 { A } use(e2);
{ const late = (() => late)(); }
{ const late = (() => () => late)(); use(late); }
{ class R { readonly x: number; constructor() { (() => { this.x = 1; })(); } } use(R); }
{ class R { readonly x: number; constructor() { this.x = 1; const f = () => { this.x = 1; }; f(); } } use(R); }
{ class R { static readonly x: number; static { this.x = 1; } } use(R); }
{ let x: number; (() => { x = 1; })(); use(x); }
{ let x: number; (async () => { x = 1; })(); use(x); }
{ let x: number; for (let i = 0; i < 3; use(x)) { x = 1; if (flag) continue; i++; } }
{ let x: number; for (let i = 0; i < 3; use(x)) { if (flag) continue; x = 1; i++; } }
{ let x: string | number = 1; for (let i = 0; i < 3; i = x) { x = "a"; if (flag) { x = 2; continue; } x = 3; } }
{ let x: string | number = 1; for (let i = 0; i < 3; i = x) { x = "a"; if (flag) { continue; } x = 3; } }
{ if (isThing(anything)) use(1); else { const n: number = anything; use(n); } }
{ if (isBox(anything)) use(1); else { const n: number = anything; use(n); } }
{ class E {} if (anything instanceof E) use(1); else { const n: number = anything; use(n); } }
{ if (maybe satisfies string | undefined) { const n: number = maybe; use(n); } }
{ if ((maybe satisfies string | undefined) !== undefined) { const n: number = maybe; use(n); } }
{ if ((typeof anything) === "string") { const n: number = anything; use(n); } }
{ if ((typeof maybe) !== ("string")) { const n: number = maybe; use(n); } }
function g1<T extends "a" | "b">(x: T): number { switch (x) { case "a": return 1; case "b": return 2; } } use(g1);
function g2<T extends "a" | "b" | "c">(x: T): number { switch (x) { case "a": return 1; case "b": return 2; } } use(g2);
function r1(): number { return flag ? 1 : "a"; } use(r1);
function r2(): number { return flag ? "b" : flag ? 1 : "a"; } use(r2);
const r3 = (): number => (flag ? "b" : 1); use(r3);
async function r4(): Promise<number> { return flag ? 1 : "a"; } use(r4);
{ class A { x = this.y; y = 1; } use(A); }
{ class A { x = this.m(); m() { return 1; } } use(A); }
{ class A { x = () => this.y; y = 1; } use(A); }
{ class A { static x = A.y; static y = 1; } use(A); }
{ class A { static x = A.m(); static m() { return 1; } } use(A); }
{ class A { static x = new A().m(); m() { return 1; } } use(A); }
{ class A { static { use(A.y); } static y = 1; } use(A); }
{ class A { static { this.y = 1; } static y: number; } use(A); }
{ class A { static y: number; static { this.y = 1; use(this.y); } } use(A); }
{ class A { y: number; x = this.y; constructor() { this.y = 1; } } use(A); }
{ class A { x = this.y; y?: number; } use(A); }
{ class A { x = this.p; constructor(public p: number) {} } use(A); }
{ class A { constructor(public p: number) {} x = this.p; } use(A); }
{ class A { x = (() => this.y)(); y = 1; } use(A); }
{ class A { x = (function (this: void) { return new A().y; })(); y = 1; } use(A); }
{ class A { x = { v: this.y }; y = 1; } use(A); }
{ class A { x = [1].map(function () { return new A().y; }); y = 1; } use(A); }
{ class A { y = this.y; } use(A); }
{ const A = class { x = A; }; use(A); }
{ const A = class { static x = A; }; use(A); }
{ const A = class { m() { return A; } }; use(A); }
{ class A { static x = foo.bar; } interface Foo { bar: number } declare const foo: Foo; use(A); }
{ class A { x = B.v; } class B { static v = 1; } use(A); }
{ class A { static x = B.v; } class B { static v = 1; } use(A); }
{ class A { static get x() { return this.v; } static v = 1; } use(A); }
{ let key: "k" | undefined = "k"; class A { [key]() {} } use(A); }
{ let key: "k"; class A { [key]() {} } use(A); }
{ let key: "k"; use({ [key]() {} }); }
{ let key: "k"; use({ [key]: 1 }); }
{ let key: "k"; class A { [key] = 1; } use(A); }
{ class A { private p = 1; } new A().p; }
{ class A { protected p = 1; } new A().p; }
{ abstract class A { abstract p: number; constructor() { use(this.p); } } use(A); }
{ const a = { b: 1 } as const; a.b = 2; }
{ const a = { b: 1 } as const; a["b"] = 2; }
{ const a = { b: 1 }; a.c; }
{ const a = { b: 1 }; a.b.c.d; }
{ const make = (v: string | undefined) => class { x = v; y = v.size(); }; use(make); }
{ const make = () => class { m() { return make(); } }; use(make); }
{ const make = () => class { x = make(); }; use(make); }
{ use(class { x: number; }); }
{ const A = class Inner { static of() { return new Inner(); } n = 1; }; const s: string = A.of().n; use(s); }
{ class K { m() { return 1; } } const k = new K(); print((k["m"] as (this: K) => number)(), (k.m as (this: string) => number)()); }
{ class A { static y: number; static { if (flag) this.y = 1; } static x = this.y; } use(A); }
{ class A { static { this.y = 1; } static x = this.y; static y: number; } use(A); }
{ class A { static x = this.y; static y: number; static { this.y = 1; } } use(A); }
{ class A { get [k]() { return 1; } static s = 1; } const k = "a"; use(A); }
{ const none = !undefined; const some = !use; let grows = !undefined; grows = flag; const n: false = none, m: true = some; use([n, m, grows]); }
{ const o = !{ a: 1 }; const p = !flag; const n: number = o, m: number = p; use([n, m]); }
{ use(({ x, y = x } = { x: 1 }) => [x, y]); }
{ use(({ pos: { x, y = x } = { x: 1 } }: { pos?: { x: number; y?: number } }) => [x, y]); }
