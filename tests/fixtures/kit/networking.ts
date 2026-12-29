// Every call of `bloodmoon/networking`. In a game, one file makes the messages and both sides import it.
import type { Between, Max, u16, u8 } from "bloodmoon";
import { onRefused, toClient, toServer } from "bloodmoon/networking";

interface Enemy {
	id: u16;
	position: Vector3;
	health: Between<u8, 0, 100>;
}

export const shoot = toServer<{ target: u16; aim: Vector3 }>({ perSecond: 20 });
export const ready = toServer();
export const chat = toServer<Max<string, 200>>({ perSecond: 2 });
export const enemies = toClient<Array<Enemy>>({ unreliable: true });
export const round = { ended: toClient<{ winner?: Player }>() };

export function client(npc: Enemy, draw: (enemy: Enemy) => void) {
	shoot.send({ target: npc.id, aim: npc.position });
	ready.send();
	const stop = enemies.on(list => list.forEach(draw));
	round.ended.on(({ winner }) => {
		if (winner) print(winner.Name);
		stop();
	});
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
	onRefused((player, reason, message) => print(player.Name, reason, message));
}
