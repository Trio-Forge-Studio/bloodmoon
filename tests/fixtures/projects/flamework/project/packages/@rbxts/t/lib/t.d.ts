type check<T> = (value: unknown) => value is T;
interface t {
	string: check<string>;
	number: check<number>;
	interface: (shape: object) => check<unknown>;
	optional: (inner: check<unknown>) => check<unknown>;
}
declare const t: t;
export { t };
