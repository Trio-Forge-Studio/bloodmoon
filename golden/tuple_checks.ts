// Generics and callbacks that keep the count of values, which roblox-ts lets through.
type Row = [number, number];
type Pair = LuaTuple<Row>;
type Many = LuaTuple<Row | [number, number, number]>;
type MapRow<A extends number[], V> = { [K in keyof A]: V };

function pair(): Pair {
	return $tuple(1, 2);
}

function many(): Many {
	return pair();
}

function run<T extends unknown[]>(fn: () => LuaTuple<T>): LuaTuple<T> {
	return fn();
}

function wrap<T extends unknown[]>(fn: () => LuaTuple<T>) {
	return () => fn();
}

function maybe<T extends unknown[]>(fn?: () => LuaTuple<T>) {
	return fn ? select("#", ...fn()) : 0;
}

function keep<F extends () => Pair>(fn: F) {
	return fn;
}

function store<T>(value: T) {
	return { get: () => value, again: () => store(value) };
}

declare function copy<T extends number[]>(fn: () => LuaTuple<T>): LuaTuple<[...MapRow<T, T[number]>]>;

export const [a, b] = run(pair);
export const [c, d] = run<Row>(pair);
export const [e] = wrap(pair)();
export const count = maybe(pair) + maybe();
export const kept = keep(pair)()[1];
export const [ok, first] = pcall(pair);
export const [fine, one] = xpcall(pair, e => `${e}`);
export const stored = store(store(1).get() + 1).again().get();
export const copied = () => select("#", ...copy(many));

const callback: () => Pair = pair;
const nothing: () => void = pair;
const row = (): Row => {
	const [x, y] = pair();
	return [x, y];
};
export const rows = [row, row];
export const either = ok ? pair : callback;
nothing();
print(twice(1)[1]);

function twice(from: number): Pair;
function twice(from: string): Pair;
function twice(from: unknown): Pair {
	return $tuple(from as number, 2);
}

class Box<T> {
	constructor(private value: T) {}
	read() {
		return this.value;
	}
}

class Pairs extends Box<Row> {
	both(): Pair {
		return $tuple(...this.read());
	}
}

export const box = new Pairs(row()).both()[0];
