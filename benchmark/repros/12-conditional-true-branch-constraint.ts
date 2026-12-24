// In the true branch of `E extends Event ? … : …`, `E` is known to be an `Event`, so `keyof E`
// includes Event's keys and `Omit<E, "at">` satisfies `Omit`'s `K extends keyof T`. Bloodmoon
// 7b315d8 reports TS2344 "Type 'string' does not satisfy the constraint 'keyof E'".
interface Kill {
	readonly kind: "kill";
	readonly at: number;
}
interface Purchase {
	readonly kind: "purchase";
	readonly at: number;
	readonly coins: number;
}
type Event = Kill | Purchase;
export type Unstamped = Event extends infer E ? (E extends Event ? Omit<E, "at"> : never) : never;
