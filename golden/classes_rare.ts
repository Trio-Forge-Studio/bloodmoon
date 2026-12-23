// Members under names of every kind, and the odd corners of a class body.
declare function print(...args: unknown[]): void;

const key = "k1";
const at = 3;

class Quoted {
	made: number;
	"constructor"(start: number) {
		this.made = start + 1;
	}
}
print(new Quoted(1).made);

class Keys {
	[key] = 1;
	0 = "zero";
	"a b" = true;
	[at] = "three";
	[`t`] = 5;
	["m" + "n"]() {
		return 1;
	}
	"do it"(x: number) {
		return x + this[key];
	}
	[at + 1]() {
		return this[0];
	}
	static "end" = 4;
	static ["function"]() {
		return this.end;
	}
	finish() {
		return this["a b"];
	}
}
const keys = new Keys();
print(keys[key], keys[0], keys["a b"], keys[at], keys.t);
print(keys["do it"](2), keys.finish(), Keys.end, Keys.function());

class Words {
	static static = 1;
	readonly = 2;
	public = 3;
	static async = 4;
	get() {
		return this.readonly;
	}
	set(x: number) {
		this.public = x;
	}
	declare() {
		return Words.static + Words.async;
	}
}
const words = new Words();
words.set(9);
print(words.get(), words.public, words.declare());

class Order {
	static log = "";
	static first = Order.note("first");
	static {
		this.note("block");
		const inner = () => this.log;
		print(inner());
	}
	static second = this.note("second");
	a = Order.note("a");
	constructor(
		public b = "b",
		readonly c = `${b}!`,
	) {
		Order.note("body");
	}
	d = this.a + this.a;
	static note(text: string) {
		this.log = `${this.log}${text} `;
		return text;
	}
}
const order = new Order();
print(order.a, order.b, order.c, order.d, Order.log);

class Chain {
	private parts = "";
	add(x: string): this {
		this.parts = `${this.parts}-${x}`;
		return this;
	}
	copy = () => this;
	same(x: typeof this.parts) {
		return x === this.parts;
	}
	done() {
		return this.same(this.parts) ? this.parts : "";
	}
}
class Longer extends Chain {
	twice(x: string) {
		return this.add(x).add(x);
	}
}
print(new Longer().add("a").twice("b").copy().add("c").done());

type Callback = (this: void, value: number) => number;
class Upper {
	static step: Callback = value => value + 1;
	static base = 10;
	static sum(value: number) {
		return this.base + value;
	}
	twice(value: number) {
		return value * 2;
	}
}
class Lower extends Upper {
	static base = 20;
	static check() {
		return super.step(1) + super["step"](2) + (super.step)(3) + super.sum(4) + super["sum"](5);
	}
	static alone(this: void) {
		return super.step(1);
	}
	twice(value: number) {
		return super.twice(value) + super["twice"](value);
	}
}
print(Lower.check(), Lower.alone(), new Lower().twice(4));
print((words.get as (this: Words) => number)(), (words["get"] as (this: Words) => number)());

export {};
