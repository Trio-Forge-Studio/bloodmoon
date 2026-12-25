// rules: roblox-ts/no-user-defined-lua-tuple
// fixes differ: TypeScript may know more of a union of lists than of its `LuaTuple`, and refuse what comes after
type Result = [true, ...Array<defined>] | [false, ...Array<undefined>];
type Same = Result;
type Short = [true, string] | [false, number];
declare function get(): LuaTuple<Result>;
export const one: LuaTuple<[true, ...Array<defined>] | [false, ...Array<undefined>]> = get();
if (one[0] === false) print(one[1] as defined);
export const two: LuaTuple<Result> = get();
if (two[0] === false) print(two[1] as defined);
export const three: LuaTuple<Same> = get();
export function four(ok: boolean): LuaTuple<Result> { return ok ? $tuple(true, "a") : $tuple(false, undefined); }
export function five(): LuaTuple<[number] | []> { return $tuple(1); }
export const six = (): LuaTuple<Array<string> | Array<number>> => $tuple("a");
export const seven = get() as LuaTuple<Result>;
export function eight(): LuaTuple<Short> { return $tuple(true, "a"); }
export const nine: LuaTuple<[boolean, string | number]> = eight();
export function ten(): LuaTuple<[Short, "a" | "b"]> { return $tuple([true, "a"], "b"); }
