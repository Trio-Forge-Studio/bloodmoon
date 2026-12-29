// Loops, spreads and patterns over what has an iterator of its own. Its `return` is called when a loop ends early, and only then.
let said = new Array<string>();
function show(name: string, f: () => unknown) {
	said = [];
	const [ok, value] = pcall(f);
	print(name, ok ? `${value}` : `threw ${value}`, "|", said.join(" "));
}

/** Counts to `last`, and has nothing to close. */
class Count {
	private at = 0;
	constructor(private last: number) {}
	next(): IteratorResult<number, undefined> {
		this.at += 1;
		return this.at > this.last ? { done: true, value: undefined } : { done: false, value: this.at };
	}
	[Symbol.iterator]() { return this; }
}
/** The same, and says when it is closed. `fails` is where `next` throws. */
class Closes {
	private at = 0;
	constructor(private name: string, private last: number, private fails = 0, private stays = false) {}
	next(): IteratorResult<number, undefined> {
		this.at += 1;
		if (this.at === this.fails) throw { why: `next ${this.at}` };
		return this.at > this.last ? { done: true, value: undefined } : { done: false, value: this.at };
	}
	return(): IteratorResult<number, undefined> {
		said.push(`close ${this.name} at ${this.at}`);
		if (this.stays) throw { why: "return" };
		return { done: true, value: undefined };
	}
	[Symbol.iterator]() { return this; }
}
class Bag<T extends defined> {
	constructor(private items: T[]) {}
	*[Symbol.iterator](): Generator<T, void, undefined> { for (const item of this.items) yield item; }
}
/** What is thrown is an object, as a text would get its place in front. */
const why = (f: () => void) => {
	const [ok, problem] = pcall(f);
	return ok ? "nothing" : (problem as { why: string }).why;
};
/** A type that does not say whether there is a `return`. */
interface Numbers { next(): IteratorResult<number, undefined>; [Symbol.iterator](): Numbers }
interface Shuts extends Numbers { return?(): IteratorResult<number, undefined> }

show("to its end", () => { let sum = 0; for (const n of new Count(4)) sum += n; return sum; });
show("to its end, with a `return`", () => { let sum = 0; for (const n of new Closes("a", 4)) sum += n; return sum; });
show("break", () => { let sum = 0; for (const n of new Closes("a", 4)) { if (n === 3) break; sum += n; } return sum; });
show("break without a `return`", () => { let sum = 0; for (const n of new Count(4)) { if (n === 3) break; sum += n; } return sum; });
show("continue", () => { let sum = 0; for (const n of new Closes("a", 5)) { if (n % 2 === 0) continue; sum += n; } return sum; });
show("continue without a `return`", () => { let sum = 0; for (const n of new Count(5)) { if (n % 2 === 0) continue; sum += n; } return sum; });
show("return", () => { for (const n of new Closes("a", 4)) if (n === 2) return `gave ${n}`; return "none"; });
show("return without a value", () => {
	const run = (): void => { for (const n of new Closes("a", 4)) { if (n === 2) return; said.push(`${n}`); } said.push("not here"); };
	return run() === undefined;
});
show("return that finds nothing", () => { for (const n of new Closes("a", 4)) if (n === 9) return `gave ${n}`; return "none"; });
show("what `return` gives comes first", () => {
	const give = () => { said.push("value"); return 7; };
	for (const n of new Closes("a", 4)) return give() + n;
	return 0;
});
show("break and return", () => {
	const run = (to: number) => { for (const n of new Closes(`to ${to}`, 4)) { if (n === to) break; if (n === 2) return "returned"; } return "left"; };
	return [run(1), run(3), run(9)].join(",");
});
show("several values", () => {
	const run = (): LuaTuple<[number, undefined, string]> => { for (const n of new Closes("a", 4)) return $tuple(n, undefined, "last"); return $tuple(0, undefined, ""); };
	const [first, , last] = run();
	return `${first} ${last}`;
});
show("an error in the body", () => why(() => { for (const n of new Closes("a", 4)) if (n === 2) throw { why: `body ${n}` }; }));
show("an error in `next`", () => why(() => { for (const n of new Closes("a", 4, 3)) said.push(`${n}`); }));
show("an error in `return` after a break", () => why(() => { for (const _ of new Closes("a", 4, 0, true)) break; }));
show("an error in `return` after a return", () => why(() => { for (const n of new Closes("a", 4, 0, true)) if (n > 1) return; }));
show("an error in both", () => why(() => { for (const n of new Closes("a", 4, 0, true)) throw { why: `body ${n}` }; }));
show("an error in the pattern of the loop", () => why(() => {
	const fail = (): number => { throw { why: "default" }; };
	class Pairs {
		next(): IteratorResult<{ n?: number }, undefined> { return { done: false, value: {} }; }
		return(): IteratorResult<{ n?: number }, undefined> { said.push("closed"); return { done: true, value: undefined }; }
		[Symbol.iterator]() { return this; }
	}
	for (const { n = fail() } of new Pairs()) said.push(`${n}`);
}));

