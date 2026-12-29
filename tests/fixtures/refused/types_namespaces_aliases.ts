namespace A { export interface X { s: string } export const a = 10; export class C { n = 1 } }
namespace T { export interface X { s: string } }
declare namespace D { interface I { a: number } namespace I { const x: number } namespace Deep { interface J { b: number } } const v: string }
enum E { P, Q }
// ---
namespace B { const A = 1; import Y = A; }
namespace B { const A = 1; import Y = A; export const z = Y.a; }
namespace B { const A = 1; import Y = A.C; new Y(); }
namespace B { const A = 1; import Y = A.X; export const y: Y = { s: "" }; }
namespace B { const T = 1; import Y = T; export const y: Y.X = { s: "" }; }
namespace B { function A() {} import Y = A; }
namespace B { class A {} import Y = A; }
namespace B { enum A { X1 } import Y = A; print(Y.X1); }
namespace B { interface A {} import Y = A; print(Y.a); }
namespace B { const E = 1; import Y = E.P; }
namespace B { const A = 1; namespace In { import Y = A; } }
namespace B { const A = 1; { const A = 2; } import Y = A.a; print(Y); }
import string = A.X;
import number = D.I;
import any = A.C;
import boolean = E;
import undefined = A;
import symbol = A.a;
import object = T.X;
import never = T; export const n1: never.X = { s: "" };
import A1 = B1; import B1 = A1; // differs: as TypeScript 7.1 judges it
import A2 = B2; import B2 = C2; import C2 = A2; // differs: as TypeScript 7.1 judges it
import A3 = B3; import B3 = C3; import C3 = B3; // differs: as TypeScript 7.1 judges it
import A4 = A4;
import A5 = B5.X; import B5 = A5.Y; // differs: as TypeScript 7.1 judges it
namespace M { export import S = M.S; }
namespace M { export import S = N.S; } namespace N { export import S = M.S; } // differs: as TypeScript 7.1 judges it
import A6 = B6; import B6 = Missing;
const early = 1; import A7 = B7; namespace Q { import C7 = A7; } import B7 = A7; print(A7); // differs: as TypeScript 7.1 judges it
namespace x { interface c {} } export import a = x.c;
namespace x { interface c {} } import a = x.c;
namespace x { interface c {} } import a = x.c; print(a);
namespace x { interface c {} } import a = x.c; export let v: a;
namespace x { interface c {} export interface d {} } export import a = x.d;
namespace x { interface c {} const k = 1; print(k); } export import a = x.c;
namespace x { export namespace y { interface c {} } } export import a = x.y.c;
namespace x { interface c {} } namespace B { export import a = x.c; }
namespace x { interface c {} } export import a = x.b.c;
namespace x { const enum c { P } } export import a = x.c;
namespace N { import A = A; export const v = A.a; }
namespace N { import B = A; import A = T; export type Z = B.X; export const v: B.C = 1; }
namespace N { import B = A; import A = T; export const z: B.X = { s: "" }; }
namespace N { import B = A.X; const A = Missing; export const z: B = { s: "" }; }
declare namespace N { export import a = Missing.c; }
declare namespace N { export import a = T.c; }
declare namespace N { const A: number; import Y = A; import string = D.I; }
namespace N { export import string = A.a; export const v = string; } // missed: it goes by another name in Luau
namespace N { import P1 = P2; } import P2 = Missing.x;
namespace N { import P1 = N.P3; export import P3 = P1.Q; } // differs: as TypeScript 7.1 judges it
namespace N { export import P3 = O.P4; } namespace O { export import P4 = N.P3.Q; export const k = 1; } print(N.P3, O.P4); // differs: as TypeScript 7.1 judges it
namespace N { export import P = Missing.q; } let v: N.P; let w: N.P.Q = N.P.r; print(v, w);
namespace N { export import P = T.q; } let v: N.P; let w: N.P.Q = N.P.r; print(v, w);
export import A8 = B8; import B8 = Missing;
import A9 = B9; import B9 = Missing; print(A9);
import A9 = B9; import B9 = Missing.z; export const t: typeof A9 = 1;
namespace B { const A = 1; import Y = A; export const z: Y.C = new Y.C(); }
