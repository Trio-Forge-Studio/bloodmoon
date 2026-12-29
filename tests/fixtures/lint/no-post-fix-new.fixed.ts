declare const anything: any;
declare const loose: unknown;
declare const nothing: never;
declare const made: { new: () => number };
declare const maybe: { new: () => number } | undefined;
declare const optional: { new?: () => number };
declare const method: { new(this: void): number };
declare const both: { new: () => number } | { new: (a?: number) => string };
declare const crossed: { new: () => number } & { other: number };
declare const text: string;
declare const record: Record<"new", () => number>;
declare const nested: { inner: { Class: Vector3Constructor }; made: typeof made };
declare const list: Array<Vector3Constructor>;

export function flagged() {
	const a = new CFrame();
	const b = new Vector3(1, 2, 3);
	const c = new Instance("Part");
	const e = new nested.inner.Class(1);
	const f = new (list[0])(1);
	const g = new CFrame();
	const h = new (CFrame as unknown as typeof Vector3)();
	const i = new (CFrame!)();
	const k = new CFrame<number>(1);
	const l = new CFrame(
			// where
			1,
		);
	const m = new CFrame /* b */ ();
	const n = new (new CFrame())();
	const o = new CFrame(new Vector3(1, 2, 3));
	const s = CFrame.new!();
	return [a, b, c, e, f, g, h, i, k, l, m, n, o, s];
}

export function values() {
	return [
		new anything(),
		new loose(),
		new nothing(),
		new missing(),
		maybe!.new(),
		optional.new!(),
		new text(),
	];
}

export function left() {
	const a = made.new();
	const b = new method();
	const c = both.new();
	const d = crossed.new();
	const e = record.new();
	const g = nested.made.new();
	const h = CFrame["new"]();
	const i = made["new"]();
	const j = new CFrame();
	const k = made.new;
	const l = CFrame.new;
	const m = new CFrame.new();
	const n = CFrame.newer();
	return [a, b, c, d, e, f, g, h, i, j, k, l, m, n];
}

class Plain {}
class Static {
	static new() {
		return new Static();
	}
}
class Derived extends Static {}
class Method {
	new() {
		return 1;
	}

	again() {
		return this.new();
	}

	other() {
		return new Method().new();
	}
}
class Bare {
	again() {
		return new (this)();
	}
}
class Child extends Method {
	again() {
		return super.new();
	}
}
namespace Space {
	export class Inner {}
}

export function classes() {
	new Plain();
	Static.new();
	Derived.new();
	new Method();
	new Method().new();
	new (new Plain())();
	new Space();
	new Space.Inner();
	new ((() => Plain)())();
	new (class {})();
	return [Bare, Child];
}

export function generic<T, U extends { new: () => number }, V extends Vector3Constructor>(t: T, u: U, v: V, w: U | undefined) {
	new t();
	u.new();
	new v();
	if (w) {
		w.new();
	}
}

export function dead() {
	return 0;
	new CFrame();
	made.new();
}

print(new CFrame(), made.new());
