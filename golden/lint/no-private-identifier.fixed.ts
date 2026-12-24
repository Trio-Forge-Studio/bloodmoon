declare const key: string;
const dec = (...args: Array<unknown>): any => {};
class Simple {
	private x = 1;
	private static count = 0;
	private readonly fixed: number = 1;
	private static readonly both = 5;
	private accessor auto = 1;
	private method() { return this.x + this /* a */ . /* b */ fixed; }
	private async *gen() { yield this.method(); }
	static { Simple.count = 1; }
	private get got() { return this.x!; }
	private static set got2(v: number) {}
	private over(a: string): void;
	private over(a: number): void;
	private over(a: unknown) {}
	private declare told: number;
	private maybe?: number;
	plain() { this.got; this.x++; delete this.maybe; return [this["#x"], this.x2]; }
	/** Doc. */
	private doc = 1; private line = this.doc;
}
class Decorated {
	@dec private a = 1;
	@dec() private static b = 1;
	@dec @dec("a")
	private readonly c = 1;
	@dec private d() {}
	@dec private get e() { return 1; }
	@dec() private static get f() { return this.b; }
	@(dec) /* why */ private static /* more */ get g() { return 1; }
	@dec(class { private a = 1; f() { return (this as unknown as Decorated).d; } }) private h = 1;
}
class Outer {
	private x = 1;
	private y = 2;
	f() {
		return class Inner extends Outer {
			#x = 3;
			g(o: Outer) { return this.#x + o.y; }
		};
	}
	h = class { private y = 1; z = class { a(o: Outer) { return o.y + o.x; } }; };
}
class Brand { #x = 1; private y = 1; has(o: object) { return #x in o && this.y; } }
class Clash { #x = 1; x = 2; private y = 1; read() { return this.#x + this.y; } }
class Clash2 { #x = 1; "x"() {} #y = 1; ["y"]() {} #z = 1; [`z`]() {} private w = 1; }
class Clash3 { #x = 1; #y = 1; private z = 1; #w = 1; constructor(public x = 2, readonly y: number, z: number, protected override w?: number) {} }
class Clash4 { private x = 1; static x = 2; private static y = 1; y = 2; static #z = 1; static z = 1; }
class Clash5 { #x = 1; get x() { return 1; } #y = 1; accessor y = 1; #z = 1; abstract z: number; }
class Reserved { #toString() {} private static toString2() {} private name = 1; private length = 1; private prototype = 1; private caller = 1; private arguments = 1; }
class Reserved2 { static #name = 1; static #length = 1; static #prototype = 1; static #caller = 1; static #arguments = 1; private static ok = 1; }
class Based extends Simple { #x = 1; f() { return this.#x; } }
class BasedOnNull extends null { #x = 1; }
class Known { private x = 1; 1() {} "a b"() {} [2]() {} [`y`]() {} [("q")]() {} 0x10n() {} }
class Unknown { #x = 1; [key]() {} }
class Unknown2 { #x = 1; [`a${key}`] = 1; }
class Unknown3 { #x = 1; [-1] = 1; }
class Indexed { [key: string]: unknown; #x = 1; }
class IndexedStatic { static [key: string]: unknown; #x = 1; }
class WithStatic { static {} private x = 1;; }
class Undeclared { m() { return this.#nowhere; } }
class Escaped { private ab = 1; f() { return this.ab; } "\u0063" = 1; #c = 1; }
const K = class { private x = 1; f = () => this.x; };
class Computed { #x = 1; [Computed2.name]() {} }
class InHeritage extends (class { private x = 1; f() { return this.x; } }) {}
abstract class Open { #x = 1; abstract x: number; private y = 1; abstract z(): void; }
export default class { private x = 1; static f(o: { a: Simple }) { return o.a.x; } }
class Computed2 { #x = 1; ["a" + "b"] = 1; }
class Typed { private x = 1; y: Typed["y"] = 1 as never; z!: typeof this; }
abstract class Abstract { abstract #x: number; private y = 1; }
