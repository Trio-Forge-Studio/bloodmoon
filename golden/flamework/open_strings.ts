// `string & {}`, which keeps the literals beside it apart for an editor, in guards, ids and lists.
import { Flamework, Modding } from "@flamework/core";
import { t } from "@rbxts/t";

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

export const isName = Flamework.createGuard<Name>();
export const isOpen = Flamework.createGuard<Open>();
export const isSize = Flamework.createGuard<Size>();
export const isTurned = Flamework.createGuard<{} & string>();
export const isMaybe = Flamework.createGuard<Name | undefined>();
export const isProps = Flamework.createGuard<Props>();
export const isList = Flamework.createGuard<Array<string & {}>>();
export const isMap = Flamework.createGuard<Map<Name, Size>>();
export const isKeys = Flamework.createGuard<keyof Record<Name, 1>>();
export const isBrand = Flamework.createGuard<string & { readonly brand: 1 }>();
export const isPair = Flamework.createGuard<Name | { a: Name }>();
export const isPlain = Flamework.createGuard<"a" | (string & NonNullable<unknown>)>();

export const text = Flamework.id<Props>();
/** @metadata macro */
export function name<T>(id?: Modding.Generic<T, "text">, guard?: Modding.Generic<T, "guard">) {
	return [id, guard];
}
name<Name>();
name<Open>();
name<Size>();
print(t.string(name));
