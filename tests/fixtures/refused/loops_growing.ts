// A variable without a type that begins as `[]` and is put together again in a loop.
declare const more: boolean;
declare function same<T>(x: T): T;
export {};
// ---
let c = []; for (const s of [1, 2]) { c = [...c, s]; }
let c = []; for (const s of [1, 2]) { c = [...c, s]; } const q: never = c;
let c = []; for (const s of [1, "a"]) { c = [...c, s]; const q: never = c; }
let c = []; while (more) { c = [...c]; } const q: never = c;
let c = []; while (more) { c = same(c); } const q: never = c;
let c = []; while (more) { c = more ? c : [1]; } const q: never = c;
let c = []; while (more) { c = more ? [1] : ["a"]; } const q: never = c;
let c = []; while (more) { c.push(1); } const q: never = c;
let c = []; while (more) { c.push(1); c = [...c, "a"]; } const q: never = c;
let c = []; do { while (more) { c = [c]; } } while (more); const q: never = c;
let c; while (more) { c = [c]; } const q: never = c;
let c = [], d = []; while (more) { d = [...c]; c = [...d, 1]; } const q: never = c, r: never = d;
