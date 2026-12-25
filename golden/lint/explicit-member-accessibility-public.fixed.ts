// rules: @typescript-eslint/explicit-member-accessibility [{ "accessibility": "no-public" }]
declare function mark(...args: Array<unknown>): void;
export abstract class A {
	a = 1;
	b = 1;
	private c = 1;
	static f = 1;
	readonly g: number = 1;
	["i"] = 1;
	@mark n = 1;
	/* why */ o = 1;
	public
	p = 1;
	abstract q: number;
	static r = 1;
	@mark("public") s = 1;
	constructor(r: number, private s: number, readonly t: number, public u: number, readonly v = 1, @mark readonly w: number = 2) {}
	bb() {}
	async *ff() {}
	*gg() {}
	abstract hh(): void;
	get ll() { return 1; }
	static set ll(a: number) {}
	static static = 1;
	public = 1;
}
