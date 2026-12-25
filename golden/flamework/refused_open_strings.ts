// A list a macro asks for has no value for `string & {}`, as it has none for any `string`.
import { Modding } from "@flamework/core";

type Name = "a" | (string & {});
/** @metadata macro */
export function many<T>(value?: Modding.Many<T>) {
	return value;
}
many<Name[]>();
many<string & {}>();
many<string>();
many<"a" | "b">();
many<{ a: Name; b: string & {} }>();
many<[Name, string & {}]>();
many<1 | (number & {})>();
