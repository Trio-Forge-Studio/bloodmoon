// Third round: shapes the other fixtures leave out.
interface Animal {
	name: string;
	sound(): string;
	age?: number;
}
type Op = "add" | "sub" | "mul";
type Tree = { value: number; left?: Tree; right?: Tree };
function insert(tree: Tree | undefined, value: number): Tree {
	if (!tree) return { value };
	if (value < tree.value) tree.left = insert(tree.left, value);
	else tree.right = insert(tree.right, value);
	return tree;
}
function walk(tree: Tree | undefined, visit: (n: number) => void): void {
	if (tree === undefined) return;
	walk(tree.left, visit);
	visit(tree.value);
	walk(tree.right, visit);
}
let root: Tree | undefined;
for (const v of [5, 2, 8, 1]) root = insert(root, v);
walk(root, n => print(n));
function apply(op: Op, a: number, b: number): number {
	switch (op) {
		case "add":
			return a + b;
		case "sub":
			return a - b;
		case "mul":
			return a * b;
	}
}
const ops: Op[] = ["add", "sub", "mul"];
for (const op of ops) print(op, apply(op, 6, 3));
const dog: Animal = { name: "Rex", sound() {
		return "woof";
	}, };
print(`${dog.name} says ${dog.sound()} at ${dog.age ?? "unknown"}`);
dog.age ??= 3;
dog.age = dog.age + 1;
dog["name"] = "Max";
const memo: { [n: number]: number | undefined } = {};
function fib(n: number): number {
	const seen = memo[n];
	if (seen !== undefined) return seen;
	const value = n < 2 ? n : fib(n - 1) + fib(n - 2);
	memo[n] = value;
	return value;
}
print(fib(30));
const grid: number[][] = [];
for (let y = 0; y < 3; y++) {
	const row: number[] = [];
	for (let x = 0; x < 3; x++) row.push(x * y);
	grid.push(row);
}
print(grid[1][2], grid.map(r => r.join("")).join("\n"), grid[grid.size() - 1][0]++);
outer();
function outer() {
	const inner = () => {
		const deep = function () {
			return grid.size();
		};
		return deep();
	};
	return inner();
}
let { name: who, age = 0 } = dog;
who += "!";
age++;
const [[one, two], { three }] = [[1, 2], { three: 3 }] as [number[], { three: number }];
print(who, age, one, two, three);
const compose =
	<A, B, C>(f: (a: A) => B, g: (b: B) => C) =>
	(a: A): C =>
		g(f(a));
print(compose((n: number) => n + 1, n => `${n}`)(1));
let total = 0;
let guard = 100;
while (total < 50) {
	if (guard-- <= 0) break;
	if (total % 7 === 3) {
		total += 5;
		continue;
	}
	total++;
}
const neg = -(-total);
const not2 = !!total;
const mixed = (total > 3) === not2;
const big = 1e6 + 0xff + 1_000 + 0b11 + 0.5;
const esc = "a\nb\\c\u0041";
const multi = `line1
line2 {braces} \`tick\``;
print(neg, not2, mixed, big, esc, multi, typeOf(root) === "table");
export const enumLike = { A: 1, B: 2 } as { readonly A: 1; readonly B: 2 };
export { };
