import { QuestId } from "../../types/ids";
import { QuestCadence, QuestDefinition } from "../../types/quests";
import { DAILY_QUEST_COUNT, QUESTS } from "../../config/quests";
import { Rng, hashString } from "../../util/random";
import { dayIndex, weekIndex } from "../../util/time";

const WEEKLY_QUEST_COUNT = 1;

function questsOf(cadence: QuestCadence): QuestDefinition[] {
	const list = new Array<QuestDefinition>();
	for (const [, quest] of QUESTS) if (quest.cadence === cadence) list.push(quest);
	list.sort((a, b) => a.id < b.id);
	return list;
}

/**
 * Which repeatable quests a player gets in a period. Seeded by the period and the player, so
 * that every server picks the same ones and players do not all have the same list.
 */
function pick(cadence: QuestCadence, period: number, userId: number, count: number): QuestId[] {
	const rng = new Rng(hashString(`${cadence}:${period}:${userId}`));
	return rng.sample(questsOf(cadence), count).map((quest) => quest.id);
}

export function dailyQuests(userId: number, at = os.time()) {
	return pick("daily", dayIndex(at), userId, DAILY_QUEST_COUNT);
}

export function weeklyQuests(userId: number, at = os.time()) {
	return pick("weekly", weekIndex(at), userId, WEEKLY_QUEST_COUNT);
}

/** The period a quest started in, so that one from yesterday can be told from one of today. */
export function periodOf(cadence: QuestCadence, at: number): number | undefined {
	switch (cadence) {
		case "daily":
			return dayIndex(at);
		case "weekly":
			return weekIndex(at);
		case "story":
			return undefined;
	}
}

export function isExpired(cadence: QuestCadence, startedAt: number, at = os.time()) {
	const started = periodOf(cadence, startedAt);
	return started !== undefined && started !== periodOf(cadence, at);
}
