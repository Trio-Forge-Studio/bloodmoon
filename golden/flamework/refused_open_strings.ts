// A list a macro asks for has no value for `string & {}`, as it has none for any `string`.
interface Many<T> {
	_flamework_macro_many: T;
}

type Name = "a" | (string & {});
/** @metadata macro */
function many<T>(value?: Many<T>) {
	return value;
}
many<Name[]>();
many<string & {}>();
many<string>();
many<"a" | "b">();
many<{ a: Name; b: string & {} }>();
many<[Name, string & {}]>();
many<1 | (number & {})>();

interface Generic<T, M> {
	_flamework_macro_generic: [T, M];
}
/** @metadata macro */
declare function guard<T>(meta?: Generic<T, "guard">): unknown;
guard<Record<`a${string}`, number>>();
guard<{ [key: string & {}]: number; [key: number & {}]: number }>();
guard<`a${string}` & {}>();
