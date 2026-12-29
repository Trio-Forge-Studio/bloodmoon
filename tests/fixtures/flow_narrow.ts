// What a test says about a value, in the forms TypeScript understands.
interface Circle {
	kind: "circle";
	radius: number;
	label?: string;
}
interface Square {
	kind: "square";
	side: number;
}
interface Group {
	kind: "group";
	shapes: Array<Shape>;
}
type Shape = Circle | Square | Group;
type Result = { ok: true; value: number } | { ok: false; why: string };
type Loaded = { data: string; why?: undefined } | { data?: undefined; why: number };
type Level = { level: 0; zero: string } | { level: 1; one: number } | { level: 2 };
interface Node {
	next?: Node;
	value: number;
	name?: string;
	run?: () => number | undefined;
}

function area(shape: Shape): number {
	if (shape.kind === "circle") {
		return shape.radius * shape.radius;
	} else if ("square" === shape.kind) {
		return shape.side * shape.side;
	}
	let sum = 0;
	for (const inner of shape.shapes) sum += area(inner);
	return sum;
}

function unwrap(result: Result) {
	if (result.ok) return result.value;
	const { why } = result;
	return why;
}

function unwrapNot(result: Result) {
	return !result.ok ? result.why : result.value;
}

function unwrapTrue(result: Result) {
	return result.ok === true ? result.value : result.why;
}

function load(from: Loaded) {
	if (from.why !== undefined) return from.why + 1;
	return from.data + "!";
}

function loadTruthy(from: Loaded) {
	if (from.data) return from.data;
	return from.why;
}

function levels(x: Level) {
	switch (x.level) {
		case 0:
			return x.zero;
		case 1:
			return x.one;
		default:
			return x.level;
	}
}

function aliased(shape: Shape, name: string | undefined) {
	const isCircle = shape.kind === "circle";
	const named = name !== undefined && name !== "";
	if (isCircle && named) return shape.radius + name;
	const kind = shape.kind;
	if (kind === "square") return shape.side;
	return undefined;
}


function paired(shape: Circle | Square, result: Result) {
	const { kind } = shape;
	if (kind === "circle") return shape.radius;
	return shape.side;
}

function chains(node: Node | undefined) {
	if (node?.next?.name !== undefined) return node.next.name;
	if (node?.value === 3) return node.value;
	if (node?.next) return node.next.value + node.value;
	if (node?.next?.next === undefined) return node;
	return node.next;
}

function same(a: string | number, b: string | boolean) {
	if (a === b) return a + b;
	return a;
}

function literals(x: "a" | "b" | "c" | undefined) {
	if (x === "a" || x === "b") return x;
	if (x !== undefined) return x;
	return x;
}

function truthy(s: string | undefined, n: number | undefined, b: boolean | undefined) {
	const x = s || "none";
	const y = n ?? 0;
	const z = b && 1;
	const w = s && s.size();
	if (!s) return s;
	if (!n) return n;
	if (!b) return b;
	return [x, y, z, w];
}

function either(a: string | undefined, b: string | undefined) {
	if (a !== undefined || b !== undefined) return a ?? b;
	if (!(a === undefined && b === undefined)) return a;
	return b;
}

function assigned(x: string | number | undefined) {
	x = "text";
	const one = x;
	x = 3;
	const two = x;
	x = undefined;
	const three = x;
	x ??= 5;
	return [one, two, three, x];
}

function keys(map: { a?: number; b?: string }, i: number, list: Array<string | undefined>) {
	const key = "a";
	if (map[key] !== undefined) return map[key];
	if (map["b"]) return map.b;
	if (list[0] !== undefined) return list[0];
	const at = i;
	if (list[at] !== undefined) return list[at];
	return undefined;
}

function calls(node: Node) {
	const first = node.run?.();
	if (node.run) return node.run();
	return first;
}

function switchTrue(x: number | string | undefined) {
	switch (true) {
		case x === undefined:
			return x;
		case x === 5:
			return x;
		default:
			return x;
	}
}

print(area({ kind: "circle", radius: 2 }), unwrap({ ok: true, value: 1 }), unwrapNot({ ok: false, why: "e" }));
print(unwrapTrue({ ok: true, value: 1 }), load({ data: "d" }), loadTruthy({ why: 4 }), levels({ level: 2 }));
print(aliased({ kind: "square", side: 1 }, "n"), paired({ kind: "square", side: 1 }, { ok: true, value: 1 }));
print(chains({ value: 3 }), same("a", "a"), literals("c"), truthy("s", 1, true), either(undefined, "b"));
print(assigned(1), keys({ a: 1 }, 0, ["x"]), calls({ value: 1 }), switchTrue(5));
