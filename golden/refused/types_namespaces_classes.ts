declare class D { x: number; static y: string; }
declare namespace D { const v: number; let w: number; type U = string; interface O { q: D } class In { z: U; } }
class K { a = 1; }
namespace K { export type T = number; export const enum F { P = 7 } }
// ---
D.nope; // differs: the message or its place
D.v = 2; // differs: the message or its place
D.w = "x"; // differs: the message or its place
K.G; // differs: the message or its place
let a1: K.X; // differs: the message or its place
let a2: D.U = 1; // differs: the message or its place
let a3: K.T = "x"; // differs: the message or its place
new D.In().q; // differs: the message or its place
D.In.v; // differs: the message or its place
class S1 extends D {} S1.nope; // differs: the message or its place
class S2 extends D { static v = "x"; } // wording: the message
declare class E1 { static p: number; } declare namespace E1 { const p: number; }
declare namespace E2 { class C { x: number; f(): void; constructor(q: number); } } new E2.C("a").f();
declare namespace E3 { class B { x: number } class C extends B { x: number; } } new E3.C().y; // differs: the message or its place
let a4: typeof D = K; // differs: the message or its place
K.F.Q; // differs: the message or its place
let a5: K.F = 3; // differs: the message or its place
class E4 { } namespace E4 { export type T = E4.V; } // differs: the message or its place
declare function E5(): void; declare namespace E5 { const v: number; } E5.v = 2; // differs: the message or its place
class E6 { static f() {} } declare namespace E6 { function f(): void; }
class E7 { static f = 1; } namespace E7 { export type f = number; } let a7: E7.f = "x"; // differs: the message or its place
