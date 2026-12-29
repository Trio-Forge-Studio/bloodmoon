// rules: roblox-ts/no-user-defined-lua-tuple
/* eslint roblox-ts/no-user-defined-lua-tuple: ["error", { "allowTupleMacro": true, "shouldFix": false }] */
export type A = LuaTuple<[number, string]>;
export const made = $tuple(1, 2) as LuaTuple<[number, number]>;
