import { OnStart, Service } from "@flamework/core";
import { Players } from "@rbxts/services";
import Signal from "@rbxts/goodsignal";
import { Events, Functions } from "../network";
import { DataService } from "./data-service";
import { NotificationService } from "./notification-service";
import { getItem, getItemOfKind } from "../../shared/config/items";
import { rarityStyle } from "../../shared/config/rarity";
import { ItemId, SlotKey } from "../../shared/types/ids";
import { ConsumableEffect, EquipSlot, WeaponDefinition } from "../../shared/types/items";
import { PlayerData } from "../../shared/types/player-data";
import { StatModifier, Stats } from "../../shared/types/stats";
import { inventoryOf } from "../../shared/domain/inventory/inventory";
import { equip, pruneEquipment, unequip } from "../../shared/domain/inventory/equipment";
import { computeStats, modifiersOf } from "../../shared/domain/inventory/stats";
import { quoteSale } from "../../shared/domain/economy/pricing";
import { deposit } from "../../shared/domain/economy/wallet";
import { Cooldowns } from "../../shared/util/cooldown";
import { RateLimiter } from "../../shared/util/rate-limiter";

interface TimedBuff {
	readonly modifiers: ReadonlyArray<StatModifier>;
	readonly expires: number;
}

/** Items: giving and taking them, wearing them, using them and selling them. */
@Service()
export class InventoryService implements OnStart {
	readonly itemGained = new Signal<(player: Player, item: ItemId, amount: number) => void>();
	readonly equipped = new Signal<(player: Player, item: ItemId) => void>();
	/** A consumable was used; combat applies what it does beyond healing and buffs. */
	readonly consumed = new Signal<(player: Player, effect: ConsumableEffect) => void>();

	private readonly cooldowns = new Cooldowns<string>();
	private readonly buffs = new Map<Player, TimedBuff[]>();
	private readonly limiter = new RateLimiter<Player>(8, 16);

	constructor(
		private readonly data: DataService,
		private readonly notifications: NotificationService,
	) {}

	onStart() {
		Events.equip.connect((player, key) => this.guarded(player, () => this.equip(player, key)));
		Events.unequip.connect((player, slot) => this.guarded(player, () => this.unequip(player, slot)));
		Events.useItem.connect((player, key) => this.guarded(player, () => this.use(player, key)));
		Events.dropItem.connect((player, key, amount) => this.guarded(player, () => this.drop(player, key, amount)));
		Functions.sell.setCallback((player, key, amount) => (this.limiter.take(player) ? this.sell(player, key, amount) : undefined));
		Players.PlayerRemoving.Connect((player) => {
			this.buffs.delete(player);
			this.limiter.forget(player);
		});
	}

	give(player: Player, item: ItemId, amount: number, quality?: number): boolean {
		let given = false;
		let discovered = false;
		this.data.update(player, (data) => {
			const inventory = inventoryOf(data);
			const result = inventory.add(item, amount, quality);
			if (!result.ok) return data;
			given = true;
			discovered = !data.discovered.includes(item);
			return {
				...data,
				inventory: inventory.list(),
				nextSlotKey: inventory.nextSlotKey(),
				discovered: discovered ? [...data.discovered, item] : data.discovered,
			};
		});
		if (!given) {
			if (this.data.get(player)) this.notifications.notify(player, "warning", "Inventory full", getItem(item)?.name);
			return false;
		}
		this.itemGained.Fire(player, item, amount);
		if (discovered) {
			const definition = getItem(item);
			if (definition) this.notifications.notify(player, "reward", "New item!", `${rarityStyle(definition.rarity).label} ${definition.name}`);
		}
		return true;
	}

	take(player: Player, item: ItemId, amount: number): boolean {
		let taken = false;
		this.data.update(player, (data) => {
			const inventory = inventoryOf(data);
			if (!inventory.remove(item, amount).ok) return data;
			taken = true;
			return { ...data, inventory: inventory.list(), equipment: pruneEquipment(data.equipment, inventory.list()) };
		});
		return taken;
	}

