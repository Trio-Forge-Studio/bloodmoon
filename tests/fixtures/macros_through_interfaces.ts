// Macros of lists, maps and sets reached through interfaces built on them.
interface Names extends Array<string> { tag: number }
interface Deep extends Names { deep: true }
interface Bag<T extends defined> extends ReadonlyArray<T> { first: T }
interface Dict<V> extends Map<string, V> { label: string }
interface Uniq extends ReadonlySet<number> { u: 1 }
interface Weak extends WeakMap<Part, number> { w: 1 }
export function f(n: Names, d: Deep, b: Bag<number>, m: Dict<number>, u: Uniq, w: Weak, p: Part) {
	n.push("a"); print(n.size(), n[0], n.map((x) => x.upper()), n.tag);
	d.push("b"); print(d.size(), d.includes("b"), d.join(","));
	for (const x of n) print(x);
	for (const x of d) print(x);
	print(b.size(), b[1], b.first, b.reduce((x, y) => x + y, 0));
	m.set("a", 1); print(m.get("a"), m.size(), m.label);
	print(u.has(1), u.size()); for (const x of u) print(x);
	w.set(p, 1); print(w.get(p), w.has(p));
	return [...n, ...d];
}
export function g<T extends Names, U extends Map<string, number>, V extends Bag<number>>(t: T, u: U, v: V) {
	t.push("a"); u.set("x", t.size()); u.delete("y"); print(v.size(), v[0], t[0]);
	for (const x of t) print(x);
	for (const [k, x] of u) print(k, x);
	const [a, b] = t; print(a, b);
	u.forEach((x, k) => print(x, k)); t.forEach((x, i) => print(x, i));
}
export function h(x: Array<number> & { brand: 1 }, y: Map<string, number> & { brand: 1 }, z: string & { brand: 1 }) {
	x.push(1); print(x.size(), y.get("a"), z.size(), z.upper(), y.size()); for (const c of z) print(c); for (const c of x) print(c); for (const [k] of y) print(k);
	const { size, sub } = z as never as { size: number; sub: number }; print(size, sub);
}
