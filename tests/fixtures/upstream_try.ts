// 3194, 3202: functions given back from inside `try`, with something around them. `try_functions` has the plain ones.
export function several(a: boolean): Array<() => number> {
	for (const x of [1, 2]) {
		try {
			if (a) return [() => x];
			if (x > 1) break;
		} catch (e) {
			return [];
		}
	}
	return [];
}
export function cast() {
	try {
		return (() => 1) as () => number;
	} catch {
		return (() => 2)!;
	}
}
export function object() {
	try {
		return { f: () => 1 };
	} catch {
		return class { x = 1; };
	}
}
export function either(a: boolean) {
	try {
		return a ? () => 1 : () => 2;
	} catch {
		return a && (() => 3);
	}
}
