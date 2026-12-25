// A literal asked to be both of two things at once, some pairs of which nothing can be: their `d` is a
// number and a boolean. Such a pair has no properties to tell it by, so it is left in, and says what the
// parameters of the functions are.

type Called = { c: (by: number) => void; d?: boolean };
type Kind = { kind?: "y"; e?: unknown };

function both<T extends { d: number } | { e: "x"; d: 1 }>(what: T & (Called | Kind)): T {
	return what;
}
const first = both({ kind: "y", d: 1, c: (v) => print(v + 1) });
const second = both({ d: 1, c: (v) => print(v + 2) });

function checked<const T extends { d: number } | { e: "x"; d: 1 }>(what: T & (T extends string ? T : Called | Kind)): T {
	return what;
}
const third = checked({ kind: "y", d: 1, c: (v) => print(v + 3) });

// The same among many: what they disagree on may be a name the literal has not.
type Size = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20;
type Left<K> = K extends unknown ? { d: number } | { readonly e: "x" | "y"; d: K } : never;
type Right<K> = K extends unknown ? { c: (by: number) => void; d?: boolean } | { kind?: "y"; e?: unknown } : never;
type Either<B> = B extends string ? B : Right<Size>;
function many<const T extends Left<Size>>(what: T & Either<T>): T {
	return what;
}
const fourth = many({ kind: "y", d: 1, c: (v) => print(v + 4) });

// Things that are told apart by a name of their own, as the members of an enum are, on both sides: nothing can
// be two of them, and something can be the same one twice.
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
	first.c(1);
	second.c(1);
	third.c(1);
	fourth.c(1);
	bound.move.change(1);
	bound.turn.told("told");
	print(bound.jump.id, bound.turn.up.id);
}
