// rules: @typescript-eslint/explicit-member-accessibility [{ "accessibility": "no-public" }]
declare function mark(...args: Array<unknown>): void;
export abstract class A {
	a = 1;
	public b = 1;
	private c = 1;
	public static f = 1;
	public readonly g: number = 1;
	public ["i"] = 1;
	@mark public n = 1;
	public /* why */ o = 1;
	public
	p = 1;
	public abstract q: number;
	static public r = 1;
	@mark("public") public s = 1;
	public constructor(r: number, private s: number, readonly t: number, public u: number, public readonly v = 1, @mark public readonly w: number = 2) {}
	public bb() {}
	public async *ff() {}
	public *gg() {}
	public abstract hh(): void;
	public get ll() { return 1; }
	public static set ll(a: number) {}
	public static static = 1;
	public public = 1;
}
