import { itemId } from "../types/ids";
import { ArmorDefinition } from "../types/items";
import { Rarity } from "../types/rarity";

function piece(
	id: string,
	name: string,
	slot: ArmorDefinition["slot"],
	rarity: Rarity,
	stats: ArmorDefinition["stats"],
	setName?: string,
): ArmorDefinition {
	return {
		id: itemId(id),
		kind: "armor",
		name,
		description: setName !== undefined ? `Part of the ${setName} set.` : "A single piece.",
		slot,
		rarity,
		icon: "rbxassetid://0",
		sellPrice: 10 * (rarity + 1) * (rarity + 1),
		maxStack: 1,
		stats,
		setName,
	};
}

export const ARMOR: ReadonlyArray<ArmorDefinition> = [
	piece("leather_cap", "Leather Cap", "head", Rarity.Common, { defense: 2 }),
	piece("leather_vest", "Leather Vest", "body", Rarity.Common, { defense: 4, maxHealth: 10 }),
	piece("warden_helm", "Warden Helm", "head", Rarity.Rare, { defense: 6, maxHealth: 15 }, "Warden"),
	piece("warden_plate", "Warden Plate", "body", Rarity.Rare, { defense: 12, maxHealth: 30, speed: -1 }, "Warden"),
	piece("cinder_hood", "Cinder Hood", "head", Rarity.Epic, { attack: 4, critChance: 0.04 }, "Cinder"),
	piece("cinder_robe", "Cinder Robe", "body", Rarity.Epic, { attack: 6, maxHealth: 20 }, "Cinder"),
	piece("lucky_coin", "Lucky Coin", "trinket", Rarity.Uncommon, { luck: 3 }),
	piece("hourglass_charm", "Hourglass Charm", "trinket", Rarity.Epic, { speed: 3, critDamage: 0.25 }),
];

/** What wearing several pieces of one set adds, by how many are worn. */
export const SET_BONUSES: { readonly [set: string]: ReadonlyMap<number, ArmorDefinition["stats"]> } = {
	Warden: new Map([[2, { defense: 10, maxHealth: 25 }]]),
	Cinder: new Map([[2, { attack: 8, critDamage: 0.3 }]]),
};
