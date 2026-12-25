// rules: @typescript-eslint/explicit-member-accessibility
declare function mark(...args: Array<unknown>): void;
const key = "k";
export abstract class A {
	a = 1;
	public b = 1;
	private c = 1;
	protected d = 1;
	static e = 1;
	public static f = 1;
	readonly g: number = 1;
	#h = 1;
	["i"] = 1;
	[key] = 1;
	"j" = 1;
	"j k" = 1;
	12 = 1;
	@mark l = 1;
	@mark /* why */ static readonly m = 1;
	@mark public n = 1;
	declare o: number;
	abstract p: number;
	accessor q = 1;
	constructor(r: number, private s: number, readonly t: number, public u: number, public readonly v = 1, readonly w: number = 2) {}
	aa() {}
	public bb() {}
	static cc() {}
	async dd() {}
	*ee() {}
	static async *ff() {}
	abstract gg(): void;
	#hh() {}
	["ii"]() {}
	[key + "b"]() {}
	@mark jj() {}
	get kk() { return 1; }
	set kk(a: number) {}
	public get ll() { return 1; }
	static get mm() { return 1; }
	override nn() {}
	oo(): void;
	oo(a?: number): void {}
	[name: string]: unknown;
	static {}
	public = 1;
	static static = 1;
	get() {}
}
class B { "constructor"() {} }
class C { constructor() {} }
class D { public constructor() {} }
class E { private constructor() {} }
const F = class { a = 1; };
