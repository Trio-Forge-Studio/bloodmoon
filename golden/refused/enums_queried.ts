const enum E { A, B }
enum F { A, B }
declare namespace N { const enum G { A } }
// ---
export type T = typeof E;
export type T = typeof E.A;
export type T = typeof E["A"];
export type T = typeof N.G;
export type T = typeof N.G.A;
export type T = typeof F.A;
export type T = keyof typeof E;
let x: typeof E.B = E.B; print(x);
