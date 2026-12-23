interface Point {
	x: number;
	y: number;
	tag?: string;
	inner: { list: Array<number>; name?: string };
}
declare function point(): Point;
declare function numbers(): Array<number>;
declare function key(): string;
declare const dict: { [name: string]: number };
declare const grid: Array<Array<number>>;
let a = 1;
let b = 2;
let text = "";
let maybe: string | undefined;
let all: Array<number> = [];
const held: Point = { x: 1, y: 2, inner: { list: [] } };

// Literals on the right are written straight across.
[a, b] = [b, a];
[a, , b] = [1, 2, 3];
[a = 5, b = a] = [b, a];
[held.x, held["y"]] = [held.y, held.x];
[all[0], all[a]] = [all[a], all[0]];
[all[a++], all[b++]] = [a++, b++];
[[a], { x: b }] = [numbers(), point()];
[[a, b] = [1, 2]] = [numbers()];
[{ x: a } = point()] = [held];
[point().x, numbers()[a]] = [a, b];

// Anything else goes through a variable.
[a, b] = numbers();
[a, , b] = all;
[a = 1, b = a++] = all;
[[a, b], [, all[0]]] = grid;
[held.x = 1, held.inner.list[a] = 2] = all;
[point().x = b] = all;
[numbers()[a + 1] = b, numbers()[0]] = all;

({ x: a, y: b } = held);
({ x: a, tag: maybe, inner: { list: all } } = held);
({ x: held.y, y: held["x"] } = held);
({ tag: text = "none" } = held);
({
	inner: {
		list: [a, b = 3],
		name: text = key(),
	},
} = point());
({ [key()]: a } = dict);
({ ["a" + key()]: a, "b c": b, d: all[a++] } = dict);
({ 0: a, 1: b } = all);
({ [a]: a, [a + 1]: b } = all);
{
	let x: number;
	let y: number;
	let tag: string | undefined;
	({ x, y, tag } = held);
	({ x, y, tag = "t" } = held);
	print(x, y, tag);
}

// Empty patterns.
[] = [];
[] = [1];
[] = numbers();
[] = all;
({} = {});
({} = held);
({} = point());

// The value of the whole is the value on the right.
all = [a, b] = [b, a];
print(([a, b] = all));
print(({ x: a, y: b } = held));
export const kept = ([a] = numbers());
export const whole = ({ x: a } = point());
print(([] = all), ({} = held));
print(a, ([a, b] = [b, a]), b);
print(a++, ({ x: a } = held), a);
if (([a] = all).size() > 0) print(a);
all = [a, b] = all = numbers();
[a, b] = [a, b] = [b, a];
export const run = () => ([a, b] = all);
export const quiet = () => void ([a, b] = [b, a]);
maybe = a > 1 ? (([a] = all), "yes") : "no";
for ([a, b] = [0, 1]; a < 3; [a, b] = [a + 1, a]) print(a, b);
for ({ x: a } = held; a < 3; { x: a } = point()) print(a);

for ([a, b] of grid) print(a, b);
for ([a = 1, all[b]] of grid) print(a, b);
for ({ x: a, tag: text = "u" } of [held]) print(a);
for (held.x of all) print(held.x);
for (all[a++] of [1, 2]) print(a);
