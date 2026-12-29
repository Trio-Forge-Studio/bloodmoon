// A generic function type as the first type argument: `<<` opens both.
type Boxed = ReturnType<<X extends string>() => Record<X, number>>;
declare const given: unknown;
function pick<T>(value: unknown): T {
	return value as T;
}
export function run() {
	const boxed = given as Boxed;
	print(boxed.a);
	const same = pick<<X>(x: X) => X>((x: unknown) => x);
	print(same(3), same("b"));
	const one = 1;
	print(one << 2, (one<<one) << one);
	let bits = 3;
	bits <<= 2;
	print(bits, one < 2);
}
