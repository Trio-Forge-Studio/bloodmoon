// ---
namespace N1 { export type T = 1; } import type T1 = N1.T; export type U1 = T1;
export namespace N2 { export namespace P { export type T = 1; } } export import type P2 = N2.P;
namespace N3 { export const v = 1; } import type v3 = N3.v; print(v3); // differs: the use of `v3` as a value is not reported
namespace N4 { export type T = 1; } import type type = N4.T; export type U4 = type;
import type T5 = Missing.T; export type U5 = T5;
namespace N6 { export type T = 1; } import type T6 = N6; export type U6 = T6.T; const x6: string = 1;
