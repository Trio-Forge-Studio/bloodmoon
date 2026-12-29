// Types that a conditional type takes from what its condition says, where the Luau goes by them.
type Value<A> = A extends { value: unknown } ? A["value"] : never;
type Deep<A> = A extends { value: unknown } ? (A["value"] extends { list: unknown } ? A["value"]["list"] : A["value"]) : A;
type Item<A> = A extends { list: (infer T)[] } ? (T extends { name: unknown } ? T["name"] : T) : never;
type Key<A, K> = K extends keyof A ? A[K] : undefined;
type Spread<A> = [...A[]] extends [...{ value: unknown }[]] ? A["value"] : never;
type Values<A> = { [K in keyof A]: A[K] extends { value: unknown } ? A[K]["value"] : A[K] };

export function taken<A extends { value: unknown }>(from: A): Value<A> { return from.value as Value<A>; }
export function deep<A>(from: A, value: unknown) { return value as Deep<A>; }
export function first<A>(from: A, value: unknown) { return value as Item<A>; }
export function key<A extends object, K extends string>(from: A, by: K) { return from[by as never] as Key<A, K>; }
export function spread<A>(from: A, value: unknown) { return value as Spread<A>; }

export class Box<A> {
	constructor(private readonly held: Values<A>) {}
	at<K extends keyof A>(by: K): Values<A>[K] { return this.held[by]; }
}

export function use() {
	const text = taken({ value: "a" });
	print(text + "b", text.size());
	const list = deep({ value: { list: [1, 2] } }, [3, 4, 5]);
	print(list.size(), list[0] + 1);
	if (taken({ value: 0 })) print("zero is true");
	print(first({ list: [{ name: "x" }] }, "name") + "!");
	const known = key({ a: 0, b: "b" }, "a");
	print(known ? "some" : "none", known + 1);
	for (const n of spread({ value: [1] }, [6, 7])) print(n);
	const box = new Box<{ a: { value: string }; b: number[] }>({ a: "text", b: [1] });
	print(box.at("a") + "!", box.at("b").size());
}
