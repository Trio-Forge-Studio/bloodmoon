import { OnStart, Controller } from "@flamework/core";
import { Events, Functions } from "../network";
import { rotation } from "../store/ui";
import { OfferId, SlotKey } from "../../shared/types/ids";
import { PurchaseResult } from "../../shared/types/shop";
import { purchaseOffer, sellStack } from "../shop/trade";
import { retry } from "../../shared/util/promise";

/** Keeps the shop's rotation up to date, and buys and sells. */
@Controller()
export class ShopController implements OnStart {
	onStart() {
		Events.rotationChanged.connect((current) => rotation(current));
		retry(() => Functions.getRotation.invoke(), 3, 2)
			.then((current) => rotation(current))
			.catch((reason) => warn("Could not get the shop rotation:", reason));
	}

	purchase(offer: OfferId): Promise<PurchaseResult> {
		return purchaseOffer(offer);
	}

	sell(key: SlotKey, amount: number): Promise<number | undefined> {
		return sellStack(key, amount);
	}
}
