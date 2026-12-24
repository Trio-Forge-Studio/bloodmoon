declare const key: string;
const dec = (...args: Array<unknown>): any => {};
class Simple {
	#x = 1;
	static #count = 0;
	readonly #fixed: number = 1;
	static readonly #both = 5;
	accessor #auto = 1;
	#method() { return this.#x + this /* a */ . /* b */ #fixed; }
	async *#gen() { yield this.#method(); }
	static { Simple.#count = 1; }
	get #got() { return this.#x!; }
	static set #got2(v: number) {}
	#over(a: string): void;
	#over(a: number): void;
	#over(a: unknown) {}
	declare #told: number;
	#maybe?: number;
	plain() { this.#got; this.#x++; delete this.#maybe; return [this["#x"], this.x2]; }
	/** Doc. */
	#doc = 1; #line = this.#doc;
}
class Decorated {
	@dec #a = 1;
	@dec() static #b = 1;
	@dec @dec("a")
	readonly #c = 1;
	@dec #d() {}
	@dec get #e() { return 1; }
	@dec() static get #f() { return this.#b; }
	@(dec) /* why */ static /* more */ get #g() { return 1; }
	@dec(class { #a = 1; f() { return (this as unknown as Decorated).#d; } }) #h = 1;
}
class Outer {
	#x = 1;
	#y = 2;
	f() {
		return class Inner extends Outer {
			#x = 3;
			g(o: Outer) { return this.#x + o.#y; }
		};
	}
	h = class { #y = 1; z = class { a(o: Outer) { return o.#y + o.#x; } }; };
}
class Brand { #x = 1; #y = 1; has(o: object) { return #x in o && this.#y; } }
class Clash { #x = 1; x = 2; #y = 1; read() { return this.#x + this.#y; } }
class Clash2 { #x = 1; "x"() {} #y = 1; ["y"]() {} #z = 1; [`z`]() {} #w = 1; }
class Clash3 { #x = 1; #y = 1; #z = 1; #w = 1; constructor(public x = 2, readonly y: number, z: number, protected override w?: number) {} }
class Clash4 { #x = 1; static x = 2; static #y = 1; y = 2; static #z = 1; static z = 1; }
class Clash5 { #x = 1; get x() { return 1; } #y = 1; accessor y = 1; #z = 1; abstract z: number; }
class Reserved { #toString() {} static #toString2() {} #name = 1; #length = 1; #prototype = 1; #caller = 1; #arguments = 1; }
class Reserved2 { static #name = 1; static #length = 1; static #prototype = 1; static #caller = 1; static #arguments = 1; static #ok = 1; }
class Based extends Simple { #x = 1; f() { return this.#x; } }
class BasedOnNull extends null { #x = 1; }
class Known { #x = 1; 1() {} "a b"() {} [2]() {} [`y`]() {} [("q")]() {} 0x10n() {} }
class Unknown { #x = 1; [key]() {} }
class Unknown2 { #x = 1; [`a${key}`] = 1; }
class Unknown3 { #x = 1; [-1] = 1; }
class Indexed { [key: string]: unknown; #x = 1; }
class IndexedStatic { static [key: string]: unknown; #x = 1; }
class WithStatic { static {} #x = 1;; }
class Undeclared { m() { return this.#nowhere; } }
class Escaped { #\u0061b = 1; f() { return this.#ab; } "\u0063" = 1; #c = 1; }
const K = class { #x = 1; f = () => this.#x; };
class Computed { #x = 1; [Computed2.name]() {} }
class InHeritage extends (class { #x = 1; f() { return this.#x; } }) {}
abstract class Open { #x = 1; abstract x: number; #y = 1; abstract z(): void; }
export default class { #x = 1; static f(o: { a: Simple }) { return o.a.#x; } }
class Computed2 { #x = 1; ["a" + "b"] = 1; }
class Typed { #x = 1; y: Typed["y"] = 1 as never; z!: typeof this; }
abstract class Abstract { abstract #x: number; #y = 1; }
