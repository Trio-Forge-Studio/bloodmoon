// The functions that `packages/types/language/objects.d.ts` gives `Object` and numbers, which no project reads yet: what is
// used here is declared as it is there.
declare global {
	interface ObjectConstructor {
		keys<T extends object>(object: T): Array<T extends unknown ? { [K in keyof T]-?: K }[keyof T] : never>;
		values<T extends object>(object: T): Array<T extends unknown ? { [K in keyof T]-?: Exclude<T[K], undefined> }[keyof T] : never>;
		entries<T extends object>(object: T): Array<T extends unknown ? { [K in keyof T]-?: [K, Exclude<T[K], undefined>] }[keyof T] : never>;
		fromEntries<K extends string | number, V>(
			entries: Iterable<readonly [K, V]>,
		): string extends K ? Record<K, V> : number extends K ? Record<K, V> : Partial<Record<K, V>>;
		assign<T extends object, A>(target: T, source: A): T & A;
		assign<T extends object, A, B>(target: T, first: A, second: B): T & A & B;
		assign<T extends object, A, B, C>(target: T, first: A, second: B, third: C): T & A & B & C;
	}
	const Object: ObjectConstructor;
	interface ReadonlyMap<K, V> {
		entries(this: ReadonlyMap<K, V>): Array<[K, V]>;
	}
	interface Number {
		toFixed(this: number, digits?: number): string;
	}
}

interface Prices {
	sword: number;
	bow: number;
}

class Pet {
	name = "Rex";
	legs = 4;
	bark() {
		return "woof";
	}
}

function sorted(list: Array<string>) {
	list.sort();
	return list.join(" ");
}

export function listed() {
	const prices: Prices = { sword: 100, bow: 80 };
	print(sorted(Object.keys(prices)));
	print(sorted(Object.values(prices).map((value) => `${value}`)));
	print(sorted(Object.entries(prices).map(([name, price]) => `${name}=${price}`)));
	print(Object.keys({}).size(), Object.values({}).size(), Object.entries({}).size());
	print(sorted(Object.keys(new Pet())), sorted(Object.values(new Pet()).map((value) => `${value}`)));
}

export function numbered() {
	const places = { [0]: "first", [-1]: "last" };
	print(sorted(Object.keys(places).map((place) => `${place}`)));
	print(sorted(Object.keys(places).map((place) => (typeof place === "number" ? "number" : "text"))));
}

export function looped() {
	const prices: Record<string, number> = { sword: 100, bow: 80, axe: 20 };
	let total = 0;
	// Nothing is added or taken out: over the object itself.
	for (const price of Object.values(prices)) total += price;
	for (const name of Object.keys(prices)) {
		if (name !== "axe") total += prices[name];
	}
	for (const [name, price] of Object.entries(prices)) total += price + name.size();
	for (const entry of Object.entries(prices)) total += entry[1];
	print(total);
	// Over the list that was made before.
	for (const name of Object.keys(prices)) prices[`${name}2`] = prices[name] + 1;
	print(sorted(Object.keys(prices)));
	for (const [name, price] of Object.entries(prices)) {
		delete prices[name];
		total += price;
	}
	print(total, Object.keys(prices).size());
}

export function built() {
	const made = Object.fromEntries([
		["sword", 100],
		["bow", 80],
		["sword", 5],
	]);
	print(made.sword, made.bow);
	const again = Object.fromEntries(Object.entries(made));
	print(again === made, sorted(Object.entries(again).map(([name, price]) => `${name}=${price}`)));
	const map = new Map<string, number>([
		["a", 1],
		["b", 2],
	]);
	const fromMap = Object.fromEntries(map);
	const fromViews = Object.fromEntries(map.entries());
	map.set("c", 3);
	print(sorted(Object.keys(fromMap)), sorted(Object.keys(fromViews)));
	const gaps = Object.fromEntries([
		["a", undefined as number | undefined],
		["b", 1 as number | undefined],
	]);
	print(sorted(Object.keys(gaps)));
}

export function assigned() {
	const target: { a: number; b?: number; c?: number } = { a: 1 };
	const result = Object.assign(target, { b: 2 }, { b: 3, c: 4 });
	print(result === target, target.a, target.b, target.c);
	const missing = undefined as { a: number } | undefined;
	Object.assign(target, missing);
	Object.assign(target, target);
	const merged = Object.assign({}, target, { a: 9 });
	print(merged.a, merged.b, merged === target);
}

export function halves() {
	print((0.5).toFixed(0), (2.5).toFixed(0), (-2.5).toFixed(0), (-0.5).toFixed(0), (1.5).toFixed(0), (2.5).toFixed());
	print((0.125).toFixed(2), (0.375).toFixed(2), (1.005).toFixed(2), (1234567.875).toFixed(2), (1125899906842624.5).toFixed(0));
	print((-0).toFixed(1), (-0.001).toFixed(2), (1e21).toFixed(2), (1.5).toFixed(20), (1e-7).toFixed(10));
	print((0 / 0).toFixed(1), (1 / 0).toFixed(), (-1 / 0).toFixed(3));
}

export function digits(count: number) {
	return (2.5).toFixed(count);
}
