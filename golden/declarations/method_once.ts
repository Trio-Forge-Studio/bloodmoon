// A method that uses only some of the type parameters around it is one type for all it does not use.
interface Left {
	left: 1;
}
interface Right {
	right: 1;
}
interface Pair<A, B> {
	first(value: A): void;
	first(value: A, count: number): A;
	second?(value: B): void;
	some?<T extends A>(value: T): T;
	field: (value: A) => void;
}
declare const pairs: { of: Pair<Left, Right> | Pair<Left, Left> };
export type First = { it: (typeof pairs.of)["first"] };
export const taken = {} as { first: (typeof pairs.of)["first"]; some: (typeof pairs.of)["some"]; second: (typeof pairs.of)["second"]; field: (typeof pairs.of)["field"] };
export const { first, some, second, field } = taken;

// Some depend on all: what the body returns, an interface in two parts, a function around it.
declare class Cell<T, U> {
	named(value: T): T;
	loose: U;
}
class Kept<T, U> {
	constructor(
		readonly value: T,
		readonly other: U,
	) {}
	told(value: T): void {}
	read(value: T) {
		return value;
	}
	over(value: T): T;
	over(value: T, count: number): T;
	over(value: T, count?: number) {
		return value;
	}
}
interface Halves<A, B> {
	one(value: A): void;
}
interface Halves<A, B> {
	two(value: B): void;
}
interface Itself<A, B> {
	me(value: A): this;
	other: B;
}
interface More<A, B> extends Pair<A, B> {
	third: B;
}
declare const several: {
	cell: Cell<Left, Right> | Cell<Left, Left>;
	kept: Kept<Left, Right> | Kept<Left, Left>;
	halves: Halves<Left, Right> | Halves<Left, Left>;
	itself: Itself<Left, Right> | Itself<Left, Left>;
	more: More<Left, Right> | More<Left, Left>;
	partial: Partial<Pair<Left, Right>> | Partial<Pair<Left, Left>>;
};
const got = {} as {
	named: (typeof several.cell)["named"];
	told: (typeof several.kept)["told"];
	read: (typeof several.kept)["read"];
	over: (typeof several.kept)["over"];
	one: (typeof several.halves)["one"];
	me: (typeof several.itself)["me"];
	above: (typeof several.more)["first"];
	maybe: (typeof several.partial)["first"];
};
export const { named, told, read, over, one, me, above, maybe } = got;
