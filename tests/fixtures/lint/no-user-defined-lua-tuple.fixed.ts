declare const given: LuaTuple<[number, string]>;
declare function told(): LuaTuple<[number, string]>;
export interface Shown { a: LuaTuple<[number]>; b(): LuaTuple<[number]> }
export type Members = { a: LuaTuple<[number]>; b(): LuaTuple<[number]>; (): LuaTuple<[number]> };
export type Other = N.LuaTuple<[number]>;
declare namespace N {
	type LuaTuple<T> = T;
}
export function pair(): [number, string] {
	return [1, "two"];
}
export function wrapped(): [number, string] {
	if (given[0] > 1) return [1, "two" as string];
	return [1, "two"];
}
export const short = (): [] => [];
const long = function (list: Array<number>): Array<number> { return [...list, ...(list)]; };
function param(one: [number], two: Array<[number]>, three: ([number])[]) { return [one, two, three]; }
export abstract class Several {
	field: [number] = [1] as never;
	abstract open(): [number];
	method(): [number, string] { return told(); }
	arrow = (): [number] => [1];
}
let kept: [number, string] | undefined;
export const cast = given;
export const first = (given)[0];
export const twice = told();
export const checked = given satisfies [number, string];
export const bare = given as LuaTuple;
export const name = $tuple;
print(long, param, kept);
