// `Uppercase`, `NoInfer` and their like in a union or an intersection that has a name
type Loud<S extends string> = number | Uppercase<S>;
function loud(x: Loud<"a" | "b">) {
	return typeIs(x, "string") ? x.size() : x + 1;
}
export const heard = loud("A") + loud(4);

type Fallback<T> = T | NoInfer<T> | undefined;
function fallback(x: Fallback<string>) {
	return x !== undefined ? x.size() : 0;
}
export const filled = fallback("abc") + fallback(undefined);

type Tagged<T> = NoInfer<T> & { tag: string };
function tagged(x: Tagged<{ list: Array<number> }>) {
	return x.list.size() + x.tag.size();
}
export const count = tagged({ list: [1, 2], tag: "four" });

type Case<V, C, R> = C | ((value: V) => C | NoInfer<R>) | NoInfer<R>;
function choose<V, C>(value: V, cases: { it: Case<V, C, never> }): C {
	const { it } = cases;
	return typeIs(it, "function") ? (it(value) as C) : (it as C);
}
export const chosen = choose({ name: "crate" }, { it: b => b.name.size() }) + choose(1, { it: [1, 2] }).size();
