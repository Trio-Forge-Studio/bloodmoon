declare let v: number;
// ---
export function a() { enum A { [v] = 1 } return A; }
export function b() { enum B { X = "x".size(), Y } return B; }
export function c() { enum C { X = "x".sub(1) } return C; }
export function d() { enum D { X = v } return D; }
export const e = () => { const enum E { X = v } return E.X; };
export const f = () => { enum F { "1" = 2 } return F; };
