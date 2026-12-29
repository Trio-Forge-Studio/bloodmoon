// rules: @typescript-eslint/no-explicit-any [{ "fixToUnknown": true }]
// fixes differ: the declarations of Roblox have no `PropertyKey`
export type Key = PropertyKey;
export type Own = { [K in PropertyKey]: unknown };
export type Paren = PropertyKey;
export function all(...a: unknown[]) {}
