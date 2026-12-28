// A literal asked to be two of many things at once, which are told apart by a name of their own, as the members of an enum
// are, on both sides: nothing can be two of them, and something can be the same one twice.
type Size = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20;
type Item<K> = K extends unknown ? { readonly id: K; readonly owner: "items" } : never;
type Bound<K> = Item<K> | { key: Item<K>; change?: (by: number) => void } | { up?: Item<K>; down?: Item<K>; key?: never; told?: (by: string) => void };
type Fits<B> = { [N in keyof B]: B[N] extends string ? B[N] : Bound<Size> };
function binds<const B extends Record<string, Bound<Size>>>(all: B & Fits<B>): B {
	return all;
}
const item = <const K extends Size>(id: K) => ({ id, owner: "items" }) as Extract<Item<Size>, { id: K }>;
const bound = binds({
	jump: item(3),
	move: { key: item(4), change: (by) => print(by + 5) },
	turn: { up: item(5), down: item(6), told: (by) => print(by.upper()) },
});

export function run() {
	bound.move.change(1);
	bound.turn.told("told");
	print(bound.jump.id, bound.turn.up.id);
}
