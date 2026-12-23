import { Components } from "@flamework/components";
import { Dependency, OnStart, OnTick, Service } from "@flamework/core";
import { Health } from "shared/components/health";
import { PlayerData } from "shared/types";
import { Events, Functions } from "../network";
import { DataService, type OnPlayerLoaded } from "./data";
@Service()
export class CombatService implements OnStart, OnTick, OnPlayerLoaded {
	private time = 0;
	constructor(private readonly dataService: DataService, private readonly components: Components) {}
	onStart() {
		Events.combat.attack.connect((player, target, power = 5) => {
			const health = this.components.getComponent<Health>(target);
			health?.damage(power);
			if (!health) Events.ui.notify.fire(player, `no ${target.Name}`, "warn");
		});
		Events.combat.block.connect((player, on) => print(player, on));
		Functions.buy.setCallback((player, item, amount) => {
			const data = this.dataService.get(player);
			if (!data || data.coins < amount) return false;
			data.coins -= amount;
			return item !== "";
		});
		Functions.shop.prices.setCallback(() => new Map([["sword", 5]]));
		print(Dependency<DataService>() === this.dataService);
	}
	onTick(dt: number) { this.time += dt; }
	onPlayerLoaded(player: Player, data: PlayerData) { Events.ui.notify(player, `hi ${data.coins}`, "info"); }
}
