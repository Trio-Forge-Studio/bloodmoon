// `NonNullable<T>` is `T & {}`. Where that gives back a type that was there before, the alias is no name for it.
export function double(x: number) {
	if (x > 1) return undefined;
	return { a: x, b: [{ c: x }] };
}
export type Double = NonNullable<ReturnType<typeof double>>;
export function take(d: Double) {
	return d;
}

type Later = NonNullable<ReturnType<typeof late>>;
export function use(l: Later) {
	return l;
}
export function late(x: number) {
	return x > 1 ? { a: x } : undefined;
}
export const it = late(1);

export function either(x: number) {
	return x > 1 ? { a: x } : x > 2 ? { b: x } : undefined;
}
export type Either = NonNullable<ReturnType<typeof either>>;
export function pass(e: Either) {
	return e;
}

interface Named {
	a: 1;
}
type Sure<T> = T & {};
type OfName = NonNullable<Named | undefined>;
type OfList = NonNullable<{ a: 1 }[] | undefined>;
type OfTuple = Sure<[1, { a: 1 }] | null>;
type OfLiteral = Sure<{ c: 1 } | undefined>;
type Twice = Sure<NonNullable<{ d: 1 } | undefined>>;
type Joined = Sure<{ e: 1 }> & { f: 1 };
type Texts = NonNullable<"a" | "b" | undefined>;
type Fn = NonNullable<((x: number) => { g: 1 }) | undefined>;
export const names = (a: OfName, b: OfList, c: OfTuple, d: OfLiteral, e: Twice, f: Joined, g: Texts, h: Fn) => ({ a, b, c, d, e, f, g, h });
