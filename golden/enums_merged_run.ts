// Enums and namespaces of one name, of which everything is written here.
export {};
const v = 2;
enum Out { A = 3, B = v, C = A }
namespace Out { export const enum K { P = 4 } }
print(Out.B, Out.C, Out.K.P);
enum F { A = "x" } namespace F { export const enum K { P = 3 } export type T = F.A; } const f: F.T = F.A; print(f, F.K.P);
namespace H { export const enum K { P = 3 } } enum H { A } print(H.K.P, H.A);
enum E { A, B = 5 }
const all: E[] = [E.A, E.B]; print(all, E[0], E[5]);
function name(e: E) { switch (e) { case E.A: return "a"; case E.B: return "b"; } } print(name(E.A), name(E.B));
type KE = keyof typeof E; const k: KE = "B"; print(E[k]);
