// rules: @typescript-eslint/no-explicit-any [{ "fixToUnknown": true }]
// fixes differ: the declarations of Roblox have no `PropertyKey`
export type Key = keyof any;
export type Own = { [K in keyof any]: any };
export type Paren = keyof (any);
export function all(...a: any) {}
