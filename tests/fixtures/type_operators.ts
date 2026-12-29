type Keys<T, U> = { [K in keyof T]-?: T[K] extends U ? K : never }[keyof T];
type Getters<T> = { [K in keyof T as `get_${K & string}`]: () => T[K] };
type Tail<T extends unknown[]> = T extends [unknown, ...infer R] ? R : [];

interface Part {
	name: string;
	size: number;
	tag?: string;
	order: number[];
}

interface Box {
	value?: string;
}

const part: Part = { name: "a", size: 1, order: [1, 2] };

function read<K extends "name" | "size">(key: K): Part[K] {
	return part[key];
}

const key: Keys<Part, number> = "size";
print(part[key] + 1, read("name").size(), read("size") + 1);

const getters: Getters<{ name: string; size: number }> = {
	get_name: () => part.name,
	get_size: () => part.size,
};
print(getters.get_name().upper(), getters.get_size() - 1);

const rest: Tail<[number, string, number]> = ["b", 2];
print(rest[0].size(), rest[1] * 2);

const frozen: { readonly [K in keyof Part]?: Part[K] } = part;
if (frozen.order) {
	for (const n of frozen.order) print(n);
	print(frozen.order[0]);
}
if (frozen.tag) print(frozen.tag.size());

function filled(box: Box): box is Box & { value: string } {
	return box.value !== undefined;
}
const box: Box = { value: "x" };
if (filled(box)) print(box.value.size());

type Json = string | number | Json[] | { [key: string]: Json };
const json: Json = { a: [1, "b", { c: 2 }] };
print(typeIs(json, "string"));

const pair: [left: number, right?: string] = [1];
print(pair[0], pair[1] ?? "none");
