import { Modding } from "@flamework/core";

export interface Alpha {
	hp: number;
}
export interface Beta {
	mp: number;
}

type Pair = [string, Alpha];

/** @metadata macro */
function told<U>(meta?: Modding.Many<U extends object ? Modding.Generic<U, "text"> : "plain">) {
	return meta;
}

/** @metadata macro */
function guarded<U>(value: unknown, meta?: Modding.Many<U extends object ? Modding.Generic<U, "guard"> : "plain">) {
	return meta;
}

/** @metadata macro */
function names<T extends unknown[]>(meta?: Modding.Many<Modding.TupleLabels<T>>) {
	return meta;
}

// Each part of the union gets a condition of its own, and what is asked is asked of all of them.
print(told<Alpha | { only: number }>());
print(told<Alpha | Beta>());
print(told<Alpha>());
print(told<string>());
print(guarded<Alpha | Beta>(1));

// What has no name has an empty one.
print(names<[]>());
print(names<[a: string, b: number]>());
print(names<[string]>());
print(names<[undefined, unknown]>());
print(names<Pair>());
