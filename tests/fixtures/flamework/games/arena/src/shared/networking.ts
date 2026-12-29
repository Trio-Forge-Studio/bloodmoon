import { Networking } from "@flamework/networking";
import { ItemInfo, PlayerData } from "./types";

interface ClientToServerEvents {
	combat: { attack(target: Model, power?: number): void; block: Networking.Unreliable<(on: boolean) => void> };
	inventory: { equip(slot: number): void; drop(slot: number, amount: number): void };
	ready(): void;
}

interface ServerToClientEvents {
	ui: { notify(text: string, kind: "info" | "warn" | "error"): void };
	inventory: { changed(items: ItemInfo[]): void };
	loaded(data: PlayerData): void;
}

interface ClientToServerFunctions {
	buy(item: string, amount: number): boolean;
	shop: { prices(): Map<string, number> };
}

interface ServerToClientFunctions {}

export const GlobalEvents = Networking.createEvent<ClientToServerEvents, ServerToClientEvents>();
export const GlobalFunctions = Networking.createFunction<ClientToServerFunctions, ServerToClientFunctions>();
