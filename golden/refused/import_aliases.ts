// `import a = M` beside other things of its name.
// ---
let a1 = 1; namespace M1 {} import a1 = M1; print(a1);
namespace M2 { export let m = ""; } import x2 = M2.m; let x2 = ""; print(x2);
namespace M3 { export let m = ""; } import x3 = M3.m; import x3 = M3.m;
namespace M4 { export let m = ""; } let x4 = ""; import x4 = M4.m; print(x4);
namespace Z5 { export namespace M { export function bar() { return ""; } } export interface I {} } namespace A5.M { import M = Z5.M; import M = Z5.I; export function bar() {} M.bar(); }
namespace Z6.M { export function bar() { return ""; } } namespace A6.M { interface M {} import M = Z6.M; export function bar() {} M.bar(); }
import f7 = M7; namespace M7 {} class f7 {} print(new f7());
namespace N8 { export interface I { a: 1 } } import I8 = N8.I; interface I8 { b: 2 }
namespace N9 { export interface I { a: 1 } } import I9 = N9.I; const I9 = 1; const i9: I9 = { a: 1 }; print(I9, i9);
namespace N10 { export const v = 1; } import v10 = N10.v; type v10 = string; const s10: v10 = "a"; print(v10, s10);
namespace N11 { export const v = 1; } namespace A11 { export import v = N11.v; } namespace A11 { export const v = 2; }
namespace N12 { export class C {} } import C12 = N12.C; function C12() {} C12();
namespace N13 { export const enum E { A } } import E13 = N13.E; enum E13 { B }
namespace N14 { export enum E { A } } import E14 = N14.E; import E14 = N14.E; import E14 = N14.E; print(E14.A);
import x15 = Missing.a; const x15 = 1; print(x15);
namespace N16 { export namespace P { export type T = 1; } } import P16 = N16.P; namespace P16 { export const a = 1; } print(P16.a);
