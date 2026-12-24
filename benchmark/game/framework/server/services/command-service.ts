import { OnStart, Service } from "@flamework/core";
import { Players } from "@rbxts/services";
import { InventoryService } from "./inventory-service";
import { ProgressionService } from "./progression-service";
import { RoundService } from "./round-service";
import { EnemyService } from "./enemy-service";
import { NotificationService } from "./notification-service";
import { CommandHost } from "../commands/registry";
import { createRegistry } from "../commands";
import { isAdmin } from "../commands/config";
import { Logger } from "../../shared/util/logger";

const log = new Logger("commands");

/** Chat commands for admins and for testing in Studio: `/give me ember saber`, `/wave 5`, `/help`. */
@Service()
export class CommandService implements OnStart {
	private readonly registry = createRegistry();
	private readonly host: CommandHost;

	constructor(
		private readonly inventory: InventoryService,
		private readonly progression: ProgressionService,
		private readonly rounds: RoundService,
		private readonly enemies: EnemyService,
		private readonly notifications: NotificationService,
	) {
		this.host = {
			give: (player, item, amount) => this.inventory.give(player, item, amount),
			addExperience: (player, amount) => this.progression.addExperience(player, amount, "command"),
			addCoins: (player, amount) => this.progression.addCoins(player, amount, "command"),
			levelOf: (player) => this.progression.levelOf(player),
			forceWave: (wave) => this.rounds.forceWave(wave),
			skipPhase: () => this.rounds.skipPhase(),
			spawn: (kind, position) => this.enemies.spawn(kind, position),
			clearEnemies: () => this.enemies.clear(),
			aliveCount: () => this.enemies.aliveCount(),
			notify: (player, tone, title, body) => this.notifications.notify(player, tone, title, body),
		};
	}

	onStart() {
		const watch = (player: Player) => player.Chatted.Connect((message) => this.handle(player, message));
		Players.PlayerAdded.Connect(watch);
		for (const player of Players.GetPlayers()) watch(player);
	}

	/** Runs `message` for `player` if it is a command they may use. Answers whether it was run. */
	handle(player: Player, message: string): boolean {
		if (!isAdmin(player)) return false;
		const ran = this.registry.execute(message, {
			caller: player,
			host: this.host,
			reply: (text, tone = "info") => this.notifications.notify(player, tone, text),
		});
		if (ran) log.info(`${player.Name}: ${message}`);
		return ran;
	}
}
