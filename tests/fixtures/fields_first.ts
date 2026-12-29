// A class that extends nothing sets its fields before it works out the defaults of its constructor's parameters.
let count = 0;
const step = (name: string) => {
	count += 1;
	print(name, count);
	return count;
};
const words = ["one", "two", "three"];
const shared: { held?: { size: number } } = {};
const keep = <T extends { size: number }>(value: T) => {
	shared.held = value;
	return value.size;
};

export class Popped {
	word = words.pop();
	constructor(readonly other = words.pop()) {}
}
export class Several {
	first = step("first");
	readonly second = step("second");
	plain = 7;
	constructor(
		third = step("third"),
		readonly fourth = step("fourth") + third,
	) {
		print("body", this.first, this.second, third, this.fourth);
	}
}
export class Pattern {
	made = step("made");
	sum: number;
	constructor({ a = step("a"), b }: { a?: number; b: number }, [c = step("c")]: number[], ...rest: number[]) {
		this.sum = a + b + c + rest.size();
	}
}
export class Reads {
	at = count;
	list = [count, 1];
	constructor(public started = step("started")) {}
}
export class Conditional {
	word = count > 100 ? step("much") : step("little");
	key = { [`k${step("key")}`]: true };
	constructor(readonly start = step("start")) {}
}
// A field hands the new object on, and a default looks at it.
export class Given {
	size = 3;
	kept = keep(this);
	wide = 4;
	seen: number;
	constructor(size = (shared.held as Given).wide) {
		this.seen = size;
	}
}
// The order of these shows nowhere.
export class Plain {
	list = new Array<number>();
	size = 0;
	act = () => this.size;
	constructor(
		start = 5,
		readonly name = "none",
	) {
		this.size = start;
	}
}
export class Alone {
	made = step("alone");
	constructor(
		start = 5,
		readonly name = "none",
	) {
		print(start, this.made);
	}
}
// `super(…)` comes before the fields of a class that extends another.
export class Derived extends Alone {
	mine = step("mine");
	constructor(start = step("before")) {
		super(start);
	}
}

export function popped() {
	const first = new Popped("ten");
	print(first.word, first.other);
	const second = new Popped();
	print(second.word, second.other);
}
export function several() {
	new Several();
	new Several(1);
	new Several(1, 2);
}
export function patterns() {
	const all = new Pattern({ b: 1 }, []);
	print(all.made, all.sum);
	print(new Pattern({ a: 1, b: 2 }, [3], 4, 5).sum);
}
export function others() {
	const reads = new Reads();
	print(reads.at, reads.list[0], reads.started);
	const chosen = new Conditional();
	print(chosen.word, chosen.start);
	print(new Given().seen, new Given(9).seen);
	const plain = new Plain();
	print(plain.act(), plain.name, new Plain(2, "two").act());
	new Alone();
	print(new Derived().mine, new Derived(8).mine);
}
