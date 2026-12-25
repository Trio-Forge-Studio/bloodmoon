// rules: @typescript-eslint/array-type [{ "default": "array-simple" }]
import * as N from "a";
type A = number[] | readonly string[] | number[] | readonly string[];
type B = Array<string | number>;
type C = ReadonlyArray<string | number>;
type D = Array<string | number> | ReadonlyArray<string | number>;
type E = N.T[] | Array<N.T<number>> | N.T[] | Array<N.T<number>>;
type F = Array<Map<number, string>> | Array<Map<number, string>>;
type G = number[][] | number[][] | Array<Array<string | number>>;
type H = number[][] | number[][];
type I = Array<{ a: number }> | Array<() => void> | Array<"a"> | Array<typeof all> | null[] | undefined[] | unknown[] | N[];
type J = readonly number[] | ReadonlyArray<string | number>;
class K { a: this[] = []; b: this[] = []; }
export const all: any[] = [];
