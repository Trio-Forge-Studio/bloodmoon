import { atom, computed } from "@rbxts/charm";
import { PlayerData } from "../../shared/types/player-data";
import { ItemStack } from "../../shared/types/items";
import { SlotKey } from "../../shared/types/ids";
import { experienceForLevel } from "../../shared/config/levels";

/** What the server last sent of this player's data. Undefined until it has loaded. */
export const playerData = atom<PlayerData | undefined>(undefined);

export const wallet = computed(() => playerData()?.wallet ?? { coins: 0, gems: 0 });

export const inventory = computed((): ReadonlyArray<ItemStack> => playerData()?.inventory ?? []);

export const inventoryByKey = computed(() => {
	const byKey = new Map<SlotKey, ItemStack>();
	for (const stack of inventory()) byKey.set(stack.key, stack);
	return byKey;
});

export const equipment = computed(() => playerData()?.equipment ?? {});

export const levelProgress = computed(() => {
	const progression = playerData()?.progression;
	if (!progression) return { level: 1, experience: 0, needed: experienceForLevel(1), fraction: 0 };
	const needed = experienceForLevel(progression.level);
	return {
		level: progression.level,
		experience: progression.experience,
		needed,
		fraction: needed === math.huge ? 1 : progression.experience / needed,
	};
});

export const settings = computed(() => playerData()?.settings);

/** Applies a change to the loaded data, when there is some. */
export function updateData(change: (data: PlayerData) => PlayerData) {
	playerData((current) => (current ? change(current) : current));
}
