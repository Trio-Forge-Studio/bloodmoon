// The fixtures' shapes, repeated by bench.blood with each `$` turned into a number.
interface Point$ {
	x: number;
	y: number;
}
interface Entity$ {
	id: number;
	pos: Point$;
	tags: string[];
	parent?: Entity$;
	onHit?: (damage: number) => boolean;
	scale(by: number): void;
}
type Op$ = "add" | "sub" | "mul";
type Tree$ = { value: number; left?: Tree$; right?: Tree$ };
let nextId$ = 0;
function make$(x: number, y = x, ...tags: string[]): Entity$ {
	return {
		id: ++nextId$,
		pos: { x, y },
		tags,
		scale(by) {
			this.pos.x *= by;
			this.pos.y *= by;
		},
	};
}
// Narrowing, through branches and early returns.
function insert$(tree: Tree$ | undefined, value: number): Tree$ {
	if (!tree) return { value };
	if (value < tree.value) tree.left = insert$(tree.left, value);
	else tree.right = insert$(tree.right, value);
	return tree;
}
function apply$(op: Op$, a: number, b: number): number {
	switch (op) {
		case "add":
			return a + b;
		case "sub":
			return a - b;
		case "mul":
			return a * b;
	}
}
function describe$(value: string | number | undefined, e?: Entity$): string {
	if (value === undefined) return "nothing";
	if (typeIs(value, "string")) {
		return value.size() > 3 ? value.upper() : `${value}!`;
	} else if (value > 10 && e && e.parent) {
		return `${e.parent.id}:${value}`;
	}
	const x = e?.parent?.pos.x ?? 0;
	return x > 0 || value > 0 ? "some" : "none";
}
export function total$(xs: Entity$[], scale = 1): number {
	let sum = 0;
	for (const e of xs) {
		if (e.pos.x) sum += e.pos.x * scale;
		else if (!e.parent) continue;
	}
	for (let i = 0; i < xs.size(); i++) {
		const e = xs[i];
		if (e.onHit) {
			sum += e.onHit(i) ? 1 : 2;
		}
	}
	let n = 3;
	while (n > 0) {
		n--;
		if (n === 1) break;
	}
	return sum;
}
// In a function, since TypeScript gives up on a file with too many statements at its top.
function run$() {
	const world$ = [make$(1), make$(2, 3, "a", "b"), make$(4)];
	world$[1].parent = world$[0];
	world$.forEach(e => e.scale(nextId$++));
	const heavy$ = world$.filter(e => e.pos.x > 1 && e.tags.size() === 0).map(e => e.pos.x);
	const sum$ = heavy$.reduce((a, b) => a + b, nextId$++) + nextId$;
	const grid$: number[][] = [];
	for (let y = 0; y < 3; y++) {
		const row: number[] = [];
		for (let x = 0; x < 3; x++) row.push(x * y);
		grid$.push(row);
	}
	let root$: Tree$ | undefined;
	for (const v of [5, 2, 8, 1]) root$ = insert$(root$, v);
	if (root$ && root$.left) {
		print(root$.left.value, apply$("add", sum$, 1));
	}
	const { x: px$, y: py$ } = world$[0].pos;
	/** Doc comment.
	 * second line
	 */
	const bag$ = { px$, py$, "a b": 1, inc: (v: number) => v + 1, text: describe$(sum$, world$[1]) };
	print(bag$.inc(2), -nextId$, grid$[1][2], [world$.size(), ...[1, 2]], (nextId$ + 1) * 2, nextId$ % 2);
	return bag$;
}
export const bag$ = run$();
