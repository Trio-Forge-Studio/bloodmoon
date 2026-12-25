// rules: no-undef-init
declare function use(...args: Array<unknown>): number;

let a;
let b: number | undefined;
let c, d = 1, e: string | undefined;
let f
let g;
let h /* why */ = undefined;
let i = /* why */ undefined;
let j; // why
let k // why
	;
let l;
let m = ( // why
	undefined);
let n: Array<
	number
> | undefined;
export let o;
var p = undefined;
var q: number | undefined = undefined, r = undefined;
let [s] = undefined as never, [t] = undefined;
let { u, v = undefined }: { u: number; v?: number } = undefined;
for (let i; use(i);) {}
for (let i, j = 1; use(i, j);) {}
export function inner(w = undefined, { x = undefined } = {} as { x?: number }) {
	let y;
	const z = undefined;
	return () => { let y; return [w, x, y, z]; };
}
export namespace Space {
	let y;
	export let z: unknown;
	use(y);
}

// Left alone.
const aa = undefined;
let bb = undefined!;
let cc = undefined as number | undefined;
let dd = null;
let ee: undefined;
let ff = "undefined";
let gg = [undefined];
ee = undefined;
export class Plain { a = undefined; static b: number | undefined = undefined; }
export function shadowed(undefined: number) {
	let a = undefined;
	{ let b = undefined; use(b); }
	return [a, (c: number) => { let d = undefined; return [c, d]; }];
}
export function later() {
	let a;
	{ let undefined = 1; use(undefined); }
	return a;
}
use(a, b, c, d, e, f, g, h, i, j, k, l, m, n, p, q, r, s, t, u, v, aa, bb, cc, dd, ff, gg);
