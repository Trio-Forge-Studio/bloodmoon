import { itemId, offerId } from "../types/ids";
import { ShopOffer } from "../types/shop";
import { EXTRA_OFFERS } from "./content";

export const ALWAYS_AVAILABLE: ReadonlyArray<ShopOffer> = [
	{ id: offerId("tonic_small"), item: itemId("small_tonic"), amount: 1, price: { currency: "coins", amount: 10 } },
	{ id: offerId("tonic_small_5"), item: itemId("small_tonic"), amount: 5, price: { currency: "coins", amount: 45 } },
	{ id: offerId("tonic_large"), item: itemId("large_tonic"), amount: 1, price: { currency: "coins", amount: 35 } },
	{ id: offerId("water"), item: itemId("clear_water"), amount: 3, price: { currency: "coins", amount: 12 } },
];

export const ROTATING: ReadonlyArray<ShopOffer> = [
	{ id: offerId("rot_maul"), item: itemId("quarry_maul"), amount: 1, price: { currency: "coins", amount: 220 }, limit: 1 },
	{ id: offerId("rot_bow"), item: itemId("willow_longbow"), amount: 1, price: { currency: "coins", amount: 260 }, limit: 1 },
	{ id: offerId("rot_cap"), item: itemId("leather_cap"), amount: 1, price: { currency: "coins", amount: 60 }, limit: 2 },
	{ id: offerId("rot_vest"), item: itemId("leather_vest"), amount: 1, price: { currency: "coins", amount: 90 }, limit: 2 },
	{
		id: offerId("rot_helm"),
		item: itemId("warden_helm"),
		amount: 1,
		price: { currency: "coins", amount: 900 },
		limit: 1,
		minLevel: 8,
	},
	{
		id: offerId("rot_plate"),
		item: itemId("warden_plate"),
		amount: 1,
		price: { currency: "coins", amount: 1400 },
		limit: 1,
		minLevel: 10,
	},
	{ id: offerId("rot_rage"), item: itemId("rage_draught"), amount: 2, price: { currency: "gems", amount: 5 }, limit: 3 },
	{
		id: offerId("rot_staff"),
		item: itemId("frostglass_staff"),
		amount: 1,
		price: { currency: "gems", amount: 60 },
		limit: 1,
		minLevel: 12,
		featured: true,
	},
	{ id: offerId("rot_charm"), item: itemId("hourglass_charm"), amount: 1, price: { currency: "gems", amount: 40 }, limit: 1, featured: true },
	...EXTRA_OFFERS,
];

/** Seconds a rotation lasts. */
export const ROTATION_LENGTH = 4 * 60 * 60;
export const ROTATION_SIZE = 4;
