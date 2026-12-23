export enum Num { A, B, C = 10, D, "with space", E = -5, F = 1.5, G = 1 << 3, H = A | B, I = Num.C, "J" = 2 ** 10, K = ~1, L = 7 % 4, M = 0xff, N = 1e21, O = 0.1 + 0.2, P = -0, Q = 1/3 }
enum Str { A = "a", B = "b\n\"q'", "c d" = 'c', D = `t` , E = `x${A}y`, F = A + "z", G = "n" + 1}
enum Mixed { A, B = "b", C = 3, D = "x".size(), ["e"] = 9 }
enum Empty {}
const enum CE { X = 1, Y = "why", Z = X + 1 }
declare enum DE { A, B = 4, C = "c" }
declare const enum DCE { A, B = 4, C = "c" }
print(Num.A, Num["B"], Num.E, Str.A, Str.B, Str["c d"], Mixed.D, Mixed.A, CE.X, CE["Y"], DE.A, DE.B, DCE.B, Mixed["e"]);
print(Num[0], Num[Num.A], Num["with space"]);
const n: Num = 3;
print(Num[n]);
declare const k: "A" | "B";
print(Num[k], Str[k]);
let z = Num.A;
z = Num.B;
print(Num);
function f(x: Num) {
	switch (x) { case Num.A: return 1; case Num.B: return 2; }
	return 3;
}
if (z) print(1);
declare const s: Str;
if (s) print(s);
const o = { [Num.A]: 1, [Str.A]: 2 };
print(o[Num.A], o[Str.A], o.a);
print(`${Num.A} ${Str.A}`, "x" + Str.A, Str.A + 1, Num.A + 1, "x" + Num.A);
export const a1 = Num.A, a2 = Num.N, a3 = Num.O;
print(-Num.C, Num.E + 1, Num.E ** 2, Num.C.idiv(2), Str.A.size());
