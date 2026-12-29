const enum CE { X = 1, Y = "why", Neg = -3 }
declare function g(n: number): number;
enum C { A = 2, D = g(A), E = g(C.A) + 1, F = "x".size() }
print(CE.Y.size(), CE.X.idiv(2), CE["X"].idiv(2), (CE.Y).size(), -CE.X, 2 ** CE.Neg, CE.Neg ** 2, `${CE.X}${CE.Y}`, CE.Y + "a", CE.X + "a");
enum Q { "a\\b" = 1, 'c"d' = 2, "nil" = 3, "end" = 4, ["zz"] = 5, "1x" = 6, [`tt`] = 7}
function h() { return Later.A; }
enum Later { A }
print(h());
{ enum Inner { A } print(Inner.A); }
const enum M { A } 
const enum M { B = 1 }
print(M.A, M.B);
declare const x: C;
if (x) print(x);
declare const l: Later;
if (l) print(l);
declare const q: Q;
if (q) print(q);
if (CE.X === 1 as number) print("one");
print(Later);
const ob = { a: CE.X, [CE.Y]: 2, [CE.X]: 3 };
enum L2 { A = "a", B = "b" }
enum LM { A = 1 << 31, B = 1 >>> 0, C = -1 >>> 0, D = 5 & 3, E = 5 ^ 1, F= "a".size() }
