// `C | ((value: V) => C)` says what the function is given while nothing is known of `C`.
const state = "idle" as "idle" | "walk" | "run";
const box = { name: "crate", w: 2 };

function either<V, C>(value: V, made: C | ((value: V) => C)): C {
	return typeIs(made, "function") ? (made(value) as C) : (made as C);
}
export const size = either(state, s => s.size());
export const width = either(box, b => b.w) + 1;
export const plain = either(state, 3) + 1;

function field<V, C>(value: V, made: { it: C | ((value: V) => C) }): C {
	return either(value, made.it);
}
export const upper = field(state, { it: s => s.upper() });

function each<V, C extends object>(value: V, made: { [K in keyof C]: C[K] | ((value: V) => C[K]) }): C {
	const all = {} as C;
	for (const key of ["name", "double", "two"]) all[key as never] = either(value, made[key as never]) as never;
	return all;
}
const all = each(box, { name: b => b.name.size(), double: b => 2 * b.w, two: 2 });
export const sum = all.name + all.double + all.two;

function bounded<V, C extends { it: number }>(value: V, made: C["it"] | ((value: V) => C)): number {
	return typeIs(made, "function") ? (made(value) as C).it : (made as number);
}
export const wide = bounded(state, s => ({ it: s.size() }));

// The same with `any` in the place of `unknown`
function loose<V, C = any>(value: V, made: C | ((value: V) => C)): V {
	either(value, made);
	return value;
}
export const kept = loose(state, s => print(s.size()));
