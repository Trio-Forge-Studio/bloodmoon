// Guards for types that hold unique symbols, which only mark a type: there are none in Luau.
interface Generic<T, M> {
	_flamework_macro_generic: [T, M];
}

/** @metadata macro */
declare function guard<T>(meta?: Generic<T, "guard">): unknown;

declare const MARK: unique symbol;
declare const OTHER: unique symbol;

interface Marked {
	readonly _mark: unique symbol;
}
interface Item extends Marked {
	name: string;
	readonly kind: typeof MARK;
}
interface Loose {
	readonly kind?: typeof MARK;
	either: typeof MARK | typeof OTHER;
	named: string | typeof MARK;
}

guard<Marked>();
guard<Item>();
guard<Loose>();
guard<Boolean>();
guard<Array<Boolean>>();
guard<Boolean | undefined>();
guard<Boolean | string>();
guard<{ done: Boolean; count: number }>();
guard<typeof MARK | string>();
guard<typeof MARK | undefined>();
guard<typeof MARK | typeof OTHER>();
guard<symbol | number>();
guard<symbol | boolean | "a">();
guard<string & Marked>();
guard<Item & { more: number }>();
