// rules: @typescript-eslint/no-unnecessary-type-assertion
// fixes differ: the type is told by the assertion alone, or the code is an error without it
interface Box<T> {
	value: T;
}
declare const Box: new <T>(name?: string) => Box<T>;
declare const Held: new <T>(name: string, value: T) => Box<T>;
declare const Plain: new (name: string) => Box<number>;
declare const cond: boolean;
declare const pair: { readonly a: number; b: number };
declare function show(...args: Array<unknown>): void;

export const a = new Box("a");
export const b = (cond ? new Box("a") : new Box("b"));
export const c = new Plain("a");
export const d = new Box<number>("a");
export const e = new Held("a", 0);
export const f = new Plain("a");
(pair.a) = 1;
(pair.b) = 1;
[pair.a] = [1];
show(e, f);

export function change<T extends object, K extends keyof T>(object: T, key: K, mapper: (value: NonNullable<T[K]>) => T[K]) {
	if (object[key] !== undefined) {
		return mapper(object[key]!);
	}
	return undefined;
}
