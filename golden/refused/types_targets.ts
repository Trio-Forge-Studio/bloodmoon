declare const c: { readonly r: number; readonly q?: number; w?: number }; let n = 0; declare const ro: readonly number[]; declare const xs: number[];
namespace N { export const v = 1; }
function f() {} class C {} enum E { A }
// ---
{ let a = 1; let a = 2; }
{ const [a, a] = xs; }
{ const { r, q: r } = c; }
{ delete n; }
{ delete (n); }
{ delete c.r; }
{ delete c.q; }
{ delete c.w; }
{ delete c["q"]; }
{ delete ro[0]; }
{ delete N.v; }
{ [f] = [f]; }
{ [C] = [C]; }
{ [E] = [E]; }
{ [N] = [N]; }
{ f = f; C = C; }
{ const [a, b]: [number, number] = [1]; }
{ const [a, b = 2]: [number, number] = [1]; }
{ const { r: [a] } = c; }
{ let s = ""; s -= 1; s *= "a"; s += 1; }
{ c.r += "a"; }
{ c.w += 1; }
{ let q: number | undefined = undefined; q += 1; }
{ let z = {}; z += 1; }
{ let t = true; t &&= 1; t ||= 1; t ??= 1; }
