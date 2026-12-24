// A mapped type whose keys are not known says nothing of its values, so they may be falsy.
function partial<T extends object>(p?: Partial<T>, q?: { [K in keyof T]: string }) {
	if (p) print(1);
	return p && q;
}
function known<T extends { a: number }>(p: Partial<T> | undefined) {
	if (p) print(2);
	return p ? 1 : 2;
}
function byKey<K extends string>(p: { [P in K]: number } | undefined, q: Record<K, number> | undefined) {
	if (p) print(3);
	return q || p;
}
function some<K extends "a" | "b">(p: { [P in K]?: number } | undefined, q: { [P in K | "c"]?: number } | undefined) {
	if (p) print(4);
	if (q) print(5);
}
function picked<T extends { a: number; b: string }, K extends keyof T>(p: Pick<T, K> | undefined, q: Omit<T, "a"> | undefined) {
	if (p) print(6);
	if (!q) print(7);
}
function renamed<T extends object>(p: { [K in keyof T as K extends string ? `x${K}` : never]: T[K] } | undefined) {
	while (p) {
		print(8);
		break;
	}
}
function whole(p: Partial<{ a: number }> | undefined, q: Record<string, number> | undefined, r: Partial<object> | undefined) {
	if (p) print(9);
	if (q) print(10);
	if (r) print(11);
}
function listed<T extends unknown[]>(p: { [K in keyof T]: string } | undefined) {
	if (p) print(12);
}
function mixed<T extends object>(p: (Partial<T> & { x?: number }) | undefined) {
	if (p) print(13);
}
function without<T, U extends object>(p: Exclude<T, undefined>, q: Exclude<T, undefined> | undefined, r: Exclude<U, string>, s: Exclude<T, undefined> | U) {
	if (p) print(14);
	if (q) print(15);
	if (r) print(16);
	if (s) print(17);
	return p && q;
}
function chosen<T>(p: T extends string ? "" : 1, q: T extends string ? T : 0, r: Extract<T, string>) {
	if (p) print(18);
	if (q) print(19);
	if (r) print(20);
}
function found<T, F>(
	p: Awaited<T>,
	q: T extends { a: infer U } ? U : undefined,
	r: T extends (infer U extends object)[] ? U : never,
	s: F extends (...args: infer A) => infer R ? A : never,
) {
	if (p) print(21);
	if (q) print(22);
	if (r) print(23);
	if (s) print(24);
}
found<{ a: number }, () => void>({ a: 1 }, 0, undefined as never, []);
without(1, 1, {}, {});
chosen<number>(1, 0, undefined as never);
partial({}, {});
known({ a: 1 });
byKey({ a: 1 }, { a: 1 });
some({ a: 1 }, { c: 1 });
picked({ a: 1 }, undefined);
renamed({});
whole({}, {}, {});
listed([]);
mixed({});

interface Shape {
	x: number;
	y?: string;
}
class Part_ implements Partial<Shape> {
	x = 1;
}
class Read implements Readonly<Shape>, Pick<Shape, "x"> {
	x = 2;
}
class None_ implements Partial<Shape> {}
print(new Part_().x, new Read().x, new None_() !== undefined);