show("the body yields", () => {
	function* each(from: Closes | Count) { for (const n of from) { if (n === 3) return "cut"; const got: string | undefined = yield n; said.push(`got ${got}`); } return "end"; }
	const all = (from: Closes | Count) => {
		const run = each(from);
		const texts = new Array<string>();
		let turn = run.next();
		while (!turn.done) { texts.push(`${turn.value}`); turn = run.next(`after ${turn.value}`); }
		return `${texts.join("")} ${turn.value}`;
	};
	return [all(new Closes("a", 5)), all(new Closes("b", 2)), all(new Count(5)), all(new Count(1))].join(",");
});
show("a loop in it", () => {
	const seen = new Array<string>();
	for (const n of new Closes("a", 3)) {
		for (const m of [1, 2, 3]) { if (m === 2) continue; if (m === 3) break; seen.push(`${n}${m}`); }
		for (let i = 0; i < 9; i++) { if (i === 1) break; seen.push(`i${i}`); }
		if (n === 2) break;
	}
	return seen.join(" ");
});
show("one in it, too", () => {
	const seen = new Array<string>();
	for (const n of new Closes("out", 3)) {
		for (const m of new Closes(`in ${n}`, 3)) { if (m === 2) break; seen.push(`${n}${m}`); }
		if (n === 2) continue;
		seen.push(`after ${n}`);
	}
	return seen.join(" ");
});
show("return through two", () => { for (const n of new Closes("out", 3)) for (const m of new Closes("in", 3)) if (n + m === 3) return `${n}${m}`; return "none"; });
show("return from a list in it", () => { for (const n of new Closes("out", 3)) for (const m of [5, 6]) if (m === 6) return `${n}${m}`; return "none"; });
show("an error through two", () => why(() => { for (const _ of new Closes("out", 3)) for (const _ of new Closes("in", 3)) throw { why: "deep" }; }));
show("a switch in it", () => {
	const seen = new Array<string>();
	for (const n of new Closes("a", 5)) {
		switch (n) { case 1: seen.push("one"); break; case 2: continue; case 4: return `${seen.join(" ")}, four`; default: seen.push("other"); }
		seen.push("after");
	}
	return "end";
});
show("in a `try`", () => {
	const seen = new Array<string>();
	const run = (how: string) => {
		for (const turn of [1, 2]) {
			try {
				for (const n of new Closes(how, 3)) { if (how === "break") break; if (how === "return") return `returned ${n}`; if (how === "throw") throw { why: "thrown" }; }
				if (turn === 1) continue;
				seen.push(`${how} ${turn}`);
			} catch (e) { return (e as { why: string }).why; } finally { seen.push("finally"); }
		}
		return "end";
	};
	return [run("break"), run("return"), run("throw"), run("end"), ...seen].join(",");
});
show("a `try` in it", () => {
	const seen = new Array<string>();
	const run = (how: string) => {
		for (const n of new Closes(how, 3)) {
			try {
				if (how === "break") break;
				if (how === "return") return `returned ${n}`;
				if (how === "continue") continue;
				throw { why: `caught ${n}` };
			} catch (e) { seen.push((e as { why: string }).why); } finally { seen.push("finally"); }
			seen.push("after");
		}
		return "end";
	};
	return [run("break"), run("return"), run("continue"), run("throw"), ...seen].join(",");
});
show("two in one another, and a `return`", () => {
	const run = (at: number) => {
		for (const a of new Closes("outer", 3)) {
			for (const b of new Closes(`inner ${a}`, 3)) { if (b === 2) break; if (a === at) return `${a} ${b}`; }
		}
		return "end";
	};
	return [run(1), run(2), run(9)].join(",");
});
show("in a `try` in a loop", () => {
	const run = (how: string) => {
		for (const a of new Closes(how, 2)) {
			try {
				for (const b of new Closes(`${how} inner`, 2)) { if (how === "return") return `${a} ${b}`; if (how === "nothing") return undefined; break; }
			} finally { said.push("finally"); }
		}
		return "end";
	};
	return `${run("return")},${run("nothing") ?? "-"},${run("break")}`;
});
show("several values through a `try`", () => {
	const run = (): LuaTuple<[number, undefined, string]> => {
		try {
			for (const n of new Closes("a", 4)) { try { return $tuple(n, undefined, "last"); } finally { said.push("inner finally"); } }
		} finally { said.push("outer finally"); }
		return $tuple(0, undefined, "");
	};
	const [first, , last] = run();
	return `${first} ${last}`;
});
show("asked whether it can be gone over", () => {
	const count = new Count(1);
	const either: Count | { n: number } = count;
	const other: Count | { n: number } = { n: 1 };
	return [Symbol.iterator in count, count[Symbol.iterator] !== undefined, Symbol.iterator in either, Symbol.iterator in other].map(v => `${v}`).join(",");
});
show("functions that keep the value", () => {
	const kept = new Array<() => number>();
	for (const n of new Closes("a", 3)) kept.push(() => n);
	let last = 0;
	for (last of new Count(2)) kept.push(() => last);
	return kept.map(f => f()).join(",");
});
show("a generator from the class", () => { const seen = new Array<string>(); for (const item of new Bag(["x", "y", "z"])) { if (item === "z") break; seen.push(item); } return seen.join(","); });
show("of an object", () => {
	const evens = { *[Symbol.iterator]() { for (let n = 0; ; n += 2) yield n; } };
	let sum = 0;
	for (const n of evens) { if (n > 6) break; sum += n; }
	return sum;
});
show("an object with functions", () => {
	const from = (last: number) => {
		let at = 0;
		return { [Symbol.iterator]: () => ({
			next: (): IteratorResult<number, undefined> => { at += 1; return at > last ? { done: true, value: undefined } : { done: false, value: at }; },
			return: (): IteratorResult<number, undefined> => { said.push(`closed at ${at}`); return { done: true, value: undefined }; },
		}) };
	};
	let sum = 0;
	for (const n of from(5)) { if (n === 4) break; sum += n; }
	return sum + [...from(3)].size();
});
show("behind a type without a `return`", () => {
	const run = (from: Numbers, to: number) => { let sum = 0; for (const n of from) { if (n === to) break; sum += n; } return sum; };
	return [run(new Closes("a", 4), 3), run(new Count(4), 3), run(new Closes("b", 2), 3)].join(",");
});
show("behind a type without a `return`, returned from", () => {
	const run = (from: Numbers, to: number) => { for (const n of from) if (n === to) return n * 10; return 0; };
	return [run(new Closes("a", 4), 3), run(new Count(4), 3), run(new Count(1), 3)].join(",");
});
show("one that may have it", () => {
	const run = (from: Shuts) => { for (const n of from) if (n === 2) break; else said.push(`${n}`); };
	run(new Closes("a", 4)); run(new Count(4));
	return why(() => { for (const n of new Closes("b", 4) as Shuts) throw { why: `body ${n}` }; });
});
show("a type parameter", () => {
	const run = <T extends Closes>(from: T) => { for (const n of from) if (n === 2) return n; return 0; };
	return run(new Closes("a", 3));
});

