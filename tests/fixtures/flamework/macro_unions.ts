interface Metadata<T> {
	text: string;
	guard: (value: unknown) => value is T;
}
type Generic<T, M extends keyof Metadata<T>> = Metadata<T>[M] & { _flamework_macro_generic: [T, M] };
type Many<T> = T & { _flamework_macro_many: T };
type TupleLabels<T extends readonly unknown[]> = (string[] & { _flamework_macro_tuple_labels: T }) | undefined;

export interface Alpha {
	hp: number;
}
export interface Beta {
	mp: number;
}

type Pair = [string, Alpha];

/** @metadata macro */
function told<U>(meta?: Many<U extends object ? Generic<U, "text"> : "plain">) {
	return meta;
}

/** @metadata macro */
function guarded<U>(value: unknown, meta?: Many<U extends object ? Generic<U, "guard"> : "plain">) {
	return meta;
}

/** @metadata macro */
function names<T extends unknown[]>(meta?: Many<TupleLabels<T>>) {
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
