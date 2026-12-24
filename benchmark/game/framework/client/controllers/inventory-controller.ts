import { OnStart, Controller } from "@flamework/core";
import { Events } from "../network";
import { InputController } from "./input-controller";
import { inventory, equipment } from "../store/data";
import { pushNotification, selectedSlot } from "../store/ui";
import { getItem, getItemOfKind } from "../../shared/config/items";
import { SlotKey } from "../../shared/types/ids";
import { EquipSlot } from "../../shared/types/items";
import { Cooldowns } from "../../shared/util/cooldown";

/** Sends what the player does with their items, and picks the quick item. */
@Controller()
export class InventoryController implements OnStart {
	private readonly cooldowns = new Cooldowns<string>();

	constructor(private readonly input: InputController) {}

	onStart() {
		this.input.onAction("useQuickItem", () => {
			const key = this.quickItem();
			if (key !== undefined) this.use(key);
			else pushNotification({ tone: "warning", title: "Nothing to use", duration: 2 });
		});
	}

	equip(key: SlotKey) {
		Events.equip.fire(key);
	}

	unequip(slot: EquipSlot) {
		Events.unequip.fire(slot);
	}

	toggle(key: SlotKey) {
		const stack = inventory().find((s) => s.key === key);
		const definition = stack && getItem(stack.item);
		if (!definition) return;
		if (definition.kind === "weapon" || definition.kind === "armor") {
			if (equipment()[definition.slot] === key) this.unequip(definition.slot);
			else this.equip(key);
		} else if (definition.kind === "consumable") {
			this.use(key);
		}
	}

	use(key: SlotKey) {
		const stack = inventory().find((s) => s.key === key);
		const consumable = stack && getItemOfKind(stack.item, "consumable");
		if (!consumable) return;
		// The server checks too; this only spares a round trip that would be refused.
		if (!this.cooldowns.tryUse(consumable.id, consumable.cooldown)) {
			pushNotification({ tone: "warning", title: `${consumable.name} is not ready`, duration: 2 });
			return;
		}
		Events.useItem.fire(key);
	}

	drop(key: SlotKey, amount = 1) {
		if (selectedSlot() === key) selectedSlot(undefined);
		Events.dropItem.fire(key, amount);
	}

	/** The first healing item, or else the first consumable of any kind. */
	quickItem(): SlotKey | undefined {
		let fallback: SlotKey | undefined;
		for (const stack of inventory()) {
			const consumable = getItemOfKind(stack.item, "consumable");
			if (!consumable) continue;
			if (consumable.effect.type === "heal") return stack.key;
			fallback ??= stack.key;
		}
		return fallback;
	}
}
