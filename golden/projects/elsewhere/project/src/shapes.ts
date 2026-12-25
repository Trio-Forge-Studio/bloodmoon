export declare const key: unique symbol;
interface Hidden { a: number }
export const hid = { a: 1 } as Hidden;
const inner = { q: 1 };
export const viaInner = {} as typeof inner;
export function mk() { return inner; }
export type T = { x: typeof inner };
export interface Acc { get g(): number; set g(v: number); readonly r: string; m(): void }
export declare const acc: Acc;
export const bySym = { [key]: 1, z: 2 };
export class Cs { [key] = 1; }
declare const own: unique symbol;
export const byOwn = { [own]: 1 };
export type Two<A> = { [K in keyof A]: A[K] };
export const clsAcc = { a: 1 } as { a: number; get g(): number; set g(v: number) };
export interface Held {
	get l(): Array<number>;
	set l(v: Array<number>);
	get r(): Array<string>;
	set w(v: Array<1>);
	get two(): (number);
	set two(v: number);
}
export declare const held: Held;
export const heldType = {} as { get l(): Array<number>; set l(v: Array<number>); get r(): Array<string>; set w(v: Array<1>) };
