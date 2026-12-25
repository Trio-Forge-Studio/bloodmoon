// rules: @typescript-eslint/array-type [{ "default": "generic" }]
// fixes differ: the file has another type of that name, and words would grow together.
interface Array<T> { mine: T; }
type A = number[];
type B = readonly number[];
type D = keyof(string | number)[];
export namespace Inner {
	interface ReadonlyArray<T> { mine: T; }
	export type C = readonly number[];
}
