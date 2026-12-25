// What a rest parameter makes of a list that is not known yet: `[...T]`, unless `T` is an array
// that can be changed.
interface Sends<A extends ReadonlyArray<unknown>> {
	Take(): LuaTuple<Writable<A>>;
	Pair(): LuaTuple<[string, ...Writable<A>]>;
	Copy(): Writable<A>;
}

function copied<A extends Array<unknown>>(...items: A): A {
	return items;
}

class Line<T extends ReadonlyArray<unknown>> implements Sends<T> {
	constructor(private held: T) {}

	Take() {
		return $tuple(...this.held);
	}

	Pair() {
		const name = "first";
		return $tuple(name as string, ...this.held);
	}

	Copy() {
		return copied(...this.held);
	}
}

function counted<T extends ReadonlyArray<unknown>>(items: T) {
	return copied(0, ...items);
}

function forward<T extends ReadonlyArray<unknown>, R>(call: (...args: [...T]) => R, args: T) {
	return call(...args);
}

function same<T extends Array<unknown>>(items: T): T {
	return copied(...items);
}

const line = new Line<readonly [number, string]>([1, "one"]);
const [n, s] = line.Take();
print(n, s);
const [name, m] = line.Pair();
print(name, m);
print(line.Copy().size(), counted(["a", "b"] as const).size(), same([1, 2, 3]).size());
print(forward((a: number, b: number) => a + b, [2, 3] as const));
