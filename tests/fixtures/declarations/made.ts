type Check<T> = (value: unknown) => value is T;
type Named = { name: string } & { [index in number | string]: unknown };
interface NamedConstructor {
	new (): Named;
	readonly kind: "named";
}
declare const Named: NamedConstructor;
export const named = new Named();
export const list = [new Named()];
export class Holder {
	readonly named = new Named();
	protected guards = new Map<string, Check<unknown>[]>();
	checks = new Set<Check<number>>();
	readonly nested = new Map<Check<Check<string>>, Array<Check<string | number>>>();
	pairs = new Map<string, [Check<string>, Check<number>]>();
	maybe = new Map<string, Check<string> | undefined>();
}
export declare function checks(): Check<string>;
export const check = checks();
export declare const all: Check<string>[];
export const every = all;
export type Maker<T> = new (value: T) => T;
export const makers = new Map<string, Maker<string>>();