show("a list of it", () => [0, ...new Closes("a", 3), ...new Count(2), 9].join(","));
show("a list of an object's", () => [...new Bag([1, 2]), ...new Bag([3])].join(","));
show("arguments of it", () => math.max(...new Closes("a", 4)) + new Array<number>().size());
show("a pattern", () => { const [a, b] = new Closes("a", 4); return a + b; });
show("a pattern that takes all", () => { const [a, ...rest] = new Closes("a", 4); return `${a} of ${rest.join("")}`; });
show("a pattern that wants more", () => { const [a, b, c = 9] = new Closes("a", 2); return [a, b, c].join(","); });
show("a pattern that ends with it", () => { const [a, b] = new Closes("a", 2); return a + b; });
show("a pattern that assigns", () => { let a = 0, b = 0; [a, , b] = new Closes("a", 4); return `${a}${b}`; });
show("a pattern of a generator", () => { const [a, b] = new Bag(["x", "y", "z"]); return a + b; });
show("a pattern behind a type without a `return`", () => { const [a] = new Closes("a", 4) as Numbers; const [b] = new Count(4) as Numbers; return a + b; });
show("a parameter", () => { const run = ([a, b]: Closes) => a * 10 + b; return run(new Closes("a", 4)); });

const early = (() => { for (const n of new Closes("top", 3)) if (n === 2) return n; return 0; })();
print("early", early);
for (const n of new Closes("file", 3)) { if (n === 2) break; said.push("in the file"); }
print(said.join(" "));

