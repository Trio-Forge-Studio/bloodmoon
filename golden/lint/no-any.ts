// rules: roblox-ts/no-any [{ "fixToUnknown": true }]
// What `any` is as a type, in each place a type stands.
export const plain: any = 1;
export let later: Array<any>;
export type Mixed = any | string;
export type Pair = [first: any, second?: any, ...rest: any[]];
export type Keys = keyof any;
export type WrappedKeys = keyof (any);
export type KeysOfList = keyof any[];
export type OfAny = { [K in keyof any]: any };
export type Wrapped = (any);
export function take(value: any, ...more: any[]): any {
	const cast = value as any;
	const old = <any>value;
	const kept = value satisfies any;
	const list = more as unknown as readonly any[];
	return [cast, old, kept, list];
}
export function generic<T extends any = any>(value: T): asserts value is T & any {}
export interface Shape {
	any: string;
	field: any;
	method(any: any): any;
	(): any;
	new (): any;
	[key: string]: any;
	get got(): any;
	set got(value: any);
}
export class Box<T = any> extends Map<any, any> implements Partial<any> {
	private inner?: any;
	accessor other: any;
	constructor(public readonly a: any, b = (undefined as any)!) {
		super();
	}
	static make<T>(this: any): any {
		return new Box<any>(1);
	}
}
// These are names, not the type.
const any = { any: 1 };
print(any.any, any["any"]);
export type Named = { any: number }["any"];
export type OfValue = typeof any;
declare namespace N {
	type any2 = number;
}
export type Inside = N.any2;
declare function call<T>(value?: T): T;
call<any>();
export const list = call<Array<any>>()!;
export type Fn = () => any;
export type Made = abstract new () => any;
export type Test<T> = T extends any ? (T extends Array<infer U extends any> ? U : any) : any;
declare const π: any; const 𝒳: any = π;
try {
	print(𝒳);
} catch (caught: any) {
	print(caught);
}
