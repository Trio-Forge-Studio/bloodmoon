// Types nobody wrote that aliases made, and what is worked out from type parameters.
export type Id = string | number;
export type Box<T> = { value: T; next?: Box<T> };
export type Check<T> = (value: unknown) => value is T;
export type Pair<A, B = A> = [first: A, second: B];
export type Either<L, R> = { ok: true; value: R } | { ok: false; why: L };
export type Named = { name: string } & { id: Id };
export type Fields<T> = { readonly [K in keyof T]?: T[K] };
export type Elem<T> = T extends ReadonlyArray<infer U> ? U : never;
export type Kept<T> = T extends string ? "text" : T;
type Mine = "a" | "b";

declare function box<T>(value: T): Box<T>;
declare function check<T>(like: T): Check<T>;
declare function either<L, R>(why: L, value: R): Either<L, R>;
declare function named(): Named;
declare const id: Id;
declare const mine: Mine;

export const boxed = box(1);
export const checked = check({ a: 1, b: [id] });
export const both = either("no", new Map<string, Id>());
export const many = [named()];
export const one = many[0];
export const ids = [id, undefined];
export const wider = id as Id | undefined;
export const wider_still = id as Id | boolean | undefined;
export const picked = { mine, id, when: () => mine };
export const made = { ...named(), extra: true };
export const spread = { ...picked, id: 1 as const };
export declare let pair: Pair<number>;
export const again = () => pair;
export const listed = [again(), pair];
export const nested = { list: [{ id }], map: new Map<Id, Mine[]>() };

export function fields<T>(from: T) {
	return from as Fields<T>;
}
export function inline<T extends object>(from: T) {
	return from as { [K in keyof T]: Check<T[K]> };
}
export function keys<T extends object>(from: T) {
	const out: (keyof T)[] = [];
	return out;
}
export function at<T, K extends keyof T>(from: T, key: K) {
	return from[key];
}
export function elem<T>(from: T) {
	return undefined as unknown as Elem<T> | undefined;
}
export function kept<T>(from: T) {
	return [undefined as unknown as Kept<T>];
}
export function choice<T>(from: T) {
	return undefined as unknown as T extends string ? { text: T } : (() => T) | T[];
}
export function template<T extends string>(from: T) {
	return `on${from}` as `on${T}` | Uppercase<T>;
}
export function meets<T>(from: T) {
	return from as T & { mark: Id };
}
export function meets_list<T>(from: T) {
	return [from as T & ({ mark: Id } | { other: (keyof T)[] })];
}
export const generic = <T extends Id, U = T>(a: T, b?: U) => ({ a, b, both: [a, b] as const });
export function outer<T>(a: T) {
	return <U>(b: U) => ({ a, b, make: (c?: T): U | undefined => (c === a ? b : undefined) });
}
export const index = {} as { readonly [name: string]: Id; [at: number]: string };
export const indexed = { ...index, extra: "a" };
export function is_text(value: unknown) {
	return typeOf(value) === "string";
}
export const is_number = (value: Id) => typeIs(value, "number");
export const partial = {} as Partial<Named>;
export const picks = {} as Pick<Box<string>, "value">;
export const record = {} as Record<Mine, Id>;
export const omitted = {} as Omit<Box<Id>, "next">;
export const either_way = [boxed, checked];
export const tuple = [1, "a", id] as [number, string?, ...Id[]];
export const readonlys = { list: [1] as ReadonlyArray<Id>, lists: [] as ReadonlyArray<Id>[], keys: "a" as keyof { a: 1; b: 2 } };
export const callbacks = { on: (f: (value: Id) => void) => f, off: undefined as ((f: Check<Id>) => void) | undefined };
export function rest<T extends unknown[]>(f: (...args: T) => void) {
	return (...args: T) => f(...args);
}
export const filled = rest((a: number, b?: Id, ...c: Mine[]) => {});