/** The body waits, and goes on. */
async function waits(from: Closes | Count, how: string) {
	let sum = 0;
	for (const n of from) {
		await Promise.resolve(n);
		if (n === 3 && how === "break") break;
		if (n === 3 && how === "return") return `returned ${sum}`;
		if (n === 3 && how === "throw") throw { why: "thrown late" };
		sum += n;
		await Promise.resolve(n);
	}
	return `ended ${sum}`;
}
async function waiting() {
	for (const how of ["break", "return", "throw", "end"]) {
		for (const from of [new Closes(how, 4), new Count(4)]) {
			said = [];
			let got = "";
			try { got = await waits(from, how); } catch (e) { got = (e as { why: string }).why; }
			print("the body waits", how, got, "|", said.join(" "));
		}
	}
}

// Behind the types of the library, `next` is declared as a function, which a method of a class can be too.
class Itself implements Iterable<number> {
	private at = 0;
	next(): IteratorResult<number, void> { this.at += 1; return this.at > 3 ? { done: true, value: undefined } : { done: false, value: this.at }; }
	return() { print("closed itself"); return { done: true, value: undefined }; }
	[Symbol.iterator](): Iterator<number> { return this; }
}
class Made implements Iterable<number> {
	[Symbol.iterator](): Iterator<number> {
		let at = 0;
		return { next: () => { at += 1; return at > 2 ? { done: true, value: undefined } : { done: false, value: at }; } };
	}
}
class Yields implements Iterable<number> {
	*[Symbol.iterator](): Iterator<number, void, string | undefined> { const got = yield 1; print("got", got); yield 2; }
}
class Both { *[Symbol.iterator](): IterableIterator<number> { yield 1; yield 2; } }
for (const n of new Itself()) { if (n === 3) break; print("itself", n); }
for (const n of new Made()) print("made", n);
for (const n of new Yields()) print("yields", n);
for (const n of new Both()) print("both", n);
print([...new Itself(), ...new Made(), ...new Yields(), ...new Both()].join(","));
const [one, two] = new Itself();
print(one + two);

