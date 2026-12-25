// A literal is read again for each way its call can be meant, also when one of its values has got another type
// since: each time it is written for the members of a union that its values fit then.

type Shape = { kind: "a"; use: (value: number) => void } | { kind: "b"; use: (value: string) => void };
type Kind = Shape["kind"];
type Wide<T> = T extends unknown ? { on: true; held: T; tell: (it: T) => void } | { on?: false; tell?: (it: boolean) => void } : never;

function use(shape: Shape) {
	if (shape.kind === "a") shape.use(1);
	else shape.use("one");
}
function over(how: (kind: "a") => Shape, count: number): number;
function over(how: (kind: "b") => Shape, text: string): string;
function over(how: (kind: never) => Shape, last: number | string) {
	use(how((typeIs(last, "number") ? "a" : "b") as never));
	return last;
}
function either(shape: { kind: "a"; use: (value: number) => void }, last: number): number;
function either(shape: Shape, last: string): string;
function either(shape: Shape, last: number | string) {
	use(shape);
	return last;
}

function build<const B extends Record<string, Shape | Wide<number>>>(all: B): B {
	return all as B;
}
function made<T>(value: T, all: { one: Wide<T>; two: Wide<T> }): T {
	for (const each of [all.one, all.two]) {
		if (each.on) each.tell(each.held);
		else each.tell?.(false);
	}
	return value;
}

function shapes(kind: Kind) {
	const byText = over((k) => ({ kind: k, use: (v) => print(v.upper()) }), "x");
	const byCount = over((k) => ({ kind: k, use: (v) => print(v + 1) }), 1);
	const second = either({ kind: "b", use: (v) => print(v.size()) }, "last");
	const first = either({ kind: "a", use: (v) => print(v + 1) }, 5);
	const all = build({ one: { kind: "a", use: (v) => print(v) }, two: { kind: "b", use: (v) => print(v) } });
	const some = made(4, { one: { on: true, held: 5, tell: (it) => print(it + 1) }, two: { tell: (it) => print(!it) } });
	const more = made("t", { one: { on: true, held: "u", tell: (it) => print(it.size()) }, two: { on: false, tell: (it) => print(!it) } });
	if (kind === "a") {
		const shape: Shape = { kind, use: (v) => print(v + 1) };
		shape.use(2);
	} else {
		const shape: Shape = { kind, use: (v) => print(v.size()) };
		shape.use("two");
	}
	all.one.use(3);
	all.two.use("three");
	print(byText, byCount, second, first, all.one.kind, some, more);
}

export function run() {
	shapes("a");
	shapes("b");
}
