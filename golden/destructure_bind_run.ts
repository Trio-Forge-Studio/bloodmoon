// `destructure_bind` without the line that casts a list to a text, so that it runs to its end.
interface Item {
	id: number;
	label?: string;
	at: [number, number];
	parts: Array<{ size: number; kind?: "a" | "b" }>;
}
declare function item(): Item;
declare function items(): Array<Item>;
declare function word(): string;
declare const pairs: Array<[string, number]>;
let count = 0;

// Literals keep the types of their items apart.
const [one, two] = [1, "two"];
const [three, [four, five], { six }] = [3, [4, 5], { six: 6 }];
const [seven = 7, eight = seven] = [count++, count++];
const [, skipped] = [count, count + 1];
const [first] = [word(), count];
const [spread, more] = [...pairs, ["x", 1] as [string, number]];
print(one + 1, two.size(), three, four + five, six, seven, eight, skipped, first, spread, more);

const { id, label = "none", at: [x, y], parts: [{ size, kind = "a" }, , last = { size: 1 }] } = item();
print(id, label.size(), x, y, size, kind, last.size);
const { ["at"]: [across], id: again } = item();
const { [word() === "at" ? "id" : "id"]: same } = item();
const { "id": quoted } = item();
const { [count + 1]: after, [count]: here, 0: zero } = items();
const { a = 1, b: { c = 2 } } = { b: {} as { c?: number } };
print(across, again, same, quoted, after, here, zero, a, c);

// Strings go through a matcher.
const [s1, , s2 = "z"] = word();
const [[t1, t2], t3] = [word(), word()] as Array<string>;
print(s1, s2, t1, t2, t3);
let c1: string;
let c2: string;
[c1, , c2] = word();
print(c1, c2);

// Empty patterns still run the value.
const [] = items();
const {} = item();
const [] = [];
const [] = [item()];
const {} = { a: count++ };

function plain({ id, at: [x, y] }: Item, [a, b = 2]: Array<number>, { label } = item()) {
	return id + x + y + a + b + (label ?? "").size();
}
function tail(...[a, b, , { id }]: [number, string, boolean, Item]) {
	return a + b.size() + id;
}
const arrow = (...[a = 1, [b]]: [number | undefined, Array<number>]) => a + b;
const rest = (z: number, ...[a, [b, c] = [1, 2]]: [number, [number, number] | undefined]) => z + a + b + c;
print(plain(item(), [1]), tail, arrow, rest);

for (const [name, value] of pairs) print(name, value);
for (const { id, parts: [{ size }] } of items()) print(id, size);
for (let [n = 1, m] of [[1, 2]]) {
	n += m;
	print(n);
}
for (const [ch] of [word()]) print(ch);

for (let [i, j] = [0, 10]; i < j; i++, j--) print(i, j);
for (let { id, at: [x] } = item(); id < 3; id++) {
	print(() => id, x);
}
for (let [i, n] = [0, count]; i < n; [i] = [i + 1]) {
	if (i === 2) continue;
	n = n - 1;
	print(i);
}
for (let i = 0, get = () => i; i < 3; i++) print(get());
for (let [i, twice = i * 2] = [1]; i < 3; i++) print(() => i + twice);
for (let i = 0; i < 3; i++) {
	[i] = [i + 1];
	({ i } = { i: i + 1 });
}

const later = () => p1 + p2;
const [p1, p2] = [1, 2];
const { p3, p4 } = { p3: 1, p4: 2 };
switch (count) {
	case 0:
		const [h1, h2] = [1, 2];
		print(h1);
	case 1:
		const [h3] = [3];
		print(() => h2, h3);
		const { h4 = 4 } = { h4: h3 };
	default:
		print(() => h4, later, p4);
}
export let [ex1, ex2 = item()] = items();
export const { id: ex3 } = item();
[ex1] = [ex2];
({ a: ex1 = item() } = { a: undefined as Item | undefined });
