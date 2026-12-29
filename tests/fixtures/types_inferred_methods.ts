export {};

// A method that comes back with the type parameter of its interface beside one of its own says nothing of what `T` is, in a type that
// gets the method from the interface: TypeScript takes its own parameter for `any` there, which leaves nothing of the union.
interface Box<T> {
	one: T;
	mix<U>(other: Box<U>): Box<T | U>;
	either<U>(this: Box<T>, other: U): T | U;
}

interface Full<T> extends Box<T> {
	twice(): T;
}

class Held<T> implements Full<T> {
	constructor(public one: T) {}
	mix<U>(other: Box<U>): Box<T | U> {
		return new Held<T | U>(other.one);
	}
	either<U>(other: U): T | U {
		return other ?? this.one;
	}
	twice() {
		return this.one;
	}
}

function take<T>(source: Box<T>): T {
	return source.one;
}

function added(full: Full<number>): number {
	const one: number = take(full);
	return one + take(full.mix(new Held(3)));
}

const held = new Held(2);
const n: number = take(held);
print(n + 1, added(held), take(new Held("a")));
