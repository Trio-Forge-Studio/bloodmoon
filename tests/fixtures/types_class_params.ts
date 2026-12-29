// What the methods and the constructor of a class take goes both ways: when such a class is
// asked for, and when a type parameter is found in one.
class Cell<T> {
	constructor(private held: T) {}
	set(value: T) {
		this.held = value;
	}
	get(): T {
		return this.held;
	}
}
function open<T>(cell: Cell<T>): T {
	return cell.get();
}
const plain = new Cell<string>("some");
print(open(plain) ? "text" : "nothing");

class Sink<T> {
	last?: T;
	take(value: T) {
		this.last = value;
	}
}
function lastOf<T>(sink: Pick<Sink<T>, "take" | "last">): T | undefined {
	return sink.last;
}
class Loose {
	last?: string;
	take(value: string | number) {
		print(value);
	}
}
const loose = new Loose();
loose.take(0);
loose.last = "";
const found = lastOf(loose);
print(found ? "full" : "empty");

abstract class Taker<T> {
	abstract take(value: T): void;
	first(): T | undefined {
		return undefined;
	}
}
class Numbers {
	first(): number | undefined {
		return 0;
	}
	take(value: number | string) {
		print(value);
	}
}
function firstOf<T>(taker: Taker<T>): T | undefined {
	return taker.first();
}
const first = firstOf(new Numbers());
print(first ? "some" : "none");

class Wide {
	constructor(readonly value: string | number) {}
}
class Narrow {
	constructor(readonly value: string) {}
}
let kind: typeof Wide = Wide;
kind = Narrow;
print(new kind("a").value);
function build<T extends defined>(ctor: typeof Cell<T>, value: T) {
	return new ctor(value).get();
}
print(build(Cell, 5));
