// rules: @typescript-eslint/array-type
import * as N from "a";
type A = number[];
type B = readonly (string | number)[];
type C = (string | number)[];
type D = (() => void)[];
type E = (new () => object)[];
type F = { a: number }[];
type G = number[][];
type H = readonly (readonly number[])[];
type I = (readonly number[])[];
type J = (readonly number[])["size"];
type K = number[][number];
type L = N.T[];
type M = N.T<number>[];
type O = (keyof A)[];
type P = (A extends B ? 1 : 2)[];
type Q = (readonly number[])[];
type R = typeof N.x[];
type S = N.x["a"][];
type T = "a"[];
type U = string[];
type V = (string | number)[];
type W = Array;
type X = readonly number[];
type Y = readonly (string | number)[];
type Z = readonly number[];
type AA = Readonly<{ a: number }>;
type AB = number[] | readonly string[];
type AC = (readonly number[])[];
type AD = (readonly number[])[];
type AE = [number[], ...readonly string[]];
type AF = N.Array<number>;
type AG<T> = T extends (infer U)[] ? U : never;
type AH = (unique symbol)[];
type AI = null[] | undefined[] | void[] | unknown[] | any[] | never[];
type AJ = keyof (string | number)[];
type AK = number[];
interface Own extends Array<number> {}
class Ours implements ReadonlyArray<number> {}
export const made = new Array<number>();
export function give(...all: string[]): number[] { return [] as number[]; }
namespace Other {
	interface Array<T> { a: T; }
	export type Mine = Array<number>;
}
function within<Array>(a: Array): Array { return a; }
