// Types worked out from their parts: aliases that go on without end, functions called where they
// are written, intersections that tell their members apart, and lists that say how long they are.

type Nested<T> = T | [T, Nested<[T, T]>];
declare function outermost<T>(value: Nested<T>, other: T): T;

export function called(list: [number, boolean?], rest: [string, ...number[]]) {
	const first = (function (a, b) {
		return b ? a + 1 : a;
	})(...list);
	const second = (function (a, ...others) {
		return a.size() + others.size();
	})(...rest);
	const third = ((a, b = 2, c?: string) => (c !== undefined ? a : a + b))(1);
	return first + second + third;
}

interface Slots {
	left?: { size: number };
	right?: { count: number };
}
type OneSlot = { left: object; right: undefined } | { left: undefined; right: object };

export function slot(held: Slots & OneSlot) {
	if (held.left !== undefined) return held.left.size;
	return held.right.count;
}

type Lazy<T> = T & {};
type Changes<C> = { [K in keyof C]?: ((context: C) => C[K]) | C[K] };
interface Change<C> {
	run(context: C): C;
}

function assign<C>(changes: Changes<Lazy<C>>): Change<C> {
	return {
		run(context: C) {
			const made = { ...(context as object) } as Record<string, unknown>;
			for (const key of ["count", "name"]) {
				const value = (changes as Record<string, unknown>)[key];
				if (value === undefined) continue;
				made[key] = typeIs(value, "function") ? (value as (context: C) => unknown)(context) : value;
			}
			return made as C;
		},
	};
}

function machine<C>(config: { context: C; entry: Change<C> }) {
	return config.entry.run(config.context);
}

export function counted() {
	const context = machine<{ count: number; name: string }>({
		context: { count: 1, name: "a" },
		entry: assign({ count: (held: { count: number }) => held.count + 1 }),
	});
	return `${context.name}${context.count}`;
}

type Pair = number[] & { length: 2 };

export function paired() {
	const pair: Pair = [1, 2];
	return pair[0] + pair[1];
}

type Sink<T> = { set(value: T): void };
type Drain<T> = { set(value: T): void };

export function poured() {
	const seen = new Array<string>();
	const sink: Sink<(x: string) => void> = {
		set(value) {
			value("a");
		},
	};
	const drain: Drain<(x: unknown) => void> = sink;
	drain.set(x => seen.push(tostring(x)));
	return seen;
}

export type Outer = ReturnType<typeof outermost<string>>;
