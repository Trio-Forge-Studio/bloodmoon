type check<T> = (value: unknown) => value is T;
interface t {
	string: check<string>;
	number: check<number>;
	boolean: check<boolean>;
	literal: (...values: unknown[]) => check<unknown>;
	literalList: (values: unknown[]) => check<unknown>;
	union: (...parts: check<unknown>[]) => check<unknown>;
	unionList: (parts: check<unknown>[]) => check<unknown>;
	array: (item: check<unknown>) => check<unknown>;
	interface: (shape: object) => check<unknown>;
	optional: (inner: check<unknown>) => check<unknown>;
}
declare const t: t;
export { t };
