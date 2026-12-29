// What is wanted of an expression, passed on to what is in it.

// The static fields of a class expression are asked to be what the class is.
export const handlers: { onHit: (damage: number) => number; range: [number, string]; kind: { name: "a" } } = class {
	static onHit = damage => damage + 1;
	static range = [1, "s"];
	static kind = { name: "a" };
};

// A cast to `never` asks for `never` in every part, so these `yield`s need no type.
export function* asNever(x: number) {
	const made = { a: x++, b: yield } as never as object;
	const list = [yield x, 1] as never as number[];
	return [made, list];
}

// Neither `undefined` nor `null` is left of an `unknown` before `||`.
export function spreadUnknown(u: unknown, x: number) {
	return { ...(u || x) };
}

// The function is not tested here, but the `0` would be if it decided the `if` alone.
export function tested(x: number) {
	const none = 0;
	if (x && (none || (() => 1))) return 1;
	return 2;
}
