import { Controller, OnStart } from "@flamework/core";
import { Events } from "../network";
import { dismissNotification, notifications, pushNotification } from "../store/ui";

const MAX_SHOWN = 5;

/** Shows what the server announces, and takes each toast away when its time is up. */
@Controller()
export class NotificationController implements OnStart {
	onStart() {
		Events.notify.connect(({ tone, title, body, icon, duration }) => this.show({ tone, title, body, icon, duration }));
	}

	show(notification: Parameters<typeof pushNotification>[0]) {
		const shown = notifications();
		if (shown.size() >= MAX_SHOWN) dismissNotification(shown[0].id);
		const id = pushNotification(notification);
		task.delay(notification.duration, () => dismissNotification(id));
		return id;
	}
}
