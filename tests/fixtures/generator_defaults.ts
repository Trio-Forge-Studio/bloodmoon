// The defaults and the patterns of a generator's parameters run at the call, and its body with the first `next()`.
const said = new Array<string>();
let rolls = 0;
const roll = () => {
	said.push("rolled");
	return ++rolls;
};
function* loot(id = ++rolls) {
	said.push("starts");
	yield id;
}
export function counted() {
	const [first, second] = [loot(), loot()];
	rolls = 10;
	const later = loot(5);
	return [second.next().value, first.next().value, later.next().value];
}
// What a pattern takes out can change before the first `next()`.
function* parts({ a, b = roll() }: { a: number; b?: number }, [first, second = a]: number[]) {
	said.push("parts");
	yield a;
	yield b;
	yield first + second;
}
export function taken() {
	const [from, list] = [{ a: 1 }, [2]];
	const made = parts(from, list);
	from.a = 100;
	list[0] = 200;
	said.push("made");
	return [made.next().value, made.next().value, made.next().value];
}
class Bag {
	count = 1;
	*items(from = this.count) {
		yield from;
	}
	static *of(...[size, more = roll()]: [number, number?]) {
		yield size + more;
	}
}
export function methods() {
	const bag = new Bag();
	const items = bag.items();
	bag.count = 7;
	const own = {
		*all(n = bag.count) {
			yield n;
		},
	};
	const all = own.all();
	bag.count = 8;
	const of = Bag.of(1);
	said.push("before");
	return [items.next().value, all.next().value, of.next().value];
}
// One default that shows takes the others along, in their order.
export function ordered() {
	const log = new Array<string>();
	const make = function* (a = 1, b = log.push("b"), c = a + b) {
		log.push("body");
		yield c;
	};
	const made = make();
	log.push("called");
	return `${made.next().value} ${log.join(" ")}`;
}
// An error comes at the call too.
export function broken(way: number) {
	const may = () => {
		if (way < 0) throw ["no"];
		return way;
	};
	function* once(n = may()) {
		yield n;
	}
	try {
		const made = once();
		return `made ${made.next().value}`;
	} catch (e) {
		return `thrown ${(e as string[])[0]}`;
	}
}
// Nobody can see when these run.
const start = 3;
function* steady(n = 1, from = start, list: number[] = [], read = () => rolls) {
	yield n + from + list.size() + read();
}
export function unseen() {
	const made = steady();
	rolls = 20;
	return made.next().value;
}
export function all() {
	return said.join(" ");
}
