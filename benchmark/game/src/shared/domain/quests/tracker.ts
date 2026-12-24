import { QuestId } from "../../types/ids";
import { PlayerData } from "../../types/player-data";
import { QuestDefinition, QuestReward, QuestState } from "../../types/quests";
import { QUESTS } from "../../config/quests";
import { Result, err, ok } from "../../util/result";
import { checkAvailable } from "./availability";
import { objectivesOf } from "./factory";
import { QuestEvent } from "./objective";
import { dailyQuests, isExpired, weeklyQuests } from "./rotation";

export interface TrackResult {
	readonly data: PlayerData;
	readonly advanced: ReadonlyArray<QuestId>;
	readonly completed: ReadonlyArray<QuestId>;
}

export type ClaimError = "unknown" | "not-started" | "not-complete" | "claimed";

export function newQuestState(quest: QuestDefinition, at: number): QuestState {
	return { id: quest.id, progress: quest.objectives.map(() => 0), startedAt: at, completed: false, claimed: false };
}

function withQuests(data: PlayerData, quests: ReadonlyArray<QuestState>): PlayerData {
	return { ...data, quests };
}

/** Applies a batch of events to every active quest. Quests already complete do not move. */
export function applyEvents(data: PlayerData, events: ReadonlyArray<QuestEvent>): TrackResult {
	const advanced = new Array<QuestId>();
	const completed = new Array<QuestId>();
	const quests = data.quests.map((state) => {
		const quest = QUESTS.get(state.id);
		if (!quest || state.completed) return state;
		const objectives = objectivesOf(quest);
		let progress = [...state.progress];
		let moved = false;
		for (const event of events) {
			progress = progress.map((value, index) => {
				const objective = objectives[index];
				if (!objective) return value;
				const after = objective.advance(value, event);
				if (after !== value) moved = true;
				return after;
			});
		}
		if (!moved) return state;
		advanced.push(state.id);
		const done = objectives.every((objective, index) => objective.isDone(progress[index] ?? 0));
		if (done) completed.push(state.id);
		return { ...state, progress, completed: done };
	});
	return { data: advanced.isEmpty() ? data : withQuests(data, quests), advanced, completed };
}

export function claim(data: PlayerData, id: QuestId): Result<{ data: PlayerData; reward: QuestReward }, ClaimError> {
	const quest = QUESTS.get(id);
	if (!quest) return err("unknown");
	const state = data.quests.find((s) => s.id === id);
	if (!state) return err("not-started");
	if (state.claimed) return err("claimed");
	if (!state.completed) return err("not-complete");
	const kept = data.quests.filter((s) => s.id !== id);
	const completedQuests = data.completedQuests.includes(id) ? data.completedQuests : [...data.completedQuests, id];
	return ok({ data: { ...data, quests: kept, completedQuests }, reward: quest.reward });
}

/**
 * Drops repeatable quests from an earlier day or week, gives the ones of this period that the
 * player does not have yet, and starts every story quest that has become available.
 */
export function refresh(data: PlayerData, userId: number, at = os.time()): PlayerData {
	const current = data.quests.filter((state) => {
		const quest = QUESTS.get(state.id);
		return quest !== undefined && !isExpired(quest.cadence, state.startedAt, at);
	});
	let updated = withQuests(data, current);
	const wanted = [...dailyQuests(userId, at), ...weeklyQuests(userId, at)];
	for (const id of wanted) {
		const quest = QUESTS.get(id);
		if (quest && !updated.quests.some((s) => s.id === id)) updated = withQuests(updated, [...updated.quests, newQuestState(quest, at)]);
	}
	for (const [, quest] of QUESTS) {
		if (quest.cadence === "story" && checkAvailable(updated, quest).ok) {
			updated = withQuests(updated, [...updated.quests, newQuestState(quest, at)]);
		}
	}
	return updated;
}

export function overallProgress(state: QuestState): number {
	const quest = QUESTS.get(state.id);
	if (!quest) return 0;
	const objectives = objectivesOf(quest);
	if (objectives.isEmpty()) return 1;
	let total = 0;
	objectives.forEach((objective, index) => (total += objective.fraction(state.progress[index] ?? 0)));
	return total / objectives.size();
}
