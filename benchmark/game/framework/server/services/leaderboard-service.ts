import { OnStart, Service } from "@flamework/core";
import { Players } from "@rbxts/services";
import { Functions } from "../network";
import { DataService } from "./data-service";
import { LeaderboardEntry, LeaderboardStat } from "../../shared/types/leaderboard";
import { PlayerData } from "../../shared/types/player-data";
import { ScoreStore, openScoreStore } from "../leaderboard/ordered-store";
import { Score, merge, rank, top } from "../leaderboard/ranking";
import { LruCache } from "../../shared/util/lru-cache";
import { Logger } from "../../shared/util/logger";

const log = new Logger("leaderboard");

const STATS: { readonly [S in LeaderboardStat]: (data: PlayerData) => number } = {
	kills: (data) => data.lifetime.kills,
	wavesCleared: (data) => data.lifetime.wavesCleared,
	roundsWon: (data) => data.lifetime.roundsWon,
	level: (data) => data.progression.prestige * 1000 + data.progression.level,
};

const FLUSH_SECONDS = 60;
const SHOWN = 25;

/** Global boards per stat: scores of online players go out each minute, the top ones come back. */
@Service()
export class LeaderboardService implements OnStart {
	private readonly stores = new Map<LeaderboardStat, ScoreStore>();
	private readonly stored = new Map<LeaderboardStat, ReadonlyArray<Score>>();
	private readonly dirty = new Set<Player>();
	private readonly names = new LruCache<number, string>(500);

	constructor(private readonly data: DataService) {}

	onStart() {
		for (const [stat] of pairs(STATS)) this.stores.set(stat, openScoreStore(`Leaderboard_${stat}`));
		this.data.changed.Connect((player) => this.dirty.add(player));
		Players.PlayerAdded.Connect((player) => this.names.set(player.UserId, player.DisplayName));
		Players.PlayerRemoving.Connect((player) => {
			this.flushPlayer(player);
			this.dirty.delete(player);
		});
		Functions.getLeaderboard.setCallback((_, stat) => this.entries(stat));

		task.spawn(() => {
			while (true) {
				this.flush().catch((problem) => log.warn("flush failed:", problem));
				task.wait(FLUSH_SECONDS);
			}
		});
	}

	entries(stat: LeaderboardStat): ReadonlyArray<LeaderboardEntry> {
		const read = STATS[stat];
		const live = new Array<Score>();
		for (const player of this.data.players()) {
			const data = this.data.get(player);
			if (data) live.push({ userId: player.UserId, value: read(data) });
		}
		const ranked = rank(merge(this.stored.get(stat) ?? [], live), (userId) => this.nameOf(userId));
		return top(ranked, SHOWN);
	}

	async flush() {
		const players = [...this.dirty];
		this.dirty.clear();
		for (const player of players) this.flushPlayer(player);
		for (const [stat, store] of this.stores) {
			const scores = await store.top(SHOWN);
			this.stored.set(stat, scores);
		}
	}

	private flushPlayer(player: Player) {
		const data = this.data.get(player);
		if (!data) return;
		for (const [stat, store] of this.stores) {
			store.set(player.UserId, STATS[stat](data)).catch((problem) => log.warn(`could not save ${stat}:`, problem));
		}
	}

	private nameOf(userId: number) {
		return this.names.getOrCreate(userId, (id) => {
			const online = Players.GetPlayerByUserId(id);
			if (online) return online.DisplayName;
			const [success, name] = pcall(() => Players.GetNameFromUserIdAsync(id as unknown as User));
			return success ? name : `Player ${id}`;
		});
	}
}
