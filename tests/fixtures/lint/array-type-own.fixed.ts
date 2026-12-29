// rules: @typescript-eslint/array-type [{ "default": "generic" }]
// fixes differ: the file has another type of that name, and words would grow together.
interface Array<T> { mine: T; }
type A = Array<number>;
type B = ReadonlyArray<number>;
type D = keyofArray<string | number>;
export namespace Inner {
	interface ReadonlyArray<T> { mine: T; }
	export type C = ReadonlyArray<number>;
}
