// A class whose `toString` is a method has a `__tostring`. One that a mapped type or an intersection
// made of methods is a property to TypeScript.
interface Shown {
	toString(): string;
	size: number;
}
interface Told<T> {
	toString(): T;
}

interface Picked extends Pick<Shown, "toString"> {}
class Picked {}

type Frozen = Readonly<Shown>;
interface FromAlias extends Frozen {}
class FromAlias {}

declare const makeBoth: new () => Shown & { toString(): string };
class FromBoth extends makeBoth {}

type Twice = Told<"a"> & Told<string>;
interface FromTwice extends Twice {}
class FromTwice {}

// The same method by two ways, or in one of the two, stays one.
interface Left extends Shown {
	left: number;
}
interface Right extends Shown {
	right: number;
}
type Sides = Left & Right;
interface FromSides extends Sides {}
class FromSides {}

declare const makeOne: new () => Shown & { other: number };
class FromOne extends makeOne {}

const written = {
	toString() {
		return "written";
	},
};
type Written = typeof written;
interface FromLiteral extends Written {}
class FromLiteral {}
class BelowLiteral extends FromLiteral {
	toString() {
		return "below";
	}
}

print(Picked, FromAlias, FromBoth, FromTwice, FromSides, FromOne, FromLiteral, BelowLiteral);
