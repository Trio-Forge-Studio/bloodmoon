// What the functions that a generated program only declares do in JavaScript: `bodies.luau` is the same in Luau.
// Every call is a line of what the program prints. What a function answers follows from how many calls there
// were before it, so both sides get the same for as long as they call the same in the same order.
(() => {
	let calls = 0;
	const show = globalThis.__show;
	const say = (name, args) => {
		// Absent arguments at the end say nothing: JavaScript writes some that Luau leaves out.
		const given = [...args];
		while (given.length > 0 && given.at(-1) === undefined) given.pop();
		__print(`${name}(${given.map(x => show(x)).join(", ")})`);
		if (++calls > 3000) throw "too many calls";
		return calls;
	};
	const pick = (list, n) => list[n % list.length];
	const NUMBERS = [1, 2, 0, 3, -1, 2.5, 10];
	const TEXTS = ["a", "", "b", "12", "xyz"];
	const number = n => pick(NUMBERS, n);
	const text = n => pick(TEXTS, n);
	const list = n => pick([[1, 2, 3], [4, 0], [5], []], n);

	/** An `O`. Which of the fields that may be missing it has depends on `n`. */
	const object = (n, deep) => {
		const o = {
			n: number(n),
			xs: pick([[1, 2, 3], [5], [2, 0], []], n),
			f(x) {
				return number(say("f", [x]));
			},
			m(x) {
				return this.n + number(say("m", [x]));
			},
		};
		if (n % 2 === 0) o.s = text(n);
		if (n % 3 === 0) o.b = n % 2 === 0;
		if (n % 4 === 1) o.z = number(n + 1);
		if (n % 5 < 2) o.ss = ["p", "q"];
		if (n % 3 === 1) o.g = x => number(say("g", [x]));
		if (n % 4 === 2) {
			o.k = (x, y) => {
				const call = say("k", [x, y]);
				return call % 3 === 0 ? undefined : number(call);
			};
		}
		if (deep && n % 2 === 1) o.o = object(n + 1, false);
		return o;
	};
	const instance = n => {
		const k = {
			n: number(n),
			m(x) {
				return this.n + number(say("m", [x]));
			},
		};
		if (n % 2 === 0) k.s = text(n);
		return k;
	};

	const define = (name, make) => {
		globalThis[name] = (...args) => make(say(name, args));
	};
	/** One whose answer is missing at every third call. */
	const maybe = (name, make) => define(name, n => (n % 3 === 0 ? undefined : make(n)));
	define("fn", number);
	define("fs", text);
	define("fb", n => n % 2 === 0);
	define("fo", n => object(n, true));
	maybe("mn", number);
	maybe("ms", text);
	maybe("mb", n => n % 2 === 0);
	maybe("mo", n => object(n, true));
	define("fu", n => (n % 2 === 0 ? number(n) : text(n)));
	define("fa", list);
	maybe("ma", list);
	define("fz", n => pick([["a", "b"], [], ["c"]], n));
	define("fos", n => pick([[object(n, false), object(n + 1, false)], [], [object(n, true)]], n));
	define("fbs", n => pick([[true, false], [], [false]], n));
	define("fk", instance);
	define("fmap", n => new Map(pick([[["a", 1], ["b", 2]], [], [["a", 0]]], n)));
	define("fset", n => new Set(pick([[1, 2], [], [0]], n)));
	define("ft", n => [number(n), text(n)]);
	define("en", n => pick([0, 5, 6], n));
	define("tg", text);
	define("use", () => undefined);
	globalThis.same = x => x;
	globalThis.E = { A: 0, B: 5, C: 6, 0: "A", 5: "B", 6: "C" };

	// The way out of a loop that would not end: `both.mjs` puts it there.
	let turns = 0;
	globalThis.stop = () => ++turns > 40;
	globalThis.ipairs ??= function* (values) {
		for (let i = 0; i < values.length && values[i] !== undefined; i++) yield [i + 1, values[i]];
	};
})();
