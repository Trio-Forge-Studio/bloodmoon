// rules: roblox-ts/no-any [{ "fixToUnknown": true }]
// fixes differ: the plugin's write `unknown` where that is no type for the place, or another one than `any`
export type Fn = (value: unknown, ...rest: unknown[]) => unknown;
export type Made = abstract new (value: unknown) => unknown;
export type Calls = { (call: unknown): unknown; new (made: unknown): unknown; [key: unknown]: unknown };
export type Result<T> = T extends (...args: unknown[]) => infer R ? R : never;
export type Text = `a${unknown}`;
export type Index = Calls[unknown];
export type Part = unknown["a"];
export type Keyed = Record<unknown, unknown>;
export type Mapped = { [K in unknown]: unknown };
export type Asked = unknown extends string ? 1 : 2;
export function bounded<T extends string = unknown>(value: T, callback: (value: unknown) => void) {
	const n: number = value as unknown;
	print(<unknown>n, [value as unknown], (value as unknown)!);
	return value as unknown as string;
}
