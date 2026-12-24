// Generic functions and classes passed to generic functions, and tuples from bounded parameters.

function compose<A, B, C>(f: (a: A) => B, g: (b: B) => C): (a: A) => C {
	return (a) => g(f(a));
}
function curry<A, B, C>(f: (a: A, b: B) => C): (a: A) => (b: B) => C {
	return (a) => (b) => f(a, b);
}
function partial<A extends [unknown, ...unknown[]], R>(f: (...args: A) => R, ...args: A): () => R {
	return () => f(...args);
}
function identity<T>(x: T): T {
	return x;
}
function list<T>(x: T): T[] {
	return [x];
}
function pair<A, B>(a: A, b: B): [A, B] {
	return [a, b];
}
function make<A, T>(ctor: new (a: A) => T, a: A): T {
	return new ctor(a);
}
function run<T>(f: () => T): T {
	return f();
}

class Holder<T> {
	constructor(readonly value: T) {}
	map<U>(f: (t: T) => U, again = false): Holder<U> {
		const copy = new Holder(f(this.value));
		// The `U` of this call is not the one of the function it is in.
		if (again) {
			const text = copy.map(() => "text");
			print(text.value.size());
		}
		return copy;
	}
}

interface Opt<T> {
	map<U>(f: (t: T) => U): Opt<U>;
	or(other: T): T;
}
class Some<T> implements Opt<T> {
	constructor(private readonly value: T) {}
	map<U>(f: (t: T) => U) {
		return new Some<U>(f(this.value));
	}
	or(_other: T): T {
		return this.value;
	}
}
class None<T> implements Opt<T> {
	map<U>() {
		return new None<U>();
	}
	or(other: T): T {
		return other;
	}
}
function half(n: number): Opt<number> {
	return n % 2 === 0 ? new Some(n / 2) : new None<number>();
}

export function functions() {
	const boxed = compose(identity, list);
	print(boxed(4)[0] + 1, boxed("a")[0].size());
	const adder = curry((a: number, b: string) => pair(a, b));
	const [first, second] = adder(1)("b");
	print(first + 1, second.size());
	const later = partial((a: number, b: string) => `${a * 2}${b}`, 3, "c");
	print(later().size(), later());
}

export function classes() {
	const held = make(Holder, 5);
	print(held.value + 1);
	print(new Holder(1).map((n) => [n, n + 1], true).value[1] + 1);
}

export function options() {
	print(half(4).map((n) => n + 1).or(0), half(3).map((n) => n + 1).or(0));
	print(half(8).map((n) => `${n}`).or("none").size());
}

declare function pick(x: string): string;
declare function pick(x: unknown, y?: number): number;
export function wanted(flag: boolean, choose: typeof pick) {
	const either = flag || run(<T>() => 1);
	const other: number = choose(run(<T>(x?: T) => 1));
	return [either, other];
}

interface Client {
	call: (path: string) => number;
}
interface Key<T> {
	readonly name: string;
	readonly held?: T;
}
class Box {
	private readonly made = new Map<string, unknown>();
	add<T>(key: Key<T>, make: () => T) {
		this.made.set(key.name, make());
		return this;
	}
	with<T>(key: Key<T>, make: (box: Box) => T) {
		this.made.set(key.name, make(this));
		return this;
	}
	get<T>(key: Key<T>) {
		return this.made.get(key.name) as T;
	}
}
const CLIENT: Key<Client> = { name: "client" };
const OTHER: Key<Client> = { name: "other" };

export function keyed() {
	const box = new Box()
		.add(CLIENT, () => ({ call: (path) => path.size() }))
		.with(OTHER, (from) => ({ call: (path) => from.get(CLIENT).call(path) + 1 }));
	print(box.get(CLIENT).call("four"), box.get(OTHER).call("four"));
}

function copied<A extends defined[]>(...items: A): Array<A[number]> {
	const out = new Array<A[number]>();
	items.forEach((item) => out.push(item));
	return out;
}
export function elements() {
	const [first, second] = copied(1, "b");
	print(first, second, copied(1, 2)[1] + 1);
}

function resolved<P extends string>(content: string): P | undefined {
	return content === "" ? undefined : (content as P);
}
export function bounded() {
	const paths = ["a", "bc"].map((content) => resolved(content)!);
	print(paths[1].size(), paths.includes("a"));
	const maybe = ["", "bc"].mapFiltered((content) => resolved(content));
	print(maybe[0].size());
}
