import { ALWAYS_AVAILABLE, ROTATING, ROTATION_LENGTH, ROTATION_SIZE } from "../../config/shop";
import { OfferId } from "../../types/ids";
import { ShopOffer, ShopRotation } from "../../types/shop";
import { hashString, Rng } from "../../util/random";

const OFFERS = new Map<OfferId, ShopOffer>();
for (const offer of [...ALWAYS_AVAILABLE, ...ROTATING]) OFFERS.set(offer.id, offer);

export function getOffer(id: OfferId): ShopOffer | undefined {
	return OFFERS.get(id);
}

export function rotationIndexAt(time: number) {
	return math.floor(time / ROTATION_LENGTH);
}

/**
 * The rotating offers of one rotation. Every server works out the same list from the index alone,
 * so that players who change servers see the same shop. Featured offers come first.
 */
export function rotationFor(index: number): ShopRotation {
	const rng = new Rng(hashString(`shop:${index}`));
	const [featured, regular] = [ROTATING.filter((o) => o.featured === true), ROTATING.filter((o) => o.featured !== true)];
	const picked = new Array<OfferId>();
	const featuredPick = rng.pick(featured);
	if (featuredPick) picked.push(featuredPick.id);
	for (const offer of rng.sample(regular, ROTATION_SIZE - picked.size())) picked.push(offer.id);
	return { index, offers: [...ALWAYS_AVAILABLE.map((o) => o.id), ...picked], endsAt: (index + 1) * ROTATION_LENGTH };
}

export function currentRotation(time = os.time()) {
	return rotationFor(rotationIndexAt(time));
}

export function isOfferAvailable(rotation: ShopRotation, offer: OfferId) {
	return rotation.offers.includes(offer);
}
