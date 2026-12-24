import { ItemId } from "../types/ids";
import { ItemDefinition, ItemKind, ItemOfKind } from "../types/items";
import { ARMOR } from "./armor";
import { CONSUMABLES, MATERIALS } from "./consumables";
import { WEAPONS } from "./weapons";
import { EXTRA_ITEMS } from "./content";

const byId = new Map<ItemId, ItemDefinition>();

function register(list: ReadonlyArray<ItemDefinition>) {
	for (const item of list) {
		if (byId.has(item.id)) error(`Item ${item.id} is defined twice`);
		byId.set(item.id, item);
	}
}

register(WEAPONS);
register(ARMOR);
register(CONSUMABLES);
register(MATERIALS);
register(EXTRA_ITEMS);

export function getItem(id: ItemId): ItemDefinition | undefined {
	return byId.get(id);
}

export function expectItem(id: ItemId): ItemDefinition {
	const item = byId.get(id);
	if (!item) error(`Unknown item ${id}`);
	return item;
}

export function isItemOfKind<K extends ItemKind>(item: ItemDefinition, kind: K): item is ItemOfKind<K> {
	return item.kind === kind;
}

export function getItemOfKind<K extends ItemKind>(id: ItemId, kind: K): ItemOfKind<K> | undefined {
	const item = byId.get(id);
	return item !== undefined && isItemOfKind(item, kind) ? item : undefined;
}

export function allItems(): ReadonlyArray<ItemDefinition> {
	const list = new Array<ItemDefinition>();
	for (const [, item] of byId) list.push(item);
	list.sort((a, b) => (a.rarity !== b.rarity ? a.rarity < b.rarity : a.name < b.name));
	return list;
}

export function itemCount() {
	return byId.size();
}
