// Members of mapped types over type parameters: at least those of the bound.
type Same<S> = { [K in keyof S]: S[K] };
type Boxed<S> = { [K in keyof S]: { value: S[K] } };
type Maybe<S> = { [K in keyof S]?: S[K] };
interface P { a: number; b?: string }
export function f1<S extends Record<string, number>>(v: Same<S>, w: Boxed<S>, m: Maybe<S>) {
	const x = v.foo;
	const y = w.foo.value;
	const z = m.foo;
	const q = v["bar"];
	return x + y + (z ?? 0) + q;
}
export function f2<S extends P>(v: Same<S>, w: Boxed<S>, m: Maybe<S>) {
	const { a, b } = v;
	const c = w.a.value;
	const d = m.a;
	for (const [k, x] of pairs(v)) print(k, x);
	return a + c + (d ?? 0) + (b ?? "").size();
}
export function f3<S extends unknown[]>(v: Same<S>, w: Boxed<S>, m: Maybe<S>) {
	print(v.size(), v[0], w[0].value, m.size());
	for (const x of v) print(x);
	const [first] = w;
	return first.value;
}
export function f4<K extends string>(v: { [k in K]: number }, k: K, o: Record<K, string>) {
	return v[k] + o[k].size();
}
export function f5<S extends object>(v: Same<S>, k: keyof S) {
	const y = v[k];
	for (const [n, x] of pairs(v as object)) print(n, x);
	return y;
}
export function f6<S extends { list: number[]; go: (n: number) => string }>(v: Readonly<S>, w: Partial<S>) {
	return v.go(v.list.size()) + (w.go?.(1) ?? "") + (w.list?.size() ?? 0);
}
export function f7<A extends unknown[]>(f: (...a: A) => void, ...a: Same<A>) { f(...a); print(a.size(), ...a); }

export function g1<S extends P & { c: boolean }>(v: Omit<S, "b">, w: Pick<S, "a" | "b">, r: Required<S>, u: Omit<S, "a">) {
	print(v.a + w.a, v.c, (r.b ?? "").size(), u.b?.size(), u.c);
	const near: { a: number } = v;
	const all: Readonly<P> = r;
	return near.a + all.a;
}
export function g2<K extends "x" | "y">(o: { [k in K]: number }, k: K) { return o[k]; }
export function g3<S extends P, K extends keyof S>(o: Pick<S, K>, s: S, k: K) { const v = o[k]; return v === s[k]; }
export class Store<S extends { count: number; tags: string[] }> {
	constructor(private readonly state: Readonly<S>) {}
	bump(part: Partial<S>) { return { ...this.state, ...part, count: this.state.count + (part.count ?? 1) }; }
	tags() { return this.state.tags.map((t) => t.upper()).join(","); }
}
print(new Store({ count: 1, tags: ["a"] }).bump({ tags: ["b"] }).tags.size());
