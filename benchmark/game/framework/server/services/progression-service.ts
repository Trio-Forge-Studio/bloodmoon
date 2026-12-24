import { Service } from "@flamework/core";
import Signal from "@rbxts/goodsignal";
import { DataService } from "./data-service";
import { NotificationService } from "./notification-service";
import { Price } from "../../shared/types/shop";
import { Currency } from "../../shared/types/shop";
import { applyExperience, experienceMultiplier } from "../../shared/domain/progression/levels";
import { rewardsBetween } from "../../shared/domain/progression/rewards";
import { deposit, withdraw } from "../../shared/domain/economy/wallet";
import { abbreviate } from "../../shared/util/format";
import { Logger } from "../../shared/util/logger";

const log = new Logger("progression");

/** Experience, levels and currency: everything a player earns or spends. */
@Service()
export class ProgressionService {
	readonly leveledUp = new Signal<(player: Player, level: number) => void>();
	readonly coinsEarned = new Signal<(player: Player, amount: number) => void>();

	constructor(
		private readonly data: DataService,
		private readonly notifications: NotificationService,
	) {}

	levelOf(player: Player): number {
		return this.data.get(player)?.progression.level ?? 1;
	}

	addExperience(player: Player, amount: number, reason: string) {
		if (amount <= 0) return;
		let reached: ReadonlyArray<number> = [];
		let before = 1;
		this.data.update(player, (data) => {
			before = data.progression.level;
			const outcome = applyExperience(data.progression, amount * experienceMultiplier(data.progression));
			reached = outcome.reached;
			return { ...data, progression: outcome.progression };
		});
		if (reached.isEmpty()) return;

		const after = reached[reached.size() - 1];
		log.debug(`${player.Name} reached ${after} from ${reason}`);
		const rewards = rewardsBetween(before, after);
		if (rewards.coins > 0) this.addCoins(player, rewards.coins, "level reward");
		if (rewards.gems > 0) this.addGems(player, rewards.gems, "level reward");
		for (const level of reached) this.leveledUp.Fire(player, level);

		const unlocked = rewards.unlocks.isEmpty() ? undefined : `Unlocked: ${rewards.unlocks.join(", ")}`;
		this.notifications.notify(player, "reward", `Level ${after}!`, unlocked, 6);
	}

	addCoins(player: Player, amount: number, reason: string) {
		if (this.add(player, "coins", amount, reason)) this.coinsEarned.Fire(player, math.floor(amount));
	}

	addGems(player: Player, amount: number, reason: string) {
		if (this.add(player, "gems", amount, reason) && amount >= 10) {
			this.notifications.notify(player, "reward", `+${abbreviate(amount)} gems`, reason);
		}
	}

	/** Takes a price from the player's wallet, or nothing if they cannot pay all of it. */
	spend(player: Player, price: Price): boolean {
		let paid = false;
		this.data.update(player, (data) => {
			const result = withdraw(data.wallet, price);
			if (!result.ok) return data;
			paid = true;
			return { ...data, wallet: result.value };
		});
		return paid;
	}

	private add(player: Player, currency: Currency, amount: number, reason: string): boolean {
		if (amount <= 0) return false;
		const updated = this.data.update(player, (data) => ({
			...data,
			wallet: deposit(data.wallet, currency, amount),
			lifetime:
				currency === "coins" ? { ...data.lifetime, coinsEarned: data.lifetime.coinsEarned + math.floor(amount) } : data.lifetime,
		}));
		if (updated) log.debug(`${player.Name} +${amount} ${currency} (${reason})`);
		return updated !== undefined;
	}
}
