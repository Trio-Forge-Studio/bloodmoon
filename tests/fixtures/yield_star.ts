// `yield*` goes through whatever `for ... of` goes through in JavaScript: roblox-ts reads `next` from the value itself, which only
// a generator has. Each is tried apart, as Luau has no `Symbol` either, and a class that names one can't be made.
declare const calls: IterableFunction<string>;
declare const pairsOf: IterableFunction<LuaTuple<[string, number]>>;

/** Prints what `f` gives, or that it threw. */
function show(name: string, f: () => unknown) {
	const [ok, value] = pcall(f);
	print(name, ok ? value : "threw");
}
/** What `from` gives, no more than nine times, and what it returns. */
function all<T>(from: Generator<T, unknown, undefined>) {
	const texts = new Array<string>();
	for (let turn = from.next(); texts.size() < 9; turn = from.next()) {
		texts.push(!turn.done ? `${turn.value}` : turn.value === undefined ? "end" : `end ${turn.value}`);
		if (turn.done) break;
	}
	return texts.join(" ");
}

show("a list", () => all((function* () { yield* [3, 1, 2]; return "of list"; })()));
show("an empty list", () => all((function* () { yield "first"; yield* new Array<string>(); yield "last"; })()));
show("the value of one", () => all((function* () { const none = yield* ["a"]; return none === undefined; })()));
show("a list that grows", () => {
	const list = [1];
	return all((function* () { yield* list; })()) + ", " + all((function* () {
		for (const n of [5, 6]) { list.push(n); yield* list; }
	})());
});
show("a set", () => all((function* () { yield* new Set(["only"]); })()));
show("a map", () => all((function* () {
	function* entries() { yield* new Map([["key", 7]]); }
	for (const [key, value] of entries()) yield `${key}=${value}`;
})()));
show("a string", () => all((function* () { yield* "aéz"; })()));
show("an empty string", () => all((function* () { yield* ""; })()));
show("a function that is gone through", () => all((function* () { yield* calls; })()));
show("one that gives several values", () => all((function* () {
	function* each() { yield* pairsOf; }
	for (const [name, n] of each()) yield `${name}${n}`;
})()));
show("a generator", () => {
	function* inner(): Generator<number, string, string> { const got = yield 1; return `sent ${got}`; }
	const outer = (function* (): Generator<number, string, string> { return yield* inner(); })();
	outer.next("");
	return outer.next("this").value;
});

