import { Controller, OnStart } from "@flamework/core";
import { subscribe } from "@rbxts/charm";
import { Events } from "../network";
import { playerData } from "../store/data";
import { pushNotification, trackedQuest } from "../store/ui";
import { QuestId } from "../../shared/types/ids";
import { QuestState } from "../../shared/types/quests";
import { QUESTS } from "../../shared/config/quests";
import { objectivesOf } from "../../shared/domain/quests/factory";

/** Tells the server which quest the player follows, and shows a toast as it moves forward. */
@Controller()
export class QuestController implements OnStart {
	onStart() {
		subscribe(trackedQuest, (id) => {
			if (id !== undefined) Events.trackQuest.fire(id);
		});
		subscribe(
			() => playerData()?.quests,
			(quests, previous) => {
				if (quests && previous) this.compare(quests, previous);
			},
		);
	}

	private compare(quests: ReadonlyArray<QuestState>, previous: ReadonlyArray<QuestState>) {
		const before = new Map<QuestId, QuestState>();
		for (const state of previous) before.set(state.id, state);
		const tracked = trackedQuest();
		for (const state of quests) {
			const old = before.get(state.id);
			const quest = QUESTS.get(state.id);
			if (!old || !quest || old === state) continue;
			if (state.completed && !old.completed) {
				if (tracked === state.id) trackedQuest(undefined);
				continue;
			}
			if (tracked !== state.id) continue;
			objectivesOf(quest).forEach((objective, index) => {
				const now = state.progress[index] ?? 0;
				if (now !== (old.progress[index] ?? 0)) {
					pushNotification({
						tone: "info",
						title: quest.title,
						body: `${objective.describe()}: ${objective.progressText(now)}`,
						duration: 2,
					});
				}
			});
		}
		if (tracked === undefined) {
			const first = quests.find((state) => !state.completed);
			if (first) trackedQuest(first.id);
		}
	}
}
