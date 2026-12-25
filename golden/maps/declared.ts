// Declarations with the types someone wrote.
/** doc of I2 */
export interface I2<T = string> extends Array<T>, Record<string, T> {
	/** a doc */
	readonly a: string;
	b?(x: number, ...y: T[]): void;
	get c(): string;
	set c(v: string);
	[key: string]: any;
	(x: number): string;
	new (x: number): I2;
	"quoted"?: 1;
}
class Base<T> { held?: T }
export abstract class C<in out T> extends Base<T> implements I3 {
	static readonly s = 1;
	private p = 2;
	protected q?: string;
	readonly r: string;
	x = [1, 2];
	declare z: number;
	constructor(private a: number, readonly b = 2, c?: string) { super(); this.r = ""; }
	/** m */
	m<U extends T>(this: C<T>, x: U, { y, z: w }: { y: number; z: string }, [q]: [number]): U { return x; }
	abstract n(): void;
	protected get g() { return 1; }
	set h(v: string) {}
	static async k() { return 1; }
	o = () => 1;
}
declare const held: I3;
interface I3 { z: number }
export const enum E { A, B = 2, C = "x", "d d" = 3 }
export declare enum F { A }
export type T1 = keyof I2 | readonly string[] | [a: string, b?: number, ...c: string[]] | typeof held.z | (I2["a"]);
export type T2<T> = T extends (infer U)[] ? { readonly [K in keyof T as string]?: U } : `a${string}b` | -1 | undefined;
export declare const symbol: unique symbol;
export type T3 = [];
export const v = "a", w: number = 2;
export let { a1, b1: [c1] } = { a1: 1, b1: [2] };
export function f(x: number): x is 1;
export function f(x: string, y?: number): asserts x;
export function f(x: any, y = 2): any { return x; }
export async function g(x = "a") { return x; }
export class Def { a = 1 }
export default Def;