show("an iterator of its own", () => {
	class Bag {
		constructor(private items: string[]) {}
		*[Symbol.iterator](): Generator<string, number, undefined> {
			for (const item of this.items) yield item;
			return this.items.size();
		}
	}
	return all((function* () { return yield* new Bag(["x", "y"]); })());
});
show("one from a base, two levels up", () => {
	class First {
		constructor(public name: string) {}
		*[Symbol.iterator](): Generator<string, string, undefined> { yield this.name; return "done"; }
	}
	class Second extends First {}
	class Third extends Second {}
	return all((function* () { return yield* new Third("third"); })());
});
show("one in place of the base's", () => {
	class Base {
		*[Symbol.iterator](): Generator<string, string, undefined> { yield "base"; return "of base"; }
	}
	class Own extends Base {
		*[Symbol.iterator](): Generator<string, string, undefined> { yield "own"; return `own and ${yield* super[Symbol.iterator]()}`; }
	}
	return all((function* () { return yield* new Own(); })()) + ", " + all((function* () { return yield* new Base(); })());
});
show("one whose `next` is a method", () => {
	class Count {
		private at = 0;
		constructor(private last: number) {}
		next(): IteratorResult<number, string> {
			this.at += 1;
			return this.at > this.last ? { done: true, value: "counted" } : { done: false, value: this.at };
		}
		[Symbol.iterator]() { return this; }
	}
	return all((function* () { return yield* new Count(3); })());
});
show("a pattern of one", () => {
	class Count {
		private at = 0;
		next(): IteratorResult<number, undefined> {
			this.at += 1;
			return this.at > 3 ? { done: true, value: undefined } : { done: false, value: this.at };
		}
		[Symbol.iterator]() { return this; }
	}
	class Twice {
		next(): IteratorResult<number, undefined> { return { done: false, value: 0 }; }
		[Symbol.iterator]() { const count = new Count(); count.next(); return count; }
	}
	const [first, , third, fourth = "none"] = new Count();
	const [second, ...rest] = new Twice();
	return `${first} ${third} ${fourth} ${second} ${rest.join(" ")}`;
});
show("one whose `next` is sent values", () => {
	class Echo {
		private said = new Array<string>();
		next(sent?: string): IteratorResult<number, string> {
			if (sent !== undefined) this.said.push(sent);
			return this.said.size() === 2 ? { done: true, value: this.said.join("+") } : { done: false, value: this.said.size() };
		}
		[Symbol.iterator]() { return this; }
	}
	const outer = (function* (): Generator<number, string, string> { return yield* new Echo(); })();
	outer.next("not seen");
	outer.next("a");
	return outer.next("b").value;
});
show("one that never ends", () => {
	const forever = { *[Symbol.iterator](): Generator<number, never, undefined> { for (let n = 1; ; n++) yield n; } };
	return all((function* () { yield* forever; })());
});
show("an `Iterable`", () => {
	function* each<T>(from: Iterable<T>) { yield* from; }
	class Pair {
		*[Symbol.iterator]() { yield "l"; yield "r"; }
	}
	function* made() { yield "m"; }
	return all(each(new Pair())) + ", " + all(each(made()));
});
show("a type with nothing but an iterator", () => {
	interface Effect { [Symbol.iterator](): { next(...args: [] | [undefined]): IteratorResult<string, number> }; }
	class Two {
		constructor(readonly name: string) {}
		private at = 0;
		next() { this.at += 1; return this.at > 2 ? { done: true as const, value: this.at } : { done: false as const, value: this.name + this.at }; }
		[Symbol.iterator]() { return this; }
	}
	function* made() { yield "m"; return 7; }
	const ends: number[] = [];
	function* each(from: Effect) { ends.push(yield* from); }
	return [all(each(new Two("t"))), all(each(made())), all(each({ [Symbol.iterator]() { return new Two("o"); } })), ends.join(" ")].join(", ");
});
show("one of two", () => {
	class Left { left = 1; *[Symbol.iterator]() { yield "left"; } }
	class Right { right = 1; *[Symbol.iterator]() { yield "right"; } }
	function* made(): Generator<string, void, undefined> { yield "made"; }
	function* each(from: Left | Right) { yield* from; }
	function* any(from: Left | Generator<string, void, undefined>) { yield* from; }
	return [all(each(new Left())), all(each(new Right())), all(any(new Left())), all(any(made()))].join(", ");
});
show("a type parameter", () => {
	class Named { constructor(public name: string) {} *[Symbol.iterator]() { yield this.name; } }
	function* each<T extends Named, L extends number[]>(from: T, list: L) { yield* from; yield* list; }
	return all(each(new Named("n"), [4, 5]));
});
show("asked by hand", () => {
	class Once { *[Symbol.iterator]() { yield "by hand"; } }
	const from = new Once()[Symbol.iterator]();
	const key: typeof Symbol.iterator = Symbol.iterator;
	return `${from.next().value} ${from.next().done} ${new Once()[key]().next().value}`;
});
show("the other symbol", () => {
	const held = { [Symbol.asyncIterator]: 1, [Symbol.iterator]: 2 };
	return held[Symbol.asyncIterator] * 10 + held[Symbol.iterator];
});
// Behind the type `Iterable` nothing says what a table is: a list, a set or a map.
show("a list behind the type `Iterable`", () => {
	function* each<T>(from: Iterable<T>) { yield* from; }
	return all(each([1, 2]));
});
