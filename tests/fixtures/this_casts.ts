// Whether a function takes `self` is what the casts around it say, both ways round, and its calls
// go by the same type.

interface Counter {
	total: number;
	add(by: number): void;
}

type Add = Counter["add"];

const added: Array<string> = [];
const note = (by: number) => added.push(`${by}`);

// Plain functions that a cast makes methods.
const arrow = ((by: number) => void note(by)) as Add;
const plain = (function (by: number) {
	note(by);
}) as (this: Counter, by: number) => void;
const angled = <Add>((by: number) => void note(by));
const twice = (((by: number) => void note(by)) as unknown) as Add;
const maybe = ((by: number) => void note(by)) as Add | undefined;
const nothing = (() => void note(0)) as Add;

// Methods that a cast makes plain functions.
const freed = (function (this: Counter, by: number) {
	note(by);
}) as (this: void, by: number) => void;
const unknowing = (function (this: Counter, by = 1, [first]: Array<number>, ...rest: Array<number>) {
	note(by + first + rest.size());
}) as unknown as (by: number | undefined, list: Array<number>, ...rest: Array<number>) => void;
const held = {
	total: 1,
	add: function (by: number) {
		note(by);
	} as (by: number) => void,
};

// These leave it as it is.
const kept = {
	total: 1,
	add: function (by: number) {
		note(by);
	} satisfies (by: number) => void,
	more: (function (by: number) {
		note(by);
	})!,
};

export function methods() {
	added.clear();
	const all: Array<Counter> = [];
	for (const add of [arrow, plain, angled, twice, nothing]) all.push({ total: 1, add });
	for (const one of all) one.add(2);
	const last = { total: 1, add: maybe };
	last.add?.(3);
	return added.join(" ");
}

export function functions() {
	added.clear();
	freed(1);
	unknowing(2, [3], 4, 5);
	held.add(6);
	kept.add(7);
	kept.more(8);
	(function (this: Counter, by: number) {
		note(by);
	} as (by: number) => void)(9);
	return added.join(" ");
}

export function later() {
	added.clear();
	const work = (async (by: number) => {
		note(by);
	}) as (this: Counter, by: number) => Promise<void>;
	const steps = (function* (this: Counter, by: number) {
		yield by;
	}) as unknown as (by: number) => Generator<number>;
	const both = { total: 1, add: nothing, work };
	both.work(4);
	for (const step of steps(5)) note(step);
	return added.join(" ");
}

class Holder implements Counter {
	total = 1;
	add = ((by: number) => void note(by)) as Add;
	twice(by: number) {
		this.add(by);
		this.add(by);
	}
}

export function fields() {
	added.clear();
	new Holder().twice(6);
	return added.join(" ");
}
