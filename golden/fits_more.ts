declare const o: { a: number }; declare const pair: readonly [1, 2] | readonly ["1", "2"]; declare const t3: readonly [number, string]; type Pt = { x: number; y: number };
{
	function f7({ a: { x = 0 } } = { a: {} }) { return x; } f7({ a: { x: 1 } });
}
{
	function f7({ a: { x = 0 } } = { a: {} }) { return x; } f7({ a: {} }); f7({ a: { x: "" } });
}
{
	function f7({ a: { x = 0 } = {} } = { a: {} }) { return x; } f7({ a: { x: 1 } }); f7({});
}
{
	function f7({ a: [x = 0] = [] } = {}) { return x; } f7({ a: [1] });
}
{
	function f7([x, y = 1] = ["a"]) { return x; } f7(["a", 1]); f7(["a"]);
}
{
	const { a: { x = 0 } } = { a: {} }; print(x);
}
{
	let a: string; let b: number; [...[a, b = 0]] = ["", 1]; print(a, b);
}
{
	let a: string; let b: number; ([a, b = 0] = ["", 1]); print(a, b);
}
{
	let a: string; let b: number; ([a, b = 0] = [""]); print(a, b);
}
{
	function g(...a: (string | number)[]) { return a; } g(...pair);
}
{
	function g<T extends unknown[]>(...a: T) { return a; } const r = g(...pair); print(r);
}
{
	function g<T extends unknown[]>(...a: T) { return a; } const r: [number, string] = g(...t3); print(r);
}
{
	function g<T extends readonly unknown[]>(...a: T) { return a; } const r: [number, string] = g(...t3); print(r);
}
{
	function g(a: number, b: number) {} g(...([1, 2]));
}
{
	function g(a: number, b: number) {} g(...[1, 2]);
}
{
	function g(a: number, b: number) {} g(...([1, 2] as const));
}
{
	((...args) => print(args))(...t3);
}
{
	((a, b) => print(a, b))(...t3);
}
{
	((a, ...b) => print(a, b))(1, "a", true);
}
{
	((a, b?) => print(a, b))(1);
}
{
	const r = ((...args) => args)(1, "2"); print(r);
}
{
	(function (a, b) { print(a, b); })(1, "a");
}
{
	const x: number[] & { length: 2 } = [1, 2];
}
{
	class G<T> { x: T; constructor(a: T) { this.x = a; const s: this = this; print(s.x); } }
}
{
	class P { protected v = 1; } class Q extends P { m(this: Q) { return this.v; } n(q: Q) { return q.v; } }
}
{
	class P { protected v = 1; m(this: P) { return this.v; } }
}
{
	class P { protected v = 1; } function f(this: P) { return this.v; }
}
{
	for (const i of [] as (Pt[] & { y: 1 }[])) print(i.x);
}
