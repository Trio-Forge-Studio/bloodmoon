// A name beside `string`, and what an `as` makes of each of the two.
interface Settings {
	[key: string]: unknown;
	volume: number;
	title: string;
}
type Named<T> = { [K in keyof T as {} extends Record<K & string, 1> ? never : K]: T[K] };
const chosen: keyof Named<Settings> = "volume";
const settings: Named<Settings> = { volume: 3, title: "x" };
print(chosen, settings.volume + 1, settings[chosen]);

// The keys of what is left once one half of a union cannot be.
const enum Shape {
	Round,
	Square,
}
type Sized<T extends Shape> = { shape: T } & ({ shape: Shape.Round; radius: number } | { shape: Shape.Square; side: number });
type Told<T extends Shape> = { [K in keyof Sized<T>]: string };
const round: Told<Shape.Round> = { shape: "round", radius: "2" };
const square: Told<Shape.Square> = { shape: "square", side: "3" };
print(round.radius.size(), square.side + square.shape);

// Bounds that lead back to themselves through a condition.
interface Valued<V extends string = string> {
	val: V;
}
type Once<B extends { [K in keyof B]: Extract<B[Exclude<keyof B, K>], { val: string }>["val"] }> = B;
declare function noSame<
	T extends {
		[K in keyof T]: Extract<T[K], Valued>["val"] extends Extract<T[Exclude<keyof T, K>], Valued>["val"] ? never : defined;
	},
>(vals: T): keyof T;
declare function value<V extends string>(val: V): Valued<V>;
if (settings.volume > 5) print(noSame({ main: value("test"), other: value("test2") }));
