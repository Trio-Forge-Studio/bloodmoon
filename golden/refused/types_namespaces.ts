// ---
namespace A1 { const x = 1; print(x); } print(A1.x); // differs: the message or its place
namespace A2 { export type T2 = number; } print(A2); // differs: the message or its place
namespace A3 { export type T3 = number; } let a3: A3.U; print(a3!); // differs: the message or its place
let a4: Missing.T4; print(a4!);
namespace A5 { export namespace B5 {} } let a5: A5.C5.T5; print(a5!); // differs: the message or its place
namespace A6 { export const x = 1; } A6.x = 2; // differs: the message or its place
namespace A9 { export const x = 1; } A9 = A9;
namespace A10 { export let x = 1; } A10.x = "a"; // differs: the message or its place
namespace A11 { export namespace B11 { export const x = 1; } } import C11 = A11.B11; C11 = C11;
namespace A12 { export const x = 1; } import B12 = A12.y; // differs: the message or its place
import B13 = Missing;
import B14 = Missing.x;
namespace A15 { export type T15 = number; } import B15 = A15.T15; print(B15); // differs: the message or its place
namespace A16 { export const x = 1; } import B16 = A16.x; let b16: B16; print(b16!); // differs: the message or its place
function f17() { namespace A17 { export const x = 1; } } f17(); // differs: the message or its place
if (true) { namespace A18 { export const x = 1; } } // differs: the message or its place
const A19 = 1; namespace A19 { export const x = 1; } print(A19); // differs: the message or its place
namespace A20 { export const x = 1; } const A20 = 1; print(A20); // differs: the message or its place
namespace A21 { export const x = 1; } function A21() {} print(A21); // differs: the message or its place
const B22 = 1; namespace A22 { export const x = 1; } import B22 = A22.x; print(B22); // differs: the message or its place
namespace A23 { export const x: number = "a"; } print(A23.x); // differs: the message or its place
namespace A24 { export const x = 1; export const x = 2; } print(A24.x); // differs: the message or its place
namespace A25.B25 { const x = 1; print(x); } print(A25.B25.x); // differs: the message or its place
declare namespace A26 { const x: number; } A26.x = 2; // differs: the message or its place
declare namespace A27 { const x: number; } print(A27.y); // differs: the message or its place
namespace A28 { export interface I { a28: number } } const i28: A28.I = { b28: 1 }; print(i28); // differs: the message or its place
namespace A29 { return; }
namespace A30 { export const x = 1; } print(A30.toString()); // differs: the message or its place
namespace A31 { let y = 1; export const f31 = () => y; } print(A31.y, A31.f31()); // differs: the message or its place
namespace A32 { print(x); export const x = 1; } // differs: the message or its place
namespace A33 { export let x: number; print(x); }
namespace A34 { export const enum K { A34 } } print(A34.K);
namespace A35 { export const x = 1; } type T35 = A35; print(1 as T35); // differs: the message or its place
declare module "x" { export const a13: number; } print(1); // differs: the message or its place
namespace A40 { export const enum K { P } } A40.K = A40.K; // differs: the message or its place
