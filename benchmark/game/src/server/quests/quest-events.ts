import { RunService } from "@rbxts/services";
import { EnemyKindId, ItemId } from "../../shared/types/ids";
import { QuestEvent } from "../../shared/domain/quests/objective";
import { EventBus } from "../../shared/util/signal";

/** What the rest of the server reports, by name. */
export type GameEvents = {
	enemyDefeated: [player: Player, enemy: EnemyKindId];
	itemCollected: [player: Player, item: ItemId, amount: number];
	waveSurvived: [player: Player, wave: number];
	coinsSpent: [player: Player, coins: number];
	itemEquipped: [player: Player, item: ItemId];
};

/**
 * Collects game events per player and hands them over once a frame. A wave can kill dozens of
 * enemies at once, and each quest update copies the player's data, so one batch is far cheaper.
 */
export class QuestEventQueue {
	readonly bus = new EventBus<GameEvents>();
	private readonly pending = new Map<Player, QuestEvent[]>();
	private connection?: RBXScriptConnection;

	constructor(private readonly flush: (player: Player, events: ReadonlyArray<QuestEvent>) => void) {
		this.bus.on("enemyDefeated", (player, enemy) => this.push(player, { type: "defeat", enemy }));
		this.bus.on("itemCollected", (player, item, amount) => this.push(player, { type: "collect", item, amount }));
		this.bus.on("waveSurvived", (player) => this.push(player, { type: "survive", waves: 1 }));
		this.bus.on("coinsSpent", (player, coins) => this.push(player, { type: "spend", coins }));
		this.bus.on("itemEquipped", (player, item) => this.push(player, { type: "equip", item }));
	}

	start() {
		this.connection = RunService.Heartbeat.Connect(() => this.drain());
	}

	forget(player: Player) {
		this.pending.delete(player);
	}

	drain() {
		if (this.pending.size() === 0) return;
		const batches = new Array<[Player, QuestEvent[]]>();
		for (const entry of this.pending) batches.push(entry);
		this.pending.clear();
		for (const [player, events] of batches) this.flush(player, events);
	}

	stop() {
		this.connection?.Disconnect();
		this.bus.clear();
	}

	private push(player: Player, event: QuestEvent) {
		const list = this.pending.get(player);
		if (list) list.push(event);
		else this.pending.set(player, [event]);
	}
}
