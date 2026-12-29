// What a call infers decides the Luau of what is done with it.
function id<T>(x: T): T { return x; }
function pair<A, B>(a: A, b: B): [A, B] { return [a, b]; }
function pipe<A extends unknown[], B, C>(f: (...args: A) => B, g: (b: B) => C): (...args: A) => C { return (...args) => g(f(...args)); }
function make<T>(f: () => T): T { return f(); }
function setup<T, U>(o: { produce: (n: number) => T; consume: (t: T) => U }): U { return o.consume(o.produce(3)); }
function pick<T, K extends keyof T>(o: T, k: K): T[K] { return o[k]; }
function tuple<T extends unknown[]>(...xs: T): T { return xs; }
function constant<const T>(x: T): T { return x; }
function choose(x: string): string[];
function choose(x: number): string;
function choose(x: unknown): unknown { return typeIs(x, "string") ? [x, x] : "one"; }
const twice = <T>(f: (x: T) => T) => (x: T) => f(f(x));

export function strings() {
	const s = id("abc");
	const [a, n] = pair("x", 4);
	return [s + n, a + n, `${n + n}`, s.size(), make(() => [1, 2]).size()];
}

export function truth(n: number, s: string) {
	const a = make(() => n) ? "yes" : "no";
	const b = id(s) ? "yes" : "no";
	const c = setup({ produce: x => x - 3, consume: y => (y ? "some" : "none") });
	const d = pick({ zero: 0, text: "" }, "zero") ? 1 : 2;
	return [a, b, c, d];
}

export function indexes() {
	const t = tuple(10, "b", true);
	const list = id([5, 6, 7]);
	const i = pick({ at: 1 }, "at");
	const [first, ...others] = tuple("p", 1, 2);
	return [t[0], t[1], list[i], constant([7, 8])[1], first, others.size()];
}

export function overloads() {
	const list = choose("a");
	const text = choose(1);
	return [list.size(), text.size(), list[0] + text];
}

export function functions() {
	const size = pipe((s: string) => s + s, d => d.size());
	const more = pipe((n: number) => [n, n], xs => xs.size() + xs[1]);
	const add = twice((n: number) => n + 1);
	const say = twice((s: string) => s + 1);
	return [size("ab"), more(4), add(1), say("a")];
}

export function loops() {
	const out = new Array<string>();
	for (const [k, v] of pick({ m: new Map([["a", 1]]) }, "m")) out.push(k + v);
	for (const v of id(new Set([2]))) out.push(`${v + 1}`);
	for (const c of make(() => "ab")) out.push(c);
	for (const v of make(() => [3])) out.push(`${v}`);
	return out;
}
