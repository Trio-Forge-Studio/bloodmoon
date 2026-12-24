// The plain variant wires its services by hand, in the order Flamework would construct them.
import { NotificationService } from "./notification-service";
import { DataService } from "./data-service";
import { InventoryService } from "./inventory-service";
import { ProgressionService } from "./progression-service";
import { ShopService } from "./shop-service";
import { EnemyService } from "./enemy-service";
import { CombatService } from "./combat-service";
import { RoundService } from "./round-service";
import { QuestService } from "./quest-service";
import { LeaderboardService } from "./leaderboard-service";
import { CommandService } from "./command-service";
import { AnalyticsService } from "./analytics-service";
import { createGeneratedServices } from "./generated";

export const notifications = new NotificationService();
export const data = new DataService();
export const inventory = new InventoryService(data, notifications);
export const progression = new ProgressionService(data, notifications);
export const shop = new ShopService(data, inventory, progression, notifications);
export const enemies = new EnemyService();
export const combat = new CombatService(data, inventory, progression, enemies);
export const rounds = new RoundService(enemies, progression, data, notifications);
export const quests = new QuestService(data, inventory, progression, combat, rounds, shop, notifications);
export const leaderboard = new LeaderboardService(data);
export const commands = new CommandService(inventory, progression, rounds, enemies, notifications);
export const analytics = new AnalyticsService(combat, rounds, shop, progression);

export const generated = createGeneratedServices({ notifications, data, inventory, progression, shop, enemies, combat, rounds, quests });

export const SERVICES: ReadonlyArray<object> = [
	notifications,
	data,
	inventory,
	progression,
	shop,
	enemies,
	combat,
	rounds,
	quests,
	leaderboard,
	commands,
	analytics,
	...generated,
];
