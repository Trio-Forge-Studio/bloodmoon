// Lists nested behind keys that are not plain names, and rest over a type parameter.
let b = 0;
let c: number | undefined;
const src: { "a-b": [number, number]; 3: [number]; k: number[] } = { "a-b": [1, 2], 3: [3], k: [] };
const key = "k";
({ "a-b": [b, c] } = src);
print(b, c);
({ 3: [b] } = src);
print(b);
({ [key]: [b = 2] } = src);
print(b);
({ "a-b": [b] = [1, 2] } = src);
print(b);

const lists = [[42], [99]];
let at: `${number}` = "0";
[...{ [at]: [b] }] = lists;
print(b);

export function without<T extends { a: number; b: string }>(t: T) {
	const { a, ...others } = t;
	print(a);
	return others;
}
print(without({ a: 1, b: "x", c: true }).c);

export function narrowed(t: { k: "a"; v: number } | { k: "b"; w: string }) {
	const { k, ...others } = t;
	return "v" in others ? others.v : 0;
}
print(narrowed({ k: "a", v: 5 }), narrowed({ k: "b", w: "" }));
