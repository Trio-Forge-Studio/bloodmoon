// rules: @typescript-eslint/no-unsafe-call
interface Named extends Function {}
interface Callable extends Function { (a: number): void }
interface Made extends Function { new (a: number): object }
interface Nothing extends Function { (): void }
export function f(a: any, b: Function, c: Named, d: Callable, e: Made, g: () => void, h: { i: any; j: Function }, k: any[], l: Nothing, m: unknown, n: { o(): any }) {
	a();
	a?.();
	(a)();
	a.b();
	a.b.c();
	a[1]();
	new a();
	new a.b(1);
	a`x`;
	b();
	c();
	d(1);
	new e(1);
	g();
	h.i();
	h?.i();
	h.j();
	k[0]();
	new b();
	new l();
	b`x`;
	(m as Function)();
	n.o()();
	n.o();
	(b as any)();
}
