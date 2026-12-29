// Only the types of functions, and what a loop gives, name these. No expression has one, so nothing else asks what it is built on.
import type * as packaged from "./packaged";
import type { Bounded, OfClass, OfParam, Read, Rows, Spread, Taken } from "./rows";

const held = [1, "one"] as never;
export function read(): Read {
	return held;
}
export function bounded<T extends Bounded>(): T {
	return held;
}
export class Reader {
	static read(this: void): OfClass {
		return held;
	}
}
export const all = (from: IterableFunction<Spread>) => [...from];
export const each = <T extends OfParam>(from: IterableFunction<T>) => [...from];
export const every = (from: Rows) => [...from];
export function first(from: IterableFunction<Taken>) {
	const [one] = from;
	return one[1];
}

export function read_packaged(): packaged.Packaged {
	return held;
}
export const all_packaged = (from: IterableFunction<packaged.Spread>) => [...from];
export function first_packaged(from: IterableFunction<packaged.Taken>) {
	const [one] = from;
	return one[1];
}

export function further(): packaged.Further {
	return held;
}
export function chosen(): packaged.Of<"a"> {
	return held;
}
export function chosen_later<T extends string>(): packaged.OfLate<T> {
	return held;
}
