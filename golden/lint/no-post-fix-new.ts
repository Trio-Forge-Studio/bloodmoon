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
	const a = CFrame.new();
	const b = Vector3.new(1, 2, 3);
	const c = Instance.new("Part");
	const e = nested.inner.Class.new(1);
	const f = list[0].new(1);
	const g = (CFrame).new();
	const h = (CFrame as unknown as typeof Vector3).new();
	const i = CFrame!.new();
	const k = CFrame.new<number>(1);
	const l = CFrame
		.new(
			// where
			1,
		);
	const m = CFrame . /* a */ new /* b */ ();
	const n = CFrame.new().new();
	const o = CFrame.new(Vector3.new(1, 2, 3));
	const s = CFrame.new!();
	return [a, b, c, e, f, g, h, i, k, l, m, n, o, s];
}

export function values() {
	return [
		anything.new(),
		loose.new(),
		nothing.new(),
		missing.new(),
		maybe!.new(),
		optional.new!(),
		text.new(),
	];
}

export function left() {
	const a = made.new();
	const b = method.new();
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
		return this.new();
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
	Plain.new();
	Static.new();
	Derived.new();
	Method.new();
	new Method().new();
	new Plain().new();
	Space.new();
	Space.Inner.new();
	(() => Plain)().new();
	(class {}).new();
	return [Bare, Child];
}

export function generic<T, U extends { new: () => number }, V extends Vector3Constructor>(t: T, u: U, v: V, w: U | undefined) {
	t.new();
	u.new();
	v.new();
	if (w) {
		w.new();
	}
}

export function dead() {
	return 0;
	CFrame.new();
	made.new();
}

print(CFrame.new(), made.new());
