//!native
// A function is there from the start of its list, whatever stands above its line.
print("top", twice(2), typeIs(shared, "function"));
/** Twice as much. */
function twice(n: number) {
	return shared(n) * 2;
}
const by_name = { run: later, late: () => later(1) };
print(by_name.run(1), by_name.late(), by_name.run === later);
function shared(n: number) {
	return n + 0.5;
}
// This one is only used below.
function later(n: number) {
	return `later ${n}`;
}

declare function on_event(callback: (n: number) => string): string;
export function closures() {
	const heard = on_event((n) => handler(n));
	const waits = () => handler(3);
	return [heard, waits()];
	function handler(n: number) {
		return `handled ${n}`;
	}
}
// The common way to write a script: what the function reads is declared below its first use.
export function listens() {
	const heard = on_event(handler);
	const seen = new Map<number, number>();
	handler(1);
	function handler(n: number) {
		seen.set(n, seen.size() + 1);
		return `${n}`;
	}
	return [heard, seen.size(), handler(2), seen.size()];
}
export function each_other(n: number) {
	const found = even(n);
	function odd(m: number): boolean {
		return m === 0 ? false : even(m - 1);
	}
	function even(m: number): boolean {
		return m === 0 ? true : odd(m - 1);
	}
	return found ? "even" : "odd";
}
export function reads_between(give: boolean) {
	const early = give ? undefined : count_up();
	let count = 5;
	const step = 2;
	function count_up() {
		if (give) count += step;
		return give ? count : -1;
	}
	return [early ?? "none", count_up(), count];
}
export function in_loop(list: number[]) {
	const all: (() => number)[] = [];
	for (const n of list) {
		if (n === 2) continue;
		all.push(times);
		const factor = n * 10;
		function times() {
			return n * factor;
		}
	}
	return all.map((f) => f());
}
export function in_class() {
	const made = new Box(2).size();
	class Other {
		static first = grown(10);
		static {
			this.first += grown(0);
		}
		[key()]() {
			return grown(1);
		}
	}
	return [made, Other.first, (new Other() as unknown as { named(): number }).named()];
	function grown(n: number) {
		return n + 1;
	}
	function key() {
		return "named" as const;
	}
}
class Box {
	constructor(private n: number) {}
	size() {
		return area(this.n);
	}
}
class Bigger extends Box {
	constructor() {
		super(side());
		function side() {
			return 7;
		}
	}
}
export function boxes() {
	return new Bigger().size();
}
function area(n: number) {
	return n * n;
}
export async function waiting() {
	const n = await soon(4);
	const all = [...upto(3)];
	return [n, ...all];
	async function soon(m: number) {
		return m;
	}
	function* upto(m: number) {
		for (let i = 1; i <= m; i++) yield i;
	}
}
export function in_cases(n: number) {
	switch (n) {
		case 1:
			return inner(n);
			function inner(m: number) {
				return `inner ${m}`;
			}
		default: {
			const given = other();
			function other() {
				return "other";
			}
			return given;
		}
	}
}
// In a default, and with several signatures.
export function in_default(
	make = () => {
		const early = add(1, 2);
		const more = 5;
		/** Of one. */
		function add(n: number): number;
		/** Of two. */
		function add(n: number, m: number): number;
		function add(n: number, m = 0) {
			return m === 0 ? n + more : n + m;
		}
		return early + add(1);
	},
) {
	return make();
}
// What nothing uses above its line stays where it is.
export function stays() {
	function a() {
		return b();
	}
	const c = () => b();
	function b() {
		return "b";
	}
	return a() + c();
}
print(named());
export default function named() {
	return "the default";
}
