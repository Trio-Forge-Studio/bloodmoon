// Flamework looks for the type of a field by its name, which a symbol does not have.
interface Generic<T, M> {
	_flamework_macro_generic: [T, M];
}

/** @metadata macro */
declare function guard<T>(meta?: Generic<T, "guard">): unknown;

declare const brand: unique symbol;
interface Marked {
	[brand]: string;
	name: string;
}
interface Unknown {
	[brand]: unknown;
}
interface Names extends Array<string> {
	extra: number;
}
interface Counts extends Map<string, number> {
	extra: number;
}
guard<Marked>();
guard<{ [brand]: string }>();
guard<Unknown>();
guard<{ inner?: Marked }>();
guard<Names>();
guard<Counts>();
guard<WeakSet<Part>>();
guard<Generator<number>>();
guard<{ [Symbol.iterator]: number }>();
// A brand of a primitive is not looked at.
guard<string & Marked>();
