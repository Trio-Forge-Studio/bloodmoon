// The written type of a value that an alias asks for may lead back to that alias.
export declare class Box<T> {
	held: T;
}
export type Either = Value | number;
export type Value = typeof value;
export declare const value: [string, Held[]];
export type Held = Box<Either>;

export function first(either: Either) {
	return typeIs(either, "number") ? undefined : either[1][0];
}
export const again = value[1][0].held;
