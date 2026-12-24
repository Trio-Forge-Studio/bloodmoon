export type StatName = "maxHealth" | "attack" | "defense" | "speed" | "critChance" | "critDamage" | "luck";

export type Stats = { [K in StatName]: number };

export type PartialStats = Partial<Stats>;

export interface StatModifier {
	readonly stat: StatName;
	readonly kind: "flat" | "percent";
	readonly amount: number;
	/** Where the modifier comes from, so that it can be taken off again. */
	readonly source: string;
}

export const BASE_STATS: Readonly<Stats> = {
	maxHealth: 100,
	attack: 10,
	defense: 0,
	speed: 16,
	critChance: 0.05,
	critDamage: 1.5,
	luck: 0,
};
