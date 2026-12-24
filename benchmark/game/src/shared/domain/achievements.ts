import { AchievementId } from "../types/ids";
import { Lifetime } from "../types/player-data";
import { ACHIEVEMENTS, AchievementDefinition } from "../config/achievements";

/** Achievements the lifetime totals have reached that the player does not own yet. */
export function newlyUnlocked(lifetime: Lifetime, owned: ReadonlyArray<AchievementId>): AchievementDefinition[] {
	const have = new Set(owned);
	return ACHIEVEMENTS.filter((a) => !have.has(a.id) && lifetime[a.stat] >= a.threshold);
}

export interface AchievementProgress {
	readonly achievement: AchievementDefinition;
	readonly value: number;
	readonly fraction: number;
	readonly unlocked: boolean;
}

/** For each stat, the next achievement still to reach, or the last one when all are done. */
export function nextAchievements(lifetime: Lifetime, owned: ReadonlyArray<AchievementId>): AchievementProgress[] {
	const have = new Set(owned);
	const byStat = new Map<keyof Lifetime, AchievementDefinition>();
	for (const achievement of ACHIEVEMENTS) {
		const chosen = byStat.get(achievement.stat);
		const chosenDone = chosen !== undefined && have.has(chosen.id);
		if (chosen === undefined || chosenDone) byStat.set(achievement.stat, achievement);
	}
	const list = new Array<AchievementProgress>();
	for (const [stat, achievement] of byStat) {
		const value = lifetime[stat];
		list.push({
			achievement,
			value,
			fraction: math.clamp(value / achievement.threshold, 0, 1),
			unlocked: have.has(achievement.id),
		});
	}
	list.sort((a, b) => a.fraction > b.fraction);
	return list;
}

export function gemsFor(achievements: ReadonlyArray<AchievementDefinition>) {
	let gems = 0;
	for (const { gems: amount } of achievements) gems += amount;
	return gems;
}
