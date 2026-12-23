// Dependency injection, lifecycle events and decorators.
import { Controller, Modding, OnInit, OnStart, OnTick, Optional, Service } from "@flamework/core";

interface Store {
	get(key: string): string;
}

/** @metadata flamework:parameters flamework:parameter_names flamework:return_type flamework:parameter_guards flamework:return_guard */
const Watched = Modding.createDecorator<[label: string, times?: number]>("Method", () => {});

/** @metadata flamework:type flamework:guard */
const Field = Modding.createMetaDecorator("Property");

@Service()
export class Data implements OnInit {
	onInit() {}
}

@Service({ loadOrder: 2 })
export class Shop implements OnStart, OnTick {
	private count = 0;

	@Field()
	title = "shop";

	@Field()
	static limit: number = 5;

	constructor(private readonly data: Data, private readonly store: Store, private name: string) {}

	onStart() {
		print(this.data, this.store, this.name, this.title);
	}

	onTick(dt: number) {
		this.count += dt;
	}

	@Watched("sell", 3)
	sell(item: string, count: number): boolean {
		return item !== "" && count > this.count;
	}
}

@Controller()
@Optional()
export class View {}

/** @metadata reflect identifier */
export class Plain {}

export class Untouched {}
