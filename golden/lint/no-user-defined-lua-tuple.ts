declare const given: LuaTuple<[number, string]>;
declare function told(): LuaTuple<[number, string]>;
export interface Shown { a: LuaTuple<[number]>; b(): LuaTuple<[number]> }
export type Members = { a: LuaTuple<[number]>; b(): LuaTuple<[number]>; (): LuaTuple<[number]> };
export type Other = N.LuaTuple<[number]>;
declare namespace N {
	type LuaTuple<T> = T;
}
export function pair(): LuaTuple<[number, string]> {
	return $tuple(1, "two");
}
export function wrapped(): LuaTuple<([number, string])> {
	if (given[0] > 1) return $tuple((1), ("two" as string));
	return $tuple(
		1,
		"two",
	);
}
export const short = (): LuaTuple<[]> => $tuple();
const long = function (list: Array<number>): LuaTuple < Array<number> > { return $tuple(...list, ...(list)); };
function param(one: LuaTuple<[number]>, two: Array<LuaTuple<[number]>>, three: (LuaTuple<[number]>)[]) { return [one, two, three]; }
export abstract class Several {
	field: LuaTuple<[number]> = [1] as never;
	abstract open(): LuaTuple<[number]>;
	method(): LuaTuple<[number, string]> { return told(); }
	arrow = (): LuaTuple<[number]> => $tuple(1);
}
let kept: LuaTuple<[number, string]> | undefined;
export const cast = given as LuaTuple<[number, string]>;
export const first = (given as LuaTuple<[number, string]>)[0];
export const twice = told() as (LuaTuple<[number, string]>);
export const checked = given satisfies LuaTuple<[number, string]>;
export const bare = given as LuaTuple;
export const name = $tuple;
print(long, param, kept);
