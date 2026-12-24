// Writes at the end of an optional chain.
export {};
interface D { n: string; k: number; readonly r: number; m: { k: number }; l: number[] }
declare const d: D | undefined;
declare const e: D;
// ---
d?.n = "x";
d?.n += "x";
d?.n = 1;
d?.k++;
--d?.k;
e?.k++;
e?.k += 1;
e?.r = 1;
e?.r++;
d?.m.k = 1;
e?.m.k++;
d?.l[0] = 1;
d?.["n"] = "x";
(d?.k as number)++;
(d?.n) = "a";
d?.k -= 1;
d?.n ??= "x";
(d?.m)!.k = 1;
d?.m!.k = 1;
d?.k! = 1;
e?.n++;
for (d?.n of ["a"]) {}
for (d?.n of [1]) {}
for (e?.m.k of [1]) {}
for (d?.n in {}) {}
[d?.n] = ["a"];
[d?.m.k] = [1];
({ a: d?.m.k } = { a: 1 });
({ ...d?.m } = { k: 1 });
d?.n = nothing;
for (d.k in {}) {}
for (e.n in { a: 1 }) {}
let key: string; for (key in e) print(key);
if (d!.n.size() > (d?.k.size)) {}
let k: "a" | "b"; const o = { a: 1, b: 2 }; for (k in o) {}
let k: "a"; const o = { a: 1, b: 2 }; for (k in o) {}
for ([] in e) {}
for (d!.r in e) {}
for (e() in e) {}
