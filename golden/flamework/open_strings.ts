// `string & {}`, which keeps the literals beside it apart for an editor, in guards, ids and lists.
interface Generic<T, M> {
	_flamework_macro_generic: [T, M];
}

/** @metadata macro */
declare function guard<T>(meta?: Generic<T, "guard">): unknown;

type Name = "a" | "b" | (string & {});
type Size = 1 | (number & {});
type Open = string & {};
interface Props {
	name?: Name;
	open: Open;
	size: Size;
	names: Array<Name>;
	table: Record<Name, number>;
	pair: [Name, Size?];
	either: (string & {}) | (number & {}) | undefined;
}

export const isName = guard<Name>();
export const isOpen = guard<Open>();
export const isSize = guard<Size>();
export const isTurned = guard<{} & string>();
export const isMaybe = guard<Name | undefined>();
export const isProps = guard<Props>();
export const isList = guard<Array<string & {}>>();
export const isMap = guard<Map<Name, Size>>();
export const isKeys = guard<keyof Record<Name, 1>>();
export const isBrand = guard<string & { readonly brand: 1 }>();
export const isPair = guard<Name | { a: Name }>();
interface Marked {
	[key: string & { readonly brand: 1 }]: number;
}
interface Own extends Marked {
	a: string & {};
}
export const isKeyed = guard<{ [key: string & {}]: number }>();
export const isCounted = guard<Record<number & {}, Name>>();
export const isMarked = guard<Marked>();
export const isOwn = guard<Own>();
export const isBranded = guard<Record<string & { readonly brand: 1 }, number>>();
export const isBoth = guard<Record<Name, number> & { c: number }>();
export const isPlain = guard<"a" | (string & NonNullable<unknown>)>();

/** @metadata macro */
export function name<T>(id?: Generic<T, "text">, shape?: Generic<T, "guard">) {
	return [id, shape];
}
name<Name>();
name<Open>();
name<Size>();
