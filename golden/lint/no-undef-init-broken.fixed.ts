// rules: no-undef-init
// fixes differ: without the value the variable is an `any` where it is exported or a function inside uses it
declare function use(...args: Array<unknown>): number;

export let a;
export let b: number | undefined;
export function later(on: boolean) {
	let c;
	let d: number | undefined;
	let e;
	if (on) {
		c = 1;
		d = 1;
		e = 1;
	}
	use(e);
	return () => use(c, d);
}
export function fields(on: boolean) {
	let f;
	if (on) { f = 1; }
	return class { g = f; };
}
export function loops(list: Array<number>) {
	let h;
	let i;
	for (const one of list) {
		if (one > 1) { h = one; }
		i = one;
	}
	use(h);
	return () => i;
}
export function kept() {
	let j;
	{ let j; use(j); }
	return () => { let j; return j; };
}
