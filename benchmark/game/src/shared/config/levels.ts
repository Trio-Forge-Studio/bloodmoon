export const MAX_LEVEL = 60;

/** Experience needed to go from `level` to the next one. */
export function experienceForLevel(level: number): number {
	if (level >= MAX_LEVEL) return math.huge;
	return math.floor(50 * level ** 1.6 + 25 * level);
}

export interface LevelReward {
	readonly coins?: number;
	readonly gems?: number;
	readonly unlocks?: string;
}

export const LEVEL_REWARDS: ReadonlyMap<number, LevelReward> = new Map([
	[2, { coins: 50 }],
	[5, { coins: 150, unlocks: "Rotating shop" }],
	[10, { coins: 400, gems: 10 }],
	[15, { gems: 20, unlocks: "Wraith arena" }],
	[20, { coins: 1000, gems: 25 }],
	[30, { gems: 50 }],
	[40, { gems: 75 }],
	[50, { gems: 100 }],
	[60, { gems: 250, unlocks: "Prestige" }],
]);
