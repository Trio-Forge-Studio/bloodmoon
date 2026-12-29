// rules: no-unexpected-multiline
declare const o: { [key: string]: any };
declare const f: (...args: Array<unknown>) => any;
declare const tag: <T>(texts: TemplateStringsArray, ...rest: Array<unknown>) => any;
declare const a: number, b: number, g: number, gi: number, go: number;

export const calls = [
	f
	(a), f
	(), f(
		a
	), (f)
	(a), (f
	)(a), f /* one */ (a), f /* two
	*/ (a), f // three
	(a), f?.
	(a), f
	?.(a), f(a)
	(b), new f
	(a), o.x
	(a), o
	.x(a), f!
	(a), (f as any)
	(a)
];
declare function typed<T>(x: T): T;
export const types = [typed
	<number>(1), typed<number>
	(1), typed<
	number>(1)];
export const members = [o
	["a"], o["a"]
	["b"], o[
		"a"
	], (o)
	["a"], o?.
	["a"], o?.x
	["a"], ((o)
	)["a"], o!
	["a"]];
export const tags = [tag
	`a`, tag`a
	${a}`, tag /* x */ `a`, tag<number>
	`a`, tag<
	number>`a`, (tag)
	`a`, o.x
	`a`, tag
	`a${a}`];
export const divided = a
	/ b /g;
export const twice = a
	/ b /gi;
export const other = a
	/ b /go;
export const apart = a
	/ b / g;
export const same = a / b /g;
export const parens = (a
	/ b) /g;
export const inner = (a)
	/ b /g;
export const late = a /
	b /g;
export const three = a
	/ b / a /g;
class C extends f
	(a) { constructor() { super
	(a); } }
type T = Array<number>
	["length"];
export const x: T = C as never;
