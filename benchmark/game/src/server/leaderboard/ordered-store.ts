import { DataStoreService } from "@rbxts/services";
import { Logger } from "../../shared/util/logger";
import { retry } from "../../shared/util/promise";
import { Score } from "./ranking";

/** Scores kept by user id. */
export interface ScoreStore {
	readonly kind: "datastore" | "memory";
	set(userId: number, value: number): Promise<void>;
	top(count: number): Promise<Score[]>;
}

const log = new Logger("leaderboard");

class DataStoreScores implements ScoreStore {
	readonly kind = "datastore";

	constructor(private readonly store: OrderedDataStore) {}

	set(userId: number, value: number) {
		return retry(
			() =>
				new Promise<void>((resolve) => {
					this.store.SetAsync(tostring(userId), math.floor(value));
					resolve();
				}),
			3,
		);
	}

	top(count: number) {
		return new Promise<Score[]>((resolve) => {
			const pages = this.store.GetSortedAsync(false, math.clamp(count, 1, 100));
			const scores = new Array<Score>();
			for (const { key, value } of pages.GetCurrentPage()) {
				const userId = tonumber(key);
				if (userId !== undefined) scores.push({ userId, value: value as number });
			}
			resolve(scores);
		});
	}
}

class MemoryScores implements ScoreStore {
	readonly kind = "memory";
	private readonly values = new Map<number, number>();

	async set(userId: number, value: number) {
		this.values.set(userId, value);
	}

	async top(count: number) {
		const scores = new Array<Score>();
		for (const [userId, value] of this.values) scores.push({ userId, value });
		scores.sort((a, b) => a.value > b.value);
		const taken = new Array<Score>();
		for (let i = 0; i < math.min(count, scores.size()); i++) taken.push(scores[i]);
		return taken;
	}
}

/** The ordered data store `name`, or scores in memory when DataStores cannot be reached, as in Studio without API access. */
export function openScoreStore(name: string): ScoreStore {
	const [success, store] = pcall(() => DataStoreService.GetOrderedDataStore(name));
	if (success && store !== undefined) return new DataStoreScores(store);
	log.warn(`Ordered data store ${name} unavailable, keeping scores in memory: ${tostring(store)}`);
	return new MemoryScores();
}
