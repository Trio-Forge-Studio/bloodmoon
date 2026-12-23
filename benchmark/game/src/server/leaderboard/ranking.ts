import { LeaderboardEntry } from "../../shared/types/leaderboard";

export interface Score {
	readonly userId: number;
	readonly value: number;
}

/**
 * Ranks scores highest first. Equal values share a rank and the next one skips ahead, as in
 * sport: 1, 2, 2, 4.
 */
export function rank(scores: ReadonlyArray<Score>, nameOf: (userId: number) => string): LeaderboardEntry[] {
	const sorted = [...scores].sort((a, b) => (a.value !== b.value ? a.value > b.value : a.userId < b.userId));
	const entries = new Array<LeaderboardEntry>();
	let previous: number | undefined;
	let currentRank = 0;
	sorted.forEach((score, index) => {
		if (score.value !== previous) currentRank = index + 1;
		previous = score.value;
		entries.push({ userId: score.userId, name: nameOf(score.userId), value: score.value, rank: currentRank });
	});
	return entries;
}

/** Joins stored scores with live ones; for a player in both, the higher value wins. */
export function merge(stored: ReadonlyArray<Score>, live: ReadonlyArray<Score>): Score[] {
	const best = new Map<number, number>();
	for (const { userId, value } of [...stored, ...live]) {
		const held = best.get(userId);
		if (held === undefined || value > held) best.set(userId, value);
	}
	const merged = new Array<Score>();
	for (const [userId, value] of best) merged.push({ userId, value });
	return merged;
}

export function top<T extends defined>(list: ReadonlyArray<T>, count: number): T[] {
	const taken = new Array<T>();
	for (let i = 0; i < math.min(count, list.size()); i++) taken.push(list[i]);
	return taken;
}
