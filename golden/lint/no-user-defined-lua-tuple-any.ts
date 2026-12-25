// rules: roblox-ts/no-user-defined-lua-tuple
// fixes differ: a list with an `any` may not be taken apart, and a tuple with one may
type Pair = [boolean, any];
export function one(): LuaTuple<[boolean, any]> { return $tuple(true, 1); }
export function two(): LuaTuple<Pair> { return $tuple(true, 1); }
export function three(): LuaTuple<[boolean, any | undefined]> { return $tuple(true, 1); }
export function four(): LuaTuple<[boolean, ...Array<any>]> { return $tuple(true, 1); }
export function five(): LuaTuple<Array<any>> { return $tuple(true, 1); }
export function six<T>(value: T): LuaTuple<[boolean, T]> { return $tuple(true, value); }
export function seven<T, K extends keyof T>(value: T, key: K): LuaTuple<[boolean, T[K]]> { return $tuple(true, value[key]); }
export class Eight<T> {
	constructor(private readonly value: T) {}
	get(): LuaTuple<[T, any]> { return $tuple(this.value, 1); }
	all(): LuaTuple<[number, Array<T>]> { return $tuple(1, [this.value]); }
}
export const nine = (): LuaTuple<[boolean, Array<any>]> => $tuple(true, [1]);
export function ten(): LuaTuple<[boolean, unknown, { a: any }]> { return $tuple(true, 1, { a: 1 }); }
export const [a, b] = one();
export const [c, d] = nine();
