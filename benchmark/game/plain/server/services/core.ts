// The services every generated one may take, as the plain variant hands them over.
import type { NotificationService } from "./notification-service";
import type { DataService } from "./data-service";
import type { InventoryService } from "./inventory-service";
import type { ProgressionService } from "./progression-service";
import type { ShopService } from "./shop-service";
import type { EnemyService } from "./enemy-service";
import type { CombatService } from "./combat-service";
import type { RoundService } from "./round-service";
import type { QuestService } from "./quest-service";

export interface Core {
	readonly notifications: NotificationService;
	readonly data: DataService;
	readonly inventory: InventoryService;
	readonly progression: ProgressionService;
	readonly shop: ShopService;
	readonly enemies: EnemyService;
	readonly combat: CombatService;
	readonly rounds: RoundService;
	readonly quests: QuestService;
}
