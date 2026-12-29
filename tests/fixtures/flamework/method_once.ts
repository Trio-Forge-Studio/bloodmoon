// A method that uses only some of the type parameters around it is one type for all it does not use.

interface Left {
	left: 1;
}
interface Right {
	right: 1;
}
interface Pair<A, B> {
	first(value: A): void;
	second(value: B): void;
	field: (value: A) => void;
	extra: B;
}
type Pairs = Pair<Left, Right> | Pair<Left, Left>;

interface Generic<T, M> {
	_flamework_macro_generic: [T, M];
}
/** @metadata macro */
declare function guard<T>(value?: Generic<T, "guard">): unknown;

export const once = guard<Pairs["first"]>();
export const twice = guard<Pairs["second"]>();
export const field = guard<Pairs["field"]>();
export const all = guard<{ [K in keyof Pairs]: Pairs[K] }>();
