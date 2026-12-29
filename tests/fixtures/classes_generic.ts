class Stack<T extends defined> {
	private items: Array<T> = [];
	constructor(first?: T) {
		if (first !== undefined) this.items.push(first);
	}
	push(item: T) {
		this.items.push(item);
		return this;
	}
	peek() {
		return this.items[this.items.size() - 1];
	}
	map<U extends defined>(fn: (item: T) => U) {
		const out = new Stack<U>();
		for (const item of this.items) out.push(fn(item));
		return out;
	}
}

const names = new Stack("a").push("b");
if (names.peek()) print(names.peek());
const sizes = names.map((n) => n.size());
if (sizes.peek()) print(sizes.peek());

class Pair<A extends defined, B extends defined = A> extends Stack<A | B> {
	constructor(readonly a: A, readonly b: B) {
		super(a);
	}
	swap() {
		return new Pair(this.b, this.a);
	}
}
const pair = new Pair(1, "x").push("y").swap();
print(pair.a, pair.b, pair.peek());

interface HasArea {
	area(): number;
}
class Square implements HasArea {
	constructor(private side: number) {}
	area() {
		return this.side * this.side;
	}
}
interface Square {
	extra?: string;
}
function total(all: Array<HasArea>) {
	let sum = 0;
	for (const s of all) sum += s.area();
	return sum;
}
const square = new Square(2);
if (square.extra) print(square.extra);
print(total([square, { area: () => 3 } as unknown as HasArea]));

type Maker<T> = new (n: number) => T;
function build<T>(ctor: Maker<T>, n: number) {
	return new ctor(n);
}
print(build(Square, 3).area());

class Overloaded {
	value: string | number;
	constructor(value: string);
	constructor(value: number, twice: boolean);
	constructor(value: string | number, twice?: boolean) {
		this.value = value;
		if (twice) print("twice");
	}
	get(): string;
	get(extra: number): number;
	get(extra?: number): string | number {
		return extra === undefined ? "none" : extra;
	}
}
print(new Overloaded("a").get(), new Overloaded(1, true).get(2) + 1);
