// Type arguments that are left out, because their parameters have defaults.

interface Options<T extends object, R extends boolean = true> {
	data: T;
	freeze?: R;
}
interface Inside {
	make<T extends object, R extends boolean = true>(this: void, name: string, options: Options<T, R>): R;
}
declare const make: Inside["make"];
export const made = make<{ a: number }>("x", { data: { a: 1 } }) ? 1 : 2;

// Of overloads, the first whose bounds the type arguments fit.
type Check<T = unknown> = (value: unknown) => value is T;
type Checks<T extends unknown[]> = { [K in keyof T]: Check<T[K]> };
declare function remote<A extends unknown[]>(...checks: Partial<Checks<A>>): (...args: A) => string;
declare function remote<M extends "a" | "b", A extends unknown[] = []>(...checks: Partial<Checks<A>>): (...args: A) => number;
export const sums = [remote<[x: number]>()(1).size(), remote<"a">()() + 1, remote<"b", [y: string]>()("y") + 2];

class Holder<T, U = T[]> {
	constructor(public one: T, public more: U) {}
}
class Numbers extends Holder<number> {}
export const total = new Numbers(1, [2, 3]).more.size() + new Holder<string>("a", ["b"]).more.size();

// An interface that merges with a class may add type parameters.
interface Part<P, S, X = number> { extra: X }
declare class Part<P, S = {}> { props: P; state: S }
declare function use<P>(part: new () => Part<P, {}>): P;
export const props = (part: new () => Part<string, {}>) => use(part).size();

// A type that holds a list of itself.
type Kids = string | ReadonlyArray<Kids>;
export function count(kids: Kids): number {
	let left = kids;
	if (typeIs(left, "string")) return left.size();
	let sum = 0;
	for (const kid of left) sum += count(kid);
	return sum;
}
function keep<T>(value: T, change: (value: T) => T): T {
	return change(value);
}
export const kept = (kids: Kids) => count(keep(kids, (k) => [k, k]));
