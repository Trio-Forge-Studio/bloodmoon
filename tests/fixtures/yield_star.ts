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

show("a list", () => {
	const list = [3, 1, 2];
	return all((function* () { yield* list; return "of list"; })());
});
show("an empty list", () => {
	const none = new Array<string>();
	return all((function* () { yield "first"; yield* none; yield "last"; })());
});
show("the value of one", () => {
	const list = ["a"];
	return all((function* () { const none = yield* list; return none === undefined; })());
});
show("a list that grows", () => {
	const list = [1];
	return all((function* () { yield* list; })()) + ", " + all((function* () {
		for (const n of [5, 6]) { list.push(n); yield* list; }
	})());
});
show("a set", () => {
	const set = new Set(["only"]);
	return all((function* () { yield* set; })());
});
show("a map", () => {
	const map = new Map([["key", 7]]);
	function* entries() { yield* map; }
	return all((function* () { for (const [key, value] of entries()) yield `${key}=${value}`; })());
});
show("a string", () => {
	const text = "aéz";
	return all((function* () { yield* text; })());
});
show("an empty string", () => {
	const text = "";
	return all((function* () { yield* text; })());
});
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