	count(player: Player, item: ItemId): number {
		const data = this.data.get(player);
		return data ? inventoryOf(data).count(item) : 0;
	}

	statsOf(player: Player): Stats {
		const data = this.data.get(player);
		const now = os.clock();
		const active = (this.buffs.get(player) ?? []).filter((buff) => buff.expires > now);
		this.buffs.set(player, active);
		const modifiers = new Array<StatModifier>();
		for (const buff of active) for (const modifier of buff.modifiers) modifiers.push(modifier);
		if (!data) return computeStats({ equipment: {}, inventory: [], progression: { level: 1, experience: 0, prestige: 0 } }, modifiers);
		return computeStats(data, modifiers);
	}

	weaponOf(player: Player): WeaponDefinition | undefined {
		const data = this.data.get(player);
		const key = data?.equipment.weapon;
		if (!data || key === undefined) return undefined;
		const stack = data.inventory.find((s) => s.key === key);
		return stack ? getItemOfKind(stack.item, "weapon") : undefined;
	}

	private guarded(player: Player, action: () => void) {
		if (this.limiter.take(player)) action();
	}

	private equip(player: Player, key: SlotKey) {
		let item: ItemId | undefined;
		this.data.update(player, (data) => {
			const result = equip(data, key);
			if (!result.ok) {
				if (result.error === "level-too-low") this.notifications.notify(player, "warning", "Level too low");
				return data;
			}
			item = data.inventory.find((s) => s.key === key)?.item;
			return { ...data, ...result.value };
		});
		if (item !== undefined) this.equipped.Fire(player, item);
	}

	private unequip(player: Player, slot: EquipSlot) {
		this.data.update(player, (data) => (data.equipment[slot] === undefined ? data : { ...data, ...unequip(data, slot) }));
	}

	private use(player: Player, key: SlotKey) {
		const data = this.data.get(player);
		const stack = data?.inventory.find((s) => s.key === key);
		const consumable = stack && getItemOfKind(stack.item, "consumable");
		if (!data || !stack || !consumable) return;
		if (!this.cooldowns.tryUse(`${player.UserId}:${consumable.id}`, consumable.cooldown)) return;
		if (!this.take(player, consumable.id, 1)) return;

		const effect = consumable.effect;
		switch (effect.type) {
			case "heal": {
				const humanoid = player.Character?.FindFirstChildOfClass("Humanoid");
				if (humanoid) humanoid.Health = math.min(humanoid.MaxHealth, humanoid.Health + effect.amount);
				break;
			}
			case "buff": {
				const list = this.buffs.get(player) ?? [];
				list.push({ modifiers: modifiersOf(effect.stats, `item:${consumable.id}`), expires: os.clock() + effect.duration });
				this.buffs.set(player, list);
				break;
			}
			case "cleanse":
			case "revive":
				break;
		}
		this.consumed.Fire(player, effect);
	}

	private drop(player: Player, key: SlotKey, amount: number) {
		let dropped: string | undefined;
		this.data.update(player, (data) => {
			const inventory = inventoryOf(data);
			const result = inventory.removeFrom(key, amount);
			if (!result.ok) return data;
			dropped = getItem(result.value.item)?.name;
			return { ...data, inventory: inventory.list(), equipment: pruneEquipment(data.equipment, inventory.list()) };
		});
		if (dropped !== undefined) this.notifications.notify(player, "info", "Dropped", `${amount} x ${dropped}`);
	}

	private sell(player: Player, key: SlotKey, amount: number): number | undefined {
		let earned: number | undefined;
		this.data.update(player, (data: PlayerData) => {
			const stack = data.inventory.find((s) => s.key === key);
			if (!stack) return data;
			const quote = quoteSale(data, stack, amount);
			if (!quote.ok) return data;
			const inventory = inventoryOf(data);
			if (!inventory.removeFrom(key, amount).ok) return data;
			earned = quote.total;
			return { ...data, inventory: inventory.list(), wallet: deposit(data.wallet, "coins", quote.total) };
		});
		return earned;
	}
}
