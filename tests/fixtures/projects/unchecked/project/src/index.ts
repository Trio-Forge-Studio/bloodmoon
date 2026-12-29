export function numbers(list: number[], at: number) {
	const one = list[0];
	if (one) print(one);
	if (list[at]) print("there");
	const sum = (list[0] ?? 0) + (list[1] ?? 0);
	const text = list[at] ? "yes" : "no";
	for (const item of list) print(item + 1);
	list[0] = 1;
	list[at] ??= 2;
	return $tuple(sum, text);
}
export function strings(held: Record<string, string>, map: { [key: string]: number }) {
	if (held.a) print(held.a.size());
	if (map.b) print(map["c"]);
	const { d, e = "e" } = held;
	print(d ? d : "", e.size());
	const f = held.f || "none";
	return f;
}
export function taken(list: string[], pair: [string, number], rest: [number, ...string[]]) {
	const [a, b = "b", ...c] = list;
	print(a ? a : "", b.size(), c.size());
	const [d, e] = pair;
	print(d.size(), e + 1);
	const [f, g] = rest;
	print(f + 1, g ? g : "");
	let h: string | undefined;
	[h] = list;
	if (h) print(h.size());
	return pair[0].size() + rest[0];
}
export const first = [1, 2, 3].map((v, i, all) => all[i]);
const constant = [1, 2] as const;
export const whole = constant[0] + 1;
