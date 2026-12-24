import { Service } from "@flamework/core";
import { Players } from "@rbxts/services";
import { Events } from "../network";
import { Notification, NotificationTone } from "../../shared/types/notifications";

/** Sends the toasts that appear in the corner of a player's screen. */
@Service()
export class NotificationService {
	private nextId = 1;

	notify(player: Player, tone: NotificationTone, title: string, body?: string, duration = 4) {
		Events.notify.fire(player, this.make(tone, title, body, duration));
	}

	notifyAll(tone: NotificationTone, title: string, body?: string, duration = 4) {
		Events.notify.broadcast(this.make(tone, title, body, duration));
	}

	notifyOthers(except: Player, tone: NotificationTone, title: string, body?: string) {
		const others = Players.GetPlayers().filter((player) => player !== except);
		if (others.isEmpty()) return;
		Events.notify.fire(others, this.make(tone, title, body, 4));
	}

	private make(tone: NotificationTone, title: string, body: string | undefined, duration: number): Notification {
		return { id: this.nextId++, tone, title, body, duration };
	}
}
