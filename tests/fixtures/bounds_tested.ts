// What is tested, joined and iterated by the bound of its type, not by the type as written.
interface Item {
	count: number;
	label?: string;
}
export function any_defined<T extends defined>(x: T, y: defined) {
	return [x ? 1 : 2, !x, x || 5, y ? 1 : 2, !y];
}
print(any_defined(0, "")[0], any_defined("", 1)[1], any_defined(0, 0)[2], any_defined("a", 0)[3], any_defined(1, 1)[4]);

export function label<T extends Item>(x: T["label"], n: number) {
	if (x) print(x);
	return !x || n;
}
print(label("", 1), label("b", 2));

export function solid<T extends number | undefined>(x: NonNullable<T>, y: T & {}) {
	return x ? !y : y;
}
print(solid<number>(0, 3), solid<number>(1, 0));

export function upper<T extends string>(x: Uppercase<T>, y: `${T}${T}`, z: `a${T}`) {
	const out = [x ? 1 : 2, y ? 1 : 2, z ? 1 : 2];
	for (const c of x) print(c);
	return out;
}
const three = upper<string>("AB" as never, "", "a");
print(three[0], three[1], three[2]);

export function narrowed<T extends string>(x: T, y: string | number) {
	return typeIs(x, "number") ? x + 1 : `${x}${y}`;
}
print(narrowed("a", 1));

export function branded(x: number & { _tag: 1 }) {
	return [x, x].join("-");
}
print(branded(4 as never));

// `Readonly<T>` of a list is a list.
export function listed<T extends unknown[]>(x: Readonly<T>) {
	for (const v of x) print(v);
	const [first, ...others] = x;
	print(x.size(), x.isEmpty(), x[0] === first, others.size(), [...x, 1].size());
	return x[x.size() - 1];
}
print(listed([1, 2, 3]));

export function mapped<T extends number[]>(x: { [K in keyof T]: string }) {
	return x.map((v) => v.upper()).join("");
}
print(mapped<[number, number]>(["a", "b"]));

export function looked<T extends number>(x: T, from: Record<string, number>) {
	return from[x];
}
print(looked(1, { a: 1 }));

export function copied<T extends { list: Item }>(x: T["list"]) {
	return { ...x }.count;
}
print(copied({ count: 7 }));
