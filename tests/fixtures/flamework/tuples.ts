// Tuples with optional, rest and named elements.
declare const Intrinsic: unique symbol;
interface TupleGuards<T> {
	_flamework_intrinsic: ["tuple-guards", T];
}
interface Labels<T> {
	_flamework_macro_tuple_labels: T;
}
interface Guard<T> {
	_flamework_macro_generic: [T, "guard"];
}
interface Many<T> {
	_flamework_macro_many: T;
}
/** @metadata macro */
declare function guards<T extends unknown[]>(meta?: TupleGuards<T>): void;
/** @metadata macro */
declare function guard<T>(meta?: Guard<T>): void;
/** @metadata macro */
declare function labels<T extends unknown[]>(meta?: Labels<T>): void;
/** @metadata macro */
declare function both<T extends unknown[]>(meta?: Many<{ labels: Labels<T>; guards: TupleGuards<T> }>): void;

guards<[]>();
guards<[string]>();
guards<[string, number?]>();
guards<[name: string, count?: number]>();
guards<[string, ...number[]]>();
guards<[string, boolean?, ...(string | number)[]]>();
guards<string[]>();
guards<[...string[], number]>();
guards<Parameters<(name: string, count?: number, ...rest: boolean[]) => void>>();
guards<Parameters<() => void>>();
guards<Parameters<(...all: string[]) => void>>();

guard<[string, number?]>();
guard<[string, ...number[]]>();
guard<{ pair: [x: number, y?: string] }>();

labels<[]>();
labels<[name: string, count?: number, ...rest: string[]]>();
labels<[name: string, number]>();
labels<string[]>();
labels<Parameters<(name: string, count?: number, ...rest: boolean[]) => void>>();

both<[name: string]>();
