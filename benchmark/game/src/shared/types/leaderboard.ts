export type LeaderboardStat = "kills" | "wavesCleared" | "roundsWon" | "level";

export interface LeaderboardEntry {
	readonly userId: number;
	readonly name: string;
	readonly value: number;
	readonly rank: number;
}
