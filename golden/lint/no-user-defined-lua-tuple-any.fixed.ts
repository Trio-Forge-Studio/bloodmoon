// rules: roblox-ts/no-user-defined-lua-tuple
// fixes differ: a list with an `any` may not be taken apart, and a tuple with one may
type Pair = [boolean, any];
export function one(): [boolean, any] { return [true, 1]; }
export function two(): Pair { return [true, 1]; }
export function three(): [boolean, any | undefined] { return [true, 1]; }
export function four(): [boolean, ...Array<any>] { return [true, 1]; }
export function five(): Array<any> { return [true, 1]; }
export function six<T>(value: T): [boolean, T] { return [true, value]; }
export function seven<T, K extends keyof T>(value: T, key: K): [boolean, T[K]] { return [true, value[key]]; }
export class Eight<T> {
	constructor(private readonly value: T) {}
	get(): [T, any] { return [this.value, 1]; }
	all(): [number, Array<T>] { return [1, [this.value]]; }
}
export const nine = (): [boolean, Array<any>] => [true, [1]];
export function ten(): [boolean, unknown, { a: any }] { return [true, 1, { a: 1 }]; }
export const [a, b] = one();
export const [c, d] = nine();
