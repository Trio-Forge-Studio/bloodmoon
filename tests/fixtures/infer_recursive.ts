// Type arguments worked out from types that lead back to themselves, as React's `ReactNode` does.
type Node = string | ReadonlyArray<Node>;
type Deep<T> = T | Array<Deep<T>>;
type Pairs<T> = T | [T, Pairs<T>] | { more: Pairs<T> };
type Json = string | number | boolean | Json[] | { [key: string]: Json };
type Loop = [Loop, number] | undefined;
type Fn = () => Fn | undefined;
interface Box<T> {
	held: T;
	next?: Box<Box<T>>;
}

function make<T>(value: T): T[] {
	return [value];
}

function map<T extends defined, U extends defined>(xs: readonly T[], f: (x: T) => U): U[] {
	return xs.map(x => f(x));
}

function flat<T extends defined>(x: Deep<T>, out: T[] = []): T[] {
	if (typeIs(x, "table")) for (const y of x as Array<Deep<T>>) flat(y, out);
	else out.push(x as T);
	return out;
}

function first<T>(x: Pairs<T>, other: T): T {
	return other;
}

const id = <T>(x: T): T => x;
const unbox = <T>(b: Box<T>): T => b.held;

class Tree<T extends defined> {
	kids = new Array<Tree<T>>();
	constructor(readonly value: T) {}

	map<U extends defined>(f: (x: T) => U): Tree<U> {
		const out = new Tree(f(this.value));
		out.kids = this.kids.map(k => k.map(f));
		return out;
	}
}

function text(x: Node): string {
	return typeIs(x, "string") ? x : map(x, text).join("");
}

export function nodes() {
	const one: Node = make("a");
	const two: Node = [make("b"), make(one)];
	const three: Node = map([1, 2], x => `${x}`);
	const four: Node = map([3, 4], x => map([x], y => `${y}`));
	return [text(one), text(two), text(three), text([four, three])];
}

export function deep() {
	const some: Deep<number> = [1, [2, [3]]];
	return [flat(some).size(), flat([1, [2, [3]]]).size(), flat<string>(["a", ["b"]]).size()];
}

export function rest() {
	const json: Json = id({ a: [1, { b: make("x") }] });
	const loop: Loop = [id([undefined, 1]), 2];
	const held: Pairs<string> = ["a", { more: "b" }];
	const box: Box<string> = { held: "h", next: { held: { held: "i" } } };
	const fn: Fn = id(() => fn);
	const tree: Node = make("t");
	const wrapped = new Tree(tree).map(x => [x]);
	return [json !== undefined, loop[1], first(held, "z").size(), unbox(box), fn() === fn, wrapped.value.size()];
}
