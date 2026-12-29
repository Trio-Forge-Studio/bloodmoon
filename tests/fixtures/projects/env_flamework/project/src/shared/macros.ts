import { Modding } from "@flamework/core";

/** @metadata macro */
export function id<T>(meta?: Modding.Generic<T, "id">): string {
	return meta as never;
}

/** @metadata macro */
export function guard<T>(meta?: Modding.Generic<T, "guard">): (value: unknown) => value is T {
	return meta as never;
}

/** @metadata macro */
export function here(line?: Modding.Caller<"line">) {
	print(line);
}
