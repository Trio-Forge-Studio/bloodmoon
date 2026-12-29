export {};
function wrap<T extends object, U extends object>(t: T, u: U) {
	type Part<X> = never;
	const f = <X extends object>(x: X): { [K in keyof X]: [X[K]] } => x as never;
	const later = math.random() > 0.5 ? f(u) : f(t);
	return later;
}
interface Zed { z: 1 }
interface Abe { a: 1 }
declare function map<X>(x: X): { readonly [K in keyof X]?: { deep: X[K] } };
declare const zed: Zed, abe: Abe;
const both = math.random() > 0.5 ? map(zed) : map(abe);
const more = math.random() > 0.5 ? map("s") : math.random() > 0.5 ? map(5) : both;
print(both, more, wrap(zed, abe));
