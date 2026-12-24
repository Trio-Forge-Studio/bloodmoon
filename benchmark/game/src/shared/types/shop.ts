import { ItemId, OfferId } from "./ids";

export type Currency = "coins" | "gems";

export interface Price {
	readonly currency: Currency;
	readonly amount: number;
}

export interface ShopOffer {
	readonly id: OfferId;
	readonly item: ItemId;
	readonly amount: number;
	readonly price: Price;
	/** How many one player may buy per rotation. */
	readonly limit?: number;
	readonly minLevel?: number;
	readonly featured?: boolean;
}

export type PurchaseError =
	| "unknown-offer"
	| "not-enough-currency"
	| "limit-reached"
	| "level-too-low"
	| "inventory-full"
	| "busy";

export type PurchaseResult =
	| { readonly ok: true; readonly offer: OfferId; readonly balance: number }
	| { readonly ok: false; readonly error: PurchaseError };

export interface ShopRotation {
	readonly index: number;
	readonly offers: ReadonlyArray<OfferId>;
	readonly endsAt: number;
}
