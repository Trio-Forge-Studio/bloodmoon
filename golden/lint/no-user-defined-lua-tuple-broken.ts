// rules: roblox-ts/no-user-defined-lua-tuple
// fixes differ: the plugin's change what types say of other functions, go by the names, and drop a parenthesis or a comment
type LuaTuple<T> = T;
interface LuaTuple { a: 1 }
class C { a: LuaTuple<[number]> = 1; b(c: LuaTuple<[number]>): LuaTuple<[string, number]> {} }
export type A = LuaTuple<[number, string]>;
export type B = LuaTuple<([number, string])>;
export type D = (LuaTuple<[number]>)[] | Array<LuaTuple<[LuaTuple<[number]>]>>;
export type E = LuaTuple;
export type G = LuaTuple < [ 1 ] , 2 >;
export type H = () => LuaTuple<[number]>;
export type I = { a: LuaTuple<[number]>; b(): LuaTuple<[number]>; (): LuaTuple<[number]> };
export type J = { new (): LuaTuple<[number]>; [key: string]: LuaTuple<[number]> };
export type K = { [P in "a"]: LuaTuple<[number]> };
export type L = N.LuaTuple<[number]>;
export type M = typeof LuaTuple;
interface O extends LuaTuple<[number]> { a: LuaTuple<[number]>; new (): LuaTuple<[number]> }
class P extends LuaTuple<[number]> implements LuaTuple<[number]> {}
class Q extends Base<LuaTuple<[number]>> implements Other<LuaTuple<[number]>> {}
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
declare type U = LuaTuple<[number]>;
declare enum V { A }
function over(): LuaTuple<[number]>;
function over(): LuaTuple<[number]> {
	return [1] as LuaTuple<[number]>;
}
abstract class W {
	abstract a(): LuaTuple<[number]>;
	b(): LuaTuple<[number]>;
	b(): LuaTuple<[number]> { return 1 as never; }
	declare c: LuaTuple<[number]>;
}
const cast1 = value as LuaTuple<[number]>;
const cast3 = value as (LuaTuple<[number]>);
const cast4 = (value as LuaTuple<[number]>)[0];
const cast5 = <LuaTuple<[number]>>value;
const cast6 = value satisfies LuaTuple<[number]>;
const cast7 = value as unknown as LuaTuple<[number]>;
const cast8 = value as LuaTuple;
const cast9 = value as LuaTuple<[number]>[];
const call = made<LuaTuple<[number]>>();
const plain = $tuple(1, "two");
const empty = $tuple();
const spread = $tuple(...[1, 2], ...(plain));
const nested = $tuple(1, $tuple(2, $tuple()));
const wrapped = ($tuple)((1), (2 as number), (3, 4));
const spaced = $tuple(
	1, // one
	2,
);
const typed = $tuple<[number]>(1 as LuaTuple<[number]>);
const chain = $tuple?.(1);
const member = o.$tuple(1);
const bang = $tuple!(1);
const made2 = new $tuple(1);
const name = $tuple;
const LuaTuple = $tuple(function () { return $tuple(1); });
function $tuple(a: number) { return $tuple(a); }
const cast = (value) as LuaTuple<[number]>;
