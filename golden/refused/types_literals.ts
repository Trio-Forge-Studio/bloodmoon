declare const c: boolean;
declare const o: { a: number };
declare const u: { a: number } | { e: number };
declare function f(n: number): number;
enum E { A, B }
declare const deep: { a?: { b: number } };
// ---
{ const p = c ? {} : { ...o }; print(p.a); }
{ const p = [{ ...o }, {}]; print(p[0].a); }
{ const p = c ? { b: 1 } : { ...o }; print(p.a); }
{ const p = { ...u }; print(p.e); }
{ const p = { ...[{}, { e: 1 }][1] }; const n: number = p.e; print(n); }
{ const g = () => (c ? { a: 1 } : { b: 2 }); const n: number = g().b; print(n); }
{ print({ x: 1, ...{ x: 2 } }); }
{ (f && f)(1); }
{ const h = { f }; print(h.f ? 1 : 2, h.f ? h.f : 1); }
{ if (f) f; }
{ print(E.B ? 1 : 2); }
namespace N { export enum M { A, B } } print(N.M.B ? 1 : 2);
{ deep.a?.b!++; }
{ const B = class { x = B; }; print(B); }
{ const x = 1; { (() => y)(); const y = x; } }
{ const [p = () => p] = []; print(p); }
{ class Q { static z = w; } const w = 1; print(Q); }
const d = (n: number) => (t: object) => {}; @d(1)(2) class X {}
{ let x: string | number = 1; x += "a"; print(x); }
{ let x: 1 | 2 = 1; x = x + 1; const y: 1 | 2 = x; print(y); }
{ let x: string | number = 1; const y: number = (x ||= 2); print(y); }
{ let x: 1 = 1; x++; const y: 1 = x; print(y); }
const enum C { A } print(C.A ? 1 : 2);
class T { m() { return (this && (1 as never)).m(); } }
switch (!false) { case false: }
{ const x: false = !({} as {}); }
{ const w = o as unknown as { a: number | string }; if (typeIs(w.a, "number")) w.a += "x"; }
{ const w = o as { a: number } | undefined; w?.a++; }
