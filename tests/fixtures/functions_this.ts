interface Counter {
	count: number;
	step(this: Counter, by?: number): number;
	reset(): void;
}

const counter: Counter = {
	count: 0,
	step(by = 1) {
		this.count += by;
		return this.count;
	},
	reset() {
		this.count = 0;
	},
};
counter.step();
counter.step(2);
counter.reset();

// `this` is the whole literal, including what comes after the method.
const account = {
	describe() {
		return `${this.owner}: ${this.total()}`;
	},
	total() {
		let sum = 0;
		for (const n of this.entries) sum += n;
		return sum;
	},
	add: function (n: number) {
		this.entries.push(n);
		return () => this.entries.size();
	},
	owner: "me",
	entries: [1, 2],
};
print(account.describe(), account.add(3)());

function size(this: { entries: number[] }, extra: number) {
	return this.entries.size() + extra;
}
const holder = { entries: [1], size };
print(holder.size(1));

const late = { value: 1, run(): number { return 0; } };
late.run = function () {
	return this.value;
};
print(late.run());

type Handler = (this: { name: string }, times: number) => string;
const handler: Handler = function (times) {
	return this.name.rep(times);
};
const named = { name: "a", handler };
print(named.handler(3));

// A bare arrow takes the `this` its context declares, and never reads it.
const arrow: Handler = times => `${times}`;
const held = { name: "b", arrow };
print(held.arrow(1));
const plain: Handler = () => "p";
const simple = { name: "c", plain };
print(simple.plain(1));
export {};
