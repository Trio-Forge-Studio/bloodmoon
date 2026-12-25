// What TypeScript's checker refuses by small rules of their own: statements where only
// declarations may stand, shifts, names of types, `any[...]`, `for...in` and getters in literals.
// ---
declare namespace a { interface i1 { }; interface i2 {}; } declare namespace b { if (true) {} for (;;) {} } declare namespace c { { } }
declare namespace d { return; throw 1; } declare function f() { return 1; }
enum One { A = 1 << 1, B = 1 << 32, D = 1 >> -33, F = 1 >>> 32, G = A << 40, H = 1 << (2 + 31), J = (1 << 33), K = 1 + (1 << 33) } const q = 1 << 33;
let a: any[[]]; let b: any["a"]; let c: any[() => void]; let d: any[1 | {}]; let e: any[symbol]; let f: any[undefined]; let g: any[boolean]; let h: any[object];
function foo<T>() { return ""; } class G<T> { [foo<T>()]() { } bar = { [foo<T>()]: 1 }; }
class B { static readonly [s: string]: number; static readonly [s: number]: 42 } class D extends B { static readonly [s: string]: boolean; static readonly [s: number]: 1 }
export const __esModule = 1;
class X<T> { static a: T; static b(x: T): T { const q: T = null!; return q; } static c = <T>(x: T) => x; static d = class { e: T }; m() { return class { static y: T; }; } }
namespace M { import A = B; import B = A; }
namespace A1 { export interface X { s: string } export const a = 10; } namespace B1 { const A1 = 1; import Y = A1; let z: Y.X; } namespace B2 { interface A1 {} import Y = A1; let z: Y.X; }
namespace t { export interface own { } export const v = 1; } import string = t.own; import number = t.v; namespace inner { import object = t.own; }
type I1 = { b: 1 }; type B1 = I1 extends { a: 1 } ? { x: I1["a"] } : string; type B2 = I1 extends { a: 1 } ? string : I1["a"];
declare const s: symbol; class C { [s]() { return 1; } } const n: string = null! as C[typeof s];
declare function nn(x: null): void; function f(x: unknown, y: {} | undefined) { if (typeof x === "symbol") nn(x); if (typeof y === "symbol") nn(y); }
interface II { method(args: typeof arguments): void; fn: (args: typeof arguments) => void } function ff(a: typeof arguments) {}
for (const a in 1) {} for (const a in { a: 1 }) {} for (const a in "x") {} declare const m: number | { a: 1 }; for (const a in m) {}
type TT = { abc: string }; let a1: TT.abc; type Un = TT | { abc: 2 }; let a2: Un.abc; let a3: Un.none; function g<T extends TT>(x: T.abc) {}
class S1 { static S = 1; i() {} } class S2 extends S1 { t() { super.S; super.none; } }
const o = { p: 1, get a() { return this.p; }, set a(v) { this.p = v; }, get r() { return "x"; }, set s(v: string) {}, get t() { return this.r; } }; const x1: null = o.a; const x2: null = o.t; o.r = "y"; const q: null = o;
const c = { get p1() { return 0; }, set p1(v: string) {} }; class K { get bar() { return 0; } set bar(n: string) {} get baz() { return 1; } set baz(n) { const z: null = n; } }
const c = { get b() { return this.b; } }; const d = { get self() { return d; }, prop: 1 }; const x: null = d.self.self.prop;
let y: any; let rest: any; const o = { x: 1, a: 2 }; ({ x: y, ...rest } = o);
let y; [{ ...y }] = [{ abc: 1 }];
async function* zz() { yield* 1; } async function z() { for await (const _ of { a: 1 }) {} }
