import { getItem } from "../../config/items";
import { SlotKey } from "../../types/ids";
import { EquippableDefinition, Equipment, EquipSlot, ItemStack } from "../../types/items";
import { PlayerData } from "../../types/player-data";
import { err, ok, Result } from "../../util/result";

export type EquipError = "no-such-stack" | "not-equippable" | "level-too-low" | "already-equipped";

/** Levels some gear asks for, by rarity: a legendary is not for the first day. */
const LEVEL_BY_RARITY = [1, 1, 5, 10, 20];

export function isEquippable(definition: ReturnType<typeof getItem>): definition is EquippableDefinition {
	return definition !== undefined && (definition.kind === "weapon" || definition.kind === "armor");
}

export function requiredLevel(definition: EquippableDefinition) {
	return LEVEL_BY_RARITY[definition.rarity] ?? 1;
}

export function equip(data: PlayerData, key: SlotKey): Result<Pick<PlayerData, "equipment">, EquipError> {
	const stack = data.inventory.find((s) => s.key === key);
	if (!stack) return err("no-such-stack");
	const definition = getItem(stack.item);
	if (!isEquippable(definition)) return err("not-equippable");
	if (data.progression.level < requiredLevel(definition)) return err("level-too-low");
	if (data.equipment[definition.slot] === key) return err("already-equipped");
	return ok({ equipment: { ...data.equipment, [definition.slot]: key } });
}

export function unequip(data: PlayerData, slot: EquipSlot): Pick<PlayerData, "equipment"> {
	const equipment: { [S in EquipSlot]?: SlotKey } = { ...data.equipment };
	delete equipment[slot];
	return { equipment };
}

/** Drops slots whose stack has gone, after something was sold or used. */
export function pruneEquipment(equipment: Equipment, inventory: ReadonlyArray<ItemStack>): Equipment {
	const keys = new Set(inventory.map((stack) => stack.key));
	const kept: { [S in EquipSlot]?: SlotKey } = {};
	for (const [slot, key] of pairs(equipment)) if (keys.has(key)) kept[slot] = key;
	return kept;
}

export function equippedDefinitions(data: Pick<PlayerData, "equipment" | "inventory">): Map<EquipSlot, EquippableDefinition> {
	const found = new Map<EquipSlot, EquippableDefinition>();
	for (const [slot, key] of pairs(data.equipment)) {
		const stack = data.inventory.find((s) => s.key === key);
		const definition = stack && getItem(stack.item);
		if (isEquippable(definition)) found.set(slot, definition);
	}
	return found;
}

export function isEquipped(data: Pick<PlayerData, "equipment">, key: SlotKey) {
	for (const [, equipped] of pairs(data.equipment)) if (equipped === key) return true;
	return false;
}
