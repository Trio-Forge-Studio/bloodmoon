declare function cond(): boolean;

// Declarations and their inferred types.
export function* count(n: number) {
	for (let i = 0; i < n; i++) {
		yield i;
	}
}
function* empty() {}
function* bare(): Generator<undefined, void, undefined> {
	yield;
	yield undefined;
}
function* defaults(a = 1, { b, c = 2 }: { b: number; c?: number }) {
	yield a + b + c;
	return "end";
}
function* early(n: number) {
	if (n > 2) return n;
	yield "small";
	return "done";
}

// Expressions and methods.
const expr = function* () {
	yield 1;
	yield "two";
};
const named = function* (n: number): Generator<number> {
	yield n;
	if (n > 0) yield* named(n - 1);
};
const holder = {
	*items() {
		yield 1;
	},
	plain: function* (this: void) {
		yield 2;
	},
	*["computed key"]() {
		yield 3;
	},
};
class Tree {
	constructor(readonly value: number, readonly left?: Tree, readonly right?: Tree) {}
	*walk(): Generator<number> {
		if (this.left) yield* this.left.walk();
		yield this.value;
		if (this.right) yield* this.right.walk();
	}
	static *pair() {
		yield new Tree(1);
		yield new Tree(2);
	}
}

// What `yield` gives back.
export function* talk(): Generator<string, number, number> {
	const first = yield "a";
	let sum = first + (yield "b");
	sum += yield "c";
	print(yield "d", yield "e");
	if ((yield "f") > 1) return sum;
	const list = [yield "g", yield "h"];
	const held = { x: yield "i", y: 1 };
	return list.size() + held.x + (cond() ? yield "j" : 0);
}

// Answers it until it ends.
export function answered(answers: number[]) {
	const asked = talk();
	let step = asked.next(0);
	for (const n of answers) if (!step.done) step = asked.next(n);
	return step.value;
}

// Reading one.
export function read() {
	const out = new Array<number | string>();
	for (const i of count(3)) out.push(i);
	for (const v of expr()) out.push(v);
	for (const v of named(2)) out.push(v);
	for (const v of holder.items()) out.push(v);
	for (const v of holder.plain()) out.push(v);
	for (const v of holder["computed key"]()) out.push(v);
	for (const v of new Tree(2, new Tree(1), new Tree(3)).walk()) out.push(v);
	for (const { value } of Tree.pair()) out.push(value);
	for (const _ of empty()) out.push("never");
	for (const v of bare()) {
		const kind = v === undefined ? "nothing" : "something";
		out.push(kind);
	}
	const all = [...count(2), ...early(1)];
	for (const v of all) out.push(v);
	const it = defaults(1, { b: 2 });
	let step = it.next();
	while (!step.done) {
		const got = step.value;
		out.push(got);
		step = it.next();
	}
	const last = step.value;
	out.push(last);
	const said = talk();
	said.next();
	const reply = said.next(5);
	const word = reply.value;
	out.push(word);
	return out;
}
