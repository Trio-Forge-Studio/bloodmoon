import { AbilityId, ItemId, SlotKey } from "./ids";
import { Rarity } from "./rarity";
import { PartialStats } from "./stats";

export type EquipSlot = "weapon" | "head" | "body" | "trinket";

export type WeaponClass = "blade" | "hammer" | "bow" | "staff";

interface ItemBase {
	readonly id: ItemId;
	readonly name: string;
	readonly description: string;
	readonly rarity: Rarity;
	readonly icon: string;
	/** Coins paid when the player sells one. Zero means it cannot be sold. */
	readonly sellPrice: number;
	readonly maxStack: number;
	readonly tags?: ReadonlyArray<string>;
}

export interface WeaponDefinition extends ItemBase {
	readonly kind: "weapon";
	readonly slot: "weapon";
	readonly weaponClass: WeaponClass;
	readonly damage: number;
	readonly cooldown: number;
	readonly range: number;
	readonly stats: PartialStats;
	readonly ability?: AbilityId;
}

export interface ArmorDefinition extends ItemBase {
	readonly kind: "armor";
	readonly slot: Exclude<EquipSlot, "weapon">;
	readonly stats: PartialStats;
	readonly setName?: string;
}

export type ConsumableEffect =
	| { readonly type: "heal"; readonly amount: number }
	| { readonly type: "buff"; readonly stats: PartialStats; readonly duration: number }
	| { readonly type: "cleanse" }
	| { readonly type: "revive"; readonly healthFraction: number };

export interface ConsumableDefinition extends ItemBase {
	readonly kind: "consumable";
	readonly effect: ConsumableEffect;
	readonly cooldown: number;
}

export interface MaterialDefinition extends ItemBase {
	readonly kind: "material";
}

export type ItemDefinition = WeaponDefinition | ArmorDefinition | ConsumableDefinition | MaterialDefinition;

export type ItemKind = ItemDefinition["kind"];

export type ItemOfKind<K extends ItemKind> = Extract<ItemDefinition, { kind: K }>;

export type EquippableDefinition = WeaponDefinition | ArmorDefinition;

/** What a player owns: which item, and how many in this slot. */
export interface ItemStack {
	readonly key: SlotKey;
	readonly item: ItemId;
	readonly amount: number;
	/** Rolled when the item dropped. Only equipment has one. */
	readonly quality?: number;
}

export type Equipment = { readonly [S in EquipSlot]?: SlotKey };
