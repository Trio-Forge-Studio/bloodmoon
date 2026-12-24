import { AchievementId, achievementId } from "../types/ids";
import { Lifetime } from "../types/player-data";

export interface AchievementDefinition {
	readonly id: AchievementId;
	readonly title: string;
	readonly description: string;
	readonly stat: keyof Lifetime;
	readonly threshold: number;
	readonly gems: number;
}

const tiers = (stat: keyof Lifetime, name: string, thresholds: number[]): AchievementDefinition[] =>
	thresholds.map((threshold, index) => ({
		id: achievementId(`${stat}_${index + 1}`),
		title: `${name} ${["I", "II", "III", "IV", "V"][index] ?? tostring(index + 1)}`,
		description: `Reach ${threshold} ${stat}.`,
		stat,
		threshold,
		gems: 5 * (index + 1),
	}));

export const ACHIEVEMENTS: ReadonlyArray<AchievementDefinition> = [
	...tiers("kills", "Slayer", [100, 1000, 10000, 50000]),
	...tiers("wavesCleared", "Survivor", [10, 100, 1000]),
	...tiers("roundsWon", "Champion", [1, 10, 100, 500]),
	...tiers("coinsEarned", "Hoarder", [1000, 25000, 250000]),
];
