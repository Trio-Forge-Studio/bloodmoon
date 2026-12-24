// rules: roblox-ts/no-any [{ "fixToUnknown": true }]
// fixes differ: the plugin's write `unknown` where that is no type for the place, or another one than `any`
export type Fn = (value: any, ...rest: any[]) => any;
export type Made = abstract new (value: any) => any;
export type Calls = { (call: any): any; new (made: any): any; [key: any]: any };
export type Result<T> = T extends (...args: any[]) => infer R ? R : never;
export type Text = `a${any}`;
export type Index = Calls[any];
export type Part = any["a"];
export type Keyed = Record<any, any>;
export type Mapped = { [K in any]: any };
export type Asked = any extends string ? 1 : 2;
export function bounded<T extends string = any>(value: T, callback: (value: any) => void) {
	const n: number = value as any;
	print(<any>n, [value as any], (value as any)!);
	return value as any as string;
}
