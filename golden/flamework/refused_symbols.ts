// A symbol is refused where it is all there is to check.
interface Generic<T, M> {
	_flamework_macro_generic: [T, M];
}

/** @metadata macro */
declare function guard<T>(meta?: Generic<T, "guard">): unknown;

declare const MARK: unique symbol;

interface Marked {
	readonly _mark: unique symbol;
}
interface Holder {
	tag: symbol;
}

guard<typeof MARK>();
guard<symbol>();
guard<Marked["_mark"]>();
guard<Holder>();
guard<Array<typeof MARK>>();
guard<Map<typeof MARK, string>>();
guard<[symbol, string]>();
guard<{ list: Array<symbol> }>();
guard<Marked & typeof MARK>();
guard<Holder & typeof MARK>();
