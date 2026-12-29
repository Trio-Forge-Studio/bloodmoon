import { Modding } from "@flamework/core";

/** @metadata macro */
export function guard<T>(meta?: Modding.Generic<T, "guard">): (value: unknown) => value is T {
	return meta as never;
}

type Many<T> = T & { _flamework_macro_many: T };

/** @metadata macro */
export function kinds<T extends { kind: string }>(meta?: Many<(T extends T ? { [K in keyof T]: K }[keyof T] | T["kind"] : never)[]>) {
	return meta;
}
