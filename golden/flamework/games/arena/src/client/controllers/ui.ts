import { Controller, OnStart, OnRender } from "@flamework/core";
import { Events, Functions } from "../network";
import { name_of } from "shared/util/signal";
import type { ItemInfo } from "shared/types";
@Controller({})
export class UiController implements OnStart, OnRender {
	private items: ItemInfo[] = [];
	onStart() {
		Events.ui.notify.connect((text, kind) => print(kind, text));
		Events.inventory.changed.connect((items) => (this.items = items));
		Events.loaded.connect(({ coins, settings: { music } }) => print(coins, music));
		Events.ready();
		Events.inventory.equip.fire(1);
		Functions.buy.invoke("sword", 1).then((ok) => print(ok)).catch(warn);
		Functions.shop.prices().then((p) => print(p.size()));
		print(name_of(this), name_of(this.items));
	}
	onRender() {}
}
