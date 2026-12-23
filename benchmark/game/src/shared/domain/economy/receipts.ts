import { OfferId } from "../../types/ids";
import { PlayerData } from "../../types/player-data";
import { ShopOffer } from "../../types/shop";

type Purchases = PlayerData["purchases"];

/** Only this many past rotations are kept; older ones can no longer limit anything. */
const KEPT_ROTATIONS = 3;

export function boughtInRotation(purchases: Purchases, rotation: number, offer: OfferId): number {
	return purchases[tostring(rotation)]?.[offer] ?? 0;
}

export function remainingFor(purchases: Purchases, rotation: number, offer: ShopOffer): number {
	if (offer.limit === undefined) return math.huge;
	return math.max(0, offer.limit - boughtInRotation(purchases, rotation, offer.id));
}

export function recordPurchase(purchases: Purchases, rotation: number, offer: OfferId): Purchases {
	const key = tostring(rotation);
	const current = purchases[key] ?? {};
	const updated: Record<string, { readonly [offer: string]: number }> = {};
	for (const [k, v] of pairs(purchases)) {
		const at = tonumber(k);
		if (at !== undefined && at > rotation - KEPT_ROTATIONS) updated[k] = v;
	}
	updated[key] = { ...current, [offer]: (current[offer] ?? 0) + 1 };
	return updated;
}
