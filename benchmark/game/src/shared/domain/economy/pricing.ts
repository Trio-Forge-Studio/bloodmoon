import { rarityStyle } from "../../config/rarity";
import { getItem } from "../../config/items";
import { ItemDefinition, ItemStack } from "../../types/items";
import { isEquipped } from "../inventory/equipment";
import { PlayerData } from "../../types/player-data";

/** Quality runs from 0 to 1; a perfect roll sells for half again as much. */
const QUALITY_BONUS = 0.5;

export function unitSellPrice(definition: ItemDefinition, quality?: number): number {
	if (definition.sellPrice <= 0) return 0;
	const rarity = rarityStyle(definition.rarity).sellMultiplier;
	const bonus = quality !== undefined ? 1 + QUALITY_BONUS * math.clamp(quality, 0, 1) : 1;
	return math.max(1, math.floor(definition.sellPrice * rarity * bonus));
}

export type SellRefusal = "unknown-item" | "not-sellable" | "equipped" | "bad-amount";

export type SellQuote = { readonly ok: true; readonly total: number; readonly unit: number } | { readonly ok: false; readonly why: SellRefusal };

export function quoteSale(data: PlayerData, stack: ItemStack, amount: number): SellQuote {
	const definition = getItem(stack.item);
	if (!definition) return { ok: false, why: "unknown-item" };
	if (amount <= 0 || amount > stack.amount || math.floor(amount) !== amount) return { ok: false, why: "bad-amount" };
	if (isEquipped(data, stack.key)) return { ok: false, why: "equipped" };
	const unit = unitSellPrice(definition, stack.quality);
	if (unit <= 0) return { ok: false, why: "not-sellable" };
	return { ok: true, unit, total: unit * amount };
}

/** What everything a player holds would sell for, not counting what they wear. */
export function inventoryWorth(data: PlayerData): number {
	let total = 0;
	for (const stack of data.inventory) {
		const quote = quoteSale(data, stack, stack.amount);
		if (quote.ok) total += quote.total;
	}
	return total;
}
