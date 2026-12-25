// rules: roblox-ts/no-user-defined-lua-tuple
// fixes differ: TypeScript may know more of a union of lists than of its `LuaTuple`, and refuse what comes after
type Result = [true, ...Array<defined>] | [false, ...Array<undefined>];
type Same = Result;
type Short = [true, string] | [false, number];
declare function get(): LuaTuple<Result>;
export const one: [true, ...Array<defined>] | [false, ...Array<undefined>] = get();
if (one[0] === false) print(one[1] as defined);
export const two: Result = get();
if (two[0] === false) print(two[1] as defined);
export const three: Same = get();
export function four(ok: boolean): Result { return ok ? [true, "a"] : [false, undefined]; }
export function five(): [number] | [] { return [1]; }
export const six = (): Array<string> | Array<number> => ["a"];
export const seven = get();
export function eight(): Short { return [true, "a"]; }
export const nine: [boolean, string | number] = eight();
export function ten(): [Short, "a" | "b"] { return [[true, "a"], "b"]; }
