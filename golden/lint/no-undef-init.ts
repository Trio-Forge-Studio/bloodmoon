// rules: no-undef-init
declare function use(...args: Array<unknown>): number;

let a = undefined;
let b: number | undefined = undefined;
let c = undefined, d = 1, e: string | undefined = (undefined);
let f = ((undefined))
let g=undefined;
let h /* why */ = undefined;
let i = /* why */ undefined;
let j = undefined; // why
let k = undefined // why
	;
let l
	= undefined;
let m = ( // why
	undefined);
let n: Array<
	number
> | undefined = undefined;
export let o = undefined;
var p = undefined;
var q: number | undefined = undefined, r = undefined;
let [s] = undefined as never, [t] = undefined;
let { u, v = undefined }: { u: number; v?: number } = undefined;
for (let i = undefined; use(i);) {}
for (let i = undefined, j = 1; use(i, j);) {}
export function inner(w = undefined, { x = undefined } = {} as { x?: number }) {
	let y = undefined;
	const z = undefined;
	return () => { let y = undefined; return [w, x, y, z]; };
}
export namespace Space {
	let y = undefined;
	export let z: unknown = undefined;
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
	let a = undefined;
	{ let undefined = 1; use(undefined); }
	return a;
}
use(a, b, c, d, e, f, g, h, i, j, k, l, m, n, p, q, r, s, t, u, v, aa, bb, cc, dd, ff, gg);
