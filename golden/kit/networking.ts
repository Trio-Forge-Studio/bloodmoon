// Every call of `bloodmoon/networking`. In a game, one file makes the messages and both sides import it.
import type { Between, Max, u16, u8 } from "bloodmoon";
import { onRefused, request, toClient, toServer } from "bloodmoon/networking";

interface Enemy {
	id: u16;
	position: Vector3;
	health: Between<u8, 0, 100>;
}

export const shoot = toServer<{ target: u16; aim: Vector3 }>({ perSecond: 20 });
export const ready = toServer();
export const chat = toServer<Max<string, 200>>({ perSecond: 2 });
export const enemies = toClient<Array<Enemy>>({ unreliable: true });
export const buy = request<{ item: "sword" | "bow" | "shield" }, { bought: boolean; coins: number }>({ timeout: 5 });
export const round = { ended: toClient<{ winner?: Player }>(), restart: request() };

export function client(npc: Enemy, draw: (enemy: Enemy) => void) {
	shoot.send({ target: npc.id, aim: npc.position });
	ready.send();
	const stop = enemies.on(list => list.forEach(draw));
	round.ended.on(({ winner }) => {
		if (winner) print(winner.Name);
		stop();
	});
}

export async function shop() {
	const { bought, coins } = await buy.ask({ item: "sword" });
	if (bought) print(coins);
	await round.restart.ask();
}

export function server(list: Array<Enemy>, players: Array<Player>) {
	shoot.on((player, { target, aim }) => print(player.Name, target, aim));
	ready.on(player => {
		enemies.send(player, list);
		enemies.sendExcept(player, list);
	});
	chat.on((player, text) => print(player.Name, text.size()));
	enemies.sendAll(list);
	round.ended.send(players, {});
	buy.answer((player, { item }) => ({ bought: item === "sword", coins: 10 }));
	round.restart.answer(async () => print("again"));
	onRefused((player, reason, message) => print(player.Name, reason, message));
}
