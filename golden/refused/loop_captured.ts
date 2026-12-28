// The variable of a loop has a value in the functions inside it. Another that is only declared has none.
declare function run(f: () => void): void;
declare function take(value: unknown): void;
declare const xs: number[];
// ---
for (let x of xs) { run(() => { x++; }); }
for (let x of xs) { run(() => take(x)); }
for (let x of xs) { let y: number; run(() => take(y)); }
for (let x of xs) { let y: number; run(() => { y += x; }); }
let x: number; for (x of xs) { run(() => take(x)); }
let x: number; for (x of xs) { run(() => { x++; }); }
let x: number; for (const y of xs) { run(() => { x++; }); }
let x: number; for (const y of xs) { run(() => take(x)); }
for (let i: number; ;) { run(() => take(i)); }
for (let i: number; ;) { run(() => { i++; }); }
for (let k in { a: 1 }) { run(() => take(k)); }
for (let { length } of [{ length: 1 }]) { run(() => { length++; }); }
for (let [a, b] of [[1, 2]]) { run(() => { a += b; }); }
for (let x of xs) { class A { m() { return x; } } take(A); }
for (let x: number of xs) { run(() => take(x)); }
for (let x of xs) { run(() => { x += 1; }); }
for (let k in { a: 1 }) { run(() => { k += "b"; }); }
for (let { length: n } of [{ length: 1 }]) { run(() => take(n)); }
for (let [a, b] of [[1, 2]]) { run(() => take(a)); }
for (let y of [xs]) { for (let x of y) { run(() => { x++; take(y); }); } }
for (let y of xs) { let x: number; for (let z of xs) { run(() => take(x)); } }
for (let x of xs) { task.defer(() => print(x)); }
