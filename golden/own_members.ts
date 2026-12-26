// Types that name a member, or type an index signature, by a member of their own.
interface Named<T extends "a" | "b"> {
	x: T;
	[named.x]: number;
}
declare const named: Named<"a">;

interface Loose {
	a: number;
	[key: string]: Loose[keyof Loose];
}

export function read(other: Named<"b">, loose: Loose) {
	const key: keyof Named<"b"> = "a";
	return other.a + other[key] + loose.a + loose.b;
}

export const made: Loose = { a: 1, b: 2 };
