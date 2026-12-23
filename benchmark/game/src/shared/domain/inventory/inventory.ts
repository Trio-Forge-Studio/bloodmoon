import { getItem } from "../../config/items";
import { GAME } from "../../config/game";
import { ItemId, SlotKey, slotKey } from "../../types/ids";
import { ItemDefinition, ItemStack } from "../../types/items";
import { err, ok, Result } from "../../util/result";

export type InventoryError = "unknown-item" | "inventory-full" | "not-enough" | "bad-amount";

export interface AddOutcome {
	/** Keys of the stacks that grew or were made. */
	readonly touched: ReadonlyArray<SlotKey>;
	readonly added: number;
}

/**
 * A player's items, as a list of stacks. Each method works on a copy and answers the new list, so
 * that data held elsewhere never changes under anyone's feet.
 */
export class Inventory {
	private readonly stacks: ItemStack[];

	constructor(
		stacks: ReadonlyArray<ItemStack>,
		private nextKey: number,
		private readonly capacity = GAME.inventorySize,
	) {
		this.stacks = [...stacks];
	}

	list(): ReadonlyArray<ItemStack> {
		return this.stacks;
	}

	nextSlotKey() {
		return this.nextKey;
	}

	usedSlots() {
		return this.stacks.size();
	}

	freeSlots() {
		return math.max(0, this.capacity - this.stacks.size());
	}

	find(key: SlotKey): ItemStack | undefined {
		return this.stacks.find((stack) => stack.key === key);
	}

	findItem(item: ItemId): ItemStack | undefined {
		return this.stacks.find((stack) => stack.item === item);
	}

	count(item: ItemId): number {
		let total = 0;
		for (const stack of this.stacks) if (stack.item === item) total += stack.amount;
		return total;
	}

	/** How many of `item` would fit, topping up partial stacks first. */
	roomFor(definition: ItemDefinition): number {
		let room = this.freeSlots() * definition.maxStack;
		for (const stack of this.stacks) {
			if (stack.item === definition.id) room += definition.maxStack - stack.amount;
		}
		return room;
	}

	add(item: ItemId, amount: number, quality?: number): Result<AddOutcome, InventoryError> {
		if (amount <= 0 || math.floor(amount) !== amount) return err("bad-amount");
		const definition = getItem(item);
		if (!definition) return err("unknown-item");
		if (this.roomFor(definition) < amount) return err("inventory-full");

		const touched = new Array<SlotKey>();
		let left = amount;
		// Equipment never stacks, and keeps its own quality; everything else fills up what is there.
		if (definition.maxStack > 1) {
			for (let i = 0; i < this.stacks.size() && left > 0; i++) {
				const stack = this.stacks[i];
				if (stack.item !== item || stack.amount >= definition.maxStack) continue;
				const taken = math.min(left, definition.maxStack - stack.amount);
				this.stacks[i] = { ...stack, amount: stack.amount + taken };
				touched.push(stack.key);
				left -= taken;
			}
		}
		while (left > 0) {
			const taken = math.min(left, definition.maxStack);
			const key = slotKey(this.nextKey++);
			this.stacks.push({ key, item, amount: taken, quality: definition.maxStack === 1 ? quality : undefined });
			touched.push(key);
			left -= taken;
		}
		return ok({ touched, added: amount });
	}

	/** Takes `amount` of `item` from its smallest stacks first, so that full stacks stay full. */
	remove(item: ItemId, amount: number): Result<number, InventoryError> {
		if (amount <= 0) return err("bad-amount");
		if (this.count(item) < amount) return err("not-enough");
		const holding = this.stacks
			.filter((stack) => stack.item === item)
			.sort((a, b) => (a.amount !== b.amount ? a.amount < b.amount : a.key < b.key));
		let left = amount;
		for (const stack of holding) {
			if (left <= 0) break;
			const taken = math.min(left, stack.amount);
			this.setAmount(stack.key, stack.amount - taken);
			left -= taken;
		}
		return ok(amount);
	}

	/** Takes from one stack in particular. */
	removeFrom(key: SlotKey, amount: number): Result<ItemStack, InventoryError> {
		const stack = this.find(key);
		if (!stack) return err("unknown-item");
		if (amount <= 0 || amount > stack.amount) return err("bad-amount");
		this.setAmount(key, stack.amount - amount);
		return ok(stack);
	}

	private setAmount(key: SlotKey, amount: number) {
		const index = this.stacks.findIndex((stack) => stack.key === key);
		if (index < 0) return;
		if (amount <= 0) this.stacks.remove(index);
		else this.stacks[index] = { ...this.stacks[index], amount };
	}
}

/** Builds an inventory from what `data` holds. */
export function inventoryOf(data: { readonly inventory: ReadonlyArray<ItemStack>; readonly nextSlotKey: number }) {
	return new Inventory(data.inventory, data.nextSlotKey);
}
