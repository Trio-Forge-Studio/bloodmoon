// Flamework takes one index signature in a guard: two brands are two.
interface Generic<T, M> {
	_flamework_macro_generic: [T, M];
}

/** @metadata macro */
declare function guard<T>(meta?: Generic<T, "guard">): unknown;

type UserId = string & { readonly brand: 1 };
type Slot = number & { readonly slot: 1 };
type ItemId = string & { readonly item: 1 };
interface Two {
	[id: UserId]: number;
	[id: ItemId]: number;
}
guard<Record<UserId | ItemId, number>>();
guard<Record<UserId | Slot, number>>();
guard<Two>();
guard<{ [K in UserId | ItemId]?: number }>();
guard<Record<UserId, number> & Record<ItemId, number>>();
guard<Record<UserId, Two>>();
guard<Record<UserId, number> & { [id: string]: number }>();
guard<Record<symbol, number>>();
