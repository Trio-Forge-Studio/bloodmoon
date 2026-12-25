// rules: roblox-ts/lua-truthiness
// Values that wait for a type parameter with a bound.
declare abstract class Tag {
	name: string;
}

interface Box<T> {
	data?: T;
	full: T;
}

export function objects<T extends object>(value: T | undefined, box: Box<T>, sure: T, rest?: T) {
	if (!value) {
	}
	if (!box.data) {
	}
	if (box.data) {
	}
	if (!box.full || !sure) {
	}
	return rest ? 1 : 2;
}

export function classes<T extends Tag>(map: Map<string, T>, value: T | undefined, sure: T) {
	const found = map.get("a");
	if (!found) {
	}
	if (!sure) {
	}
	return value && value.name;
}

export function free<T, S extends string, N extends number, B extends boolean, O extends { a: number }>(
	value: T | undefined,
	text: S | undefined,
	count: N | undefined,
	flag: B | undefined,
	held: O["a"] | undefined,
	owner: O | undefined,
) {
	if (!value) {
	}
	if (!text) {
	}
	if (!count) {
	}
	if (!flag) {
	}
	if (!held) {
	}
	if (!owner) {
	}
	while (value ?? text) {
	}
}
