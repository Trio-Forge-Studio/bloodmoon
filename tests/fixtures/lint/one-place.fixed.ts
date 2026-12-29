// rules: @typescript-eslint/no-non-null-asserted-optional-chain, roblox-ts/misleading-lua-tuple-checks, roblox-ts/no-null, roblox-ts/lua-truthiness
/* eslint roblox-ts/prefer-task-library: 2, roblox-ts/misleading-lua-tuple-checks: 1 */
// Problems at one place come out as ESLint asks the rules: about the node outside first, and about one
// node in the order in which the rules were first named, over all plugins. Those of a comment come last.
declare const maybe: { size?: number; either: LuaTuple<[number, string]> | number; get(): LuaTuple<[number, string]> } | undefined;
declare const either: LuaTuple<[number, string]> | number;
declare const both: LuaTuple<[number, string]> & number;

if (maybe?.size!) {}
if ((maybe?.size)!) {}
if (!maybe?.size!) {}
export const all = maybe?.size! && maybe?.size! ? 2 : 1;
if (either) {}
if (both) {}
if (maybe?.either!) {}
if (task.wait()[0]) {}
if (undefined) {}
