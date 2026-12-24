export const enum Rarity {
	Common,
	Uncommon,
	Rare,
	Epic,
	Legendary,
}

export type RarityName = "common" | "uncommon" | "rare" | "epic" | "legendary";

export interface RarityStyle {
	readonly name: RarityName;
	readonly label: string;
	readonly color: Color3;
	/** How often a drop of this rarity happens, relative to the others. */
	readonly weight: number;
	readonly sellMultiplier: number;
}
