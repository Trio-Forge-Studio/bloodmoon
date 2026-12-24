// rules: roblox-ts/no-any [{ "fixToUnknown": true }]
// What `any` is as a type, in each place a type stands.
export const plain: unknown = 1;
export let later: Array<unknown>;
export type Mixed = unknown | string;
export type Pair = [first: unknown, second?: unknown, ...rest: unknown[]];
export type Keys = keyof any;
export type WrappedKeys = keyof (any);
export type KeysOfList = keyof unknown[];
export type OfAny = { [K in keyof any]: unknown };
export type Wrapped = (unknown);
export function take(value: unknown, ...more: unknown[]): unknown {
	const cast = value as unknown;
	const old = <unknown>value;
	const kept = value satisfies unknown;
	const list = more as unknown as readonly unknown[];
	return [cast, old, kept, list];
}
export function generic<T extends unknown = unknown>(value: T): asserts value is T & unknown {}
export interface Shape {
	any: string;
	field: unknown;
	method(any: unknown): unknown;
	(): unknown;
	new (): unknown;
	[key: string]: unknown;
	get got(): unknown;
	set got(value: unknown);
}
export class Box<T = unknown> extends Map<unknown, unknown> implements Partial<unknown> {
	private inner?: unknown;
	accessor other: unknown;
	constructor(public readonly a: unknown, b = (undefined as unknown)!) {
		super();
	}
	static make<T>(this: unknown): unknown {
		return new Box<unknown>(1);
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
call<unknown>();
export const list = call<Array<unknown>>()!;
export type Fn = () => unknown;
export type Made = abstract new () => unknown;
export type Test<T> = T extends unknown ? (T extends Array<infer U extends unknown> ? U : unknown) : unknown;
declare const π: unknown; const 𝒳: unknown = π;
try {
	print(𝒳);
} catch (caught: unknown) {
	print(caught);
}
