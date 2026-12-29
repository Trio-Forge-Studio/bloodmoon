// rules: prefer-const [{ "ignoreReadBeforeAssign": true }]
declare function use(...args: Array<unknown>): number;
declare const list: Array<number>;
declare const pairs: Array<[number, number]>;
declare const o: { a: number; b: number; c: { d: number; e: number }; f?: number };

// Written once, where they are declared.
export const a1 = 1;
let a2: number = 2;
const a3 = () => a3;
const a4 = 1, a5 = 2;
let a6 = 1, a7 = 2, a8 = 3;
a7 = 4;
let a9 = 1, a10: number | undefined;
const/* why */a11 = 1
const
	a12 = 1;
use(a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12);
{ const a = 1; use(a); { let a = 2; a = 3; } }
export function inner(p = 1) {
	const a = p;
	p = 2;
	if (p > 1) { const b = 1; return b; } else { let c = 1; c++; }
	return () => { const d = 1; return [a, d]; };
}
export namespace Space { export const a = 1; const b = 2; use(b); }
switch (a2) { case 1: const a = 1; use(a); }

// Patterns.
const { a: b1, b: b2 } = o;
let { a: b3, b: b4 } = o;
b3 = 1;
let { a: b5, b: b6 } = o, b7 = 1;
const { c: { d: b8, e: b9 }, f: b10 = 1, ...b11 } = o;
const [b12, , [b13] = [1], ...b14] = [1, 2, [3], 4, 5] as never as [number, number, [number], ...Array<number>];
let [b15, b16] = list;
b16 = 1;
let { a: b17 } = o, { b: b18 } = o;
const { a: b19 } = use() as never as typeof o, { b: b20 } = o;
const [b21] = list, [b22] = list, b23 = 1;
let { a } = o, { b } = { b: 1 }, b24 = 1;
const { a: b25 = 1, b: b26 = b25 } = o;
use(b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15, b16, b17, b18, b19, b20, b21, b22, b23, a, b, b24, b25, b26);

// Loops.
for (const x of list) use(x);
for (const [x, y] of pairs) use(x, y);
for (let [x, y] of pairs) { use(x, y); y = 1; }
for (const { a, b = 1 } of [o]) { use(a, b); }
for (let i = 0, n = 2; i < n; i++) use(i);
for (let i = 0; i < 1;) { const j = 1; i += j; }
for (let x of list) { x += 1; use(x); }

// Written once, elsewhere.
let c1: number;
c1 = 1;
let c2: number;
if (c1) { c2 = 1; }
let c3: number;
{ let c4: number; c4 = 2; use(c4); c3 = 1; }
let c5: number, c6: number;
c5 = 1;
c6 = 2;
let c7: number;
() => { c7 = 1; };
let c8: number;
use(c8 = 1);
let c9: number, c10: number;
[c9, c10] = list;
let c11: number, c12: number;
({ a: c11, b: c12 } = o);
let c13: number;
[c13, a7] = list;
let c14: number;
[c14, list[0]] = list;
let c15: number;
({ a: c15, b: list[0] } = o);
let c16: number;
for (c16 of list) {}
let c17: number;
(c17 as number) = 1;
let c18: number;
(c18) = 1;
let c19: number;
c19 += 1;
let c20: number;
c20++;
let c21: number;
[c21 = 1] = list;
let c22: number;
switch (c1) { case 1: c22 = 1; }
if (c1) c22 = 1;
let c23: number;
use(1), c23 = 1;
let c24: number, c25 = (c24 = 1);
let c26: number;
({ c: { d: c26, e: a7 } } = o);
let c27: number, c28: number;
[c27, [c28]] = [1, [2]];
let c29: any;
c29 = 1;
let c30: number;
let c31: number | undefined;
use(c1, c2, c3, c5, c6, c7, c8, c9, c10, c11, c12, c13, c14, c15, c16, c17, c18, c19, c20, c21, c22, c23, c25, c26, c27, c28, c29, c31);
export function late(p: number, q: number) {
	let a: number;
	a = 1;
	let b: number;
	[b, p] = list;
	let c: number;
	[c, q = 2] = list;
	{ let d: number; [d, a2] = list; use(d); }
	return [a, b, c, p, q];
}
export namespace Told { let a: number; a = 1; use(a); }
export class Plain { static x = 1; static { let a: number; a = 1; const b = 2; use(a, b); } }

// Read before it is written.
let d1: number;
use(() => d1);
d1 = 1;
let d2: number | undefined, d3 = 1;
export type D2 = typeof d2;
d2 = 1;
const d4 = () => use(d4), d5 = d4;
use(d3, d5);

// Left alone.
let e1: number;
declare let e2: number;
const e3 = 1;
var e4 = 1;
let e5 = 1;
e5 = e5 + 1;
let e6 = 1;
() => e6++;
let e7 = 1;
({ e7 } = { e7: 1 });
let e8 = 1;
[e8 = 2] = list;
use(e2, e3, e4, e5, e6, e7, e8);
export { e1, c30 };