// One of the two has a `return`, and the other makes a generator, which has none.
class Shutting { [Symbol.iterator]() { let at = 0; return { next: (): IteratorResult<number, void> => { at += 1; return at > 3 ? { done: true, value: undefined } : { done: false, value: at }; }, return: (): IteratorResult<number, void> => { print("shut"); return { done: true, value: undefined }; } }; } }
class Counting { *[Symbol.iterator](): Generator<number, void> { yield 1; yield 2; yield 3; } }
function either(o: Shutting | Counting, stop: number) { for (const n of o) { if (n === stop) return `stopped at ${n}`; } return "went on"; }
print(either(new Shutting(), 2), either(new Counting(), 2), either(new Shutting(), 5), either(new Counting(), 5));
function first(o: Shutting | Counting) { const [n] = o; return n; }
print(first(new Shutting()), first(new Counting()));
// A type built on one of the library: a class has the member, and a generator does not.
interface Labelled<T> extends IterableIterator<T> { label: string }
class Marked implements Labelled<number> { label = "marked"; private at = 0; next = () => { this.at += 1; return this.at > 2 ? { done: true as const, value: undefined } : { done: false as const, value: this.at }; }; [Symbol.iterator]() { return this; } }
const labels = (o: Labelled<number>) => { const out: number[] = []; for (const n of o) out.push(n); return `${o.label} ${out.join(",")}`; };
const generated = new Counting()[Symbol.iterator]() as unknown as Labelled<number>;
generated.label = "generated";
print(labels(new Marked()), labels(generated));
// Nothing is read, and it is closed all the same.
const [] = new Shutting();
[] = new Shutting();
const [,] = new Shutting();

// What the library makes an iterator of, asked for it by hand.
class Hands { private items = [3, 4]; [Symbol.iterator]() { return this.items[Symbol.iterator](); } }
print([...new Hands(), ...new Hands()].join(","));
class Names { constructor(private names: Set<string>) {} [Symbol.iterator]() { return this.names[Symbol.iterator](); } }
for (const n of new Names(new Set(["ada"]))) print(n);
const pairs_of = new Map([["a", 1]])[Symbol.iterator]();
const [key, held] = pairs_of.next().value as [string, number];
print(key, held, pairs_of.next().done);
let chars = ""; const letters = "héy"[Symbol.iterator](); for (let r = letters.next(); !r.done; r = letters.next()) chars += `${r.value}.`; print(chars);
const made = (function* () { yield 1; yield 2; })(); print(made[Symbol.iterator]() === made, made[Symbol.iterator]().next().value);
let filled = [1, 2]; const before = filled[Symbol.iterator](); filled = []; print(before.next().value);
const walk = (i: IterableIterator<number>) => i[Symbol.iterator]().next().value; print(walk(made as IterableIterator<number>), walk(new Marked()));
const none = undefined as number[] | undefined; print(none?.[Symbol.iterator]() === undefined);

// A method of an object behind a type that has a function there.
const behind = { [Symbol.iterator](): Iterator<number> { const it = { at: 0, next() { this.at += 1; return this.at > 2 ? { done: true as const, value: undefined } : { done: false as const, value: this.at }; } }; return it; } };
print([...behind].join(","));
class Sent implements Iterable<string> { [Symbol.iterator](): Iterator<string> { return (function* (): Generator<string, void, unknown> { const got = yield "first"; yield `${got === undefined}`; })() as Iterator<string>; } }
print([...new Sent()].join(","));

// `return` is asked for when it is called, and one of the two is a method.
class Late { return?: () => { value: number }; private at = 0; next() { this.at += 1; this.return = () => { print("late", this.at); return { value: 0 }; }; return { value: this.at }; } [Symbol.iterator]() { return this; } }
for (const n of new Late()) if (n === 2) break;
class ByMethod { n = 7; next() { return { value: 1 }; } return() { print("by method", this.n); return { value: 0 }; } [Symbol.iterator]() { return this; } }
class ByField { next() { return { value: 1 }; } return = () => { print("by field"); return { value: 0 }; }; [Symbol.iterator]() { return this; } }
for (const o of [new ByMethod(), new ByField()] as (ByMethod | ByField)[]) for (const _ of o) break;

// The value is taken before the place is worked out.
const result = { value: 1 }; const place = () => { result.value = 2; return result; };
for (place().value of { [Symbol.iterator]() { return this; }, next() { return result; } }) break;
print(result.value);
function* anything(x: any) { yield* x; }
print([...(anything(new Hands()) as Generator<number>)].join(","), [...(anything(new Counting()) as Generator<number>)].join(","));

waiting();
