// Types that grow each time one looks inside them.
function create<T>(value: T) {
	const child = { read: () => value };
	return { left: child, right: child, next: () => create([value]) };
}
let made = create(1);
made = create(2);
const deep = made.next().next();
print(deep.left.read()[0][0]);

function chain<T>(value: T) {
	return { get: () => value, same: () => chain(value), wrap: (more: number) => chain({ value, more }) };
}
const chained = chain("x").same().wrap(2).same();
print(chained.get().value, chained.wrap(3).get().value.more);

class Cell<T> {
	constructor(readonly value: T) {}
	map<U>(f: (value: T) => U) {
		return new Cell(f(this.value));
	}
	pair() {
		return new Cell([this.value, this.value] as [T, T]);
	}
}
print(new Cell(1).map(v => `${v}`).pair().pair().value[0][1]);

type List<T> = List<[T]>[];
let list: List<number> = [];
const other: List<string> = [];
list = other;
print(list.size());

interface Grow<T> {
	value: T;
	next?: Grow<T[]>;
}
function first<T>(grow: Grow<T>): T {
	return grow.value;
}
const grown: Grow<number> = { value: 1, next: { value: [2], next: { value: [[3]] } } };
print(first(grown), first(grown.next!)[0], grown.next!.next!.value[0][0]);
export {};
