import { OnStart, Service } from "@flamework/core";
import { Players } from "@rbxts/services";
import { Events, Functions } from "../network";
import { DataService } from "./data-service";
import { InventoryService } from "./inventory-service";
import { ProgressionService } from "./progression-service";
import { CombatService } from "./combat-service";
import { RoundService } from "./round-service";
import { ShopService } from "./shop-service";
import { NotificationService } from "./notification-service";
import { QuestId } from "../../shared/types/ids";
import { QuestReward } from "../../shared/types/quests";
import { QUESTS } from "../../shared/config/quests";
import { applyEvents, claim, refresh } from "../../shared/domain/quests/tracker";
import { QuestEvent } from "../../shared/domain/quests/objective";
import { gemsFor, newlyUnlocked } from "../../shared/domain/achievements";
import { QuestEventQueue } from "../quests/quest-events";
import { Logger } from "../../shared/util/logger";
import { secondsUntilNextDay } from "../../shared/util/time";

const log = new Logger("quests");

/**
 * Counts what players do toward their quests, gives the daily and weekly ones, pays rewards
 * when a quest is claimed, and grants achievements. Data changes reach the client through the
 * data service, which sends `questsChanged` whenever the quests differ.
 */
@Service()
export class QuestService implements OnStart {
	private readonly queue = new QuestEventQueue((player, events) => this.apply(player, events));
	private readonly tracked = new Map<Player, QuestId>();

	constructor(
		private readonly data: DataService,
		private readonly inventory: InventoryService,
		private readonly progression: ProgressionService,
		private readonly combat: CombatService,
		private readonly rounds: RoundService,
		private readonly shop: ShopService,
		private readonly notifications: NotificationService,
	) {}

	onStart() {
		const { bus } = this.queue;
		this.inventory.itemGained.Connect((player, item, amount) => bus.emit("itemCollected", player, item, amount));
		this.inventory.equipped.Connect((player, item) => bus.emit("itemEquipped", player, item));
		this.combat.enemyKilled.Connect((player, kind) => bus.emit("enemyDefeated", player, kind));
		this.shop.spent.Connect((player, coins) => bus.emit("coinsSpent", player, coins));
		this.rounds.waveCleared.Connect((wave, players) => {
			for (const player of players) bus.emit("waveSurvived", player, wave);
		});
		this.queue.start();

		this.data.loaded.Connect((player) => this.refreshQuests(player));
		this.progression.leveledUp.Connect((player) => this.refreshQuests(player));
		this.data.changed.Connect((player, current, previous) => {
			if (current.lifetime !== previous.lifetime) task.defer(() => this.grantAchievements(player));
		});
		Players.PlayerRemoving.Connect((player) => {
			this.queue.forget(player);
			this.tracked.delete(player);
		});

		Events.trackQuest.connect((player, id) => this.track(player, id));
		Functions.claimQuest.setCallback((player, id) => this.claim(player, id));

		task.spawn(() => {
			while (true) {
				task.wait(secondsUntilNextDay() + 1);
				for (const player of this.data.players()) this.refreshQuests(player);
				this.notifications.notifyAll("info", "New daily quests", "Open the quest log to see them.");
			}
		});
	}

	trackedBy(player: Player) {
		return this.tracked.get(player);
	}

	private refreshQuests(player: Player) {
		this.data.update(player, (data) => refresh(data, player.UserId));
	}

	private apply(player: Player, events: ReadonlyArray<QuestEvent>) {
		let completed: ReadonlyArray<QuestId> = [];
		this.data.update(player, (data) => {
			const result = applyEvents(data, events);
			completed = result.completed;
			return result.data;
		});
		for (const id of completed) {
			const quest = QUESTS.get(id);
			if (quest) this.notifications.notify(player, "success", `${quest.title} complete`, "Claim your reward in the quest log.");
		}
	}

	private track(player: Player, id: QuestId) {
		const quest = QUESTS.get(id);
		const active = this.data.get(player)?.quests.some((state) => state.id === id) ?? false;
		if (!quest || !active) return;
		this.tracked.set(player, id);
	}

	private claim(player: Player, id: QuestId): boolean {
		let reward: QuestReward | undefined;
		this.data.update(player, (data) => {
			const result = claim(data, id);
			if (!result.ok) return data;
			reward = result.value.reward;
			return result.value.data;
		});
		if (!reward) return false;
		this.pay(player, reward, QUESTS.get(id)?.title ?? id);
		if (this.tracked.get(player) === id) this.tracked.delete(player);
		this.refreshQuests(player);
		return true;
	}

	private pay(player: Player, reward: QuestReward, source: string) {
		const { coins, experience, items = [] } = reward;
		if (coins !== undefined) this.progression.addCoins(player, coins, `quest ${source}`);
		if (experience !== undefined) this.progression.addExperience(player, experience, `quest ${source}`);
		for (const { item, amount } of items) {
			if (!this.inventory.give(player, item, amount)) log.warn(`${player.Name} had no room for ${item} from ${source}`);
		}
	}

	private grantAchievements(player: Player) {
		const current = this.data.get(player);
		if (!current) return;
		const unlocked = newlyUnlocked(current.lifetime, current.achievements);
		if (unlocked.isEmpty()) return;
		this.data.update(player, (data) => ({ ...data, achievements: [...data.achievements, ...unlocked.map((a) => a.id)] }));
		this.progression.addGems(player, gemsFor(unlocked), "achievements");
		for (const achievement of unlocked) {
			this.notifications.notify(player, "reward", `Achievement: ${achievement.title}`, achievement.description, 6);
		}
	}
}
