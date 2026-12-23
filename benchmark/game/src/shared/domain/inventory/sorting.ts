import { getItem } from "../../config/items";
import { ItemDefinition, ItemKind, ItemStack } from "../../types/items";
import { Rarity } from "../../types/rarity";

/** A comparator in Luau's style: whether `a` goes before `b`. */
export type Comparator<T> = (a: T, b: T) => boolean;

export function by<T>(key: (item: T) => number, descending = false): Comparator<T> {
	return (a, b) => (descending ? key(a) > key(b) : key(a) < key(b));
}

/** Alphabetical, ignoring case. */
export function byText<T>(key: (item: T) => string): Comparator<T> {
	return (a, b) => key(a).lower() < key(b).lower();
}

/** Tries each comparator in turn until one tells the two apart. */
export function thenBy<T>(...comparators: ReadonlyArray<Comparator<T>>): Comparator<T> {
	return (a, b) => {
		for (const compare of comparators) {
			if (compare(a, b)) return true;
			if (compare(b, a)) return false;
		}
		return false;
	};
}

export type SortMode = "rarity" | "name" | "kind" | "newest";

const KIND_ORDER: { readonly [K in ItemKind]: number } = { weapon: 0, armor: 1, consumable: 2, material: 3 };

interface Resolved {
	readonly stack: ItemStack;
	readonly definition: ItemDefinition;
}

const SORTS: { readonly [M in SortMode]: Comparator<Resolved> } = {
	rarity: thenBy(
		by((r: Resolved) => r.definition.rarity, true),
		byText((r: Resolved) => r.definition.name),
	),
	name: thenBy(
		byText((r: Resolved) => r.definition.name),
		by((r: Resolved) => r.stack.key),
	),
	kind: thenBy(
		by((r: Resolved) => KIND_ORDER[r.definition.kind]),
		by((r: Resolved) => r.definition.rarity, true),
	),
	newest: by((r: Resolved) => r.stack.key, true),
};

export interface InventoryFilter {
	readonly kinds?: ReadonlySet<ItemKind>;
	readonly minRarity?: Rarity;
	readonly search?: string;
}

function matches({ definition }: Resolved, filter: InventoryFilter) {
	if (filter.kinds && !filter.kinds.has(definition.kind)) return false;
	if (filter.minRarity !== undefined && definition.rarity < filter.minRarity) return false;
	if (filter.search !== undefined && filter.search !== "") {
		const [found] = definition.name.lower().find(filter.search.lower(), 1, true);
		if (found === undefined) return false;
	}
	return true;
}

/** The stacks to show, in the order to show them. Stacks of items that no longer exist are left out. */
export function arrange(stacks: ReadonlyArray<ItemStack>, mode: SortMode, filter: InventoryFilter = {}): ItemStack[] {
	const resolved = new Array<Resolved>();
	for (const stack of stacks) {
		const definition = getItem(stack.item);
		if (definition) resolved.push({ stack, definition });
	}
	return resolved
		.filter((r) => matches(r, filter))
		.sort(SORTS[mode])
		.map((r) => r.stack);
}
