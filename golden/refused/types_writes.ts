// What roblox-ts takes for `any` where a variable without a type is written to.
declare function got(): { n: number };
declare let x: number;
// ---
let v; [v, x] = [got(), 2];
let v; v = got(); print(v.n); [x, v] = [2, got()];
let v; [, v] = [1, got()];
let v; let w; [v, w] = [got(), 2]; [w, v] = [1, got()];
let v; [v, [x]] = [got(), [2]];
