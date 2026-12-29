// rules: roblox-ts/no-post-fix-new
// fixes differ: the plugin's drop a `?.`, or leave it where `new` takes none, make what a call before gives, or what is no class
declare const nested: { inner?: { Class: Vector3Constructor } };
declare const maybe: Vector3Constructor | undefined;
declare function get(): { Class: Vector3Constructor };
declare const wrong: { new: number };
declare const optional: { new?: () => number };
declare const some: { new: () => number } | { other: number };
declare const indexed: { [key: string]: () => number };
declare const partial: Partial<{ new: () => number }>;
declare const callable: { new: ((a: number) => void) & { other: number } };
declare const constructs: { new: new () => number };
declare const anyNew: { new: any };
class Plain {}

export class Orphan extends Plain {
	again() {
		return super.new();
	}
}

export function broken() {
	const a = (CFrame.new)();
	const b = nested.inner?.Class.new();
	const c = CFrame.new?.();
	const d = nested?.inner!.Class.new();
	const e = CFrame?.new();
	const f = maybe?.new();
	const g = get().Class.new(1);
	return [a, b, c, d, e, f, g];
}

export function values<U extends { new: () => number }>(either: { new: () => number } | undefined, w: U | undefined) {
	return [wrong.new(), optional.new(), some.new(), indexed.new(), partial.new(), callable.new(1), constructs.new(), anyNew.new(), either.new(), w.new()];
}
