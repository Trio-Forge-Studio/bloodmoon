// ---
namespace A1 { export const x = 1; } namespace A1 { export const y = 1; } print(A1.x, A1.y);
function A2() {} namespace A2 { export const y = 1; } print(A2, A2.y);
namespace A3 { export const x = 1; } namespace A3 { export type T3 = number; } print(A3.x);
namespace A4 { export type T4 = number; } namespace A4 { export const x = 1; } print(A4.x);
namespace A5 { export const enum K { P } } namespace A5 { export const x = 1; } print(A5.x, A5.K.P);
namespace A6 { export type T6 = number; } namespace A6 { export type U = T6; } let a6: A6.U = 1; print(a6);
namespace A7 { export namespace B7 { export const x = 1; } } namespace A7 { export namespace B7 { export type T7 = number; } } print(A7.B7.x);
namespace A8.B8 { export const x = 1; } namespace A8.C8 { export const x = 1; } print(A8.B8.x, A8.C8.x);
declare namespace A9 { const x: number; } declare namespace A9 { const y: number; } print(A9.x, A9.y);
declare function A10(): void; declare namespace A10 { const y: number; } A10(); print(A10.y);
interface A11 { a11: number } namespace A11 { export const x = 1; } const a11: A11 = { a11: A11.x }; print(a11);
enum E12 { P } namespace E12 { export type T12 = number; } const e12: E12.T12 = E12.P; print(e12);
namespace local1 { export const x = 1; } namespace and { export const x = 1; } print(and.x); // missed: it goes by another name in Luau
namespace A15 { export const x = 1; } print(A15);
namespace A17 { export const nil = 1; } print(A17.nil); // missed: it goes by another name in Luau
namespace A18 { const nil = 1; print(nil); } // missed: it goes by another name in Luau
namespace A34 { export function f() {} } A34.f = () => {};
namespace A32 { export namespace B { export const x = 1; } } namespace A33 { export import Q = A32.B; } A33.Q = A32.B;
namespace A30 { export namespace B { export const x = 1; } } A30.B = A30.B; namespace A31 { export enum E { P } export const enum K { P } } A31.E = A31.E;
namespace A41 { export const x = 1; } namespace A42 { export import Q = A41.x; } A42.Q = 1;
enum A50 { P } namespace A50 { export const x = 1; } print(A50.P, A50.x);
declare enum A51 { P } declare namespace A51 { type T = number; } print(A51.P as A51.T);
namespace A52 { export type T = A52.P; } enum A52 { P } const a52: A52.T = A52.P; print(a52);
