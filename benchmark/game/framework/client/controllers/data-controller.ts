import { OnStart, Controller } from "@flamework/core";
import { Events } from "../network";
import { playerData, updateData } from "../store/data";
import { pushNotification } from "../store/ui";
import { Logger } from "../../shared/util/logger";

const log = new Logger("data");

/** Keeps the client's copy of its data in step with what the server sends. */
@Controller()
export class DataController implements OnStart {
	private loadedAt?: number;

	onStart() {
		Events.dataLoaded.connect((data) => {
			const first = this.loadedAt === undefined;
			this.loadedAt = os.clock();
			playerData(data);
			if (first && data.loginStreak > 1) {
				pushNotification({ tone: "reward", title: `Login streak: ${data.loginStreak} days`, duration: 5 });
			}
		});
		Events.walletChanged.connect((coins, gems) => updateData((data) => ({ ...data, wallet: { coins, gems } })));
		Events.inventoryChanged.connect(({ inventory, equipment }) => updateData((data) => ({ ...data, inventory, equipment })));
		Events.questsChanged.connect(({ quests, completedQuests }) => updateData((data) => ({ ...data, quests, completedQuests })));
		Events.levelChanged.connect((level, experience) =>
			updateData((data) => ({ ...data, progression: { ...data.progression, level, experience } })),
		);
		// The server sends the data once it has it; asking covers the case where that was before we listened.
		Events.ready.fire();
		task.delay(15, () => {
			if (this.loadedAt === undefined) log.warn("no data after 15 seconds");
		});
	}

	isLoaded() {
		return playerData() !== undefined;
	}
}
