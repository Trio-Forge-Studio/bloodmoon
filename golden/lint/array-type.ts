// rules: @typescript-eslint/array-type
import * as N from "a";
type A = Array<number>;
type B = ReadonlyArray<string | number>;
type C = Array<string | number>;
type D = Array<() => void>;
type E = Array<new () => object>;
type F = Array<{ a: number }>;
type G = Array<Array<number>>;
type H = ReadonlyArray<ReadonlyArray<number>>;
type I = Array<ReadonlyArray<number>>;
type J = ReadonlyArray<number>["size"];
type K = Array<number>[number];
type L = Array<N.T>;
type M = Array<N.T<number>>;
type O = Array<keyof A>;
type P = Array<A extends B ? 1 : 2>;
type Q = Array<readonly number[]>;
type R = Array<typeof N.x>;
type S = Array<N.x["a"]>;
type T = Array<"a">;
type U = Array<(string)>;
type V = Array<(string | number)>;
type W = Array;
type X = Readonly<number[]>;
type Y = Readonly<(string | number)[]>;
type Z = Readonly<Array<number>>;
type AA = Readonly<{ a: number }>;
type AB = number[] | readonly string[];
type AC = ReadonlyArray<number>[];
type AD = (ReadonlyArray<number>)[];
type AE = [Array<number>, ...ReadonlyArray<string>];
type AF = N.Array<number>;
type AG<T> = T extends Array<infer U> ? U : never;
type AH = Array<unique symbol>;
type AI = Array<null> | Array<undefined> | Array<void> | Array<unknown> | Array<any> | Array<never>;
type AJ = keyof Array<string | number>;
type AK = Array< /* why */ number>;
interface Own extends Array<number> {}
class Ours implements ReadonlyArray<number> {}
export const made = new Array<number>();
export function give(...all: Array<string>): Array<number> { return [] as Array<number>; }
namespace Other {
	interface Array<T> { a: T; }
	export type Mine = Array<number>;
}
function within<Array>(a: Array): Array { return a; }
