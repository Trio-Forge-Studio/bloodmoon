import { OnInit, Service, Modding, Reflect, OnStart } from "@flamework/core";
import { Players } from "@rbxts/services";
import { PlayerData, Rarity } from "shared/types";
import { Events } from "../network";
export interface OnPlayerLoaded { onPlayerLoaded(player: Player, data: PlayerData): void }
@Service({ loadOrder: 0 })
export class DataService implements OnInit, OnStart {
	private readonly data = new Map<Player, PlayerData>();
	private readonly listeners = new Set<OnPlayerLoaded>();
	onInit() {
		Modding.onListenerAdded<OnPlayerLoaded>((l) => this.listeners.add(l));
		Modding.onListenerRemoved<OnPlayerLoaded>((l) => this.listeners.delete(l));
	}
	onStart() {
		Players.PlayerAdded.Connect((player) => this.load(player));
		for (const player of Players.GetPlayers()) task.spawn(() => this.load(player));
	}
	private load(player: Player) {
		const data: PlayerData = { coins: 10, items: [{ id: "sword", amount: 1, rarity: Rarity.Rare }], settings: { music: true, volume: 0.5 } };
		this.data.set(player, data);
		Events.loaded.fire(player, data);
		Events.inventory.changed(player, data.items);
		for (const l of this.listeners) l.onPlayerLoaded(player, data);
	}
	get(player: Player) { return this.data.get(player); }
}
