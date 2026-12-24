// The literal type of a destructured name is made where its pattern is checked, which tells in
// the order of a later union. Every case has names of its own: all are compiled in one program.
declare const pairs: Map<string, number>;
declare const pair: [number, number];
declare const lists: [number, number][];
// ---
for (const [xaZ, xaA] of pairs) { print(xaA, xaZ); } const k: keyof { xaA: 1; xaZ: 2 } = 1;
const [xbZ, xbA] = pair; const k: keyof { xbA: 1; xbZ: 2 } = 1;
const [, xcZ, ...xcA] = [1, 2, 3]; const k: keyof { xcA: 1; xcZ: 2 } = 1;
const { xdZ: [xdM], xdA } = { xdA: 1, xdZ: [1] }; const k: keyof { xdA: 1; xdM: 2; xdZ: 3 } = 1;
declare const o: { xeA: 1; xeZ: 2 }; const { xeZ, xeA } = o; const k: keyof { xeA: 1; xeZ: 2 } = 1;
declare const o: { xfA: 1; xfZ: 2; b: 1 }; const { xfZ: xfM, ...xfA } = o; const k: keyof { xfA: 1; xfM: 1; xfZ: 2 } = 1;
function f([xgZ, xgA]: [number, number]) { print(xgA, xgZ); } const k: keyof { xgA: 1; xgZ: 2 } = 1;
function f({ xhZ, xhA }: { xhA: number; xhZ: number }) { print(xhA, xhZ); } const k: keyof { xhA: 1; xhZ: 2 } = 1;
const f = ([xiZ, xiA]: [number, number]) => xiA + xiZ; const k: keyof { xiA: 1; xiZ: 2 } = 1;
lists.forEach(([xjZ, xjA]) => print(xjA, xjZ)); const k: keyof { xjA: 1; xjZ: 2 } = 1;
const k: keyof { xkA: 1; xkZ: 2 } = 1; for (const [xkZ, xkA] of lists) print(xkZ, xkA);
const [xlZ = 1, [xlA] = [2]] = [1] as [number?, [number]?]; const k: keyof { xlA: 1; xlZ: 2 } = 1;
let xmZ: number, xmA: number; [xmZ, xmA] = pair; const k: keyof { xmA: 1; xmZ: 2 } = 1; print(xmZ, xmA);
let xnZ: number, xnA: number; ({ xnZ, xnA } = { xnA: 1, xnZ: 2 }); const k: keyof { xnA: 1; xnZ: 2 } = 1; print(xnZ, xnA);
let b: number, c: number; ({ xoZ: b, xoA: c } = { xoA: 1, xoZ: 2 }); const k: keyof { xoA: 1; xoZ: 2 } = 1; print(b, c);
class C { m([xpZ, xpA]: [number, number]) { return xpA + xpZ; } } const k: keyof { xpA: 1; xpZ: 2 } = 1; print(C);
class C { constructor({ xqZ, xqA }: { xqA: 1; xqZ: 2 }) { print(xqZ, xqA); } } const k: keyof { xqA: 1; xqZ: 2 } = 1; print(C);
function f() { const [xrZ, xrA] = pair; return xrA + xrZ; } const k: keyof { xrA: 1; xrZ: 2 } = 1; print(f());
function f() { const k: keyof { xsA: 1; xsZ: 2 } = 1; print(k); } const [xsZ, xsA] = pair;
const f = () => { const [xtZ, xtA] = pair; return xtA; }; const k: keyof { xtA: 1; xtZ: 2 } = 1; print(f());
const r = lists.map(([xuZ, xuA]) => ({ xuA, xuZ })); const k: keyof (typeof r)[number] = 1;
const r = lists.map((l) => { const [xvZ, xvA] = l; return { xvA, xvZ }; }); const k: keyof (typeof r)[number] = 1; // wording: the names in the body of a function expression are met before the end
const { "xwZ": b, "xwA": c } = { xwA: 1, xwZ: 2 }; const k: keyof { xwA: 1; xwZ: 2 } = 1;
const f = ({ xxZ, xxA } = { xxA: 1, xxZ: 2 }) => xxZ + xxA; const k: keyof { xxA: 1; xxZ: 2 } = 1;
const [q] = [1] as const, [xyZ, xyA] = pair; const k: keyof { xyA: 1; xyZ: 2 } = 1;
const any1 = undefined as unknown as { [k: string]: any }; const { xzZ, xzA } = any1; const [xzN] = any1.a; const k: keyof { xzN: 1; xzA: 1; xzZ: 2 } = 1;
