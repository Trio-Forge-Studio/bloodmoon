// Kinds of values in places that treat them in a way of their own.

declare enum Mode {
	Off,
	On,
}
declare function mode(): Mode;
declare function pair(): LuaTuple<[number, string]>;
declare function run<T>(callback: (value: unknown) => T): T;

// A class made where only the return type of what is around it asks for its type.
export function made(take: (value: unknown) => number) {
	return take(
		class {
			value = 1;
			read() {
				return this.value;
			}
		},
	);
}

export const alsoMade = (take: (value: unknown) => number) => take(class { read() { return 1; } });

// The type of a cast is that of the default, not what the call in it gives.
export const cast = (value = pair() as unknown) => value;
export const kept = (value = pair()) => value;
export const parted = (value = (pair())) => value;
export function castInside(value = pair() as readonly unknown[]) {
	const held = value;
	return held;
}

// What `&&` keeps of an enum whose members are not known is nothing.
export function tested(flag: boolean) {
	if (mode() && flag) print(1);
	const last = mode() && 1;
	if (last) print(last);
	const first = mode() || 2;
	if (first) print(first);
}

// roblox-ts leaves the function a `try` returns to that function.
export function leaves(flag: boolean, list: number[]) {
	try {
		return () => flag;
	} catch {
		return function () {
			return list;
		};
	} finally {
		print(1);
	}
}

export function leavesTwice(flag: boolean) {
	try {
		if (flag) return () => flag;
		return (() => flag);
	} catch {
		return class {};
	}
}

export function leavesLoop(flag: boolean, list: number[]) {
	for (const item of list) {
		try {
			if (flag) return () => item;
			break;
		} catch {
			return item;
		}
	}
	return run(() => 1);
}

// Two of the same count as two: of what one may be, the wider kind is left.
export function twice(value: defined | LuaTuple<[number, string]>, flag: boolean) {
	return [flag ? value : value, [value, value][0]];
}
export const either = (value: defined | LuaTuple<[number, string]>, flag: boolean) => (flag ? value : value);
export const taken = (value: defined | LuaTuple<[number, string]>) => [value, value][1];

// A tuple spread into an object is still a list.
export function spreadPair(index: number) {
	const held = { ...pair() };
	const named = { ...pair(), name: "a" };
	return [held[0], held[index], held.size(), named[1]];
}
