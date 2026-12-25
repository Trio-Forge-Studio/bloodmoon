// rules: roblox-ts/no-user-defined-lua-tuple
// fixes differ: the plugin's change what types say of other functions, go by the names, and drop a parenthesis or a comment
type LuaTuple<T> = T;
interface LuaTuple { a: 1 }
class C { a: [number] = 1; b(c: [number]): [string, number] {} }
export type A = [number, string];
export type B = [number, string];
export type D = ([number])[] | Array<[LuaTuple<[number]>]>;
export type E = LuaTuple;
export type G = [ 1 ];
export type H = () => [number];
export type I = { a: LuaTuple<[number]>; b(): LuaTuple<[number]>; (): LuaTuple<[number]> };
export type J = { new (): [number]; [key: string]: [number] };
export type K = { [P in "a"]: [number] };
export type L = N.LuaTuple<[number]>;
export type M = typeof LuaTuple;
interface O extends LuaTuple<[number]> { a: LuaTuple<[number]>; new (): LuaTuple<[number]> }
class P extends LuaTuple<[number]> implements LuaTuple<[number]> {}
class Q extends Base<[number]> implements Other<[number]> {}
declare function told(): LuaTuple<[number]>;
declare const said: LuaTuple<[number]>;
declare class Shown { a: LuaTuple<[number]>; b(): LuaTuple<[number]> }
declare namespace N {
	type LuaTuple<T> = T;
	export type R = LuaTuple<[number]>;
}
declare global {
	type S = LuaTuple<[number]>;
}
declare module "a" {
	type T = LuaTuple<[number]>;
}
declare type U = [number];
declare enum V { A }
function over(): LuaTuple<[number]>;
function over(): [number] {
	return [1];
}
abstract class W {
	abstract a(): [number];
	b(): [number];
	b(): [number] { return 1 as never; }
	declare c: [number];
}
const cast1 = value;
const cast3 = value;
const cast4 = (value)[0];
const cast5 = <[number]>value;
const cast6 = value satisfies [number];
const cast7 = value as unknown;
const cast8 = value as LuaTuple;
const cast9 = value as [number][];
const call = made<[number]>();
const plain = [1, "two"];
const empty = [];
const spread = [...[1, 2], ...(plain)];
const nested = [1, $tuple(2, $tuple())];
const wrapped = [1, 2 as number, 3, 4];
const spaced = [1, 2];
const typed = [1 as LuaTuple<[number]>];
const chain = [1];
const member = o.$tuple(1);
const bang = $tuple!(1);
const made2 = new $tuple(1);
const name = $tuple;
const LuaTuple = [function () { return $tuple(1); }];
function $tuple(a: number) { return [a]; }
const cast = (value;
