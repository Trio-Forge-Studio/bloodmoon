const mark = (...args: Array<unknown>): void => {};
class A {
	get x() {
		return 1;
	}
	set x(value) {}
	static get y(): number {
		return 1;
	}
	public static override get z(): number { return 1; } set z(v: number) {}
	private get "quoted"() { return 1; }
	protected get ["computed"]() { return 1; };
	get 5() { return 1; }
	@mark get marked() { return 1; }
	/** What it is. */
	get told() { return 1; }
	get get() { return 1; }
	// These are no accessors.
	getX() {}
	get = 1;
	set() {}
	accessor auto = 1;
	static readonly set = 2;
}
abstract class B {
	abstract get x(): number;
	abstract set x(value: number);
	get y() { return 1; }
}
declare class C {
	get x(): number;
	set x(value: number);
}
interface D {
	get x(): number;
	set x(value: number);
}
type E = { get x(): number };
const o = {
	get x() { return 1; },
	set x(value) {},
	get ["y"]() { return class { get inner() { return { get most() { return 1; } }; } }; },
	get: 1,
	set() {},
	async getAsync() {},
	nested: { get z() { return 1; } },
};
const K = class { static get x() { return 1; } };
print(A, B, o, K);
export { C, D, E };
