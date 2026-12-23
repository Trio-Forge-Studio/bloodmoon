import { OnStart, Service } from "@flamework/core";
import Signal from "@rbxts/goodsignal";
import { Events, Functions } from "../network";
import { DataService } from "./data-service";
import { InventoryService } from "./inventory-service";
import { ProgressionService } from "./progression-service";
import { NotificationService } from "./notification-service";
import { getItem } from "../../shared/config/items";
import { OfferId } from "../../shared/types/ids";
import { PurchaseError, PurchaseResult, ShopOffer, ShopRotation } from "../../shared/types/shop";
import { PlayerData } from "../../shared/types/player-data";
import { currentRotation, getOffer, isOfferAvailable, rotationIndexAt } from "../../shared/domain/economy/rotation";
import { recordPurchase, remainingFor } from "../../shared/domain/economy/receipts";
import { canAfford, deposit } from "../../shared/domain/economy/wallet";
import { inventoryOf } from "../../shared/domain/inventory/inventory";
import { Logger } from "../../shared/util/logger";

const log = new Logger("shop");

/** The shop: the offers of the current rotation, and buying them. */
@Service()
export class ShopService implements OnStart {
	readonly spent = new Signal<(player: Player, coins: number) => void>();

	private rotation: ShopRotation = currentRotation();
	private readonly busy = new Set<Player>();

	constructor(
		private readonly data: DataService,
		private readonly inventory: InventoryService,
		private readonly progression: ProgressionService,
		private readonly notifications: NotificationService,
	) {}

	onStart() {
		Functions.getRotation.setCallback(() => this.currentRotation());
		Functions.purchase.setCallback((player, offer) => this.purchase(player, offer));
		task.spawn(() => {
			while (true) {
				task.wait(math.clamp(this.rotation.endsAt - os.time(), 1, 60));
				this.turnOver();
			}
		});
	}

	currentRotation(): ShopRotation {
		this.turnOver();
		return this.rotation;
	}

	private turnOver() {
		if (rotationIndexAt(os.time()) === this.rotation.index) return;
		this.rotation = currentRotation();
		log.info(`rotation ${this.rotation.index}: ${this.rotation.offers.join(", ")}`);
		Events.rotationChanged.broadcast(this.rotation);
		this.notifications.notifyAll("info", "The shop has new stock");
	}

	/** Why `player` cannot buy `offer` now, if they cannot. */
	private refusal(data: PlayerData, offer: ShopOffer): PurchaseError | undefined {
		if (!isOfferAvailable(this.rotation, offer.id)) return "unknown-offer";
		if (offer.minLevel !== undefined && data.progression.level < offer.minLevel) return "level-too-low";
		if (remainingFor(data.purchases, this.rotation.index, offer) <= 0) return "limit-reached";
		if (!canAfford(data.wallet, offer.price)) return "not-enough-currency";
		const definition = getItem(offer.item);
		if (!definition || inventoryOf(data).roomFor(definition) < offer.amount) return "inventory-full";
		return undefined;
	}

	private purchase(player: Player, id: OfferId): PurchaseResult {
		if (this.busy.has(player)) return { ok: false, error: "busy" };
		this.turnOver();
		const offer = getOffer(id);
		const data = this.data.get(player);
		if (!offer || !data) return { ok: false, error: "unknown-offer" };
		const refused = this.refusal(data, offer);
		if (refused !== undefined) return { ok: false, error: refused };

		this.busy.add(player);
		try {
			if (!this.progression.spend(player, offer.price)) return { ok: false, error: "not-enough-currency" };
			if (!this.inventory.give(player, offer.item, offer.amount)) {
				// The inventory filled up between the check and now: give the money back.
				this.data.update(player, (current) => ({
					...current,
					wallet: deposit(current.wallet, offer.price.currency, offer.price.amount),
				}));
				return { ok: false, error: "inventory-full" };
			}
			const updated = this.data.update(player, (current) => ({
				...current,
				purchases: recordPurchase(current.purchases, this.rotation.index, offer.id),
			}));
			if (offer.price.currency === "coins") this.spent.Fire(player, offer.price.amount);
			const balance = updated?.wallet[offer.price.currency] ?? 0;
			return { ok: true, offer: offer.id, balance };
		} finally {
			this.busy.delete(player);
		}
	}
}
