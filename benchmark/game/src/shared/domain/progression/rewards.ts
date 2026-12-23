import { LEVEL_REWARDS, LevelReward } from "../../config/levels";

export interface CollectedRewards {
	readonly coins: number;
	readonly gems: number;
	readonly unlocks: ReadonlyArray<string>;
}

/** Everything earned by going from `from` to `to`: levels above `from`, up to and including `to`. */
export function rewardsBetween(from: number, to: number): CollectedRewards {
	let coins = 0;
	let gems = 0;
	const unlocks = new Array<string>();
	const levels = new Array<[number, LevelReward]>();
	for (const [level, reward] of LEVEL_REWARDS) if (level > from && level <= to) levels.push([level, reward]);
	levels.sort((a, b) => a[0] < b[0]);
	for (const [, reward] of levels) {
		coins += reward.coins ?? 0;
		gems += reward.gems ?? 0;
		if (reward.unlocks !== undefined) unlocks.push(reward.unlocks);
	}
	return { coins, gems, unlocks };
}

export function nextReward(level: number): [number, LevelReward] | undefined {
	let best: [number, LevelReward] | undefined;
	for (const [at, reward] of LEVEL_REWARDS) {
		if (at > level && (best === undefined || at < best[0])) best = [at, reward];
	}
	return best;
}
