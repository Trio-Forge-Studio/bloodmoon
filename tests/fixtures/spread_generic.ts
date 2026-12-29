// Spreads of what waits for a type parameter keep it apart from what is written beside it.
export function part<T extends object, K extends keyof T>(p: Pick<T, K>, d: Partial<T>) {
	const more = { ...p, extra: 1 };
	const some = { extra: "a", ...d };
	return [more.extra, some.extra];
}

export function either<T extends object>(t: T, u?: T, w: { a: number } | T = t) {
	const one = { x: 1, ...u };
	const two = { ...w, y: 2 };
	const three = { ...(u ?? t), z: 3 };
	return [one.x, two.y, three.z];
}

export function set<S extends { items: string[] }>(s: S, item: string): S {
	return { ...s, items: [...s.items, item] };
}

export function defaults<P>(d: Partial<P>, p: P): P {
	return { ...d, ...p };
}

export function both<A extends object, B extends object>(a: A, b: B): A & B {
	return { ...a, ...b };
}

export function placed<P extends { n: number }>(p: P, q: P & { m: string }, r?: P) {
	const one = { ...p, n: 2 };
	const two = { ...q, k: 1 };
	const three = { ...r };
	return [one.n, two.m, two.k, three.n ?? 0];
}
