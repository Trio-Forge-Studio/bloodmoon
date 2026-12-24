declare function fn(...xs: unknown[]): number;
declare function use(...xs: unknown[]): void;

// What a `$tuple` returns is no list of arguments: nothing is copied for a later call.
export function returned(v: number) {
	use(() => {
		v = 1;
	});
	return $tuple(v, fn());
}
export function returnedAfter(v: number, x: number) {
	return $tuple(v, x++, v++, fn(x));
}
export function given(v: number) {
	use(() => {
		v = 1;
	});
	use(v, fn());
}

// Nothing in a parameter is declared early, not even in a function its default makes.
export function defaults(
	make = () => {
		use(() => later, () => sum(1));
		const later = 1;
		function sum(x: number) {
			return x + later;
		}
		return sum;
	},
) {
	return make;
}
export const outside = () => {
	use(() => later);
	const later = 1;
	return later;
};

// A key that is not known when it compiles may take any property.
export function byKey({ key }: { key: "a" | "b" }, x: number) {
	const { [key]: found } = { a: 3, b: x };
	return found;
}
