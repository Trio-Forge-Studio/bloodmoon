export {};
declare function f(n: number): number;
let i = 0;
enum A { X = f(1), Y = A.X + f(2), Z = i++, W = i > 0 ? f(3) : f(4) }
enum B { P = [1, 2].size(), Q = "abc".size(), R = `${i}`.size() }
enum S { A = "a", B = `b${"c"}`, C = "x" + "y" }
print(A.X, A[f(1)], A[i++], B.P + i++, i, S.C);
namespace N { export let v = 1; export const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40]; export function bump() { return v++; } export enum E { K = v } }
print(N.v, N.bump(), N.v, N.E.K, N.E[N.v], N.arr[N.v++]);
N.v += N.bump(); N.v = N.bump() + N.v; N.arr[N.v] += N.bump(); N.arr[N.bump()]++;
const o = { a: N.v, b: N.bump(), c: N.v, [N.E.K]: N.v++ }; print(o);
print(N.arr.map((x) => x + N.v), N.arr.push(N.v), N.arr.size());
namespace P { export let q: number | undefined; q ??= 3; q = q + f(q++); export const r = q > 1 ? q++ : q--; }
print(P.q ?? N.v++, P.r, P.q!, -P.q!, N.v === P.q);
import Al = N.E; print(Al.K, Al[N.v], N.bump(), Al.K);
import va = N.arr; print(va[0], N.v++, va[N.v]);
function g(x = N.v, y = N.bump(), z = A.Z) { return x + y + z; } print(g(N.v, N.bump()));
print(`${N.v} ${N.bump()} ${N.v}`, [N.v, N.bump(), N.v, ...N.arr, N.v]);
N.bump(); N.v; A.X; N.arr[0]; void N.v++;
if (N.v > 1 && N.bump() > 2 || N.v < 0) { print(1); }
while (N.v++ < 3) { print(N.v); }
switch (N.v) { case N.E.K: print(1); break; case N.bump(): print(2); }
const cond = N.v > 0 ? N.bump() : N.v; print(cond);
