// What a block of a namespace keeps to itself, beside what another block exports by that name.
// ---
namespace M { export let x = 2; } namespace M { let x = 3; print(x); }
namespace A { export class Point { x = 1; } } namespace A { class Point { y = 1; } export type P = Point; } const p: A.P = { x: 1 };
namespace M { export function foo() {} }⏎namespace M { namespace foo { export const x = 1; } print(foo.x); }⏎namespace M { export namespace foo { export const y = 1; } }⏎M.foo.x;
namespace M { const x = 5; }⏎namespace M { export const c = x; }
namespace M { type x = 5; export type x = 6; }
namespace M { type x = 5; }⏎namespace M { export type x = 6; }⏎namespace M { export type x = 7; type y = x; }
namespace M { export enum E { A } }⏎namespace M { enum E { B } print(E.B, E.A); }
declare namespace M { type x = 5; }⏎declare namespace M { type x = 6; }
namespace M { export type A = 1; } namespace M { type A = 2; export const a: A = 2; } const b: M.A = 1; print(M.a, b);
namespace M { export interface A { x: 1 } } namespace M { interface A { y: 2 } export const a: A = { y: 2 }; } const b: M.A = { x: 1 }; print(M.a.y, b);
namespace M { type A = 2; } namespace M { export type A = 1; } namespace M { export const a: A = 1; } print(M.a);
namespace M { export type A = 1; type B = A; const b: B = 1; } namespace M { const A = 5; print(A); } print(1);
declare namespace M { const x: number; } namespace M { const x = "a"; print(x.size()); }
declare namespace M { function f(): number; } namespace M { function f() { return "a"; } export const a: string = f(); }
namespace M { export type C = 1; } namespace M { class C { a = 1; } print(new C().a); export type D = C; } const d: M.D = { a: 1 }; const c: M.C = 1; print(d, c);
namespace M { export type E = 1; } namespace M { enum E { A } print(E.A); } const c: M.E = 1; print(c);
namespace M { export type E = 1; } namespace M { function E() { return 1; } print(E()); } const c: M.E = 1; print(c);
namespace M { export namespace N { export type A = 1; } } namespace M { namespace N { export const a = 1; } print(N.a); } const c: M.N.A = 1; print(c);
namespace M { export interface I { a: 1 } } namespace M { import I = M.J; export interface J { b: 1 } const x: I = { b: 1 }; print(x); }
namespace M { export type Id = string; } namespace M { function f<Id>(x: Id) { return x; } const Id = f(1); print(Id); }
namespace M { export type A = 1; } namespace M { export type A = 2; }
namespace M { export type A = 1; } namespace M { type A = 2; type A = 3; }
namespace M { export type A = 1; type A = 2; }
namespace M { export interface A { a: 1 } interface A { b: 1 } }
namespace M { export const x = 1; const x = 2; }
namespace M { export type A = 1; } namespace M { namespace N { type A = 2; export const a: A = 2; } export const z: A = 1; print(N.a); } print(M.z);
namespace A.B { export type X = 1; } namespace A.B { type X = 2; export const x: X = 2; } const y: A.B.X = 1; print(A.B.x, y);
namespace A { export interface B { q: 1 } } namespace A { class B { z = 1; } interface B { w: 1 } const b = new B(); print(b.z); } const y: A.B = { q: 1 }; print(y);
declare namespace M { export type A = 1; type B = 2; export {}; } namespace M { type B = 3; export const b: B = 3; } print(M.b);
namespace M { export type A = 1; } namespace M { export const A = 2; const q: A = 1; print(q); } print(M.A);
namespace N { export type T = 1; } namespace N { type T = 2; export type U = T; } namespace N { export type V = T; } const u: N.U = 2; const v: N.V = 1; print(u, v);
export namespace types { export interface Point { x: number } } export namespace types { interface Point { y: string } export type Other = Point; } const a: types.Other = { y: "" }; print(a);
enum E { A } enum E { B = 1 } enum E { C = 2 } print(E.A, E.B);
namespace M { export const a = 1; } namespace M { export const b = 1; } namespace M { export const c = 1; }
namespace M { export const a = 1; var q = 1; } namespace M { export const b = null; }
namespace M { null; } enum E { A } enum E { B = 1 } enum F { A } namespace G { export const a = 1; } namespace G { eval("1"); }
