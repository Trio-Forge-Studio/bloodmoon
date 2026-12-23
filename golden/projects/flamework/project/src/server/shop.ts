import { OnStart, Service } from "@flamework/core";
import type { Order } from "../shared";
import { guard, id } from "../shared/macros";
import { Bank } from "./bank";

@Service({ order: 1 })
export class Shop implements OnStart {
	constructor(private bank: Bank) {}

	public onStart() {
		print(id<Order>(), id<Bank>(), id<OnStart>());
	}

	public sell(order: unknown) {
		if (guard<Order>()(order)) this.bank.money += 1;
	}
}
