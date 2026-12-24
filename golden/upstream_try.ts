// 3194, 3202: functions given back from inside `try`.
declare function num(): number;
export function arrow(): () => number {
	const x = 7;
	try {
		return () => x;
	} catch {
		return () => -1;
	}
}
export function named() {
	try {
		return function () {
			return num();
		};
	} finally {
		print("done");
	}
}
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
export function deep() {
	try {
		return () => {
			try {
				return () => 1;
			} catch {
				return undefined;
			}
		};
	} catch {
		return undefined;
	}
}
export const later = async () => {
	try {
		return () => 1;
	} catch {
		return async () => 2;
	}
};
export function* each() {
	try {
		yield 1;
		return () => 1;
	} catch {
		return (x: number) => x;
	}
}
export function either(a: boolean) {
	try {
		return a ? () => 1 : () => 2;
	} catch {
		return a && (() => 3);
	}
}
