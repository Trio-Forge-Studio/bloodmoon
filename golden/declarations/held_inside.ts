// What holds a new one of its own kind without end is written eleven times inside itself.
function boxes() {
	class Box<T> {
		constructor(readonly inner: T) {}
		wrap(): Box<this> {
			return new Box(this);
		}
	}
	return new Box(5);
}
export const box = boxes();
function lists() {
	class List<T> {
		declare items: [T, List<T[]>];
		declare one: T;
	}
	return new List<string>();
}
export const list = lists();
function nests() {
	type Nest<T> = { v: T; n: { of: Nest<T[]>; t: T } };
	return {} as Nest<string>;
}
export const nest = nests();
function calls() {
	type Call<T> = (x: T) => Call<T[]>;
	return {} as Call<string>;
}
export const call = calls();
function classes() {
	class Self<T> {
		static of = 5;
		declare v: T;
		self!: Self<T[]>;
		kind = Self;
	}
	return Self;
}
export const self = classes();
function choices() {
	type When<T> = T extends string ? { y: When<T[]>; v: T } : { n: When<T[]> };
	return <T>(v: T) => v as unknown as When<T>;
}
export const choice = choices();
function values() {
	const Made = class Inner<U> {
		value!: U;
		list(): Inner<U[]> {
			return undefined!;
		}
	};
	return new Made<number>();
}
export const value = values();
// One that comes back to itself is left out at once.
function pairs() {
	class First {
		declare second: Second;
		one = 1;
	}
	class Second {
		declare first: First;
		two = 2;
	}
	return { a: new First(), b: new Second(), again: { c: new First() } };
}
export const pair = pairs();
export function first() {
	return pairs().a;
}
