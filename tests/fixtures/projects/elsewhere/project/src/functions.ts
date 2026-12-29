namespace N {
	function f(x: number) { return x; }
	export function g(x: number) { return x; }
	export const o = { f, g };
}
export namespace M {
	function f(x: number) { return x; }
	export function g(x: number) { return x; }
	export const o = { f, g, a: [f], u: f as typeof f | undefined };
}
function me(x: number) { return { me, x }; }
function gen<T>(x: T) { return x; }
export const p = N.o;
export const p2 = M.o;
export const p3 = { N: N.g };
export const p4 = { me };
export const p5 = me;
export const p6 = { gen };
export default function (x: string) { return x; }
