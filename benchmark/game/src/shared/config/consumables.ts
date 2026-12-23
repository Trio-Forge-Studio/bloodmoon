import { itemId } from "../types/ids";
import { ConsumableDefinition, MaterialDefinition } from "../types/items";
import { Rarity } from "../types/rarity";

export const CONSUMABLES: ReadonlyArray<ConsumableDefinition> = [
	{
		id: itemId("small_tonic"),
		kind: "consumable",
		name: "Small Tonic",
		description: "Restores a little health.",
		rarity: Rarity.Common,
		icon: "rbxassetid://0",
		sellPrice: 2,
		maxStack: 20,
		cooldown: 5,
		effect: { type: "heal", amount: 30 },
	},
	{
		id: itemId("large_tonic"),
		kind: "consumable",
		name: "Large Tonic",
		description: "Restores a lot of health.",
		rarity: Rarity.Uncommon,
		icon: "rbxassetid://0",
		sellPrice: 8,
		maxStack: 10,
		cooldown: 8,
		effect: { type: "heal", amount: 90 },
	},
	{
		id: itemId("rage_draught"),
		kind: "consumable",
		name: "Rage Draught",
		description: "Hit harder for a while. Think less.",
		rarity: Rarity.Rare,
		icon: "rbxassetid://0",
		sellPrice: 25,
		maxStack: 5,
		cooldown: 30,
		effect: { type: "buff", stats: { attack: 10, defense: -3 }, duration: 20 },
	},
	{
		id: itemId("clear_water"),
		kind: "consumable",
		name: "Clear Water",
		description: "Washes off whatever is clinging to you.",
		rarity: Rarity.Common,
		icon: "rbxassetid://0",
		sellPrice: 1,
		maxStack: 20,
		cooldown: 10,
		effect: { type: "cleanse" },
	},
	{
		id: itemId("phoenix_ash"),
		kind: "consumable",
		name: "Phoenix Ash",
		description: "Brings you back once, a bit singed.",
		rarity: Rarity.Legendary,
		icon: "rbxassetid://0",
		sellPrice: 400,
		maxStack: 1,
		cooldown: 120,
		effect: { type: "revive", healthFraction: 0.5 },
	},
];

function material(id: string, name: string, rarity: Rarity, sellPrice: number): MaterialDefinition {
	return { id: itemId(id), kind: "material", name, description: `${name}, used for crafting.`, rarity, icon: "rbxassetid://0", sellPrice, maxStack: 99 };
}

export const MATERIALS: ReadonlyArray<MaterialDefinition> = [
	material("bone_shard", "Bone Shard", Rarity.Common, 1),
	material("ember_core", "Ember Core", Rarity.Uncommon, 6),
	material("frost_crystal", "Frost Crystal", Rarity.Uncommon, 6),
	material("shadow_silk", "Shadow Silk", Rarity.Rare, 20),
	material("star_iron", "Star Iron", Rarity.Epic, 75),
];
