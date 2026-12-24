// `const`, `in` and `out` before type parameters leave nothing in the output.

interface Source<out T> {
	read(): T;
}
interface Sink<in T> {
	write: (value: T) => void;
}
type Both<in out T> = { value: T };

class Cell<in out T> implements Source<T> {
	constructor(public value: T) {}
	read() {
		return this.value;
	}
	readonly write = (value: T) => {
		this.value = value;
	};
}

export function pass() {
	const cell = new Cell<string | number>(1);
	const sink: Sink<string> = cell;
	sink.write("a");
	const source: Source<unknown> = cell;
	const both: Both<string | number> = cell;
	return `${source.read()} ${both.value}`;
}

export function list<const T extends readonly unknown[]>(items: T) {
	return items.size();
}
export const count = list([1, 2, 3]);
