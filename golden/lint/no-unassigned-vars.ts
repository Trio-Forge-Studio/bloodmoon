// rules: no-unassigned-vars
declare function use(...args: Array<unknown>): number;
declare const list: Array<number>;

let a: number | undefined;
let b;
let c: number | undefined, d = 1, e: string | undefined;
var f: number | undefined;
let g!: number;
export let h: number | undefined;
let i: number | undefined;
let j: { k: number } | undefined;
let k: number | undefined;
let l: number | undefined;
use(a, b, c, d, e, f, g, h);
export type I = typeof i;
use(j!.k, `${k}`);
j!.k = 1;
export { l };
export function inner() {
	let m: number | undefined;
	let n: (() => void) | undefined;
	n?.();
	return () => m;
}
export namespace Space {
	let o: number | undefined;
	use(o);
	{ let p: number | undefined; use({ p }); }
}

// Left alone.
let q: number | undefined;
let r: number | undefined;
let s: number | undefined;
let t: number | undefined;
let u: number | undefined;
let v: number | undefined;
let w: number | undefined;
let x: any;
let y: number;
export let z: number | undefined;
r = 1;
[s] = list;
({ t } = { t: 1 });
for (u of list) {}
v!++;
w ??= 1;
(x as number) = 1;
use(r, s, t, u, v, w, x);
export const set = (y = 1);
for (const one of list) use(one);
for (let one of list) use(one);
declare let known: number;
use(known);
declare module "elsewhere" {
	let inside: number;
	export type Inside = typeof inside;
}
declare namespace Told {
	let inside: number;
	namespace More { let more: number; export type Deep = typeof more; }
	export type Inside = typeof inside;
}
declare global {
	let everywhere: number;
	type Everywhere = typeof everywhere;
}
try { use(); } catch (caught) { use(caught); }
