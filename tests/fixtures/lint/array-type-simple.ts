// rules: @typescript-eslint/array-type [{ "default": "array-simple" }]
import * as N from "a";
type A = number[] | readonly string[] | Array<number> | ReadonlyArray<string>;
type B = (string | number)[];
type C = readonly (string | number)[];
type D = Array<string | number> | ReadonlyArray<string | number>;
type E = N.T[] | N.T<number>[] | Array<N.T> | Array<N.T<number>>;
type F = Map<number, string>[] | Array<Map<number, string>>;
type G = Array<Array<number>> | Array<number>[] | Array<Array<string | number>>;
type H = number[][] | Array<number[]>;
type I = { a: number }[] | (() => void)[] | "a"[] | (typeof all)[] | null[] | undefined[] | unknown[] | N[];
type J = Readonly<number[]> | Readonly<(string | number)[]>;
class K { a: this[] = []; b: Array<this> = []; }
export const all: any[] = [];
