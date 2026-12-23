// Buying and selling, shared by the shop controller and the screens, which cannot reach controllers.
import { Functions } from "../network";
import { pushNotification } from "../store/ui";
import { OfferId, SlotKey } from "../../shared/types/ids";
import { PurchaseError, PurchaseResult } from "../../shared/types/shop";
import { getOffer } from "../../shared/domain/economy/rotation";
import { getItem } from "../../shared/config/items";
import { withCommas } from "../../shared/util/format";

export const PURCHASE_ERRORS: { readonly [E in PurchaseError]: string } = {
	"unknown-offer": "That offer is gone.",
	"not-enough-currency": "You cannot afford that.",
	"limit-reached": "You have bought all of those for now.",
	"level-too-low": "You are not high enough level.",
	"inventory-full": "Your inventory is full.",
	busy: "Still working on your last purchase.",
};

const pending = new Set<OfferId>();

export async function purchaseOffer(offer: OfferId): Promise<PurchaseResult> {
	if (pending.has(offer)) return { ok: false, error: "busy" };
	pending.add(offer);
	try {
		const result = await Functions.purchase.invoke(offer);
		if (result.ok) {
			const bought = getOffer(offer);
			const name = bought ? getItem(bought.item)?.name : undefined;
			pushNotification({ tone: "success", title: "Purchased", body: name, duration: 3 });
		} else {
			pushNotification({ tone: "error", title: "Could not buy", body: PURCHASE_ERRORS[result.error], duration: 3 });
		}
		return result;
	} finally {
		pending.delete(offer);
	}
}

export async function sellStack(key: SlotKey, amount: number): Promise<number | undefined> {
	const earned = await Functions.sell.invoke(key, amount);
	if (earned !== undefined) pushNotification({ tone: "success", title: `Sold for ${withCommas(earned)} coins`, duration: 3 });
	else pushNotification({ tone: "warning", title: "That cannot be sold", duration: 3 });
	return earned;
}
